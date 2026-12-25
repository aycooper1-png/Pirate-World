/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var ep=0,Mu=1,np=2;var cl=1,rh=2,Us=3,lr=0,Xn=1,en=2,ar=0,So=1,Xc=2,wu=3,Su=4,ip=5,Fr=100,sp=101,rp=102,op=103,ap=104,cp=200,lp=201,fp=202,hp=203,B1=204,V1=205,up=206,dp=207,pp=208,mp=209,gp=210,xp=211,vp=212,yp=213,bp=214,H1=0,G1=1,W1=2,Co=3,X1=4,q1=5,j1=6,Y1=7,oh=0,_p=1,Mp=2,cr=0,wp=1,Sp=2,Tp=3,Ep=4,Ap=5,Cp=6,Rp=7,Tu="attached",Pp="detached",B0=300,Ro=301,Po=302,Z1=303,J1=304,ll=306,Oi=1e3,Vr=1001,$1=1002,Pi=1003,Ip=1004;var hc=1005;var gi=1006,r1=1007;var Ri=1008;var Os=1009,V0=1010,H0=1011,za=1012,ah=1013,ns=1014,es=1015,Ha=1016,ch=1017,lh=1018,Io=1020,G0=35902,W0=1021,X0=1022,Fi=1023,q0=1024,j0=1025,To=1026,Lo=1027,fh=1028,hh=1029,Y0=1030,uh=1031;var dh=1033,Bc=33776,Vc=33777,Hc=33778,Gc=33779,Q1=35840,K1=35841,tf=35842,ef=35843,nf=36196,sf=37492,rf=37496,of=37808,af=37809,cf=37810,lf=37811,ff=37812,hf=37813,uf=37814,df=37815,pf=37816,mf=37817,gf=37818,xf=37819,vf=37820,yf=37821,Wc=36492,bf=36494,_f=36495,Z0=36283,Mf=36284,wf=36285,Sf=36286;var qc=2300,Tf=2301,o1=2302,Eu=2400,Au=2401,Cu=2402;var Lp=3200,Dp=3201;var ph=0,kp=1,or="",In="srgb",Xo="srgb-linear",fl="linear",Oe="srgb";var ao=7680;var Ru=519,Up=512,Np=513,zp=514,J0=515,Fp=516,Op=517,Bp=518,Vp=519,Pu=35044;var Iu="300 es",zs=2e3,jc=2001,fr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var a1=Math.PI/180,Ef=180/Math.PI;function qo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function pi(i,t,e){return Math.max(t,Math.min(e,i))}function Hp(i,t){return(i%t+t)%t}function c1(i,t,e){return(1-e)*i+e*t}function Ta(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function di(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ne=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,a,o,f,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,f,c)}set(t,e,n,s,r,a,o,f,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=f,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],f=n[6],c=n[1],h=n[4],u=n[7],l=n[2],d=n[5],p=n[8],g=s[0],x=s[3],m=s[6],y=s[1],T=s[4],v=s[7],S=s[2],b=s[5],w=s[8];return r[0]=a*g+o*y+f*S,r[3]=a*x+o*T+f*b,r[6]=a*m+o*v+f*w,r[1]=c*g+h*y+u*S,r[4]=c*x+h*T+u*b,r[7]=c*m+h*v+u*w,r[2]=l*g+d*y+p*S,r[5]=l*x+d*T+p*b,r[8]=l*m+d*v+p*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],f=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*f+s*r*c-s*a*f}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],f=t[6],c=t[7],h=t[8],u=h*a-o*c,l=o*f-h*r,d=c*r-a*f,p=e*u+n*l+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=l*g,t[4]=(h*e-s*f)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*f-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let f=Math.cos(r),c=Math.sin(r);return this.set(n*f,n*c,-n*(f*a+c*o)+a+t,-s*c,s*f,-s*(-c*a+f*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(l1.makeScale(t,e)),this}rotate(t){return this.premultiply(l1.makeRotation(-t)),this}translate(t,e){return this.premultiply(l1.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},l1=new ue;function $0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Yc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Gp(){let i=Yc("canvas");return i.style.display="block",i}var Lu={};function ka(i){i in Lu||(Lu[i]=!0,console.warn(i))}function Wp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Xp(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Se={enabled:!0,workingColorSpace:Xo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Oe&&(i.r=Fs(i.r),i.g=Fs(i.g),i.b=Fs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Oe&&(i.r=Eo(i.r),i.g=Eo(i.g),i.b=Eo(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===or?fl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Du=[.64,.33,.3,.6,.15,.06],ku=[.2126,.7152,.0722],Uu=[.3127,.329],Nu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zu=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se.define({[Xo]:{primaries:Du,whitePoint:Uu,transfer:fl,toXYZ:Nu,fromXYZ:zu,luminanceCoefficients:ku,workingColorSpaceConfig:{unpackColorSpace:In},outputColorSpaceConfig:{drawingBufferColorSpace:In}},[In]:{primaries:Du,whitePoint:Uu,transfer:Oe,toXYZ:Nu,fromXYZ:zu,luminanceCoefficients:ku,outputColorSpaceConfig:{drawingBufferColorSpace:In}}});var co,Af=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{co===void 0&&(co=Yc("canvas")),co.width=t.width,co.height=t.height;let n=co.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=co}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Yc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fs(e[n]/255)*255):e[n]=Fs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},jp=0,Zc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=qo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(f1(s[a].image)):r.push(f1(s[a]))}else r=f1(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function f1(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Af.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Yp=0,qn=class i extends fr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Vr,s=Vr,r=gi,a=Ri,o=Fi,f=Os,c=i.DEFAULT_ANISOTROPY,h=or){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=qo(),this.name="",this.source=new Zc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=f,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==B0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oi:t.x=t.x-Math.floor(t.x);break;case Vr:t.x=t.x<0?0:1;break;case $1:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oi:t.y=t.y-Math.floor(t.y);break;case Vr:t.y=t.y<0?0:1;break;case $1:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=B0;qn.DEFAULT_ANISOTROPY=1;var Le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,f=t.elements,c=f[0],h=f[4],u=f[8],l=f[1],d=f[5],p=f[9],g=f[2],x=f[6],m=f[10];if(Math.abs(h-l)<.01&&Math.abs(u-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+l)<.1&&Math.abs(u+g)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,v=(d+1)/2,S=(m+1)/2,b=(h+l)/4,w=(u+g)/4,A=(p+x)/4;return T>v&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=w/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=A/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=w/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-p)*(x-p)+(u-g)*(u-g)+(l-h)*(l-h));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(u-g)/y,this.z=(l-h)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cf=class extends fr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new qn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Zc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ii=class extends Cf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Do=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Rf=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let f=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],l=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(o===0){t[e+0]=f,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=l,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(u!==g||f!==l||c!==d||h!==p){let x=1-o,m=f*l+c*d+h*p+u*g,y=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){let S=Math.sqrt(T),b=Math.atan2(S,m*y);x=Math.sin(x*b)/S,o=Math.sin(o*b)/S}let v=o*y;if(f=f*x+l*v,c=c*x+d*v,h=h*x+p*v,u=u*x+g*v,x===1-o){let S=1/Math.sqrt(f*f+c*c+h*h+u*u);f*=S,c*=S,h*=S,u*=S}}t[e]=f,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],f=n[s+1],c=n[s+2],h=n[s+3],u=r[a],l=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+f*d-c*l,t[e+1]=f*p+h*l+c*u-o*d,t[e+2]=c*p+h*d+o*l-f*u,t[e+3]=h*p-o*u-f*l-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,f=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),l=f(n/2),d=f(s/2),p=f(r/2);switch(a){case"XYZ":this._x=l*h*u+c*d*p,this._y=c*d*u-l*h*p,this._z=c*h*p+l*d*u,this._w=c*h*u-l*d*p;break;case"YXZ":this._x=l*h*u+c*d*p,this._y=c*d*u-l*h*p,this._z=c*h*p-l*d*u,this._w=c*h*u+l*d*p;break;case"ZXY":this._x=l*h*u-c*d*p,this._y=c*d*u+l*h*p,this._z=c*h*p+l*d*u,this._w=c*h*u-l*d*p;break;case"ZYX":this._x=l*h*u-c*d*p,this._y=c*d*u+l*h*p,this._z=c*h*p-l*d*u,this._w=c*h*u+l*d*p;break;case"YZX":this._x=l*h*u+c*d*p,this._y=c*d*u+l*h*p,this._z=c*h*p-l*d*u,this._w=c*h*u-l*d*p;break;case"XZY":this._x=l*h*u-c*d*p,this._y=c*d*u-l*h*p,this._z=c*h*p+l*d*u,this._w=c*h*u+l*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],f=e[9],c=e[2],h=e[6],u=e[10],l=n+o+u;if(l>0){let d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(h-f)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-f)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(f+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(f+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pi(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,f=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*f,this._y=s*h+a*f+r*o-n*c,this._z=r*h+a*c+n*f-s*o,this._w=a*h-n*o-s*f-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let f=1-o*o;if(f<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(f),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,l=Math.sin(e*h)/c;return this._w=a*u+this._w*l,this._x=n*u+this._x*l,this._y=s*u+this._y*l,this._z=r*u+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},at=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,f=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+f*c+a*u-o*h,this.y=n+f*h+o*c-r*u,this.z=s+f*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,f=e.z;return this.x=s*f-r*o,this.y=r*a-n*f,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return h1.copy(this).projectOnVector(t),this.sub(h1)}reflect(t){return this.sub(h1.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},h1=new at,Fu=new ye,gs=class{constructor(t=new at(1/0,1/0,1/0),e=new at(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qi):Qi.fromBufferAttribute(r,a),Qi.applyMatrix4(t.matrixWorld),this.expandByPoint(Qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),uc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),uc.copy(n.boundingBox)),uc.applyMatrix4(t.matrixWorld),this.union(uc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Qi),Qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ea),dc.subVectors(this.max,Ea),lo.subVectors(t.a,Ea),fo.subVectors(t.b,Ea),ho.subVectors(t.c,Ea),tr.subVectors(fo,lo),er.subVectors(ho,fo),Ir.subVectors(lo,ho);let e=[0,-tr.z,tr.y,0,-er.z,er.y,0,-Ir.z,Ir.y,tr.z,0,-tr.x,er.z,0,-er.x,Ir.z,0,-Ir.x,-tr.y,tr.x,0,-er.y,er.x,0,-Ir.y,Ir.x,0];return!u1(e,lo,fo,ho,dc)||(e=[1,0,0,0,1,0,0,0,1],!u1(e,lo,fo,ho,dc))?!1:(pc.crossVectors(tr,er),e=[pc.x,pc.y,pc.z],u1(e,lo,fo,ho,dc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ps=[new at,new at,new at,new at,new at,new at,new at,new at],Qi=new at,uc=new gs,lo=new at,fo=new at,ho=new at,tr=new at,er=new at,Ir=new at,Ea=new at,dc=new at,pc=new at,Lr=new at;function u1(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Lr.fromArray(i,r);let o=s.x*Math.abs(Lr.x)+s.y*Math.abs(Lr.y)+s.z*Math.abs(Lr.z),f=t.dot(Lr),c=e.dot(Lr),h=n.dot(Lr);if(Math.max(-Math.max(f,c,h),Math.min(f,c,h))>o)return!1}return!0}var Zp=new gs,Aa=new at,d1=new at,is=class{constructor(t=new at,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Aa.subVectors(t,this.center);let e=Aa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Aa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(d1.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Aa.copy(t.center).add(d1)),this.expandByPoint(Aa.copy(t.center).sub(d1))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Is=new at,p1=new at,mc=new at,nr=new at,m1=new at,gc=new at,g1=new at,ko=class{constructor(t=new at,e=new at(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Is.copy(this.origin).addScaledVector(this.direction,e),Is.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){p1.copy(t).add(e).multiplyScalar(.5),mc.copy(e).sub(t).normalize(),nr.copy(this.origin).sub(p1);let r=t.distanceTo(e)*.5,a=-this.direction.dot(mc),o=nr.dot(this.direction),f=-nr.dot(mc),c=nr.lengthSq(),h=Math.abs(1-a*a),u,l,d,p;if(h>0)if(u=a*f-o,l=a*o-f,p=r*h,u>=0)if(l>=-p)if(l<=p){let g=1/h;u*=g,l*=g,d=u*(u+a*l+2*o)+l*(a*u+l+2*f)+c}else l=r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*f)+c;else l=-r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*f)+c;else l<=-p?(u=Math.max(0,-(-a*r+o)),l=u>0?-r:Math.min(Math.max(-r,-f),r),d=-u*u+l*(l+2*f)+c):l<=p?(u=0,l=Math.min(Math.max(-r,-f),r),d=l*(l+2*f)+c):(u=Math.max(0,-(a*r+o)),l=u>0?r:Math.min(Math.max(-r,-f),r),d=-u*u+l*(l+2*f)+c);else l=a>0?-r:r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*f)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(p1).addScaledVector(mc,l),d}intersectSphere(t,e){Is.subVectors(t.center,this.origin);let n=Is.dot(this.direction),s=Is.dot(Is)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,f=n+a;return f<0?null:o<0?this.at(f,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,f,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,l=this.origin;return c>=0?(n=(t.min.x-l.x)*c,s=(t.max.x-l.x)*c):(n=(t.max.x-l.x)*c,s=(t.min.x-l.x)*c),h>=0?(r=(t.min.y-l.y)*h,a=(t.max.y-l.y)*h):(r=(t.max.y-l.y)*h,a=(t.min.y-l.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-l.z)*u,f=(t.max.z-l.z)*u):(o=(t.max.z-l.z)*u,f=(t.min.z-l.z)*u),n>f||o>s)||((o>n||n!==n)&&(n=o),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Is)!==null}intersectTriangle(t,e,n,s,r){m1.subVectors(e,t),gc.subVectors(n,t),g1.crossVectors(m1,gc);let a=this.direction.dot(g1),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;nr.subVectors(this.origin,t);let f=o*this.direction.dot(gc.crossVectors(nr,gc));if(f<0)return null;let c=o*this.direction.dot(m1.cross(nr));if(c<0||f+c>a)return null;let h=-o*nr.dot(g1);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,s,r,a,o,f,c,h,u,l,d,p,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,f,c,h,u,l,d,p,g,x)}set(t,e,n,s,r,a,o,f,c,h,u,l,d,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=f,m[2]=c,m[6]=h,m[10]=u,m[14]=l,m[3]=d,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/uo.setFromMatrixColumn(t,0).length(),r=1/uo.setFromMatrixColumn(t,1).length(),a=1/uo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),f=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let l=a*h,d=a*u,p=o*h,g=o*u;e[0]=f*h,e[4]=-f*u,e[8]=c,e[1]=d+p*c,e[5]=l-g*c,e[9]=-o*f,e[2]=g-l*c,e[6]=p+d*c,e[10]=a*f}else if(t.order==="YXZ"){let l=f*h,d=f*u,p=c*h,g=c*u;e[0]=l+g*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=g+l*o,e[10]=a*f}else if(t.order==="ZXY"){let l=f*h,d=f*u,p=c*h,g=c*u;e[0]=l-g*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=g-l*o,e[2]=-a*c,e[6]=o,e[10]=a*f}else if(t.order==="ZYX"){let l=a*h,d=a*u,p=o*h,g=o*u;e[0]=f*h,e[4]=p*c-d,e[8]=l*c+g,e[1]=f*u,e[5]=g*c+l,e[9]=d*c-p,e[2]=-c,e[6]=o*f,e[10]=a*f}else if(t.order==="YZX"){let l=a*f,d=a*c,p=o*f,g=o*c;e[0]=f*h,e[4]=g-l*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=l-g*u}else if(t.order==="XZY"){let l=a*f,d=a*c,p=o*f,g=o*c;e[0]=f*h,e[4]=-u,e[8]=c*h,e[1]=l*u+g,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=g*u+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jp,t,$p)}lookAt(t,e,n){let s=this.elements;return Ai.subVectors(t,e),Ai.lengthSq()===0&&(Ai.z=1),Ai.normalize(),ir.crossVectors(n,Ai),ir.lengthSq()===0&&(Math.abs(n.z)===1?Ai.x+=1e-4:Ai.z+=1e-4,Ai.normalize(),ir.crossVectors(n,Ai)),ir.normalize(),xc.crossVectors(Ai,ir),s[0]=ir.x,s[4]=xc.x,s[8]=Ai.x,s[1]=ir.y,s[5]=xc.y,s[9]=Ai.y,s[2]=ir.z,s[6]=xc.z,s[10]=Ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],f=n[8],c=n[12],h=n[1],u=n[5],l=n[9],d=n[13],p=n[2],g=n[6],x=n[10],m=n[14],y=n[3],T=n[7],v=n[11],S=n[15],b=s[0],w=s[4],A=s[8],M=s[12],E=s[1],I=s[5],H=s[9],_=s[13],P=s[2],D=s[6],z=s[10],V=s[14],N=s[3],k=s[7],R=s[11],B=s[15];return r[0]=a*b+o*E+f*P+c*N,r[4]=a*w+o*I+f*D+c*k,r[8]=a*A+o*H+f*z+c*R,r[12]=a*M+o*_+f*V+c*B,r[1]=h*b+u*E+l*P+d*N,r[5]=h*w+u*I+l*D+d*k,r[9]=h*A+u*H+l*z+d*R,r[13]=h*M+u*_+l*V+d*B,r[2]=p*b+g*E+x*P+m*N,r[6]=p*w+g*I+x*D+m*k,r[10]=p*A+g*H+x*z+m*R,r[14]=p*M+g*_+x*V+m*B,r[3]=y*b+T*E+v*P+S*N,r[7]=y*w+T*I+v*D+S*k,r[11]=y*A+T*H+v*z+S*R,r[15]=y*M+T*_+v*V+S*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],f=t[9],c=t[13],h=t[2],u=t[6],l=t[10],d=t[14],p=t[3],g=t[7],x=t[11],m=t[15];return p*(+r*f*u-s*c*u-r*o*l+n*c*l+s*o*d-n*f*d)+g*(+e*f*d-e*c*l+r*a*l-s*a*d+s*c*h-r*f*h)+x*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-e*f*u+e*o*l+s*a*u-n*a*l+n*f*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],f=t[6],c=t[7],h=t[8],u=t[9],l=t[10],d=t[11],p=t[12],g=t[13],x=t[14],m=t[15],y=u*x*c-g*l*c+g*f*d-o*x*d-u*f*m+o*l*m,T=p*l*c-h*x*c-p*f*d+a*x*d+h*f*m-a*l*m,v=h*g*c-p*u*c+p*o*d-a*g*d-h*o*m+a*u*m,S=p*u*f-h*g*f-p*o*l+a*g*l+h*o*x-a*u*x,b=e*y+n*T+s*v+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=y*w,t[1]=(g*l*r-u*x*r-g*s*d+n*x*d+u*s*m-n*l*m)*w,t[2]=(o*x*r-g*f*r+g*s*c-n*x*c-o*s*m+n*f*m)*w,t[3]=(u*f*r-o*l*r-u*s*c+n*l*c+o*s*d-n*f*d)*w,t[4]=T*w,t[5]=(h*x*r-p*l*r+p*s*d-e*x*d-h*s*m+e*l*m)*w,t[6]=(p*f*r-a*x*r-p*s*c+e*x*c+a*s*m-e*f*m)*w,t[7]=(a*l*r-h*f*r+h*s*c-e*l*c-a*s*d+e*f*d)*w,t[8]=v*w,t[9]=(p*u*r-h*g*r-p*n*d+e*g*d+h*n*m-e*u*m)*w,t[10]=(a*g*r-p*o*r+p*n*c-e*g*c-a*n*m+e*o*m)*w,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*w,t[12]=S*w,t[13]=(h*g*s-p*u*s+p*n*l-e*g*l-h*n*x+e*u*x)*w,t[14]=(p*o*s-a*g*s-p*n*f+e*g*f+a*n*x-e*o*x)*w,t[15]=(a*u*s-h*o*s+h*n*f-e*u*f-a*n*l+e*o*l)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,f=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*f,c*f+s*o,0,c*o+s*f,h*o+n,h*f-s*a,0,c*f-s*o,h*f+s*a,r*f*f+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,f=e._w,c=r+r,h=a+a,u=o+o,l=r*c,d=r*h,p=r*u,g=a*h,x=a*u,m=o*u,y=f*c,T=f*h,v=f*u,S=n.x,b=n.y,w=n.z;return s[0]=(1-(g+m))*S,s[1]=(d+v)*S,s[2]=(p-T)*S,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(l+m))*b,s[6]=(x+y)*b,s[7]=0,s[8]=(p+T)*w,s[9]=(x-y)*w,s[10]=(1-(l+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=uo.set(s[0],s[1],s[2]).length(),a=uo.set(s[4],s[5],s[6]).length(),o=uo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ki.copy(this);let c=1/r,h=1/a,u=1/o;return Ki.elements[0]*=c,Ki.elements[1]*=c,Ki.elements[2]*=c,Ki.elements[4]*=h,Ki.elements[5]*=h,Ki.elements[6]*=h,Ki.elements[8]*=u,Ki.elements[9]*=u,Ki.elements[10]*=u,e.setFromRotationMatrix(Ki),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=zs){let f=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),l=(n+s)/(n-s),d,p;if(o===zs)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===jc)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return f[0]=c,f[4]=0,f[8]=u,f[12]=0,f[1]=0,f[5]=h,f[9]=l,f[13]=0,f[2]=0,f[6]=0,f[10]=d,f[14]=p,f[3]=0,f[7]=0,f[11]=-1,f[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zs){let f=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),l=(e+t)*c,d=(n+s)*h,p,g;if(o===zs)p=(a+r)*u,g=-2*u;else if(o===jc)p=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return f[0]=2*c,f[4]=0,f[8]=0,f[12]=-l,f[1]=0,f[5]=2*h,f[9]=0,f[13]=-d,f[2]=0,f[6]=0,f[10]=g,f[14]=-p,f[3]=0,f[7]=0,f[11]=0,f[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},uo=new at,Ki=new ve,Jp=new at(0,0,0),$p=new at(1,1,1),ir=new at,xc=new at,Ai=new at,Ou=new ve,Bu=new ye,ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],f=s[1],c=s[5],h=s[9],u=s[2],l=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pi(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(f,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pi(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-pi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pi(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ln.DEFAULT_ORDER="XYZ";var Jc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qp=0,Vu=new at,po=new ye,Ls=new ve,vc=new at,Ca=new at,Kp=new at,t3=new ye,Hu=new at(1,0,0),Gu=new at(0,1,0),Wu=new at(0,0,1),Xu={type:"added"},e3={type:"removed"},mo={type:"childadded",child:null},x1={type:"childremoved",child:null},hn=class i extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=qo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new at,e=new ln,n=new ye,s=new at(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ue}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return po.setFromAxisAngle(t,e),this.quaternion.multiply(po),this}rotateOnWorldAxis(t,e){return po.setFromAxisAngle(t,e),this.quaternion.premultiply(po),this}rotateX(t){return this.rotateOnAxis(Hu,t)}rotateY(t){return this.rotateOnAxis(Gu,t)}rotateZ(t){return this.rotateOnAxis(Wu,t)}translateOnAxis(t,e){return Vu.copy(t).applyQuaternion(this.quaternion),this.position.add(Vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hu,t)}translateY(t){return this.translateOnAxis(Gu,t)}translateZ(t){return this.translateOnAxis(Wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ls.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?vc.copy(t):vc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ls.lookAt(Ca,vc,this.up):Ls.lookAt(vc,Ca,this.up),this.quaternion.setFromRotationMatrix(Ls),s&&(Ls.extractRotation(s.matrixWorld),po.setFromRotationMatrix(Ls),this.quaternion.premultiply(po.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Xu),mo.child=t,this.dispatchEvent(mo),mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(e3),x1.child=t,this.dispatchEvent(x1),x1.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ls.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ls.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ls),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Xu),mo.child=t,this.dispatchEvent(mo),mo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,t,Kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ca,t3,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,f){return o[f.uuid]===void 0&&(o[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let f=o.shapes;if(Array.isArray(f))for(let c=0,h=f.length;c<h;c++){let u=f[c];r(t.shapes,u)}else r(t.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let f=0,c=this.material.length;f<c;f++)o.push(r(t.materials,this.material[f]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let f=this.animations[o];s.animations.push(r(t.animations,f))}}if(e){let o=a(t.geometries),f=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),l=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),f.length>0&&(n.materials=f),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),l.length>0&&(n.skeletons=l),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let f=[];for(let c in o){let h=o[c];delete h.metadata,f.push(h)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};hn.DEFAULT_UP=new at(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ts=new at,Ds=new at,v1=new at,ks=new at,go=new at,xo=new at,qu=new at,y1=new at,b1=new at,_1=new at,M1=new Le,w1=new Le,S1=new Le,Or=class i{constructor(t=new at,e=new at,n=new at){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ts.subVectors(t,e),s.cross(ts);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ts.subVectors(s,e),Ds.subVectors(n,e),v1.subVectors(t,e);let a=ts.dot(ts),o=ts.dot(Ds),f=ts.dot(v1),c=Ds.dot(Ds),h=Ds.dot(v1),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let l=1/u,d=(c*f-o*h)*l,p=(a*h-o*f)*l;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ks)===null?!1:ks.x>=0&&ks.y>=0&&ks.x+ks.y<=1}static getInterpolation(t,e,n,s,r,a,o,f){return this.getBarycoord(t,e,n,s,ks)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,ks.x),f.addScaledVector(a,ks.y),f.addScaledVector(o,ks.z),f)}static getInterpolatedAttribute(t,e,n,s,r,a){return M1.setScalar(0),w1.setScalar(0),S1.setScalar(0),M1.fromBufferAttribute(t,e),w1.fromBufferAttribute(t,n),S1.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(M1,r.x),a.addScaledVector(w1,r.y),a.addScaledVector(S1,r.z),a}static isFrontFacing(t,e,n,s){return ts.subVectors(n,e),Ds.subVectors(t,e),ts.cross(Ds).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ts.subVectors(this.c,this.b),Ds.subVectors(this.a,this.b),ts.cross(Ds).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;go.subVectors(s,n),xo.subVectors(r,n),y1.subVectors(t,n);let f=go.dot(y1),c=xo.dot(y1);if(f<=0&&c<=0)return e.copy(n);b1.subVectors(t,s);let h=go.dot(b1),u=xo.dot(b1);if(h>=0&&u<=h)return e.copy(s);let l=f*u-h*c;if(l<=0&&f>=0&&h<=0)return a=f/(f-h),e.copy(n).addScaledVector(go,a);_1.subVectors(t,r);let d=go.dot(_1),p=xo.dot(_1);if(p>=0&&d<=p)return e.copy(r);let g=d*c-f*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(xo,o);let x=h*p-d*u;if(x<=0&&u-h>=0&&d-p>=0)return qu.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(qu,o);let m=1/(x+g+l);return a=g*m,o=l*m,e.copy(n).addScaledVector(go,a).addScaledVector(xo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Q0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},sr={h:0,s:0,l:0},yc={h:0,s:0,l:0};function T1(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=In){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=Hp(t,1),e=pi(e,0,1),n=pi(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=T1(a,r,t+1/3),this.g=T1(a,r,t),this.b=T1(a,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=In){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=In){let n=Q0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fs(t.r),this.g=Fs(t.g),this.b=Fs(t.b),this}copyLinearToSRGB(t){return this.r=Eo(t.r),this.g=Eo(t.g),this.b=Eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=In){return Se.fromWorkingColorSpace(Gn.copy(this),t),Math.round(pi(Gn.r*255,0,255))*65536+Math.round(pi(Gn.g*255,0,255))*256+Math.round(pi(Gn.b*255,0,255))}getHexString(t=In){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(Gn.copy(this),e);let n=Gn.r,s=Gn.g,r=Gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),f,c,h=(o+a)/2;if(o===a)f=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:f=(s-r)/u+(s<r?6:0);break;case s:f=(r-n)/u+2;break;case r:f=(n-s)/u+4;break}f/=6}return t.h=f,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=In){Se.fromWorkingColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,s=Gn.b;return t!==In?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(sr),this.setHSL(sr.h+t,sr.s+e,sr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(sr),t.getHSL(yc);let n=c1(sr.h,yc.h,e),s=c1(sr.s,yc.s,e),r=c1(sr.l,yc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Et;Et.NAMES=Q0;var n3=0,xs=class extends fr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n3++}),this.uuid=qo(),this.name="",this.blending=So,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=B1,this.blendDst=V1,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ru,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ao,this.stencilZFail=ao,this.stencilZPass=ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==So&&(n.blending=this.blending),this.side!==lr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==B1&&(n.blendSrc=this.blendSrc),this.blendDst!==V1&&(n.blendDst=this.blendDst),this.blendEquation!==Fr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Co&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ru&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ao&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ao&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ao&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let f=r[o];delete f.metadata,a.push(f)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Bi=class extends xs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var vn=new at,bc=new ne,Ke=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Pu,this.updateRanges=[],this.gpuType=es,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)bc.fromBufferAttribute(this,e),bc.applyMatrix3(t),this.setXY(e,bc.x,bc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix3(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ta(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=di(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ta(e,this.array)),e}setX(t,e){return this.normalized&&(e=di(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ta(e,this.array)),e}setY(t,e){return this.normalized&&(e=di(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ta(e,this.array)),e}setZ(t,e){return this.normalized&&(e=di(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ta(e,this.array)),e}setW(t,e){return this.normalized&&(e=di(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=di(e,this.array),n=di(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=di(e,this.array),n=di(n,this.array),s=di(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=di(e,this.array),n=di(n,this.array),s=di(s,this.array),r=di(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Pu&&(t.usage=this.usage),t}};var hr=class extends Ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $c=class extends Ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ke{constructor(t,e,n){super(new Float32Array(t),e,n)}},i3=0,zi=new ve,E1=new hn,vo=new at,Ci=new gs,Ra=new gs,Pn=new at,Ce=class i extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i3++}),this.uuid=qo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($0(t)?$c:hr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return zi.makeRotationFromQuaternion(t),this.applyMatrix4(zi),this}rotateX(t){return zi.makeRotationX(t),this.applyMatrix4(zi),this}rotateY(t){return zi.makeRotationY(t),this.applyMatrix4(zi),this}rotateZ(t){return zi.makeRotationZ(t),this.applyMatrix4(zi),this}translate(t,e,n){return zi.makeTranslation(t,e,n),this.applyMatrix4(zi),this}scale(t,e,n){return zi.makeScale(t,e,n),this.applyMatrix4(zi),this}lookAt(t){return E1.lookAt(t),E1.updateMatrix(),this.applyMatrix4(E1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new at(-1/0,-1/0,-1/0),new at(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Pn.addVectors(this.boundingBox.min,Ci.min),this.boundingBox.expandByPoint(Pn),Pn.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Pn)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new at,1/0);return}if(t){let n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ra.setFromBufferAttribute(o),this.morphTargetsRelative?(Pn.addVectors(Ci.min,Ra.min),Ci.expandByPoint(Pn),Pn.addVectors(Ci.max,Ra.max),Ci.expandByPoint(Pn)):(Ci.expandByPoint(Ra.min),Ci.expandByPoint(Ra.max))}Ci.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],f=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Pn.fromBufferAttribute(o,c),f&&(vo.fromBufferAttribute(t,c),Pn.add(vo)),s=Math.max(s,n.distanceToSquared(Pn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ke(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],f=[];for(let A=0;A<n.count;A++)o[A]=new at,f[A]=new at;let c=new at,h=new at,u=new at,l=new ne,d=new ne,p=new ne,g=new at,x=new at;function m(A,M,E){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),l.fromBufferAttribute(r,A),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,E),h.sub(c),u.sub(c),d.sub(l),p.sub(l);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(I),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),o[A].add(g),o[M].add(g),o[E].add(g),f[A].add(x),f[M].add(x),f[E].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,M=y.length;A<M;++A){let E=y[A],I=E.start,H=E.count;for(let _=I,P=I+H;_<P;_+=3)m(t.getX(_+0),t.getX(_+1),t.getX(_+2))}let T=new at,v=new at,S=new at,b=new at;function w(A){S.fromBufferAttribute(s,A),b.copy(S);let M=o[A];T.copy(M),T.sub(S.multiplyScalar(S.dot(M))).normalize(),v.crossVectors(b,M);let I=v.dot(f[A])<0?-1:1;a.setXYZW(A,T.x,T.y,T.z,I)}for(let A=0,M=y.length;A<M;++A){let E=y[A],I=E.start,H=E.count;for(let _=I,P=I+H;_<P;_+=3)w(t.getX(_+0)),w(t.getX(_+1)),w(t.getX(_+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,d=n.count;l<d;l++)n.setXYZ(l,0,0,0);let s=new at,r=new at,a=new at,o=new at,f=new at,c=new at,h=new at,u=new at;if(t)for(let l=0,d=t.count;l<d;l+=3){let p=t.getX(l+0),g=t.getX(l+1),x=t.getX(l+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),f.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(h),f.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,f.x,f.y,f.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let l=0,d=e.count;l<d;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),a.fromBufferAttribute(e,l+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(l+0,h.x,h.y,h.z),n.setXYZ(l+1,h.x,h.y,h.z),n.setXYZ(l+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pn.fromBufferAttribute(t,e),Pn.normalize(),t.setXYZ(e,Pn.x,Pn.y,Pn.z)}toNonIndexed(){function t(o,f){let c=o.array,h=o.itemSize,u=o.normalized,l=new c.constructor(f.length*h),d=0,p=0;for(let g=0,x=f.length;g<x;g++){o.isInterleavedBufferAttribute?d=f[g]*o.data.stride+o.offset:d=f[g]*h;for(let m=0;m<h;m++)l[p++]=c[d++]}return new Ke(l,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let f=s[o],c=t(f,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let f=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let l=c[h],d=t(l,n);f.push(d)}e.morphAttributes[o]=f}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,f=a.length;o<f;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let f=this.parameters;for(let c in f)f[c]!==void 0&&(t[c]=f[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let f in n){let c=n[f];t.data.attributes[f]=c.toJSON(t.data)}let s={},r=!1;for(let f in this.morphAttributes){let c=this.morphAttributes[f],h=[];for(let u=0,l=c.length;u<l;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[f]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let l=0,d=u.length;l<d;l++)h.push(u[l].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ju=new ve,Dr=new ko,_c=new is,Yu=new at,Mc=new at,wc=new at,Sc=new at,A1=new at,Tc=new at,Zu=new at,Ec=new at,ce=class extends hn{constructor(t=new Ce,e=new Bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Tc.set(0,0,0);for(let f=0,c=r.length;f<c;f++){let h=o[f],u=r[f];h!==0&&(A1.fromBufferAttribute(u,t),a?Tc.addScaledVector(A1,h):Tc.addScaledVector(A1.sub(e),h))}e.add(Tc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(r),Dr.copy(t.ray).recast(t.near),!(_c.containsPoint(Dr.origin)===!1&&(Dr.intersectSphere(_c,Yu)===null||Dr.origin.distanceToSquared(Yu)>(t.far-t.near)**2))&&(ju.copy(r).invert(),Dr.copy(t.ray).applyMatrix4(ju),!(n.boundingBox!==null&&Dr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Dr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,f=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,l=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=l.length;p<g;p++){let x=l[p],m=a[x.materialIndex],y=Math.max(x.start,d.start),T=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let v=y,S=T;v<S;v+=3){let b=o.getX(v),w=o.getX(v+1),A=o.getX(v+2);s=Ac(this,m,t,n,c,h,u,b,w,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let y=o.getX(x),T=o.getX(x+1),v=o.getX(x+2);s=Ac(this,a,t,n,c,h,u,y,T,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(f!==void 0)if(Array.isArray(a))for(let p=0,g=l.length;p<g;p++){let x=l[p],m=a[x.materialIndex],y=Math.max(x.start,d.start),T=Math.min(f.count,Math.min(x.start+x.count,d.start+d.count));for(let v=y,S=T;v<S;v+=3){let b=v,w=v+1,A=v+2;s=Ac(this,m,t,n,c,h,u,b,w,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(f.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let y=x,T=x+1,v=x+2;s=Ac(this,a,t,n,c,h,u,y,T,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function s3(i,t,e,n,s,r,a,o){let f;if(t.side===Xn?f=n.intersectTriangle(a,r,s,!0,o):f=n.intersectTriangle(s,r,a,t.side===lr,o),f===null)return null;Ec.copy(o),Ec.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ec);return c<e.near||c>e.far?null:{distance:c,point:Ec.clone(),object:i}}function Ac(i,t,e,n,s,r,a,o,f,c){i.getVertexPosition(o,Mc),i.getVertexPosition(f,wc),i.getVertexPosition(c,Sc);let h=s3(i,t,e,n,Mc,wc,Sc,Zu);if(h){let u=new at;Or.getBarycoord(Zu,Mc,wc,Sc,u),s&&(h.uv=Or.getInterpolatedAttribute(s,o,f,c,u,new ne)),r&&(h.uv1=Or.getInterpolatedAttribute(r,o,f,c,u,new ne)),a&&(h.normal=Or.getInterpolatedAttribute(a,o,f,c,u,new at),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let l={a:o,b:f,c,normal:new at,materialIndex:0};Or.getNormal(Mc,wc,Sc,l.normal),h.face=l,h.barycoord=u}return h}var Hr=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let f=[],c=[],h=[],u=[],l=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function p(g,x,m,y,T,v,S,b,w,A,M){let E=v/w,I=S/A,H=v/2,_=S/2,P=b/2,D=w+1,z=A+1,V=0,N=0,k=new at;for(let R=0;R<z;R++){let B=R*I-_;for(let U=0;U<D;U++){let L=U*E-H;k[g]=L*y,k[x]=B*T,k[m]=P,c.push(k.x,k.y,k.z),k[g]=0,k[x]=0,k[m]=b>0?1:-1,h.push(k.x,k.y,k.z),u.push(U/w),u.push(1-R/A),V+=1}}for(let R=0;R<A;R++)for(let B=0;B<w;B++){let U=l+B+D*R,L=l+B+D*(R+1),C=l+(B+1)+D*(R+1),O=l+(B+1)+D*R;f.push(U,L,O),f.push(L,C,O),N+=6}o.addGroup(d,N,M),d+=N,l+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Uo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ni(i){let t={};for(let e=0;e<i.length;e++){let n=Uo(i[e]);for(let s in n)t[s]=n[s]}return t}function r3(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function K0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var o3={clone:Uo,merge:ni},a3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,c3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ln=class extends xs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a3,this.fragmentShader=c3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Uo(t.uniforms),this.uniformsGroups=r3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ur=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=zs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},rr=new at,Ju=new ne,$u=new ne,Wn=class extends ur{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ef*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(a1*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ef*2*Math.atan(Math.tan(a1*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(rr.x,rr.y).multiplyScalar(-t/rr.z),rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(rr.x,rr.y).multiplyScalar(-t/rr.z)}getViewSize(t,e){return this.getViewBounds(t,Ju,$u),e.subVectors($u,Ju)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(a1*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let f=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/f,e-=a.offsetY*n/c,s*=a.width/f,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yo=-90,bo=1,Pf=class extends hn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(yo,bo,t,e);s.layers=this.layers,this.add(s);let r=new Wn(yo,bo,t,e);r.layers=this.layers,this.add(r);let a=new Wn(yo,bo,t,e);a.layers=this.layers,this.add(a);let o=new Wn(yo,bo,t,e);o.layers=this.layers,this.add(o);let f=new Wn(yo,bo,t,e);f.layers=this.layers,this.add(f);let c=new Wn(yo,bo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,f]=e;for(let c of e)this.remove(c);if(t===zs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(t===jc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,f,c,h]=this.children,u=t.getRenderTarget(),l=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,f),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,l,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Qc=class extends qn{constructor(t,e,n,s,r,a,o,f,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ro,super(t,e,n,s,r,a,o,f,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},If=class extends Ii{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Qc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:gi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Hr(5,5,5),r=new Ln({name:"CubemapFromEquirect",uniforms:Uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:ar});r.uniforms.tEquirect.value=e;let a=new ce(s,r),o=e.minFilter;return e.minFilter===Ri&&(e.minFilter=gi),new Pf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},C1=new at,l3=new at,f3=new ue,Ns=class{constructor(t=new at(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=C1.subVectors(n,e).cross(l3.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(C1),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||f3.getNormalMatrix(t),s=this.coplanarPoint(C1).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},kr=new is,Cc=new at,Fa=class{constructor(t=new Ns,e=new Ns,n=new Ns,s=new Ns,r=new Ns,a=new Ns){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zs){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],f=s[3],c=s[4],h=s[5],u=s[6],l=s[7],d=s[8],p=s[9],g=s[10],x=s[11],m=s[12],y=s[13],T=s[14],v=s[15];if(n[0].setComponents(f-r,l-c,x-d,v-m).normalize(),n[1].setComponents(f+r,l+c,x+d,v+m).normalize(),n[2].setComponents(f+a,l+h,x+p,v+y).normalize(),n[3].setComponents(f-a,l-h,x-p,v-y).normalize(),n[4].setComponents(f-o,l-u,x-g,v-T).normalize(),e===zs)n[5].setComponents(f+o,l+u,x+g,v+T).normalize();else if(e===jc)n[5].setComponents(o,u,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),kr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),kr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(kr)}intersectsSprite(t){return kr.center.set(0,0,0),kr.radius=.7071067811865476,kr.applyMatrix4(t.matrixWorld),this.intersectsSphere(kr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Cc.x=s.normal.x>0?t.max.x:t.min.x,Cc.y=s.normal.y>0?t.max.y:t.min.y,Cc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function td(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function h3(i){let t=new WeakMap;function e(o,f){let c=o.array,h=o.usage,u=c.byteLength,l=i.createBuffer();i.bindBuffer(f,l),i.bufferData(f,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:l,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,f,c){let h=f.array,u=f.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let l=0;for(let d=1;d<u.length;d++){let p=u[l],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++l,u[l]=g)}u.length=l+1;for(let d=0,p=u.length;d<p;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let f=t.get(o);f&&(i.deleteBuffer(f.buffer),t.delete(o))}function a(o,f){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,f));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,f),c.version=o.version}}return{get:s,remove:r,update:a}}var vs=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),f=Math.floor(s),c=o+1,h=f+1,u=t/o,l=e/f,d=[],p=[],g=[],x=[];for(let m=0;m<h;m++){let y=m*l-a;for(let T=0;T<c;T++){let v=T*u-r;p.push(v,-y,0),g.push(0,0,1),x.push(T/o),x.push(1-m/f)}}for(let m=0;m<f;m++)for(let y=0;y<o;y++){let T=y+c*m,v=y+c*(m+1),S=y+1+c*(m+1),b=y+1+c*m;d.push(T,v,b),d.push(v,S,b)}this.setIndex(d),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},u3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,d3=`#ifdef USE_ALPHAHASH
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
#endif`,p3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,m3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,g3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v3=`#ifdef USE_AOMAP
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
#endif`,y3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,b3=`#ifdef USE_BATCHING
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
#endif`,_3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,T3=`#ifdef USE_IRIDESCENCE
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
#endif`,E3=`#ifdef USE_BUMPMAP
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
#endif`,A3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,I3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,L3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,D3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,k3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,U3=`#define PI 3.141592653589793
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
} // validated`,N3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,z3=`vec3 transformedNormal = objectNormal;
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
#endif`,F3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,V3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H3="gl_FragColor = linearToOutputTexel( gl_FragColor );",G3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,W3=`#ifdef USE_ENVMAP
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
#endif`,X3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q3=`#ifdef USE_ENVMAP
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
#endif`,j3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y3=`#ifdef USE_ENVMAP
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
#endif`,Z3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,K3=`#ifdef USE_GRADIENTMAP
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
}`,tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,em=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,im=`uniform bool receiveShadow;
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
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,om=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,am=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lm=`PhysicalMaterial material;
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
#endif`,fm=`struct PhysicalMaterial {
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
}`,hm=`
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
#endif`,um=`#if defined( RE_IndirectDiffuse )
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
#endif`,dm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ym=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,bm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_m=`#if defined( USE_POINTS_UV )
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
#endif`,Mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Em=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Am=`#ifdef USE_MORPHTARGETS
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
#endif`,Cm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Pm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dm=`#ifndef FLAT_SHADED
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
#endif`,Um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Vm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jm=`float getShadowMask() {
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
}`,$m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qm=`#ifdef USE_SKINNING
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
#endif`,Km=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t4=`#ifdef USE_SKINNING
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
#endif`,e4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,n4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,i4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,s4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r4=`#ifdef USE_TRANSMISSION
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
#endif`,o4=`#ifdef USE_TRANSMISSION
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
#endif`,a4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,h4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,u4=`uniform sampler2D t2D;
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
}`,d4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,m4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,g4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x4=`#include <common>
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
}`,v4=`#if DEPTH_PACKING == 3200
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
}`,y4=`#define DISTANCE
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
}`,b4=`#define DISTANCE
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
}`,_4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w4=`uniform float scale;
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
}`,S4=`uniform vec3 diffuse;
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
}`,T4=`#include <common>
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
}`,E4=`uniform vec3 diffuse;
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
}`,A4=`#define LAMBERT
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
}`,C4=`#define LAMBERT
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
}`,R4=`#define MATCAP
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
}`,P4=`#define MATCAP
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
}`,I4=`#define NORMAL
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
}`,L4=`#define NORMAL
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
}`,D4=`#define PHONG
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
}`,k4=`#define PHONG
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
}`,U4=`#define STANDARD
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
}`,N4=`#define STANDARD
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
}`,z4=`#define TOON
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
}`,F4=`#define TOON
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
}`,O4=`uniform float size;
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
}`,B4=`uniform vec3 diffuse;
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
}`,V4=`#include <common>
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
}`,H4=`uniform vec3 color;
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
}`,G4=`uniform float rotation;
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
}`,W4=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:u3,alphahash_pars_fragment:d3,alphamap_fragment:p3,alphamap_pars_fragment:m3,alphatest_fragment:g3,alphatest_pars_fragment:x3,aomap_fragment:v3,aomap_pars_fragment:y3,batching_pars_vertex:b3,batching_vertex:_3,begin_vertex:M3,beginnormal_vertex:w3,bsdfs:S3,iridescence_fragment:T3,bumpmap_pars_fragment:E3,clipping_planes_fragment:A3,clipping_planes_pars_fragment:C3,clipping_planes_pars_vertex:R3,clipping_planes_vertex:P3,color_fragment:I3,color_pars_fragment:L3,color_pars_vertex:D3,color_vertex:k3,common:U3,cube_uv_reflection_fragment:N3,defaultnormal_vertex:z3,displacementmap_pars_vertex:F3,displacementmap_vertex:O3,emissivemap_fragment:B3,emissivemap_pars_fragment:V3,colorspace_fragment:H3,colorspace_pars_fragment:G3,envmap_fragment:W3,envmap_common_pars_fragment:X3,envmap_pars_fragment:q3,envmap_pars_vertex:j3,envmap_physical_pars_fragment:sm,envmap_vertex:Y3,fog_vertex:Z3,fog_pars_vertex:J3,fog_fragment:$3,fog_pars_fragment:Q3,gradientmap_pars_fragment:K3,lightmap_pars_fragment:tm,lights_lambert_fragment:em,lights_lambert_pars_fragment:nm,lights_pars_begin:im,lights_toon_fragment:rm,lights_toon_pars_fragment:om,lights_phong_fragment:am,lights_phong_pars_fragment:cm,lights_physical_fragment:lm,lights_physical_pars_fragment:fm,lights_fragment_begin:hm,lights_fragment_maps:um,lights_fragment_end:dm,logdepthbuf_fragment:pm,logdepthbuf_pars_fragment:mm,logdepthbuf_pars_vertex:gm,logdepthbuf_vertex:xm,map_fragment:vm,map_pars_fragment:ym,map_particle_fragment:bm,map_particle_pars_fragment:_m,metalnessmap_fragment:Mm,metalnessmap_pars_fragment:wm,morphinstance_vertex:Sm,morphcolor_vertex:Tm,morphnormal_vertex:Em,morphtarget_pars_vertex:Am,morphtarget_vertex:Cm,normal_fragment_begin:Rm,normal_fragment_maps:Pm,normal_pars_fragment:Im,normal_pars_vertex:Lm,normal_vertex:Dm,normalmap_pars_fragment:km,clearcoat_normal_fragment_begin:Um,clearcoat_normal_fragment_maps:Nm,clearcoat_pars_fragment:zm,iridescence_pars_fragment:Fm,opaque_fragment:Om,packing:Bm,premultiplied_alpha_fragment:Vm,project_vertex:Hm,dithering_fragment:Gm,dithering_pars_fragment:Wm,roughnessmap_fragment:Xm,roughnessmap_pars_fragment:qm,shadowmap_pars_fragment:jm,shadowmap_pars_vertex:Ym,shadowmap_vertex:Zm,shadowmask_pars_fragment:Jm,skinbase_vertex:$m,skinning_pars_vertex:Qm,skinning_vertex:Km,skinnormal_vertex:t4,specularmap_fragment:e4,specularmap_pars_fragment:n4,tonemapping_fragment:i4,tonemapping_pars_fragment:s4,transmission_fragment:r4,transmission_pars_fragment:o4,uv_pars_fragment:a4,uv_pars_vertex:c4,uv_vertex:l4,worldpos_vertex:f4,background_vert:h4,background_frag:u4,backgroundCube_vert:d4,backgroundCube_frag:p4,cube_vert:m4,cube_frag:g4,depth_vert:x4,depth_frag:v4,distanceRGBA_vert:y4,distanceRGBA_frag:b4,equirect_vert:_4,equirect_frag:M4,linedashed_vert:w4,linedashed_frag:S4,meshbasic_vert:T4,meshbasic_frag:E4,meshlambert_vert:A4,meshlambert_frag:C4,meshmatcap_vert:R4,meshmatcap_frag:P4,meshnormal_vert:I4,meshnormal_frag:L4,meshphong_vert:D4,meshphong_frag:k4,meshphysical_vert:U4,meshphysical_frag:N4,meshtoon_vert:z4,meshtoon_frag:F4,points_vert:O4,points_frag:B4,shadow_vert:V4,shadow_frag:H4,sprite_vert:G4,sprite_frag:W4},Ot={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},mi={basic:{uniforms:ni([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:ni([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Et(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:ni([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:ni([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:ni([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Et(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:ni([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:ni([Ot.points,Ot.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:ni([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:ni([Ot.common,Ot.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:ni([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:ni([Ot.sprite,Ot.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:ni([Ot.common,Ot.displacementmap,{referencePosition:{value:new at},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:ni([Ot.lights,Ot.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};mi.physical={uniforms:ni([mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var Rc={r:0,b:0,g:0},Ur=new ln,X4=new ve;function q4(i,t,e,n,s,r,a){let o=new Et(0),f=r===!0?0:1,c,h,u=null,l=0,d=null;function p(y){let T=y.isScene===!0?y.background:null;return T&&T.isTexture&&(T=(y.backgroundBlurriness>0?e:t).get(T)),T}function g(y){let T=!1,v=p(y);v===null?m(o,f):v&&v.isColor&&(m(v,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,T){let v=p(T);v&&(v.isCubeTexture||v.mapping===ll)?(h===void 0&&(h=new ce(new Hr(1,1,1),new Ln({name:"BackgroundCubeMaterial",uniforms:Uo(mi.backgroundCube.uniforms),vertexShader:mi.backgroundCube.vertexShader,fragmentShader:mi.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ur.copy(T.backgroundRotation),Ur.x*=-1,Ur.y*=-1,Ur.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ur.y*=-1,Ur.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(X4.makeRotationFromEuler(Ur)),h.material.toneMapped=Se.getTransfer(v.colorSpace)!==Oe,(u!==v||l!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,l=v.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ce(new vs(2,2),new Ln({name:"BackgroundMaterial",uniforms:Uo(mi.background.uniforms),vertexShader:mi.background.vertexShader,fragmentShader:mi.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Se.getTransfer(v.colorSpace)!==Oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||l!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,l=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,T){y.getRGB(Rc,K0(i)),n.buffers.color.setClear(Rc.r,Rc.g,Rc.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(y,T=1){o.set(y),f=T,m(o,f)},getClearAlpha:function(){return f},setClearAlpha:function(y){f=y,m(o,f)},render:g,addToRenderList:x}}function j4(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,a=!1;function o(E,I,H,_,P){let D=!1,z=u(_,H,I);r!==z&&(r=z,c(r.object)),D=d(E,_,H,P),D&&p(E,_,H,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,v(E,I,H,_),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function f(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,I,H){let _=H.wireframe===!0,P=n[E.id];P===void 0&&(P={},n[E.id]=P);let D=P[I.id];D===void 0&&(D={},P[I.id]=D);let z=D[_];return z===void 0&&(z=l(f()),D[_]=z),z}function l(E){let I=[],H=[],_=[];for(let P=0;P<e;P++)I[P]=0,H[P]=0,_[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:_,object:E,attributes:{},index:null}}function d(E,I,H,_){let P=r.attributes,D=I.attributes,z=0,V=H.getAttributes();for(let N in V)if(V[N].location>=0){let R=P[N],B=D[N];if(B===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(B=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(B=E.instanceColor)),R===void 0||R.attribute!==B||B&&R.data!==B.data)return!0;z++}return r.attributesNum!==z||r.index!==_}function p(E,I,H,_){let P={},D=I.attributes,z=0,V=H.getAttributes();for(let N in V)if(V[N].location>=0){let R=D[N];R===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(R=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(R=E.instanceColor));let B={};B.attribute=R,R&&R.data&&(B.data=R.data),P[N]=B,z++}r.attributes=P,r.attributesNum=z,r.index=_}function g(){let E=r.newAttributes;for(let I=0,H=E.length;I<H;I++)E[I]=0}function x(E){m(E,0)}function m(E,I){let H=r.newAttributes,_=r.enabledAttributes,P=r.attributeDivisors;H[E]=1,_[E]===0&&(i.enableVertexAttribArray(E),_[E]=1),P[E]!==I&&(i.vertexAttribDivisor(E,I),P[E]=I)}function y(){let E=r.newAttributes,I=r.enabledAttributes;for(let H=0,_=I.length;H<_;H++)I[H]!==E[H]&&(i.disableVertexAttribArray(H),I[H]=0)}function T(E,I,H,_,P,D,z){z===!0?i.vertexAttribIPointer(E,I,H,P,D):i.vertexAttribPointer(E,I,H,_,P,D)}function v(E,I,H,_){g();let P=_.attributes,D=H.getAttributes(),z=I.defaultAttributeValues;for(let V in D){let N=D[V];if(N.location>=0){let k=P[V];if(k===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(k=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(k=E.instanceColor)),k!==void 0){let R=k.normalized,B=k.itemSize,U=t.get(k);if(U===void 0)continue;let L=U.buffer,C=U.type,O=U.bytesPerElement,X=C===i.INT||C===i.UNSIGNED_INT||k.gpuType===ah;if(k.isInterleavedBufferAttribute){let Q=k.data,Z=Q.stride,J=k.offset;if(Q.isInstancedInterleavedBuffer){for(let F=0;F<N.locationSize;F++)m(N.location+F,Q.meshPerAttribute);E.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let F=0;F<N.locationSize;F++)x(N.location+F);i.bindBuffer(i.ARRAY_BUFFER,L);for(let F=0;F<N.locationSize;F++)T(N.location+F,B/N.locationSize,C,R,Z*O,(J+B/N.locationSize*F)*O,X)}else{if(k.isInstancedBufferAttribute){for(let Q=0;Q<N.locationSize;Q++)m(N.location+Q,k.meshPerAttribute);E.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Q=0;Q<N.locationSize;Q++)x(N.location+Q);i.bindBuffer(i.ARRAY_BUFFER,L);for(let Q=0;Q<N.locationSize;Q++)T(N.location+Q,B/N.locationSize,C,R,B*O,B/N.locationSize*Q*O,X)}}else if(z!==void 0){let R=z[V];if(R!==void 0)switch(R.length){case 2:i.vertexAttrib2fv(N.location,R);break;case 3:i.vertexAttrib3fv(N.location,R);break;case 4:i.vertexAttrib4fv(N.location,R);break;default:i.vertexAttrib1fv(N.location,R)}}}}y()}function S(){A();for(let E in n){let I=n[E];for(let H in I){let _=I[H];for(let P in _)h(_[P].object),delete _[P];delete I[H]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let H in I){let _=I[H];for(let P in _)h(_[P].object),delete _[P];delete I[H]}delete n[E.id]}function w(E){for(let I in n){let H=n[I];if(H[E.id]===void 0)continue;let _=H[E.id];for(let P in _)h(_[P].object),delete _[P];delete H[E.id]}}function A(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:M,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:x,disableUnusedAttributes:y}}function Y4(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function f(c,h,u,l){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],l[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,l,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*l[g];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=f}function Z4(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Fi&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let A=w===Ha&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Os&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==es&&!A)}function f(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=f(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:l,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:S,maxSamples:b}}function J4(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ns,o=new ue,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){let d=u.length!==0||l||n!==0||s;return s=l,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){e=h(u,l,0)},this.setState=function(u,l,d){let p=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let y=r?0:n,T=y*4,v=m.clippingState||null;f.value=v,v=h(p,l,T,d);for(let S=0;S!==T;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){f.value!==e&&(f.value=e,f.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,l,d,p){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=f.value,p!==!0||x===null){let m=d+g*4,y=l.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let T=0,v=d;T!==g;++T,v+=4)a.copy(u[T]).applyMatrix4(y,o),a.normal.toArray(x,v),x[v+3]=a.constant}f.value=x,f.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function $4(i){let t=new WeakMap;function e(a,o){return o===Z1?a.mapping=Ro:o===J1&&(a.mapping=Po),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Z1||o===J1)if(t.has(a)){let f=t.get(a).texture;return e(f,a.mapping)}else{let f=a.image;if(f&&f.height>0){let c=new If(f.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let f=t.get(o);f!==void 0&&(t.delete(o),f.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var No=class extends ur{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,f=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,f=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,f,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wo=4,Qu=[.125,.215,.35,.446,.526,.582],Br=20,R1=new No,Ku=new Et,P1=null,I1=0,L1=0,D1=!1,zr=(1+Math.sqrt(5))/2,_o=1/zr,t0=[new at(-zr,_o,0),new at(zr,_o,0),new at(-_o,0,zr),new at(_o,0,zr),new at(0,zr,-_o),new at(0,zr,_o),new at(-1,1,-1),new at(1,1,-1),new at(-1,1,1),new at(1,1,1)],Kc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){P1=this._renderer.getRenderTarget(),I1=this._renderer.getActiveCubeFace(),L1=this._renderer.getActiveMipmapLevel(),D1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(P1,I1,L1),this._renderer.xr.enabled=D1,t.scissorTest=!1,Pc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ro||t.mapping===Po?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),P1=this._renderer.getRenderTarget(),I1=this._renderer.getActiveCubeFace(),L1=this._renderer.getActiveMipmapLevel(),D1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:gi,minFilter:gi,generateMipmaps:!1,type:Ha,format:Fi,colorSpace:Xo,depthBuffer:!1},s=e0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=e0(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q4(r)),this._blurMaterial=K4(r,t,e)}return s}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,R1)}_sceneToCubeUV(t,e,n,s){let o=new Wn(90,1,e,n),f=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,l=h.toneMapping;h.getClearColor(Ku),h.toneMapping=cr,h.autoClear=!1;let d=new Bi({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),p=new ce(new Hr,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(Ku),g=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(o.up.set(0,f[m],0),o.lookAt(c[m],0,0)):y===1?(o.up.set(0,0,f[m]),o.lookAt(0,c[m],0)):(o.up.set(0,f[m],0),o.lookAt(0,0,c[m]));let T=this._cubeSize;Pc(s,y*T,m>2?T:0,T,T),h.setRenderTarget(s),g&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=l,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ro||t.mapping===Po;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=n0());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ce(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let f=this._cubeSize;Pc(e,0,0,3*f,2*f),n.setRenderTarget(e),n.render(a,R1)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=t0[(s-r-1)%t0.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let f=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ce(this._lodPlanes[s],c),l=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Br-1),g=r/p,x=isFinite(r)?1+Math.floor(h*g):Br;x>Br&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Br}`);let m=[],y=0;for(let w=0;w<Br;++w){let A=w/g,M=Math.exp(-A*A/2);m.push(M),w===0?y+=M:w<x&&(y+=2*M)}for(let w=0;w<m.length;w++)m[w]=m[w]/y;l.envMap.value=t.texture,l.samples.value=x,l.weights.value=m,l.latitudinal.value=a==="latitudinal",o&&(l.poleAxis.value=o);let{_lodMax:T}=this;l.dTheta.value=p,l.mipInt.value=T-n;let v=this._sizeLods[s],S=3*v*(s>T-wo?s-T+wo:0),b=4*(this._cubeSize-v);Pc(e,S,b,3*v,2*v),f.setRenderTarget(e),f.render(u,R1)}};function Q4(i){let t=[],e=[],n=[],s=i,r=i-wo+1+Qu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let f=1/o;a>i-wo?f=Qu[a-i+wo-1]:a===0&&(f=0),n.push(f);let c=1/(o-2),h=-c,u=1+c,l=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,g=3,x=2,m=1,y=new Float32Array(g*p*d),T=new Float32Array(x*p*d),v=new Float32Array(m*p*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,A=b>2?0:-1,M=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];y.set(M,g*p*b),T.set(l,x*p*b);let E=[b,b,b,b,b,b];v.set(E,m*p*b)}let S=new Ce;S.setAttribute("position",new Ke(y,g)),S.setAttribute("uv",new Ke(T,x)),S.setAttribute("faceIndex",new Ke(v,m)),t.push(S),s>wo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function e0(i,t,e){let n=new Ii(i,t,e);return n.texture.mapping=ll,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function K4(i,t,e){let n=new Float32Array(Br),s=new at(0,1,0);return new Ln({name:"SphericalGaussianBlur",defines:{n:Br,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:mh(),fragmentShader:`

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
		`,blending:ar,depthTest:!1,depthWrite:!1})}function n0(){return new Ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:mh(),fragmentShader:`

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
		`,blending:ar,depthTest:!1,depthWrite:!1})}function i0(){return new Ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ar,depthTest:!1,depthWrite:!1})}function mh(){return`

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
	`}function t5(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let f=o.mapping,c=f===Z1||f===J1,h=f===Ro||f===Po;if(c||h){let u=t.get(o),l=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==l)return e===null&&(e=new Kc(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Kc(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let f=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&f++;return f===c}function r(o){let f=o.target;f.removeEventListener("dispose",r);let c=t.get(f);c!==void 0&&(t.delete(f),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function e5(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ka("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function n5(i,t,e,n){let s={},r=new WeakMap;function a(u){let l=u.target;l.index!==null&&t.remove(l.index);for(let p in l.attributes)t.remove(l.attributes[p]);for(let p in l.morphAttributes){let g=l.morphAttributes[p];for(let x=0,m=g.length;x<m;x++)t.remove(g[x])}l.removeEventListener("dispose",a),delete s[l.id];let d=r.get(l);d&&(t.remove(d),r.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function o(u,l){return s[l.id]===!0||(l.addEventListener("dispose",a),s[l.id]=!0,e.memory.geometries++),l}function f(u){let l=u.attributes;for(let p in l)t.update(l[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let g=d[p];for(let x=0,m=g.length;x<m;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(u){let l=[],d=u.index,p=u.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let T=0,v=y.length;T<v;T+=3){let S=y[T+0],b=y[T+1],w=y[T+2];l.push(S,b,b,w,w,S)}}else if(p!==void 0){let y=p.array;g=p.version;for(let T=0,v=y.length/3-1;T<v;T+=3){let S=T+0,b=T+1,w=T+2;l.push(S,b,b,w,w,S)}}else return;let x=new($0(l)?$c:hr)(l,1);x.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function h(u){let l=r.get(u);if(l){let d=u.index;d!==null&&l.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:f,getWireframeAttribute:h}}function i5(i,t,e){let n;function s(l){n=l}let r,a;function o(l){r=l.type,a=l.bytesPerElement}function f(l,d){i.drawElements(n,d,r,l*a),e.update(d,n,1)}function c(l,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,l*a,p),e.update(d,n,p))}function h(l,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,l,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,n,1)}function u(l,d,p,g){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<l.length;m++)c(l[m]/a,d[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,l,0,g,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*g[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=f,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function s5(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r5(i,t,e){let n=new WeakMap,s=new Le;function r(a,o,f){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,l=n.get(o);if(l===void 0||l.count!==u){let M=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",M)};l!==void 0&&l.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),g===!0&&(T=3);let v=o.attributes.position.count*T,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*S*4*u),w=new Do(b,v,S,u);w.type=es,w.needsUpdate=!0;let A=T*4;for(let E=0;E<u;E++){let I=x[E],H=m[E],_=y[E],P=v*S*4*E;for(let D=0;D<I.count;D++){let z=D*A;d===!0&&(s.fromBufferAttribute(I,D),b[P+z+0]=s.x,b[P+z+1]=s.y,b[P+z+2]=s.z,b[P+z+3]=0),p===!0&&(s.fromBufferAttribute(H,D),b[P+z+4]=s.x,b[P+z+5]=s.y,b[P+z+6]=s.z,b[P+z+7]=0),g===!0&&(s.fromBufferAttribute(_,D),b[P+z+8]=s.x,b[P+z+9]=s.y,b[P+z+10]=s.z,b[P+z+11]=_.itemSize===4?s.w:1)}}l={count:u,texture:w,size:new ne(v,S)},n.set(o,l),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;f.getUniforms().setValue(i,"morphTargetBaseInfluence",p),f.getUniforms().setValue(i,"morphTargetInfluences",c)}f.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function o5(i,t,e,n){let s=new WeakMap;function r(f){let c=n.render.frame,h=f.geometry,u=t.get(f,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),f.isInstancedMesh&&(f.hasEventListener("dispose",o)===!1&&f.addEventListener("dispose",o),s.get(f)!==c&&(e.update(f.instanceMatrix,i.ARRAY_BUFFER),f.instanceColor!==null&&e.update(f.instanceColor,i.ARRAY_BUFFER),s.set(f,c))),f.isSkinnedMesh){let l=f.skeleton;s.get(l)!==c&&(l.update(),s.set(l,c))}return u}function a(){s=new WeakMap}function o(f){let c=f.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var dr=class extends qn{constructor(t,e,n,s,r,a,o,f,c,h=To){if(h!==To&&h!==Lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===To&&(n=ns),n===void 0&&h===Lo&&(n=Io),super(null,s,r,a,o,f,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Pi,this.minFilter=f!==void 0?f:Pi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},ed=new qn,s0=new dr(1,1),nd=new Do,id=new Rf,sd=new Qc,r0=[],o0=[],a0=new Float32Array(16),c0=new Float32Array(9),l0=new Float32Array(4);function jo(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=r0[s];if(r===void 0&&(r=new Float32Array(s),r0[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hl(i,t){let e=o0[t];e===void 0&&(e=new Int32Array(t),o0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function a5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function c5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function l5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function f5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function h5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(Mn(e,n))return;l0.set(n),i.uniformMatrix2fv(this.addr,!1,l0),wn(e,n)}}function u5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(Mn(e,n))return;c0.set(n),i.uniformMatrix3fv(this.addr,!1,c0),wn(e,n)}}function d5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(Mn(e,n))return;a0.set(n),i.uniformMatrix4fv(this.addr,!1,a0),wn(e,n)}}function p5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function m5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function g5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function x5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function v5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function y5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function b5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function _5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function M5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(s0.compareFunction=J0,r=s0):r=ed,e.setTexture2D(t||r,s)}function w5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||id,s)}function S5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||sd,s)}function T5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||nd,s)}function E5(i){switch(i){case 5126:return a5;case 35664:return c5;case 35665:return l5;case 35666:return f5;case 35674:return h5;case 35675:return u5;case 35676:return d5;case 5124:case 35670:return p5;case 35667:case 35671:return m5;case 35668:case 35672:return g5;case 35669:case 35673:return x5;case 5125:return v5;case 36294:return y5;case 36295:return b5;case 36296:return _5;case 35678:case 36198:case 36298:case 36306:case 35682:return M5;case 35679:case 36299:case 36307:return w5;case 35680:case 36300:case 36308:case 36293:return S5;case 36289:case 36303:case 36311:case 36292:return T5}}function A5(i,t){i.uniform1fv(this.addr,t)}function C5(i,t){let e=jo(t,this.size,2);i.uniform2fv(this.addr,e)}function R5(i,t){let e=jo(t,this.size,3);i.uniform3fv(this.addr,e)}function P5(i,t){let e=jo(t,this.size,4);i.uniform4fv(this.addr,e)}function I5(i,t){let e=jo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function L5(i,t){let e=jo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function D5(i,t){let e=jo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function k5(i,t){i.uniform1iv(this.addr,t)}function U5(i,t){i.uniform2iv(this.addr,t)}function N5(i,t){i.uniform3iv(this.addr,t)}function z5(i,t){i.uniform4iv(this.addr,t)}function F5(i,t){i.uniform1uiv(this.addr,t)}function O5(i,t){i.uniform2uiv(this.addr,t)}function B5(i,t){i.uniform3uiv(this.addr,t)}function V5(i,t){i.uniform4uiv(this.addr,t)}function H5(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||ed,r[a])}function G5(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||id,r[a])}function W5(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||sd,r[a])}function X5(i,t,e){let n=this.cache,s=t.length,r=hl(e,s);Mn(n,r)||(i.uniform1iv(this.addr,r),wn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nd,r[a])}function q5(i){switch(i){case 5126:return A5;case 35664:return C5;case 35665:return R5;case 35666:return P5;case 35674:return I5;case 35675:return L5;case 35676:return D5;case 5124:case 35670:return k5;case 35667:case 35671:return U5;case 35668:case 35672:return N5;case 35669:case 35673:return z5;case 5125:return F5;case 36294:return O5;case 36295:return B5;case 36296:return V5;case 35678:case 36198:case 36298:case 36306:case 35682:return H5;case 35679:case 36299:case 36307:return G5;case 35680:case 36300:case 36308:case 36293:return W5;case 36289:case 36303:case 36311:case 36292:return X5}}var Lf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=E5(e.type)}},Df=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=q5(e.type)}},kf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},k1=/(\w+)(\])?(\[|\.)?/g;function f0(i,t){i.seq.push(t),i.map[t.id]=t}function j5(i,t,e){let n=i.name,s=n.length;for(k1.lastIndex=0;;){let r=k1.exec(n),a=k1.lastIndex,o=r[1],f=r[2]==="]",c=r[3];if(f&&(o=o|0),c===void 0||c==="["&&a+2===s){f0(e,c===void 0?new Lf(o,i,t):new Df(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new kf(o),f0(e,u)),e=u}}}var Ao=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);j5(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],f=n[o.id];f.needsUpdate!==!1&&o.setValue(t,f.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function h0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Y5=37297,Z5=0;function J5(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var u0=new ue;function $5(i){Se._getMatrix(u0,Se.workingColorSpace,i);let t=`mat3( ${u0.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case fl:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function d0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+J5(i.getShaderSource(t),a)}else return s}function Q5(i,t){let e=$5(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function K5(i,t){let e;switch(t){case wp:e="Linear";break;case Sp:e="Reinhard";break;case Tp:e="Cineon";break;case Ep:e="ACESFilmic";break;case Cp:e="AgX";break;case Rp:e="Neutral";break;case Ap:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ic=new at;function tg(){Se.getLuminanceCoefficients(Ic);let i=Ic.x.toFixed(4),t=Ic.y.toFixed(4),e=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function eg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ua).join(`
`)}function ng(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ig(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ua(i){return i!==""}function p0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function m0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var sg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uf(i){return i.replace(sg,og)}var rg=new Map;function og(i,t){let e=oe[t];if(e===void 0){let n=rg.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uf(e)}var ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(i){return i.replace(ag,cg)}function cg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function x0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function lg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===cl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===rh?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Us&&(t="SHADOWMAP_TYPE_VSM"),t}function fg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ro:case Po:t="ENVMAP_TYPE_CUBE";break;case ll:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Po:t="ENVMAP_MODE_REFRACTION";break}return t}function ug(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case oh:t="ENVMAP_BLENDING_MULTIPLY";break;case _p:t="ENVMAP_BLENDING_MIX";break;case Mp:t="ENVMAP_BLENDING_ADD";break}return t}function dg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function pg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,f=lg(e),c=fg(e),h=hg(e),u=ug(e),l=dg(e),d=eg(e),p=ng(r),g=s.createProgram(),x,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ua).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ua).join(`
`),m.length>0&&(m+=`
`)):(x=[x0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ua).join(`
`),m=[x0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==cr?"#define TONE_MAPPING":"",e.toneMapping!==cr?oe.tonemapping_pars_fragment:"",e.toneMapping!==cr?K5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Q5("linearToOutputTexel",e.outputColorSpace),tg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ua).join(`
`)),a=Uf(a),a=p0(a,e),a=m0(a,e),o=Uf(o),o=p0(o,e),o=m0(o,e),a=g0(a),o=g0(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===Iu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Iu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=y+x+a,v=y+m+o,S=h0(s,s.VERTEX_SHADER,T),b=h0(s,s.FRAGMENT_SHADER,v);s.attachShader(g,S),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(I){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(g).trim(),_=s.getShaderInfoLog(S).trim(),P=s.getShaderInfoLog(b).trim(),D=!0,z=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,b);else{let V=d0(s,S,"vertex"),N=d0(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+V+`
`+N)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(_===""||P==="")&&(z=!1);z&&(I.diagnostics={runnable:D,programLog:H,vertexShader:{log:_,prefix:x},fragmentShader:{log:P,prefix:m}})}s.deleteShader(S),s.deleteShader(b),A=new Ao(s,g),M=ig(s,g)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,Y5)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Z5++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=b,this}var mg=0,Nf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new zf(t),e.set(t,n)),n}},zf=class{constructor(t){this.id=mg++,this.code=t,this.usedTimes=0}};function gg(i,t,e,n,s,r,a){let o=new Jc,f=new Nf,c=new Set,h=[],u=s.logarithmicDepthBuffer,l=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,E,I,H,_){let P=H.fog,D=_.geometry,z=M.isMeshStandardMaterial?H.environment:null,V=(M.isMeshStandardMaterial?e:t).get(M.envMap||z),N=V&&V.mapping===ll?V.image.height:null,k=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let R=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,B=R!==void 0?R.length:0,U=0;D.morphAttributes.position!==void 0&&(U=1),D.morphAttributes.normal!==void 0&&(U=2),D.morphAttributes.color!==void 0&&(U=3);let L,C,O,X;if(k){let Lt=mi[k];L=Lt.vertexShader,C=Lt.fragmentShader}else L=M.vertexShader,C=M.fragmentShader,f.update(M),O=f.getVertexShaderID(M),X=f.getFragmentShaderID(M);let Q=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),J=_.isInstancedMesh===!0,F=_.isBatchedMesh===!0,$=!!M.map,j=!!M.matcap,q=!!V,W=!!M.aoMap,ot=!!M.lightMap,ft=!!M.bumpMap,nt=!!M.normalMap,et=!!M.displacementMap,rt=!!M.emissiveMap,K=!!M.metalnessMap,Y=!!M.roughnessMap,G=M.anisotropy>0,it=M.clearcoat>0,ut=M.dispersion>0,ct=M.iridescence>0,dt=M.sheen>0,St=M.transmission>0,bt=G&&!!M.anisotropyMap,Rt=it&&!!M.clearcoatMap,gt=it&&!!M.clearcoatNormalMap,pt=it&&!!M.clearcoatRoughnessMap,Tt=ct&&!!M.iridescenceMap,It=ct&&!!M.iridescenceThicknessMap,Dt=dt&&!!M.sheenColorMap,Pt=dt&&!!M.sheenRoughnessMap,Ut=!!M.specularMap,Ft=!!M.specularColorMap,Gt=!!M.specularIntensityMap,ht=St&&!!M.transmissionMap,_t=St&&!!M.thicknessMap,tt=!!M.gradientMap,lt=!!M.alphaMap,mt=M.alphaTest>0,yt=!!M.alphaHash,At=!!M.extensions,Nt=cr;M.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let Ht={shaderID:k,shaderType:M.type,shaderName:M.name,vertexShader:L,fragmentShader:C,defines:M.defines,customVertexShaderID:O,customFragmentShaderID:X,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:F,batchingColor:F&&_._colorsTexture!==null,instancing:J,instancingColor:J&&_.instanceColor!==null,instancingMorph:J&&_.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Xo,alphaToCoverage:!!M.alphaToCoverage,map:$,matcap:j,envMap:q,envMapMode:q&&V.mapping,envMapCubeUVHeight:N,aoMap:W,lightMap:ot,bumpMap:ft,normalMap:nt,displacementMap:l&&et,emissiveMap:rt,normalMapObjectSpace:nt&&M.normalMapType===kp,normalMapTangentSpace:nt&&M.normalMapType===ph,metalnessMap:K,roughnessMap:Y,anisotropy:G,anisotropyMap:bt,clearcoat:it,clearcoatMap:Rt,clearcoatNormalMap:gt,clearcoatRoughnessMap:pt,dispersion:ut,iridescence:ct,iridescenceMap:Tt,iridescenceThicknessMap:It,sheen:dt,sheenColorMap:Dt,sheenRoughnessMap:Pt,specularMap:Ut,specularColorMap:Ft,specularIntensityMap:Gt,transmission:St,transmissionMap:ht,thicknessMap:_t,gradientMap:tt,opaque:M.transparent===!1&&M.blending===So&&M.alphaToCoverage===!1,alphaMap:lt,alphaTest:mt,alphaHash:yt,combine:M.combine,mapUv:$&&g(M.map.channel),aoMapUv:W&&g(M.aoMap.channel),lightMapUv:ot&&g(M.lightMap.channel),bumpMapUv:ft&&g(M.bumpMap.channel),normalMapUv:nt&&g(M.normalMap.channel),displacementMapUv:et&&g(M.displacementMap.channel),emissiveMapUv:rt&&g(M.emissiveMap.channel),metalnessMapUv:K&&g(M.metalnessMap.channel),roughnessMapUv:Y&&g(M.roughnessMap.channel),anisotropyMapUv:bt&&g(M.anisotropyMap.channel),clearcoatMapUv:Rt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:It&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(M.sheenRoughnessMap.channel),specularMapUv:Ut&&g(M.specularMap.channel),specularColorMapUv:Ft&&g(M.specularColorMap.channel),specularIntensityMapUv:Gt&&g(M.specularIntensityMap.channel),transmissionMapUv:ht&&g(M.transmissionMap.channel),thicknessMapUv:_t&&g(M.thicknessMap.channel),alphaMapUv:lt&&g(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(nt||G),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!D.attributes.uv&&($||lt),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Z,skinning:_.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:U,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:$&&M.map.isVideoTexture===!0&&Se.getTransfer(M.map.colorSpace)===Oe,decodeVideoTextureEmissive:rt&&M.emissiveMap.isVideoTexture===!0&&Se.getTransfer(M.emissiveMap.colorSpace)===Oe,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===en,flipSided:M.side===Xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:At&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(At&&M.extensions.multiDraw===!0||F)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ht.vertexUv1s=c.has(1),Ht.vertexUv2s=c.has(2),Ht.vertexUv3s=c.has(3),c.clear(),Ht}function m(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let I in M.defines)E.push(I),E.push(M.defines[I]);return M.isRawShaderMaterial===!1&&(y(E,M),T(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function y(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function T(M,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let E=p[M.type],I;if(E){let H=mi[E];I=o3.clone(H.uniforms)}else I=M.uniforms;return I}function S(M,E){let I;for(let H=0,_=h.length;H<_;H++){let P=h[H];if(P.cacheKey===E){I=P,++I.usedTimes;break}}return I===void 0&&(I=new pg(i,E,M,r),h.push(I)),I}function b(M){if(--M.usedTimes===0){let E=h.indexOf(M);h[E]=h[h.length-1],h.pop(),M.destroy()}}function w(M){f.remove(M)}function A(){f.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:A}}function xg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,f){i.get(a)[o]=f}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function vg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function v0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function y0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,l,d,p,g,x){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:l,material:d,groupOrder:p,renderOrder:u.renderOrder,z:g,group:x},i[t]=m):(m.id=u.id,m.object=u,m.geometry=l,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=g,m.group=x),t++,m}function o(u,l,d,p,g,x){let m=a(u,l,d,p,g,x);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function f(u,l,d,p,g,x){let m=a(u,l,d,p,g,x);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,l){e.length>1&&e.sort(u||vg),n.length>1&&n.sort(l||v0),s.length>1&&s.sort(l||v0)}function h(){for(let u=t,l=i.length;u<l;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:f,finish:h,sort:c}}function yg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new y0,i.set(n,[a])):s>=r.length?(a=new y0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function bg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new at,color:new Et};break;case"SpotLight":e={position:new at,direction:new at,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new at,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new at,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new at,halfWidth:new at,halfHeight:new at};break}return i[t.id]=e,e}}}function _g(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Mg=0;function wg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Sg(i){let t=new bg,e=_g(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new at);let s=new at,r=new ve,a=new ve;function o(c){let h=0,u=0,l=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,g=0,x=0,m=0,y=0,T=0,v=0,S=0,b=0,w=0;c.sort(wg);for(let M=0,E=c.length;M<E;M++){let I=c[M],H=I.color,_=I.intensity,P=I.distance,D=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=H.r*_,u+=H.g*_,l+=H.b*_;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],_);w++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let V=I.shadow,N=e.get(I);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=I.shadow.matrix,y++}n.directional[d]=z,d++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(H).multiplyScalar(_),z.distance=P,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[g]=z;let V=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,V.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[g]=V.matrix,I.castShadow){let N=e.get(I);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.spotShadow[g]=N,n.spotShadowMap[g]=D,v++}g++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(H).multiplyScalar(_),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=z,x++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let V=I.shadow,N=e.get(I);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,N.shadowCameraNear=V.camera.near,N.shadowCameraFar=V.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=D,n.pointShadowMatrix[p]=I.shadow.matrix,T++}n.point[p]=z,p++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(_),z.groundColor.copy(I.groundColor).multiplyScalar(_),n.hemi[m]=z,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=l;let A=n.hash;(A.directionalLength!==d||A.pointLength!==p||A.spotLength!==g||A.rectAreaLength!==x||A.hemiLength!==m||A.numDirectionalShadows!==y||A.numPointShadows!==T||A.numSpotShadows!==v||A.numSpotMaps!==S||A.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=v+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,A.directionalLength=d,A.pointLength=p,A.spotLength=g,A.rectAreaLength=x,A.hemiLength=m,A.numDirectionalShadows=y,A.numPointShadows=T,A.numSpotShadows=v,A.numSpotMaps=S,A.numLightProbes=w,n.version=Mg++)}function f(c,h){let u=0,l=0,d=0,p=0,g=0,x=h.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let T=c[m];if(T.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),u++}else if(T.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),d++}else if(T.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(x),a.identity(),r.copy(T.matrixWorld),r.premultiply(x),a.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(T.isPointLight){let v=n.point[l];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(x),l++}else if(T.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(x),g++}}}return{setup:o,setupView:f,state:n}}function b0(i){let t=new Sg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function f(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:f,pushLight:r,pushShadow:a}}function Tg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new b0(i),t.set(s,[o])):r>=a.length?(o=new b0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ff=class extends xs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Of=class extends xs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ag=`uniform sampler2D shadow_pass;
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
}`;function Cg(i,t,e){let n=new Fa,s=new ne,r=new ne,a=new Le,o=new Ff({depthPacking:Dp}),f=new Of,c={},h=e.maxTextureSize,u={[lr]:Xn,[Xn]:lr,[en]:en},l=new Ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:Eg,fragmentShader:Ag}),d=l.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ce;p.setAttribute("position",new Ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ce(p,l),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cl;let m=this.type;this.render=function(b,w,A){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),H=i.state;H.setBlending(ar),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let _=m!==Us&&this.type===Us,P=m===Us&&this.type!==Us;for(let D=0,z=b.length;D<z;D++){let V=b[D],N=V.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();if(s.multiply(k),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,N.mapSize.y=r.y)),N.map===null||_===!0||P===!0){let B=this.type!==Us?{minFilter:Pi,magFilter:Pi}:{};N.map!==null&&N.map.dispose(),N.map=new Ii(s.x,s.y,B),N.map.texture.name=V.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let R=N.getViewportCount();for(let B=0;B<R;B++){let U=N.getViewport(B);a.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),H.viewport(a),N.updateMatrices(V,B),n=N.getFrustum(),v(w,A,N.camera,V,this.type)}N.isPointLightShadow!==!0&&this.type===Us&&y(N,A),N.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(M,E,I)};function y(b,w){let A=t.update(g);l.defines.VSM_SAMPLES!==b.blurSamples&&(l.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ii(s.x,s.y)),l.uniforms.shadow_pass.value=b.map.texture,l.uniforms.resolution.value=b.mapSize,l.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,A,l,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,A,d,g,null)}function T(b,w,A,M){let E=null,I=A.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)E=I;else if(E=A.isPointLight===!0?f:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let H=E.uuid,_=w.uuid,P=c[H];P===void 0&&(P={},c[H]=P);let D=P[_];D===void 0&&(D=E.clone(),P[_]=D,w.addEventListener("dispose",S)),E=D}if(E.visible=w.visible,E.wireframe=w.wireframe,M===Us?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:u[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,A.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let H=i.properties.get(E);H.light=A}return E}function v(b,w,A,M,E){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===Us)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,b.matrixWorld);let _=t.update(b),P=b.material;if(Array.isArray(P)){let D=_.groups;for(let z=0,V=D.length;z<V;z++){let N=D[z],k=P[N.materialIndex];if(k&&k.visible){let R=T(b,k,M,E);b.onBeforeShadow(i,b,w,A,_,R,N),i.renderBufferDirect(A,null,_,R,b,N),b.onAfterShadow(i,b,w,A,_,R,N)}}}else if(P.visible){let D=T(b,P,M,E);b.onBeforeShadow(i,b,w,A,_,D,null),i.renderBufferDirect(A,null,_,D,b,null),b.onAfterShadow(i,b,w,A,_,D,null)}}let H=b.children;for(let _=0,P=H.length;_<P;_++)v(H[_],w,A,M,E)}function S(b){b.target.removeEventListener("dispose",S);for(let A in c){let M=c[A],E=b.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}var Rg={[H1]:G1,[W1]:j1,[X1]:Y1,[Co]:q1,[G1]:H1,[j1]:W1,[Y1]:X1,[q1]:Co};function Pg(i,t){function e(){let ht=!1,_t=new Le,tt=null,lt=new Le(0,0,0,0);return{setMask:function(mt){tt!==mt&&!ht&&(i.colorMask(mt,mt,mt,mt),tt=mt)},setLocked:function(mt){ht=mt},setClear:function(mt,yt,At,Nt,Ht){Ht===!0&&(mt*=Nt,yt*=Nt,At*=Nt),_t.set(mt,yt,At,Nt),lt.equals(_t)===!1&&(i.clearColor(mt,yt,At,Nt),lt.copy(_t))},reset:function(){ht=!1,tt=null,lt.set(-1,0,0,0)}}}function n(){let ht=!1,_t=!1,tt=null,lt=null,mt=null;return{setReversed:function(yt){if(_t!==yt){let At=t.get("EXT_clip_control");_t?At.clipControlEXT(At.LOWER_LEFT_EXT,At.ZERO_TO_ONE_EXT):At.clipControlEXT(At.LOWER_LEFT_EXT,At.NEGATIVE_ONE_TO_ONE_EXT);let Nt=mt;mt=null,this.setClear(Nt)}_t=yt},getReversed:function(){return _t},setTest:function(yt){yt?Q(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(yt){tt!==yt&&!ht&&(i.depthMask(yt),tt=yt)},setFunc:function(yt){if(_t&&(yt=Rg[yt]),lt!==yt){switch(yt){case H1:i.depthFunc(i.NEVER);break;case G1:i.depthFunc(i.ALWAYS);break;case W1:i.depthFunc(i.LESS);break;case Co:i.depthFunc(i.LEQUAL);break;case X1:i.depthFunc(i.EQUAL);break;case q1:i.depthFunc(i.GEQUAL);break;case j1:i.depthFunc(i.GREATER);break;case Y1:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=yt}},setLocked:function(yt){ht=yt},setClear:function(yt){mt!==yt&&(_t&&(yt=1-yt),i.clearDepth(yt),mt=yt)},reset:function(){ht=!1,tt=null,lt=null,mt=null,_t=!1}}}function s(){let ht=!1,_t=null,tt=null,lt=null,mt=null,yt=null,At=null,Nt=null,Ht=null;return{setTest:function(Lt){ht||(Lt?Q(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(Lt){_t!==Lt&&!ht&&(i.stencilMask(Lt),_t=Lt)},setFunc:function(Lt,Xt,Wt){(tt!==Lt||lt!==Xt||mt!==Wt)&&(i.stencilFunc(Lt,Xt,Wt),tt=Lt,lt=Xt,mt=Wt)},setOp:function(Lt,Xt,Wt){(yt!==Lt||At!==Xt||Nt!==Wt)&&(i.stencilOp(Lt,Xt,Wt),yt=Lt,At=Xt,Nt=Wt)},setLocked:function(Lt){ht=Lt},setClear:function(Lt){Ht!==Lt&&(i.clearStencil(Lt),Ht=Lt)},reset:function(){ht=!1,_t=null,tt=null,lt=null,mt=null,yt=null,At=null,Nt=null,Ht=null}}}let r=new e,a=new n,o=new s,f=new WeakMap,c=new WeakMap,h={},u={},l=new WeakMap,d=[],p=null,g=!1,x=null,m=null,y=null,T=null,v=null,S=null,b=null,w=new Et(0,0,0),A=0,M=!1,E=null,I=null,H=null,_=null,P=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,V=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=V>=2);let k=null,R={},B=i.getParameter(i.SCISSOR_BOX),U=i.getParameter(i.VIEWPORT),L=new Le().fromArray(B),C=new Le().fromArray(U);function O(ht,_t,tt,lt){let mt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(ht,yt),i.texParameteri(ht,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ht,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let At=0;At<tt;At++)ht===i.TEXTURE_3D||ht===i.TEXTURE_2D_ARRAY?i.texImage3D(_t,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(_t+At,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return yt}let X={};X[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Q(i.DEPTH_TEST),a.setFunc(Co),ft(!1),nt(Mu),Q(i.CULL_FACE),W(ar);function Q(ht){h[ht]!==!0&&(i.enable(ht),h[ht]=!0)}function Z(ht){h[ht]!==!1&&(i.disable(ht),h[ht]=!1)}function J(ht,_t){return u[ht]!==_t?(i.bindFramebuffer(ht,_t),u[ht]=_t,ht===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=_t),ht===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=_t),!0):!1}function F(ht,_t){let tt=d,lt=!1;if(ht){tt=l.get(_t),tt===void 0&&(tt=[],l.set(_t,tt));let mt=ht.textures;if(tt.length!==mt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,At=mt.length;yt<At;yt++)tt[yt]=i.COLOR_ATTACHMENT0+yt;tt.length=mt.length,lt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,lt=!0);lt&&i.drawBuffers(tt)}function $(ht){return p!==ht?(i.useProgram(ht),p=ht,!0):!1}let j={[Fr]:i.FUNC_ADD,[sp]:i.FUNC_SUBTRACT,[rp]:i.FUNC_REVERSE_SUBTRACT};j[op]=i.MIN,j[ap]=i.MAX;let q={[cp]:i.ZERO,[lp]:i.ONE,[fp]:i.SRC_COLOR,[B1]:i.SRC_ALPHA,[gp]:i.SRC_ALPHA_SATURATE,[pp]:i.DST_COLOR,[up]:i.DST_ALPHA,[hp]:i.ONE_MINUS_SRC_COLOR,[V1]:i.ONE_MINUS_SRC_ALPHA,[mp]:i.ONE_MINUS_DST_COLOR,[dp]:i.ONE_MINUS_DST_ALPHA,[xp]:i.CONSTANT_COLOR,[vp]:i.ONE_MINUS_CONSTANT_COLOR,[yp]:i.CONSTANT_ALPHA,[bp]:i.ONE_MINUS_CONSTANT_ALPHA};function W(ht,_t,tt,lt,mt,yt,At,Nt,Ht,Lt){if(ht===ar){g===!0&&(Z(i.BLEND),g=!1);return}if(g===!1&&(Q(i.BLEND),g=!0),ht!==ip){if(ht!==x||Lt!==M){if((m!==Fr||v!==Fr)&&(i.blendEquation(i.FUNC_ADD),m=Fr,v=Fr),Lt)switch(ht){case So:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xc:i.blendFunc(i.ONE,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Su:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ht);break}else switch(ht){case So:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Su:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ht);break}y=null,T=null,S=null,b=null,w.set(0,0,0),A=0,x=ht,M=Lt}return}mt=mt||_t,yt=yt||tt,At=At||lt,(_t!==m||mt!==v)&&(i.blendEquationSeparate(j[_t],j[mt]),m=_t,v=mt),(tt!==y||lt!==T||yt!==S||At!==b)&&(i.blendFuncSeparate(q[tt],q[lt],q[yt],q[At]),y=tt,T=lt,S=yt,b=At),(Nt.equals(w)===!1||Ht!==A)&&(i.blendColor(Nt.r,Nt.g,Nt.b,Ht),w.copy(Nt),A=Ht),x=ht,M=!1}function ot(ht,_t){ht.side===en?Z(i.CULL_FACE):Q(i.CULL_FACE);let tt=ht.side===Xn;_t&&(tt=!tt),ft(tt),ht.blending===So&&ht.transparent===!1?W(ar):W(ht.blending,ht.blendEquation,ht.blendSrc,ht.blendDst,ht.blendEquationAlpha,ht.blendSrcAlpha,ht.blendDstAlpha,ht.blendColor,ht.blendAlpha,ht.premultipliedAlpha),a.setFunc(ht.depthFunc),a.setTest(ht.depthTest),a.setMask(ht.depthWrite),r.setMask(ht.colorWrite);let lt=ht.stencilWrite;o.setTest(lt),lt&&(o.setMask(ht.stencilWriteMask),o.setFunc(ht.stencilFunc,ht.stencilRef,ht.stencilFuncMask),o.setOp(ht.stencilFail,ht.stencilZFail,ht.stencilZPass)),rt(ht.polygonOffset,ht.polygonOffsetFactor,ht.polygonOffsetUnits),ht.alphaToCoverage===!0?Q(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(ht){E!==ht&&(ht?i.frontFace(i.CW):i.frontFace(i.CCW),E=ht)}function nt(ht){ht!==ep?(Q(i.CULL_FACE),ht!==I&&(ht===Mu?i.cullFace(i.BACK):ht===np?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),I=ht}function et(ht){ht!==H&&(z&&i.lineWidth(ht),H=ht)}function rt(ht,_t,tt){ht?(Q(i.POLYGON_OFFSET_FILL),(_!==_t||P!==tt)&&(i.polygonOffset(_t,tt),_=_t,P=tt)):Z(i.POLYGON_OFFSET_FILL)}function K(ht){ht?Q(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function Y(ht){ht===void 0&&(ht=i.TEXTURE0+D-1),k!==ht&&(i.activeTexture(ht),k=ht)}function G(ht,_t,tt){tt===void 0&&(k===null?tt=i.TEXTURE0+D-1:tt=k);let lt=R[tt];lt===void 0&&(lt={type:void 0,texture:void 0},R[tt]=lt),(lt.type!==ht||lt.texture!==_t)&&(k!==tt&&(i.activeTexture(tt),k=tt),i.bindTexture(ht,_t||X[ht]),lt.type=ht,lt.texture=_t)}function it(){let ht=R[k];ht!==void 0&&ht.type!==void 0&&(i.bindTexture(ht.type,null),ht.type=void 0,ht.texture=void 0)}function ut(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ht){console.error("THREE.WebGLState:",ht)}}function ct(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ht){console.error("THREE.WebGLState:",ht)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch(ht){console.error("THREE.WebGLState:",ht)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(ht){console.error("THREE.WebGLState:",ht)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ht){console.error("THREE.WebGLState:",ht)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ht){console.error("THREE.WebGLState:",ht)}}function gt(){try{i.texStorage2D.apply(i,arguments)}catch(ht){console.error("THREE.WebGLState:",ht)}}function pt(){try{i.texStorage3D.apply(i,arguments)}catch(ht){console.error("THREE.WebGLState:",ht)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(ht){console.error("THREE.WebGLState:",ht)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(ht){console.error("THREE.WebGLState:",ht)}}function Dt(ht){L.equals(ht)===!1&&(i.scissor(ht.x,ht.y,ht.z,ht.w),L.copy(ht))}function Pt(ht){C.equals(ht)===!1&&(i.viewport(ht.x,ht.y,ht.z,ht.w),C.copy(ht))}function Ut(ht,_t){let tt=c.get(_t);tt===void 0&&(tt=new WeakMap,c.set(_t,tt));let lt=tt.get(ht);lt===void 0&&(lt=i.getUniformBlockIndex(_t,ht.name),tt.set(ht,lt))}function Ft(ht,_t){let lt=c.get(_t).get(ht);f.get(_t)!==lt&&(i.uniformBlockBinding(_t,lt,ht.__bindingPointIndex),f.set(_t,lt))}function Gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,R={},u={},l=new WeakMap,d=[],p=null,g=!1,x=null,m=null,y=null,T=null,v=null,S=null,b=null,w=new Et(0,0,0),A=0,M=!1,E=null,I=null,H=null,_=null,P=null,L.set(0,0,i.canvas.width,i.canvas.height),C.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Q,disable:Z,bindFramebuffer:J,drawBuffers:F,useProgram:$,setBlending:W,setMaterial:ot,setFlipSided:ft,setCullFace:nt,setLineWidth:et,setPolygonOffset:rt,setScissorTest:K,activeTexture:Y,bindTexture:G,unbindTexture:it,compressedTexImage2D:ut,compressedTexImage3D:ct,texImage2D:Tt,texImage3D:It,updateUBOMapping:Ut,uniformBlockBinding:Ft,texStorage2D:gt,texStorage3D:pt,texSubImage2D:dt,texSubImage3D:St,compressedTexSubImage2D:bt,compressedTexSubImage3D:Rt,scissor:Dt,viewport:Pt,reset:Gt}}function _0(i,t,e,n){let s=Ig(n);switch(e){case W0:return i*t;case q0:return i*t;case j0:return i*t*2;case fh:return i*t/s.components*s.byteLength;case hh:return i*t/s.components*s.byteLength;case Y0:return i*t*2/s.components*s.byteLength;case uh:return i*t*2/s.components*s.byteLength;case X0:return i*t*3/s.components*s.byteLength;case Fi:return i*t*4/s.components*s.byteLength;case dh:return i*t*4/s.components*s.byteLength;case Bc:case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hc:case Gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case K1:case ef:return Math.max(i,16)*Math.max(t,8)/4;case Q1:case tf:return Math.max(i,8)*Math.max(t,8)/2;case nf:case sf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case of:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case af:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case cf:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case lf:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ff:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case hf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case uf:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case df:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case pf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case mf:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case gf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xf:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case yf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wc:case bf:case _f:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Z0:case Mf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case wf:case Sf:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ig(i){switch(i){case Os:case V0:return{byteLength:1,components:1};case za:case H0:case Ha:return{byteLength:2,components:1};case ch:case lh:return{byteLength:2,components:4};case ns:case ah:case es:return{byteLength:4,components:1};case G0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Lg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ne,h=new WeakMap,u,l=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(Y,G){return d?new OffscreenCanvas(Y,G):Yc("canvas")}function g(Y,G,it){let ut=1,ct=K(Y);if((ct.width>it||ct.height>it)&&(ut=it/Math.max(ct.width,ct.height)),ut<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let dt=Math.floor(ut*ct.width),St=Math.floor(ut*ct.height);u===void 0&&(u=p(dt,St));let bt=G?p(dt,St):u;return bt.width=dt,bt.height=St,bt.getContext("2d").drawImage(Y,0,0,dt,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+dt+"x"+St+")."),bt}else return"data"in Y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),Y;return Y}function x(Y){return Y.generateMipmaps}function m(Y){i.generateMipmap(Y)}function y(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(Y,G,it,ut,ct=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let dt=G;if(G===i.RED&&(it===i.FLOAT&&(dt=i.R32F),it===i.HALF_FLOAT&&(dt=i.R16F),it===i.UNSIGNED_BYTE&&(dt=i.R8)),G===i.RED_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.R8UI),it===i.UNSIGNED_SHORT&&(dt=i.R16UI),it===i.UNSIGNED_INT&&(dt=i.R32UI),it===i.BYTE&&(dt=i.R8I),it===i.SHORT&&(dt=i.R16I),it===i.INT&&(dt=i.R32I)),G===i.RG&&(it===i.FLOAT&&(dt=i.RG32F),it===i.HALF_FLOAT&&(dt=i.RG16F),it===i.UNSIGNED_BYTE&&(dt=i.RG8)),G===i.RG_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.RG8UI),it===i.UNSIGNED_SHORT&&(dt=i.RG16UI),it===i.UNSIGNED_INT&&(dt=i.RG32UI),it===i.BYTE&&(dt=i.RG8I),it===i.SHORT&&(dt=i.RG16I),it===i.INT&&(dt=i.RG32I)),G===i.RGB_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),it===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),it===i.UNSIGNED_INT&&(dt=i.RGB32UI),it===i.BYTE&&(dt=i.RGB8I),it===i.SHORT&&(dt=i.RGB16I),it===i.INT&&(dt=i.RGB32I)),G===i.RGBA_INTEGER&&(it===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),it===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),it===i.UNSIGNED_INT&&(dt=i.RGBA32UI),it===i.BYTE&&(dt=i.RGBA8I),it===i.SHORT&&(dt=i.RGBA16I),it===i.INT&&(dt=i.RGBA32I)),G===i.RGB&&it===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),G===i.RGBA){let St=ct?fl:Se.getTransfer(ut);it===i.FLOAT&&(dt=i.RGBA32F),it===i.HALF_FLOAT&&(dt=i.RGBA16F),it===i.UNSIGNED_BYTE&&(dt=St===Oe?i.SRGB8_ALPHA8:i.RGBA8),it===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),it===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function v(Y,G){let it;return Y?G===null||G===ns||G===Io?it=i.DEPTH24_STENCIL8:G===es?it=i.DEPTH32F_STENCIL8:G===za&&(it=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):G===null||G===ns||G===Io?it=i.DEPTH_COMPONENT24:G===es?it=i.DEPTH_COMPONENT32F:G===za&&(it=i.DEPTH_COMPONENT16),it}function S(Y,G){return x(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==Pi&&Y.minFilter!==gi?Math.log2(Math.max(G.width,G.height))+1:Y.mipmaps!==void 0&&Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?G.mipmaps.length:1}function b(Y){let G=Y.target;G.removeEventListener("dispose",b),A(G),G.isVideoTexture&&h.delete(G)}function w(Y){let G=Y.target;G.removeEventListener("dispose",w),E(G)}function A(Y){let G=n.get(Y);if(G.__webglInit===void 0)return;let it=Y.source,ut=l.get(it);if(ut){let ct=ut[G.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&M(Y),Object.keys(ut).length===0&&l.delete(it)}n.remove(Y)}function M(Y){let G=n.get(Y);i.deleteTexture(G.__webglTexture);let it=Y.source,ut=l.get(it);delete ut[G.__cacheKey],a.memory.textures--}function E(Y){let G=n.get(Y);if(Y.depthTexture&&(Y.depthTexture.dispose(),n.remove(Y.depthTexture)),Y.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(G.__webglFramebuffer[ut]))for(let ct=0;ct<G.__webglFramebuffer[ut].length;ct++)i.deleteFramebuffer(G.__webglFramebuffer[ut][ct]);else i.deleteFramebuffer(G.__webglFramebuffer[ut]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[ut])}else{if(Array.isArray(G.__webglFramebuffer))for(let ut=0;ut<G.__webglFramebuffer.length;ut++)i.deleteFramebuffer(G.__webglFramebuffer[ut]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let ut=0;ut<G.__webglColorRenderbuffer.length;ut++)G.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[ut]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let it=Y.textures;for(let ut=0,ct=it.length;ut<ct;ut++){let dt=n.get(it[ut]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),a.memory.textures--),n.remove(it[ut])}n.remove(Y)}let I=0;function H(){I=0}function _(){let Y=I;return Y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+Y+" texture units while this GPU supports only "+s.maxTextures),I+=1,Y}function P(Y){let G=[];return G.push(Y.wrapS),G.push(Y.wrapT),G.push(Y.wrapR||0),G.push(Y.magFilter),G.push(Y.minFilter),G.push(Y.anisotropy),G.push(Y.internalFormat),G.push(Y.format),G.push(Y.type),G.push(Y.generateMipmaps),G.push(Y.premultiplyAlpha),G.push(Y.flipY),G.push(Y.unpackAlignment),G.push(Y.colorSpace),G.join()}function D(Y,G){let it=n.get(Y);if(Y.isVideoTexture&&et(Y),Y.isRenderTargetTexture===!1&&Y.version>0&&it.__version!==Y.version){let ut=Y.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(it,Y,G);return}}e.bindTexture(i.TEXTURE_2D,it.__webglTexture,i.TEXTURE0+G)}function z(Y,G){let it=n.get(Y);if(Y.version>0&&it.__version!==Y.version){C(it,Y,G);return}e.bindTexture(i.TEXTURE_2D_ARRAY,it.__webglTexture,i.TEXTURE0+G)}function V(Y,G){let it=n.get(Y);if(Y.version>0&&it.__version!==Y.version){C(it,Y,G);return}e.bindTexture(i.TEXTURE_3D,it.__webglTexture,i.TEXTURE0+G)}function N(Y,G){let it=n.get(Y);if(Y.version>0&&it.__version!==Y.version){O(it,Y,G);return}e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture,i.TEXTURE0+G)}let k={[Oi]:i.REPEAT,[Vr]:i.CLAMP_TO_EDGE,[$1]:i.MIRRORED_REPEAT},R={[Pi]:i.NEAREST,[Ip]:i.NEAREST_MIPMAP_NEAREST,[hc]:i.NEAREST_MIPMAP_LINEAR,[gi]:i.LINEAR,[r1]:i.LINEAR_MIPMAP_NEAREST,[Ri]:i.LINEAR_MIPMAP_LINEAR},B={[Up]:i.NEVER,[Vp]:i.ALWAYS,[Np]:i.LESS,[J0]:i.LEQUAL,[zp]:i.EQUAL,[Bp]:i.GEQUAL,[Fp]:i.GREATER,[Op]:i.NOTEQUAL};function U(Y,G){if(G.type===es&&t.has("OES_texture_float_linear")===!1&&(G.magFilter===gi||G.magFilter===r1||G.magFilter===hc||G.magFilter===Ri||G.minFilter===gi||G.minFilter===r1||G.minFilter===hc||G.minFilter===Ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Y,i.TEXTURE_WRAP_S,k[G.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,k[G.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,k[G.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,R[G.magFilter]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,R[G.minFilter]),G.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,B[G.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(G.magFilter===Pi||G.minFilter!==hc&&G.minFilter!==Ri||G.type===es&&t.has("OES_texture_float_linear")===!1)return;if(G.anisotropy>1||n.get(G).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(G.anisotropy,s.getMaxAnisotropy())),n.get(G).__currentAnisotropy=G.anisotropy}}}function L(Y,G){let it=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,G.addEventListener("dispose",b));let ut=G.source,ct=l.get(ut);ct===void 0&&(ct={},l.set(ut,ct));let dt=P(G);if(dt!==Y.__cacheKey){ct[dt]===void 0&&(ct[dt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,it=!0),ct[dt].usedTimes++;let St=ct[Y.__cacheKey];St!==void 0&&(ct[Y.__cacheKey].usedTimes--,St.usedTimes===0&&M(G)),Y.__cacheKey=dt,Y.__webglTexture=ct[dt].texture}return it}function C(Y,G,it){let ut=i.TEXTURE_2D;(G.isDataArrayTexture||G.isCompressedArrayTexture)&&(ut=i.TEXTURE_2D_ARRAY),G.isData3DTexture&&(ut=i.TEXTURE_3D);let ct=L(Y,G),dt=G.source;e.bindTexture(ut,Y.__webglTexture,i.TEXTURE0+it);let St=n.get(dt);if(dt.version!==St.__version||ct===!0){e.activeTexture(i.TEXTURE0+it);let bt=Se.getPrimaries(Se.workingColorSpace),Rt=G.colorSpace===or?null:Se.getPrimaries(G.colorSpace),gt=G.colorSpace===or||bt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let pt=g(G.image,!1,s.maxTextureSize);pt=rt(G,pt);let Tt=r.convert(G.format,G.colorSpace),It=r.convert(G.type),Dt=T(G.internalFormat,Tt,It,G.colorSpace,G.isVideoTexture);U(ut,G);let Pt,Ut=G.mipmaps,Ft=G.isVideoTexture!==!0,Gt=St.__version===void 0||ct===!0,ht=dt.dataReady,_t=S(G,pt);if(G.isDepthTexture)Dt=v(G.format===Lo,G.type),Gt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,Dt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,pt.width,pt.height,0,Tt,It,null));else if(G.isDataTexture)if(Ut.length>0){Ft&&Gt&&e.texStorage2D(i.TEXTURE_2D,_t,Dt,Ut[0].width,Ut[0].height);for(let tt=0,lt=Ut.length;tt<lt;tt++)Pt=Ut[tt],Ft?ht&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Pt.width,Pt.height,Tt,It,Pt.data):e.texImage2D(i.TEXTURE_2D,tt,Dt,Pt.width,Pt.height,0,Tt,It,Pt.data);G.generateMipmaps=!1}else Ft?(Gt&&e.texStorage2D(i.TEXTURE_2D,_t,Dt,pt.width,pt.height),ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,Tt,It,pt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,pt.width,pt.height,0,Tt,It,pt.data);else if(G.isCompressedTexture)if(G.isCompressedArrayTexture){Ft&&Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Dt,Ut[0].width,Ut[0].height,pt.depth);for(let tt=0,lt=Ut.length;tt<lt;tt++)if(Pt=Ut[tt],G.format!==Fi)if(Tt!==null)if(Ft){if(ht)if(G.layerUpdates.size>0){let mt=_0(Pt.width,Pt.height,G.format,G.type);for(let yt of G.layerUpdates){let At=Pt.data.subarray(yt*mt/Pt.data.BYTES_PER_ELEMENT,(yt+1)*mt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,yt,Pt.width,Pt.height,1,Tt,At)}G.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Pt.width,Pt.height,pt.depth,Tt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Dt,Pt.width,Pt.height,pt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?ht&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Pt.width,Pt.height,pt.depth,Tt,It,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Dt,Pt.width,Pt.height,pt.depth,0,Tt,It,Pt.data)}else{Ft&&Gt&&e.texStorage2D(i.TEXTURE_2D,_t,Dt,Ut[0].width,Ut[0].height);for(let tt=0,lt=Ut.length;tt<lt;tt++)Pt=Ut[tt],G.format!==Fi?Tt!==null?Ft?ht&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,Pt.width,Pt.height,Tt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Dt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?ht&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Pt.width,Pt.height,Tt,It,Pt.data):e.texImage2D(i.TEXTURE_2D,tt,Dt,Pt.width,Pt.height,0,Tt,It,Pt.data)}else if(G.isDataArrayTexture)if(Ft){if(Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_t,Dt,pt.width,pt.height,pt.depth),ht)if(G.layerUpdates.size>0){let tt=_0(pt.width,pt.height,G.format,G.type);for(let lt of G.layerUpdates){let mt=pt.data.subarray(lt*tt/pt.data.BYTES_PER_ELEMENT,(lt+1)*tt/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,pt.width,pt.height,1,Tt,It,mt)}G.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Tt,It,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,pt.width,pt.height,pt.depth,0,Tt,It,pt.data);else if(G.isData3DTexture)Ft?(Gt&&e.texStorage3D(i.TEXTURE_3D,_t,Dt,pt.width,pt.height,pt.depth),ht&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Tt,It,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,pt.width,pt.height,pt.depth,0,Tt,It,pt.data);else if(G.isFramebufferTexture){if(Gt)if(Ft)e.texStorage2D(i.TEXTURE_2D,_t,Dt,pt.width,pt.height);else{let tt=pt.width,lt=pt.height;for(let mt=0;mt<_t;mt++)e.texImage2D(i.TEXTURE_2D,mt,Dt,tt,lt,0,Tt,It,null),tt>>=1,lt>>=1}}else if(Ut.length>0){if(Ft&&Gt){let tt=K(Ut[0]);e.texStorage2D(i.TEXTURE_2D,_t,Dt,tt.width,tt.height)}for(let tt=0,lt=Ut.length;tt<lt;tt++)Pt=Ut[tt],Ft?ht&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Tt,It,Pt):e.texImage2D(i.TEXTURE_2D,tt,Dt,Tt,It,Pt);G.generateMipmaps=!1}else if(Ft){if(Gt){let tt=K(pt);e.texStorage2D(i.TEXTURE_2D,_t,Dt,tt.width,tt.height)}ht&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,It,pt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,Tt,It,pt);x(G)&&m(ut),St.__version=dt.version,G.onUpdate&&G.onUpdate(G)}Y.__version=G.version}function O(Y,G,it){if(G.image.length!==6)return;let ut=L(Y,G),ct=G.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+it);let dt=n.get(ct);if(ct.version!==dt.__version||ut===!0){e.activeTexture(i.TEXTURE0+it);let St=Se.getPrimaries(Se.workingColorSpace),bt=G.colorSpace===or?null:Se.getPrimaries(G.colorSpace),Rt=G.colorSpace===or||St===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let gt=G.isCompressedTexture||G.image[0].isCompressedTexture,pt=G.image[0]&&G.image[0].isDataTexture,Tt=[];for(let lt=0;lt<6;lt++)!gt&&!pt?Tt[lt]=g(G.image[lt],!0,s.maxCubemapSize):Tt[lt]=pt?G.image[lt].image:G.image[lt],Tt[lt]=rt(G,Tt[lt]);let It=Tt[0],Dt=r.convert(G.format,G.colorSpace),Pt=r.convert(G.type),Ut=T(G.internalFormat,Dt,Pt,G.colorSpace),Ft=G.isVideoTexture!==!0,Gt=dt.__version===void 0||ut===!0,ht=ct.dataReady,_t=S(G,It);U(i.TEXTURE_CUBE_MAP,G);let tt;if(gt){Ft&&Gt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Ut,It.width,It.height);for(let lt=0;lt<6;lt++){tt=Tt[lt].mipmaps;for(let mt=0;mt<tt.length;mt++){let yt=tt[mt];G.format!==Fi?Dt!==null?Ft?ht&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt,0,0,yt.width,yt.height,Dt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt,Ut,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt,0,0,yt.width,yt.height,Dt,Pt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt,Ut,yt.width,yt.height,0,Dt,Pt,yt.data)}}}else{if(tt=G.mipmaps,Ft&&Gt){tt.length>0&&_t++;let lt=K(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,_t,Ut,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(pt){Ft?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Tt[lt].width,Tt[lt].height,Dt,Pt,Tt[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ut,Tt[lt].width,Tt[lt].height,0,Dt,Pt,Tt[lt].data);for(let mt=0;mt<tt.length;mt++){let At=tt[mt].image[lt].image;Ft?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt+1,0,0,At.width,At.height,Dt,Pt,At.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt+1,Ut,At.width,At.height,0,Dt,Pt,At.data)}}else{Ft?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Dt,Pt,Tt[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,Ut,Dt,Pt,Tt[lt]);for(let mt=0;mt<tt.length;mt++){let yt=tt[mt];Ft?ht&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt+1,0,0,Dt,Pt,yt.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt+1,Ut,Dt,Pt,yt.image[lt])}}}x(G)&&m(i.TEXTURE_CUBE_MAP),dt.__version=ct.version,G.onUpdate&&G.onUpdate(G)}Y.__version=G.version}function X(Y,G,it,ut,ct,dt){let St=r.convert(it.format,it.colorSpace),bt=r.convert(it.type),Rt=T(it.internalFormat,St,bt,it.colorSpace),gt=n.get(G),pt=n.get(it);if(pt.__renderTarget=G,!gt.__hasExternalTextures){let Tt=Math.max(1,G.width>>dt),It=Math.max(1,G.height>>dt);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,dt,Rt,Tt,It,G.depth,0,St,bt,null):e.texImage2D(ct,dt,Rt,Tt,It,0,St,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Y),nt(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,ct,pt.__webglTexture,0,ft(G)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ut,ct,pt.__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Q(Y,G,it){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),G.depthBuffer){let ut=G.depthTexture,ct=ut&&ut.isDepthTexture?ut.type:null,dt=v(G.stencilBuffer,ct),St=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=ft(G);nt(G)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,dt,G.width,G.height):it?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,dt,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,dt,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,Y)}else{let ut=G.textures;for(let ct=0;ct<ut.length;ct++){let dt=ut[ct],St=r.convert(dt.format,dt.colorSpace),bt=r.convert(dt.type),Rt=T(dt.internalFormat,St,bt,dt.colorSpace),gt=ft(G);it&&nt(G)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,Rt,G.width,G.height):nt(G)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,Rt,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,G.width,G.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(Y,G){if(G&&G.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,Y),!(G.depthTexture&&G.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ut=n.get(G.depthTexture);ut.__renderTarget=G,(!ut.__webglTexture||G.depthTexture.image.width!==G.width||G.depthTexture.image.height!==G.height)&&(G.depthTexture.image.width=G.width,G.depthTexture.image.height=G.height,G.depthTexture.needsUpdate=!0),D(G.depthTexture,0);let ct=ut.__webglTexture,dt=ft(G);if(G.depthTexture.format===To)nt(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(G.depthTexture.format===Lo)nt(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function J(Y){let G=n.get(Y),it=Y.isWebGLCubeRenderTarget===!0;if(G.__boundDepthTexture!==Y.depthTexture){let ut=Y.depthTexture;if(G.__depthDisposeCallback&&G.__depthDisposeCallback(),ut){let ct=()=>{delete G.__boundDepthTexture,delete G.__depthDisposeCallback,ut.removeEventListener("dispose",ct)};ut.addEventListener("dispose",ct),G.__depthDisposeCallback=ct}G.__boundDepthTexture=ut}if(Y.depthTexture&&!G.__autoAllocateDepthBuffer){if(it)throw new Error("target.depthTexture not supported in Cube render targets");Z(G.__webglFramebuffer,Y)}else if(it){G.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer[ut]),G.__webglDepthbuffer[ut]===void 0)G.__webglDepthbuffer[ut]=i.createRenderbuffer(),Q(G.__webglDepthbuffer[ut],Y,!1);else{let ct=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=G.__webglDepthbuffer[ut];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),G.__webglDepthbuffer===void 0)G.__webglDepthbuffer=i.createRenderbuffer(),Q(G.__webglDepthbuffer,Y,!1);else{let ut=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=G.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function F(Y,G,it){let ut=n.get(Y);G!==void 0&&X(ut.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),it!==void 0&&J(Y)}function $(Y){let G=Y.texture,it=n.get(Y),ut=n.get(G);Y.addEventListener("dispose",w);let ct=Y.textures,dt=Y.isWebGLCubeRenderTarget===!0,St=ct.length>1;if(St||(ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture()),ut.__version=G.version,a.memory.textures++),dt){it.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(G.mipmaps&&G.mipmaps.length>0){it.__webglFramebuffer[bt]=[];for(let Rt=0;Rt<G.mipmaps.length;Rt++)it.__webglFramebuffer[bt][Rt]=i.createFramebuffer()}else it.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(G.mipmaps&&G.mipmaps.length>0){it.__webglFramebuffer=[];for(let bt=0;bt<G.mipmaps.length;bt++)it.__webglFramebuffer[bt]=i.createFramebuffer()}else it.__webglFramebuffer=i.createFramebuffer();if(St)for(let bt=0,Rt=ct.length;bt<Rt;bt++){let gt=n.get(ct[bt]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(Y.samples>0&&nt(Y)===!1){it.__webglMultisampledFramebuffer=i.createFramebuffer(),it.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,it.__webglMultisampledFramebuffer);for(let bt=0;bt<ct.length;bt++){let Rt=ct[bt];it.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,it.__webglColorRenderbuffer[bt]);let gt=r.convert(Rt.format,Rt.colorSpace),pt=r.convert(Rt.type),Tt=T(Rt.internalFormat,gt,pt,Rt.colorSpace,Y.isXRRenderTarget===!0),It=ft(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Tt,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,it.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(it.__webglDepthRenderbuffer=i.createRenderbuffer(),Q(it.__webglDepthRenderbuffer,Y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ut.__webglTexture),U(i.TEXTURE_CUBE_MAP,G);for(let bt=0;bt<6;bt++)if(G.mipmaps&&G.mipmaps.length>0)for(let Rt=0;Rt<G.mipmaps.length;Rt++)X(it.__webglFramebuffer[bt][Rt],Y,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Rt);else X(it.__webglFramebuffer[bt],Y,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);x(G)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let bt=0,Rt=ct.length;bt<Rt;bt++){let gt=ct[bt],pt=n.get(gt);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),U(i.TEXTURE_2D,gt),X(it.__webglFramebuffer,Y,gt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),x(gt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(bt=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ut.__webglTexture),U(bt,G),G.mipmaps&&G.mipmaps.length>0)for(let Rt=0;Rt<G.mipmaps.length;Rt++)X(it.__webglFramebuffer[Rt],Y,G,i.COLOR_ATTACHMENT0,bt,Rt);else X(it.__webglFramebuffer,Y,G,i.COLOR_ATTACHMENT0,bt,0);x(G)&&m(bt),e.unbindTexture()}Y.depthBuffer&&J(Y)}function j(Y){let G=Y.textures;for(let it=0,ut=G.length;it<ut;it++){let ct=G[it];if(x(ct)){let dt=y(Y),St=n.get(ct).__webglTexture;e.bindTexture(dt,St),m(dt),e.unbindTexture()}}}let q=[],W=[];function ot(Y){if(Y.samples>0){if(nt(Y)===!1){let G=Y.textures,it=Y.width,ut=Y.height,ct=i.COLOR_BUFFER_BIT,dt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(Y),bt=G.length>1;if(bt)for(let Rt=0;Rt<G.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let Rt=0;Rt<G.length;Rt++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[Rt]);let gt=n.get(G[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,it,ut,0,0,it,ut,ct,i.NEAREST),f===!0&&(q.length=0,W.length=0,q.push(i.COLOR_ATTACHMENT0+Rt),Y.depthBuffer&&Y.resolveDepthBuffer===!1&&(q.push(dt),W.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,q))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Rt=0;Rt<G.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,St.__webglColorRenderbuffer[Rt]);let gt=n.get(G[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.resolveDepthBuffer===!1&&f){let G=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[G])}}}function ft(Y){return Math.min(s.maxSamples,Y.samples)}function nt(Y){let G=n.get(Y);return Y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&G.__useRenderToTexture!==!1}function et(Y){let G=a.render.frame;h.get(Y)!==G&&(h.set(Y,G),Y.update())}function rt(Y,G){let it=Y.colorSpace,ut=Y.format,ct=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||it!==Xo&&it!==or&&(Se.getTransfer(it)===Oe?(ut!==Fi||ct!==Os)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",it)),G}function K(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(c.width=Y.displayWidth,c.height=Y.displayHeight):(c.width=Y.width,c.height=Y.height),c}this.allocateTextureUnit=_,this.resetTextureUnits=H,this.setTexture2D=D,this.setTexture2DArray=z,this.setTexture3D=V,this.setTextureCube=N,this.rebindTextures=F,this.setupRenderTarget=$,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=ot,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=X,this.useMultisampledRTT=nt}function Dg(i,t){function e(n,s=or){let r,a=Se.getTransfer(s);if(n===Os)return i.UNSIGNED_BYTE;if(n===ch)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===G0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===V0)return i.BYTE;if(n===H0)return i.SHORT;if(n===za)return i.UNSIGNED_SHORT;if(n===ah)return i.INT;if(n===ns)return i.UNSIGNED_INT;if(n===es)return i.FLOAT;if(n===Ha)return i.HALF_FLOAT;if(n===W0)return i.ALPHA;if(n===X0)return i.RGB;if(n===Fi)return i.RGBA;if(n===q0)return i.LUMINANCE;if(n===j0)return i.LUMINANCE_ALPHA;if(n===To)return i.DEPTH_COMPONENT;if(n===Lo)return i.DEPTH_STENCIL;if(n===fh)return i.RED;if(n===hh)return i.RED_INTEGER;if(n===Y0)return i.RG;if(n===uh)return i.RG_INTEGER;if(n===dh)return i.RGBA_INTEGER;if(n===Bc||n===Vc||n===Hc||n===Gc)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Gc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Vc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Gc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Q1||n===K1||n===tf||n===ef)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Q1)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===K1)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ef)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nf||n===sf||n===rf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nf||n===sf)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===rf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===of||n===af||n===cf||n===lf||n===ff||n===hf||n===uf||n===df||n===pf||n===mf||n===gf||n===xf||n===vf||n===yf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===of)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===af)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===lf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ff)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===df)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===yf)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wc||n===bf||n===_f)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wc)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_f)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Z0||n===Mf||n===wf||n===Sf)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Mf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===wf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Io?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bf=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},qt=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},kg={type:"move"},Na=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new at,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new at),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new at,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new at),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,f=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),m=this._getHandJoint(c,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],l=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&l>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&l<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else f!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kg)))}return o!==null&&(o.visible=s!==null),f!==null&&(f.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ng=`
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

}`,Vf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new qn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ln({vertexShader:Ug,fragmentShader:Ng,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hf=class extends fr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",f=1,c=null,h=null,u=null,l=null,d=null,p=null,g=new Vf,x=e.getContextAttributes(),m=null,y=null,T=[],v=[],S=new ne,b=null,w=new Wn;w.viewport=new Le;let A=new Wn;A.viewport=new Le;let M=[w,A],E=new Bf,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let O=T[C];return O===void 0&&(O=new Na,T[C]=O),O.getTargetRaySpace()},this.getControllerGrip=function(C){let O=T[C];return O===void 0&&(O=new Na,T[C]=O),O.getGripSpace()},this.getHand=function(C){let O=T[C];return O===void 0&&(O=new Na,T[C]=O),O.getHandSpace()};function _(C){let O=v.indexOf(C.inputSource);if(O===-1)return;let X=T[O];X!==void 0&&(X.update(C.inputSource,C.frame,c||a),X.dispatchEvent({type:C.type,data:C.inputSource}))}function P(){s.removeEventListener("select",_),s.removeEventListener("selectstart",_),s.removeEventListener("selectend",_),s.removeEventListener("squeeze",_),s.removeEventListener("squeezestart",_),s.removeEventListener("squeezeend",_),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",D);for(let C=0;C<T.length;C++){let O=v[C];O!==null&&(v[C]=null,T[C].disconnect(O))}I=null,H=null,g.reset(),t.setRenderTarget(m),d=null,l=null,u=null,s=null,y=null,L.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){o=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(C){c=C},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",_),s.addEventListener("selectstart",_),s.addEventListener("selectend",_),s.addEventListener("squeeze",_),s.addEventListener("squeezestart",_),s.addEventListener("squeezeend",_),s.addEventListener("end",P),s.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let O={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ii(d.framebufferWidth,d.framebufferHeight,{format:Fi,type:Os,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let O=null,X=null,Q=null;x.depth&&(Q=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=x.stencil?Lo:To,X=x.stencil?Io:ns);let Z={colorFormat:e.RGBA8,depthFormat:Q,scaleFactor:r};u=new XRWebGLBinding(s,e),l=u.createProjectionLayer(Z),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),y=new Ii(l.textureWidth,l.textureHeight,{format:Fi,type:Os,depthTexture:new dr(l.textureWidth,l.textureHeight,X,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(f),c=null,a=await s.requestReferenceSpace(o),L.setContext(s),L.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(C){for(let O=0;O<C.removed.length;O++){let X=C.removed[O],Q=v.indexOf(X);Q>=0&&(v[Q]=null,T[Q].disconnect(X))}for(let O=0;O<C.added.length;O++){let X=C.added[O],Q=v.indexOf(X);if(Q===-1){for(let J=0;J<T.length;J++)if(J>=v.length){v.push(X),Q=J;break}else if(v[J]===null){v[J]=X,Q=J;break}if(Q===-1)break}let Z=T[Q];Z&&Z.connect(X)}}let z=new at,V=new at;function N(C,O,X){z.setFromMatrixPosition(O.matrixWorld),V.setFromMatrixPosition(X.matrixWorld);let Q=z.distanceTo(V),Z=O.projectionMatrix.elements,J=X.projectionMatrix.elements,F=Z[14]/(Z[10]-1),$=Z[14]/(Z[10]+1),j=(Z[9]+1)/Z[5],q=(Z[9]-1)/Z[5],W=(Z[8]-1)/Z[0],ot=(J[8]+1)/J[0],ft=F*W,nt=F*ot,et=Q/(-W+ot),rt=et*-W;if(O.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(rt),C.translateZ(et),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),Z[10]===-1)C.projectionMatrix.copy(O.projectionMatrix),C.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let K=F+et,Y=$+et,G=ft-rt,it=nt+(Q-rt),ut=j*$/Y*K,ct=q*$/Y*K;C.projectionMatrix.makePerspective(G,it,ut,ct,K,Y),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function k(C,O){O===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(O.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;let O=C.near,X=C.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(X=g.depthFar)),E.near=A.near=w.near=O,E.far=A.far=w.far=X,(I!==E.near||H!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,H=E.far),w.layers.mask=C.layers.mask|2,A.layers.mask=C.layers.mask|4,E.layers.mask=w.layers.mask|A.layers.mask;let Q=C.parent,Z=E.cameras;k(E,Q);for(let J=0;J<Z.length;J++)k(Z[J],Q);Z.length===2?N(E,w,A):E.projectionMatrix.copy(w.projectionMatrix),R(C,E,Q)};function R(C,O,X){X===null?C.matrix.copy(O.matrixWorld):(C.matrix.copy(X.matrixWorld),C.matrix.invert(),C.matrix.multiply(O.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(O.projectionMatrix),C.projectionMatrixInverse.copy(O.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Ef*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(l===null&&d===null))return f},this.setFoveation=function(C){f=C,l!==null&&(l.fixedFoveation=C),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=C)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)};let B=null;function U(C,O){if(h=O.getViewerPose(c||a),p=O,h!==null){let X=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Q=!1;X.length!==E.cameras.length&&(E.cameras.length=0,Q=!0);for(let J=0;J<X.length;J++){let F=X[J],$=null;if(d!==null)$=d.getViewport(F);else{let q=u.getViewSubImage(l,F);$=q.viewport,J===0&&(t.setRenderTargetTextures(y,q.colorTexture,l.ignoreDepthValues?void 0:q.depthStencilTexture),t.setRenderTarget(y))}let j=M[J];j===void 0&&(j=new Wn,j.layers.enable(J),j.viewport=new Le,M[J]=j),j.matrix.fromArray(F.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(F.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set($.x,$.y,$.width,$.height),J===0&&(E.matrix.copy(j.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Q===!0&&E.cameras.push(j)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")){let J=u.getDepthInformation(X[0]);J&&J.isValid&&J.texture&&g.init(t,J,s.renderState)}}for(let X=0;X<T.length;X++){let Q=v[X],Z=T[X];Q!==null&&Z!==void 0&&Z.update(Q,O,c||a)}B&&B(C,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),p=null}let L=new td;L.setAnimationLoop(U),this.setAnimationLoop=function(C){B=C},this.dispose=function(){}}},Nr=new ln,zg=new ve;function Fg(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,K0(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,y,T,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),l(x,m),m.isMeshPhysicalMaterial&&d(x,m,v)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?f(x,m,y,T):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Xn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Xn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let y=t.get(m),T=y.envMap,v=y.envMapRotation;T&&(x.envMap.value=T,Nr.copy(v),Nr.x*=-1,Nr.y*=-1,Nr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Nr.y*=-1,Nr.z*=-1),x.envMapRotation.value.setFromMatrix4(zg.makeRotationFromEuler(Nr)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function f(x,m,y,T){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=T*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function l(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,y){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let y=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Og(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function f(y,T){let v=T.program;n.uniformBlockBinding(y,v)}function c(y,T){let v=s[y.id];v===void 0&&(p(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",x));let S=T.program;n.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(l(y),r[y.id]=b)}function h(y){let T=u();y.__bindingPointIndex=T;let v=i.createBuffer(),S=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(y){let T=s[y.id],v=y.uniforms,S=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,w=v.length;b<w;b++){let A=Array.isArray(v[b])?v[b]:[v[b]];for(let M=0,E=A.length;M<E;M++){let I=A[M];if(d(I,b,M,S)===!0){let H=I.__offset,_=Array.isArray(I.value)?I.value:[I.value],P=0;for(let D=0;D<_.length;D++){let z=_[D],V=g(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,H+P,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,P),P+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,T,v,S){let b=y.value,w=T+"_"+v;if(S[w]===void 0)return typeof b=="number"||typeof b=="boolean"?S[w]=b:S[w]=b.clone(),!0;{let A=S[w];if(typeof b=="number"||typeof b=="boolean"){if(A!==b)return S[w]=b,!0}else if(A.equals(b)===!1)return A.copy(b),!0}return!1}function p(y){let T=y.uniforms,v=0,S=16;for(let w=0,A=T.length;w<A;w++){let M=Array.isArray(T[w])?T[w]:[T[w]];for(let E=0,I=M.length;E<I;E++){let H=M[E],_=Array.isArray(H.value)?H.value:[H.value];for(let P=0,D=_.length;P<D;P++){let z=_[P],V=g(z),N=v%S,k=N%V.boundary,R=N+k;v+=k,R!==0&&S-R<V.storage&&(v+=S-R),H.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=V.storage}}}let b=v%S;return b>0&&(v+=S-b),y.__size=v,y.__cache={},this}function g(y){let T={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(T.boundary=4,T.storage=4):y.isVector2?(T.boundary=8,T.storage=8):y.isVector3||y.isColor?(T.boundary=16,T.storage=12):y.isVector4?(T.boundary=16,T.storage=16):y.isMatrix3?(T.boundary=48,T.storage=48):y.isMatrix4?(T.boundary=64,T.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),T}function x(y){let T=y.target;T.removeEventListener("dispose",x);let v=a.indexOf(T.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:f,update:c,dispose:m}}var zo=class{constructor(t={}){let{canvas:e=Gp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,y=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=In,this.toneMapping=cr,this.toneMappingExposure=1;let v=this,S=!1,b=0,w=0,A=null,M=-1,E=null,I=new Le,H=new Le,_=null,P=new Et(0),D=0,z=e.width,V=e.height,N=1,k=null,R=null,B=new Le(0,0,z,V),U=new Le(0,0,z,V),L=!1,C=new Fa,O=!1,X=!1,Q=new ve,Z=new ve,J=new at,F=new Le,$={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function q(){return A===null?N:1}let W=n;function ot(st,xt){return e.getContext(st,xt)}try{let st={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:f,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),W===null){let xt="webgl2";if(W=ot(xt,st),W===null)throw ot(xt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(st){throw console.error("THREE.WebGLRenderer: "+st.message),st}let ft,nt,et,rt,K,Y,G,it,ut,ct,dt,St,bt,Rt,gt,pt,Tt,It,Dt,Pt,Ut,Ft,Gt,ht;function _t(){ft=new e5(W),ft.init(),Ft=new Dg(W,ft),nt=new Z4(W,ft,t,Ft),et=new Pg(W,ft),nt.reverseDepthBuffer&&l&&et.buffers.depth.setReversed(!0),rt=new s5(W),K=new xg,Y=new Lg(W,ft,et,K,nt,Ft,rt),G=new $4(v),it=new t5(v),ut=new h3(W),Gt=new j4(W,ut),ct=new n5(W,ut,rt,Gt),dt=new o5(W,ct,ut,rt),Dt=new r5(W,nt,Y),pt=new J4(K),St=new gg(v,G,it,ft,nt,Gt,pt),bt=new Fg(v,K),Rt=new yg,gt=new Tg(ft),It=new q4(v,G,it,et,dt,d,f),Tt=new Cg(v,dt,nt),ht=new Og(W,rt,nt,et),Pt=new Y4(W,ft,rt),Ut=new i5(W,ft,rt),rt.programs=St.programs,v.capabilities=nt,v.extensions=ft,v.properties=K,v.renderLists=Rt,v.shadowMap=Tt,v.state=et,v.info=rt}_t();let tt=new Hf(v,W);this.xr=tt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let st=ft.get("WEBGL_lose_context");st&&st.loseContext()},this.forceContextRestore=function(){let st=ft.get("WEBGL_lose_context");st&&st.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(st){st!==void 0&&(N=st,this.setSize(z,V,!1))},this.getSize=function(st){return st.set(z,V)},this.setSize=function(st,xt,Mt=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=st,V=xt,e.width=Math.floor(st*N),e.height=Math.floor(xt*N),Mt===!0&&(e.style.width=st+"px",e.style.height=xt+"px"),this.setViewport(0,0,st,xt)},this.getDrawingBufferSize=function(st){return st.set(z*N,V*N).floor()},this.setDrawingBufferSize=function(st,xt,Mt){z=st,V=xt,N=Mt,e.width=Math.floor(st*Mt),e.height=Math.floor(xt*Mt),this.setViewport(0,0,st,xt)},this.getCurrentViewport=function(st){return st.copy(I)},this.getViewport=function(st){return st.copy(B)},this.setViewport=function(st,xt,Mt,wt){st.isVector4?B.set(st.x,st.y,st.z,st.w):B.set(st,xt,Mt,wt),et.viewport(I.copy(B).multiplyScalar(N).round())},this.getScissor=function(st){return st.copy(U)},this.setScissor=function(st,xt,Mt,wt){st.isVector4?U.set(st.x,st.y,st.z,st.w):U.set(st,xt,Mt,wt),et.scissor(H.copy(U).multiplyScalar(N).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(st){et.setScissorTest(L=st)},this.setOpaqueSort=function(st){k=st},this.setTransparentSort=function(st){R=st},this.getClearColor=function(st){return st.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(st=!0,xt=!0,Mt=!0){let wt=0;if(st){let vt=!1;if(A!==null){let zt=A.texture.format;vt=zt===dh||zt===uh||zt===hh}if(vt){let zt=A.texture.type,Vt=zt===Os||zt===ns||zt===za||zt===Io||zt===ch||zt===lh,jt=It.getClearColor(),Yt=It.getClearAlpha(),re=jt.r,he=jt.g,Zt=jt.b;Vt?(p[0]=re,p[1]=he,p[2]=Zt,p[3]=Yt,W.clearBufferuiv(W.COLOR,0,p)):(g[0]=re,g[1]=he,g[2]=Zt,g[3]=Yt,W.clearBufferiv(W.COLOR,0,g))}else wt|=W.COLOR_BUFFER_BIT}xt&&(wt|=W.DEPTH_BUFFER_BIT),Mt&&(wt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(wt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Rt.dispose(),gt.dispose(),K.dispose(),G.dispose(),it.dispose(),dt.dispose(),Gt.dispose(),ht.dispose(),St.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",fe),tt.removeEventListener("sessionend",ti),ei.stop()};function lt(st){st.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let st=rt.autoReset,xt=Tt.enabled,Mt=Tt.autoUpdate,wt=Tt.needsUpdate,vt=Tt.type;_t(),rt.autoReset=st,Tt.enabled=xt,Tt.autoUpdate=Mt,Tt.needsUpdate=wt,Tt.type=vt}function yt(st){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",st.statusMessage)}function At(st){let xt=st.target;xt.removeEventListener("dispose",At),Nt(xt)}function Nt(st){Ht(st),K.remove(st)}function Ht(st){let xt=K.get(st).programs;xt!==void 0&&(xt.forEach(function(Mt){St.releaseProgram(Mt)}),st.isShaderMaterial&&St.releaseShaderCache(st))}this.renderBufferDirect=function(st,xt,Mt,wt,vt,zt){xt===null&&(xt=$);let Vt=vt.isMesh&&vt.matrixWorld.determinant()<0,jt=Q2(st,xt,Mt,wt,vt);et.setMaterial(wt,Vt);let Yt=Mt.index,re=1;if(wt.wireframe===!0){if(Yt=ct.getWireframeAttribute(Mt),Yt===void 0)return;re=2}let he=Mt.drawRange,Zt=Mt.attributes.position,Ae=he.start*re,Xe=(he.start+he.count)*re;zt!==null&&(Ae=Math.max(Ae,zt.start*re),Xe=Math.min(Xe,(zt.start+zt.count)*re)),Yt!==null?(Ae=Math.max(Ae,0),Xe=Math.min(Xe,Yt.count)):Zt!=null&&(Ae=Math.max(Ae,0),Xe=Math.min(Xe,Zt.count));let Ze=Xe-Ae;if(Ze<0||Ze===1/0)return;Gt.setup(vt,wt,jt,Mt,Yt);let ui,ke=Pt;if(Yt!==null&&(ui=ut.get(Yt),ke=Ut,ke.setIndex(ui)),vt.isMesh)wt.wireframe===!0?(et.setLineWidth(wt.wireframeLinewidth*q()),ke.setMode(W.LINES)):ke.setMode(W.TRIANGLES);else if(vt.isLine){let Jt=wt.linewidth;Jt===void 0&&(Jt=1),et.setLineWidth(Jt*q()),vt.isLineSegments?ke.setMode(W.LINES):vt.isLineLoop?ke.setMode(W.LINE_LOOP):ke.setMode(W.LINE_STRIP)}else vt.isPoints?ke.setMode(W.POINTS):vt.isSprite&&ke.setMode(W.TRIANGLES);if(vt.isBatchedMesh)if(vt._multiDrawInstances!==null)ke.renderMultiDrawInstances(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount,vt._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))ke.renderMultiDraw(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount);else{let Jt=vt._multiDrawStarts,Rs=vt._multiDrawCounts,Ue=vt._multiDrawCount,$i=Yt?ut.get(Yt).bytesPerElement:1,oo=K.get(wt).currentProgram.getUniforms();for(let Ei=0;Ei<Ue;Ei++)oo.setValue(W,"_gl_DrawID",Ei),ke.render(Jt[Ei]/$i,Rs[Ei])}else if(vt.isInstancedMesh)ke.renderInstances(Ae,Ze,vt.count);else if(Mt.isInstancedBufferGeometry){let Jt=Mt._maxInstanceCount!==void 0?Mt._maxInstanceCount:1/0,Rs=Math.min(Mt.instanceCount,Jt);ke.renderInstances(Ae,Ze,Rs)}else ke.render(Ae,Ze)};function Lt(st,xt,Mt){st.transparent===!0&&st.side===en&&st.forceSinglePass===!1?(st.side=Xn,st.needsUpdate=!0,fc(st,xt,Mt),st.side=lr,st.needsUpdate=!0,fc(st,xt,Mt),st.side=en):fc(st,xt,Mt)}this.compile=function(st,xt,Mt=null){Mt===null&&(Mt=st),m=gt.get(Mt),m.init(xt),T.push(m),Mt.traverseVisible(function(vt){vt.isLight&&vt.layers.test(xt.layers)&&(m.pushLight(vt),vt.castShadow&&m.pushShadow(vt))}),st!==Mt&&st.traverseVisible(function(vt){vt.isLight&&vt.layers.test(xt.layers)&&(m.pushLight(vt),vt.castShadow&&m.pushShadow(vt))}),m.setupLights();let wt=new Set;return st.traverse(function(vt){if(!(vt.isMesh||vt.isPoints||vt.isLine||vt.isSprite))return;let zt=vt.material;if(zt)if(Array.isArray(zt))for(let Vt=0;Vt<zt.length;Vt++){let jt=zt[Vt];Lt(jt,Mt,vt),wt.add(jt)}else Lt(zt,Mt,vt),wt.add(zt)}),T.pop(),m=null,wt},this.compileAsync=function(st,xt,Mt=null){let wt=this.compile(st,xt,Mt);return new Promise(vt=>{function zt(){if(wt.forEach(function(Vt){K.get(Vt).currentProgram.isReady()&&wt.delete(Vt)}),wt.size===0){vt(st);return}setTimeout(zt,10)}ft.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Xt=null;function Wt(st){Xt&&Xt(st)}function fe(){ei.stop()}function ti(){ei.start()}let ei=new td;ei.setAnimationLoop(Wt),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(st){Xt=st,tt.setAnimationLoop(st),st===null?ei.stop():ei.start()},tt.addEventListener("sessionstart",fe),tt.addEventListener("sessionend",ti),this.render=function(st,xt){if(xt!==void 0&&xt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(st.matrixWorldAutoUpdate===!0&&st.updateMatrixWorld(),xt.parent===null&&xt.matrixWorldAutoUpdate===!0&&xt.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(xt),xt=tt.getCamera()),st.isScene===!0&&st.onBeforeRender(v,st,xt,A),m=gt.get(st,T.length),m.init(xt),T.push(m),Z.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),C.setFromProjectionMatrix(Z),X=this.localClippingEnabled,O=pt.init(this.clippingPlanes,X),x=Rt.get(st,y.length),x.init(),y.push(x),tt.enabled===!0&&tt.isPresenting===!0){let zt=v.xr.getDepthSensingMesh();zt!==null&&$s(zt,xt,-1/0,v.sortObjects)}$s(st,xt,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(k,R),j=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,j&&It.addToRenderList(x,st),this.info.render.frame++,O===!0&&pt.beginShadows();let Mt=m.state.shadowsArray;Tt.render(Mt,st,xt),O===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let wt=x.opaque,vt=x.transmissive;if(m.setupLights(),xt.isArrayCamera){let zt=xt.cameras;if(vt.length>0)for(let Vt=0,jt=zt.length;Vt<jt;Vt++){let Yt=zt[Vt];Ee(wt,vt,st,Yt)}j&&It.render(st);for(let Vt=0,jt=zt.length;Vt<jt;Vt++){let Yt=zt[Vt];ro(x,st,Yt,Yt.viewport)}}else vt.length>0&&Ee(wt,vt,st,xt),j&&It.render(st),ro(x,st,xt);A!==null&&(Y.updateMultisampleRenderTarget(A),Y.updateRenderTargetMipmap(A)),st.isScene===!0&&st.onAfterRender(v,st,xt),Gt.resetDefaultState(),M=-1,E=null,T.pop(),T.length>0?(m=T[T.length-1],O===!0&&pt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function $s(st,xt,Mt,wt){if(st.visible===!1)return;if(st.layers.test(xt.layers)){if(st.isGroup)Mt=st.renderOrder;else if(st.isLOD)st.autoUpdate===!0&&st.update(xt);else if(st.isLight)m.pushLight(st),st.castShadow&&m.pushShadow(st);else if(st.isSprite){if(!st.frustumCulled||C.intersectsSprite(st)){wt&&F.setFromMatrixPosition(st.matrixWorld).applyMatrix4(Z);let Vt=dt.update(st),jt=st.material;jt.visible&&x.push(st,Vt,jt,Mt,F.z,null)}}else if((st.isMesh||st.isLine||st.isPoints)&&(!st.frustumCulled||C.intersectsObject(st))){let Vt=dt.update(st),jt=st.material;if(wt&&(st.boundingSphere!==void 0?(st.boundingSphere===null&&st.computeBoundingSphere(),F.copy(st.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),F.copy(Vt.boundingSphere.center)),F.applyMatrix4(st.matrixWorld).applyMatrix4(Z)),Array.isArray(jt)){let Yt=Vt.groups;for(let re=0,he=Yt.length;re<he;re++){let Zt=Yt[re],Ae=jt[Zt.materialIndex];Ae&&Ae.visible&&x.push(st,Vt,Ae,Mt,F.z,Zt)}}else jt.visible&&x.push(st,Vt,jt,Mt,F.z,null)}}let zt=st.children;for(let Vt=0,jt=zt.length;Vt<jt;Vt++)$s(zt[Vt],xt,Mt,wt)}function ro(st,xt,Mt,wt){let vt=st.opaque,zt=st.transmissive,Vt=st.transparent;m.setupLightsView(Mt),O===!0&&pt.setGlobalState(v.clippingPlanes,Mt),wt&&et.viewport(I.copy(wt)),vt.length>0&&Fe(vt,xt,Mt),zt.length>0&&Fe(zt,xt,Mt),Vt.length>0&&Fe(Vt,xt,Mt),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Ee(st,xt,Mt,wt){if((Mt.isScene===!0?Mt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[wt.id]===void 0&&(m.state.transmissionRenderTarget[wt.id]=new Ii(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Ha:Os,minFilter:Ri,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let zt=m.state.transmissionRenderTarget[wt.id],Vt=wt.viewport||I;zt.setSize(Vt.z,Vt.w);let jt=v.getRenderTarget();v.setRenderTarget(zt),v.getClearColor(P),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),j&&It.render(Mt);let Yt=v.toneMapping;v.toneMapping=cr;let re=wt.viewport;if(wt.viewport!==void 0&&(wt.viewport=void 0),m.setupLightsView(wt),O===!0&&pt.setGlobalState(v.clippingPlanes,wt),Fe(st,Mt,wt),Y.updateMultisampleRenderTarget(zt),Y.updateRenderTargetMipmap(zt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Zt=0,Ae=xt.length;Zt<Ae;Zt++){let Xe=xt[Zt],Ze=Xe.object,ui=Xe.geometry,ke=Xe.material,Jt=Xe.group;if(ke.side===en&&Ze.layers.test(wt.layers)){let Rs=ke.side;ke.side=Xn,ke.needsUpdate=!0,hi(Ze,Mt,wt,ui,ke,Jt),ke.side=Rs,ke.needsUpdate=!0,he=!0}}he===!0&&(Y.updateMultisampleRenderTarget(zt),Y.updateRenderTargetMipmap(zt))}v.setRenderTarget(jt),v.setClearColor(P,D),re!==void 0&&(wt.viewport=re),v.toneMapping=Yt}function Fe(st,xt,Mt){let wt=xt.isScene===!0?xt.overrideMaterial:null;for(let vt=0,zt=st.length;vt<zt;vt++){let Vt=st[vt],jt=Vt.object,Yt=Vt.geometry,re=wt===null?Vt.material:wt,he=Vt.group;jt.layers.test(Mt.layers)&&hi(jt,xt,Mt,Yt,re,he)}}function hi(st,xt,Mt,wt,vt,zt){st.onBeforeRender(v,xt,Mt,wt,vt,zt),st.modelViewMatrix.multiplyMatrices(Mt.matrixWorldInverse,st.matrixWorld),st.normalMatrix.getNormalMatrix(st.modelViewMatrix),vt.onBeforeRender(v,xt,Mt,wt,st,zt),vt.transparent===!0&&vt.side===en&&vt.forceSinglePass===!1?(vt.side=Xn,vt.needsUpdate=!0,v.renderBufferDirect(Mt,xt,wt,vt,st,zt),vt.side=lr,vt.needsUpdate=!0,v.renderBufferDirect(Mt,xt,wt,vt,st,zt),vt.side=en):v.renderBufferDirect(Mt,xt,wt,vt,st,zt),st.onAfterRender(v,xt,Mt,wt,vt,zt)}function fc(st,xt,Mt){xt.isScene!==!0&&(xt=$);let wt=K.get(st),vt=m.state.lights,zt=m.state.shadowsArray,Vt=vt.state.version,jt=St.getParameters(st,vt.state,zt,xt,Mt),Yt=St.getProgramCacheKey(jt),re=wt.programs;wt.environment=st.isMeshStandardMaterial?xt.environment:null,wt.fog=xt.fog,wt.envMap=(st.isMeshStandardMaterial?it:G).get(st.envMap||wt.environment),wt.envMapRotation=wt.environment!==null&&st.envMap===null?xt.environmentRotation:st.envMapRotation,re===void 0&&(st.addEventListener("dispose",At),re=new Map,wt.programs=re);let he=re.get(Yt);if(he!==void 0){if(wt.currentProgram===he&&wt.lightsStateVersion===Vt)return bu(st,jt),he}else jt.uniforms=St.getUniforms(st),st.onBeforeCompile(jt,v),he=St.acquireProgram(jt,Yt),re.set(Yt,he),wt.uniforms=jt.uniforms;let Zt=wt.uniforms;return(!st.isShaderMaterial&&!st.isRawShaderMaterial||st.clipping===!0)&&(Zt.clippingPlanes=pt.uniform),bu(st,jt),wt.needsLights=tp(st),wt.lightsStateVersion=Vt,wt.needsLights&&(Zt.ambientLightColor.value=vt.state.ambient,Zt.lightProbe.value=vt.state.probe,Zt.directionalLights.value=vt.state.directional,Zt.directionalLightShadows.value=vt.state.directionalShadow,Zt.spotLights.value=vt.state.spot,Zt.spotLightShadows.value=vt.state.spotShadow,Zt.rectAreaLights.value=vt.state.rectArea,Zt.ltc_1.value=vt.state.rectAreaLTC1,Zt.ltc_2.value=vt.state.rectAreaLTC2,Zt.pointLights.value=vt.state.point,Zt.pointLightShadows.value=vt.state.pointShadow,Zt.hemisphereLights.value=vt.state.hemi,Zt.directionalShadowMap.value=vt.state.directionalShadowMap,Zt.directionalShadowMatrix.value=vt.state.directionalShadowMatrix,Zt.spotShadowMap.value=vt.state.spotShadowMap,Zt.spotLightMatrix.value=vt.state.spotLightMatrix,Zt.spotLightMap.value=vt.state.spotLightMap,Zt.pointShadowMap.value=vt.state.pointShadowMap,Zt.pointShadowMatrix.value=vt.state.pointShadowMatrix),wt.currentProgram=he,wt.uniformsList=null,he}function yu(st){if(st.uniformsList===null){let xt=st.currentProgram.getUniforms();st.uniformsList=Ao.seqWithValue(xt.seq,st.uniforms)}return st.uniformsList}function bu(st,xt){let Mt=K.get(st);Mt.outputColorSpace=xt.outputColorSpace,Mt.batching=xt.batching,Mt.batchingColor=xt.batchingColor,Mt.instancing=xt.instancing,Mt.instancingColor=xt.instancingColor,Mt.instancingMorph=xt.instancingMorph,Mt.skinning=xt.skinning,Mt.morphTargets=xt.morphTargets,Mt.morphNormals=xt.morphNormals,Mt.morphColors=xt.morphColors,Mt.morphTargetsCount=xt.morphTargetsCount,Mt.numClippingPlanes=xt.numClippingPlanes,Mt.numIntersection=xt.numClipIntersection,Mt.vertexAlphas=xt.vertexAlphas,Mt.vertexTangents=xt.vertexTangents,Mt.toneMapping=xt.toneMapping}function Q2(st,xt,Mt,wt,vt){xt.isScene!==!0&&(xt=$),Y.resetTextureUnits();let zt=xt.fog,Vt=wt.isMeshStandardMaterial?xt.environment:null,jt=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Xo,Yt=(wt.isMeshStandardMaterial?it:G).get(wt.envMap||Vt),re=wt.vertexColors===!0&&!!Mt.attributes.color&&Mt.attributes.color.itemSize===4,he=!!Mt.attributes.tangent&&(!!wt.normalMap||wt.anisotropy>0),Zt=!!Mt.morphAttributes.position,Ae=!!Mt.morphAttributes.normal,Xe=!!Mt.morphAttributes.color,Ze=cr;wt.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ze=v.toneMapping);let ui=Mt.morphAttributes.position||Mt.morphAttributes.normal||Mt.morphAttributes.color,ke=ui!==void 0?ui.length:0,Jt=K.get(wt),Rs=m.state.lights;if(O===!0&&(X===!0||st!==E)){let Ni=st===E&&wt.id===M;pt.setState(wt,st,Ni)}let Ue=!1;wt.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Rs.state.version||Jt.outputColorSpace!==jt||vt.isBatchedMesh&&Jt.batching===!1||!vt.isBatchedMesh&&Jt.batching===!0||vt.isBatchedMesh&&Jt.batchingColor===!0&&vt.colorTexture===null||vt.isBatchedMesh&&Jt.batchingColor===!1&&vt.colorTexture!==null||vt.isInstancedMesh&&Jt.instancing===!1||!vt.isInstancedMesh&&Jt.instancing===!0||vt.isSkinnedMesh&&Jt.skinning===!1||!vt.isSkinnedMesh&&Jt.skinning===!0||vt.isInstancedMesh&&Jt.instancingColor===!0&&vt.instanceColor===null||vt.isInstancedMesh&&Jt.instancingColor===!1&&vt.instanceColor!==null||vt.isInstancedMesh&&Jt.instancingMorph===!0&&vt.morphTexture===null||vt.isInstancedMesh&&Jt.instancingMorph===!1&&vt.morphTexture!==null||Jt.envMap!==Yt||wt.fog===!0&&Jt.fog!==zt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==pt.numPlanes||Jt.numIntersection!==pt.numIntersection)||Jt.vertexAlphas!==re||Jt.vertexTangents!==he||Jt.morphTargets!==Zt||Jt.morphNormals!==Ae||Jt.morphColors!==Xe||Jt.toneMapping!==Ze||Jt.morphTargetsCount!==ke)&&(Ue=!0):(Ue=!0,Jt.__version=wt.version);let $i=Jt.currentProgram;Ue===!0&&($i=fc(wt,xt,vt));let oo=!1,Ei=!1,wa=!1,Je=$i.getUniforms(),ms=Jt.uniforms;if(et.useProgram($i.program)&&(oo=!0,Ei=!0,wa=!0),wt.id!==M&&(M=wt.id,Ei=!0),oo||E!==st){et.buffers.depth.getReversed()?(Q.copy(st.projectionMatrix),Xp(Q),qp(Q),Je.setValue(W,"projectionMatrix",Q)):Je.setValue(W,"projectionMatrix",st.projectionMatrix),Je.setValue(W,"viewMatrix",st.matrixWorldInverse);let Qs=Je.map.cameraPosition;Qs!==void 0&&Qs.setValue(W,J.setFromMatrixPosition(st.matrixWorld)),nt.logarithmicDepthBuffer&&Je.setValue(W,"logDepthBufFC",2/(Math.log(st.far+1)/Math.LN2)),(wt.isMeshPhongMaterial||wt.isMeshToonMaterial||wt.isMeshLambertMaterial||wt.isMeshBasicMaterial||wt.isMeshStandardMaterial||wt.isShaderMaterial)&&Je.setValue(W,"isOrthographic",st.isOrthographicCamera===!0),E!==st&&(E=st,Ei=!0,wa=!0)}if(vt.isSkinnedMesh){Je.setOptional(W,vt,"bindMatrix"),Je.setOptional(W,vt,"bindMatrixInverse");let Ni=vt.skeleton;Ni&&(Ni.boneTexture===null&&Ni.computeBoneTexture(),Je.setValue(W,"boneTexture",Ni.boneTexture,Y))}vt.isBatchedMesh&&(Je.setOptional(W,vt,"batchingTexture"),Je.setValue(W,"batchingTexture",vt._matricesTexture,Y),Je.setOptional(W,vt,"batchingIdTexture"),Je.setValue(W,"batchingIdTexture",vt._indirectTexture,Y),Je.setOptional(W,vt,"batchingColorTexture"),vt._colorsTexture!==null&&Je.setValue(W,"batchingColorTexture",vt._colorsTexture,Y));let Sa=Mt.morphAttributes;if((Sa.position!==void 0||Sa.normal!==void 0||Sa.color!==void 0)&&Dt.update(vt,Mt,$i),(Ei||Jt.receiveShadow!==vt.receiveShadow)&&(Jt.receiveShadow=vt.receiveShadow,Je.setValue(W,"receiveShadow",vt.receiveShadow)),wt.isMeshGouraudMaterial&&wt.envMap!==null&&(ms.envMap.value=Yt,ms.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),wt.isMeshStandardMaterial&&wt.envMap===null&&xt.environment!==null&&(ms.envMapIntensity.value=xt.environmentIntensity),Ei&&(Je.setValue(W,"toneMappingExposure",v.toneMappingExposure),Jt.needsLights&&K2(ms,wa),zt&&wt.fog===!0&&bt.refreshFogUniforms(ms,zt),bt.refreshMaterialUniforms(ms,wt,N,V,m.state.transmissionRenderTarget[st.id]),Ao.upload(W,yu(Jt),ms,Y)),wt.isShaderMaterial&&wt.uniformsNeedUpdate===!0&&(Ao.upload(W,yu(Jt),ms,Y),wt.uniformsNeedUpdate=!1),wt.isSpriteMaterial&&Je.setValue(W,"center",vt.center),Je.setValue(W,"modelViewMatrix",vt.modelViewMatrix),Je.setValue(W,"normalMatrix",vt.normalMatrix),Je.setValue(W,"modelMatrix",vt.matrixWorld),wt.isShaderMaterial||wt.isRawShaderMaterial){let Ni=wt.uniformsGroups;for(let Qs=0,Ks=Ni.length;Qs<Ks;Qs++){let _u=Ni[Qs];ht.update(_u,$i),ht.bind(_u,$i)}}return $i}function K2(st,xt){st.ambientLightColor.needsUpdate=xt,st.lightProbe.needsUpdate=xt,st.directionalLights.needsUpdate=xt,st.directionalLightShadows.needsUpdate=xt,st.pointLights.needsUpdate=xt,st.pointLightShadows.needsUpdate=xt,st.spotLights.needsUpdate=xt,st.spotLightShadows.needsUpdate=xt,st.rectAreaLights.needsUpdate=xt,st.hemisphereLights.needsUpdate=xt}function tp(st){return st.isMeshLambertMaterial||st.isMeshToonMaterial||st.isMeshPhongMaterial||st.isMeshStandardMaterial||st.isShadowMaterial||st.isShaderMaterial&&st.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(st,xt,Mt){K.get(st.texture).__webglTexture=xt,K.get(st.depthTexture).__webglTexture=Mt;let wt=K.get(st);wt.__hasExternalTextures=!0,wt.__autoAllocateDepthBuffer=Mt===void 0,wt.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),wt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(st,xt){let Mt=K.get(st);Mt.__webglFramebuffer=xt,Mt.__useDefaultFramebuffer=xt===void 0},this.setRenderTarget=function(st,xt=0,Mt=0){A=st,b=xt,w=Mt;let wt=!0,vt=null,zt=!1,Vt=!1;if(st){let Yt=K.get(st);if(Yt.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(W.FRAMEBUFFER,null),wt=!1;else if(Yt.__webglFramebuffer===void 0)Y.setupRenderTarget(st);else if(Yt.__hasExternalTextures)Y.rebindTextures(st,K.get(st.texture).__webglTexture,K.get(st.depthTexture).__webglTexture);else if(st.depthBuffer){let Zt=st.depthTexture;if(Yt.__boundDepthTexture!==Zt){if(Zt!==null&&K.has(Zt)&&(st.width!==Zt.image.width||st.height!==Zt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(st)}}let re=st.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Vt=!0);let he=K.get(st).__webglFramebuffer;st.isWebGLCubeRenderTarget?(Array.isArray(he[xt])?vt=he[xt][Mt]:vt=he[xt],zt=!0):st.samples>0&&Y.useMultisampledRTT(st)===!1?vt=K.get(st).__webglMultisampledFramebuffer:Array.isArray(he)?vt=he[Mt]:vt=he,I.copy(st.viewport),H.copy(st.scissor),_=st.scissorTest}else I.copy(B).multiplyScalar(N).floor(),H.copy(U).multiplyScalar(N).floor(),_=L;if(et.bindFramebuffer(W.FRAMEBUFFER,vt)&&wt&&et.drawBuffers(st,vt),et.viewport(I),et.scissor(H),et.setScissorTest(_),zt){let Yt=K.get(st.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Yt.__webglTexture,Mt)}else if(Vt){let Yt=K.get(st.texture),re=xt||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Yt.__webglTexture,Mt||0,re)}M=-1},this.readRenderTargetPixels=function(st,xt,Mt,wt,vt,zt,Vt){if(!(st&&st.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let jt=K.get(st).__webglFramebuffer;if(st.isWebGLCubeRenderTarget&&Vt!==void 0&&(jt=jt[Vt]),jt){et.bindFramebuffer(W.FRAMEBUFFER,jt);try{let Yt=st.texture,re=Yt.format,he=Yt.type;if(!nt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!nt.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}xt>=0&&xt<=st.width-wt&&Mt>=0&&Mt<=st.height-vt&&W.readPixels(xt,Mt,wt,vt,Ft.convert(re),Ft.convert(he),zt)}finally{let Yt=A!==null?K.get(A).__webglFramebuffer:null;et.bindFramebuffer(W.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(st,xt,Mt,wt,vt,zt,Vt){if(!(st&&st.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let jt=K.get(st).__webglFramebuffer;if(st.isWebGLCubeRenderTarget&&Vt!==void 0&&(jt=jt[Vt]),jt){let Yt=st.texture,re=Yt.format,he=Yt.type;if(!nt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!nt.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(xt>=0&&xt<=st.width-wt&&Mt>=0&&Mt<=st.height-vt){et.bindFramebuffer(W.FRAMEBUFFER,jt);let Zt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Zt),W.bufferData(W.PIXEL_PACK_BUFFER,zt.byteLength,W.STREAM_READ),W.readPixels(xt,Mt,wt,vt,Ft.convert(re),Ft.convert(he),0);let Ae=A!==null?K.get(A).__webglFramebuffer:null;et.bindFramebuffer(W.FRAMEBUFFER,Ae);let Xe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await Wp(W,Xe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Zt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,zt),W.deleteBuffer(Zt),W.deleteSync(Xe),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(st,xt=null,Mt=0){st.isTexture!==!0&&(ka("WebGLRenderer: copyFramebufferToTexture function signature has changed."),xt=arguments[0]||null,st=arguments[1]);let wt=Math.pow(2,-Mt),vt=Math.floor(st.image.width*wt),zt=Math.floor(st.image.height*wt),Vt=xt!==null?xt.x:0,jt=xt!==null?xt.y:0;Y.setTexture2D(st,0),W.copyTexSubImage2D(W.TEXTURE_2D,Mt,0,0,Vt,jt,vt,zt),et.unbindTexture()},this.copyTextureToTexture=function(st,xt,Mt=null,wt=null,vt=0){st.isTexture!==!0&&(ka("WebGLRenderer: copyTextureToTexture function signature has changed."),wt=arguments[0]||null,st=arguments[1],xt=arguments[2],vt=arguments[3]||0,Mt=null);let zt,Vt,jt,Yt,re,he,Zt,Ae,Xe,Ze=st.isCompressedTexture?st.mipmaps[vt]:st.image;Mt!==null?(zt=Mt.max.x-Mt.min.x,Vt=Mt.max.y-Mt.min.y,jt=Mt.isBox3?Mt.max.z-Mt.min.z:1,Yt=Mt.min.x,re=Mt.min.y,he=Mt.isBox3?Mt.min.z:0):(zt=Ze.width,Vt=Ze.height,jt=Ze.depth||1,Yt=0,re=0,he=0),wt!==null?(Zt=wt.x,Ae=wt.y,Xe=wt.z):(Zt=0,Ae=0,Xe=0);let ui=Ft.convert(xt.format),ke=Ft.convert(xt.type),Jt;xt.isData3DTexture?(Y.setTexture3D(xt,0),Jt=W.TEXTURE_3D):xt.isDataArrayTexture||xt.isCompressedArrayTexture?(Y.setTexture2DArray(xt,0),Jt=W.TEXTURE_2D_ARRAY):(Y.setTexture2D(xt,0),Jt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,xt.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,xt.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,xt.unpackAlignment);let Rs=W.getParameter(W.UNPACK_ROW_LENGTH),Ue=W.getParameter(W.UNPACK_IMAGE_HEIGHT),$i=W.getParameter(W.UNPACK_SKIP_PIXELS),oo=W.getParameter(W.UNPACK_SKIP_ROWS),Ei=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,Ze.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ze.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Yt),W.pixelStorei(W.UNPACK_SKIP_ROWS,re),W.pixelStorei(W.UNPACK_SKIP_IMAGES,he);let wa=st.isDataArrayTexture||st.isData3DTexture,Je=xt.isDataArrayTexture||xt.isData3DTexture;if(st.isRenderTargetTexture||st.isDepthTexture){let ms=K.get(st),Sa=K.get(xt),Ni=K.get(ms.__renderTarget),Qs=K.get(Sa.__renderTarget);et.bindFramebuffer(W.READ_FRAMEBUFFER,Ni.__webglFramebuffer),et.bindFramebuffer(W.DRAW_FRAMEBUFFER,Qs.__webglFramebuffer);for(let Ks=0;Ks<jt;Ks++)wa&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,K.get(st).__webglTexture,vt,he+Ks),st.isDepthTexture?(Je&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,K.get(xt).__webglTexture,vt,Xe+Ks),W.blitFramebuffer(Yt,re,zt,Vt,Zt,Ae,zt,Vt,W.DEPTH_BUFFER_BIT,W.NEAREST)):Je?W.copyTexSubImage3D(Jt,vt,Zt,Ae,Xe+Ks,Yt,re,zt,Vt):W.copyTexSubImage2D(Jt,vt,Zt,Ae,Xe+Ks,Yt,re,zt,Vt);et.bindFramebuffer(W.READ_FRAMEBUFFER,null),et.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Je?st.isDataTexture||st.isData3DTexture?W.texSubImage3D(Jt,vt,Zt,Ae,Xe,zt,Vt,jt,ui,ke,Ze.data):xt.isCompressedArrayTexture?W.compressedTexSubImage3D(Jt,vt,Zt,Ae,Xe,zt,Vt,jt,ui,Ze.data):W.texSubImage3D(Jt,vt,Zt,Ae,Xe,zt,Vt,jt,ui,ke,Ze):st.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,vt,Zt,Ae,zt,Vt,ui,ke,Ze.data):st.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,vt,Zt,Ae,Ze.width,Ze.height,ui,Ze.data):W.texSubImage2D(W.TEXTURE_2D,vt,Zt,Ae,zt,Vt,ui,ke,Ze);W.pixelStorei(W.UNPACK_ROW_LENGTH,Rs),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ue),W.pixelStorei(W.UNPACK_SKIP_PIXELS,$i),W.pixelStorei(W.UNPACK_SKIP_ROWS,oo),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Ei),vt===0&&xt.generateMipmaps&&W.generateMipmap(Jt),et.unbindTexture()},this.copyTextureToTexture3D=function(st,xt,Mt=null,wt=null,vt=0){return st.isTexture!==!0&&(ka("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Mt=arguments[0]||null,wt=arguments[1]||null,st=arguments[2],xt=arguments[3],vt=arguments[4]||0),ka('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(st,xt,Mt,wt,vt)},this.initRenderTarget=function(st){K.get(st).__webglFramebuffer===void 0&&Y.setupRenderTarget(st)},this.initTexture=function(st){st.isCubeTexture?Y.setTextureCube(st,0):st.isData3DTexture?Y.setTexture3D(st,0):st.isDataArrayTexture||st.isCompressedArrayTexture?Y.setTexture2DArray(st,0):Y.setTexture2D(st,0),et.unbindTexture()},this.resetState=function(){b=0,w=0,A=null,et.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}},tl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ys=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ln,this.environmentIntensity=1,this.environmentRotation=new ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Lc=new at,M0=new at,el=class extends hn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Lc.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Lc);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Lc.setFromMatrixPosition(t.matrixWorld),M0.setFromMatrixPosition(this.matrixWorld);let n=Lc.distanceTo(M0)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&(a-=a*e[s].hysteresis),n>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},w0=new at,S0=new Le,T0=new Le,Bg=new at,E0=new ve,Dc=new at,U1=new is,A0=new ve,N1=new ko,Fo=class extends ce{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Tu,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new gs),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Dc),this.boundingBox.expandByPoint(Dc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new is),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Dc),this.boundingSphere.expandByPoint(Dc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),U1.copy(this.boundingSphere),U1.applyMatrix4(s),t.ray.intersectsSphere(U1)!==!1&&(A0.copy(s).invert(),N1.copy(t.ray).applyMatrix4(A0),!(this.boundingBox!==null&&N1.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,N1)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Le,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Tu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Pp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;S0.fromBufferAttribute(s.attributes.skinIndex,t),T0.fromBufferAttribute(s.attributes.skinWeight,t),w0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=T0.getComponent(r);if(a!==0){let o=S0.getComponent(r);E0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Bg.copy(w0).applyMatrix4(E0),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Gr=class extends hn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Wr=class extends qn{constructor(t=null,e=1,n=1,s,r,a,o,f,c=Pi,h=Pi,u,l){super(null,a,o,f,c,h,s,r,u,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},C0=new ve,Vg=new ve,Oo=class i{constructor(t=[],e=[]){this.uuid=qo(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ve;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Vg;C0.multiplyMatrices(o,e[r]),C0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Wr(e,t,t,Fi,es);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Gr),this.bones.push(a),this.boneInverses.push(new ve().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Xr=class extends Ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mo=new ve,R0=new ve,kc=[],P0=new gs,Hg=new ve,Pa=new ce,Ia=new is,Oa=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new gs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mo),P0.copy(t.boundingBox).applyMatrix4(Mo),this.boundingBox.union(P0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Mo),Ia.copy(t.boundingSphere).applyMatrix4(Mo),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Pa.geometry=this.geometry,Pa.material=this.material,Pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(n),t.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Mo),R0.multiplyMatrices(n,Mo),Pa.matrixWorld=R0,Pa.raycast(t,kc);for(let a=0,o=kc.length;a<o;a++){let f=kc[a];f.instanceId=r,f.object=this,e.push(f)}kc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Wr(new Float32Array(s*this.count),s,this.count,fh,es));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,f=s*t;r[f]=o,r.set(n,f+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Gf=class extends xs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},nl=new at,il=new at,I0=new ve,La=new ko,Uc=new is,z1=new at,L0=new at,Wf=class extends hn{constructor(t=new Ce,e=new Gf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)nl.fromBufferAttribute(e,s-1),il.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=nl.distanceTo(il);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Uc.copy(n.boundingSphere),Uc.applyMatrix4(s),Uc.radius+=r,t.ray.intersectsSphere(Uc)===!1)return;I0.copy(s).invert(),La.copy(t.ray).applyMatrix4(I0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=o*o,c=this.isLineSegments?2:1,h=n.index,l=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,x=p-1;g<x;g+=c){let m=h.getX(g),y=h.getX(g+1),T=Nc(this,t,La,f,m,y);T&&e.push(T)}if(this.isLineLoop){let g=h.getX(p-1),x=h.getX(d),m=Nc(this,t,La,f,g,x);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,x=p-1;g<x;g+=c){let m=Nc(this,t,La,f,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=Nc(this,t,La,f,p-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nc(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(nl.fromBufferAttribute(a,s),il.fromBufferAttribute(a,r),e.distanceSqToSegment(nl,il,z1,L0)>n)return;z1.applyMatrix4(i.matrixWorld);let f=t.ray.origin.distanceTo(z1);if(!(f<t.near||f>t.far))return{distance:f,point:L0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var D0=new at,k0=new at,sl=class extends Wf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)D0.fromBufferAttribute(e,s),k0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+D0.distanceTo(k0);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var pr=class extends xs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},U0=new ve,Xf=new ko,zc=new is,Fc=new at,qr=class extends hn{constructor(t=new Ce,e=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(s),zc.radius+=r,t.ray.intersectsSphere(zc)===!1)return;U0.copy(s).invert(),Xf.copy(t.ray).applyMatrix4(U0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),f=o*o,c=n.index,u=n.attributes.position;if(c!==null){let l=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=l,g=d;p<g;p++){let x=c.getX(p);Fc.fromBufferAttribute(u,x),N0(Fc,x,f,s,t,e,this)}}else{let l=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=l,g=d;p<g;p++)Fc.fromBufferAttribute(u,p),N0(Fc,p,f,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function N0(i,t,e,n,s,r,a){let o=Xf.distanceSqToPoint(i);if(o<e){let f=new at;Xf.closestPointToPoint(i,f),f.applyMatrix4(n);let c=s.ray.origin.distanceTo(f);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:f,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Li=class extends qn{constructor(t,e,n,s,r,a,o,f,c){super(t,e,n,s,r,a,o,f,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bo=class i extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],f=[],c=new at,h=new ne;a.push(0,0,0),o.push(0,0,1),f.push(.5,.5);for(let u=0,l=3;u<=e;u++,l+=3){let d=n+u/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[l]/t+1)/2,h.y=(a[l+1]/t+1)/2,f.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Vi=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:f};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],l=[],d=[],p=0,g=[],x=n/2,m=0;y(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(d,2));function y(){let v=new at,S=new at,b=0,w=(e-t)/n;for(let A=0;A<=r;A++){let M=[],E=A/r,I=E*(e-t)+t;for(let H=0;H<=s;H++){let _=H/s,P=_*f+o,D=Math.sin(P),z=Math.cos(P);S.x=I*D,S.y=-E*n+x,S.z=I*z,u.push(S.x,S.y,S.z),v.set(D,w,z).normalize(),l.push(v.x,v.y,v.z),d.push(_,1-E),M.push(p++)}g.push(M)}for(let A=0;A<s;A++)for(let M=0;M<r;M++){let E=g[M][A],I=g[M+1][A],H=g[M+1][A+1],_=g[M][A+1];(t>0||M!==0)&&(h.push(E,I,_),b+=3),(e>0||M!==r-1)&&(h.push(I,H,_),b+=3)}c.addGroup(m,b,0),m+=b}function T(v){let S=p,b=new ne,w=new at,A=0,M=v===!0?t:e,E=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,x*E,0),l.push(0,E,0),d.push(.5,.5),p++;let I=p;for(let H=0;H<=s;H++){let P=H/s*f+o,D=Math.cos(P),z=Math.sin(P);w.x=M*z,w.y=x*E,w.z=M*D,u.push(w.x,w.y,w.z),l.push(0,E,0),b.x=D*.5+.5,b.y=z*.5*E+.5,d.push(b.x,b.y),p++}for(let H=0;H<s;H++){let _=S+H,P=I+H;v===!0?h.push(P,P+1,_):h.push(P+1,P,_),A+=3}c.addGroup(m,A,v===!0?1:2),m+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ba=class i extends Vi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},qf=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let T=new at,v=new at,S=new at;for(let b=0;b<e.length;b+=3)d(e[b+0],T),d(e[b+1],v),d(e[b+2],S),f(T,v,S,y)}function f(y,T,v,S){let b=S+1,w=[];for(let A=0;A<=b;A++){w[A]=[];let M=y.clone().lerp(v,A/b),E=T.clone().lerp(v,A/b),I=b-A;for(let H=0;H<=I;H++)H===0&&A===b?w[A][H]=M:w[A][H]=M.clone().lerp(E,H/I)}for(let A=0;A<b;A++)for(let M=0;M<2*(b-A)-1;M++){let E=Math.floor(M/2);M%2===0?(l(w[A][E+1]),l(w[A+1][E]),l(w[A][E])):(l(w[A][E+1]),l(w[A+1][E+1]),l(w[A+1][E]))}}function c(y){let T=new at;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(y),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let y=new at;for(let T=0;T<r.length;T+=3){y.x=r[T+0],y.y=r[T+1],y.z=r[T+2];let v=x(y)/2/Math.PI+.5,S=m(y)/Math.PI+.5;a.push(v,1-S)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let T=a[y+0],v=a[y+2],S=a[y+4],b=Math.max(T,v,S),w=Math.min(T,v,S);b>.9&&w<.1&&(T<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),S<.2&&(a[y+4]+=1))}}function l(y){r.push(y.x,y.y,y.z)}function d(y,T){let v=y*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function p(){let y=new at,T=new at,v=new at,S=new at,b=new ne,w=new ne,A=new ne;for(let M=0,E=0;M<r.length;M+=9,E+=6){y.set(r[M+0],r[M+1],r[M+2]),T.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),b.set(a[E+0],a[E+1]),w.set(a[E+2],a[E+3]),A.set(a[E+4],a[E+5]),S.copy(y).add(T).add(v).divideScalar(3);let I=x(S);g(b,E+0,y,I),g(w,E+2,T,I),g(A,E+4,v,I)}}function g(y,T,v,S){S<0&&y.x===1&&(a[T]=y.x-1),v.x===0&&v.z===0&&(a[T]=S/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var mr=class i extends qf{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var jr=class i extends Ce{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],f=[],c=[],h=[],u=t,l=(e-t)/s,d=new at,p=new ne;for(let g=0;g<=s;g++){for(let x=0;x<=n;x++){let m=r+x/n*a;d.x=u*Math.cos(m),d.y=u*Math.sin(m),f.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}u+=l}for(let g=0;g<s;g++){let x=g*(n+1);for(let m=0;m<n;m++){let y=m+x,T=y,v=y+n+1,S=y+n+2,b=y+1;o.push(T,v,b),o.push(v,S,b)}}this.setIndex(o),this.setAttribute("position",new $t(f,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var rl=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let f=Math.min(a+o,Math.PI),c=0,h=[],u=new at,l=new at,d=[],p=[],g=[],x=[];for(let m=0;m<=n;m++){let y=[],T=m/n,v=0;m===0&&a===0?v=.5/e:m===n&&f===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let b=S/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+T*o),u.y=t*Math.cos(a+T*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+T*o),p.push(u.x,u.y,u.z),l.copy(u).normalize(),g.push(l.x,l.y,l.z),x.push(b+v,1-T),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let T=h[m][y+1],v=h[m][y],S=h[m+1][y],b=h[m+1][y+1];(m!==0||a>0)&&d.push(T,v,b),(m!==n-1||f<Math.PI)&&d.push(v,S,b)}this.setIndex(d),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(g,3)),this.setAttribute("uv",new $t(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Yr=class extends xs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Bs=class extends xs{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ln,this.combine=oh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Oc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Gg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vo=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let f=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jf=class extends Vo{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Eu,endingEnd:Eu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],f=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Au:r=t,o=2*e-n;break;case Cu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(f===void 0)switch(this.getSettings_().endingEnd){case Au:a=t,f=2*n-e;break;case Cu:a=1,f=n+s[1]-s[0];break;default:a=t-1,f=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(f-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=t*o,c=f-o,h=this._offsetPrev,u=this._offsetNext,l=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),g=p*p,x=g*p,m=-l*x+2*l*g-l*p,y=(1+l)*x+(-1.5-2*l)*g+(-.5+l)*p+1,T=(-1-d)*x+(1.5+d)*g+.5*p,v=d*x-d*g;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+y*a[c+S]+T*a[f+S]+v*a[u+S];return r}},Yf=class extends Vo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=t*o,c=f-o,h=(n-e)/(s-e),u=1-h;for(let l=0;l!==o;++l)r[l]=a[c+l]*u+a[f+l]*h;return r}},Zf=class extends Vo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ss=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Oc(e,this.TimeBufferType),this.values=Oc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Oc(t.times,Array),values:Oc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qc:e=this.InterpolantFactoryMethodDiscrete;break;case Tf:e=this.InterpolantFactoryMethodLinear;break;case o1:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qc;case this.InterpolantFactoryMethodLinear:return Tf;case this.InterpolantFactoryMethodSmooth:return o1}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let f=n[o];if(typeof f=="number"&&isNaN(f)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,f),t=!1;break}if(a!==null&&a>f){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,f,a),t=!1;break}a=f}if(s!==void 0&&Gg(s))for(let o=0,f=s.length;o!==f;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===o1,r=t.length-1,a=1;for(let o=1;o<r;++o){let f=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)f=!0;else{let u=o*n,l=u-n,d=u+n;for(let p=0;p!==n;++p){let g=e[u+p];if(g!==e[l+p]||g!==e[d+p]){f=!0;break}}}if(f){if(o!==a){t[a]=t[o];let u=o*n,l=a*n;for(let d=0;d!==n;++d)e[l+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,f=a*n,c=0;c!==n;++c)e[f+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ss.prototype.TimeBufferType=Float32Array;ss.prototype.ValueBufferType=Float32Array;ss.prototype.DefaultInterpolation=Tf;var Zr=class extends ss{constructor(t,e,n){super(t,e,n)}};Zr.prototype.ValueTypeName="bool";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=qc;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Jf=class extends ss{};Jf.prototype.ValueTypeName="color";var $f=class extends ss{};$f.prototype.ValueTypeName="number";var Qf=class extends Vo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,f=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ye.slerpFlat(r,0,a,c-o,a,c,f);return r}},ol=class extends ss{InterpolantFactoryMethodLinear(t){return new Qf(this.times,this.values,this.getValueSize(),t)}};ol.prototype.ValueTypeName="quaternion";ol.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends ss{constructor(t,e,n){super(t,e,n)}};Jr.prototype.ValueTypeName="string";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=qc;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Kf=class extends ss{};Kf.prototype.ValueTypeName="vector";var th=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,f,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return f?f(h):h},this.setURLModifier=function(h){return f=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,l=c.length;u<l;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Wg=new th,eh=class{constructor(t){this.manager=t!==void 0?t:Wg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Va=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Ho=class extends Va{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},F1=new ve,z0=new at,F0=new at,al=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fa,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Le(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;z0.setFromMatrixPosition(t.matrixWorld),e.position.copy(z0),F0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(F0),e.updateMatrixWorld(),F1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(F1),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(F1)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var O0=new ve,Da=new at,O1=new at,nh=class extends al{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ne(4,2),this._viewportCount=6,this._viewports=[new Le(2,1,1,1),new Le(0,1,1,1),new Le(3,1,1,1),new Le(1,1,1,1),new Le(3,0,1,1),new Le(1,0,1,1)],this._cubeDirections=[new at(1,0,0),new at(-1,0,0),new at(0,0,1),new at(0,0,-1),new at(0,1,0),new at(0,-1,0)],this._cubeUps=[new at(0,1,0),new at(0,1,0),new at(0,1,0),new at(0,1,0),new at(0,0,1),new at(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Da.setFromMatrixPosition(t.matrixWorld),n.position.copy(Da),O1.copy(n.position),O1.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(O1),n.updateMatrixWorld(),s.makeTranslation(-Da.x,-Da.y,-Da.z),O0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(O0)}},Go=class extends Va{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new nh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},ih=class extends al{constructor(){super(new No(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wo=class extends Va{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new ih}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var gh="\\[\\]\\.:\\/",Xg=new RegExp("["+gh+"]","g"),xh="[^"+gh+"]",qg="[^"+gh.replace("\\.","")+"]",jg=/((?:WC+[\/:])*)/.source.replace("WC",xh),Yg=/(WCOD+)?/.source.replace("WCOD",qg),Zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xh),Jg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xh),$g=new RegExp("^"+jg+Yg+Zg+Jg+"$"),Qg=["material","materials","bones","map"],sh=class{constructor(t,e,n){let s=n||Qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Qe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Xg,"")}static parseTrackName(t){let e=$g.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Qg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let f=n(o.children);if(f)return f}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}f=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(f=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Qe.Composite=sh;Qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qe.prototype.GetterByBindingType=[Qe.prototype._getValue_direct,Qe.prototype._getValue_array,Qe.prototype._getValue_arrayElement,Qe.prototype._getValue_toArray];Qe.prototype.SetterByBindingTypeAndVersioning=[[Qe.prototype._setValue_direct,Qe.prototype._setValue_direct_setNeedsUpdate,Qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_array,Qe.prototype._setValue_array_setNeedsUpdate,Qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_arrayElement,Qe.prototype._setValue_arrayElement_setNeedsUpdate,Qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qe.prototype._setValue_fromArray,Qe.prototype._setValue_fromArray_setNeedsUpdate,Qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var{PI:jn,cos:Sn,sin:Ve,abs:vh,max:ux}=Math,Dn=2*jn,rd="#e69842",ul="#ffdc89",dl="#ffefd8",od="#5de8db",Kg="#a4bcff",ad="#fd6040",$r=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ga=(i,t)=>new Et(i).multiplyScalar(t);function cd(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",l="head")=>i.part(u,l);function a(u,l,d,p){let g;for(let x=0;x<=l;x++){let m=x/l,y=[];for(let T=0;T<=u;T++){let v=T/u;if(y.push([d(v,m),p(v,m)]),T&&x){let S=g[T-1],b=g[T],w=y[T],A=y[T-1];i.quad(S[0],b[0],w[0],A[0],[S[1],b[1],w[1],A[1]])}}g=y}}function o([u,l,d],p,g,x=p,m=p,y=7){a(y,4,(T,v)=>[u+p*Ve(v*jn)*Ve(T*Dn),l-x*Sn(v*jn),d+m*Ve(v*jn)*Sn(T*Dn)],(T,v)=>Ga(g,.45+.77*v))}function f(u,l,d,p,g){let x=new at(...l).sub(new at(...u)).normalize(),m=new at(0,0,1).cross(x).normalize(),y=x.clone().cross(m);a(6,1,(T,v)=>{let S=new at(...$r(u,l,v)),b=d+(p-d)*v;return S.addScaledVector(m,b*Sn(T*Dn)).addScaledVector(y,b*Ve(T*Dn)).toArray()},(T,v)=>Ga(g,.74+.35*v))}function c(u,l,d,p,g,x=0){let m=Math.atan2(l[1]-u[1],l[0]-u[0]);a(n?2:4,n?5:8,(y,T)=>{let[v,S,b]=$r(u,l,T),w=y*2-1,A=d*w*(.045+Ve(T*jn)**.76)+x*Ve(T*jn);return[v-A*Ve(m),S+A*Sn(m),b+.049*Ve(T*jn)-.043*vh(w)]},(y,T)=>new Et(p).lerp(new Et(g),T*T).multiplyScalar(.72+.37*y+.15*(y===.5)))}let h=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),a(26,2,(l,d)=>{let p=Dn*l,g=.491+.02*d;return[h*g*Ve(p),5.956+.1*Sn(p)+.074*d+.021*Ve(p)**2,(g+.018+.023*Sn(p))*Sn(p)-.019]},(l,d)=>d===.5?ul:rd),o([0,6.039,.531],.079,rd,.103,.033),o([0,6.042,.554],.053,e==="gem"?od:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let l=0;l<3;l++)c([u*.344,5.983,.239],[u*(.809-.095*l),6.287+.171*l,-.029],.071,Kg,dl,u*.033);r("silk","chest");for(let l=0;l<2;l++){let d=l?7:9;for(let p=0;p<d;p++){let g=p/(d-1),x=[u*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*l],m=[u*((l?1.489:1.941)-.826*g+.293*Ve(jn*g)),(l?3.551:2.96)+2.227*g,-1.66-.228*g-.158*l];c(x,m,l?.163:.217,l?"#447bb4":"#6296d8",l?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),o([u*.403,4.542,-.379],.144,ul,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let l of[-1,1]){let d=[l*.263,6.137,-.042],p=[l*.523,6.496,-.128],g=[l*.396,6.875,-.168],x=[l*.889,6.593,-.116];r("suede"),f(d,p,.117,.071,"#734236"),f(p,g,.076,.019,"#984c34"),f(p,x,.058,.016,"#995439"),f(p,[l*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,y]of[g,x,p].entries()){r();for(let T=-1;T<2;T++){let v=.918+T*1.013+.17*Ve(2.6*m+s);c(y,[y[0]+l*.261*Sn(v),y[1]+.239*Ve(v),y[2]+T*.099],.093,"#19604c",u,.039*l)}(m===1||m===2)&&(r("metal"),f(y,[y[0],y[1]-.14,y[2]],.009,.008,ul),o([y[0],y[1]-.168,y[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let l=vh(u),d=.138-.014*l,p=[u*.129,5.994,.107-.063*l],g=[u*.308,6.971-.173*l,.163-.134*l],x=m=>{let y=$r(p,g,.675);return[y[0]+d*Sn(Dn*m/6),y[1]-u*.021*Sn(Dn*m/6),y[2]+d*Ve(Dn*m/6)]};for(let m=0;m<6;m++){let y=l===1?["#2574a0",od,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],T=x(m),v=x(m+1),S=b=>$r(b,p,.968);i.quad(S(T),S(v),v,T,[y[0],y[0],y[m%2+1],y[1]]),i.tri(T,v,g,[y[1],y[(m+1)%3],y[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",l=(g,x,m)=>[x*Ve(g),m+.039*Ve(4*g)*x+.097*x*Ve(g),.929*x*Sn(g)-.054],d=(g,x)=>{let m=jn*x*.5;return l(Dn*g,.904*Ve(m),6.058+.531*Sn(m)+.088*Ve(jn*x))},p=n?24:38;a(p,8,d,(g,x)=>Ga(u,.789+.32*Sn(x*jn)+.069*Sn(9*Dn*g))),a(p*2,3,(g,x)=>l(Dn*g,.902-.569*x,6.058+.022*Ve(x*jn)+.061*x),(g,x)=>Ga(dl,.61+.173*Sn(p*Dn*g)-.22*x)),a(p,2,(g,x)=>l(Dn*g,.901+.013*Ve(x*jn),6.056+.052*x),()=>dl);for(let g=0;g<12;g++){let x=g*.382%1,m=.394+.462*((.62*g+.21)%1),y=.066+.021*Sn(g*5);a(8,1,(T,v)=>{let[S,b,w]=d(x+v*.19*y*Ve(T*Dn),m+v*.888*y*Sn(T*Dn));return[S*1.008,b+.021-.009*v,w*1.008]},()=>dl)}}if(e==="reef"){let u=(l,d,p,g)=>$r($r(l,d,g),$r(d,p,g),g);for(let l of[-1,1]){let d=(p,g)=>u([l*.361,5.498+.251*p,.024],[l*(.669+.174*p),5.337+.517*p,.057],[l*(.773+.148*p),5.416+.837*p,-.38],g);r(),a(16,5,(p,g)=>d(p,g*(1-.141*vh(Ve(4*jn*p)))),(p,g)=>new Et(t.skin).lerp(new Et(ad),g).multiplyScalar(.88+.18*Sn(8*jn*p))),r("metal");for(let p=0;p<=4;p++)for(let g=0;g<3;g++)f(d(p/4,g/3),d(p/4,(g+1)/3),.017-.004*g,.013-.004*g,ul)}r();for(let l=0;l<5;l++)c([0,6.03,.34-l*.161],[0,6.563+.18*Ve(l*.879),.137-l*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),a(12,9,(l,d)=>{let p=.207-.147*d;return[p*Sn(Dn*l),3.144+.19*d+.161*Ve(d*jn)+p*Ve(Dn*l),-.166-1.164*d]},(l,d)=>Ga(t.skin,.8+.21*Ve(Dn*l))),r("silk","hips");for(let l of[-1,1])c([0,3.35,-1.266],[l*.592,3.64,-1.714],.176,t.skin,ad,-.156*l)}}var{sin:Vs,cos:Wa,PI:ml}=Math,pl=2*ml;function ld(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",a=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!a&&!o)return;let f="#432621",c="#7d4931",h="#b28b56",u="#8c5b36",l="#244649";i.part("leather","chest");let d=(g,x,m,y,T,v,S)=>[g+y*Vs(S),x+T,m+v*Wa(S)],p=(g,x,m,y)=>{let T=x(0),v=m(0);for(let S=1;S<=g;S++){let b=x(S/g*pl),w=m(S/g*pl);i.quad(T,v,w,b,typeof y=="function"?y(S):y),T=b,v=w}};if(r){let g=(m,y=0)=>T=>d(0,3.34,-.526-.056*m,.316+.115*m+y,m*.873,.212+.046*m+y,T);i.part("suede","chest");let x=t.plain?7:17;for(let m=0;m<x;m++){let y=(T,v)=>S=>g(T,.005*Vs(S*9+ml*m)+v)(S);p(26,y(m/x,0),y((m+.76)/x,.006),m%2?"#916137":"#8a5e3e"),p(26,y((m+.76)/x,.006),y((m+1)/x,-.001),"#7b563d")}for(let m=0;m<11;m++){let y=m*pl/11,T=(v,S)=>g(v,.018)(y+S);i.quad(T(.02,-.035),T(.02,.035),T(.992,.026),T(.992,-.026),"#805032")}for(let m of[0,.07,.88,.955])p(24,g(m,.017),g(m+.052,.021),m===.88?f:h);p(24,g(.995,.023),g(1,-.029),u),p(24,g(.984),()=>[0,4.17,-.59],"#553021"),p(24,g(.006),()=>[0,3.34,-.525],c);for(let m=0;m<16;m++){let y=m*2.4,T=-.647+.176*Vs(y),v=.322*Wa(y),S=(w,A)=>[v*(.74+w*w*.92)+A*.078*Vs(w*ml),4.18+(.355+.151*Vs(7*m))*w,T-.223*w*w+.074*Math.abs(A)*Vs(w*ml)],b=["#3e6437","#6a7936","#80914c"][m%3];for(let w=0;w<4;w++)for(let A of[-1,1])i.quad(S(w/4,A),S(w/4,0),S((w+1)/4,0),S((w+1)/4,A),A>0?b:new Et(b).multiplyScalar(.66));if(!t.plain&&m%3===1){let[w,A,M]=S(1,0);for(let E=0;E<5;E++){let I=E*pl/5,H=(_,P)=>[w+_*.087*Vs(I+P),A+_*.087*Wa(I+P),M-_*.041];i.quad(H(0,0),H(.73,-.71),H(1,0),H(.73,.71),m%2?"#d59743":"#e6d4af")}}}}else{let g=(x,m,y,T,v,S)=>{let b=(w,A,M)=>[w*m,T+A*x,v+M*y];for(let w of[-1,1])i.quad(b(w,-1,-1),b(w,-1,1),b(w,1,1),b(w,1,-1),S),i.quad(b(-1,w,-1),b(-1,w,1),b(1,w,1),b(1,w,-1),S),i.quad(b(-1,-1,w),b(-1,1,w),b(1,1,w),b(1,-1,w),S)};g(.452,.45,.225,3.833,-.592,o?l:c),g(.209,.463,.256,4.085,-.592,o?"#214455":f);for(let x of[3.5,3.86,4.18])g(.028,.461,.262,x,-.59,h);for(let x=0;x<(o?3:1);x++){let m=o?.091:.184,y=T=>v=>[T,4.27+m+(x-1)*m*.65+m*Wa(v),-.547-x*m*1.51+m*Vs(v)];p(12,y(-.531),y(.531),o?"#ffdba0":l);for(let T of[-1,1])p(12,y(T*.531),v=>y(T*.534)(0),h),p(12,y(T*.296),v=>{let[S,b,w]=y(.36*T)(v);return[S,b+.014*Wa(v),w+.014*Vs(v)]},f)}}}var t6=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function fd(){let i=[],t=[],e=[],n=[],s=[],r=[],a=[],o=[],f=new Map,c=new Map,h=0,u="",l=(m,y="")=>{h=Math.max(0,t6.indexOf(m)),u=y};function d(m,y){let T=y;T.isColor||(f.has(T)||f.set(T,new Et(T)),T=f.get(T));let v=m[0],S=m[1],b=m[2],w=m[3]??0,A=m[4]??0,M=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(S*1e5),19349663)^Math.imul(Math.round(b*1e5),83492791),E=c.get(M)??-1;for(let H=E;H>=0;H=o[H]){let _=H*3;if(r[H]===h&&a[H]===u&&t[_]===T.r&&t[_+1]===T.g&&t[_+2]===T.b&&s[H*2]===w&&s[H*2+1]===A&&Math.abs(v-i[_])+Math.abs(S-i[_+1])+Math.abs(b-i[_+2])<1e-5)return H}let I=i.length/3;return c.set(M,I),o.push(E),i.push(v,S,b),t.push(T.r,T.g,T.b),s.push(w,A),r.push(h),a.push(u),I}let p=(m,y,T,v)=>{let[S,b,w]=Array.isArray(v)?v:[v,v,v];n.push(d(m,S),d(y,b),d(T,w))},g=(m,y,T,v,S)=>{Array.isArray(S)?(p(m,y,T,S),p(m,T,v,[S[0],S[2],S[3]])):(p(m,y,T,S),p(m,T,v,S))};function x(){let m=new Ce;m.setAttribute("position",new $t(i,3)),m.setAttribute("color",new $t(t,3)),m.setAttribute("uv",new $t(s,2)),m.setAttribute("finishId",new $t(r,1)),m.setIndex(n),m.computeVertexNormals();let y=m.attributes.normal.array;for(let T of c.values())for(let v=T;v>=0;v=o[v]){let S=3*v,b=0,w=0,A=0;for(let E=T;E>=0;E=o[E]){let I=3*E;a[v]!==a[E]||Math.abs(i[S]-i[I])+Math.abs(i[S+1]-i[I+1])+Math.abs(i[S+2]-i[I+2])>2e-5||y[S]*y[I]+y[S+1]*y[I+1]+y[S+2]*y[I+2]<.48||(b+=y[I],w+=y[I+1],A+=y[I+2])}let M=1/(Math.hypot(b,w,A)||1);e[S]=b*M,e[S+1]=w*M,e[S+2]=A*M}return y.set(e),m.userData.bones=a,m}return{part:l,tri:p,quad:g,finish:x}}function hd(i){let t=new Bs({side:en,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"oils-2",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:pn,cos:pe,sin:te,min:gr,max:xi,abs:nn}=Math,un=2*pn,yh=new Map;function kt(i,t=1){return typeof i=="string"&&(yh.has(i)||yh.set(i,new Et(i)),i=yh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var Gs=(i,t,e)=>i+(t-i)*e,bh=(i,t,e)=>i.map((n,s)=>Gs(n,t[s],e)),gl="#211b1b",qe="#b48b54",xl="#e0bd83",e6="#dbc99f",dn="#472920",yn="#694130",Hs="#191a27",Qr="#34384f",Yo="#596078",_h="#1d5156",rs="#915b34",Zo="#291c20",n6=[["#61343a","#633d2e","#dcb782"],["#27585c","#272e3e","#b09e79"],["#49354b","#214044","#b88049"],["#243658","#302638","#997854"],["#7e4636","#443431","#c9a572"],["#434f36","#523326","#c9a777"]];function ud(i,t){let{hero:e,job:n,female:s,skin:r,seed:a=0,plain:o,kind:f,b:c}=t,h=e||n==="watch",u=n==="trader",l=u&&c.culture==="roma",d=n==="gardener",p=d||n==="artisan"||n==="porter",g=(p||n==="sailor")&&!t.rugged,x=f==="plume"||f==="reef",m=n==="envoy"||n==="scholar",[y,T,v]=e?[Qr,_h,qe]:h?["#414757","#592a29",qe]:d?["#777640","#50432c","#b3a060"]:l?["#33505b","#412735","#c6a96b"]:u?["#264347","#523650","#c3a679"]:n6[(a+t.i+c.id)%6],S=t.guest?.coat?new Et(t.guest.coat).lerp(new Et(y),.51):y,b=e?36:o?14:26,w=e?20:o?8:14,A=(L="cloth",C="torso")=>i.part(L,C);function M(L,C,O=0,X=!1,Q=null,Z=0){let J=($,j,q=0)=>{let[W,ot,ft,nt,,et=0,rt=0,K=0]=$,Y=q+rt*(.74*pe(O*j+1.7*W)+.32*pe(3*j-4*W)+.18*te(5*j+.9*W)),G=X&&W<2.87&&et*te(j)<0?.88:1;return[et+(ot+Y)*te(j)*G,W+K*pe(j)+(Q?Q(j,W):0),nt+(ft+Y)*pe(j)]},F;for(let $=0;$<L.length;$++){let j=L[$],q=L[$-1],W=Array.from({length:C},(ot,ft)=>{let nt=un*ft/C,et=pe(O*nt+1.7*j[0]);return{p:J(j,nt),v:1+.067*pe(nt-.45)+gr(.24,nn(j[6]||0)*7)*et}});if(F&&q[4])for(let ot=0;ot<C;ot++){let ft=(ot+1)%C,nt=F[ot],et=F[ft],rt=W[ft],K=W[ot],Y=q[4],G=Z&&j[4]?kt(Y).clone().lerp(kt(j[4]),Z):Y;i.quad(nt.p,et.p,rt.p,K.p,[kt(Y,.953*nt.v),kt(Y,.953*et.v),kt(G,rt.v),kt(G,K.v)])}F=W}return($,j,q=0)=>{let W=1;for(;W<L.length-1&&L[W][0]<j;)W++;let ot=L[W-1],ft=L[W],nt=xi(0,gr(1,(j-ot[0])/(ft[0]-ot[0]||1)));return bh(J(ot,$,q),J(ft,$,q),nt)}}function E([L,C,O],X,Q,Z,J,F=8,$=4){let j=(q,W)=>[L+X*pe(W)*te(q),C+Q*te(W),O+Z*pe(W)*pe(q)];for(let q=0;q<$;q++){let W=pn*(q/$-.5),ot=W+pn/$,ft=kt(J,.67+.54*q/$);for(let nt=0;nt<F;nt++){let et=un*nt/F,rt=et+un/F;q&&i.tri(j(et,W),j(rt,W),j(rt,ot),ft),q<$-1&&i.tri(j(rt,ot),j(et,ot),j(et,W),ft)}}}function I(L,C,O){let X=L(0,0),Q=L(0,1);for(let Z=1;Z<=C;Z++){let J=L(Z/C,0),F=L(Z/C,1);i.quad(X,J,F,Q,typeof O=="function"?O((Z-.5)/C):O),X=J,Q=F}}function H(L,C,O=8){let X=(Q,Z)=>L(C*Z*te(Q),C*Z*pe(Q));for(let Q=0;Q<O;Q++){let Z=un*Q/O,J=X(Z,Q%2?.67:1);i.tri(X(Z-pn/O,.298),X(Z,0),J,xl),i.tri(J,X(Z,0),X(Z+pn/O,.298),qe)}}let _=s?.609:.753,P=s?.451:.477,D=s?.173:.22;A("skin","neck");let z=M([[4.74,_*.589,.231,.013,kt(r,.68),0,.012,-.075],[4.93,_*.602,.284,.014,kt(r,.83),0,.011,-.066],[4.987,_*.638,.304,.004,kt(r,.97),0,.005,-.048],[5.042,_*.519,.284,-.003,kt(r,1.02),0,.007,-.033],[5.119,D*1.378,D*1.144,-.028,r,0,.006,-.021],[5.199,D*1.121,D*1.067,-.031,kt(r,.84),0,.007],[5.324,D*1.065,D*1.046,-.027,kt(r,.77),0,.008],[5.397,D*1.043,D,-.018,kt(r,.67)],[5.58,D*.656,D*.81,0]],b,4,!1,(L,C)=>-.036*pe(L*4)*xi(0,1-nn(C-4.97)*5));if(g)for(let L of[-1,1]){let C=O=>kt(r,O*.46+.54);for(let[O,X,Q]of[[0,.62,.843],[.62,1,1.09]])I((Z,J)=>z(L*(.054+.898*Z),4.962+.061*Gs(O,X,J)-.028*Z*Z,.012*te(pn*Z)),9,C(Q)),I((Z,J)=>z(L*(.146+.947*Z+.208*Gs(O,X,J)),4.991+Z*.341,.01*te(pn*Z)),9,C(Q+.025))}A(h?"suede":"cloth");let V=h?Hs:kt(S,.63),N=M([[2.805,.33,.239,-.03,V],[3.09,.5,.301,-.01,V],[3.46,P,.31,-.01,S],[3.651,P+.007,.333,-.02,kt(S,.55),0,.018],[3.743,P+.061,.387,-.017,kt(S,.77),0,.021,.027],[3.815,P+.072,.379,-.004,kt(S,1.15),0,.027,-.013],[3.87,P+.047,.345,.006,kt(S,.73),0,.026,-.019],[3.937,P+.069,.366,.007,S,0,.028,-.017],[4.029,P+.054,.336,.001,kt(S,.85),0,.018,-.026],[4.108,_-.112,.344,.012,S,0,.022,-.041],[4.288,_-.059,.366,.024,kt(S,.877),0,.021,-.002],[4.38,_-.014,.382,.028,S,0,.012,.018],[4.562,_,.406,.031,kt(S,1.134),0,.009],[4.711,_+.015,.386,.011,S,0,.017,.018],[4.86,_-.01,.328,.01,kt(S,.88),0,.007],[4.939,_-.109,.274,-.01,S,0,0,g?-.052:0],[4.972,.477,.279,-.018,S,0,0,g?-.114:0],[4.98,.407,.238,-.018,null,0,0,g?-.114:0]],b,6,!1,(L,C)=>te(L*2+C*4.43)*.116*xi(0,1-nn(C-3.872)*2.3),.849);function k(L,C,O,X,Q=.015,Z=b){I((J,F)=>L(un*J,typeof C=="number"?C+F*O:C(un*J)+F*O,Q),Z,X)}function R(L,C,O){let[X,Q,Z]=L;E([X,Q,Z-.063],C*.944,C*.947,.095,dn,12,5),E(L,C,C,.045,qe,12,5),E([X,Q,Z+.024],C*.834,C*.83,.037,Hs,12,5),H((J,F)=>[X+J,Q+F,Z+.064],C*.815),E([X,Q,Z+.066],C*.233,C*.239,.022,O)}if(h||u||m)for(let L of[-1,1]){let C=(O,X,Q=.038)=>{let Z=3.667+O*1.069,J=.091*xi(0,(O-.729)/.271)+.107*xi(0,1-9*O);return N(L*(X*(.443+.384*O)+.042+.052*O),Z,Q+.026*te(pn*X)-J)};A(h?"leather":"silk");for(let O=0;O<6;O++)I((X,Q)=>C(X,(O+Q)/6),17,h?kt(L<0?Qr:y,.81+te(O*.61)*.32):kt(S,.782+te(O*.61)*.28));for(let O of[.022,.926])I((X,Q)=>C(X,O+Q*.052,.057),17,h?Yo:v);if(!o&&(I((O,X)=>C(.052+O*.857,.087+X*.029,.059),15,O=>kt(h?L>0?qe:Yo:e6,.74+.26*te(O*pn))),h&&L===1)){let O=(X,Q)=>C(.591+.11*X,.268+.552*Q,.078);for(let X=0;X<2;X++)I((Q,Z)=>O(.076*Z+.74*Q+.182*X,.031+.321*Q),4,kt(Yo,.94))}if(h)for(let O=0;O<3;O++){let X=.151+O*.161;I((Q,Z)=>C(X-.066*pe(.5*pn*Q)+Z*.029,Q,.061),9,kt(Hs,1.14)),I((Q,Z)=>C(X-.066*pe(.5*pn*Q)+.029+Z*.011,Q,.062),9,kt(Yo,.759)),o||E(C(X+.006,.885,.068),.013,.015,.011,v,5,3)}}if(g){let L=M([[4.903,.506,.351,.009,kt(T,.71),0,0,-.123],[4.954,.503,.358,.013,T,0,0,-.117],[4.973,.484,.347,.014,v,0,0,-.107],[4.994,.472,.332,.009,kt(T,1.12),0,0,-.101],[5.006,.453,.326,.003,kt(T,.57),0,0,-.096],[4.948,.369,.257,-.015,null,0,0,-.092]],b,5,!1,(J,F)=>-.027*pe(J*4)+.013*pe(J*2)-.089*xi(0,-pe(J)));k(L,4.936,.012,yn,.007);let C=(J,F,$=0)=>N(-1.243+2.136*J+.219*F,3.557+1.244*J+.093*(1-F),.049+.017*te(pn*F)+$);A("leather");for(let[J,F,$]of[[0,.076,rs],[.076,.41,yn],[.41,.924,yn],[.924,1,rs]])I((j,q)=>C(j,Gs(J,F,q)),25,$);if(!o)for(let J of[.121,.834])for(let F=0;F<17;F++)I(($,j)=>C(.091+.884/17*(F+$*.593),J+.031*j,.012),1,kt(v,.91));let O=J=>C(1,J),X=J=>[O(J),[.535+.166*J,4.946-.05*J,.183],[.491+.158*J,4.976-.034*J,.117],[.476+.152*J,4.989-.028*J,.01],[.449+.154*J,4.964-.026*J,-.131],[.387+.162*J,4.86,-.291],[.308+.142*J,4.52,-.351],[.265+.13*J,4.151,-.51]],Q=X(0),Z=X(1);for(let J=1;J<Q.length;J++)for(let[F,$,j]of[[0,.076,rs],[.076,.41,yn],[.41,.924,yn],[.924,1,rs]]){let q=(W,ot)=>W===0?O(ot):bh(Q[W],Z[W],ot);i.quad(q(J-1,F),q(J,F),q(J,$),q(J-1,$),j)}A("metal");for(let J of[.25,.32,.745,.792])I((F,$)=>C(J+.016*$,-.092+1.184*F,.011),4,qe);if(R(N(-.077,4.556,.019),.089,"#478982"),d){let[J,F,$]=C(.827,.5),j=(q,W,ot,ft,nt,et)=>{let rt=(K,Y)=>[J+W*pe(q)*K-ot*te(q)*Y,F+W*te(q)*K+ot*pe(q)*Y,$+nt-W*.38*pe(q)*K+ft*K+.012*(1-nn(Y))];for(let K of[-1,1]){let Y=kt(et,K>0?1:.74);i.quad(rt(0,0),rt(.51,K),rt(.85,.6*K),rt(.75,0),Y),i.tri(rt(.75,0),rt(.85,.6*K),rt(1,0),Y)}};A("cloth");for(let q of[.298,1.44,3.76,4.73])j(q,.213,.056,.024,.043,"#80a054");for(let q=0;q<6;q++)j(un*q/6+.25,.135,.053,.046,.058,"#fff1c3");A("metal"),E([J,F,$+.092],.049,.049,.052,"#e5a52e")}A("leather");for(let J of[-1,1]){let F=($,j)=>N(-.077+J*(.023+.44*$+.022*j),4.556+.288*$+.037*$*$,.021);I(F,12,Zo),o||I(($,j)=>N(-.077+J*(.025+.44*$+.007*j),4.556+.288*$+.037*$*$,.028),12,qe),I(($,j)=>bh(F(1,j),L(J*(.697+.033*j),4.953,.009),$),4,Zo)}}if(h||u||m||t.rugged){A("silk","chest");let L=h&&!e?"#612f36":T,C=M([[4.49,.448,.396,.043,kt(L,.39),0,.016,-.031],[4.567,.543,.554,.032,kt(L,.651),0,.012,-.066],[4.643,.593,.584,.033,kt(L,1.144),0,.018,-.066],[4.696,.616,.541,.032,kt(L,.719),0,.017,-.059],[4.725,.628,.513,.031,kt(L,.53),0,.016,-.057],[4.794,.684,.564,.024,kt(L,.963),0,.014,-.057],[4.856,.731,.557,.024,kt(L,1.14),0,.025,-.052],[4.895,.699,.507,.019,kt(L,.812),0,.015,-.048],[4.934,.664,.459,.012,kt(L,.492),0,.016,-.044],[5.01,.674,.477,.018,kt(L,1.067),0,.013,-.038],[5.078,.578,.451,0,kt(L,1.28),0,.017,-.034],[5.15,.474,.378,0,kt(L,1.061),0,.014,-.023],[5.192,.326,.318,-.009,kt(L,.638),0,.01,-.017],[5.209,.158,.152,-.027,kt(L,.488)]],b,6,!1,(X,Q)=>{let Z=Math.max(0,1-(Q-4.49)*1.31);return te(X+.156)*.144*Z+.106*te(X)**4*Z+.043*te(X*2-Q*4.068)+.026*pe(X*3-.387)*Z},.89);if(k(C,X=>4.609+.009*te(4*X),.019,e?"#437e7e":kt(L,1.49),.011),u){A("leather","chest");for(let X of[4.62,4.827]){let Q=(Z,J,F=0)=>C(Z-.5,X+.079*J+.022*te(4*Z),.023+F);I(Q,14,kt(yn,.86));for(let Z of[.045,.843])I((J,F)=>Q(J,Z+.102*F,.006),14,rs);A("metal","chest");for(let Z of[-1,1])E(Q(.5+Z*.399,.46,.024),.03,.036,.026,qe);if(!o){for(let Z of[1,-1])I((J,F)=>Q(.5+Z*(.074+.024*F),-.16+J*1.31,.022),5,qe);for(let Z of[-.191,1.08])I((J,F)=>Q(.409+.182*J,Z+F*.116,.022),4,qe)}A("leather","chest")}}else A("metal","chest"),R(C(-.44,4.669,.031),e?.168:.139,"#6ab5af")}if((e||u)&&!x){A("cloth","cape");let L=(J,F,$=0)=>[(J-.5)*((e?1.286:1.227)+.186*F)-.044*F,4.956-.126*(2*J-1)**2-F*((e?2.093:.992)-.31*nn(J-.5)+.103*te(J*9))+.396*xi(0,1-nn(J-.5)*9)*F**7,-.325-(e?.923:.456)*F-(u?.05*nn(J-.5):0)-.023*F*te(J*33+1.74*F)-.063*te(F*pn)-(.024+.085*F)*pe(J*pn*6+F)-$],C="#ffdc91",O="#fff1ba",X="#c38b44",Q="#126d71",Z=[0,.16,.32,.49,.62,.78,.82,.86,.916,.954,.98,1];for(let J=0;J<22;J++)for(let F=1;F<Z.length;F++){let $=(W,ot)=>L((J+W)/22,Z[F-1+ot]),j=e?F===9?C:F>9||J===0||J===21?Hs:F===8?_h:kt(Q,.594+.665*(F/10)+.243*pe(.822*J+Z[F])):J===0||J===21?S:F===9?v:F>9?Hs:kt(T,.54+.43*(F/10)+.12*pe(.822*J)),q=(W,ot)=>kt(j,.953-.127*(F===1)+.185*pe(.863*(W+J)+.6*Z[F-1+ot]));i.quad($(0,0),$(0,1),$(1,1),$(1,0),[q(0,0),q(0,1),q(1,1),q(1,0)])}if(e){A("silk","cape");let J=(F,$,j=.018)=>L(.5+F*.722,.439-$*.521,j);for(let[F,$,j]of[[.356,.029,C],[.316,.013,X]])I((q,W)=>J(te(un*q)*(F+W*$),pe(un*q)*(F+W*$)),56,j);for(let F=0;F<8;F++){let $=F*pn/4,j=F%2?.313:.508,q=(W,ot)=>J(j*W*te($)+pe($)*ot*.094,j*W*pe($)-te($)*ot*.094,.028);for(let W of[-1,1])I((ot,ft)=>q(ot,W*ft*(1-ot)),11,W===1?O:X)}for(let F=0;F<10;F++){let $=F*un/10,j=$+un/10,q=W=>J(.082*te(W),.082*pe(W),.047);i.tri(J(0,0,.064),q($),q(j),F<4?"#7dc2ac":"#214051")}for(let F of[-1,1]){let $=(j,q,W=.016)=>L(.5+F*(.451-j),q,W);I((j,q)=>$(q*.011,.091+.84*j),19,X);for(let[j,q]of[[.083,.797],[.189,.854]]){let W=(ot,ft)=>$(j+ot,q+ft,.024);i.tri(W(0,-.094),W(-.051,0),W(0,.063),C),i.tri(W(0,-.094),W(.051,0),W(0,.063),X)}}}}A("leather");let B=M([[3.077,.638,.452,-.017,Zo,0,0,-.026],[3.15,.653,.457,-.011,kt(yn,.81),0,.007,-.018],[3.237,.638,.461,-.009,yn,0,.012,.037],[3.342,.607,.418,-.01,dn,0,.007,.017],[3.471,P+.078,.398,-.004,Zo,0,.008,.006],[3.564,P+.086,.391,-.009,yn],[3.663,P+.074,.394,-.018,dn,0,.011,.007],[3.703,P+.062,.381,-.012,dn],[3.761,P-.024,.33,-.021]],b,5,!1,null,.744);k(B,L=>3.224-.05*te(L),.014,kt(rs,.923),.017),k(B,L=>3.337+.085*te(L),.176,yn,.028);for(let L of[3.352,3.479])k(B,C=>L+.085*te(C),.012,rs,.038);A("metal");let U=(L,C)=>B(L,3.431+C+.081*L,.061);for(let L of[-1,1]){A("leather");for(let C of[.354,1.322])I((O,X)=>B(L*(C+X*.093),3.266+.297*O+.063*L,.049),6,C>1?yn:dn);A("metal"),I((C,O)=>U(L*(.237+.056*O),-.134+C*.268),6,qe),I((C,O)=>U((C-.5)*.585,L*(.096+.035*O)),7,kt(qe,L===1?1.19:.87));for(let C=0;C<3;C++)E(U(L*(.453+.211*C),0),.024,.026,.02,C===1?Zo:qe,6,4)}if(I((L,C)=>U(-.24+.282*L,C*.037),4,xl),e||u||p){A("leather");let L=u?1:-1,C=(O,X,Q=0)=>{let Z=2.944+X*.575+.044*O**4*(1-X),J=L*(.789+.297*O+.039*(1-X)),F=Q+.126+.038*te(X*pn)-.044*O**4-.039*(.5-X)**2;return[(.663+F)*te(J),Z+.041*O,(.473+F)*pe(J)+.037]};for(let O of[-1,1])I((X,Q)=>C(O,X,-Q*.169),7,O<0?dn:yn),I((X,Q)=>C(2*X-1,(1+O)*.5,-Q*.169),7,yn);for(let O=-4;O<4;O++){let X=(Z,J)=>C((O+J)/4,Z),Q=(Z,J,F=0)=>{let $=(O+J)/4;return C($,.517+.124*$*$+.489*Z*(1-.251*$*$),.037-.031*Z+F)};I(X,7,kt(yn,1-.047*nn(O+.5))),I(Q,5,kt(rs,1-.071*nn(O+.5))),I((Z,J)=>Q(.069*Z,J,.006),2,dn)}I((O,X)=>C(1.007,.118+.69*X,.011-O*.14),6,kt(dn,.91));for(let O of[-.78,.78])I((X,Q)=>C(O+Q*.034,.055+X*.564,.012),7,dn);if(!o)for(let O=0;O<16;O++)I((X,Q)=>{let Z=(O+X*.616)/8-1;return C(Z,.593+.107*Z*Z+.014*Q,.043)},1,kt(v,.893));I((O,X)=>C((X-.5)*.473,.263+O*.577,.043),6,dn),I((O,X)=>C((X-.5)*.421,.257+O*.133,.053),3,rs),A("metal"),E(C(0,.43,.056),.044,.049,.033,qe)}for(let L of[-1,1]){let C=L>0?"+":"-",O="leg"+C,X="arm"+C,Q="hand"+C;A("suede",O);let Z=g||t.rugged,J=g?"#613a2d":t.draped?"#544352":"#292637",F=Z?.246:.206,$=Z?.277:.226,j=M([[.908,.153,.144,.004,gl,.36*L],[1.117,.162,.181,.009,J,.36*L,.014],[1.301,.171,.185,.03,kt(J,.61),.351*L,.006],[1.363,.198,.242,.051,J,.354*L,.021,.021],[1.435,.198,.227,.055,kt(J,.76),.351*L,.016,-.021],[1.492,F*.944,$,.056,J,.35*L,.022,.013],[1.54,F*.937,$*.818,.087,kt(J,.81),.353*L,.016,.029],[1.637,F,$,.07,kt(J,1.2),.35*L,.018,.022],[1.812,F,$,.055,kt(J,.87),.35*L,.017,-.042],[1.868,F-.009,$,.045,kt(J,.842),.346*L,.016,-.044],[1.935,F+.023,$+.019,.041,J,.347*L,.021,-.054],[1.979,F+.011,$+.025,.041,kt(J,.89),.352*L,.013,-.063],[2.096,F+.027,$+.051,.027,kt(J,1.17),.354*L,.013],[2.356,F+.046,$+.068,-.009,J,.35*L,.017],[2.71,Z?.316:.282,Z?.339:.295,-.012,kt(J,.78),.334*L,.021],[2.917,.264,.307,-.012,kt(J,.62),.299*L,.013],[3.055,.23,.283,-.011,J,.293*L,.007],[3.184,.234,.296,-.009,J,.265*L],[3.259,.13,.179,0,null,.225*L]],w,5,Z,(gt,pt)=>(h?.049:.114)*te(gt*L+pt*5)*xi(0,1-nn(pt-1.884)*2.46),.855);A(e?"suede":"cloth",O);let q=h?-.693:g?-.884:-.727,W=u?1.577:h?2.278:g?2.529:m?2.108:2.47,ot=(gt,pt,Tt=0)=>{let It=Gs(q+.037*pt**2,4.211-.081*pt,gt),Dt=(e?.466:u?.203:.109)*gt+.055*te(7*gt+.795*L),Pt=(h||u?.062:.048)*L*pe(gt*pn*1.68),Ut=Gs(3.291,W-Dt+Pt+.069*te(11*gt+.143*L)-.081*nn(te(8*gt-.913)),pt),Ft=j(L*It,Ut,Tt+.076+(g?.082:u?.123:.147)*pt*pt+.022*te(gt*32));Ft[0]+=L*(.021*pt*pt+.026*te(gt*19)*pt),Ft[2]+=.031*pt*te(gt*28+.3*pt);let Gt=gr(1,xi(0,(Ut-3.077)/.194)),ht=L*(.033+(.619-.107*Gt)*te(gt*pn)),_t=(.443-.098*Gt)*pe(gt*pn),tt=xi(0,gr(1,(Ut-2.664)*2.4)),lt=gr(1,nn(.5-gt)*2)**3,mt=tt+(1-tt)*lt*xi(0,gr(1,(Ut-2.476)*3.01));return[Gs(Ft[0],ht,mt),Ut,Gs(Ft[2],_t+Math.sign(_t)*Tt,mt)]},ft=e?22:o?9:16,nt=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let gt=0;gt<ft;gt++)for(let pt=1;pt<nt.length;pt++){let Tt=(Pt,Ut)=>ot((gt+Pt)/ft,nt[pt-1+Ut]),It=pt===7?h||u?v:kt(S,.71):pt===8?T:gt<ft*.26&&h?_h:gt<ft*.18&&u?T:S,Dt=(Pt,Ut)=>{let Ft=nt[pt-1+Ut],Gt=(gt+Pt)/ft*31+1.4*Ft;return kt(It,.591+.413*te(1.73*Ft)+.162*pe(Gt)+.123*te(2.13*Gt))};i.quad(Tt(0,0),Tt(0,1),Tt(1,1),Tt(1,0),[Dt(0,0),Dt(0,1),Dt(1,1),Dt(1,0)])}if(h||u){for(let gt of[.018,.043,.969])I((pt,Tt)=>ot(gt+.01*Tt,pt,.022),14,v);if(!o)for(let gt of[.065,.895]){let pt=(Tt,It,Dt=.024)=>ot(gt+Tt,.748+It,Dt);i.tri(pt(0,-.112),pt(.037,0),pt(0,.078),xl),i.tri(pt(0,-.112),pt(-.037,0),pt(0,.078),v)}for(let gt=1;gt<ft;gt++){let pt=gt/ft;i.tri(ot(pt-.026,.856,.022),ot(pt,.808,.023),ot(pt+.026,.856,.022),v)}}let et=h?"#3e2827":g?"#66432e":"#473134",rt=g?"#835737":"#704335";A("leather",O);let K=L*.36,Y=M([[.007,0,0,.129,gl,K],[.005,.162,.318,.134,gl,K+L*.011],[.051,.177,.343,.143,gl,K+L*.012],[.088,.179,.349,.15,kt(et,1.35),K+L*.011],[.117,.175,.345,.146,et,K+L*.011],[.173,.17,.332,.138,et,K+L*.017],[.225,.161,.28,.097,et,K+L*.013],[.252,.16,.241,.062,kt(et,.81),K+L*.006],[.339,.151,.181,.002,et,K,.007,.015],[.411,.176,.194,.006,kt(et,.68),K,.016,.018],[.487,.154,.166,-.013,et,K,.008,.008],[.622,.16,.162,-.026,et,K],[.907,.199,.207,-.021,et,K],[1.08,.212,.219,-.009,kt(et,.82),K],[1.182,.218,.228,.007,et,K],[1.239,.148,.157,.019,null,K]],w,5),G=g?rs:yn,it=M([[.862,.194,.196,-.018,dn,K],[.893,.234,.231,-.015,kt(G,.72),K,.009,-.044],[1.003,.266,.257,-.011,G,K,.013,-.029],[1.114,.239,.251,.012,kt(G,.86),K,.006,.039],[1.233,.269,.282,.023,G,K,.018,.036],[1.326,.251,.27,.036,dn,K,.003,.062],[1.343,.146,.139,.019,null,K]],w,5,!1,(gt,pt)=>.102*te(gt*L-.48)*(.721+.167*pe(pt*6.51)));if(k(it,1.274,.018,g?yn:qe,.017,w),!g){I((gt,pt)=>Y(-.288+pt*.576,.298+.565*gt,.012),8,dn),I((gt,pt)=>Y((gt-.5)*2.953,.168+.072*pe((gt-.5)*3.1)+.014*pt,.012),14,kt(rs,.972));for(let gt=0;gt<4;gt++)for(let pt of[-1,1])I((Tt,It)=>Y(pt*(Tt-.5)*1.19,.448+.112*gt+.093*Tt+.029*It,.036),7,rt),E(Y(pt*.584,.477+.109*gt,.033),.015,.021,.018,qe,5,3)}if(k(it,gt=>1.068+.054*te(gt),.067,dn,.022,w),g)for(let gt=0;gt<4;gt++)k(Y,pt=>.498+gt*.091+.059*te(pt+pn*gt),.051,rt,.019+.009*(gt%2),w);if(k(Y,gt=>.272+.041*pe(gt-L*.741),.046,dn,.019,w),E(Y(L*1.027,.339,.033),.032,.033,.039,qe),A("metal",O),E(it(L*1.19,1.173,.031),.021,.051,.047,qe),h){let gt=(pt,Tt,It=0)=>{let Dt=j(1.213*pt,1.324+.524*Tt-.128*(1-nn(pt))*(1-Tt)-.073*nn(pt)*Tt,It+.038+.046*(1-nn(pt))-.017*Tt);return Dt[2]=.057+(.32+.031*te(Tt*pn)+It)*(1-.619*nn(pt)),Dt};for(let pt=-4;pt<4;pt++){I((Tt,It)=>gt((pt+It)/4,Tt),9,nn(pt+.5)>3?Yo:Qr);for(let Tt of[.042,.905])I((It,Dt)=>gt((pt+Dt)/4,Tt+.052*It,.013),2,qe)}for(let pt of[-1,1])i.tri(gt(pt*.263,.631,.022),gt(0,.881,.022),gt(0,.431,.022),pt<0?v:xl),E(gt(pt*.777,.511,.02),.018,.021,.016,qe,6,4)}let ut=g?r:u?S:h?kt(Qr,.76):T,ct=p&&g?null:ut;A(g?"skin":"cloth",X);let dt=M([[3.612,.143,.153,.012,ut,L*1.003],[3.756,.174,.173,-.024,ut,L*.973],[3.842,.166,.189,-.068,ut,L*.955],[3.946,.169,.159,-.041,ut,L*.947,.009],[4.059,g?.209:.184,g?.223:.21,-.019,ut,L*.917,.009],[4.247,g?.229:.22,g?.254:.242,-.015,ut,L*.889,.009],[4.389,.207,.218,-.033,ut,L*.849,.008],[4.542,.249,.262,-.029,ct,L*.821],[4.702,.277,.292,-.013,ct,L*.787],[4.816,.244,.257,-.01,ct,L*.753],[4.896,.156,.171,-.03,ct,L*.707],[4.91,.04,.034,-.02,null,L*.674]],w,5);if(p||!g){A("cloth",X);let gt=g?4.344:3.892,pt=u?T:S,Tt=[[0,.008,T],[.031,.054,v],[.074,.067,pt],[.153,.079,pt],[.173,.026,kt(pt,.61)],[.224,.054,pt],[.316,.036,pt],[.407,.047,pt],[.485,.051,pt],[.536,.045,pt],[.571,.028,pt]];for(let It=1;It<Tt.length;It++)I((Dt,Pt)=>{let[Ut,Ft]=Tt[It-1+Pt],Gt=xi(0,-te(Dt*un)*L),ht=Ft*(.95-.61*Gt)+.01*te(18*Dt);return dt(Dt*un,gr(4.902,gt+Ut*(g?1.018:1)+.036*pe(un*Dt)+.042*te(Dt*un*L+7*Ut)),ht)},w,Tt[It-1][2]);if(g){let It=Dt=>dt(Dt*un,gr(4.902,gt+.581278+.036*pe(un*Dt)+.042*te(Dt*un*L+3.997)),.028*(.95-.61*xi(0,-te(un*Dt)*L))+.01*te(18*Dt));I((Dt,Pt)=>Pt?[L*.641,4.954,-.019]:It(Dt),w,S)}}if(h||u){let gt=u?.342:L===1?.354:.319,pt=u?4.247:L===1?4.351:4.503,Tt=u?5.019:L===1?5.054:5.012;A(u?"silk":"suede",u?X:"pauldron"+C);let It=u?T:Hs,Dt=M([[pt-.03,.224,.257,-.022,Hs,L*.856,.008,.047],[pt,gt+.051,gt+.054,-.023,It,L*.857,.009,.042],[pt+.066,gt+.038,gt+.045,-.02,v,L*.858,.009,.041],[pt+.104,gt+.029,gt+.037,-.02,It,L*.833,.009,.032],[Tt-.249,gt+.056,gt+.051,-.017,kt(It,1.19),L*.782,.006,.036],[Tt-.129,gt,gt+.018,-.022,u?T:Qr,L*.726,.014,.026],[Tt-.056,gt*.887,gt*.731,-.014,It,L*.653,.016,.013],[Tt,.238,.226,-.01,It,L*.588],[Tt-.032,.008,.006,-.013,null,L*.558]],w,6,!1,(Pt,Ut)=>((u?.143:.102)*pe(Pt+L*1.02)+.04*pe(Pt*2-L*.35))*xi(0,1-(Ut-pt)*1.811));if(u){k(Dt,pt+.152,.03,v,.02,w);for(let Pt=0;Pt<w;Pt++){let Ut=un*Pt/w,Ft=(Gt,ht)=>Dt(Ut+un*Gt/w,pt+ht,.03);i.tri(Ft(-.357,.167),Ft(0,.229),Ft(.357,.167),v)}}else{A("suede","pauldron"+C);let Pt=(Ut,Ft,Gt=0)=>{let ht=2*Ut-1;return Dt(L*(1.143+1.596*ht),Gs(pt+.159+.112*nn(ht),Tt-.074-.086*ht*ht,Ft),.048+Gt+.048*(1-nn(ht)))};for(let Ut of[0,1])I((Ft,Gt)=>Pt(Ft,Ut,-.113*Gt),18,Ut?Hs:dn),I((Ft,Gt)=>Pt(Ut,Ft,-.061*Gt),4,Hs);for(let Ut=0;Ut<5;Ut++)I((Ft,Gt)=>Pt(Ft,(Ut+Gt)/5),18,kt(Qr,.743+Ut*.109));if(I((Ut,Ft)=>Pt(Ut,.822+.146*Ft,.006),18,kt(Yo,1.25)),A("metal","pauldron"+C),I((Ut,Ft)=>Pt(Ut,.09*Ft,.013),18,kt(v,.752)),o||I((Ut,Ft)=>Pt(Ut,.753+.026*Ft,.012),18,kt(qe,.795)),e&&L===1)for(let Ut=0;Ut<3;Ut++){let Ft=.246+.064*Ut,Gt=(ht,_t)=>Pt(Ft+.029*ht,.37+_t*.137,.014);i.tri(Gt(-1,0),Gt(0,1),Gt(0,-1),v),i.tri(Gt(1,0),Gt(0,1),Gt(0,-1),qe)}for(let Ut=0;Ut<3;Ut++)E(Dt((.181+.766*Ut)*L,pt+.109,.011),.028,.031,.026,qe,6,3)}}let St=h?dn:r;A("leather",X);let bt=M([[2.996,.117,.148,.126,Zo,L*1.035],[3.052,.136,.159,.107,yn,L*1.036],[3.191,.156,.163,.089,et,L*1.033,.012,.011],[3.257,.159,.164,.061,yn,L*1.031,.01,-.013],[3.432,.19,.198,.033,et,L*1.012,.006,.023],[3.569,.21,.209,.013,yn,L*.995,.012,.052],[3.662,.209,.213,-.007,dn,L*.992,.003,.041],[3.713,.148,.136,-.01,null,L*.99]],w,5);if(e||u){A("suede",X);let gt=(pt,Tt,It=0)=>bt(pt+L*.56,3.157+.437*Tt+.064*nn(pt),.028+.036*(1-nn(pt))+It);for(let pt=-3;pt<3;pt++)I((Tt,It)=>gt((pt+It)*.269,Tt),5,kt(e?Qr:T,1-.15*nn(pt+.5)));for(let pt of[.051,.873])I((Tt,It)=>gt((Tt-.5)*1.611,pt+.032*It,.019),6,v);for(let pt of[-1,1])i.tri(gt(pt*.376,.463,.019),gt(0,.678,.02),gt(0,.183,.014),pt===1?v:qe);A("leather",X)}for(let gt of[3.098,3.503])k(bt,pt=>gt+.062*pe(pt),.074,g?yn:dn,.023,w);for(let gt=0;gt<3;gt++)E(bt(1.247*L,3.178+gt*.171,.014),.024,.028,.028,qe,6,3);let Rt=h;A(Rt?"leather":"skin",Q),M([[2.704,.071,.127,.16,St,L*1.035],[2.779,.096,.17,.158,St,L*1.055],[2.904,.099,.167,.147,St,L*1.055],[2.999,.1,.133,.13,St,L*1.041],[3.073,.099,.123,.121,null,L*1.035]],e?10:7),e&&E([L*1.138,2.869,.134],.022,.066,.073,qe,8,3),A(!Rt||e?"skin":"leather","fingers"+C);for(let gt=0;gt<4;gt++){let pt=.274-.079*gt,Tt=2.473+.029*nn(gt-1)+.023*(gt===3),It=e?r:Rt?dn:r;M([[Tt,.007,.008,pt+.014,It,L*.928],[Tt+.031,.029,.03,pt+.014,It,L*.946],[Tt+.101,.032,.034,pt+.014,kt(It,.87),L*1.009],[2.717,.04,.04,pt,Rt?dn:It,L*1.048],[2.775,.029,.031,pt-.005,null,L*1.049]],e?7:5)}A(Rt?"leather":"skin",Q),M([[2.636,.01,.012,.309,St,L*.922],[2.729,.045,.043,.322,St,L*.935],[2.824,.057,.051,.302,St,L*.973],[2.936,.051,.065,.231,null,L*1.033]],e?8:6)}}var{sin:Jo,cos:vl,PI:yl,pow:i6,abs:Xa,exp:dd,sqrt:_x,min:s6,max:pd}=Math,Ws=(i,t,e)=>new Et(i).lerp(new Et(t),e);function Mh(i){let{hero:t,female:e,job:n,seed:s,youth:r,elder:a}=i,o=!e&&!r,f=(e?.961:t?1.005:1.003+.014*(s%6))*(r?1.018:1),c=o&&(t||a||n!=="gardener"&&s%4===2),h=!t&&["human","dwarf","giant","broad","slender","reach","stride"].includes(i.kind)&&(n==="trader"&&e||n==="scholar"||i.rugged&&s%2===0),u=t||s%2===1?1:-1,l=e?157:t?155:152+(s%4-2)*3;return{square:o,width:f,beard:c,hood:h,side:u,eye:l}}function r6(i,t){let{skin:e,hair:n,iris:s,female:r,youth:a,elder:o,hero:f,seed:c}=i,{beard:h,hood:u,eye:l}=t,d=document.createElement("canvas"),p=f?768:i.plain?192:448;d.width=p,d.height=p*2;let g=d.getContext("2d"),x=(D,z,V)=>"#"+Ws(D,z,V).getHexString(),m=(D,z)=>"#"+new Et(D).multiplyScalar(z).getHexString(),y=x(e,"#fff0c9",.26),T=x(e,"#ffe8bd",.17),v=x(e,"#a73d31",.54),S=m(x(e,"#662e39",.51),.59),b=x(e,"#b14b3e",.37),w=m(x(S,"#281824",.57),.59),A=x("#190f19",n,.043),M=m(x("#26161a",n,o?.45:.36),.59),E=(D,z,V=1)=>{g.globalAlpha=V,g.fillStyle=D,g.fill(new Path2D(z)),g.globalAlpha=1},I=(D,z,V,N,k,R=1)=>{g.fillStyle=D,g.globalAlpha=R,g.beginPath(),g.ellipse(z,V,N,k,0,0,2*yl),g.fill(),g.globalAlpha=1};function H(D,z,V,N,k,R=1,B=0){g.save(),g.translate(z,V),g.rotate(B),g.scale(N,k);let U=g.createRadialGradient(0,0,0,0,0,1);U.addColorStop(0,D),U.addColorStop(1,D+"00"),g.fillStyle=U,g.globalAlpha=R,g.fillRect(-1,-1,2,2),g.restore()}function _(D,z,...V){let N=g.createLinearGradient(0,D,0,z);return V.forEach((k,R)=>N.addColorStop(R/(V.length-1),k)),N}for(let D of[0,1]){g.setTransform(p/1e3,0,0,p/1e3,p*.5,D*p),g.fillStyle=_(93,995,S,e,e,b,e,m(e,.66)),g.fillRect(-500,0,1e3,1e3),H(T,-10,380,306,218,.61),H(S,0,269,399,138,u?.76:.25);for(let V of[-1,1]){let k=function(){return _(-24,30,x(M,n,.21),M,A)};if(g.save(),g.scale(V,1),E(S,"M249 355 L420 398 L425 900 L266 980 L206 883 L258 808 L226 719 L303 655 L318 567 L261 481Z",.36),E(y,"M57 584 L212 560 L292 559 L307 624 L216 662 L142 677 Z",.18),E(v,"M166 722 L294 630 L335 612 L312 662 L239 707 L215 833 Z",.142),H(v,226,645,163,106,.32,-.28),H(T,242,605,83,49,.461,-.25),H(S,180,521,147,95,.72,-.19),H(w,119,505,91,72,.57,-.37),E(S,"M42 424 L81 457 L283 408 L319 463 L249 515 L150 529 L74 515 L53 598 L21 610 Z",.24),E(T,"M91 412 L257 385 L268 407 L151 437 L73 449Z",.33),E(S,"M48 540 L73 611 L80 688 L49 714 L20 689Z",.24),E(v,"M77 690 Q131 725 157 798 L131 762Z",r?.083:.22),H(w,124,800,16,9,.31),g.save(),g.translate(l,520+(o?7:0)),g.scale(r?1.02:1,a?1.24:r?1.16:o?.81:1),g.rotate(r?-.112:f?-.084:.037*Jo(c*12)),E(w,"M-93 2 Q-100 -34 -76 -43 Q-30 -58 70 -48 L94 -19 Q39 -48 -34 -36 Z",.51),D)E(A,"M-81 6 Q11 23 87 -10 Q36 43 -81 6"),E(x(b,T,.47),"M-66 -18 Q-31 -38 63 -21 Q21 0 -55 0Z",.68);else{let R="M-81 13 Q-63 -28 -1 -29 Q32 -32 79 -12 Q48 32 -3 31 Q-54 27 -81 13Z";g.save(),g.clip(new Path2D(R)),g.fillStyle=_(-33,31,"#694438","#cead91","#fff1d6","#e0b89c"),g.fillRect(-102,-50,204,100),g.translate(-4,f?-2:3),I("#201724",0,0,35,39),I(_(-32,33,"#120f1e","#15121a",s,x(s,"#f2ca78",.56)),0,0,29,33),I("#120e17",0,-2,16,20);for(let B=0;B<8;B++)I("#ffe8ad",21*vl(.5+B*.31),26*Jo(.5+B*.31),1.1,2.1,.31);I("#fff5d7",-11*V,-7,5.7,5.7),I("#ffe8b3",13*V,9,2,2,.73),g.restore(),E(A,r?"M-88 16 Q-50 -55 57 -29 L97 -30 L73 -10 Q25 -30 -24 -22 Q-65 -17 -88 16":"M-85 15 Q-55 -41 14 -34 L95 -20 L67 -5 Q27 -30 -24 -23 Q-57 -20 -85 15"),E(w,"M-78 13 Q-4 53 79 -12 Q61 18 34 27 Q-39 46 -78 13",.83)}E(S,"M-80 23 Q-33 57 40 38 L9 51 Q-47 55 -80 23",.72),E(y,"M-45 36 L15 39 L50 29 Q22 56 -45 36",.49),(o||!r&&c%3===0)&&E(S,"M51 31 L119 5 L85 24 L121 27 L73 32 L103 44Z",.71),g.restore();let N=r?.045:f?-.112:i.job==="gardener"?.076:.052;g.translate(149,f?r?439:453:r?437:438+(V===1?9:-3)),g.rotate(N+(f?.032*V:.073*V)),g.scale(r?.907:.98,r?.64:f?1:.96),E(k(),"M-113 -6 Q-60 -13 16 -26 L78 -26 L137 17 L64 1 L-76 28 L-102 27 L-98 17Z"),E(M,"M-108 2 L-60 13 L64 -18 L115 12 L63 3 L-92 33Z"),g.restore()}H(T,-7,598,29,101,.67),E(b,"M-52 665 L-14 647 L51 653 L80 690 L41 719 L10 732 L-26 722 L-75 696Z",.69),E(S,"M-81 692 L-32 676 L17 684 L63 677 L77 692 L14 719 L-13 719Z",.82),E(w,"M-69 696 Q-55 678 -22 703 L-51 697 Z M23 704 Q58 681 72 696 L55 695Z"),H("#ffe4b1",-15,659,38,12,.67),E(S,"M-24 714 L15 719 L15 742 L-3 754 L-16 741Z",.41),g.save(),g.translate(0,793),g.scale(r?.8:h?1:.92,1),g.rotate(f?-.039:r?-.016:.018);let z=x(v,"#762838",r?.55:.32);if(E(z,"M-139 1 L-55 -19 L-18 -23 L0 -17 L24 -23 L73 -16 L133 -4 L34 11 L-50 9 Z",.84),E(x(z,e,.4),"M-111 6 L-47 9 L33 8 L106 1 L53 33 L-43 34Z"),r||i.job==="gardener"?(E("#4b1e25","M-143 -7 Q-64 4 -10 -3 Q74 1 148 -17 Q122 3 7 10 Q-97 11 -143 -7"),H(w,132,-12,21,9,.37,-.35),H(w,-128,-5,18,9,.37,.62)):E("#4a2021","M-145 -5 L-108 0 L-43 -3 L-3 1 L33 -4 L103 -3 L148 -13 L115 1 L42 8 L-6 13 L-47 7 L-125 8Z"),H("#ffce9e",-8,21,59,7,.59),g.restore(),H(w,0,850,98,21,.57),H(T,-9,908,126,66,.57),h||!r&&!a){E(M,"M-460 493 L-305 577 L-275 690 L-153 789 L-146 850 L-42 879 L-24 853 L18 853 L44 874 L135 851 L165 784 L274 700 L307 593 L426 535 L485 1010 L-464 1010Z",h?.83:f?.23:.097);for(let N=0;N<475;N++){let k=333*Jo(491.14*N),R=696+292*Xa(vl(38.63*N+c));R>878-.42*Xa(k)&&Xa(k)<288&&I(w,k,R,1.2,3.7,.26)}}if(r){for(let V=0;V<19;V++){let N=(141+92*vl(V*114))*(V%2?1:-1),k=638+Jo(V*24.4)*23;I(S,N,k,3.1,2.8,.33)}f&&I(w,-173,730,6.2,6.1,.73)}f&&(E(S,"M-203 367 L-164 486 L-173 487Z",.84),E(T,"M-212 352 L-193 399 L-172 486 L-187 453Z",.74))}let P=new Li(d);return P.colorSpace=In,P.anisotropy=4,P}function md(i,t){let e=Mh(t),{width:n,square:s,eye:r}=e,a=[[0,1,11,-7,0],[26,141,105,-218,0],[109,273,239,-367,0],[218,338,344,-448,0],[303,364,388,-462,0],[379,362,393,-465,0],[421,366,397,-462,0],[453,364,409,-456,0],[481,362,395,-449,11],[503,356,382,-433,18],[523,354,378,-417,29],[546,353,381,-405,43],[571,357,390,-397,52],[607,362,397,-378,76],[633,359,397,-357,94],[655,354,392,-338,109],[673,349,388,-314,111],[689,348,382,-299,89],[708,345,379,-283,44],[723,339,381,-265,19],[744,333,389,-235,6],[774,325,392,-203,0],[789,322,396,-191,0],[799,320,390,-181,0],[817,317,394,-159,0],[845,304,375,-124,0],[875,288,379,-76,0],[918,242,389,-7,0],[966,168,373,108,0],[990,107,346,182,0],[1e3,1,264,257,0]],o={571:[357,388,-397],607:[361,391,-378],633:[360,390,-357],655:[356,388,-336],673:[352,386,-318],689:[348,384,-301],708:[343,382,-281],723:[339,381,-265],744:[333,380,-241],774:[323,379,-206],789:[317,378,-187],799:[312,377,-174],817:[302,375,-149],845:[281,372,-106],875:[252,369,-54],918:[197,362,23],966:[131,344,116],990:[81,316,193]},f=([u,l,d,p,g],x)=>{let m=yl*(2*x-1),y=Math.sign(m)*yl*i6(Xa(m)/yl,1.38),T=s6(1,pd(0,(u-620)/350));!e.beard&&u>570&&u<1e3&&o[u]&&([l,d,p]=o[u]);let v=l*(1+T*(s?e.beard?.021:.029:t.hero?-.222:-.265))*Jo(y)*n,S=Xa(v),b=6.225-915e-6*u+(s?0:.062*T**1.19),w=vl(y),M=(d+p)*.5+(d-p)*w*.5;if(w>0){let E=(H,_,P,D)=>dd(-(((S-H)/P)**2+((u-_)/D)**2)),I=1-dd(-((w/.47)**2));M+=I*(s?42:26)*Jo(y)**2,M+=g*(s?t.job==="gardener"?.76:1:.684)*pd(0,1-(S/(u<648?58:t.job==="gardener"?91:72))**1.42),M+=(s?34:23)*E(61,685,20,24)-14*E(45,697,16,10),M+=(s?23:11)*E(r,450,104,34)-29*E(r,515,101,53),M+=19*E(r,522,69,26)+14*E(226,586,112,81)-8*E(219,733,69,130),M+=(s?13:9)*E(26,771,92,37)+11*E(28,811,86,18),M-=6*E(36,795,93,9),M+=12*E(0,914,101,53)-8*E(0,851,81,24)}return[v*915e-6,b,M*915e-6,.5+(w>0?v:v<0?-449:449)*.001,1-u*.001]},c=t.hero?80:t.plain?28:52;i.part("face","head");let h;for(let u of a){let l=Array.from({length:c+1},(d,p)=>f(u,p/c));if(h)for(let d=0;d<c;d++)i.quad(h[d],l[d],l[d+1],h[d+1],"#ffffff");h=l}return r6(t,e)}var{PI:kn,sin:Qt,cos:Re,abs:os,sqrt:o6,max:Xs,min:wh}=Math,je=2*kn,$o="#c08a4a",gd="#f3d594";function vi(i,t){return new Et(i).multiplyScalar(t)}function Sh(i,t,e,n,s){let r=1-s;return i.map((a,o)=>r**3*a+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function xd(i,t){let{hero:e,skin:n,hair:s,female:r,elder:a,seed:o,job:f,east:c}=t,{width:h,side:u,beard:l,hood:d}=Mh(t),p=d&&r,g=p?"#c3b7a7":a?"#958c83":e?r?"#54242c":"#753824":Ws(s,"#46201b",.26),x=Ws(g,"#140f1c",p?.34:.45),m=Ws(g,p?"#fff5ea":e?r?"#b36140":"#e89250":"#bb794f",p?.82:e?.389:.224),y=H=>i.part(H,"head");function T(H,_,P,D){let z;for(let V=0;V<=_;V++){let N=V/_,k=[];for(let R=0;R<=H;R++){let B=R/H;if(k.push([P(B,N),D(B,N)]),z&&R){let U=[z[R-1],z[R],k[R],k[R-1]];i.quad(...U.map(L=>L[0]),U.map(L=>L[1]))}}z=k}}let v=(H,_,P,D,z,V,N,k=12,R=7)=>T(k,R,(B,U)=>[H+D*Qt(kn*U)*Qt(je*B),_-z*Re(kn*U),P+V*Qt(kn*U)*Re(je*B)],(B,U)=>vi(N,.55+.65*U));function S(H,_,P,D=10,z=5){let V,N;for(let k=0;k<=D;k++){let R=k/D,B=new at(...H(R)),U=typeof _=="function"?_(R):_,L=new at(...H(R+1e-4)).sub(new at(...H(R-1e-4))).normalize();N||(N=os(L.y)<.93?new at(0,1,0):new at(1,0,0));let C=L.clone().cross(N).normalize();N=C.clone().cross(L).normalize();let O=Array.from({length:z},(X,Q)=>B.clone().addScaledVector(C,U*Re(Q*je/z)).addScaledVector(N,U*Qt(Q*je/z)).toArray());if(V)for(let X=0;X<z;X++){let Q=(X+1)%z;i.quad(V[X],O[X],O[Q],V[Q],P)}V=O}}let b=[[-1,-.06,.48],[-.76,.47,.66],[-.46,.76,.96],[-.35,.83,.82],[-.17,.914,1],[.04,1.02,1.04],[.38,.688,.81],[.84,.27,.61],[1,-.12,.52],[.16,-.73,.37]],w=[[-1,-.06,.53],[-.67,.62,.78],[-.28,.91,1.03],[.038,1,.89],[.52,.6,.7],[1,-.13,.54],[.05,-.77,.41]],A=[[-1,-.05,.55],[-.23,.97,1.02],[.59,.51,.78],[1,-.08,.53],[0,-.75,.44]];function M(H,_,P,D,z,V,N=x,k=.54,R=0,B=0){let U=J=>Sh(H,_,P,D,J),L=t.plain||z<.036?A:B&&e?b:w,C=L.length,O=t.plain?4:B?e?11:8:z<.04?5:e?8:6,X=[],Q=new at(...V).normalize(),Z=null;for(let J=0;J<=O;J++){let F=J/O,$=new at(...U(F+1e-4)).sub(new at(...U(F-1e-4))).normalize(),j=Q.clone().cross($).normalize();Z&&(Z.dot(j)<0&&j.negate(),j.lerp(Z,.58).addScaledVector($,-.58*Z.dot($)).normalize()),Z=j;let q=j.clone().applyAxisAngle($,R*(F-.31)),W=$.clone().cross(q).normalize(),ot=z*(.36+.867*Qt(kn*(.174+.826*F)))*(1-F**2.04)*wh(1,.17+5*F);X.push([new at(...U(F)),q,W,ot])}T(C,O,(J,F)=>{let[$,j,q,W]=X[Math.round(F*O)],[ot,ft]=L[Math.round(J*C)%C];return $.clone().addScaledVector(j,W*ot).addScaledVector(q,W*k*ft).toArray()},(J,F)=>{let[$,j,q]=L[Math.round(J*C)%C],W=Xs(0,j),ot=Xs(0,1-os((F-.36-.12*$+.046*Qt(H[1]*57))*4.1)),ft=os($+.28)<.2?.21:.035,nt=W*(ft+ot*ot*.28)*(B?1:.49);return vi(Ws(N,m,nt),q*(.58+.644*Qt(kn*(.086+.91*F))))})}for(let H of[-1,1]){y("skin");let _=H*.327*h;if(v(_,5.697,-.012,.062,.114,.068,Ws(n,"#993d2c",.19),9,5),v(_+H*.023,5.708,.03,.032,.071,.025,Ws(n,"#6f2827",.53),7,5),S(P=>[_+H*(.015+.026*Qt(P*kn)),5.782-.117*P,.042+.013*Re(P*kn)],P=>.015*(1-.6*P),n,6,4),e&&H===-1||r&&!d||f==="sailor"){y("metal");let P=_+H*.017;v(P,5.613,.028,.02,.021,.026,gd,7,4),S(D=>[P+.033*Re(D*je),5.565+.052*Qt(D*je),.028+.023*Re(D*je)],.008,$o,12,4),e&&v(P,5.478,.028,.021,.048,.019,"#4dc3b5",7,4)}}y("hair");let E=(H,_)=>{let P=H*je,D=Re(P),z=1.671-.71*D+.103*Xs(0,1-os(D)*2)+.031*Qt(5*P),V=_*z,N=.48+.55*Xs(0,-D),k=.5+.5*Re(P*17+2.3*_+Qt(7*P+_*5)),R=.5+.5*Qt(kn*wh(1,_*1.32)),B=d?0:(.031*k+.022)*R*N*Xs(0,1-os(_-.54)*3.12);return[(.364*h+B)*Qt(P)*Qt(V),5.771+(.517+B)*Re(V),-.037+(.471+B)*Re(P)*Qt(V)]};T(e?48:t.plain||d?22:36,10,E,(H,_)=>vi(x,(1.31-.41*_+.143*Qt(je*17*H+_*3.1))*(.95+.19*Re(je*H))));let I=f==="gardener"||!e&&(c||o%5===0);if(!d&&!(e&&r)){for(let _ of[-1,1]){M([_*.265,6.039,.198],[_*.353,5.957,.146],[_*.347,5.765,.148],[_*.289,5.664,.178],.078,[_,0,.47],x,.45,-_*.49),M([_*.257,5.982,.211],[_*.346,5.892,.203],[_*.316,5.831,.178],[_*.303,5.732,.217],.036,[_,0,.47],g,.58,-_*.38);for(let P=0;P<3;P++){let D=5.94+P*.077;M([_*(.267-P*.038),D+.01,.212],[_*.458,D+.079,.047],[_*.399,D+.021,-.218],[_*(.215-P*.065),D-.182,-.379],.088,[_,.23,0],P===2?g:x,.49,.39*_,P===2)}for(let P=0;P<4;P++){let D=.134+P*.286,z=Qt(D),V=Re(D),N=_*z,k=.037*Qt(13*D+_),R=.043*Re(17*D-_);e?(M([N*.327,5.757,-.396*V],[N*.434,5.604,-.519*V],[N*.264+R,5.481,-.376*V],[N*.266-.039,5.366+.035*P+k,-.286*V],.083,[N,0,-V],x,.328,.525*_),M([N*.244,6.172,-.231*V],[N*.457+R,6.015,-.548*V],[N*.446,5.793+k,-.578*V],[N*.291+.067,5.654+.025*P+k,-.41*V],.117,[N,.248,-V],x,.52,.671*_)):M([N*.259,6.093,-.228*V],[N*.478+R,5.918,-.638*V],[N*.406,5.606,-.518*V],[N*.261+.054,5.391+.039*P+k,-.313*V],.119,[N,.113,-V],x,.478,.596*_,P%2===1)}M([_*.237,6.017,.233],[_*.323,6.027,.251],[_*.406,5.873,.111],[_*.37,5.864,-.12],.069,[_,.153,.619],x,.539,_*.634),e&&M([_*.176,6.067,.216],[_*.221,6.129,.374],[_*.336,5.962,.168],[_*.393,5.936,.05],.089,[_,.153,.613],x,.524,_*.646)}let H=(_,P,D,z,V,N=.55,k=g,R=.21,B=[0,.65,1])=>M(...[_,P,D,z].map(([U,L,C])=>[u*U,L,C]),V,[u*B[0],B[1],B[2]],k,N,u*R,1);if(I){for(let _=-2;_<=2;_++){let P=_*.124,D=.04*_*_-.022*_;M([P,6.018-D*.32,.219-.027*_*_],[P*1.081-.084,6.395-D,.256],[P+.062,6.346-D*.74,-.322],[P*.22,6.072,-.458],.124,[P,1,.16],_===1?x:g,.62,-P*.76,1)}H([-.268,5.896,.147],[-.303,6.162,.329],[-.084,6.144,.415],[.071,6.195,.224],.119,.697,x,-.38),H([-.124,5.987,.279],[-.049,6.206,.356],[.223,6.104,.387],[.357,5.97,.077],.115,.637,g,-.36),H([-.267,5.965,.09],[-.334,6.228,.241],[-.031,6.132,.443],[.183,6.171,.176],.101,.677,g,-.42),H([-.277,5.897,.186],[-.223,6.165,.379],[.013,5.992,.424],[.115,6.025,.335],.079,.581,x,-.57),H([-.162,5.977,.224],[-.153,6.049,.451],[.113,5.977,.394],[.079,5.844,.39],.039,.55,g,.32),t.plain||H([-.183,5.981,.23],[-.045,6.092,.447],[.082,6.053,.399],[.143,6.019,.352],.027,.68,g,-.45)}else{v(0,6.099,-.026,.359,.219,.377,x,14,7);for(let _ of[-1,1]){let P=_*u;for(let D=0;D<3;D++){let z=D/2;M([P*(.288-.156*z),5.983+.143*z,.141],[P*(.437-.172*z),6.175+.153*z,-.039],[P*(.363-.14*z),6.012+.23*z,-.359],[P*(.167-.163*z),5.817+.092*z,-.491],.131,[P*(1-z),.41+z,-.48],D===1?g:x,.619,-P*.55,D===1)}M([P*.253,6.125,-.194],[P*.201,6.082,-.482],[P*.006,5.912,-.549],[-P*.149,5.738,-.492],.126,[P*.59,.21,-1],x,.49,-P*.55,1)}H([.104,6.175,.114],[.078,6.397,.127],[-.206,6.316,-.051],[-.245,6.101,-.377],.142,.65,g,.79,[0,1,-.16]),H([-.164,6.116,.246],[-.395,6.23,.247],[-.367,6.128,-.054],[-.411,6.168,-.221],.099,.53,x,.56,[-1,.682,.216]),H([.2,6.019,.186],[.312,6.358,-.015],[-.084,6.358,-.247],[-.317,6.163,-.33],.167,.59,x,.68,[0,1,.2]),H([.213,6.027,.172],[.21,6.415,.13],[-.177,6.329,-.034],[-.349,6.29,-.067],.144,.688,g,-.32,[0,1,.39]),H([.205,6.049,.221],[.072,6.443,.245],[-.27,6.18,.319],[-.458,6.258,.088],.156,.73,g,-.31),H([.167,6.053,.281],[.019,6.301,.372],[-.311,6.126,.302],[-.432,6.176,.168],.097,.63,x,-.24),H([.19,6.078,.281],[.098,6.236,.462],[-.214,6.012,.43],[-.414,6.116,.191],.099,.656,g,-.37),H([.208,6.064,.286],[.111,6.144,.46],[-.157,5.982,.466],[-.312,6.024,.361],.053,.636,x,-.37),H([.149,6.13,.249],[.195,6.007,.448],[-.079,6.066,.493],[-.123,5.926,.427],.046,.6,g,-.51),H([.171,6.081,.232],[.325,6.256,.272],[.359,6.062,.047],[.372,6.035,-.187],.138,.66,x,-.25,[.823,.84,.44]),H([.189,6.038,.198],[.268,6.15,.359],[.399,5.956,.135],[.374,5.941,-.133],.109,.67,g,-.25,[.54,.421,1]),H([.2,6.014,.237],[.264,6.031,.326],[.333,5.908,.166],[.382,5.919,.114],.057,.68,x,.5),t.plain||(H([.056,6.182,.269],[-.171,6.365,.256],[-.377,6.172,.078],[-.412,6.293,-.081],.039,.51,g,.31),H([-.166,6.073,.291],[-.357,6.202,.203],[-.408,6.071,.031],[-.431,6.135,-.138],.06,.53,g,-.42,[-1,.7,.4]),H([.14,6.128,.311],[.003,6.304,.464],[-.117,6.065,.462],[-.33,6.125,.323],.028,.56,g,.12),H([.239,6.11,.186],[.361,6.109,.125],[.386,5.912,-.079],[.332,5.911,-.31],.044,.54,g,-.23,[1,.52,.4]))}if(I||r){v(0,6.056,-.469,.166,.173,.148,x);for(let _=0;_<4;_++){let P=_*kn*.5+.219,D=(z,V,N)=>[z*Re(P)-V*Qt(P),6.049+z*Qt(P)+V*Re(P),-.46+N];M(D(-.131,-.086,.073),D(-.22,.196,.024),D(.108,.239,-.186),D(.135,-.065,-.097),.11,[-Qt(P),Re(P),-1],g,.66,.424,1)}y("metal"),S(_=>[.177*Re(_*je),6.029+.149*Qt(_*je),-.389+.063*Qt(_*je)],.021,$o,16,5),y("hair")}}if(e&&!r){y("silk");let H=(_,P)=>{let D=je*_,z=Re(D),V=Qt(D),N=.382+.015*Qt(kn*P)+.005*Qt(2*je*P+.9*V);return[N*V,5.796+.134*z+.093*P+.036*V-.018*Qt(P*kn+D*2),-.045+(N+.088)*z]};T(50,7,H,(_,P)=>vi("#992834",.73+.29*Qt(P*je*1.8+3*Qt(8*_))+.19*P)),S(_=>H(_,.13),.004,"#c46d48",56,4),v(.232,5.734,-.426,.11,.081,.068,"#a02934",10,6);for(let _=0;_<2;_++){let P=D=>Sh([.216,5.732,-.425],[.38,5.657,-.474],[.328+.301*_,5.41+.416*_,-.61],[.468+.18*_,5.212+.309*_,-.48-.19*_],D);T(5,10,(D,z)=>{let[V,N,k]=P(z),R=D-.5;return[V+.105*R,N+R*.123*(_?-1:.33)+.086*R*R*z,k+R*.096+.019*Qt(je*D+z)]},(D,z)=>vi(_?"#862331":"#a62b32",.81+.29*Re(D*je+z*5)))}y("metal"),S(_=>[.268+.059*Qt(_*je),5.692+.047*Re(_*je),-.466+.036*Qt(_*je)],.013,$o,17,5),y("hair")}if(e&&r){let H="#222435",_="#4b3025",P="#802336";for(let B of[-1,1])M([.197*B,5.978,.226],[.359*B,5.819,.221],[B*.222,5.639,.254],[B*.331,5.367,.319],.07,[B,.21,.65],g,.621,.588*B,1),M([.231*B,5.951,.224],[.37*B,5.819,.196],[B*.251,5.558,.234],[B*.222,5.484,.352],.03,[B,.21,.65],x,.539,.318*B),M([.259*B,5.972,-.117],[.416*B,5.745,-.219],[.304*B,5.446,-.107],[.407*B,5.196,-.201],.141,[B,0,0],g,.55,.73*B,1),M([.221*B,5.95,-.184],[.482*B,5.688,-.312],[.29*B,5.388,-.361],[.474*B,5.256,-.408],.135,[B,0,-.6],x,.54,.554*B,1),M([.243*B,5.928,-.125],[.433*B,5.692,-.124],[.289*B,5.442,-.01],[.366*B,5.241,-.098],.078,[B,.093,.368],g,.58,.627*B,1),M([.294*B,5.815,-.134],[.439*B,5.652,-.241],[.359*B,5.376,-.129],[.471*B,5.277,-.207],.069,[B,0,.077],g,.54,.679*B,1);for(let B=-3;B<=3;B++){let U=.356*B,L=Qt(U),C=Re(U),O=.12*Qt(17*U);M([.337*L,5.993,-.351*C],[.389*L+O,5.73,-.617*C],[.419*L+.12-O,5.448,-.536*C],[.356*L+.084-O,5.204+.068*Qt(19*U),-.381*C],.131,[L,0,-C],B%2?x:g,.571,.593,1),B%2&&M([L*.325,5.761,-.297*C],[L*.445+.13,5.628,-.627*C],[L*.462+.103,5.431,-.533*C],[L*.412-.065,5.247,-.53*C],.058,[L,0,-C],g,.607,.8,1)}M([-.191,5.997,.236],[-.169,5.872,.461],[.102,6.024,.432],[.183,5.819,.312],.059,[0,0,1],g,.53,-.47,1),M([-.182,5.972,.261],[-.097,5.846,.442],[.073,5.95,.373],[.114,5.818,.379],.024,[0,0,1],x,.66,-.27),y("silk");let D=(B,U,L)=>{let C=je*B,O=Qt(C),X=Re(C);return[O*U,5.965+.052*O+.025*X+L,-.044+X*(U+.061)]};T(48,7,(B,U)=>D(B,.371+.018*Qt(kn*U),-.049+.19*U+.014*Qt(U*kn+je*B)),(B,U)=>vi(P,.98+.26*Qt(B*9.4+U*12))),T(48,10,(B,U)=>{let L=o6(1-U*U),C=B*je;return[.393*L*Qt(C),6.017+.369*U+L*(.052*Qt(C)+.025*Re(C)),-.044+.454*L*Re(C)]},(B,U)=>vi(H,.61+.77*U));let z=(B,U)=>{let L=B*je,C=.5+.5*Re(L*3-.19),O=.354+.355*U+.112*U*(1-C)-.23*U*U*C;return D(B,O,.072-.181*U+.151*U*U+.343*U**2.54*C)};y("leather"),T(72,12,z,(B,U)=>vi(H,.64+.52*U+.22*Re(B*19))),S(B=>z(B,1),.025,_,84,7),y("silk"),S(B=>z(B,.998),.019,"#b98652",84,6),S(B=>z(B,.91),.006,$o,84,5),y("metal");let[V,N,k]=z(.012,.814);v(V,N,k+.012,.089,.098,.026,$o,10,5),v(V,N,k+.035,.067,.071,.018,"#163b48",10,5);for(let B=0;B<8;B++){let U=(C,O,X)=>[V+O*Qt(C),N+O*Re(C),k+X],L=B*kn/4;i.tri(U(L-.74,.021,.058),U(L+.74,.021,.058),U(L,B%2?.049:.09,.062),B%2?$o:gd)}v(V,N,k+.063,.02,.021,.017,"#34bcba",8,4),y("silk");let R=B=>Sh([-.478,6.02,.047],[-.642,6.57,.09],[-.38,6.607,-.327],[-.612,6.651,-.46],B);T(8,23,(B,U)=>{let[L,C,O]=R(U),X=2*B-1,Q=X*.117*(1-.17*Re(53*U))*Qt(kn*U)**.76;return[L+Q,C-.085*os(Q)*4+.039*Qt(23*U)*Q,O+.62*Q]},(B,U)=>vi(Ws("#137e84","#7fc6b1",U*U),B<.5?.62:1.03)),S(R,B=>.01*(1-.92*B),"#deba73",21,5)}if(l){let H=(_,P)=>{let D=os(_),z=1-P,V=(.335*z+.216*P+.028*Qt(kn*P))*Qt(_*1.54),k=(5.424+.317*D**1.418+.025*Xs(0,1-os(_)*13))*z+(5.221+.218*D**2)*P,R=.036+.326*Re(1.515*_)+.042*Qt(P*kn)-.054*P**3-.087*D*P;return[h*V,k,R]};T(e?36:20,7,(_,P)=>H(2*_-1,P),(_,P)=>vi(x,.79-.39*P+.1*Qt(68*_))),v(0,5.371,.212,.22,.135,.136,x,14,6);for(let _=-4;_<=4;_++){let P=_*.215,D=H(P,0),z=H(P,.37),V=H(P*.948,.767),N=H(P*.812,1);N[1]+=.017*Qt(_*7)+.025*os(P)-.009,V[0]+=.021*Qt(_*7),N[0]*=.743,N[2]-=.017,D[2]-=.021,D[1]+=.008,z[2]+=.013*Qt(_*3.23),M(D,z,V,N,.064+.014*(1-os(P)),[P*1.45,-.1,1-os(P)],x,.487,.31,_%2===0&&e)}for(let _ of[-1,1])M([.257*_,5.673,.005],[.341*_,5.548,-.064],[.278*_,5.422,.017],[_*.123,5.301,.223],.122,[_,-.436,0],x,.497,.23),M([.326*_,5.749,.106],[.354*_,5.589,.077],[.313*_,5.441,.209],[_*.112,5.321,.298],.077,[_,0,.431],x,.53,.49*_,1),M([.244*_,5.598,.153],[.312*_,5.535,.244],[.228*_,5.407,.329],[.071*_,5.282,.362],.071,[_,0,.58],x,.473,.453*_),M([.276*_,5.666,.125],[.376*_,5.578,.109],[.311*_,5.418,.256],[_*.134,5.274,.339],.073,[_,0,.433],x,.484,.69*_),M([.299*_,5.61,.186],[.291*_,5.53,.219],[.263*_,5.405,.34],[_*.107,5.286,.352],.059,[_,0,.717],x,.56,.63*_,1),M([.298*_,5.619,.155],[.299*_,5.568,.21],[.267*_,5.456,.292],[_*.231,5.439,.333],.041,[_,0,.7],x,.42,.221*_),M([.001*_,5.555,.355],[.053*_,5.558,.422],[.12*_,5.511,.388],[.204*_,5.474,.316],.047,[0,0,1],x,.661,.39*_,1),M([.009*_,5.548,.353],[.036*_,5.553,.407],[.125*_,5.507,.411],[.172*_,5.452,.329],.023,[0,0,1],x,.533,.56*_)}if(d){for(let D of[-1,1])M([D*.008,6.222,.14],[D*.091,6.045,.434],[D*.265,5.964,.34],[D*.275,5.672,.225],.093,[D*.41,.224,1],g,.607,.29*D,1),M([D*.048,6.154,.115],[D*.047,6.023,.432],[D*.236,5.928,.398],[D*.259,5.729,.259],.064,[D*.31,.29,1],x,.55,.59*D,1),M([D*.216,5.988,.196],[D*.299,5.757,.241],[D*.243,5.448,.271],[D*.346,5.214,.358],.088,[.47*D,0,1],x,.61,-.48*D,1),M([D*.251,5.946,.154],[D*.317,5.632,.297],[D*.236,5.451,.296],[D*.274,5.131+.066*D,.359],.062,[.41*D,0,1],g,.654,.48*D,1),M([D*.172,6.021,.178],[D*.264,5.848,.342],[D*.317,5.718,.345],[D*.234,5.443,.32],.038,[D*.327,0,1],g,.611,.481*D,1),M([D*.038,6.119,.21],[D*.079,6.049,.44],[D*.256,5.909,.397],[D*.247,5.823,.326],.024,[D*.4,.23,1],g,.646,.135);i.part("cloth","neck");let H=t.b?.culture==="roma"?"#412735":"#523650",_=[[4.934,.593,.495,.944],[5.118,.55,.495,1.02],[5.28,.545,.506,1.1],[5.37,.528,.567,1.081],[5.581,.474,.53,.986],[5.818,.457,.547,.923],[5.973,.428,.568,.777],[6.112,.388,.531,.58],[6.212,.33,.449,.353],[6.267,.268,.391,.12],[6.29,.226,.335,0],[6.343,.146,.196,0],[6.371,0,0,0]],P=(D,z,V=0)=>{let N=z*(_.length-1),k=Xs(0,wh(_.length-2,Math.floor(N))),R=N-k,[B,U,L,C]=_[k].map((Z,J)=>Z*(1-R)+_[k+1][J]*R),O=C+(je-2*C)*D,X=Re(O),Q=(.038*Re(O*7+z*4)+.021*Qt(O*4-z*5))*(1-z);return z>.9999?[0,6.371+V,-.07]:[(U+Q+V)*Qt(O),B+.024*X-.054*Xs(0,(z-.707)*3.4)*X,-.07+(L+Q+V)*X+.121*Xs(0,X)**3]};T(34,12,P,(D,z)=>vi(H,.58+.51*z+.129*Qt(D*41+4*z)+.09*Re(D*17-z*6))),T(34,12,(D,z)=>P(D,z,-.039),()=>vi(H,.245));for(let D of[0,1]){let z=(V,N)=>P(D,V*.83333333,N);T(3,18,(V,N)=>z(N,-.04+.041*V),(V,N)=>vi(H,.22+.42*V)),S(V=>z(V,-.013),.027,vi(H,1.41),20,6),i.part("silk","neck"),S(V=>z(V,.022),.008,"#bb8856",20,4),i.part("cloth","neck")}}}var{PI:Ml,sin:Pe,cos:Di,abs:Qo,max:Ah,min:Ch,acos:vd,atan2:ja,hypot:wl,floor:a6}=Math,c6=Ml*2,qs=i=>Ah(0,Ch(1,i));function Ye(i,t,e){let n=qs((e-i)/(t-i));return n*n*(3-2*n)}function l6({hero:i,female:t,job:e,kind:n,youth:s,elder:r}){return n==="stride"?{rise:.754*2.784,reach:0}:n==="reach"?{rise:0,reach:1.341}:n!=="human"||s||r?{rise:0,reach:0}:{rise:i?t?.238:.21:t?.185:e==="gardener"?.144:.177,reach:i?.102:t?.071:.095}}function yd(i,t,e,n){let{rise:s,reach:r}=t,a=n?s*qs((i-.296)/2.784):s;return i+a-(e?r*qs((4.52-i)/1.47):0)}function f6(i,t){if(!t.rise&&!t.reach)return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let a=e.getY(r),o=s[r],f=o.startsWith("arm")||o.startsWith("hand")||o.startsWith("fingers"),c=o.startsWith("leg");e.setY(r,yd(a,t,f,c));let h=c&&a>.296&&a<3.08?1+t.rise/2.784:f&&a>3.05&&a<4.52?1+t.reach/1.47:1;if(h!==1){let u=n.getX(r),l=n.getY(r)/h,d=n.getZ(r),p=1/(wl(u,l,d)||1);n.setXYZ(r,u*p,l*p,d*p)}}}function h6(i,t){let e={},n=[];function s(u,l,d,p,g){let x=e[u]=new Gr;x.name=u;let m=u.startsWith("forearm")||u.startsWith("hand")||u.startsWith("fingers"),y=u.startsWith("shin")||u.startsWith("foot");return x.userData.anchor=new at(d,yd(p,t,m,y),g),x.position.copy(x.userData.anchor),l&&x.position.sub(l.userData.anchor),(l||i).add(x),x.userData.index=n.length,n.push(x),x}let r=s("hips",null,0,3.08,0),a=s("chest",r,0,3.48,0);s("head",a,0,5.21,0);let o=s("cape",a,0,4.87,-.325),f=s("hem",o,0,4.06,-.68);s("cape-",f,-.323,3.74,-.71),s("cape+",f,.323,3.74,-.71);let c=s("scarf",a,-.36,4.99,-.28);s("tip",c,-.95,4.62,-1.27);for(let u of[-1,1]){let l=u<0?"-":"+",d=s("thigh"+l,r,u*.335,3.08,0),p=s("shin"+l,d,u*.35,1.668,.07);s("foot"+l,p,u*.36,.296,0);let g=s("upper"+l,a,u*.755,4.765,0);s("plate"+l,a,u*.66,4.785,-.014);let x=s("forearm"+l,g,u*.951,3.853,-.06),m=s("hand"+l,x,u*1.035,3.05,.122);s("fingers"+l,m,u*1.048,2.717,.154)}i.updateMatrixWorld(!0);let h=new Oo(n);return i.bind(h),i.geometry.addEventListener("dispose",()=>h.dispose()),e}function u6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,a=new Uint16Array(4*r),o=new Float32Array(4*r),f=0;function c(h,u,l){a[f]=t[h].userData.index,o[f++]=1-l,l>0&&(a[f]=t[u].userData.index,o[f++]=l)}for(let h=0;h<r;h++){f=h*4;let u=s.getX(h),l=s.getY(h),d=s.getZ(h),p=u<0?"-":"+",g=n[h]||(l>5.19?"head":Qo(u)>.761&&l>2.43?"arm"+p:l<2.96?"leg"+p:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",Ye(4.96,5.39,l));break;case"torso":c("hips","chest",Ye(3.19,4.01,l));break;case"pauldron-":case"pauldron+":c("plate"+g.slice(-1),null,0);break;case"fingers-":case"fingers+":c("hand"+g.slice(-1),g,Ye(2.798,2.705,l));break;case"cape":l>4.56?c("chest","cape",Ye(4.88,4.56,l)):l>3.88?c("cape","hem",Ye(4.38,3.88,l)):c("hem","cape"+p,Ye(3.88,3.09,l)*Ye(.04,.53,Qo(u)));break;case"scarf":d>-.93?c("chest","scarf",Ye(-.29,-.93,d)):c("scarf","tip",Ye(-.95,-1.97,d));break;case"arm-":case"arm+":{let x=g[3];if(l>4.35){let m=Ye(.492,.81,Qo(u))*Ye(5.1,4.58,l);c("chest","upper"+x,Ah(m,Ye(4.78,4.4,l)))}else l>3.45?c("upper"+x,"forearm"+x,Ye(4.12,3.59,l)):c("forearm"+x,"hand"+x,Ye(3.19,2.945,l));break}case"leg-":case"leg+":{let x=g[3];l>2.19?c("hips","thigh"+x,Ye(3.154,2.72,l)):l>.82?c("thigh"+x,"shin"+x,Ye(1.95,1.386,l)):c("shin"+x,"foot"+x,Ye(.52,.214,l));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||p),Ye(3.17,2.55,l));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new hr(a,4)),i.setAttribute("skinWeight",new $t(o,4)),f6(i,e),delete i.userData.bones}var d6=[[0,1.268,0,-.259,-4.96],[.102,.762,0,-.018,-4.96],[.143,.559,0,0,-4.96],[.404,-.736,0,0,-4.96],[.483,-1.128,0,.246,-4.96],[.555,-1.485,0,.655,-4.96],[.618,-1.638,.131,.827,.14],[.729,-.943,.257,.639,12.51],[.855,.53,.17,.014,9.65],[.944,1.265,.102,-.266,3.62],[.977,1.337,.044,-.286,-.56],[1,1.268,0,-.259,-4.96]],p6=[[0,1.209,0,-.116,-19.3],[.048,.282,0,0,-19.3],[.104,-.798,0,.128,-19.3],[.157,-1.821,0,.823,-19.3],[.211,-2.418,.602,1.05,-.96],[.291,-2.309,1.118,1.343,4.15],[.397,-1.655,1.266,1.418,8.32],[.512,-.478,1.124,1.042,10.13],[.63,.514,.897,.461,6.44],[.747,1.339,.681,-.048,5.49],[.852,1.75,.369,-.251,.73],[.919,1.77,.237,-.29,-.57],[.968,1.634,.127,-.195,-7.34],[1,1.209,0,-.116,-19.3]];function m6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],a=r[0]-s[0],o=(i-s[0])/a,f=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*f+o*(1-o)*a*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*f,e.pitch=s[3]+(r[3]-s[3])*f}var Th=new at(1,0,0),Eh=new at(0,0,1),bl=new at,qa=new ye,_l=new ye;function g6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:wl(t.y,t.z),lowLen:wl(e.y,e.z),highAngle:ja(t.z,-t.y),lowAngle:ja(-e.z,-e.y)}}function x6(i,t,e,n,s,r){let{upLen:a,lowLen:o,highAngle:f,lowAngle:c}=r,h=i["thigh"+t],u=i["shin"+t],l=i["foot"+t],d=n.pitch*s,p=.291*Di(d)+(d>0?.452:-.184)*Pe(d)+n.lift*s;bl.copy(h.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let g=e*n.lane-bl.x,x=d>0?.452:-.184,m=bl.y-p,y=n.z-bl.z+.291*Pe(d)+x*(1-Di(d)),T=Math.sqrt(g*g+m*m-.025*.025),v=Ch(a+o-2e-4,wl(T,y)),S=ja(g,m)-ja(e*.025,T),b=ja(-y,T),w=b-vd((a*a+v*v-o*o)/(2*a*v))+f,A=b+vd((o*o+v*v-a*a)/(2*o*v))-c;_l.setFromAxisAngle(Eh,S).multiply(qa.setFromAxisAngle(Th,w)),h.quaternion.copy(i.hips.quaternion).invert().multiply(_l),u.rotation.x=A-w,_l.multiply(u.quaternion),l.rotation.set(d,e*n.yaw,0,"YXZ"),l.quaternion.premultiply(_l.invert())}function v6(i,t,e){let n=new ye,s=new ye,r=new ye,a=new at,o=new at,f=new at(0,1,0);return t?(a.set(-.29,-.701,.586),s.setFromAxisAngle(Th,-Ml/2).multiply(qa.setFromAxisAngle(Eh,Ml/2))):(e?a.set(-.401,-.804,.314):a.set(-.776,-.271,.479),s.setFromAxisAngle(Th,e?-1.583:-2.684).multiply(qa.setFromAxisAngle(f,e?-1.46:1.27))),n.setFromUnitVectors(o.copy(i["forearm-"].position).normalize(),a.normalize()),t?a.set(.699,.381,.367):e?a.set(.079,.061,.86):a.set(-.041,.824,.184),o.copy(i["hand-"].position).applyQuaternion(s).normalize(),s.premultiply(qa.setFromUnitVectors(o,a.normalize())),s.premultiply(qa.copy(n).invert()),r.setFromAxisAngle(Eh,t?.206:e?-.105:.087),{upper:n,elbow:s,palm:r}}function bd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,a=e.job==="trader",o=e.job==="gardener",f=n?.531:o?.448:a?.332:e.job==="neighbor"?.482:.402,c=n?.343:o?.348:a?.355:.394,h=new qt,u=new Fo(i,t);h.add(u);let l=l6(e),d=h6(u,l),p=g6(d),g=e.kind==="reach",x=e.kind==="stride";u6(i,d,l),i.computeBoundingSphere(),u.boundingSphere=i.boundingSphere.clone(),u.boundingSphere.radius+=1.42;let{hips:m,chest:y,head:T,scarf:v,tip:S,cape:b,hem:w}=d,A={},M=v6(d,n,a),E=h.userData;E.bones=d,E.stepScale=x?1.42:1,E.ground=0,E.trade=e.job,E.stride={value:0},E.gesture={value:0};let I=0;E.blink={get value(){return I},set value(V){I=qs(V),t.userData.lids&&(t.userData.lids.value=I),u.morphTargetInfluences&&(u.morphTargetInfluences[0]=I)}};let H=s%2?1:-1,_=n?0:s*1.413;function P(V,N,k,R=0){let B=N/c6,U=B-a6(B),L=1-k,C=V+_,O=Pe(C*(n?1.78:a?1.926:1.521)),X=Pe(.813*C),Q=Ye(.392,.93,X)-Ye(-.25,-.87,X),Z=H*(.61+.21*Di(C*1.183))+.55*Pe(.734*C-.43),J=Pe(N),F=Di(N+(n?1.306:-.18)),$=n?-Di(N-.528):-Pe(N-.127),j=Di(N*2-(n?.967:.51)),q=n?.228+.146*j:.17+(a?.067:.095)*j,W=$*k,ot=L*Z,ft=.052+.008*O+(a?.007:.013)*(1-Ch(1,Qo(Z)));m.position.set((n?.054:a?.079:.105)*W+.113*ot,m.userData.anchor.y-ft*L-q*k*(x?1.24:1),L*(.015*O-.034)+.028*k*j),m.rotation.set(.011*k*j,(n?.204:a?.157:.133)*k*F+.127*L*H,-(a?.073:.044)*W-.031*ot,"YXZ");let nt=n?.239:o?.086:a?.011:.043,et=(n?.482:a?.297:.367)*k*Di(N+(n?1.504:-.142)),rt=(n?.206:.166)*L*H;y.rotation.set(nt*k+(r?.086:0)+.022*O+.019*k*Pe(2*N-.21)+.067*R,-et-rt+L*(.057*Pe(C*.83)+(n?.146:a?.092:-.125)*R),(a?.112:.091)*W-.006*ot,"YXZ"),T.rotation.set(-nt*k*.843-.018*O+.027*Di(C*1.26)+(n?.162:a?.103:.031)*R,et*.594+L*(.192*Q+.046*H-(n?.206:a?.142:-.113)*R),-.039*W+.043*L*Pe(C*1.183-.139),"YXZ");let K=(n?N:V*6)+_;v.rotation.set(.042*Pe(V*2.2+_)+k*(.26+.094*Pe(K)),.066*Di(V*2.81)+k*.14*J,-.072*Pe(V*2.52)),S.rotation.set(.119*Pe(V*2.6-.82)+k*.226*Pe(K-.93),.077*Pe(V*2.33-.83)+k*.15*Di(K),.061*X),b.rotation.set(.041+.058*Pe(C*1.9)+k*(.302+.087*Pe(2*N-.61)),.046*Pe(C*1.691)+.102*k*F,.042*W),w.rotation.set(.086+.087*Pe(C*1.9-.86)+k*(.167+.142*Pe(2*N-1.44)),.078*Pe(C*1.67-.58)+.109*k*J,.054*W);for(let Y of[-1,1]){let G=Y<0?"-":"+";d["cape"+G].rotation.set(.117*Pe(C*1.92-1.31+Y*.83)+k*.174*Pe(2*N-1.923+Y),.108*Pe(C*2.04+Y*1.73)+.095*W,Y*.061*Di(C*1.615));let it=Y<0?U:(U+.5)%1;m6(it,n?p6:d6,A);let ut=Pe(Ml*qs((it-(n?.157:.555))/(n?.843:.445)));A.lane=f*L+k*(c+ut*(n?.065:a?.044:.079)),A.yaw=(n?.178:.127)*L+k*((n?.025:.08)+ut*.122),A.z=A.z*k*E.stepScale+L*H*Y*(n?.242:a?.212:.097),x&&(A.lift*=1.32),x6(d,G,Y,A,k,p);let ct=d["upper"+G],dt=d["forearm"+G],St=d["hand"+G],bt=-Y*k*Di(N+(n?1.468:-.215))*(g?.661:1),Rt=Y<0?qs(E.gesture.value/2.5):0,gt=Rt*(2-Rt)*(g?.836:1),pt=L*(.168+.081*Y*H+.032*Pe(C*1.42+Y*.51)),Tt=(n?.879:a?.383:o?.566:.494)*bt,It=(n?.054:a?.144:o?.13:.091)*k,Dt=(n?1.207:a?.318:o?.364:.286)*k,Pt=(n?.233:.045)*Ye(.14,.83,bt),Ut=g?Ah(a?.097:.042,.067+.016*O+.092*k):(n?.089:a?.051:.071)+.024*O+(o?.101:.043)*k;ct.rotation.set((pt+Tt+It)*(1-gt)-1.08*gt,-Y*(.038+.141*k+.021*X),Y*(Ut+.148*gt+Pt),"ZXY"),dt.rotation.set(-L*(.238+.075*H*Y)-Dt+.214*bt-1.061*gt,Y*(.048*L+.081*k),Y*(.024+.042*gt),"XYZ"),St.rotation.set(.069+L*.049+.071*bt+.121*Rt+.071*L*Pe(C*1.71+Y),-Y*(.108+.143*k+.097*L*Di(C*1.63+Y)),Y*(.021+.163*Rt*Pe(5.34*V+_))),d["fingers"+G].rotation.z=-Y*(.138+L*(a?.064:n?.172:.12)+.054*O+(n?.91:.211)*k-.108*gt),Y<0&&R>0&&(ct.quaternion.slerp(M.upper,Ye(0,.87,R)),dt.quaternion.slerp(M.elbow,Ye(.22,1,R)),St.quaternion.slerp(M.palm,Ye(.31,1,R)),St.rotation.x+=(o?.241*Pe(7.22*V):a?.139*Pe(3.223*V):.023)*R,d["fingers-"].rotation.z+=R*(n?1.12:-.223)),d["plate"+G].rotation.set(ct.rotation.x*.381,ct.rotation.y*.15,ct.rotation.z*.55)}}E.move=(V,N,k)=>{u.position.y=0,P(V,N,qs(k/.48))},E.action=(V,N)=>{u.position.y=0,P(V,0,0,qs(N))};let D=-1,z=0;return E.tick=(V,N,k=0)=>{u.position.y=N?-.19*Qo(Pe(k)):0,E.blink.value=Ye(.101,.009,Qo((V+_)%4.117-3.672));let R=V-D;D<0||R<0||R>.24?z=N?1:0:z=qs(z+(N?5.48:-6.4)*R),D=V,P(V,k,Ye(0,1,z))},P(0,0,0),{group:h,legs:[new qt,new qt],arms:[new qt,new qt]}}function _d(i=!1){return Rh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#cc8862",hair:"#663522",iris:"#417b77",female:i,rich:!0,look:3,quality:"ultra"})}function Rh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:a,job:o,female:f}=i,c=fd();ud(c,i),ld(c,i);let h=md(c,i);xd(c,i),cd(c,i);let u=c.finish();if(!t&&o==="gardener"){let p=u.userData.bones,g=u.attributes.position;for(let x=0;x<p.length;x++)p[x]==="head"&&g.setY(x,g.getY(x)-.104)}let l=bd(u,hd(h),i),d=l.group;if(d.userData.trade=o,t){d.scale.set(f?.875:.956,1,f?.961:.99);let p=d.userData.bones.head;p.scale.set((f?.942:.96)/d.scale.x,f?.975:.969,.993),p.position.y-=f?.052:.028}if(!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:f?.949+.019*(r%3):1.012+.021*(r%4),g=a==="broad"?1.47:a==="slender"?.83:a==="dwarf"?1.29:f?.91:o==="gardener"?1.008:o==="watch"?1.17:1+.036*(r%5),x=a==="giant"?2.11:a==="dwarf"?.72:1;d.scale.set(g,1,Math.sqrt(g)).multiplyScalar(p*x),d.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:e||a!=="human"?1:f?.982:.961)}return l}var Md="pirate-next.captain.v1",Ko={skin:["#f1a574","#ffdbbe","#cc8052","#995536","#603426"],hair:["#492035","#211f30","#ad4826","#f0bb62","#e0e6ed"],coat:["#194479","#87253e","#116354","#693d8c","#322f45"]},y6=["#188691","#eb9147","#76d5ba","#e6aeec","#e4c168"],b6={skin:["Honey","Peach","Bronze","Chestnut","Umber"],hair:["Plum","Ink","Copper","Gold","Silver"],coat:["Ocean","Claret","Jade","Violet","Midnight"]};function _6(){let i;try{i=JSON.parse(localStorage.getItem(Md))}catch{}let t={name:typeof i?.name=="string"?i.name.slice(0,20):"",face:[1,2].includes(i?.face)?i.face:0};for(let e in Ko)t[e]=Number.isInteger(i?.[e])&&Ko[e][i[e]]?i[e]:0;return t}function Ph(i){i.group.removeFromParent(),i.group.traverse(t=>{t.isMesh&&(t.skeleton?.dispose(),t.geometry.dispose(),t.material.dispose())})}function wd(i){let t=v=>i({skin:Ko.skin[v.skin],hair:Ko.hair[v.hair],female:!v.face,seed:v.face===2?17:16,uniform:[Ko.coat[v.coat],y6[v.coat]]}),e=_6(),n=t(e);if(typeof document>"u"||!document.getElementById("chart")||document.getElementById("fitHero"))return n;let s=document.createElement("style");s.textContent=`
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
 `;let r=document.createElement("button"),a=document.createElement("dialog");r.id="fitHero",r.textContent="Captain",a.id="tailor",a.setAttribute("aria-label","Create your captain"),a.innerHTML=`<div class="portrait"><button>Full view</button></div><section>
 <strong>Your captain</strong><div class="row"><label for="seaName">Name</label><input id="seaName" placeholder="Captain" maxlength="20" autocomplete="off" enterkeyhint="done"></div>
 <div class="row" data-k="face"><span class="label">Face</span></div>
 <div class="row" data-k="skin"><span class="label">Skin</span></div>
 <div class="row" data-k="hair"><span class="label">Hair</span></div>
 <div class="row" data-k="coat"><span class="label">Coat</span></div>
 <div role="alert"></div><div class="row"><button class="cancel">Cancel</button><button class="save">Save</button></div></section>`,document.head.append(s),document.body.append(r,a);let o=a.querySelector("input"),f=a.querySelector("[role=alert]"),c=a.querySelector(".portrait button"),h=a.querySelectorAll("[data-k]"),u,l,d,p,g=new ys,x=new Wo(16771785,2);x.position.set(4,7,6),g.add(x,new Ho(16777215,13294079,1.85));function m(){if(!d)return;let v=p?4.1:2.03,S=p?3.72:5.34,b=v*.8,w=new No(-b,b,v,-v,.1,40);w.position.set(0,S,14),l.group.rotation.y=p?-.47:-.18,d.render(g,w)}function y(){for(let v of h)v.querySelectorAll("button").forEach((S,b)=>{let w=u[v.dataset.k]===b;S.setAttribute("aria-pressed",String(w)),S.className==="tone"&&(S.textContent=w?"\u2713":"")});l&&Ph(l),l=t(u),g.add(l.group),m()}for(let v of h){let S=v.dataset.k;(b6[S]||["A","B","C"]).forEach((b,w)=>{let A=document.createElement("button");S==="face"?A.textContent=b:(A.className="tone",A.style.background=Ko[S][w],A.title=b),A.setAttribute("aria-label",S+" "+b),A.onclick=()=>{u[S]=w,y()},v.append(A)})}function T(){r.textContent=e.name?"Captain \xB7 "+e.name.slice(0,10):"Captain"}return T(),r.onclick=()=>{u={...e},o.value=e.name,f.textContent="",p=!1,c.textContent="Full view",a.showModal(),c.focus();try{d=new zo({alpha:!0,antialias:!0}),d.setSize(400,500,!1),c.before(d.domElement)}catch{f.textContent="Preview unavailable. You can still save."}y()},c.onclick=()=>{p=!p,c.textContent=p?"Portrait":"Full view",m()},a.onkeydown=v=>{v.stopPropagation(),v.key==="Enter"&&v.target===o&&o.blur()},a.querySelector(".cancel").onclick=()=>a.close(),a.querySelector(".save").onclick=()=>{u.name=o.value.trim();try{localStorage.setItem(Md,JSON.stringify(u))}catch{f.textContent="Could not save. Check browser storage.";return}let v=n.group.parent;l.group.position.copy(n.group.position),l.group.rotation.copy(n.group.rotation),l.group.visible=n.group.visible,Ph(n),Object.assign(n,l),v?.add(n.group),l=null,e=u,T(),a.close()},a.onclose=()=>{l&&(Ph(l),l=null),d&&(d.domElement.remove(),d.dispose(),d.forceContextLoss(),d=null)},n}var{PI:Yn,cos:Tn,sin:He,abs:Ih,max:Ox}=Math,Un=2*Yn,Sd="#e69842",Sl="#ffdc89",Tl="#ffefd8",Td="#5de8db",M6="#a4bcff",Ed="#fd6040",Kr=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ya=(i,t)=>new Et(i).multiplyScalar(t);function Ad(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",l="head")=>i.part(u,l);function a(u,l,d,p){let g;for(let x=0;x<=l;x++){let m=x/l,y=[];for(let T=0;T<=u;T++){let v=T/u;if(y.push([d(v,m),p(v,m)]),T&&x){let S=g[T-1],b=g[T],w=y[T],A=y[T-1];i.quad(S[0],b[0],w[0],A[0],[S[1],b[1],w[1],A[1]])}}g=y}}function o([u,l,d],p,g,x=p,m=p,y=7){a(y,4,(T,v)=>[u+p*He(v*Yn)*He(T*Un),l-x*Tn(v*Yn),d+m*He(v*Yn)*Tn(T*Un)],(T,v)=>Ya(g,.45+.77*v))}function f(u,l,d,p,g){let x=new at(...l).sub(new at(...u)).normalize(),m=new at(0,0,1).cross(x).normalize(),y=x.clone().cross(m);a(6,1,(T,v)=>{let S=new at(...Kr(u,l,v)),b=d+(p-d)*v;return S.addScaledVector(m,b*Tn(T*Un)).addScaledVector(y,b*He(T*Un)).toArray()},(T,v)=>Ya(g,.74+.35*v))}function c(u,l,d,p,g,x=0){let m=Math.atan2(l[1]-u[1],l[0]-u[0]);a(n?2:4,n?5:8,(y,T)=>{let[v,S,b]=Kr(u,l,T),w=y*2-1,A=d*w*(.045+He(T*Yn)**.76)+x*He(T*Yn);return[v-A*He(m),S+A*Tn(m),b+.049*He(T*Yn)-.043*Ih(w)]},(y,T)=>new Et(p).lerp(new Et(g),T*T).multiplyScalar(.72+.37*y+.15*(y===.5)))}let h=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),a(26,2,(l,d)=>{let p=Un*l,g=.491+.02*d;return[h*g*He(p),5.956+.1*Tn(p)+.074*d+.021*He(p)**2,(g+.018+.023*Tn(p))*Tn(p)-.019]},(l,d)=>d===.5?Sl:Sd),o([0,6.039,.531],.079,Sd,.103,.033),o([0,6.042,.554],.053,e==="gem"?Td:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let l=0;l<3;l++)c([u*.344,5.983,.239],[u*(.809-.095*l),6.287+.171*l,-.029],.071,M6,Tl,u*.033);r("silk","chest");for(let l=0;l<2;l++){let d=l?7:9;for(let p=0;p<d;p++){let g=p/(d-1),x=[u*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*l],m=[u*((l?1.489:1.941)-.826*g+.293*He(Yn*g)),(l?3.551:2.96)+2.227*g,-1.66-.228*g-.158*l];c(x,m,l?.163:.217,l?"#447bb4":"#6296d8",l?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),o([u*.403,4.542,-.379],.144,Sl,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let l of[-1,1]){let d=[l*.263,6.137,-.042],p=[l*.523,6.496,-.128],g=[l*.396,6.875,-.168],x=[l*.889,6.593,-.116];r("suede"),f(d,p,.117,.071,"#734236"),f(p,g,.076,.019,"#984c34"),f(p,x,.058,.016,"#995439"),f(p,[l*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,y]of[g,x,p].entries()){r();for(let T=-1;T<2;T++){let v=.918+T*1.013+.17*He(2.6*m+s);c(y,[y[0]+l*.261*Tn(v),y[1]+.239*He(v),y[2]+T*.099],.093,"#19604c",u,.039*l)}(m===1||m===2)&&(r("metal"),f(y,[y[0],y[1]-.14,y[2]],.009,.008,Sl),o([y[0],y[1]-.168,y[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let l=Ih(u),d=.138-.014*l,p=[u*.129,5.994,.107-.063*l],g=[u*.308,6.971-.173*l,.163-.134*l],x=m=>{let y=Kr(p,g,.675);return[y[0]+d*Tn(Un*m/6),y[1]-u*.021*Tn(Un*m/6),y[2]+d*He(Un*m/6)]};for(let m=0;m<6;m++){let y=l===1?["#2574a0",Td,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],T=x(m),v=x(m+1),S=b=>Kr(b,p,.968);i.quad(S(T),S(v),v,T,[y[0],y[0],y[m%2+1],y[1]]),i.tri(T,v,g,[y[1],y[(m+1)%3],y[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",l=(g,x,m)=>[x*He(g),m+.039*He(4*g)*x+.097*x*He(g),.929*x*Tn(g)-.054],d=(g,x)=>{let m=Yn*x*.5;return l(Un*g,.904*He(m),6.058+.531*Tn(m)+.088*He(Yn*x))},p=n?24:38;a(p,8,d,(g,x)=>Ya(u,.789+.32*Tn(x*Yn)+.069*Tn(9*Un*g))),a(p*2,3,(g,x)=>l(Un*g,.902-.569*x,6.058+.022*He(x*Yn)+.061*x),(g,x)=>Ya(Tl,.61+.173*Tn(p*Un*g)-.22*x)),a(p,2,(g,x)=>l(Un*g,.901+.013*He(x*Yn),6.056+.052*x),()=>Tl);for(let g=0;g<12;g++){let x=g*.382%1,m=.394+.462*((.62*g+.21)%1),y=.066+.021*Tn(g*5);a(8,1,(T,v)=>{let[S,b,w]=d(x+v*.19*y*He(T*Un),m+v*.888*y*Tn(T*Un));return[S*1.008,b+.021-.009*v,w*1.008]},()=>Tl)}}if(e==="reef"){let u=(l,d,p,g)=>Kr(Kr(l,d,g),Kr(d,p,g),g);for(let l of[-1,1]){let d=(p,g)=>u([l*.361,5.498+.251*p,.024],[l*(.669+.174*p),5.337+.517*p,.057],[l*(.773+.148*p),5.416+.837*p,-.38],g);r(),a(16,5,(p,g)=>d(p,g*(1-.141*Ih(He(4*Yn*p)))),(p,g)=>new Et(t.skin).lerp(new Et(Ed),g).multiplyScalar(.88+.18*Tn(8*Yn*p))),r("metal");for(let p=0;p<=4;p++)for(let g=0;g<3;g++)f(d(p/4,g/3),d(p/4,(g+1)/3),.017-.004*g,.013-.004*g,Sl)}r();for(let l=0;l<5;l++)c([0,6.03,.34-l*.161],[0,6.563+.18*He(l*.879),.137-l*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),a(12,9,(l,d)=>{let p=.207-.147*d;return[p*Tn(Un*l),3.144+.19*d+.161*He(d*Yn)+p*He(Un*l),-.166-1.164*d]},(l,d)=>Ya(t.skin,.8+.21*He(Un*l))),r("silk","hips");for(let l of[-1,1])c([0,3.35,-1.266],[l*.592,3.64,-1.714],.176,t.skin,Ed,-.156*l)}}var{sin:xr,cos:Za,PI:Dh}=Math,Lh=2*Dh;function Cd(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",a=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!a&&!o)return;let f="#49242c",c="#935129",h="#edb75d",u="#cc7837",l="#1a6868";i.part("leather","chest");let d=(g,x,m,y,T,v,S)=>[g+y*xr(S),x+T,m+v*Za(S)],p=(g,x,m,y)=>{let T=x(0),v=m(0);for(let S=1;S<=g;S++){let b=x(S/g*Lh),w=m(S/g*Lh);i.quad(T,v,w,b,typeof y=="function"?y(S):y),T=b,v=w}};if(r){let g=(m,y=0)=>T=>d(0,3.32,-.599,.371+.122*m+y,m*.912,.242+.061*m+y,T);i.part("suede","chest");let x=t.plain?6:13;for(let m=0;m<x;m++)p(20,g(m/x),g((m+1)/x),y=>(m+y)%2?u:"#b55b2c");for(let m of[0,.133,.88,.955])p(20,g(m,.012),g(m+.052,.016),m===.88?f:h);p(20,g(.995),g(1,-.029),u),p(20,g(.984),()=>[0,4.211,-.59],"#553021");for(let m=0;m<16;m++){let y=m*2.4,T=-.647+.176*xr(y),v=.346*Za(y),S=(w,A)=>[v*(.74+w*w*.92)+A*.078*xr(w*Dh),4.18+(.355+.151*xr(7*m))*w,T-.223*w*w+.074*Math.abs(A)*xr(w*Dh)],b=["#3a7b43","#66a13b","#85a04e"][m%3];for(let w=0;w<4;w++)for(let A of[-1,1])i.quad(S(w/4,A),S(w/4,0),S((w+1)/4,0),S((w+1)/4,A),A>0?b:new Et(b).multiplyScalar(.66));if(!t.plain&&m%3===1){let[w,A,M]=S(1,0);for(let E=0;E<5;E++){let I=E*Lh/5,H=(_,P)=>[w+_*.087*xr(I+P),A+_*.087*Za(I+P),M-_*.041];i.quad(H(0,0),H(.73,-.71),H(1,0),H(.73,.71),m%2?"#ffaf30":"#ffe9cc")}}}}else{let g=(x,m,y,T,v,S)=>{let b=(w,A,M)=>[w*m,T+A*x,v+M*y];for(let w of[-1,1])i.quad(b(w,-1,-1),b(w,-1,1),b(w,1,1),b(w,1,-1),S),i.quad(b(-1,w,-1),b(-1,w,1),b(1,w,1),b(1,w,-1),S),i.quad(b(-1,-1,w),b(-1,1,w),b(1,1,w),b(1,-1,w),S)};g(.452,.45,.225,3.833,-.592,o?l:c),g(.209,.463,.256,4.085,-.592,o?"#214455":f);for(let x of[3.5,3.86,4.18])g(.028,.461,.262,x,-.59,h);for(let x=0;x<(o?3:1);x++){let m=o?.091:.184,y=T=>v=>[T,4.27+m+(x-1)*m*.65+m*Za(v),-.547-x*m*1.51+m*xr(v)];p(12,y(-.531),y(.531),o?"#ffdba0":l);for(let T of[-1,1])p(12,y(T*.531),v=>y(T*.534)(0),h),p(12,y(T*.296),v=>{let[S,b,w]=y(.36*T)(v);return[S,b+.014*Za(v),w+.014*xr(v)]},f)}}}var w6=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function Rd(){let i=[],t=[],e=[],n=[],s=[],r=[],a=[],o=[],f=new Map,c=new Map,h=0,u="",l=(m,y="")=>{h=Math.max(0,w6.indexOf(m)),u=y};function d(m,y){let T=y;T.isColor||(f.has(T)||f.set(T,new Et(T)),T=f.get(T));let v=m[0],S=m[1],b=m[2],w=m[3]??0,A=m[4]??0,M=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(S*1e5),19349663)^Math.imul(Math.round(b*1e5),83492791),E=c.get(M)??-1;for(let H=E;H>=0;H=o[H]){let _=H*3;if(r[H]===h&&a[H]===u&&t[_]===T.r&&t[_+1]===T.g&&t[_+2]===T.b&&s[H*2]===w&&s[H*2+1]===A&&Math.abs(v-i[_])+Math.abs(S-i[_+1])+Math.abs(b-i[_+2])<1e-5)return H}let I=i.length/3;return c.set(M,I),o.push(E),i.push(v,S,b),t.push(T.r,T.g,T.b),s.push(w,A),r.push(h),a.push(u),I}let p=(m,y,T,v)=>{let[S,b,w]=Array.isArray(v)?v:[v,v,v];n.push(d(m,S),d(y,b),d(T,w))},g=(m,y,T,v,S)=>{Array.isArray(S)?(p(m,y,T,S),p(m,T,v,[S[0],S[2],S[3]])):(p(m,y,T,S),p(m,T,v,S))};function x(){let m=new Ce;m.setAttribute("position",new $t(i,3)),m.setAttribute("color",new $t(t,3)),m.setAttribute("uv",new $t(s,2)),m.setAttribute("finishId",new $t(r,1)),m.setIndex(n),m.computeVertexNormals();let y=m.attributes.normal.array;for(let T of c.values())for(let v=T;v>=0;v=o[v]){let S=3*v,b=0,w=0,A=0;for(let E=T;E>=0;E=o[E]){let I=3*E;a[v]!==a[E]||Math.abs(i[S]-i[I])+Math.abs(i[S+1]-i[I+1])+Math.abs(i[S+2]-i[I+2])>2e-5||y[S]*y[I]+y[S+1]*y[I+1]+y[S+2]*y[I+2]<.48||(b+=y[I],w+=y[I+1],A+=y[I+2])}let M=1/(Math.hypot(b,w,A)||1);e[S]=b*M,e[S+1]=w*M,e[S+2]=A*M}return y.set(e),m.userData.bones=a,m}return{part:l,tri:p,quad:g,finish:x}}function Pd(i){let t=new Bs({side:en,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"enamel-1",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:ii,cos:En,sin:ze,min:to,max:Ja,abs:El}=Math,fn=2*ii,kh=new Map;function se(i,t=1){return typeof i=="string"&&(kh.has(i)||kh.set(i,new Et(i)),i=kh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var Hi=(i,t,e)=>i+(t-i)*e,S6=(i,t,e)=>i.map((n,s)=>Hi(n,t[s],e)),T6="#fff1d5",Ne="#f5ad4d",ta="#ffea92",_s="#612d28",ea="#b35a32",Uh="#17152c",na="#d3203d",vr="#121a36",Id="#61e2d2",E6=[["#ba332d","#541d3a","#ffa45a","#ffeecb"],["#216e66","#122b45","#6bc7a5","#f4d8a2"],["#663750","#1f2540","#cd7182","#f3d9aa"],["#333e78","#141933","#799cc9","#f5da96"],["#94411f","#492130","#ffba5d","#fcedcc"],["#375466","#25304a","#a3cbc7","#ffd297"]];function Ld(i,t){let[e,n]=t.uniform||["#194479","#188691"],{hero:s,east:r,job:a,rank:o,female:f,seed:c=0,skin:h,plain:u}=t,l=o>=2,d=a==="gardener"||a==="artisan",p=a==="sailor",g=r||t.draped,x=a==="watch",m=t.rugged,y=g&&a==="trader",T=y&&t.b.culture==="roma",[v,S,b,w]=s?[e,vr,n,T6]:T?["#117e8b","#16244f","#ecb551","#fff6d6"]:E6[r&&a==="trader"?0:r&&a==="gardener"?1:(c*5+(t.b?.id||0)*3+t.i)%6],A=t.guest?.coat||v,M=x?"#25314c":S,E=s?_s:g?M:"#4f2c29",I=m?"#e8cab0":l?Ne:w,H=s?32:u?12:20,_=s?18:u?8:12,P=s||!u,D=(q="cloth",W="torso")=>i.part(q,W);function z(q,W,ot=0,ft=!1){let nt=(rt,K,Y=0)=>{let[G,it,ut,ct,,dt=0,St=0,bt=0]=rt,Rt=Y+St*(.74*En(ot*K+1.7*G)+.32*En(3*K-4*G)+.18*ze(5*K+.9*G)),gt=ft&&G<2.87&&dt*ze(K)<0?.88:1;return[dt+(it+Rt)*ze(K)*gt,G+bt*En(K),ct+(ut+Rt)*En(K)]},et;for(let rt=0;rt<q.length;rt++){let K=q[rt],Y=q[rt-1],G=Array.from({length:W},(it,ut)=>{let ct=fn*ut/W,dt=En(ot*ct+1.7*K[0]);return{p:nt(K,ct),v:1+.067*En(ct-.45)+to(.24,El(K[6]||0)*7)*dt}});if(et&&Y[4])for(let it=0;it<W;it++){let ut=(it+1)%W,ct=et[it],dt=et[ut],St=G[ut],bt=G[it],Rt=Y[4];i.quad(ct.p,dt.p,St.p,bt.p,[se(Rt,.978*ct.v),se(Rt,.978*dt.v),se(Rt,St.v),se(Rt,bt.v)])}et=G}return(rt,K,Y=0)=>{let G=1;for(;G<q.length-1&&q[G][0]<K;)G++;let it=q[G-1],ut=q[G],ct=Ja(0,to(1,(K-it[0])/(ut[0]-it[0]||1)));return S6(nt(it,rt,Y),nt(ut,rt,Y),ct)}}function V([q,W,ot],ft,nt,et,rt,K=8,Y=4){let G=(it,ut)=>[q+ft*En(ut)*ze(it),W+nt*ze(ut),ot+et*En(ut)*En(it)];for(let it=0;it<Y;it++){let ut=ii*(it/Y-.5),ct=ut+ii/Y,dt=se(rt,.67+.54*it/Y);for(let St=0;St<K;St++){let bt=fn*St/K,Rt=bt+fn/K;it&&i.tri(G(bt,ut),G(Rt,ut),G(Rt,ct),dt),it<Y-1&&i.tri(G(Rt,ct),G(bt,ct),G(bt,ut),dt)}}}function N(q,W,ot){let ft=q(0,0),nt=q(0,1);for(let et=1;et<=W;et++){let rt=q(et/W,0),K=q(et/W,1);i.quad(ft,rt,K,nt,typeof ot=="function"?ot((et-.5)/W):ot),ft=rt,nt=K}}function k(q,W,ot=8){let ft=(nt,et)=>q(W*et*ze(nt),W*et*En(nt));for(let nt=0;nt<ot;nt++){let et=fn*nt/ot,rt=ft(et,nt%2?.67:1);i.tri(ft(et-ii/ot,.298),ft(et,0),rt,ta),i.tri(rt,ft(et,0),ft(et+ii/ot,.298),Ne)}}function R(q,W,ot){if(T){i.quad(q(-W,0),q(0,W),q(W,0),q(0,-W),[Ne,w,Ne,b]);return}for(let ft=0;ft<5;ft++){let nt=fn*ft/5,et=(rt,K)=>q(W*K*ze(nt+rt),W*K*En(nt+rt));i.quad(et(-.43,.63),et(0,0),et(.43,.63),et(.08,1),[ot,b,ot,ot])}}D("skin","neck");let B=f?1.04:1.27;z([[4.82,.34,.267,0,se(h,.66)],[5.01,.197*B,.188*B,-.012,se(h,.84)],[5.225,.176*B,.17*B,-.017,se(h,.59)],[5.49,.204*B,.182*B,-.018,se(h,.67)],[5.59,.153*B,.148*B,-.013]],_),D();let U=f?.64:.693,L=f?.432:.494,C=x?.732:.697,O=s?e:A,X=z([[2.864,.263,.167,0,s?"#282549":M],[2.995,.472,.318,-.02,s?"#282549":M],[3.16,.499,.306,-.019,A,0,.008],[3.329,.512,.322,-.016,se(O,.71),0,.011],[3.516,L+.048,.323,-.01,O,0,.009],[3.72,L,.313,-.009,se(O,.8),0,.011],[3.82,L+.038,.342,0,O,0,.016],[3.891,L+.032,.339,.002,se(O,.71),0,.008],[4.085,U-.105,.355,.022,O,0,.014],[4.316,U-.037,.415,.052,O,0,.011],[4.501,U,.44,.05,se(O,1.07),0,.009],[4.708,C,.396,.019,O,0,.008],[4.865,C-.009,.303,-.011,O,0,.003],[4.932,.56,.267,-.01,O],[5.032,.245,.217,-.01,O],[5.066,.16,.15,-.01]],H,7),Q=s?3.95:g?4.075:4.253,Z=(q,W)=>.053+(q-Q)*.56+.026*ze(5*q)+W,J=(q,W,ot=.023)=>X(q,W,ot);if(D("silk"),!d){let q=(W,ot)=>{let ft=Hi(Q,s?4.774:4.889,W);return J((2*ot-1)*Z(ft,0),ft)};for(let W=0;W<6;W++)N((ot,ft)=>q(ot,(W+ft)/6),10,s?w:se(w,.87));for(let W of[-1,1]){let ot=(ft,nt)=>{let et=Hi(Q-.094,s?4.728:4.866,ft);return J(W*Z(et,nt*(.26+.14*ze(ii*ft))),et,.041+.018*ze(ii*nt))};for(let[ft,nt,et]of[[0,.18,s?ta:I],[.18,.76,s?n:M],[.76,1,s?Ne:b]])N((rt,K)=>ot(rt,Hi(ft,nt,K)),12,et);if(s||l){D("metal");for(let ft=0;ft<4;ft++){let nt=3.871+ft*.196;V(J(W*(.455+.145*ft),nt,.045),.039,.043,.031,Ne,6,3)}D("silk")}}}D("silk");let F=s?na:g?b:M,$=z([[3.134,.646,.469,-.006,se(F,.62),0,.004,-.028],[3.245,.649,.451,-.006,F,0,.015,-.061],[3.346,.599,.422,-.009,se(F,.72),0,.013,-.027],[3.391,.59,.397,-.013,F,0,.013,.022],[3.515,L+.087,.381,-.012,se(F,.73),0,.009,.024],[3.576,L+.078,.372,-.012,F,0,.016,.017],[3.683,L+.04,.355,-.015,se(F,.86),0,.009,.008],[3.699,L-.005,.311,-.018]],H,8);D(g&&!s?"silk":"leather"),N((q,W)=>$(fn*q,3.39+.169*W-.082*ze(fn*q),.016),H,E);for(let q of[3.383,3.548])N((W,ot)=>$(fn*W,q+.019*ot-.082*ze(fn*W),.028),H,s?ea:Ne);D("metal");let j=(q,W)=>$(q+.127,3.455+W-.082*ze(q+.127),.047);for(let q of[-1,1])N((W,ot)=>j(-.243+.486*W,q*(.083+.037*ot)),4,Ne),N((W,ot)=>j(q*(.19+.053*ot),-.118+.236*W),3,ta);if((g||s)&&V(j(0,0),.067,.078,.04,s?Id:na),g&&!s&&!d){D("silk");let q=(W,ot)=>J(Hi(-.715,.717,W)+.231*ot,4.859-1.188*W,.081);for(let[W,ot,ft]of[[0,.22,w],[.22,.88,M],[.88,1,b]])N((nt,et)=>q(nt,Hi(W,ot,et)),15,ft);if(y){for(let W of[-1,1]){let ot=(ft,nt)=>[W*(.049+ft*.478),3.469+.145*ft+nt*(.088+.094*ft),-.491-.14*ze(ft*ii)+.06*nt*nt];for(let ft=-3;ft<3;ft++)N((nt,et)=>ot(nt,(ft+et)/3),5,ft===2?Ne:b);N((ft,nt)=>[W*(.235*ft+.18*nt),3.45-ft*.58,-.525-.11*ft+.047*nt],5,b)}V([0,3.455,-.543],.173,.154,.143,A)}}if(d){D("suede");let q=(W,ot)=>J(ot*(.556+.43*W**2),4.523-.846*W,.033);for(let W=-5;W<5;W++)N((ot,ft)=>q(ot,(W+ft)/5),10,W===-5||W===4?b:w);for(let W of[-1,1])N((ft,nt)=>J(W*(.334+.345*ft+.178*nt),4.499+.405*ft,.029),5,se(w,.8)),V(q(.069,.733*W),.044,.045,.033,_s,6,3);R((W,ot)=>J(W/.383,4.106+ot,.054),.143,A)}if(!["plume","reef"].includes(t.kind)&&["gardener","porter","scholar","traveler","artisan"].includes(a))for(let q of[-1,1]){let W=(rt,K)=>J(q*(.334+.345*K+.178*rt),4.499+.405*K,.029),ot=a==="artisan"?.252:.516,ft=rt=>[W(rt,1),[q*(.403+.081*rt),4.957,.171-.041*rt],[q*(.405+.081*rt),4.992,.084-.026*rt],[q*(.409+.081*rt),5.006,-.031],[q*(.411+.081*rt),4.973,-.133],[q*(.416+.077*rt),4.904,-.232],[q*(.388+.071*rt),4.709,-.365],[q*(.363+.071*rt),4.482,-(ot-.085)],[q*(.349+.071*rt),4.138,-ot]],nt=ft(0),et=ft(1);if(!d){let rt=(K,Y)=>J(q*(.399+.28*K+.178*Y),4.534+.37*K,.044);N(rt,8,_s),V(rt(.02,.5),.049,.048,.028,Ne,6,4)}for(let rt=1;rt<nt.length;rt++)i.quad(nt[rt-1],nt[rt],et[rt],et[rt-1],d?se(w,.8):_s)}if(s){D("leather");let q=(nt,et,rt=0)=>J(Hi(-1.204,.916,nt)+.18*et,4.79-1.181*nt+.068*et,.114+rt);for(let[nt,et,rt]of[[-1,-.812,ea],[-.812,.81,_s],[.81,1,ea]])N((K,Y)=>q(K,Hi(nt,et,Y)),22,rt);D("metal");for(let nt of[-1,1])N((et,rt)=>q(.397+.149*et,nt*(.93+.272*rt),.022),4,Ne),N((et,rt)=>q(.471+.073*nt+.024*rt,-1.15+2.3*et,.024),6,ta);for(let nt of[.285,.612,.683,.754])V(q(nt,0,.015),.029,.028,.027,Ne,6,3);D("silk");let W=(nt,et,rt=0)=>[(nt-.5)*(1.28+.18*et)+.081*et,4.878-et*(1.442-.35*En(fn*nt))-.116*En(fn*nt),-.313-.319*et-.082*ze(et*ii)-.081*En(nt*ii*6)*et+.098*(nt-.5)**2-rt];for(let nt=0;nt<18;nt++){let et=[0,.21,.5,.773,.821,.91,.931,.976,1];for(let rt=1;rt<et.length;rt++){let K=nt===0||nt===17?Ne:[vr,e,e,n,vr,Ne,n,vr][rt-1],Y=(G,it)=>W((nt+G)/18,et[rt-1+it]);i.quad(Y(0,0),Y(1,0),Y(1,1),Y(0,1),K)}}D("metal");let ot=(nt,et,rt=.039)=>W(.5+nt/1.37,.454-et/1.61,rt);N((nt,et)=>ot((.36+.019*et)*ze(nt*fn),(.36+.019*et)*En(nt*fn)),32,Ne),k(ot,.463),V(ot(0,0,.059),.079,.076,.051,Id),D("silk","chest");let ft=z([[4.659,.372,.372,.039,"#721837",0,.019,-.093],[4.719,.633,.466,.035,na,0,.019,-.081],[4.793,.689,.522,.03,"#a40f33",0,.012,-.102],[4.857,.637,.457,.015,na,0,.024,-.075],[4.944,.582,.411,.009,"#ff4851",0,.017,-.059],[4.995,.492,.357,-.024,"#bd1633",0,.021,-.025],[5.066,.388,.327,-.031,na,0,.026,-.034],[5.142,.258,.231,-.008,"#9d183c",0,.012,-.01],[5.137,.156,.156,-.013]],H,6);for(let nt of[4.819,4.978])N((et,rt)=>ft(fn*et,nt+.029*rt+.052*ze(fn*et),.017),H,"#fa5251");V([-.424,4.937,-.343],.213,.183,.235,"#bd1833",12,6),D("metal"),V([.314,4.837,.451],.163,.16,.08,Ne,12,5),V([.314,4.837,.5],.129,.127,.063,vr,12,5),k((nt,et)=>[.314+nt,4.837+et,.569],.104),D("silk","scarf");for(let nt=0;nt<2;nt++){let et=(rt,K)=>[-.366-rt*(nt?.773:1.364)+.127*ze(rt*8)+K*ze(3*rt)*.063,4.929-rt*(nt?1.15:.63)+ze(rt*8+nt*.51)*.169+K*(.114+.068*rt)-.087*rt**8*(1-El(K)),-.339-rt*(nt?1.543:1.92)+.041*K*K];for(let rt=-3;rt<3;rt++)N((K,Y)=>et(K,(rt+Y)/3),26,K=>K>.88&&K<.921?Ne:rt===2?"#ff5961":nt?"#9d1733":na)}}else{D("silk");let q=m?I:g?M:b;z([[4.787,.311,.272,.018,q,0,.003,-.059],[4.84,.376,.459,.029,q,0,.009,-.039],[4.918,.425,.402,0,I,0,.007,-.022],[4.972,.39,.343,0,q,0,.005,-.029],[5.065,.284,.267,0,M],[5.084,.146,.138,0]],_,5)}for(let q of[-1,1]){let W=q>0?"+":"-",ot="leg"+W,ft="arm"+W,nt="hand"+W;D("cloth",ot);let et=g&&!s||p||a==="porter",rt=s?"#282549":g?M:se(M,1.34),K=y?.318:et?.261:.211,Y=y?.34:et?.289:.236,G=z([[.908,.153,.144,.004,Uh,.36*q],[1.117,.162,.181,.009,rt,.36*q,.014],[1.301,.171,.185,.03,se(rt,.61),.351*q,.006],[1.363,.198,.242,.051,rt,.354*q,.021,.021],[1.436,.181,.202,.065,se(rt,.76),.351*q,.013,-.013],[1.53,K*.95,Y,.057,rt,.35*q,.019],[1.637,K,Y,.07,se(rt,1.2),.35*q,.018,.022],[1.812,K,Y,.055,rt,.35*q,.009],[2.096,K+.027,Y+.051,.027,se(rt,1.17),.354*q,.013],[2.356,K+.046,Y+.068,-.009,rt,.35*q,.017],[2.71,et?.316:.282,et?.339:.295,-.012,se(rt,.78),.334*q,.021],[2.917,.264,.307,-.012,se(rt,.62),.299*q,.013],[3.055,.23,.283,-.011,rt,.293*q,.007],[3.184,.234,.296,-.009,rt,.265*q],[3.259,.13,.179,0,null,.225*q]],_,7,et);if(y&&P)for(let ht=0;ht<4;ht++){let _t=q*(.43+ht*.591);N((tt,lt)=>G(_t+q*(.047*lt+.052*tt),1.56+tt*1.18,.011),7,se(b,.64))}D(s?"suede":"cloth",ot);let it=s?.093:-.899,ut=s?2.47:T?1.946:y?2.26:d?2.43:l?2.22:2.74,ct=(ht,_t,tt=0)=>{let lt=Hi(it+(s?.39:.11)*_t**2,3.988-.147*_t,ht),mt=Hi(3.291,ut+.109*En(3.63*ht+.64*q)-(s?.438:.098)*ht,_t),yt=G(q*lt,mt,.067+tt+.036*to(1,Ja(0,(mt-2.45)/.25))),At=to(1,Ja(0,(mt-3.136)/.155)),Nt=q*(.005+(.624-.094*At)*ze(ht*ii)),Ht=(.421-.089*At)*En(ht*ii),Lt=Ja(0,to(1,(mt-2.825)*2.22)),Xt=to(1,El(.5-ht)*2)**3,Wt=Lt+(1-Lt)*Xt*Ja(0,to(1,(mt-2.641)*3.01));return[Hi(yt[0],Nt,Wt),mt,Hi(yt[2],Ht+Math.sign(Ht)*tt,Wt)]},dt=s?19:u?9:14,St=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let ht=0;ht<dt;ht++)for(let _t=1;_t<St.length;_t++){let tt=(mt,yt)=>ct((ht+mt)/dt,St[_t-1+yt]),lt=s?ht===0||_t===7?Ne:_t===8?n:vr:d&&ht<dt*.36?_t===7?A:w:_t===7?b:_t===8?M:A;i.quad(tt(0,0),tt(0,1),tt(1,1),tt(1,0),[se(lt,.78),lt,lt,se(lt,.809)])}if(y&&P)for(let ht=0;ht<4;ht++){let _t=.086+.097*ht,tt=.59-.207*ze(ht*1.955);R((lt,mt)=>ct(_t+lt*.062,tt-mt*.113,.027),ht===0?1.06:.72,w)}if(s)for(let ht=0;ht<6;ht++){let _t=(2+ht*2)/dt;i.tri(ct(_t-.04,.854,.028),ct(_t,.681,.028),ct(_t+.04,.854,.028),ht%2?n:Ne)}D("leather",ot);let bt=s?"#6a3026":x?"#402635":g?"#3c2530":"#63372c",Rt=s?ea:g?se(w,.69):b,gt=q*.36,pt=z([[.005,.162,.318,.134,Uh,gt+q*.011],[.051,.177,.343,.143,Uh,gt+q*.012],[.088,.179,.349,.15,se(bt,1.35),gt+q*.011],[.117,.175,.345,.146,bt,gt+q*.011],[.173,.17,.332,.138,bt,gt+q*.017],[.225,.161,.28,.097,bt,gt+q*.013],[.252,.16,.241,.062,se(bt,.81),gt+q*.006],[.339,.151,.181,.002,bt,gt,.007,.015],[.411,.176,.194,.006,se(bt,.68),gt,.016,.018],[.487,.154,.166,-.013,bt,gt,.008,.008],[.622,.16,.162,-.026,bt,gt],[.907,.199,.207,-.021,bt,gt],[1.08,.212,.219,-.009,se(bt,.82),gt],[1.182,.218,.228,.007,bt,gt],[1.239,.148,.157,.019,null,gt]],_,5);if(s||l||y){let ht=z([[1.041,.213,.225,-.008,_s,gt,.003,.044],[1.076,.243,.259,-.014,Ne,gt,.002,.043],[1.107,.247,.26,-.013,bt,gt,.004,.046],[1.25,.232,.249,.009,ea,gt,.004,.042],[1.282,.223,.232,.022,_s,gt,.004,.038],[1.28,.148,.147,.018,null,gt]],_,5);N((_t,tt)=>ht(fn*_t,1.184+.026*tt,.009),_,ea)}if(d||s||x||p)for(let ht of[-1,1])N((_t,tt)=>pt(fn*_t*2,.53+_t*.49+.052*tt+ht*.072*ze(4*ii*_t),ht<0?.012:.024),_*2,Rt);s&&(D("metal",ot),V(pt(q*1.29,.413,.016),.026,.067,.065,Ne),V(pt(q*1.29,.413,.041),.018,.035,.036,vr),k((ht,_t)=>pt(q*(1.52+ht/.185),.885+_t,.038),.093)),D("cloth",ft);let Tt=s?w:g?A:M,It=y?.296:d?.188:.213,Dt=z(d?[[3.798,.176,.176,-.052,h,q*.966],[3.94,.175,.18,-.053,h,q*.942],[4.029,.18,.188,-.042,se(h,.75),q*.93],[4.067,.191,.196,-.041,M,q*.918,.003],[4.085,.23,.213,-.039,se(w,.86),q*.918,.007,.012],[4.14,.235,.222,-.039,w,q*.912,.012,.022],[4.204,.218,.214,-.039,se(b,.81),q*.902,.009,.013],[4.239,.222,.219,-.037,b,q*.891,.011,-.006],[4.275,.216,.214,-.03,se(A,.71),q*.884,.008],[4.372,.225,.229,-.024,A,q*.857,.012],[4.571,.222,.221,-.021,A,q*.817,.009],[4.709,.237,.253,-.017,A,q*.766,.008],[4.804,.202,.21,-.017,A,q*.71,.007],[4.864,.112,.149,-.019,A,q*.652],[4.895,0,0,-.014,null,q*.611]]:[[3.798,.176,.176,-.052,M,q*.966],[3.83,.192,.194,-.061,M,q*.956],[3.886,It,.211,-.071,g?b:M,q*.95,.012,.035],[3.955,It+.015,.231,-.068,se(Tt,.66),q*.943,.021,.049],[4.036,It+.062,.261,-.057,Tt,q*.934,.026,.058],[4.122,It+.028,.243,-.05,se(Tt,.87),q*.909,.022,.061],[4.269,It+.049,.247,-.041,Tt,q*.881,.02,.027],[4.499,.261,.253,-.028,Tt,q*.832,.018,.013],[4.683,.271,.274,-.019,se(Tt,.86),q*.782,.011],[4.812,.222,.202,-.019,Tt,q*.755,.006],[4.89,.135,.12,-.019,Tt,q*.649],[4.91,0,0,-.019,null,q*.583]],_,6);if(!d)for(let ht of[4.535,4.606])N((_t,tt)=>Dt(fn*_t,ht+.047*tt+.053*ze(fn*_t*q),.009),_,s?Ne:b);if(s||x){D("leather",ft);let ht=s?vr:"#344362",_t=z([[4.521,.265,.256,-.016,ht,q*.835,.001,.023],[4.618,.326,.316,-.018,Ne,q*.805,.002,.031],[4.652,.342,.329,-.019,ht,q*.803,.003,.042],[4.744,.332,.298,-.023,n,q*.783,.003,.052],[4.834,.307,.262,-.031,ht,q*.726,.002,.043],[4.936,.217,.151,-.023,ht,q*.623,.001,.035],[4.963,.023,.043,-.004,null,q*.547]],_,3);D("metal",ft),N((tt,lt)=>_t(tt*fn,4.775+.029*lt,.011),_,Ne);for(let tt=0;tt<9;tt++){let lt=q*(.152+.355*tt);N((yt,At)=>{let Nt=lt+q*(.3*At+.028*ze(yt*8)),Ht=.324+(tt%2?.026:.044)*ze(ii*yt*.8);return[q*(.8+.032*yt)+ze(Nt)*Ht,4.652-yt*(.082+.155*ze(tt*.366))-.046*ze(ii*At)*yt,-.019+Ht*En(Nt)]},3,tt%2?Ne:ta)}}if(y&&P){D("silk",ft);for(let ht=0;ht<4;ht++)R((_t,tt)=>Dt(q*(.146+.395*ht+_t*.295),4.251+.096*En(ht*1.83)+tt*.079,.028),ht===1?1.23:.79,w)}let Pt=d||p?h:s?n:M;D(d||p?"skin":s?"leather":"cloth",ft);let Ut=z([[2.991,.111,.136,.124,M,q*1.039],[3.051,.129,.149,.119,s?Ne:b,q*1.035],[3.112,.129,.147,.106,Pt,q*1.034],[3.346,.141,.16,.069,Pt,q*1.018],[3.56,.173,.184,.003,se(Pt,.88),q*.997],[3.642,.181,.191,-.027,se(Pt,.93),q*.982],[3.71,.171,.183,-.04,se(Pt,.97),q*.972],[3.798,.176,.176,-.052,null,q*.966]],_);if((s||l)&&(D("metal",ft),N((ht,_t)=>Ut(fn*ht,3.597+.067*_t,.01),_,Ne),N((ht,_t)=>Ut(fn*ht,3.523+.023*_t,.01),_,Ne),N((ht,_t)=>Ut(q*(.96+.135*_t),3.117+.481*ht,.012),6,Ne),s))for(let ht=0;ht<3;ht++)V(Ut(q*1.55,3.223+ht*.113,.006),.022,.039,.039,ta,6,3);let Ft=s||x,Gt=Ft?_s:h;D(Ft?"leather":"skin",nt),z([[2.704,.071,.127,.16,Gt,q*1.035],[2.779,.096,.17,.158,Gt,q*1.055],[2.904,.099,.167,.147,Gt,q*1.055],[2.999,.1,.133,.13,Gt,q*1.041],[3.073,.099,.123,.121,null,q*1.035]],s?10:7),s&&V([q*1.138,2.869,.134],.022,.066,.073,Ne,8,3),x||D("skin",nt);for(let ht=0;ht<4;ht++){let _t=.274-.079*ht,tt=2.473+.029*El(ht-1)+.023*(ht===3),lt=x?_s:h;z([[tt,.007,.008,_t+.014,lt,q*.928],[tt+.031,.029,.03,_t+.014,lt,q*.946],[tt+.101,.032,.034,_t+.014,se(lt,.87),q*1.009],[2.717,.04,.04,_t,Ft?_s:lt,q*1.048],[2.812,.037,.038,_t-.005,null,q*1.049]],s?7:5)}z([[2.636,.01,.012,.309,Gt,q*.922],[2.729,.045,.043,.322,Gt,q*.935],[2.824,.057,.051,.302,Gt,q*.973],[2.936,.051,.065,.231,null,q*1.033]],s?8:6)}}var{sin:$a,cos:ia,PI:Al,exp:A6,abs:Nh,min:Yx,max:C6,sqrt:Zx}=Math;function yr(i,t,e){return new Et(i).lerp(new Et(t),e)}function R6(i){let{hero:t,skin:e,hair:n,female:s,elder:r,youth:a,iris:o,seed:f}=i,c=s&&!t&&(i.job==="trader"||f%3===0),h=document.createElement("canvas"),u=t?768:i.plain?160:320;h.width=u,h.height=u*2;let l=h.getContext("2d"),d=(w,A,M)=>"#"+yr(w,A,M).getHexString(),p=d(e,"#280f20",.72),g=d(e,"#b32239",s?.64:.38),x=d(n,"#210f1e",r?.58:.68),m=(w,A)=>"#"+new Et(w).multiplyScalar(A).getHexString(),y=(w,A)=>{l.fillStyle=w,l.fill(new Path2D(A))};function T(w,A,M,E,I,H=1){l.save(),l.translate(A,M),l.scale(E,I);let _=l.createRadialGradient(0,0,0,0,0,1);_.addColorStop(0,w),_.addColorStop(1,w+"00"),l.globalAlpha=H,l.fillStyle=_,l.fillRect(-1,-1,2,2),l.restore()}let v=(w,A,...M)=>{let E=l.createLinearGradient(0,w,0,A);return M.forEach((I,H)=>E.addColorStop(H/(M.length-1),I)),E};function S(w,A,M,E,I){l.beginPath(),l.ellipse(A,M,E,I,0,0,Al*2),l.fillStyle=w,l.fill()}for(let w=0;w<2;w++){l.setTransform(u/1e3,0,0,u/1080,u/2,w*u),l.fillStyle=v(220,1055,m(e,.58),e,e,m(e,.79)),l.fillRect(-500,0,1e3,1080),T(m(e,1.35),0,665,370,440,.69),T(m(e,.66),0,883,186,85,.39);for(let M of[-1,1]){if(l.save(),l.scale(M,1),T("#d0353b",220,682,160,98,c?.39:s?.3:.2),c&&M>0&&S("#623038",249,655,5,5),T("#ffd59a",185,627,112,37,.16),T("#ffbe95",226,640,71,12,.27),t||!c&&f%4===0)for(let I=0;I<19;I++){let H=92+194*Nh($a(712*I+M*18)),_=655+38*ia(69*I+M*19)+11*$a(I*4);S(p+"8a",H,_,1.8+I%3,2.5+I%2)}T("#672036",155,514,182,132,.34),T(p,160,527,113,74,.49),T("#fdb078",175,593,115,25,.44),l.translate((c?175:163)+(f%4-2)*3,558+(r?5:c?19:0)),l.scale(a?1.07:c?1.03:s?1:.91,r?.69:c?.745:a?1.16:s?1.04:.83),l.rotate((t?-.023:c?-.115:(f%7-3)*.033)+(r?.09:0));let E="#291525";if(w)y(E,"M-92 17 Q-15 44 97 2 L116 -5 Q54 55 -92 17"),y(p,"M-76 -5 Q-30 13 56 -7 Q0 18 -76 -5");else{let I="M-93 13 C-57 -64 42 -66 99 -23 C79 36 -8 64 -93 13";l.save(),l.clip(new Path2D(I)),l.fillStyle=v(-44,29,"#9c6c75","#f6e1d3","#fff7da"),l.fillRect(-130,-80,260,160),l.translate(-4,t?-1:c?2:6),S("#211325",0,0,49,53);let H=t?"#177780":o;S(v(-43,46,"#171023","#201629",H,d(H,"#ffdd69",.6)),0,0,43,48);for(let _=0;_<15;_++){let P=.32+_*.17;S("#ffe8a049",35*ia(P),39*$a(P),1.6,3)}S("#180f22",0,-4,26,32),T("#fcffe7",-13*M,-15,21,19,.55),S("#fff8e5",-15*M,-15,c?6:9,c?6:9),S("#fff3d4",23*M,17,4,4),l.restore(),y(E,s?"M-96 17 C-57 -74 30 -63 89 -37 Q102 -32 117 -44 L106 -24 L119 -30 L84 -1 L96 -21 C42 -55 -51 -57 -96 17":"M-96 17 C-56 -72 26 -68 110 -35 L87 -7 L95 -22 Q-19 -78 -96 17"),y("#532034","M-52 32 Q38 61 93 -13 Q48 60 -52 32"),y(p+"b5","M-81 -24 Q-31 -86 55 -66 Q-27 -81 -81 -24")}l.restore(),l.save(),l.scale(M,1),l.translate(171,444+(M>0&&t?-14:0)+7*$a(f+3*M)),l.rotate(c?.18:t?.036:r?.12:.055*ia(f)),l.scale(c?.842:.99,c?.74:s?.89:1.53),y(x,"M-110 -2 Q-102 -12 -94 -13 C-23 -34 35 -46 113 9 C29 -25 2 -8 -87 6 L-99 3 L-106 5Z"),r&&(y(p+"aa","M84 141 Q119 132 129 112 Q119 139 84 141"),y(p+"99","M-89 168 Q-29 191 6 172 Q-24 196 -89 168")),l.restore()}if(T("#c3342d",0,709,86,49,.35),T("#ffebbe",-8,696,28,15,.63),y(p+"cf","M-49 723 Q-37 715 -15 733 Q-43 728 -49 723 M14 733 Q46 713 49 725 L35 723 Z"),T("#712234",0,749,43,21,.22),l.save(),l.translate(1,838+f%3*5),l.scale(s?.96:1.13,1),l.rotate(t?-.061:f%2?.038:-.022),c&&(l.rotate(-.064),l.scale(.91,1.21)),t||!c&&f%3===1?(y(g,"M-129 -26 Q-79 -15 -8 -13 Q33 -22 121 -28 Q-8 79 -129 -26"),y("#60172a","M-132 -31 Q-63 -3 127 -31 Q4 46 -132 -31"),y("#fff4dc","M-94 -16 Q-39 -4 91 -20 Q4 24 -94 -16")):(y(g,"M-105 -12 Q-31 -19 -2 -13 Q27 -22 110 -18 Q17 6 -105 -12"),y(g,"M-84 0 Q0 48 79 -6 Q6 15 -84 0"),y("#622131","M-112 -18 Q-53 8 0 -1 Q21 4 117 -23 Q26 24 -112 -18")),T("#ffdeab",6,21,43,7,.53),T(p,-114,-20,14,15,.46),T(p,112,-24,14,15,.45),l.restore(),!s&&!a&&(r||i.job==="gardener"||f%3===2)){let M=d(n,"#2a1320",.46);if(y(M+"bb","M-420 534 Q-333 609 -302 709 Q-250 824 -164 843 Q-116 865 -75 916 L-29 927 L-24 909 L25 910 L36 925 Q151 882 166 840 Q301 760 314 669 L434 491 L480 1080 L-500 1080Z"),r||f%2||i.job==="gardener")for(let E of[-1,1])l.save(),l.scale(E,1),y(M,"M2 791 Q79 759 169 862 Q100 817 39 815 Q23 811 2 791"),l.restore()}}let b=new Li(h);return b.colorSpace=In,b.anisotropy=4,b}function Dd(i,t){let{female:e,hero:n,skin:s,elder:r,seed:a}=t,o=!n&&e&&(t.job==="trader"||a%3===0),f=(o?1.025:e?.976:1.052)*(1+.013*(a%5-2)),c=o?.043:e?0:r?.053:.044,h=[[4,.016,.046,-.09],[35,.19,.164,-.219],[103,.302,.27,-.365],[193,.378,.365,-.454],[329,.414,.41,-.483],[453,.407,.42,-.483],[511,.403,.414,-.474],[554,.397,.408,-.46],[601,.39,.408,-.444],[648,.383,.415,-.417],[680,.376,.415,-.382],[705,.37,.413,-.359],[720,.365,.412,-.342],[742,.355,.409,-.303],[768,.349,.406,-.263],[804,.335,.404,-.218],[842,.31+c*.3,.399,-.183],[891,.276+c*.5,.387,-.111],[938,.226+c*.81,.369,-.042],[984,.164+c,.352,.062],[1023,.082+c,.32,.16],[1041,.002,.253,.25]];i.part("face","head");let u=n?72:t.plain?26:40,l=([d,p,g,x],m)=>{let y=2*Al*(m/u-.5),T=Math.sign(y)*Al*(Nh(y)/Al)**1.34,v=f*p*$a(T),S=6.28-.001*d+(o?265e-6*C6(0,d-854):0),b=(A,M,E,I)=>A6(-(((Nh(v)-A)/E)**2+((d-M)/I)**2)),w=(g+x)*.5+(g-x)*.5*ia(T);return ia(T)>0&&(w+=(o?.04:.02)*b(.205,647,.121,87)-.014*b(.161,551,.09,63)+.012*b(.127,468,.116,50)+.018*b(0,832,.117,55),w+=(o?.049:e?.064:.078)*b(0,696,.061,54)+.047*b(0,604,.043,126)+.018*b(.047,713,.021,25),w-=.008*b(0,903,.088,23)),[v,S,w,.5+(ia(T)>0?v:v<0?-.472:.472),1-d/1080]};for(let d=1;d<h.length;d++)for(let p=0;p<u;p++){let g=(x,m)=>l(h[x],m);i.quad(g(d-1,p),g(d,p),g(d,p+1),g(d-1,p+1),"#ffffff")}return R6(t)}var{PI:Nn,sin:Kt,cos:Me,abs:Cl,sqrt:Kx,max:kd,min:t7,pow:Rl}=Math,Ge=2*Nn,js="#d88937",br="#ffe09a";var eo="#ae1636",Fh="#152547",zh="#0c8289";function as(i,t){return new Et(i).multiplyScalar(t)}function Ud(i,t,e,n,s){let r=1-s;return i.map((a,o)=>r**3*a+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function Nd(i,t){let{hero:e,skin:n,hair:s,female:r,elder:a,seed:o,rugged:f,job:c,east:h}=t,u=["plume","grove","gem","moss","reef"].includes(t.kind),l=!e&&r&&(c==="trader"||o%3===0),d=(l?1.025:r?.976:1.052)*(1+.013*(o%5-2)),p=yr(s,"#190f22",.31),g=yr(s,a?"#fff4e0":"#f09a63",e?.16:.083),x=!u&&(c==="gardener"||c==="sailor"&&h),m=!x&&!u&&r&&!e&&(h||o%2===1),y=e||o%2?1:-1,T=_=>i.part(_,"head");function v(_,P,D,z){let V;for(let N=0;N<=P;N++){let k=N/P,R=[];for(let B=0;B<=_;B++){let U=B/_;if(R.push([D(U,k),z(U,k)]),V&&B){let L=[V[B-1],V[B],R[B],R[B-1]];i.quad(...L.map(C=>C[0]),L.map(C=>C[1]))}}V=R}}let S=(_,P,D,z,V,N,k,R=12,B=7)=>v(R,B,(U,L)=>[_+z*Kt(Nn*L)*Kt(Ge*U),P-V*Me(Nn*L),D+N*Kt(Nn*L)*Me(Ge*U)],(U,L)=>as(k,.55+.65*L));function b(_,P,D,z=10,V=5){let N,k;for(let R=0;R<=z;R++){let B=R/z,U=new at(..._(B)),L=typeof P=="function"?P(B):P,C=new at(..._(B+1e-4)).sub(new at(..._(B-1e-4))).normalize();k||(k=Cl(C.y)<.93?new at(0,1,0):new at(1,0,0));let O=C.clone().cross(k).normalize();k=O.clone().cross(C).normalize();let X=Array.from({length:V},(Q,Z)=>U.clone().addScaledVector(O,L*Me(Z*Ge/V)).addScaledVector(k,L*Kt(Z*Ge/V)).toArray());if(N)for(let Q=0;Q<V;Q++){let Z=(Q+1)%V;i.quad(N[Q],X[Q],X[Z],N[Z],D)}N=X}}function w(_,P,D,z,V,N,k=p,R=.54,B=0){let U=X=>Ud(_,P,D,z,X),L=e?10:6,C=e?12:t.plain?5:7,O=[];for(let X=0;X<=C;X++){let Q=X/C,Z=new at(...U(Q+1e-4)).sub(new at(...U(Q-1e-4))).normalize(),J=new at(...N).cross(Z).normalize().applyAxisAngle(Z,B*(Q-.3)),F=Z.clone().cross(J).normalize(),$=V*(.71+.33*Kt(Nn*Q))*Rl(1-Q**2,.87);O.push([new at(...U(Q)),J,F,$])}v(L,C,(X,Q)=>{let[Z,J,F,$]=O[Math.round(Q*C)];return Z.clone().addScaledVector(J,$*Kt(Ge*X)).addScaledVector(F,$*R*Me(Ge*X)).toArray()},(X,Q)=>{let Z=kd(0,Me(Ge*(X-.033))),J=Rl(kd(0,Me((Q-.414-.095*Kt(Ge*X))*7)),12);return as(yr(k,g,Z*(.088+.44*J+.17*Rl(Kt(3*Nn*X),6))),(.72+.46*Z)*(.66+.4*Kt(Q*Nn)))})}for(let _ of[-1,1]){T("skin");let P=_*.392*d;if(S(P,5.61,.012,.077,.126,.091,n,9,6),S(P+_*.036,5.614,.058,.037,.087,.053,yr(n,"#9c3938",.41),8,5),e||r||c==="sailor"){T("metal");let D=P+_*.048;S(D,5.518,.076,.037,.039,.043,br,8,4),b(z=>[D+.053*Me(z*Ge),5.445+.082*Kt(z*Ge),.085+.025*Me(z*Ge)],.01,js,12,4),S(D,5.345,.082,.032,.058,.032,e?zh:eo,7,4)}}T("hair"),v(e?40:24,10,(_,P)=>{let D=_*Ge,z=Me(D),V=1.77-.79*z+.14*Kt(3*D),N=.015+P*V;return[.477*d*Kt(D)*Kt(N),5.756+.581*Me(N),-.044+.55*Me(D)*Kt(N)]},(_,P)=>as(p,.7+.46*Kt(P*Nn)+.15*Kt(28*Ge*_+4*P)));let M=e||r&&!m&&!x&&!u,E=e?17:t.plain?7:11;for(let _=0;_<E;_++){let P=1.266+(Ge-2.532)*_/(E-1),D=Kt(P),z=Me(P),V=Kt(4.24*_+o),N=M?.46+.113*V+.055*Me(P*3):m?.033:r?.094:-.176+.076*V,k=[.269*D,6.127,.263*z-.056],R=(r?.533:.48)*d;w(k,[R*D,5.765,.61*z-.036],[R*D+.042*V,5.47-N*.63,.556*z-.113],[(.371+N*.24*V)*D+.19*V*N,5.442-N,.53*z-.14-.216*N+.053*V],(e?.135:.154)*d,[D,0,z],_%4===1?s:p,.61,.41*V)}for(let _ of[-1,1]){let P=M?.173+_*.093:r?.12:0;w([_*.293,6.117,.209],[_*.47,5.91,.225],[_*.344,5.63,.238],[_*(.342+.034*y),5.567-P,.298],r?.096:.074,[_*.75,0,.68],s,.59,_*.59),r&&w([_*.398,5.937,.209],[_*.451,5.767,.143],[_*.394,5.59,.168],[_*.493,5.51-P,.265],.037,[_*.8,0,.6],p,.58,_*.7)}if(e){for(let _ of[-1,1])for(let P=0;P<5;P++){let D=_*(.365+.014*P),z=.056-.083*P;w([D,5.983,z],[D+_*.101,5.718,z-.031],[D+_*.025,5.263,z-.032],[D+_*(.13+.051*P),5.195+.053*Kt(P*2.51),z-.171],.067,[_,.06,.46],P===2?g:s,.67,_*.964)}for(let _=0;_<8;_++){T(_===6?"metal":"hair");let P=5.741-_*.082,D=-.41-.028*Kt(_*.8);S(D,P,.247,.043,.065,.043,_===6?br:_%2?p:s,8,5)}T("metal"),S(-.394,5.084,.254,.035,.083,.031,zh,9,5),T("hair")}let I=_=>[_[0]*y,_[1],_[2]];function H(_,P,D,z,V,N=p){w(...[_,P,D,z].map(I),V,[0,.18,1],N,.52,-.33*y)}if(l)for(let _=-5;_<=5;_++){let P=_*.207,D=Kt(P),z=Me(P),V=Kt(_*1.63);_===-3||_===2||w([.126*D,6.232,.127*z],[.43*D-.065,6.183,.522*z],[.482*D+.023,5.992,.48*z],[.449*D-.041,5.927-.09*D*D+.045*V,.435*z],_===3||_===-2?.135:.098,[D,.119,z],_%3?p:s,.618,.267*V)}else{let _=e?.005:x?.03:0;H([.136,6.18,.219],[.086,6.035,.482],[-.228,6.09,.55],[-.377,5.72+_,.259],.136,s),H([.11,6.153,.26],[.164,5.945,.484],[-.063,5.952,.524],[-.292,5.85+_,.336],.098),H([.172,6.137,.247],[.123,5.966,.427],[.31,5.992,.403],[.407,5.783+_,.18],.121,s),x||(H([.098,6.205,.126],[-.031,6.186,.423],[-.356,6.135,.421],[-.464,5.76,.085],.13),H([.084,6.146,.28],[.19,6.032,.477],[.155,5.975,.473],[.053,5.855,.434],.046,s))}if(m){S(-.044,6.348,-.309,.301,.286,.292,p,18,10);for(let _=0;_<7;_++){let P=_*Ge/7,D=Kt(P),z=Me(P);w([0,6.19,-.32],[.45*D,6.26,.45*z-.32],[.383*D,6.688,.383*z-.32],[0,6.592,-.29],.159,[D,0,z],_%2?s:p,.53,1.35)}T("silk"),S(-.006,6.204,-.314,.351,.086,.355,eo,18,6),T("metal"),b(_=>[-.61+_*1.16,6.37-_*.244,-.29],.018,js,2);for(let _=0;_<3;_++){let P=-.445+_*.06,D=6.143;b(z=>[P,D-z*(.284+.1*Kt(_*4)),.101],.006,br,2,4),S(P,D-.29-.1*Kt(_*4),.101,.023,.048,.023,js,6,4)}for(let _=0;_<3;_++){let P=-.355-.126*_,D=6.084+.142*_,z=.156-.123*_;T("silk");for(let V=0;V<5;V++){let N=V*Ge/5+_;S(P+.074*Me(N),D+.084*Kt(N),z,.069,.071,.042,_===1?"#ffcfb8":"#e13745",7,4)}T("metal"),S(P,D,z+.039,.046,.044,.045,br,8,4)}}if(!r&&!t.youth&&(a||c==="gardener"||o%3===2)){T("hair");let _=yr(s,"#361926",.62);for(let P=-4;P<=4;P++){let D=P*.21,z=Kt(D),V=Me(D);w([.295*z,5.39,.355*V],[.31*z,5.34,.383*V],[.195*z,5.24,.347*V],[.21*z,5.181+.111*z*z+.012*Me(P*2),.218*V],.061,[z,0,V],_,.59,.21*P)}for(let P of[-1,1])w([P*.012,5.491,.407],[P*.051,5.505,.449],[P*.131,5.468,.413],[P*.165,5.427,.379],.034,[0,0,1],_,.56,.119*P)}if(x){T("suede");let _=(P,D)=>{let z=Ge*P,V=.012+.96*D;return[V*Kt(z),6.646-.68*D+.081*Me(z)*D+.012*Me(z*11)*D,V*Me(z)]};v(44,9,_,(P,D)=>as(D<.16?js:"#e6b358",.891+.135*Kt(18*Nn*P)+.21*Me(9*Nn*D)));for(let[P,D,z]of[[1,"#74351f",.023],[.953,"#ffe096",.012],[.57,"#843028",.036],[.52,eo,.024]])b(V=>_(V,P),z,D,38,5)}if(!e&&!u&&!x&&!m&&(t.draped||f||c==="watch"||c==="sailor")){T("silk");let _=c==="watch"?Fh:f?"#803941":c==="sailor"?eo:"#c3965c";v(24,9,(P,D)=>{let z=Ge*P,V=.513+.049*Kt(D*Nn)+.018*Me(22*D+z*2)-.479*D**5;return[Kt(z)*V,5.946+.524*D+.046*Kt(z*2)*(1-D),Me(z)*V*1.094-.036]},(P,D)=>as(_,.765+.375*Kt(22*Ge*P/12+22*D)+.26*D)),T("metal"),S(0,6.031,.516,.094,.102,.036,js,9,5),S(0,6.034,.543,.056,.076,.021,c==="watch"?eo:zh,8,4)}e&&P6(i,T,v,b,S)}function P6(i,t,e,n,s){let r=(h,u,l)=>[h,u-.104*h+.036*l,l],a=(h,u)=>{let l=Ge*h,d=.546+.029*Kt(u*Nn)-.074*u-.442*u**11;return r(d*Kt(l),6.008+.535*u,d*1.082*Me(l)-.046)};t("suede"),e(54,11,a,(h,u)=>as(Fh,.57+.63*u+.135*Kt(6*Ge*h))),t("silk"),e(54,5,(h,u)=>{let l=h*Ge,d=.558+.027*Kt(u*Nn);return r(d*Kt(l),5.983+.216*u+.02*Kt(l*3+2*u),1.109*d*Me(l)-.038)},(h,u)=>as(eo,.55+.39*u+.24*Kt(10*u+Kt(h*Ge*3))));let o=(h,u,l=0)=>{let d=h*Ge,p=.5+.5*Me(3*d),g=Me(d),x=(1-p)**1.22,m=.23+.54*x,y=.135+.375*x,T=.507+m*Kt(u*1.72)+.091*Kt(Nn*u),v=.541+y*Kt(u*1.76)+.088*Kt(Nn*u),S=.48+.201*g+.07*Kt(3*d);return r((T+l)*Kt(d),6.036-.164*Kt(u*Nn)+u*u*(p*S-.044)+l*.4,(v+l)*g-.048)};t("leather"),e(84,10,o,(h,u)=>as(u<.24?"#481e2d":Fh,.58+.54*u+.24*Me(3*Ge*h))),t("metal");for(let[h,u,l]of[[1,.029,br],[.945,.012,js],[.91,.008,js]])n(d=>o(d,h,.009),u,l,100,6);for(let h=0;h<68;h++){let u=h/68;if(Me(Ge*3*u)<-.45||Cl(Kt(Ge*u))<.19)continue;let l=o(u,.864,.012);s(...l,.012,.016,.012,br,5,3)}function f(h,u,l,d){t("metal"),s(h,u,l,.203*d,.212*d,.058*d,js,22,8),s(h,u,l+.016*d,.187*d,.193*d,.056*d,"#0b4656",22,8);for(let p=0;p<8;p++){let g=p*Nn/4-.086,x=p%2?.131:.239,m=[h+d*x*Kt(g),u+d*x*Me(g),l+.083*d],y=[h,u,l+.124*d];for(let T of[-1,1]){let v=g+T*.671;i.tri(m,y,[h+d*.063*Kt(v),u+d*.063*Me(v),l+.078*d],T>0?br:js)}}s(h,u,l+.132*d,.049*d,.049*d,.031*d,eo,10,7)}f(0,6.343,.67,.936);function c(h,u,l,d,p,g,x,m){let y=v=>Ud(h,u,l,d,v),T=(v,S)=>{let[b,w,A]=y(v),M=p*(.025+Cl(Kt(Nn*v))**.62)*S;return[b+M*Me(m),w+M*Kt(m)+.04*S*S,A-.062*S*S+.027*Kt(8*v)]};t("silk");for(let v of[-1,1])for(let S=0;S<31;S++){let b=S/31,w=(S+1)/31,A=.998-.54*Rl(Cl(Me(S*2.1+v)),9),M=(I,H)=>T(I*(1-.106*H),v*H),E=yr(g,x,b**1.3);i.quad(M(b,0),M(w,0),M(w,1),M(b,A),[as(E,1.25),E,as(E,.74),as(E,S%3?.89:.58)])}t("metal"),n(v=>{let S=T(v,0);return S[2]+=.01,S},v=>.018*(1-v)+.002,br,24,5)}c([-.66,6.233,.245],[-.825,6.846,.28],[-1.125,6.98,.36],[-1.631,6.802,.064],.116,"#7b1343","#f64b3e",-.65),c([-.663,6.187,.238],[-.578,7.09,.081],[-1.02,7.43,.164],[-1.566,7.08,-.09],.188,"#074564","#3cdccc",-.86),f(-.66,6.248,.348,.63)}var{PI:I6,sin:si,cos:Ys,abs:Ll,max:Oh,min:Od,acos:zd,atan2:Dl,hypot:Qa,floor:L6}=Math,D6=I6*2,sa=i=>Oh(0,Od(1,i));function ri(i,t,e){let n=sa((e-i)/(t-i));return n*n*(3-2*n)}var Bd=.754,Fd=Bd*(3.08-.296),Vd=1.341,Hd=(i,t,e,n)=>t==="stride"?i+(n?Fd*sa((i-.296)/2.784):Fd):t==="reach"&&e?i-Vd*sa((4.52-i)/1.47):i;function k6(i,t){if(t!=="reach"&&t!=="stride")return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let a=e.getY(r),o=s[r],f=o.startsWith("arm")||o.startsWith("hand"),c=o.startsWith("leg");e.setY(r,Hd(a,t,f,c));let h=t==="stride"&&c&&a>.296&&a<3.08?1+Bd:t==="reach"&&f&&a>3.05&&a<4.52?1+Vd/1.47:1;if(h!==1){let u=n.getX(r),l=n.getY(r)/h,d=n.getZ(r),p=1/(Qa(u,l,d)||1);n.setXYZ(r,u*p,l*p,d*p)}}}function U6(i,t){let e={},n=[];function s(c,h,u,l,d){let p=e[c]=new Gr;p.name=c;let g=c.startsWith("forearm")||c.startsWith("hand"),x=c.startsWith("shin")||c.startsWith("foot");return p.userData.anchor=new at(u,Hd(l,t,g,x),d),p.position.copy(p.userData.anchor),h&&p.position.sub(h.userData.anchor),(h||i).add(p),p.userData.index=n.length,n.push(p),p}let r=s("hips",null,0,3.08,0),a=s("chest",r,0,3.48,0);s("head",a,0,5.21,0);let o=s("scarf",a,-.36,4.99,-.28);s("tip",o,-.95,4.62,-1.27);for(let c of[-1,1]){let h=c<0?"-":"+",u=s("thigh"+h,r,c*.335,3.08,0),l=s("shin"+h,u,c*.35,1.668,.07);s("foot"+h,l,c*.36,.296,0);let d=s("upper"+h,a,c*.755,4.765,0),p=s("forearm"+h,d,c*.951,3.853,-.06);s("hand"+h,p,c*1.035,3.05,.122)}i.updateMatrixWorld(!0);let f=new Oo(n);return i.bind(f),i.geometry.addEventListener("dispose",()=>f.dispose()),e}function N6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,a=new Uint16Array(4*r),o=new Float32Array(4*r),f=0;function c(h,u,l){a[f]=t[h].userData.index,o[f++]=1-l,l>0&&(a[f]=t[u].userData.index,o[f++]=l)}for(let h=0;h<r;h++){f=h*4;let u=s.getX(h),l=s.getY(h),d=s.getZ(h),p=u<0?"-":"+",g=n[h]||(l>5.19?"head":Ll(u)>.761&&l>2.43?"arm"+p:l<2.96?"leg"+p:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",ri(4.96,5.39,l));break;case"torso":c("hips","chest",ri(3.19,4.01,l));break;case"scarf":d>-.93?c("chest","scarf",ri(-.29,-.93,d)):c("scarf","tip",ri(-.95,-1.97,d));break;case"arm-":case"arm+":{let x=g[3];if(l>4.35){let m=ri(.492,.81,Ll(u))*ri(5.1,4.58,l);c("chest","upper"+x,Oh(m,ri(4.78,4.4,l)))}else l>3.45?c("upper"+x,"forearm"+x,ri(4.12,3.59,l)):c("forearm"+x,"hand"+x,ri(3.19,2.945,l));break}case"leg-":case"leg+":{let x=g[3];l>2.19?c("hips","thigh"+x,ri(3.25,2.72,l)):l>.82?c("thigh"+x,"shin"+x,ri(1.95,1.386,l)):c("shin"+x,"foot"+x,ri(.52,.214,l));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||p),ri(3.17,2.55,l));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new hr(a,4)),i.setAttribute("skinWeight",new $t(o,4)),k6(i,e),delete i.userData.bones}var z6=[[0,1.265,0,-.212,-4.96],[.119,.675,0,0,-4.96],[.424,-.838,0,0,-4.96],[.553,-1.478,0,.586,-4.96],[.626,-1.587,.138,.735,1.28],[.748,-.634,.251,.506,12],[.86,.673,.155,-.029,8.9],[.968,1.323,.078,-.248,0],[1,1.265,0,-.212,-4.96]],F6=[[0,1.126,0,-.126,-19.3],[.054,.084,0,0,-19.3],[.104,-.881,0,.158,-19.3],[.14,-1.576,0,.57,-19.3],[.206,-2.315,.657,.937,0],[.31,-2.254,.976,1.26,5.85],[.46,-.912,.82,.88,9.62],[.62,.675,.579,.326,6.18],[.764,1.371,.462,-.181,2.8],[.927,1.616,.181,-.254,0],[.972,1.501,.098,-.235,-7.83],[1,1.126,0,-.126,-19.3]];function O6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],a=r[0]-s[0],o=(i-s[0])/a,f=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*f+o*(1-o)*a*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*f,e.pitch=s[3]+(r[3]-s[3])*f}var B6=new at(1,0,0),V6=new at(0,0,1),Pl=new at,H6=new ye,Il=new ye;function G6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:Qa(t.y,t.z),lowLen:Qa(e.y,e.z),highAngle:Dl(t.z,-t.y),lowAngle:Dl(-e.z,-e.y)}}function W6(i,t,e,n,s,r,a){let{upLen:o,lowLen:f,highAngle:c,lowAngle:h}=a,u=i["thigh"+t],l=i["shin"+t],d=i["foot"+t],p=n.pitch*s,g=.292*Ys(p)+(p>0?.452:-.184)*si(p)+n.lift*s;Pl.copy(u.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let x=e*(.36-r*s)-Pl.x-.025*e,m=p>0?.452:-.184,y=Pl.y-g,T=n.z*s-Pl.z+.292*si(p)+m*(1-Ys(p)),v=Od(o+f-2e-4,Qa(x,y,T)),S=Dl(x,y),b=Dl(-T,Qa(x,y)),w=b-zd((o*o+v*v-f*f)/(2*o*v))+c,A=b+zd((f*f+v*v-o*o)/(2*f*v))-h;Il.setFromAxisAngle(V6,S).multiply(H6.setFromAxisAngle(B6,w)),u.quaternion.copy(i.hips.quaternion).invert().multiply(Il),l.rotation.x=A-w,Il.multiply(l.quaternion),d.rotation.set(p,e*(.119-.065*s),0,"YXZ"),d.quaternion.premultiply(Il.invert())}function Gd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,a=n?.087:e.job==="trader"?.012:.067,o=new qt,f=new Fo(i,t);o.add(f);let c=U6(f,e.kind),h=G6(c),u=e.kind==="reach",l=e.kind==="stride";N6(i,c,e.kind),i.computeBoundingSphere(),f.boundingSphere=i.boundingSphere.clone(),f.boundingSphere.radius+=1.42;let{hips:d,chest:p,head:g,scarf:x,tip:m}=c,y={},T=o.userData;T.bones=c,T.stepScale=l?1.42:1,T.ground=0,T.trade=e.job,T.stride={value:0},T.gesture={value:0};let v=0;T.blink={get value(){return v},set value(A){v=sa(A),t.userData.lids&&(t.userData.lids.value=v),f.morphTargetInfluences&&(f.morphTargetInfluences[0]=v)}};let S=s%2?1:-1,b=n?0:s*1.413;function w(A,M,E){let I=M/D6,H=I-L6(I),_=1-E,P=si(A*2.43+b),D=si(A*.97+b),z=Ys(M+(n?1.354:-.068)),V=si(M),N=E*si(M+(n?1.14:.055)),k=n?.275+.125*Ys(M*2-.926):.171+.091*Ys(M*2-.511);d.position.set(.054*N+.037*_*S,d.userData.anchor.y-.024*_-k*E*(l?1.24:1),0),d.rotation.set(0,(n?.15:.115)*E*z,.038*N+.019*_*S,"YXZ"),p.rotation.set((n?.158:.032)*E+(r?.07:0)+.012*P,-(n?.393:.318)*E*z+_*(.092*S+.031*D),-.072*N-.024*_*S,"YXZ"),g.rotation.set(-(n?.126:.03)*E-.014*P+.023*Ys(A*1.27+b),(n?.174:.156)*E*z+_*(.121*D-.052*S),.032*N+.025*_*si(A*1.6+b),"YXZ");let R=(n?M:A*6)+b;x.rotation.set(.047*si(A*2.2+b)+E*(.224+.068*si(R)),.066*Ys(A*2.81)+E*.14*V,-.072*si(A*2.52)),m.rotation.set(.119*si(A*2.6-.82)+E*.226*si(R-.93),.077*si(A*2.33-.83)+E*.15*Ys(R),.061*D);for(let B of[-1,1]){let U=B<0?"-":"+";O6(B<0?H:(H+.5)%1,n?F6:z6,y),l&&(y.z*=T.stepScale,y.lift*=1.32),W6(c,U,B,y,E,a,h);let L=-B*E*Ys(M+(n?1.476:-.153))*(u?.672:1),C=B<0?sa(T.gesture.value/2.5):0,O=C*(2-C)*(u?.836:1),X=n?.955:.278,Q=(n?.817:.518)*L+(n?.346:.119)*E+.049*_,Z=n?.156*ri(.19,.84,L):0,J=u?Oh(e.job==="trader"?.061:.014,.021+.015*P+.03*E):.042+.031*P+.061*E;c["upper"+U].rotation.set(Q*(1-O)-1.13*O,-B*(.06+.134*E),B*(J+.146*O+Z),"ZXY"),c["forearm"+U].rotation.set(-.047*_-X*E+.182*L-1.018*O,B*.04*_,B*(.016+.04*O),"XYZ"),c["hand"+U].rotation.set(.084+.052*L+.121*C,-B*.138,B*(.046*_+.139*C*si(5.34*A+b)))}}return T.move=(A,M,E)=>{f.position.y=0,w(A,M,sa(E/.48))},T.tick=(A,M,E=0)=>{f.position.y=M?-.19*Ll(si(E)):0,T.blink.value=ri(.101,.009,Ll((A+b)%4.117-3.672)),w(A,E,M?1:0)},w(0,0,0),{group:o,legs:[new qt,new qt],arms:[new qt,new qt]}}function Wd(){return wd(i=>Bh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#f1a574",hair:"#492035",iris:"#1b9182",female:!0,rich:!0,look:3,quality:"ultra",...i}))}function Bh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:a,job:o,female:f}=i,c=Rd();Ld(c,i),Cd(c,i);let h=Dd(c,i);Nd(c,i),Ad(c,i);let u=c.finish(),l=Gd(u,Pd(h),i),d=l.group;if(d.userData.trade=o,!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:f?.949+.019*(r%3):1.012+.021*(r%4),g=a==="broad"?1.47:a==="slender"?.83:a==="dwarf"?1.29:f?.928:o==="gardener"?1.14:o==="watch"?1.17:1+.036*(r%5),x=a==="giant"?2.11:a==="dwarf"?.72:1;d.scale.set(g,1,Math.sqrt(g)).multiplyScalar(p*x),d.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:1)}return l}var Xd=[[214,147,84,214,145,91,257,134,76,258,138,64,168,149,87,168,147,94,123,147,84,123,145,91,129,167,72,79,138,64,80,134,76,92,163,53,89,193,53,127,194,75,168,169,76,168,195,79,208,167,72,210,194,75,245,163,52,248,193,53,265,160,23,271,192,22,267,158,-10,272,190,-12,265,156,-43,272,189,-46,244,155,-74,247,188,-79,210,154,-95,212,188,-101,168,154,-102,168,188,-109,127,154,-95,125,188,-101,93,155,-74,90,188,-79,72,156,-43,65,189,-47,69,158,-10,65,190,-12,72,160,23,66,192,22,61,129,31,62,119,49,63,114,63,58,92,31,59,87,49,61,128,-9,63,127,-48,58,90,-11,72,66,23,72,61,42,79,46,40,82,54,22,73,57,-11,63,68,-11,69,58,-47,58,90,-49,85,127,-84,123,127,-106,168,127,-112,214,127,-106,252,127,-84,274,127,-48,276,128,-9,276,129,31,275,119,48,274,114,63,278,87,49,279,92,31,279,90,-11,279,90,-49,258,90,-92,215,90,-118,168,90,-123,215,73,-121,257,72,-92,277,70,-48,273,68,-11,265,66,23,265,61,42,255,54,22,258,46,40,264,57,-11,268,58,-47,251,60,-89,212,62,-116,168,73,-125,168,62,-120,122,73,-121,124,62,-116,79,72,-92,86,60,-89,60,70,-48,79,90,-92,122,90,-118,270,98,119,270,95,132,277,70,123,277,73,106,253,119,132,253,116,142,212,129,147,212,127,154,210,125,183,250,115,177,268,95,174,246,118,212,208,125,210,168,127,210,168,127,184,168,129,156,168,131,149,129,125,210,127,125,183,125,127,154,125,129,147,84,119,132,84,116,142,67,98,119,87,115,177,91,118,212,107,120,236,135,124,235,101,111,245,75,102,215,69,95,174,67,95,132,60,73,106,60,70,123,68,46,98,59,72,170,65,82,218,96,94,254,134,117,253,168,125,235,202,124,235,168,118,254,132,103,268,95,65,261,64,49,221,60,41,168,65,41,118,71,28,118,72,32,96,67,27,168,72,36,221,101,47,255,131,72,278,132,52,268,168,104,270,168,73,281,168,53,270,206,72,278,205,52,268,205,103,268,203,117,253,230,120,236,236,111,245,241,94,254,242,65,261,236,47,255,265,36,221,273,49,221,270,27,168,272,82,218,262,102,215,278,72,170,277,41,168,266,28,118,272,41,118,269,46,98,265,32,96,124,24,22,81,24,21,85,1,15,129,1,16,168,24,22,168,1,16,213,24,22,208,1,16,255,24,21,252,1,15,82,24,-93,121,24,-122,125,1,-116,89,1,-89,168,1,-121,168,24,-127,212,1,-116,216,24,-122,248,1,-89,255,24,-93,264,1,-49,272,24,-50,261,1,-13,267,24,-10,271,50,-12,274,52,-51,256,55,-92,216,56,-121,168,57,-128,121,56,-121,81,55,-92,62,52,-51,65,24,-50,72,1,-49,70,24,-10,76,1,-13,66,50,-12,77,47,23,82,19,39,259,47,23,254,19,39,275,305,5,276,302,-35,260,301,-40,267,305,-2,275,309,45,260,308,36,251,312,79,238,310,68,212,314,102,206,312,89,168,315,107,168,313,96,125,314,102,131,312,89,86,312,79,99,310,68,62,309,45,77,308,36,62,305,5,70,305,-2,61,302,-35,77,301,-40,86,298,-71,99,299,-71,123,296,-94,131,297,-93,168,294,-107,169,296,-100,214,296,-94,206,297,-93,251,298,-71,238,299,-71,291,194,-3,291,193,-46,289,284,-43,289,287,1,261,281,-83,262,193,-88,220,279,-108,220,193,-116,168,192,-126,168,278,-122,117,193,-116,117,279,-108,75,193,-88,76,281,-83,46,193,-47,48,284,-43,46,194,-3,48,287,1,49,290,45,47,195,41,74,196,81,76,293,84,119,295,110,120,197,108,168,295,115,168,197,114,217,197,108,218,295,110,261,293,84,263,196,81,290,195,41,288,290,45,51,187,-43,51,187,-4,79,186,-80,119,187,-105,168,186,-114,218,187,-104,258,186,-80,286,187,-42,286,187,-4,285,188,35,259,189,71,215,189,95,168,190,100,122,189,95,78,188,71,52,188,35,131,1,-78,126,1,-44,168,1,-77,205,1,-78,211,1,-44,168,1,-44,126,1,-11,168,1,-10,211,1,-11,279,22,169,274,24,118,272,30,222,244,39,261,208,44,277,168,44,279,129,44,277,93,39,261,65,30,222,58,22,169,62,24,118,168,5,97,218,5,97,219,0,122,265,0,123,259,6,96,268,2,173,220,2,172,262,8,223,168,0,122,119,5,97,118,0,122,77,6,96,71,0,123,117,2,172,69,2,173,168,2,172,218,8,221,239,16,257,210,18,264,168,18,267,168,8,221,119,8,221,75,8,223,97,16,257,127,18,264,214,18,41,168,18,41,123,18,41,49,74,100,58,46,91,62,34,89,56,102,114,78,127,128,123,138,143,168,141,145,61,57,47,49,85,56,68,45,46,121,151,99,168,154,102,216,151,99,263,138,84,120,-2,88,73,2,87,168,-2,89,217,-2,88,264,2,87,54,114,70,74,138,84,215,8,45,168,8,45,122,8,45,76,13,44,284,114,70,288,85,56,281,102,114,287,74,100,259,127,128,215,138,143,269,45,46,260,13,44,276,57,47,275,34,89,279,46,91,250,417,81,273,417,44,273,461,44,250,373,81,275,461,0,274,417,0,273,373,44,242,329,73,208,329,96,213,373,104,213,417,104,250,461,81,250,507,42,252,507,0,214,529,45,240,497,71,211,507,81,213,461,104,168,417,104,168,373,104,168,329,104,265,329,39,274,373,0,273,329,-1,265,329,-41,273,373,-44,273,417,-44,273,461,-44,250,507,-42,215,529,0,168,529,0,168,529,45,168,507,81,168,461,104,124,417,104,124,373,104,128,329,96,94,329,73,88,373,81,72,329,39,64,329,-1,65,373,44,88,417,81,124,461,104,127,507,81,124,529,45,123,529,0,124,529,-45,168,529,-45,214,529,-45,211,507,-81,240,497,-71,250,461,-81,250,417,-81,213,461,-104,168,507,-81,127,507,-81,168,461,-104,214,417,-106,250,373,-81,243,329,-75,209,329,-97,215,373,-107,168,417,-108,124,461,-104,98,497,-71,88,507,-42,88,461,-81,123,417,-106,168,373,-108,169,329,-106,129,329,-98,95,329,-75,72,329,-41,63,373,0,65,373,-44,88,373,-81,122,373,-107,88,417,-81,65,417,-44,63,417,0,65,417,44,88,461,81,64,461,44,63,461,0,64,461,-44,86,507,0,88,507,42,98,497,71],[0,1,2,0,2,3,1,0,4,1,4,5,5,4,6,5,6,7,6,4,8,6,8,9,6,9,7,7,9,10,9,8,11,11,8,12,12,8,13,13,8,14,14,8,4,13,14,15,14,4,16,14,16,15,16,4,0,15,16,17,16,0,18,16,18,17,17,18,19,19,18,20,19,20,21,21,20,22,21,22,23,23,22,24,23,24,25,25,24,26,25,26,27,27,26,28,27,28,29,29,28,30,29,30,31,31,30,32,31,32,33,33,32,34,33,34,35,35,34,36,35,36,37,37,36,38,37,38,39,39,38,40,39,40,41,41,40,11,41,11,12,11,40,42,42,40,38,11,42,9,9,42,43,9,43,10,10,43,44,44,43,45,45,43,42,44,45,46,45,42,47,47,42,38,47,38,36,47,36,48,48,36,34,47,48,49,47,49,45,45,49,50,45,50,46,46,50,51,51,50,52,52,50,53,53,50,54,54,50,55,55,50,49,54,55,56,55,49,57,57,49,48,57,48,58,58,48,34,58,34,59,59,34,32,59,32,30,59,30,60,60,30,28,60,28,61,61,28,62,62,28,26,62,26,24,62,24,63,63,24,22,63,22,64,64,22,20,64,20,65,65,20,3,3,20,18,3,18,0,65,3,66,66,3,67,67,3,2,66,67,68,66,68,69,66,69,65,65,69,70,65,70,64,64,70,71,64,71,63,63,71,72,63,72,62,62,72,73,62,73,61,61,73,60,60,73,74,74,73,75,75,73,72,75,72,76,76,72,71,76,71,77,77,71,78,78,71,70,78,70,79,79,70,69,79,69,80,80,69,68,79,80,81,79,81,78,81,80,82,78,81,83,78,83,77,77,83,84,77,84,76,76,84,85,76,85,75,75,85,86,75,86,87,87,86,88,75,87,74,87,88,89,89,88,90,89,90,91,91,90,92,91,92,93,93,92,56,93,56,55,93,55,57,93,57,94,93,94,91,94,57,58,94,58,59,94,59,95,94,95,91,91,95,89,89,95,87,87,95,74,74,95,60,60,95,59,96,97,98,96,98,99,97,96,100,97,100,101,101,100,102,101,102,103,101,103,104,101,104,105,101,105,97,97,105,106,97,106,98,106,105,107,107,105,108,108,105,104,108,104,109,109,104,110,110,104,103,110,103,111,111,103,112,112,103,102,109,110,113,113,110,114,114,110,111,114,111,115,115,111,116,116,111,112,115,116,117,115,117,118,118,117,119,115,118,120,115,120,114,114,120,121,114,121,113,113,121,122,113,122,123,113,123,109,123,122,124,124,122,121,124,121,125,125,121,120,125,120,126,126,120,118,126,118,127,127,118,119,127,119,128,127,128,129,129,128,130,127,129,131,127,131,126,126,131,132,126,132,125,125,132,133,125,133,124,124,133,134,124,134,123,123,134,135,123,135,109,109,135,108,108,135,136,108,136,107,136,135,137,137,135,134,137,134,138,138,134,133,138,133,139,139,133,132,139,132,140,140,132,131,140,131,141,141,131,129,141,129,142,142,129,130,142,130,143,143,130,144,142,143,145,142,145,141,141,145,146,141,146,140,140,146,147,140,147,139,139,147,148,139,148,138,148,147,149,138,148,150,138,150,137,150,148,151,151,148,149,151,149,152,151,152,153,153,152,154,151,153,155,151,155,150,150,155,156,150,156,137,137,156,136,136,156,157,136,157,107,157,156,158,158,156,155,158,155,159,159,155,153,159,153,160,160,153,154,160,154,161,160,161,162,160,162,163,160,163,159,163,162,164,159,163,165,159,165,158,158,165,166,158,166,157,157,166,107,107,166,106,106,166,167,167,166,165,106,167,98,167,165,168,168,165,163,168,163,164,168,164,169,168,169,170,168,170,167,167,170,98,98,170,99,99,170,171,171,170,172,172,170,169,173,174,175,173,175,176,173,176,177,177,176,178,177,178,179,179,178,180,179,180,181,181,180,182,183,184,185,183,185,186,185,184,187,187,184,188,187,188,189,189,188,190,189,190,191,191,190,192,191,192,193,193,192,194,193,194,195,195,194,196,195,196,182,182,196,181,181,196,197,197,196,198,198,196,194,198,194,199,199,194,192,199,192,200,200,192,190,200,190,201,201,190,188,201,188,202,202,188,184,202,184,203,203,184,183,203,183,204,204,183,205,205,183,186,205,186,206,205,206,207,207,206,208,205,207,209,205,209,204,209,207,210,210,207,174,174,207,208,174,208,175,210,174,211,210,211,52,53,210,52,210,53,209,209,53,54,209,54,204,204,54,56,204,56,203,203,56,92,203,92,202,202,92,90,202,90,201,201,90,88,201,88,200,200,88,86,200,86,199,199,86,85,199,85,198,198,85,84,198,84,197,197,84,83,197,83,212,212,83,81,212,81,82,181,197,212,181,212,82,181,82,213,214,215,216,214,216,217,214,217,218,218,217,219,218,219,220,220,219,221,220,221,222,222,221,223,222,223,224,224,223,225,224,225,226,226,225,227,226,227,228,228,227,229,228,229,230,230,229,231,230,231,232,232,231,233,232,233,234,234,233,235,234,235,236,236,235,237,236,237,238,238,237,239,238,239,240,240,239,241,240,241,242,242,241,243,242,243,244,244,243,245,244,245,215,215,245,216,246,247,248,246,248,249,248,247,250,250,247,251,250,251,252,252,251,253,252,253,254,252,254,255,255,254,256,255,256,257,257,256,258,257,258,259,259,258,260,259,260,261,261,260,262,261,262,263,263,262,264,264,262,265,264,265,266,264,266,267,267,266,268,268,266,269,268,269,270,270,269,271,270,271,272,270,272,273,273,272,274,274,272,275,274,275,276,274,276,277,277,276,249,249,276,246,242,252,255,242,255,240,252,242,244,252,244,250,250,244,248,248,244,215,248,215,249,249,215,214,249,214,277,277,214,218,277,218,220,277,220,274,274,220,273,273,220,222,273,222,224,273,224,270,270,224,268,268,224,226,268,226,267,267,226,228,267,228,230,267,230,264,264,230,263,263,230,232,263,232,234,263,234,261,261,234,236,261,236,259,259,236,257,257,236,238,257,238,240,257,240,255,278,260,258,260,278,279,278,258,280,280,258,256,280,256,281,281,256,254,281,254,282,282,254,253,282,253,283,283,253,251,283,251,284,284,251,247,284,247,285,285,247,246,285,246,286,286,246,276,286,276,287,287,276,275,287,275,288,288,275,272,288,272,289,289,272,271,289,271,290,290,271,269,290,269,291,291,269,266,291,266,292,292,266,265,292,265,293,293,265,262,293,262,279,279,262,260,290,291,15,15,291,13,13,291,292,13,292,12,12,292,293,12,293,41,41,293,279,41,279,39,39,279,278,39,278,37,37,278,280,37,280,35,35,280,281,35,281,33,33,281,282,33,282,31,31,282,283,31,283,29,29,283,284,29,284,27,27,284,285,27,285,25,25,285,286,25,286,23,23,286,287,23,287,21,21,287,288,21,288,19,19,288,289,19,289,17,17,289,290,17,290,15,294,186,185,294,185,187,186,294,295,186,295,206,295,294,296,296,294,187,296,187,189,296,189,297,297,189,191,297,191,193,297,193,298,298,193,195,297,298,299,297,299,296,296,299,295,295,299,300,295,300,206,206,300,208,208,300,176,208,176,175,176,300,301,301,300,299,301,299,298,301,298,302,302,298,195,302,195,182,302,182,180,302,180,178,302,178,301,301,178,176,169,164,303,169,303,304,169,304,172,303,164,305,305,164,162,305,162,306,306,162,161,306,161,307,307,161,154,307,154,308,308,154,152,308,152,309,309,152,149,309,149,310,310,149,147,310,147,311,311,147,146,311,146,312,312,146,145,312,145,313,313,145,143,313,143,144,314,315,316,316,315,317,317,315,318,316,317,319,316,319,320,320,319,321,316,320,322,316,322,314,314,322,323,323,322,324,323,324,325,325,324,326,326,324,327,326,327,328,327,324,329,329,324,322,329,322,320,329,320,330,330,320,321,330,321,331,330,331,332,330,332,333,330,333,334,330,334,329,329,334,327,327,334,335,327,335,328,328,335,336,336,335,337,337,335,338,338,335,334,338,334,333,179,181,213,179,213,339,177,179,339,177,339,340,173,177,340,173,340,341,173,341,174,174,341,211,144,325,326,144,326,313,313,326,328,313,328,312,312,328,336,312,336,311,311,336,337,311,337,310,310,337,309,309,337,338,309,338,308,308,338,333,308,333,307,307,333,332,307,332,306,306,332,331,306,331,321,306,321,305,305,321,319,305,319,303,303,319,317,303,317,304,304,317,318,304,318,172,130,128,342,130,342,343,130,343,144,144,343,344,342,128,345,345,128,119,345,119,346,346,119,117,346,117,347,347,117,116,347,116,348,348,116,112,46,51,349,46,349,350,349,51,351,351,51,52,5,7,352,5,352,353,5,353,1,1,353,354,1,354,2,2,354,355,314,323,356,356,323,357,357,323,325,314,356,358,314,358,315,315,358,359,315,359,318,318,359,360,10,44,361,10,361,362,361,44,350,350,44,46,340,339,363,340,363,364,341,340,364,341,364,365,341,365,211,211,365,366,68,67,367,68,367,368,367,67,355,355,67,2,100,96,369,369,96,370,370,96,99,100,369,371,100,371,102,102,371,372,112,372,348,372,112,102,213,82,373,213,373,374,360,359,363,360,363,374,364,363,359,364,359,358,364,358,365,365,358,356,365,356,366,366,356,357,339,213,374,339,374,363,357,344,351,357,351,366,82,80,375,82,375,373,375,80,368,368,80,68,376,360,374,376,374,373,377,376,373,377,373,375,377,375,370,370,375,368,172,318,360,172,360,376,371,369,367,371,367,355,367,369,368,368,369,370,372,371,355,372,355,354,372,354,348,348,354,353,347,348,353,347,353,352,346,347,352,346,352,362,345,346,362,345,362,361,345,361,342,342,361,350,343,342,350,343,350,349,343,349,344,344,349,351,325,144,344,325,344,357,52,211,366,52,366,351,7,10,362,7,362,352,171,172,376,171,376,377,171,377,99,99,377,370,378,379,380,379,378,381,380,379,382,382,379,383,383,379,384,384,379,381,384,381,385,385,381,386,386,381,387,387,381,378,387,378,388,388,378,389,389,378,380,389,380,390,390,380,391,391,380,382,390,391,392,390,392,393,390,393,389,393,392,394,393,394,389,389,394,395,389,395,388,388,395,396,388,396,397,388,397,387,387,397,398,387,398,386,386,398,225,386,225,223,386,223,385,385,223,221,385,221,399,385,399,384,399,221,219,384,399,400,384,400,383,400,399,401,401,399,219,401,219,217,401,217,402,402,217,216,401,402,403,401,403,400,400,403,404,400,404,383,383,404,405,383,405,382,382,405,406,382,406,391,391,406,407,391,407,392,392,407,408,392,408,409,392,409,394,394,409,410,394,410,411,394,411,395,395,411,396,396,411,412,396,412,413,396,413,397,397,413,414,397,414,398,398,414,227,398,227,225,227,414,229,229,414,415,415,414,413,229,415,231,415,413,416,416,413,412,415,416,417,415,417,231,231,417,233,233,417,418,233,418,235,418,417,419,419,417,416,419,416,420,420,416,412,420,412,421,421,412,411,421,411,410,421,410,422,422,410,423,423,410,409,423,409,424,424,409,408,424,408,425,425,408,426,426,408,407,426,407,427,427,407,406,426,427,428,428,427,406,428,406,429,429,406,405,429,405,430,429,430,428,430,405,404,430,404,431,431,404,403,430,431,432,430,432,428,428,432,433,428,433,426,426,433,425,425,433,434,434,433,435,435,433,432,435,432,436,436,432,431,436,431,437,437,431,403,437,403,402,437,402,438,438,402,216,438,216,245,438,245,439,439,245,243,438,439,440,438,440,437,437,440,436,436,440,441,436,441,435,435,441,442,435,442,434,434,442,443,434,443,425,425,443,444,425,444,424,444,443,445,445,443,442,445,442,446,446,442,441,446,441,447,447,441,440,447,440,448,448,440,439,448,439,243,448,243,241,448,241,239,448,239,449,449,239,450,450,239,237,450,237,451,451,237,235,451,235,418,451,418,452,452,418,419,451,452,453,451,453,450,450,453,454,450,454,449,449,454,455,449,455,448,448,455,447,447,455,446,446,455,456,456,455,454,446,456,445,456,454,457,457,454,453,457,453,458,458,453,452,458,452,459,459,452,419,459,419,420,459,420,460,460,420,421,459,460,461,459,461,458,458,461,462,458,462,457,457,462,463,457,463,456,456,463,445,445,463,444,444,463,464,464,463,462,444,464,424,424,464,423,423,464,465,465,464,462,465,462,461,465,461,460,465,460,466,466,460,421,466,421,422,466,422,465,465,422,423]],qd=[[-1209,4796,451,-1215,4848,423,-1190,4811,447,-1237,4859,409,-1246,4844,426,-1232,4793,465,-1166,4724,517,-1192,4713,544,-1147,4757,501,-1233,4504,1648,-1264,4618,1678,-1200,4535,1647,-1232,4638,1676,-1248,4700,1694,-1274,4714,1700,-1285,4676,1708,-1284,4597,1696,-1252,4473,1667,-1171,4544,1671,-1201,4635,1721,-1159,4532,1701,-1208,4643,1695,-1236,4725,1710,-1226,4698,1725,-1241,4463,1696,-1277,4590,1721,-1285,4698,1729,-1252,4595,1740,-1264,4674,1739,-1212,4473,1719,-1247,4710,1739,-1266,4743,1723,-1111,4475,1630,-1022,4408,1614,-1046,4426,1580,-1094,4460,1663,-1145,4462,1601,-1082,4409,1546,-1194,4376,1615,-1095,4286,1585,-1176,4362,1648,-1118,4303,1550,-1143,4376,1677,-1059,4304,1619,-1031,4356,1628,-1110,4418,1680,-1179,4502,1719,-1221,4615,1738,-975,4256,1552,-878,4292,1553,-958,4313,1568,-875,4228,1509,-961,4368,1561,-885,4353,1530,-937,4363,1471,-990,4385,1527,-1023,4365,1490,-981,4358,1405,-1040,4307,1473,-1002,4303,1384,-1110,4357,1537,-1036,4251,1481,-968,4231,1381,-1178,4420,1598,-677,4308,1750,-777,4298,1636,-662,4263,1727,-762,4251,1613,-772,4357,1631,-673,4365,1746,-646,4397,1702,-740,4389,1588,-828,4377,1480,-706,4387,1541,-788,4375,1435,-615,4396,1655,-602,4355,1640,-692,4345,1527,-772,4332,1421,-699,4291,1540,-781,4276,1433,-607,4303,1653,-729,4254,1575,-633,4267,1688,-815,4237,1466,-1105,5212,742,-1104,5114,765,-1068,5129,767,-1140,5198,739,-1136,5266,713,-1154,5242,717,-1109,5265,707,-1077,5229,729,-1039,5146,753,-1042,5154,721,-1080,5239,698,-1117,5286,680,-1103,5239,673,-1126,5272,668,-1065,5153,695,-1095,5138,701,-1131,5224,678,-1156,5275,665,-1166,5248,685,-1154,5206,699,-1118,5121,723,-1174,5255,698,-1155,5288,682,-1037,4905,718,-1058,5020,713,-1001,4922,710,-1026,5036,705,-1084,5004,738,-1067,4889,747,-1088,4999,766,-1072,4885,778,-1121,5112,747,-1070,5004,785,-1053,4892,799,-1009,4910,801,-1031,5020,786,-999,5037,770,-972,4927,782,-1156,5197,722,-1106,4727,778,-1087,4799,784,-1119,4744,733,-1081,4807,752,-1066,4803,809,-1092,4711,835,-1034,4743,853,-1017,4821,813,-976,4840,794,-981,4757,825,-1048,4827,721,-1033,4793,692,-1084,4787,701,-1007,4845,714,-975,4930,741,-1001,5042,733,-992,4720,738,-1029,4738,669,-990,4784,751,-1035,4684,656,-1e3,4664,721,-971,4691,814,-981,4635,796,-1240,4875,436,-1217,4864,425,-1246,4882,406,-1218,4863,442,-1260,4869,420,-1253,4864,447,-1225,4845,488,-1248,4836,495,-1199,4843,472,-1163,4812,527,-1194,4810,557,-1219,4787,577,-1248,4812,484,-1214,4744,568,-1187,4829,455,-1147,4790,506,-1063,4642,658,-1112,4674,589,-1089,4715,577,-1142,4662,614,-1097,4632,675,-1104,4791,607,-1087,4760,584,-1140,4786,637,-1169,4753,656,-1165,4700,642,-1121,4674,704,-978,4849,750,-1062,4587,791,-1098,4658,751,-1072,4615,724,-1091,4630,816,-1018,4594,787,-1033,4623,715,-973,4577,903,-1002,4448,1037,-1015,4535,898,-958,4492,1032,-1062,4526,907,-1051,4438,1054,-962,4634,919,-984,4674,938,-968,4590,1063,-947,4550,1043,-1023,4583,1089,-1088,4628,958,-1072,4542,1102,-1039,4668,955,-1091,4569,934,-1078,4482,1084,-908,4440,1174,-928,4483,1192,-879,4394,1302,-861,4350,1288,-919,4382,1174,-871,4292,1296,-925,4394,1344,-1025,4439,1253,-979,4478,1227,-1007,4331,1217,-1031,4377,1243,-909,4251,1324,-961,4339,1191,-868,4226,1399,-831,4266,1367,-928,4212,1449,-839,4368,1369,-822,4324,1356,-883,4369,1413,-1008,4235,1515,-647,4233,2630,-594,4210,2557,-631,4268,2626,-614,4172,2559,-681,4349,2693,-700,4320,2697,-632,4301,2602,-674,4372,2668,-592,4249,2533,-456,4263,2406,-543,4258,2449,-455,4233,2444,-532,4235,2486,-613,4263,2499,-568,4252,2415,-643,4252,2472,-478,4264,2368,-615,4169,2423,-541,4150,2406,-599,4147,2462,-547,4179,2367,-646,4162,2528,-669,4178,2491,-570,4152,2499,-514,4149,2445,-517,4227,2355,-598,4214,2407,-665,4216,2470,-544,4191,2505,-480,4186,2457,-405,4802,1719,-405,4670,1724,-370,4671,1736,-437,4804,1711,-461,4892,1703,-447,4916,1706,-417,4896,1701,-374,4810,1712,-331,4673,1731,-449,4813,1686,-390,4669,1665,-410,4668,1692,-440,4827,1662,-469,4919,1670,-484,4936,1687,-312,4679,1713,-364,4828,1694,-428,4942,1684,-376,4842,1674,-425,4927,1673,-317,4682,1690,-472,4979,1684,-464,4963,1665,-310,4425,1785,-324,4542,1765,-337,4440,1813,-299,4537,1739,-300,4538,1707,-310,4423,1748,-349,4437,1723,-337,4543,1685,-351,4676,1669,-382,4551,1685,-396,4459,1720,-382,4465,1812,-368,4554,1770,-419,4483,1789,-404,4563,1754,-408,4839,1661,-376,4363,1968,-329,4363,1866,-355,4392,1878,-344,4322,1963,-329,4346,1833,-347,4274,1947,-390,4289,1867,-366,4354,1794,-411,4379,1769,-446,4307,1803,-462,4366,1782,-435,4410,1780,-422,4477,1750,-432,4429,1812,-465,4398,1816,-407,4560,1717,-418,4191,2002,-486,4254,1958,-456,4220,1934,-451,4224,2025,-536,4278,1895,-511,4240,1870,-494,4309,1964,-540,4333,1898,-462,4280,2033,-431,4329,2012,-463,4354,1936,-510,4373,1863,-421,4390,1892,-397,4419,1852,-422,4238,1908,-382,4211,1980,-479,4253,1839,-525,4303,1740,-550,4264,1771,-580,4257,1807,-522,4355,1730,-537,4393,1745,-598,4355,1830,-570,4389,1790,-598,4299,1831,-403,4262,2177,-447,4246,2111,-438,4216,2185,-415,4294,2098,-370,4310,2075,-355,4272,2161,-326,4231,2143,-342,4271,2056,-337,4212,2048,-311,4147,2134,-362,4162,2059,-348,4098,2128,-400,4145,2079,-390,4081,2168,-768,4432,2735,-803,4415,2743,-845,4489,2749,-856,4463,2750,-793,4474,2722,-737,4440,2708,-812,4381,2680,-722,4300,2668,-818,4393,2717,-736,4299,2631,-890,4467,2740,-856,4437,2706,-787,4395,2658,-757,4418,2655,-713,4359,2611,-731,4326,2611,-841,4454,2694,-799,4453,2683,-865,4491,2730,-796,4477,2703,-386,4256,2325,-383,4228,2280,-436,4228,2316,-326,4246,2280,-478,4185,2328,-429,4190,2293,-277,4173,2326,-297,4226,2296,-361,4246,2356,-365,4213,2388,-384,4106,2345,-401,4169,2401,-445,4139,2393,-330,4132,2363,-737,4434,2676,-690,4375,2636,-699,4260,2543,-683,4295,2543,-699,4226,2564,-655,4310,2569,-675,4218,2601,-476,4150,2361,-426,4148,2315,-274,4157,2232,-298,4218,2224,-328,4251,2227,-417,4144,2252,-391,4082,2264,-427,4153,2179,-424,4199,2245,-382,4240,2236,-376,4015,2290,-350,3941,2251,-365,3946,2323,-366,4009,2215,-352,4038,2356,-340,3965,2386,-271,3993,2401,-293,4069,2371,-241,4090,2337,-210,4011,2367,-325,4028,2174,-237,3978,2212,-297,3955,2208,-275,4058,2182,-203,4002,2285,-241,4082,2255,-435,4185,2101],[0,1,2,1,0,3,4,0,5,0,4,3,5,6,7,6,5,0,6,0,8,8,0,2,9,10,11,11,10,12,10,13,12,13,10,14,15,10,16,10,15,14,9,16,10,16,9,17,18,19,20,19,18,21,21,22,23,21,23,19,13,21,12,21,13,22,21,18,11,21,11,12,24,25,17,17,25,16,25,26,15,25,15,16,25,27,28,25,28,26,24,27,25,27,24,29,26,30,31,30,26,28,14,26,31,26,14,15,14,22,13,22,14,31,30,22,31,22,30,23,32,33,34,33,32,35,18,35,32,35,18,20,36,18,32,18,36,11,32,34,37,32,37,36,38,39,40,39,38,41,40,17,38,17,40,24,24,40,29,29,40,42,42,39,43,39,42,40,42,44,45,44,42,43,29,45,46,45,29,42,46,35,20,35,46,45,45,33,35,33,45,44,46,27,29,27,46,47,47,30,28,47,28,27,30,47,23,23,47,19,47,20,19,20,47,46,48,49,50,49,48,51,50,44,43,50,43,48,44,52,33,52,44,50,53,50,49,50,53,52,54,52,53,52,54,55,34,52,55,52,34,33,55,56,37,55,37,34,56,54,57,54,56,55,58,57,59,57,58,56,56,60,37,60,56,58,58,41,60,41,58,61,61,59,62,59,61,58,63,36,37,63,37,60,36,9,11,9,36,63,63,17,9,17,63,38,60,38,63,38,60,41,64,65,66,66,65,67,65,49,51,65,51,67,49,68,53,68,49,65,69,65,64,65,69,68,68,70,71,70,68,69,71,72,53,71,53,68,72,73,74,73,72,71,71,75,73,75,71,70,73,76,77,76,73,75,77,78,74,77,74,73,77,79,80,77,80,78,79,76,81,76,79,77,82,81,83,81,82,79,84,79,82,79,84,80,67,84,82,84,67,51,67,83,66,83,67,82,85,86,87,86,85,88,85,89,90,85,90,88,89,85,91,91,85,92,85,93,92,93,85,87,94,92,93,92,94,95,95,96,91,95,91,92,97,96,95,96,97,98,95,94,99,95,99,97,100,101,99,99,101,97,101,98,97,98,101,102,101,103,102,103,101,104,100,104,101,104,100,105,106,89,107,89,106,90,107,103,106,103,107,102,107,96,98,107,98,102,96,89,91,89,96,107,108,109,110,110,109,111,111,100,99,100,111,109,105,109,112,109,105,100,108,112,109,112,108,113,114,113,115,113,114,112,116,112,114,112,116,105,116,114,86,86,114,117,114,115,118,114,118,117,119,117,118,117,119,120,86,120,87,120,86,117,87,121,93,121,87,120,120,119,122,120,122,121,116,123,105,105,123,104,106,104,123,104,106,103,123,88,90,123,90,106,88,116,86,116,88,123,124,125,126,126,125,127,127,115,113,115,127,125,128,115,125,115,128,118,124,128,125,128,124,129,130,128,129,128,130,131,131,118,128,118,131,119,132,119,131,119,132,122,131,130,133,131,133,132,134,135,136,135,134,137,108,137,134,137,108,110,113,134,127,134,113,108,136,127,134,127,136,126,138,121,122,121,138,139,139,93,121,93,139,94,99,139,111,139,99,94,138,111,139,111,138,110,140,141,135,140,135,142,140,143,141,143,140,144,144,145,146,145,144,140,133,140,142,140,133,145,147,148,149,148,147,150,151,147,149,147,151,152,3,151,149,151,3,4,148,3,149,3,148,1,153,147,152,153,152,154,153,155,150,153,150,147,153,156,155,156,153,157,157,154,158,154,157,153,159,151,4,159,4,5,151,159,152,152,159,154,159,158,154,158,159,160,5,160,159,160,5,7,161,150,155,150,161,148,161,1,148,1,161,2,162,2,161,2,162,8,155,162,161,162,155,156,143,163,164,143,164,165,165,6,8,6,165,164,164,166,7,164,7,6,164,163,167,164,167,166,168,141,169,141,168,135,169,162,156,169,156,168,169,8,162,8,169,165,165,141,143,141,165,169,170,126,136,126,170,171,158,170,157,170,158,171,157,168,156,168,157,170,168,136,135,136,168,170,167,172,166,172,167,173,160,166,172,166,160,7,160,171,158,171,160,172,171,173,126,173,171,172,142,132,133,132,142,174,174,122,132,122,174,138,110,174,137,174,110,138,137,142,135,142,137,174,175,176,177,176,175,178,173,177,176,177,173,167,176,126,173,126,176,124,176,129,124,129,176,178,146,179,180,146,180,144,163,144,180,144,163,143,177,163,180,163,177,167,180,175,177,175,180,179,181,182,183,182,181,184,179,181,183,181,179,146,183,175,179,175,183,185,185,182,186,182,185,183,187,188,189,187,189,190,145,188,187,188,145,133,187,146,145,146,187,181,190,181,187,181,190,184,191,192,193,192,191,194,192,130,129,130,192,194,188,130,194,130,188,133,194,189,188,189,194,191,186,195,185,195,186,196,178,185,195,185,178,175,178,192,129,192,178,195,195,193,192,193,195,196,197,198,199,197,199,200,190,198,197,198,190,189,197,184,190,184,197,201,200,201,197,201,200,202,203,204,57,204,203,205,193,205,191,205,193,204,198,191,205,191,198,189,205,203,199,205,199,198,206,59,207,59,206,62,207,196,186,207,186,206,196,204,193,204,196,207,207,57,204,57,207,59,208,209,202,202,209,201,201,182,184,182,201,209,182,209,186,186,209,206,206,208,62,208,206,209,210,80,84,80,210,211,208,211,210,211,208,202,210,212,62,210,62,208,210,51,212,51,210,84,213,78,214,78,213,74,200,213,214,213,200,199,200,214,202,202,214,211,211,78,80,78,211,214,54,72,215,72,54,53,215,203,57,215,57,54,203,213,199,213,203,215,215,74,213,74,215,72,61,212,216,212,61,62,216,39,41,216,41,61,216,43,39,43,216,48,48,212,51,212,48,216,217,218,219,218,217,220,219,221,222,219,222,217,221,223,224,223,221,219,219,225,223,225,219,218,226,227,228,228,227,229,230,229,227,229,230,225,231,230,227,230,231,232,227,226,233,227,233,231,234,235,236,235,234,237,236,238,239,236,239,234,238,240,220,240,238,236,236,241,240,241,236,235,231,242,243,242,231,233,243,244,232,243,232,231,244,234,239,234,244,243,243,237,234,237,243,242,245,225,218,225,245,229,246,229,245,229,246,228,245,241,246,241,245,240,245,218,220,245,220,240,247,248,249,248,247,250,247,251,250,251,247,252,252,247,253,253,247,254,249,254,247,254,249,255,256,257,258,257,256,259,256,260,259,260,256,261,251,256,250,256,251,261,258,250,256,250,258,248,254,262,263,262,254,255,263,264,253,263,253,254,263,265,266,263,266,264,263,262,267,263,267,265,264,252,253,252,264,268,261,252,268,252,261,251,261,269,260,269,261,268,264,269,268,269,264,266,270,271,272,271,270,273,273,255,271,255,273,262,274,262,273,262,274,267,273,270,275,273,275,274,276,274,275,274,276,277,277,267,274,267,277,278,279,278,277,278,279,257,277,280,279,280,277,276,281,282,283,283,282,284,284,249,248,249,284,282,255,282,271,282,255,249,281,271,282,271,281,272,278,265,267,265,278,285,285,269,266,285,266,265,285,260,269,260,285,259,285,278,257,285,257,259,286,287,288,287,286,289,287,270,272,287,272,288,270,290,275,290,270,287,291,287,289,287,291,290,292,290,291,290,292,293,293,276,275,293,275,290,294,276,293,276,294,280,293,295,294,295,293,292,294,296,297,296,294,295,280,294,297,280,297,298,297,299,283,297,283,298,297,300,299,300,297,296,298,279,280,279,298,301,258,279,301,279,258,257,301,284,248,301,248,258,284,298,283,298,284,301,302,303,304,303,302,305,306,304,303,304,306,307,306,308,309,308,306,303,303,310,308,310,303,305,308,311,312,311,308,310,312,313,309,312,309,308,313,314,300,314,313,312,312,286,314,286,312,311,299,314,315,314,299,300,299,281,283,281,299,315,315,272,281,272,315,288,314,288,315,288,314,286,316,291,317,291,316,292,318,292,316,292,318,295,304,318,316,318,304,307,304,317,302,317,304,316,318,319,295,319,318,320,83,319,320,319,83,81,320,321,66,320,66,83,320,318,307,320,307,321,322,300,296,300,322,323,322,76,75,322,75,323,76,319,81,319,76,322,319,296,295,296,319,322,324,313,325,313,324,309,325,70,69,325,69,324,70,323,75,323,70,325,325,300,323,300,325,313,326,321,307,326,307,306,321,64,66,64,321,326,64,324,69,324,64,326,309,326,306,326,309,324,327,328,329,328,327,330,330,311,310,330,310,328,311,331,286,331,311,330,330,327,332,330,332,331,331,333,334,333,331,332,289,331,334,331,289,286,334,291,289,291,334,335,335,333,336,333,335,334,337,335,336,337,336,338,317,335,337,335,317,291,317,337,302,302,337,339,339,338,340,338,339,337,341,222,221,222,341,342,343,342,341,342,343,344,343,341,345,345,341,346,346,221,224,221,346,341,347,348,349,348,347,350,349,351,352,349,352,347,351,349,344,344,349,342,342,348,222,348,342,349,353,354,355,353,355,356,353,357,358,353,358,354,353,352,357,352,353,347,356,347,353,347,356,350,359,351,344,359,344,343,357,351,359,351,357,352,357,360,358,360,357,359,360,343,345,343,360,359,361,362,363,362,361,364,363,242,233,363,233,361,242,365,237,365,242,363,363,366,365,366,363,362,367,368,369,367,369,370,369,226,228,369,228,370,361,226,369,226,361,233,369,368,364,369,364,361,371,372,373,372,371,374,246,373,372,373,246,241,372,228,246,228,372,370,370,374,367,374,370,372,375,224,376,224,375,346,346,360,345,360,346,375,375,354,358,375,358,360,354,376,355,376,354,375,244,377,232,232,377,378,356,378,377,378,356,355,377,350,356,350,377,379,379,244,239,244,379,377,380,225,230,225,380,223,376,223,380,223,376,224,376,380,355,355,380,378,378,230,232,230,378,380,379,238,381,238,379,239,381,348,350,381,350,379,348,217,222,217,348,381,381,238,220,381,220,217,382,366,383,366,382,365,382,235,237,382,237,365,382,241,235,241,382,373,373,383,371,383,373,382,384,368,367,368,384,385,368,385,364,364,385,386,385,333,332,385,332,386,385,384,336,385,336,333,387,340,388,340,387,389,389,390,329,390,389,387,387,383,366,387,366,390,383,388,371,388,383,387,391,362,364,391,364,386,362,390,366,390,362,391,327,390,391,390,327,329,391,386,332,391,332,327,392,393,394,393,392,395,388,395,392,395,388,340,396,388,392,388,396,371,396,394,397,394,396,392,398,396,397,396,398,399,374,396,399,396,374,371,374,400,367,400,374,399,399,398,401,399,401,400,402,403,404,403,402,405,405,338,336,338,405,402,402,340,338,340,402,395,404,395,402,395,404,393,406,400,401,400,406,407,407,367,400,367,407,384,405,384,407,384,405,336,407,406,403,407,403,405,339,389,408,389,339,340,305,339,408,339,305,302,305,328,310,328,305,408,408,329,328,329,408,389]],jd=[[-1071,4177,4204,-956,4141,4199,-1035,4179,4254,-991,4135,4142,-1098,4210,4167,-1017,4170,4096,-908,4130,4084,-927,4163,4026,-880,4142,4149,-1009,4230,4280,-924,4267,4224,-1004,4291,4280,-930,4200,4227,-856,4209,4179,-849,4282,4168,-953,4300,4186,-992,4292,4137,-1075,4316,4217,-1035,4321,4255,-868,4315,4111,-897,4302,4049,-1097,4268,4179,-1015,4235,4100,-920,4236,4017,-1240,4459,4310,-1182,4365,4251,-1227,4403,4295,-1184,4319,4243,-1208,4457,4314,-1161,4402,4279,-1128,4404,4310,-1206,4480,4345,-1174,4439,4352,-1104,4377,4332,-1200,4434,4364,-1110,4329,4333,-1195,4383,4340,-1134,4291,4313,-1233,4413,4329,-1245,4479,4352,-790,4149,4108,-804,4125,4031,-809,4156,3956,-682,4116,3982,-672,4144,3890,-682,4150,4073,-772,4229,4137,-761,4311,4115,-670,4244,4101,-656,4337,4068,-796,4238,3933,-779,4318,3962,-657,4236,3857,-645,4330,3886,-1163,4291,4274,-646,4364,3976,-514,4368,3927,-507,4328,3828,-527,4341,4030,-375,4363,3886,-388,4334,3996,-366,4319,3779,-549,4136,4040,-542,4097,3940,-528,4125,3837,-394,4072,3902,-381,4101,3791,-402,4114,4009,-765,4341,4040,-515,4224,3799,-370,4208,3748,-398,4227,4039,-541,4240,4069],[0,1,2,1,0,3,3,0,4,3,4,5,5,6,3,6,5,7,3,8,1,8,3,6,9,10,11,10,9,12,9,1,12,1,9,2,12,1,8,12,8,13,13,10,12,10,13,14,15,16,17,15,17,18,11,15,18,15,11,10,15,14,19,14,15,10,16,19,20,19,16,15,21,22,4,4,22,5,21,16,22,16,21,17,22,20,23,20,22,16,22,7,5,7,22,23,24,25,26,26,25,27,25,28,29,28,25,24,25,29,17,25,17,21,21,27,25,27,21,4,30,29,28,30,28,31,30,31,32,30,32,33,33,18,30,18,33,11,30,17,29,17,30,18,34,33,32,33,34,35,35,34,36,35,36,37,37,9,35,9,37,2,11,33,35,11,35,9,38,34,39,34,38,36,31,34,32,34,31,39,31,24,39,24,31,28,38,24,26,24,38,39,6,40,8,40,6,41,41,6,7,41,7,42,42,43,41,43,42,44,41,45,40,45,41,43,46,14,13,14,46,47,40,13,8,13,40,46,46,40,45,46,45,48,48,47,46,47,48,49,42,23,50,23,42,7,50,23,20,50,20,51,51,52,50,52,51,53,50,44,42,44,50,52,36,54,37,54,36,38,54,38,26,54,26,27,0,54,4,4,54,27,54,2,37,2,54,0,53,55,56,53,56,57,58,55,49,55,58,56,59,56,60,60,56,58,59,57,56,57,59,61,43,62,45,62,43,63,63,43,44,63,44,64,64,65,63,65,64,66,67,62,63,67,63,65,68,51,20,68,20,19,19,47,68,47,19,14,55,68,49,49,68,47,55,51,68,51,55,53,52,64,44,64,52,69,53,57,69,53,69,52,70,57,61,57,70,69,64,70,66,70,64,69,62,71,72,71,62,67,71,58,72,58,71,60,72,49,48,49,72,58,62,48,45,48,62,72]];function Vh(i,[t,e],n,s){let r=[];for(let a=0;a<t.length;a+=3)r.push(n(t[a]/1e3,t[a+1]/1e3,t[a+2]/1e3));for(let a=0;a<e.length;a+=3){let o=r[e[a]],f=r[e[a+1]],c=r[e[a+2]];i.tri(o,f,c,s(o,f,c))}}function Yd(i,t,e,n,s,r){Vh(i,Xd,(a,o,f)=>[t*(a-.169)*1.99,-1.76+o*3.08,f*2.25],(a,o,f)=>{let c=(a[1]+o[1]+f[1])/3+1.76;return c<.14?e:c<.19||c>.89&&c<.96?r:c<.42||c>.64&&c<.87?s:n}),i.part("cylinder",s,0,-.743,0,.27,.19,.274),i.part("cylinder",r,0,-.837,0,.271,.036,.275)}function Zd(i,t,e,n,s,r){let a;for(let[o,f,c,h,u]of[[.012,.265,-.27,.51,n],[.097,.32,-.28,.63,n],[.135,.316,-.28,.63,r],[.245,.31,-.265,.61,s],[.345,.275,-.245,.48,s],[.428,.23,-.233,.254,s]]){let l=[];for(let d=0;d<8;d++){let p=Math.PI*d/4;l.push([t+f*Math.cos(p),o,e+(h+c+(h-c)*Math.sin(p))*.5])}for(let d=0;d<8;d++){let p=(d+1)%8;a?(i.tri(a[d],l[d],l[p],u),i.tri(a[d],l[p],a[p],u)):i.tri(l[d],l[p],[t,o,e],n)}a=l}}function kl(i,t,e,n,s,r,a){Vh(i,qd,(o,f,c)=>[e+(c-2.25)*s*.78,n+(f-3.94)*s,t*(.035-o)*s],(o,f,c)=>o[1]+f[1]+c[1]>3*n+2.45*s?a:r)}function Ul(i,t,e,n,s,r,a){Vh(i,jd,(o,f,c)=>{let h=-o-.39;return s?[t*(.63+h*1.68),3.62+(f-4.07)*3.2+h,2.64+(c-3.91)*1.49-h*3.46]:[e+(c-3.91)*.91-h*.62,n+(f-4.07)*1.84+h*h*.54,t*(.39+h*1.54)]},o=>Math.abs(o[s?0:2])>1.48?a:r)}var no={velshari:[16624754,3619440,16755540,5864703],lumen:[5470655,462391,16759875,5742591],stone:[13140320,3358818,16755283,5677055],myco:[6567824,592422,16734657,1765119],thal:[1204876,202027,4322047,13981167],skaari:[10996198,4608902,16757084,7462911],arb:[12098421,3360360,16762460,7331071],rem:[8541522,1976125,16731673,9684731],choir:[2571392,462124,16749625,3710975],arch:[8938586,1121596,16757049,5950207]};for(let i in no)no[i]=no[i].map(t=>new Et(t));function Jd(i,t,e,n,s,r,a){let[o,f,c,h]=no[i];e.fog.color.lerp(o,t*.86).multiplyScalar(1-.56*a*t),e.fog.density+=(.00385-e.fog.density)*t,n.color.lerp(h,.47*t),n.intensity*=1-.52*t,s.color.lerp(c,.51*t),s.intensity*=1-.27*t,r.zenith.value.lerp(f.clone().convertLinearToSRGB(),t),r.veil.value+=(.86-r.veil.value)*t}function $d(i,t){let e=i.material,n=e.onBeforeCompile;e.flatShading=!1,e.customProgramCacheKey=()=>"emissary-21",e.onBeforeCompile=s=>{n(s),s.uniforms.sunEdge={value:no[t][2]},s.uniforms.skyEdge={value:no[t][3]},s.vertexShader=`varying vec3 shellPoint;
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
  `)}}function Qd(i,t,e,n,s){let[,,r,a]=no[t.alien],o=5+t.id%6,f=(c,h)=>{let u=e+h*Math.cos(c),l=n+h*Math.sin(c);return[u,s(u,l)+.16,l]};for(let c=0;c<o*8;c++){let h=Math.PI*2*c/(o*8),u=Math.PI*2*(c+1)/(o*8),l=(d,p,g)=>{i.tri(f(h,d),f(u,d),f(h,d+p),g),i.tri(f(u,d),f(u,d+p),f(h,d+p),g)};l(4.24,.046,r),l(4.55,.033,a),c%4===0&&i.tri(f(h,4.1),f(u,4.1),f((h+u)/2,c%8===0?3.31:3.81),c%8===0?a:r)}}var{sin:We,cos:sn,PI:Hh}=Math,Gi=2*Hh,Ms="#161431",ra="#334563",cs="#fff1c1",Wi="#edac39",ws="#ffe890",oi="#4feafe",Nl="#fe4654";var Xi=[-1,1];function zl(i,t,e,n="balanced"){let s=new i,r=new qt,a=e.alien,o=n==="lite",f=n==="ultra",c=o?4:f?8:5,h=t*2.4,u=[];function l(_=0,P=0,D=0){for(;u.length<s.p.length;)u.push(_,P,D)}let d=(_,P,D,z,V,N=V,k=V)=>s.part("ball",_,P,D,z,V,N,k),p=(_,P,D,z,V,N=V,k=V)=>s.part(o?"ball":"round",_,P,D,z,V,N,k);function g(_,P,D,z,V=z,N=c){let k=new at(...P),R=new at(...D).sub(k).normalize(),B=new at().crossVectors(R,Math.abs(R.y)>.88?new at(1,0,0):new at(0,1,0)).normalize(),U=new at().crossVectors(R,B),L=(X,Q,Z)=>X.map((J,F)=>J+Z*(B.getComponent(F)*sn(Q)+U.getComponent(F)*We(Q))),C=L(P,0,z),O=L(D,0,V);for(let X=1;X<=N;X++){let Q=L(P,X*Gi/N,z),Z=L(D,X*Gi/N,V);s.tri(C,O,Q,_),s.tri(O,Z,Q,_),C=Q,O=Z}}function x(_,P,D,z=D,V=4){for(let N=1;N<P.length;N++){let k=(z-D)/(P.length-1);g(_,P[N-1],P[N],D+(N-1)*k,D+N*k,V)}}function m(_,P,D=.04,z=o?14:24){for(let V=0;V<z;V++){let N=V*Gi/z,k=(V+1)*Gi/z;s.tri(P(N,-D),P(N,D),P(k,D),_),s.tri(P(N,-D),P(k,D),P(k,-D),_)}}function y(_,P,D,z){d(Ms,_,P,D,z,z*1.26,z),d("#ffb243",_*1.055,P,D+z*.36,z*.82,z*.94,z*.84),d(Ms,_*1.09,P,D+z,.38*z,.81*z,.36*z),d(cs,_*1.11,P+.39*z,D+1.19*z,.24*z),l(3,P,.18)}let T=[];function v(_,P,D=c+2,z=!1){let V,N=new at(1,0,0),k=P.map(([R,B,U])=>new at(R,B,U));for(let R=0;R<P.length;R++){let[B,U,L,C,O=C,X=_]=P[R],Q=z?new at(0,1,0):k[Math.min(P.length-1,R+1)].clone().sub(k[Math.max(0,R-1)]).normalize();N.addScaledVector(Q,-N.dot(Q)),N.lengthSq()<.001&&N.set(0,0,1).cross(Q),N.normalize();let Z=new at().crossVectors(Q,N),J=P[Math.max(0,R-1)],F=P[Math.min(P.length-1,R+1)],$=k[Math.max(0,R-1)].distanceTo(k[Math.min(P.length-1,R+1)])||1,j=(F[3]-J[3])/$,q=[];for(let W=0;W<D;W++){let ot=Gi*W/D,ft=sn(ot),nt=We(ot),et=k[R].clone().addScaledVector(N,ft*C).addScaledVector(Z,nt*O),rt=N.clone().multiplyScalar(ft).addScaledVector(Z,nt*C/Math.max(O,.001)).addScaledVector(Q,-j).normalize();q.push({p:et.toArray(),normal:rt})}if(V){let ft=function(nt,et,rt){s.tri(nt.p,et.p,rt.p,X);for(let{normal:K}of[nt,et,rt])ot.push(K.x,K.y,K.z)},W=s.p.length,ot=[];for(let nt=0;nt<D;nt++){let et=(nt+1)%D;P[R-1][3]&&ft(V[nt],V[et],q[nt]),C&&ft(V[et],q[et],q[nt])}T.push([W,ot])}V=q}}function S(_,P,D,z,V,N=0,k=Wi){let R=(C,O)=>P.map((X,Q)=>X+(D[Q]-X)*C+(Q===1?V*4*C*(1-C):0)+(Q===N?O*z:0)),B=P,U=P,L=P;for(let C=1;C<=4;C++){let O=C/4,X=We(O*Hh),Q=R(O,X),Z=R(O,0),J=R(O,-X);Z[2]+=.042*X,C>1&&(s.tri(B,U,Z,_),s.tri(U,L,Z,k)),C<4&&(s.tri(B,Z,Q,_),s.tri(Z,L,J,k)),B=Q,U=Z,L=J}}let b=0;if(a==="velshari"||a==="skaari"){let _=a==="velshari",P=_?["#4b348d","#584698","#403887"][t%3]:["#283858","#34435c","#253053"][t%3],D=_?"#301559":"#151222",z=_?"#b495fc":"#c68644",V=["#f4432f","#fc5b1a","#b92443"][t%3],N=o?7:f?14:10;v(P,[[0,2.89,-1.96,0],[0,2.93,-1.62,.49,.41],[0,2.99,-.97,.68,.57],[0,3,0,.75,.64],[0,3,.88,.65,.52],[0,3.04,1.41,.43,.38],[0,3.08,1.63,0]],N);let k=_?2.08:2.29;v(_?P:"#b84c24",[[0,2.99,.81,.59],[0,3.43,1.44,.433],[0,3.75,1.664,.346],[0,4.06,1.671,.308],[0,4.52,1.426,.271],[0,4.92,1.341,.262],[0,5.316,1.529,.26],[0,5.56,k-.21,.292],[0,5.7,k,.34]],N);for(let R=0;R<7;R++){let B=3.55+R*.286,U=[1.94,2.014,1.937,1.778,1.633,1.632,1.77][R];v(_?Wi:z,[[0,B+.01,U-.18,.213,.14],[0,B,U,.187,.081],[0,B+.076,U+.045,.133,.046],[0,B+.14,U+.037,0]],5)}v(P,[[0,5.65,k-.58,0],[0,5.73,k-.34,.37,.34],[0,5.76,k,.473,.44],[0,5.72,k+.36,.38,.34],[0,5.61,k+.63,.18,.21],[0,5.58,k+.72,0]],N),v("#b58253",[[0,5.71,k+.29,.36,.23],[0,5.64,k+.63,.31,.212],[0,5.54,k+1.02,.221,.153],[0,5.45,k+1.34,.112,.103],[0,5.35,k+1.41,.068,.096,D],[0,5.14,k+1.45,0,0,D]],8),v(_?D:"#502526",[[0,5.51,k+.28,.32,.16],[0,5.42,k+.65,.3,.105],[0,5.365,k+1.08,.218,.085],[0,5.39,k+1.39,0]],6);for(let R=0;R<6;R++){let B=(_?-.52:.09)+R*(_?.255:.184),U=[(R%2-.5)*.54,5.82+1.73*We(B),k-.24-1.92*sn(B)];S(V,[0,5.81,k-.23],U,.125,.066,1,_?Wi:"#8c2617"),S(Wi,[0,5.91,k-.23],U,.095,.04,0,V)}if(_)d(Wi,0,3.08,1.6,.3,.41,.17),l(),d(oi,0,3.08,1.69,.23,.321,.16),l(0,0,1.25);else{v(P,[[0,2.98,-1,.59],[0,3.09,-2.03,.43],[0,3.18,-3.61,.235],[0,3.24,-4.47,.088]],8);for(let R=0;R<13;R++){let B=1.01-R*.39,U=1.15-R*.053;S(z,[0,3.28,B],[0,3.41+U,B-.45],.128,.09,1,D),R>3&&g(D,[0,3.02+R*.018,B],[0,3.03+R*.018,B-.084],.585-(R-4)*.051)}}l();for(let R of Xi){y(R*.414,5.86,k+.12,.142);for(let U=0;U<4;U++)S(_?"#3264aa":D,[R*.48,5.85,k],[R*.54,5.9-U*.214,k-.87+.097*U],.066,.02,1,_?oi:z);for(let U=0;U<(_?7:17);U++){let L=U/(_?7:17),C=1.34-L*(_?1.6:4.3),O=_?4.37-.85*L:5.73-3.4*L;S(_?"#9e2642":U%2?"#5b3b37":"#cc9063",[R*(.19+.29*L),3.28,C],[R*(.41+.27*L),O,C-1.26],.161,.23,1,U%2?D:z),_||(S(ra,[R*.45,3.43,C],[R*(.98-.46*L),O-.8,C-1.68],.214,.213,1,U%3?D:"#b88057"),S("#4279a7",[R*.65,3.32,C],[R*(1.16-.51*L),O-1.42,C-2.11],.198,.12,1,U%2?D:"#75423a"))}if(_&&p("#5f317b",R*.58,3.46,1.14,.281,.283,.324),x(D,[[R*.44,5.99,k-.08],[R*.51,6.04,k+.23],[R*.46,5.98,k+.42]],.056,.025),!_){for(let U=0;U<4;U++)g(cs,[R*(.32-.023*U),5.49,k+.45+.126*U],[R*(.31-.023*U),5.32,k+.5+.126*U],.061,0,3);p(ra,R*.67,3.37,.67,.34,.46,.46),d("#778bb4",R*.81,3.48,.64,.25,.37,.38),x(D,[[R*.14,3.51,-.51],[R*.77,3.22,-.51],[R*.7,2.73,-.51],[R*.23,2.39,-.51]],.09);for(let U=0;U<3;U++)m(Wi,(L,C)=>[R*.784,3.13+(.094+C)*We(L),-.74-U*.245+(.094+C)*sn(L)],.033,10)}if(x(_?Wi:D,[[0,3,1.58],[R*.58,3.55,1],[R*.68,3.35,.55],[R*.77,3.01,.44],[R*.6,2.61,.6],[0,2.41,.84]],_?.046:.093),l(),_)for(let U=0;U<(o?8:19);U++)d([oi,"#f682ce",ws][U%3],R*(.764-.016*(U%7-2)**2),3+.24*We(U*7),.54-U%7*.286,.051+.025*We(U+1));l(0,0,.73);for(let U of _?[-1,1]:[-1]){let L=_?U*1.12:-.27,C=[R*.66,.148,L-.14];v(P,[[R*.48,2.96,L,_?.292:.428],[R*.58,2.63,L+.064,_?.339:.485],[R*.62,2.24,L+.29,_?.22:.364],[R*.67,1.81,L+.36,_?.158:.216],[R*.69,1.39,L+.11,.142,.14,D],[R*.7,1.02,L-.21,.1],[R*.69,.79,L-.29,.108],[...C,.095]],c+1);for(let O=0;O<5;O++){let X=O*.139;S(_?"#50357d":"#275983",[R*(_?.819:.93),2.948-X,L+X*.4],[R*(_?.85:1.04),2.681-X,L-.722+X*.557],.119,.082,1,O%2?D:z)}d(D,...C,.131,.135,.218);for(let O=-1;O<=1;O++)v(_?D:cs,[[...C,.094],[C[0]+O*.16,.133,L+.105,.068],[C[0]+O*.293,.051,L+.39,0]],4);_||v(Ms,[[...C,.083],[R*.49,.32,L-.04,.131],[R*.48,.49,L+.124,.09],[R*.5,.41,L+.31,0]],5),l(R*U,2.66)}let B=[R*1.09,2.62+R*(_?.1:.266),2.53];v(P,[[R*.45,3.38,1.31,.251],[R*.72,3.11,1.61,.169],[R*1.04,2.98,1.78,.19],[...B,.082]],6);for(let U=0;U<5;U++){let L=U*.185;S(_?"#345594":"#30638c",[R*1.166,2.96-.236*L,1.79+L],[R*1.309,2.79-.323*L,.946+L*1.64],.146,.069,1,U%2?D:z)}for(let U=-1;U<=1;U++){let L=B[0]+U*.164,C=B[1]+U*.128;v("#29172a",[[...B,.084],[L,C-.15,2.69,.081],[L,C-.43,2.76,.06],[L,C-.6,2.66,.046],[L,C-.54,2.42,0]],5)}l(_?R*2:0,3.6)}for(let R=-2;R<=2;R++){let B=[0,2.97,_?-1.54:-4.21],U=[R*.472,_?1.38+.48*R:1.81+R*.234,(_?-4.73:-5.85)+R*R*.194],L=_?["#382746","#a03959","#504688","#447dbc","#214b72"][R+2]:D;if(S(L,B,U,_?.158:.074,_?.469:.06,1,_?D:"#ab7252"),S(L,B,U,_?.19:.113,_?.469:.06,0,_?D:"#ab7252"),_){d(Wi,...U,.071,.098,.064);for(let C of Xi)d("#16b7b4",U[0]+C*.074,U[1],U[2],.063,.071,.067)}}l(7)}else if(a==="lumen"||a==="myco"){let _=a==="lumen",P=_?5:5.8,D=_?2.01:2.86,z=_?1.55:1.05,V=_?"#ffab2d":"#ff84b2",N=_?"#508ee1":"#7245ee",k=_?"#142e64":"#481267",R=_?"#6dbaff":"#ef72f8",B=(C,O,X)=>[O*sn(C),X,O*We(C)],U=o?12:f?24:18;b=_?.22:0;let L=[[0,P+z,R],[.31,P+.96*z,N],[.59,P+.81*z,N],[.83,P+.56*z,k],[.97,P+.27*z,k],[1,P,k],[.99,P-.064,R],[.76,P-.19,N],[.44,P-.45,V],[.21,P-.55,cs],[0,P-.63,V]];v(k,L.reverse().map(([C,O,X])=>[0,O,0,C*D,C*D,X]),U,!0),l(0,0,.28),m(R,(C,O)=>B(C,D+.018,P+O),.038,32),p(V,0,P-.51,0,.577,.36,.577),l(0,0,.92),_&&(v(V,[[0,P-.97,0,0],[0,P-.799,0,.565,.565,cs],[0,P-.599,0,1.083],[0,P-.326,0,1.552],[0,P-.14,0,1.764]],U,!0),l(0,0,1.04));for(let C=0;C<U;C++){let O=Gi*C/U,X=Gi/U;if(_){let Z=(J,F)=>B(O+F*X,1.037*D*We(.265+J*.412),P+1.036*z*sn(.265+J*.412));for(let J=0;J<3;J++){let F=.5*(J%2);x("#c38b60",[Z(J,F),Z(J+.34,F),Z(J+1,F+.5)],.018,.017,3),g("#c38b60",Z(J+.34,F),Z(J+1,F-.5),.017,.017,3)}l(0,0,.31)}let Q=B(O,D*.59,P-(_?.61:.44));if(x(_?"#704023":"#271032",[[0,P-(_?.96:.71),0],B(O,.49,P-(_?.846:.68)),Q,B(O-.134,D,P-.04)],.092,.022,4),g(k,Q,B(O+.134,D,P-.04),.041,.026,4),l(),d(_?ws:oi,...B(O,D*.85,P-.26),.069),d(cs,...Q,.061),l(0,0,1.12),_){let Z=C%2===0,J=o?8:14,F=$=>B(O+(Z?1:-1)*$*.39,1.45-$/J*.98+.22*We($*.79),P-.22-$/J*(3.5+.65*sn(4*O)));if(o&&!Z)continue;for(let $=0;$<J;$++)g(Z?Wi:ws,F($),F($+1),.022,.018,3),$%4===1&&d(ws,...F($),.047);d(cs,...F(J),.074),l(6,O,.63)}else{let Z=[B(O,1.69,.045),B(O,.81,.59),B(O+.31,.42,1.26),B(O+.7,.37,2.49),B(O+.71,.55,3.89),Q];v(C%3?k:"#752b72",Z.map((J,F)=>[...J,[.04,.24,.19,.15,.114,.064][F]]),4),x("#391548",[Z[4],B(O+.53,1.15,4.41),B(O+.44,2.29,5.63)],.085,.023,3),l();for(let J=0;J<4;J++)d(J%2?oi:R,...B(O+.37,.45+.26*sn(J*2),1.91+J*.92+We(O*3)),.058);l(0,0,.87)}}if(_){for(let C=0;C<3;C++)m(C===0?ws:Wi,(O,X)=>B(O,1.14-C*.24+X,4.54-C*.24),.044);g(ws,[0,4.52,0],[0,1.35,0],.046,.013);for(let C=0;C<5;C++)d(cs,0,4.19-C*.66,0,.126,.174,.126);l(0,0,.74)}else{v(k,[[0,0,0,1],[0,.81,0,.52],[0,2.76,0,.37],[0,4.34,0,.54],[0,5.4,0,1.13]],10);for(let C=0;C<6;C++){let O=C*Gi/6,X=1.11*sn(O),Q=1.11*We(O),Z=.53+.7*(C%2);v(k,[[X,.03,Q,.134],[X,Z,Q,.058],[X,Z+.12,Q,.54,.54,N],[X,Z+.25,Q,.396],[X,Z+.354,Q,0]],7)}l(),m(R,(C,O)=>B(C,3.09+O,6.13+.39*sn(C)),.022,36),l(5,6.13,.69)}}else if(a==="stone"||a==="rem"){let k=function(U,L,C,O,X,Q,Z){let J=(q,W,ot)=>[U+q*X*sn(O)+W*Q*We(O),L-q*X*We(O)+W*Q*sn(O),C+ot*Z],F=J(0,.48,-1.1),$=J(0,.63,-.18),j=J(0,0,1);for(let q of Xi){let W=J(q,.09,.33),ot=J(q*.92,.28,-.42),ft=J(q*.9,-.11,-.43);s.tri(j,W,$,q===1?D:P),s.tri(W,ot,$,q===1?D:z),s.tri($,ot,F,D),s.tri(W,ot,ft,P),s.tri(ot,ft,F,Ms)}},_=a==="stone",P=_?"#403736":"#171529",D=_?"#846957":"#464456",z=_?"#c69866":"#838999",V=_?oi:Nl,N=_?2.08:3.92,R=_?1.51:1.14,B=_?1.04:.65;v(P,[[0,N,-2.15,0],[0,N,-1.39,R*.81,B*.68],[0,N,0,R,B],[0,N,1.04,R*.88,B*.85],[0,N,1.66,R*.48,B*.61],[0,N,1.82,0]],10);for(let U=-3;U<=3;U++){let L=U*.52,C=1-.047*U*U;for(let O=-4;O<=4;O++){if(!_&&O%2)continue;let X=O*.35+.106*(U%2);k(We(X)*R*C,N+sn(X)*C*B,U*.52,X,.36,.37,.54)}if(_){let O=N+B*C;g(D,[0,O,L],[0,O+.91-U*U*.053,L-.62],.26,0,5);for(let X of Xi)g(V,[X*.33,O,L],[X*.42,O+.41,L-.32],.096,0,4)}}l();for(let U of Xi)for(let L=-1;L<=1;L++){let C=[U*(_?1.59:2.84-.64*L*L),.075,L*(_?1.94:2.66)],O=[U*(_?1.44:1.98-.42*L*L),_?1.14:3.02,L*(_?1.45:1.96)],X=[U*.71,N-.27,L*.74],Q=[U*(_?1.37:1.49-.46*L*L),_?1.77:2.22,L*(_?1.32:1.58)],Z=[U*(_?1.53:2.44-.55*L*L),_?.47:1.78,L*(_?1.64:2.31)];if(_){v(P,[[...X,.43],[...Q,.51],[...O,.352],[...Z,.284],[...C,.338]],7);for(let[J,F,$]of[Q,O,Z])k(J+U*.29,F,$,U*1.22,.464,.346,.454);for(let J=-1;J<=1;J++)g(D,[C[0]+J*.178,.19,C[2]],[C[0]+J*.25,.046,C[2]+.53],.148,0,5)}else{g(P,X,Q,.233,.141),g(D,Q,O,.172,.119),v(ra,[[...O,.1],[...O.map((J,F)=>J*.75+Z[F]*.25),.224],[...Z,.12],[...C,0]],6);for(let J of[Q,O,Z])d(P,...J,.18);for(let J of[Q,O])d(Nl,J[0]+U*.156,J[1],J[2],.058,.08,.08)}l(U*(L?1:-1),_?1.98:2.28)}if(_){v(P,[[0,2.38,1.1,.81,.58],[0,2.17,1.94,.662,.562],[0,1.94,2.51,.47,.33],[0,1.73,2.95,.25,.18],[0,1.37,3.19,.095],[0,1.06,3.16,0]],8);for(let U=0;U<4;U++)k(0,2.84-U*.24,1.46+U*.437,0,.49-U*.074,.39,.44),g(D,[0,2.84-U*.24,1.46+U*.437],[0,3.56-U*.37,1.05+U*.43],.184,0);for(let U of Xi){v(P,[[U*.29,2,1.86,.319],[U*.41,1.67,2.42,.201],[U*.36,1.19,2.75,.114],[U*.31,.89,2.74,0]],6);for(let L=0;L<3;L++)k(U*(.69-.087*L),2.43-L*.137,1.54+L*.309,U,.26,.31,.343);d(Ms,U*.486,2.07,2.39,.141,.126,.243),l(),d(oi,U*.564,2.117,2.47,.081,.068,.124),l(0,0,.87)}}else{x(ra,[[0,N+.43,0],[0,5.15,0],[.48,5.39,-.14]],.043);for(let U of Xi)for(let L=0;L<3;L++){let C=U*(.784+L*.125),O=1.08-.51*L;d(ra,C,N,O,.294),d(Nl,C+U*.16,N,O+.138,.131)}g(ra,[0,N,1.18],[0,N,1.87],.634,.53,12),g(Ms,[0,N,1.85],[0,N,1.89],.48,.48,12),m(z,(U,L)=>[(.486+L)*sn(U),N+(.486+L)*We(U),1.89],.03),p("#680620",0,N,1.79,.491,.491,.261),l(),p(Nl,0,N,1.98,.31,.31,.169),d(cs,0,N,2.13,.109),l(0,0,1.3)}}else if(a==="thal"){b=.16;let _=["#26285b","#343269","#263969"][t%3],P="#6c8ac9";v(_,[[0,4.44,-2.21,0],[0,4.52,-1.89,.84,.719],[0,4.48,-.81,1.26,1.124],[0,4.18,0,1.13,.99],[0,3.93,.92,.691,.623],[0,3.54,1.43,.42,.369],[0,3.34,1.79,0]],o?9:14);for(let D of Xi){for(let z=0;z<4;z++){let V=.179+z*.182;x(P,[[D*V,4.63-.378*V,1.13],[D*(V+.13),5.21-.543*V,.068],[D*(V+.24),5.58-.565*V,-.916],[D*(V+.059),5.22-.47*V,-1.84]],.041,.023,3),d(z%2?oi:"#f26eff",D*(V+.24),5.58-.565*V,-.916,.068)}l(0,0,.34),y(D*.549,4.03,1.207,.184),x(P,[[D*.18,3.95,1.539],[D*.664,4.19,1.23],[D*.945,4.26,.736]],.084,.044),l()}for(let D=0;D<8;D++){let z=D*Gi/8+.34,V=1.83-1.41*We(z),N=2.76+.54*sn(z*2),k=(L,C,O=0)=>[L*sn(z+O),C,L*We(z+O)],R=[[0,3.69,0],k(.86,3.44),k(1.63,3.05,.132),k(N,2.01+.71*V,.21),k(N+.69,V+.62,.33),k(N+.77,V+.22,.47),k(N+.48,V,.59),k(N+.05,V+.21,.71),k(N-.16,V+.52,.74)],B=R.map((L,C)=>[...L,[.46,.42,.349,.248,.172,.125,.096,.058,0][C]]),U=[B[0],B[1]];for(let L=1;L<B.length-1;L++)for(let C of[.23,.77])U.push(B[L].map((O,X)=>O*(1-C)+B[L+1][X]*C));U.push(B.at(-1)),v(_,U,c+1);for(let L=1;L<7;L++){let[C,O,X]=R[L],Q=.387-.048*L;d("#d58668",C,O-Q,X,Q*.54,Q*.27,Q*.56),d(L%2?ws:oi,C+Q*.78*sn(z+.75),O+Q*.61,X+Q*.78*We(z+.75),.081-.007*L)}l(6,z,.23)}}else if(a==="arb"||a==="arch"){let _=a==="arb",P=_?"#878696":"#437abb",D=_?"#191933":"#275193",z=_?"#cb9754":"#8cefff",V=_?"#505775":"#508dd8";b=_?0:.147;let N=o?8:12;if(v(D,[[0,2.39,0,.481,.384],[0,2.73,0,.56,.417],[0,3.28,0,.441,.357],[0,4.06,0,.817,.53],[0,4.39,0,.93,.43],[0,4.66,0,.427,.28],[0,4.78,0,.201,.177]],N,!0),v(_?Ms:P,[[0,4.49,0,.317],[0,5.21,.084,.177],[0,5.66,.16,.24]],8),v(P,[[0,5.29,.402,.043,.072],[0,5.41,.34,.207,.233],[0,5.7,.17,.397,.51],[0,5.91,.126,.459,.569],[0,6.18,.068,.476,.535],[0,6.42,.04,.392,.408],[0,6.584,.014,.226,.239],[0,6.638,0,0]],N,!0),v(_?V:z,[[0,5.66,.68,0],[0,5.84,.679,.071],[0,6.198,.606,.056],[0,6.47,.4,.065],[0,6.67,0,.043],[0,6.46,-.34,0]],5),_){v(D,[[0,.07,0,1.04,.77],[0,1.73,0,.73,.49],[0,2.83,0,.54,.42]],N,!0);for(let k=0;k<12;k++){let R=k*Gi/12;g(k%3===0?z:V,[1.049*sn(R),.124,.774*We(R)],[.553*sn(R),2.76,.425*We(R)],.034,.02,4)}}l(0,0,_?0:.33);for(let k of Xi){for(let U=0;U<5;U++){let L=4.35-.294*U;x(z,[[0,L-.24,.568-U*.036],[k*(.469-.056*U),L,.459-U*.032],[k*(.812-.09*U),L+.064,.104]],.029,.018,3)}if(x(_?Wi:oi,[[k*.627,4.47,.36],[k*.174,4.239,.563],[0,3.762,.509],[0,2.46,.415]],.036),_){for(let U=0;U<3;U++){let L=4.55-U*.306;v(U%2?Ms:V,[[k*.392,L-.093,0,.26,.35],[k*.773,L,0,.274,.51],[k*1.052,L+.06,0,.178,.374],[k*1.31,L+.41,.06,0]],7),x(z,[[k*.391,L-.118,.26],[k*.76,L+.053,.51],[k*1.31,L+.41,.06]],.047,.012)}v(Ms,[[k*.29,4.47,-.072,.332,.37],[k*.443,4.996,-.172,.151,.373],[k*.55,5.36,-.327,0]],6),x(z,[[k*.185,4.31,.471],[k*.405,4.88,.221],[k*.55,5.36,-.327]],.043,.024),x(z,[[k*.129,5.51,.53],[k*.398,5.77,.432],[k*.617,6.04,-.237]],.02,.063,4),d(V,k*.444,6.019,.058,.114,.262,.304),d("#131322",k*.236,5.892,.568,.207,.163,.121)}l(0,0,_?0:.71),d(_?ws:cs,k*.241,5.911,.671,_?.061:.101,.054,.041),l(3,5.911,1.23);let R=_?[k*1.546,2.798+.31*k,.751]:[k*1.996,2.671,.56],B=[k*1.224,3.269,.123];v(D,[[k*.738,4.31,0,.229],[k*.976,4.166,0,.298],[...B,.169],[...R.map((U,L)=>.58*U+.42*B[L]),_?.297:.207],[...R,.142]],7),_&&v(D,[[R[0],1.338,.619,.302,.155],[R[0],R[1],.734,.225]],7),x(z,[[k*.966,4.274,.237],[k*1.28,3.26,.303],[R[0],R[1],.93]],.028,.016),d(P,...R,.173,.234,.16);for(let U=-1;U<=2;U++){let[L,C,O]=R;v(P,[[L+.066*U,C-.061,O+.081,.045],[L+.093*U,C-.249,O+.15,.039],[L+.117*U,C-.33,O+.201,.021]],4)}if(l(0,0,_?0:.531),_){if(k===1){g(Ms,[1.55,.07,.77],[1.55,5.39,.77],.069);for(let U of Xi)v(z,[[1.55,4.666,.77,.061],[1.55+U*.319,5.066,.77,.083],[1.55+U*.217,5.466,.77,.067],[1.55+U*.386,5.917,.77,0]],5);l(),d(oi,1.55,5.218,.77,.136,.286,.136)}}else{v(D,[[k*.246,2.62,0,.271],[k*.334,2.18,0,.28],[k*.398,1.541,.12,.17],[k*.444,1.139,0,.204],[k*.516,.318,0,.111]],7),d(P,k*.514,.28,.114,.137,.127,.29),x(oi,[[k*.124,2.479,.221],[k*.51,1.51,.186],[k*.507,.379,.113]],.029,.016,3),l(k,2.59,.69);let U=(L,C)=>[(3.2+C)*sn(L),4.08+k*.946*sn(L)+.43*We(L),(2.95+C)*We(L)];m(Wi,U,.107,40),m("#74523e",(L,C)=>{let O=U(L,.104);return O[1]+=C,O},.096,40);for(let L=0;L<24;L++){let C=L*Gi/24;d(oi,...U(C,.134),.052),L%2===0&&g(z,U(C,.106),U(C,-.274),.028,.018,3)}l(k*5,4.08,.29)}}for(let k=0;k<4;k++)d(oi,0,4.143-k*.458,.556-.032*k,.087,.172,.067);l(0,0,.92)}else if(a==="choir"){b=.224;for(let _ of Xi){let P=(D,z)=>{let V=4.98*D+(_<0?Hh:0);return[(3.48*D+z)*sn(V),3.79+(3.48*D+z)*We(V)*.79,.51*We(V*2)+.33]};for(let D=0;D<54;D++){let z=D/54,V=(D+1)/54,N=.225*(1-z*.83);s.tri(P(z,N),P(z,-N),P(V,N),"#ff8d2c"),s.tri(P(z,-N),P(V,-N),P(V,N),"#ffdf67")}}l(4,3.79,1.4),p(ws,0,3.79,0,.48),p(cs,0,3.79,.242,.313),l(0,0,1.73);for(let _ of Xi){let P=o?8:f?18:14,D=o?30:48;for(let z=0;z<P;z++){let V=z%4===0?ws:_===1?oi:z%3===0?"#bc59fe":"#387cdf",N=(k,R)=>{let B=Gi*z/P+k*(_===1?4.03:-2.94),U=.141+k*3.38+R;return[U*sn(B),3.79+U*We(B)*.864,U*.37*We(2*B+k*4)]};for(let k=0;k<D;k++){let R=k/D,B=(k+1)/D,U=(z%4===0?.072:.034)*(1-.68*R);s.tri(N(R,U),N(R,-U),N(B,U),V),s.tri(N(B,U),N(R,-U),N(B,-U),V),k%9===0&&d(V,...N(R,.04),.044)}}l(_*4,3.79,1.16)}}else throw Error("Unknown visitor "+a);l();let w=s.finish(),A=w.material.clone();A.flatShading=!1;for(let[_,P]of T)w.geometry.attributes.normal.array.set(P,_);let M={value:0},E={value:0},I={value:0},H={value:0};return w.geometry.setAttribute("motion",new $t(u,3)),A.onBeforeCompile=_=>{Object.assign(_.uniforms,{stride:M,blink:E,gesture:I,clock:H,drift:{value:b},offset:{value:h}}),_.vertexShader=`attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;
`+_.vertexShader.replace("#include <begin_vertex>",`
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
  `),_.fragmentShader=`varying float radiance;
`+_.fragmentShader.replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=diffuseColor.rgb*radiance;
  `)},w.material=A,w.castShadow=!1,r.add(w),r.userData={stride:M,gesture:I,clock:H,blink:E,trade:["watch","courier","neighbor","neighbor","artisan","scholar"][t%6]},r.scale.setScalar((a==="choir"?.79:a==="arch"?.89:1)*(.91+.047*(t%4))),r}var oa=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,a,o,f,c,h])=>({name:i,stone:new Et(t),fog:new Et(e),sky:new Et(n),glow:new Et(s),dark:r,magic:a,play:o,red:f,mist:c,speed:h,power:Math.min(1,r+a)})),Ka=oa[0],Kd=["104","405","210","540","012","074","620","746","081","502","018","041"],X6={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857",132:"047",133:"458",134:"310",135:"164",136:"285",137:"018",138:"548",139:"320",140:"685",141:"458"},Gh=new Map;function q6(i,t,e){if(e===0||i===t)return oa[i];if(e===512)return oa[t];let n=(i*10+t)*513+e;if(Gh.has(n))return Gh.get(n);let s=e/512,r=s*s*(3-2*s),a=oa[i],o=oa[t],f={name:r<.5?a.name:o.name};for(let c of["stone","fog","sky","glow"])f[c]=a[c].clone().lerp(o[c],r);for(let c of["dark","magic","play","red","mist","speed","power"])f[c]=a[c]+(o[c]-a[c])*r;return Gh.set(n,f),f}function t2(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=X6[i.id]||Kd[(i.id*7+Math.floor(i.id/5))%Kd.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function qi(i,t,e){if(!i?.culture)return Ka;let{u:n,v:s,order:r}=i.zones??=t2(i),a=t/i.w,o=e/i.h,f=o*n-a*s,c=a*n+o*s+.105*Math.sin(7*f)+.055*Math.sin(13*f+3*a*o),h=Math.min(512,Math.round(Math.abs(c)*1100));return q6(r[1],r[c>0?0:2],h)}function e2(i){if(!i.culture)return"";let{order:t}=i.zones??=t2(i);return t.map(e=>oa[e].name).join(" \xB7 ")}var ae=(()=>{try{let i=new URLSearchParams(location.search).get("look");return i?i==="real":localStorage.getItem("pirate-next.look")==="real"}catch{return!1}})(),Wh={value:1},yi={grass:0,sand:1,rock:2,block:3,leaf:4,wood:5,tile:6,brick:7,sea:8,bark:9},Fl=10,_r=512;function i2(i,t){if(!ae)return{value:null};let e=new Uint8Array(_r*_r*4*Fl);for(let r=0;r<e.length;r+=4)e.set(t,r);let n=new Do(e,_r,_r,Fl);n.wrapS=n.wrapT=Oi,n.magFilter=gi,n.minFilter=Ri,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let s=new Image;return s.onload=()=>{let r=document.createElement("canvas");r.width=_r,r.height=_r*Fl;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0),e.set(a.getImageData(0,0,_r,_r*Fl).data),n.needsUpdate=!0},s.src=i,{value:n}}var Xh=i2("textures/surface.jpg",[128,128,128,255]),qh=i2("textures/normal.jpg",[128,128,255,255]),aa=`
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
`,tc=i=>{i.uniforms.surfaces=Xh,i.uniforms.reliefs=qh},n2={};function s2(i){if(i.mat!==void 0)return i.mat;i.getHSL(n2);let{h:t,s:e,l:n}=n2,s=-1;return i.r>1||i.g>1||t>.07&&t<.17&&e>.85&&n>.55?s=-1:(t<.11||t>.95)&&n<.47&&e>.12&&!(t>.88&&n>.33)||t>.88&&n<.33?s=yi.wood:t>.19&&t<.47&&e>.25&&n<.62?s=yi.leaf:e<.22&&n<.6?s=yi.rock:s=yi.sand,i.mat=s}var r2=i=>["loft","guild"].includes(i)?yi.brick:["stone","roma","hellas","khmer","nile","andean","babel","sumer","wind"].includes(i)?yi.block:["longhouse","fjord","hale","rus","ranch","oar","malay","shelter"].includes(i)?yi.wood:yi.sand;function j6(){let i=mi.lambert;i.fragmentShader.includes("filmic(")||(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`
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
 `))}var Y6=`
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
}`;function o2(i,t,e,n,s,r){j6(),i.info.autoReset=!1;let a=new dr(1,1,ns),o=new Ii(1,1,{depthTexture:a}),f=new ys,c=new ur,h=new ne,u=new ce(new vs(2,2),new Ln({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:h},dusk:n,night:s,other:r,cost:Wh},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:Y6,depthWrite:!1,depthTest:!1}));return u.frustumCulled=!1,f.add(u),()=>{let{width:l,height:d}=i.domElement;!l||!d||((o.width!==l||o.height!==d)&&(o.setSize(l,d),h.set(1/l,1/d)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(f,c))}}var{PI:bi,sin:me,cos:ge,floor:Z6,abs:jh}=Math,Zn=bi*2,J6={velshari:"f3cd83 583561 244baf d68a37 61f7ff",lumen:"ffe3af a75073 fb9993 ffbe56 fff7c0",stone:"715661 302d43 464055 d98546 6ce4ff",myco:"b782bf 513855 643c99 e891c7 f2adff",thal:"276388 172c49 1070cf e85260 60f7fc",skaari:"7e849d 342e43 35476a c32637 ffc860",arb:"f4edd5 134859 307762 e6af4f 6dffb7",rem:"586377 1a2032 383a52 b03333 ff7048",choir:"64c9e2 373073 3353b6 f8c453 bcffff",arch:"89334b 351d3f 62214c e58041 edb0ff"},a2=Object.fromEntries(Object.entries(J6).map(([i,t])=>[i,t.split(" ").map(e=>"#"+e)])),$6=Object.fromEntries(Object.entries(a2).map(([i,t])=>[i,new Et(t[4]).multiplyScalar(2.2)])),ec=i=>a2[i];function Q6(i,t,e,n,s,r){let a=ge(s),o=me(s),f=(v,S,b)=>[t+r*(a*v+o*b),e+r*S,n+r*(a*b-o*v)],c=(v,S,b,w,A,M,E,I,H=0)=>i.part(v,S,...f(b,w,A),r*M,r*E,r*I,s+H),h=(...v)=>c("box",...v);function u(v,S,b,w,A,M=A,E=A){if(A>.74)return c("ball",v,S,b,w,A,M,E);let I=[S,b+M,w],H=[S-A,b-M*.51,w+E],_=[S+A,b-M*.51,w+E],P=[S,b-M*.51,w-E];d(v,I,H,_),d(v,I,_,P),d(v,I,P,H),d(v,P,_,H)}let l=(v,S,b,w,A,M)=>c("cylinder",v,S,b,w,A,M,A),d=(v,S,b,w)=>i.tri(f(...S),f(...b),f(...w),v),p=(v,S,b,w,A)=>{d(v,S,b,w),d(v,S,w,A)};function g(v,[S,b,w],[A,M,E],I){let H=Math.abs(b-M)>Math.abs(S-A),_=(P,D,z,V)=>[P+(H?V:0),D+(H?0:V),z];p(v,_(S,b,w,-I),_(S,b,w,I),_(A,M,E,I),_(A,M,E,-I)),Math.abs(E-w)>Math.abs(M-b)+Math.abs(A-S)?p(v,[S-I,b,w],[S+I,b,w],[A+I,M,E],[A-I,M,E]):p(v,[S,b,w-I],[S,b,w+I],[A,M,E+I],[A,M,E-I])}function x(v,S,b,w,A,M,E,I=0,H=0,_=Zn,P=20){let D=(z,V)=>{let N=(A+V)*ge(z),k=(M+V)*me(z);return[S+N*ge(I)+k*me(H)*me(I),b+k*ge(H),w-N*me(I)+k*me(H)*ge(I)]};for(let z=0;z<P;z++){let V=z*_/P,N=V+_/P;p(v,D(V,E),D(V,-E),D(N,-E),D(N,E))}}function m(v,S,b,w=10,A=0){let M;for(let[E,I,H,_=0,P=0,D=1]of b){let z=[];for(let V=0;V<w;V++){let N=Zn*V/w,k=I*(1+A*(me(3*N+E*.13)+.5*ge(5*N-E*.1)));z.push([v+_+k*me(N),E,S+P+D*k*ge(N)])}if(M)for(let V=0;V<w;V++){let N=(V+1)%w;I?p(H,M[V],M[N],z[N],z[V]):d(H,M[V],M[N],z[V])}M=z}}function y(v,S,b,w,A,M,E,I,H,_,P=0,D=!1){let z=(V,N,k=1)=>{let R=A+(M-A)*N/_,B=E+(I-E)*V/H,U=S*k*ge(R)*me(B),L=S*k*me(R);return[U*ge(P)-L*me(P),v+U*me(P)+L*ge(P),S*k*ge(R)*ge(B)]};for(let V=0;V<_;V++)for(let N=0;N<H;N++){let k=D?.04:0;p((N+3*V)%5?b:w,z(N,V),z(N+1-k,V),z(N+1-k,V+1-k),z(N,V+1-k)),D&&(N*7+V*3)%4===0&&p(D,z(N+.14,V+.24,1.01),z(N+.33,V+.24,1.01),z(N+.33,V+.35,1.01),z(N+.14,V+.35,1.01))}}function T(v,S,b,w,A,M,E){p(M,[v-w,S,b],[v+w,S,b],[v+w,S+A,b],[v-w,S+A,b]);for(let I=0;I<6;I++){let H=_=>[v+w*ge(_),S+A+w*me(_),b];d(M,[v,S+A,b],H(I*bi/6),H((I+1)*bi/6))}E&&x(E,v,S+A,b+.03,w,w,w*.13,0,0,bi,8)}return{part:c,box:h,post:l,orb:u,tri:d,panel:p,spar:g,halo:x,loft:m,shell:y,arch:T}}function Yh(i,t,e,n,s,r,a,o,f=!1,c="house"){let h=t.alien,[u,l,d,p,g]=ec(h),x=$6[h],{part:m,box:y,post:T,orb:v,tri:S,panel:b,spar:w,halo:A,loft:M,shell:E,arch:I}=Q6(i,e,n,s,r,a),H=c==="heart",_=c==="shed",P=Z6(jh(me(e*.131+s*.817))*4),D=H?17:_?7:f?14:8+P*1.41,z=H?24:o?10:7,V=[-1,1],N="#fffce4",k="#ffbd55",R=new Et("#ffdb82").multiplyScalar(2.1),B=(C,O,X=0)=>{for(let Q=0;Q<C;Q++){let Z=Q*Zn/C+X;O(me(Z),ge(Z),Q,Z)}};if(t.wet||h==="thal"){T(l,0,.12,0,8.3,1.07);for(let C of V)for(let O of V)y(l,5*C,-2,5*O,1.65,5,1.65)}else T(l,0,-1.25,0,8,3.7);function U(C,O=_?3:1.72){if(o){y(l,0,2.05,C-1.78,O*2,3.6,3.51);for(let X=0;X<6;X++){let Q=(Z,J)=>[O*ge(Z*bi/6),3.86+O*me(Z*bi/6),C-J];b(d,Q(X,0),Q(X+1,0),Q(X+1,3.47),Q(X,3.47))}I(0,.42,C,O,3.44,l,p);for(let X of V)w(p,[X*O,.36,C+.08],[X*O,3.94,C+.08],.22),w(x,[X*.31,1.9,C+.07],[X*.31,3,C+.07],.072);y(u,0,.31,C+.47,O*2+.9,.59,1.66)}}function L(C=5.65){M(0,0,[[.4,C+1.4],[1,C+.5,d],[5.2,C*.81,l],[6.12,C+.4,p],[6.51,C+.4,g],[7,0,d]],z),U(C+.5)}switch(h){case"velshari":{let X=function(Z,J,F,$){return[Z*F,C+J*F*.2+$,J*F]};L();let C=H?15:D+1,O=H?9:8.25;M(0,0,[[6,4],[7,2,u],[C,1.24,d]],z),m(o?"round":"ball","#198eaa",0,C,0,4,4,4),B(H?37:o?9:4,(Z,J,F)=>{let $=1.03*me(F*2.46),j=ge($),q=Z*j,W=J*j,ot=4.73+1.64*jh(ge(F*1.9));o&&v(F%2?"#64a978":"#acce86",3.65*q,C+3.65*me($),3.65*W,.88,.82,.89),w(F%3?k:x,[3.54*q,C+3.54*me($),3.54*W],[ot*q,C+ot*me($),ot*W],.18)});let Q=H?64:o?24:16;B(Q,(Z,J,F,$)=>{let j=me($+Zn/Q),q=ge($+Zn/Q),W=(ft,nt)=>X(Z,J,ft,nt),ot=(ft,nt)=>X(j,q,ft,nt);if(b("#6984a9",W(O,-.65),W(O,.65),ot(O,.65),ot(O,-.65)),b("#c2d4ff",W(O,.65),W(O-1,.65),ot(O-1,.65),ot(O,.65)),b(l,W(O,-.65),W(O-1,-.65),ot(O-1,-.65),ot(O,-.65)),o){let ft=nt=>X(me($+Zn/Q*.68),ge($+Zn/Q*.68),O+.07,nt);b(R,W(O+.07,-.4),W(O+.07,.27),ft(.27),ft(-.4))}F%(Q/8)||w("#b4ceff",W(3.7,0),W(O,0),.107)});for(let Z of V)(H||f)&&M(Z*5.37,-3,[[.45,2],[C*.59,1.2,d],[C+.4,.71,p],[C+1,.91,x],[C+5.4,0,p]],6);if(H)for(let Z of V){A("#a2d2ff",Z*8,14+Z*7,2,3.47,3.47,.051,.24,.35),y(p,Z*8,14+Z*7,2,2,.8,.89);for(let J of V)w(u,[Z*8,14+Z*7,2],[Z*8+3.33*J,14+Z*7,2-.8*J],.035)}break}case"lumen":{let C=H?18:D+2,O=H?12:8.78;(H||f)&&(E(C-1,O*.73,"#384796","#c080da",.16,1.56,0,Zn,H?28:12,H?6:3,0,x),A(R,0,C+.44,0,O*.75,O*.75,.131,0,1.54,Zn,36)),M(0,0,[[.46,4.5],[1.6,3,p],[4,1.85,d],[C-3,1.35,u],[C,4,N]],z),U(4.3),m(o?"round":"ball",R,0,C,0,3.6,2.32,3.6);let X=H?36:o?11:5;B(X,(Q,Z,J,F)=>{let $=C-4.7+1.85*ge(F*3+P),j=.7+.3*me(F*7),q=[0,C+1,0];for(let ot=1;ot<=4;ot++){let ft=F+ot*.135,nt=[O*ot*.25*me(ft),C+1+1.9*me(bi*ot*.25)+($-C-1)*ot*ot/16,O*ot*.25*ge(ft)];if(w(N,q,nt,.053),o&&ot<4&&(H||ot===2)&&v([u,d,x][(ot+J)%3],...nt,.67*j,.95*j,.67*j),H||ot===4){let et=2*bi/X;w("#ffc3c9",nt,[O*ot*.25*me(ft+et),nt[1]+1.85*(ge((F+et)*3+P)-ge(F*3+P))*ot*ot/16,O*ot*.25*ge(ft+et)],.031)}q=nt}let W=Math.max(1,$-1.8-jh(ge(J*4))*6);w(p,q,[q[0]*.97,W,q[2]*.97],.049),o&&v(R,q[0]*.97,W,q[2]*.97,.22,.31,.22)});break}case"skaari":case"stone":{let C=h==="stone",O=H?4:f?3:D>10?2:1,X=5.25,Q=1+O*X,Z=C?8.23:7.9,J=5.79;for(let F=0;F<O;F++){let $=1+X*F,j=Z-F*(C?.14:.71),q=J-F*.47;if(M(0,0,[[$-.6,j,l,0,-1,.68],[$+2.48,j-.24,F%2?l:d,0,-1,.68],[$+2.82,j-.09,u,0,-1,.68],[$+X-.57,j-.6,F%2?d:l,0,-1,.68],[$+X-.55,0,u,0,-1]],8,.042),y(l,0,$+2.17,q-.97,j*1.52,4.97,2.94),y(u,0,$,q+.38,j*1.74,.52,2.96),C)for(let W of V){let ot=W*3.52;if(I(ot,$+.32,q+.58,2.26,1.44,"#ff9639","#6e3823"),o){I(ot,$+.32,q+.65,1.65,1,R);for(let ft=-1;ft<=1;ft++)w(l,[ot+ft*1.45,$+.3,q+.71],[ot+ft*1.45,$+3.1,q+.71],.107);w(l,[ot-2.22,$+1.71,q+.74],[ot+2.22,$+1.71,q+.74],.109)}}else{for(let W=-2;W<=2;W++){let ot=j*.274*W;I(ot,$+.32,q+.58,j*.105,2.42,W%2?R:"#ff9039")}if(o||f){let W=j*.61;w(l,[W,$,q+1.65],[W,$+6.74,q+1.65],.105),S(p,[W,$+6.73,q+1.65],[W+2.9,$+5.64,q+1],[W,$+4.76,q+1.65])}}}if(C){for(let $ of V)w(l,[$*1,1,7.45],[$*1,Q+4,5.5],.16),w(p,[$*3,Q,1],[-$*.88,Q+5,1],.24);y(p,0,Q+5,1,3,.67,1.23);let F=Q*.69+1.3;y(l,0,F,6.49,1.78,3.22,1.39),y(R,0,F,7.21,1.34,1.26,.14)}else M(0,0,[[Q-.69,Z-O*.73],[Q+1,4.39,d,-1,-1],[Q+3+P,0,u,-2,-2]],7,.1);U(7.41,C?1.22:1.39);break}case"myco":{let O=function(X,Q,Z,J,F){let $=F?z:8;M(X,Q,[[.32,J*.72],[Z*.27,J*.39,l],[Z*.61,J*.2,d,.4],[Z*.83,J*.43,u],[Z*.92,J*.84,d],[Z,J,l],[Z+.31,J,x],[Z+J*.24,J*.66,"#873ed9"],[Z+J*.34,0,l]],$,.073),F&&o&&B(H?24:9,(j,q,W,ot)=>{let ft=[j*1.92,Z*.58,q*1.92],nt=[j*4.26,Z*.84,q*4.26],et=[j*8.04,Z+.09,q*8.04];w(W%2?p:l,ft,nt,.179),w(l,nt,et,.18);let rt=W%2?x:"#36e6ff";if(w(rt,nt,[me(ot+.28)*7.76,Z,ge(ot+.28)*7.76],.064),v(rt,j*5.92,Z*.9,q*5.92,.21,.45,.21),H){let K=ot+1.43;w(p,[j*2,Z*.32,q*2],[me(K)*2.58,Z*.73,ge(K)*2.58],.123),w("#8dfdff",[j*6.55,1,q*6.55],[j*2.4,Z*.5,q*2.4],.054)}})},C=1.32*D;O(0,0,C,7.8,!0),B(H?6:o?3:2,(X,Q,Z)=>{let J=C*(.3+.13*(Z%3)),F=H?8:5.38;if(O(X*F,Q*F,J,H?4:2.85,!1),H){let $=(Z+.5)*bi/3+1,j=[me($)*7,J*.86,ge($)*7];w(x,[X*F,J,Q*F],j,.068),w(x,j,[me($+.524)*F,C*(.3+.13*((Z+1)%3)),ge($+.524)*F],.068)}},1),U(5.83);break}case"thal":{let O=function(X,Q,Z,J,F){if(M(X,Q,[[0,J],[1,J,"#fa6232"],[2,J*.95,l],[Z*.47,J*.66,"#173a51"],[Z*.59,J*.57,l],[Z*.61,J*.61,u],[Z*.86,J*.33,l],[Z,J*.22,d],[Z+.5,0,p]],F,.106),o&&F>8)for(let $=1;$<=3;$++)B(H?9:3,(j,q,W)=>{let ot=Z*.23*$,ft=J*(1-.19*$),nt=W%2?x:R;v("#2181c5",j*ft,ot,q*ft,ft*.56,ft*.43,ft*.56),v(nt,j*ft*1.47,ot+.11,q*ft*1.47,.34,.33,.34)},$*1.1)},C=D*1.42;O(0,-1,C,5.43,z);for(let X of V)O(X*5.34,-2,C*(.6+.19*X),2.93,7);if(o&&B(H?30:14,(X,Q,Z,J)=>{if(Q>.93)return;let F=X*7.26,$=Q*7.26,j=2.45+1.84*me(Z*1.74);w("#f2d9bb",[F,0,$],[F+.39,j,$],.08),w("#f2d9bb",[F+.39,j,$],[F+.18,j+.58,$+.2],.08),v("#ff455d",F+.18,j+.57,$+.2,.28,.54,.28)}),U(5.12),H)for(let X=0;X<3;X++)A(x,0,C+X*1.35,0,3+X*1.5,3+X*1.5,.067,0,1.43);break}case"arb":{let C=D+4;M(0,0,[[.32,7.7],[2,6.64,p],[6,5.71,"#33415b"],[C*.8,1.76,l],[C,0,u]],z);let O=H?18:o?9:5;B(O,(X,Q,Z)=>{let J=C*(Z%2?.92:1.4),F=[6.92*X,1,6.92*Q],$=[4.81*X,J*.63,4.81*Q],j=[6.09*X,J,6.09*Q],q=[$[0]-Q*1.11,$[1],$[2]+X*1.11],W=[$[0]+Q*1.11,$[1],$[2]-X*1.11];S("#29334b",F,q,W),S("#596889",q,W,j),w(p,F,$,.104),w(p,$,j,.095),o&&(w("#59cfff",[F[0],2,F[2]],q,.06),v(R,...$,.28,.57,.28))},bi/O),U(7.17),m(o?"round":"ball",x,0,C,0,3.96,3.96,3.96);for(let X of V)E(C,5.11+X*.55,"#15283a",l,-.18,.18,.21,Zn-.4,H?30:14,2,.65*X,o?x:!1);H&&B(6,(X,Q,Z)=>{M(8.19*X,8.19*Q,[[1,1.4],[11,.78,l],[12,1.1,p],[12.4,.93,x],[18,0,"#354466"]],6)},bi/6);break}case"rem":{let C=D*.78;M(0,0,[[.5,6],[C*.49,7.47,"#363645",-.3,0,.86],[C*.78,7.26,u,.55,0,.9],[C*1.19,6.38,d,-.87],[C*1.49,4.58,"#484253",.46],[C*1.62,0,l,2]],z,.143),o&&B(H?18:9,(X,Q,Z,J)=>{let F=[X*7.66,1,Q*7.66],$=[X*8.2,C*.68,Q*8.2],j=[X*5.3+.3,C*1.44,Q*5.3];w(p,F,$,.046),w(p,$,j,.054),w(p,$,[me(J+Zn/(H?18:9))*8.2,C*.68,ge(J+Zn/(H?18:9))*8.2],.057),v(x,...$,.176,.19,.176),v(l,6*X,C*(.69+.38*me(Z*5)),6*Q,1.23,1.76,1.47)});let O=C*1.05+1.33;if(v(l,0,O,6.31,3.01,3.05,1.42),v("#e71c1b",0,O,7.28,2.26,2.24,.93),v(x,0,O,7.94,1.4,1.33,.53),A(p,0,O,7.42,2.66,2.66,.19),U(7.84),H)for(let X=0;X<9;X++)for(let Q=0;Q<3;Q++){let Z=X*1.26,J=Q*1.65,F=22+X*.72+Q*1.21;v(l,Z,F,J,.76,.5,.62),v(x,Z,F,J+.52,.19);for(let $ of V)w(u,[Z,F,J],[Z-.48,F-.58,J+$*.91],.063)}break}case"choir":{let C=D*.47;M(0,0,[[.5,7.56],[C,7.91,d],[C+2,7.26,u],[C+4.34,5.25,"#639dff"],[C+5.56,0,g]],z),U(8);let O=H?9:o?5:3;for(let X=0;X<O;X++){let Q=X*bi/O,Z=D*(.73+.32*ge(X*2.44+P)),J=6.93,F=.39*me(X*1.65+P),$=(W,ot)=>[J*ge(W)*ge(Q)+ot*me(Q),C+Z*me(W),-J*ge(W)*me(Q)+ot*ge(Q)],j=H?32:o?12:8,q;for(let W=0;W<=j;W++){let ot=W*bi/j,ft=Z*me(ot)*F,nt=$(ot,ft);W&&w(X%2?x:R,q,nt,H?.21:.11),o&&W%3===0&&v(x,...nt,.19),W&&o&&w("#69beff",$(ot-bi/j,ft-.45*ge(ot*11)),$(ot,ft+.45*ge(ot*11)),.06),q=nt}}if(H){m("round",R,0,C+6,0,1.84,1.94,1.84);for(let X=0;X<7;X++){let Q;for(let Z=0;Z<29;Z++){let J=Z*.39,F=Z*.19+X*Zn/7,$=[J*me(F),C+6+J*ge(F),2*me(Z*.41)];Z&&w(X%2?x:R,Q,$,.081),Q=$}}}break}case"arch":{L(5.03);let C=D+2,O=7.51;H&&(A(R,0,8,0,4,4,.21,0,1.54),B(7,(Q,Z)=>w("#83b7ff",[Q*4,8,Z*4],[Q*1.6,C-6,Z*1.6],.067))),m(o?"round":"ball",R,0,C,0,3.78,3.78,3.78);let X=H?36:o?12:8;for(let Q=0;Q<(o?2:1);Q++){let Z=O-1.77*Q,J=Q?"#ba4327":"#631f23",F=.81-Q*.39,$=Q?.61:.32;E(C,Z,J,Q?"#ea7632":"#461629",-1.52,1.52,F,Zn-F,X,H?12:o?7:4,$,o?R:!1);for(let j of V)E(C,Z,J,p,j*F*.85,j*1.52,-F,F,H?9:4,H?4:2,$)}A(p,0,C,0,8.92,8.92,.18,.18,1.33),o&&A("#80deff",0,C,0,8.47,8.47,.074,.18,1.33),H&&(A(l,0,C+5,0,11,11,.61,0,1.48,Zn,48),A(R,0,C+5,0,11,11,.12,0,1.45,Zn,48),B(16,(Q,Z)=>w(p,[Q*7,C+1,Z*7],[Q*11,C+5,Z*11],.079)));break}}}function c2(i,t,e,n,s){i.blocks.push([e,s,23]),Yh(i,t,e,n,s,0,2.6,!0,!0,"heart")}var K6={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function ls(i){if(i.alien)return ec(i.alien);if(!i.paint){let t=K6[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function ai(i,t,e,n,s,r,a,o,f=!1,c="house"){if(t.alien)return Yh(i,t,e,n,s,r,a,o,f,c);let h=t.culture,u=qi(t,e,s),[l,d,p,g,x]=ls(t).map((F,$)=>{let j=new Et(F);return $===4?j.lerp(u.glow,u.power*.88):j.lerp(u.stone,u.power*($===1?.14:.42)).multiplyScalar(1-u.dark*.68)});ae&&(l.mat=r2(h),d.mat=yi.wood,p.mat=yi.tile);let m="#28253a",y=new Et("#ffb752").lerp(u.glow,u.power).multiplyScalar(1+u.power*.65),T=(...F)=>F.includes(h),{sin:v,cos:S,PI:b}=Math,w=S(r),A=v(r),M=t.wet||T("malay"),E=T("arctic","ger"),I=M?2.35:t.cold?.75:.28,H=(F,$,j)=>[e+a*(F*w+j*A),n+a*($+I),s+a*(j*w-F*A)],_=(F,$,j,q,W,ot,ft,nt)=>i.part(F,$,...H(j,q,W),a*ot,a*ft,a*nt,r),P=(...F)=>_("box",...F),D=(F,$,j,q,W,ot)=>_("cylinder",F,$,j,q,W,ot,W),z=(F,$,j,q)=>i.bar(F,H(...$),H(...j),a*q),V=(F,$,j,q)=>i.tri(H(...$),H(...j),H(...q),F),N=(F,$,j,q,W)=>{V(F,$,j,q),V(F,j,q,W)},k=c==="shed"?1:h==="loft"?f?6:3+t.id%2:T("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:f||T("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,R=k*8+1,B=(F,$,j)=>_("roof",j,0,F+$*.32,0,$*1.38,$*.64,$*1.32),U=(F,$,j,q=9,W=9)=>{for(let ot of[-1,1])V(l,[-7,F,7*ot],[7,F,7*ot],[0,F+$,7*ot]),N(j,[q*ot,F,-W],[q*ot,F,W],[0,F+$,-W],[0,F+$,W]),o&&z(d,[q*ot,F,W],[0,F+$,W],.39);P(d,0,F+$,0,.75,.75,W*2+.4)},L=u.dark,C=u.magic,O=u.play,X=.5+.5*v(e*31+s*.37);if(o&&L>.08)for(let F of[-1,1]){let $=6.6*F,j=Math.min(13,R),q=T("longhouse","arctic","hale")?10.2:8.1,W=L*(4+X*7);z(d,[$,0,q],[$+F*L,j*.64,q+.35],.36),z(d,[$+F*L,j*.64,q+.35],[$-.9*F,j,q],.32),z(d,[$-.9*F,j,q],[$+2*F*L,j+W,q+.6],.26),V(d,[$,j+W*.4,q],[$+F*L,j+W*.62,q],[$-F*3*L,j+W*1.13,q]),L>.35&&(z(d,[$,j,q],[$-F*1.8,j-2,q+.43],.12),_("ball",y,$-F*1.8,j-2.5,q+.43,.52*L,1.14*L,.52*L))}if(o&&C>.07){let F=T("longhouse","arctic","hale")?10.45:8.35;for(let $ of[-1,1]){let j=6.4+C*(2+X*4);z(x,[$*3.5,.2,F],[$*3.5,6.4,F],.18),z(x,[$*3.5,6.4,F],[0,j,F],.19),O>.18&&_("ball",$===1?y:g,$*3.5,7,F,1.16*O,1.48*O,1.16*O)}_("ball",y,0,6.4+C*(2+X*4),F,.85*C,1.65*C,.85*C)}if(M){P(d,0,-.32,0,16,.72,15);for(let F of[-6,0,6])for(let $ of[-6,6])P(d,F,-3,$,1,6,1);if(o)for(let F=0;F<4;F++)P(d,0,-.55*F-.32,7.7+F*.78,4.6,.62,.95)}else P(t.cold?"#798da2":d,0,-1.6,0,15.2,3.35,14.2);if(h==="shelter"){for(let F of[-1,1])_("ball",l,5*F,3,0,4,7,8);_("ball",p,0,9,-1,11,5,10),P(m,0,4,-4,11,8,4),o&&(V(g,[-6,0,7],[0,9,4],[1,0,8]),z(d,[6,0,8],[0,10,4],.43),z(d,[-6,0,8],[0,10,4],.43),_("cone",y,3,1.1,6,1.2,2.6,1.2));return}if(E){if(h==="ger"){D(l,0,3.6,0,8,7.2),_("cone",p,0,10,0,8.6,6.5,8.6),D(d,0,13,0,1.9,1.1);for(let F of[1,6.4,7.1])D(F===6.4?g:d,0,F,0,8.15,.45);if(o)for(let F=0;F<12;F++)z(d,[7.9*v(F*b/6),7,7.9*S(F*b/6)],[0,13,0],.1)}else{if(_("round",p,0,.25,0,9.3,10,9.3),o)for(let F=1;F<5;F++)D(l,0,F*1.75,0,9.15*Math.sqrt(1-(F*.17)**2),.31);P(l,0,2.3,7,6.4,4.6,6),_("round",p,0,4,7,3.35,2.1,3.6)}P(d,0,2.8,h==="ger"?8:10,4.6,5.8,.6),P(h==="ger"?x:m,0,2.4,h==="ger"?8.4:10.4,3.4,4.9,.4);return}if(h==="longhouse"){P(l,0,3,0,12,6,20);for(let F=0;F<8;F++){let $=(j,q)=>[6.3*S(j*b/8),6+6*v(j*b/8),q];N(F%2?l:p,$(F,-10),$(F,10),$(F+1,-10),$(F+1,10));for(let j of[-1,1])V(l,$(F,j*10),$(F+1,j*10),[0,6,j*10]);if(o)for(let j=-10;j<=10;j+=5)z(d,$(F,j),$(F+1,j),.18)}P(m,0,3,10,4,6,.5);return}if(h==="hale"){P("#494944",0,-.25,0,16,.84,15);for(let F of[-1,1])for(let $ of[-6,0,6])D(d,6*F,4,$,.45,8);if(P(l,0,3,-6,13,6,1),U(6,10,p,10,10),o)for(let F=-9;F<=9;F+=2)for(let $ of[-1,1])z(x,[0,16,F],[$*10,5.4,F],.16);return}P(l,0,R/2,0,15,R,14);let Q=t.wet?10.3:9;if(o){P(d,0,.72,0,15.45,1.44,14.44),P(t.cold?"#dee9f5":x,0,1.46,0,15.66,.22,14.67),P(d,0,R-.33,0,15.93,.49,14.83);for(let F=0;F<k;F++){let $=F*8+4;F&&P(d,0,$-4,0,15.4,.55,14.4);for(let j of[-1,1]){let q=T("loft","white")?4.35:T("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;P(d,j*4.65,$,7.11,q+.6,4.45,.33),P(u.power>.35?y:t.dry?m:(F+t.id)%2?y:"#6fb5cf",j*4.65,$,7.34,q,3.9,.19);let W=(et,rt,K)=>[j*et,$+rt,K],ot=(et,rt,K,Y,G,it)=>N(it,W(et,Y,rt),W(et,G,rt),W(et,Y,K),W(et,G,K)),ft=q*.56;P(d,j*7.6,$,0,.4,4.5,q+.5);let nt=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(ot(7.83,-ft,ft,-1.94,1.94,m),ot(7.85,-ft+.15,ft-.15,-1.45,1.81,nt),V(t.dry?"#825943":"#b4d9e2",W(7.88,1.8,-ft+.16),W(7.88,.16,-ft+.16),W(7.88,1.8,ft-.16)),ot(7.91,-.093,.093,-1.93,1.92,d),ot(7.91,-ft,ft,.45,.66,d),q>2&&(P(t.cold?"#f2f4ff":x,j*7.84,$-2.15,0,1.21,.28,q+1.31),P(d,j*7.81,$+2.28,0,.96,.43,q+1.1)),F===0&&!t.cold&&!t.dry&&T("edo","han","guild","tudor","paraty","salon","colonial","roma")){P(d,j*8,$-2.51,0,1.26,.76,q+.53);for(let et=0;et<6;et++){let rt=(et-2.5)*.56,K=-1.97+v(e+et)*.24;V(et%2?"#418457":"#65ad42",W(8.2,-2.12,rt-.42),W(8.2,-2.15,rt+.41),W(8.65,K+.59,rt)),V(et%3?"#ff6277":"#ffc358",W(8.73,K,rt-.29),W(8.73,K+.37,rt+.24),W(8.73,K-.24,rt+.17))}}P(d,j*4,$,-7.15,q,4,.45),q>2&&P(d,j*4.65,$,7.5,.25,4,.2),T("tudor","guild","edo","han","loft","rus","colonial","salon")&&P(d,j*7.2,$,7.12,.55,9,.62)}}P(d,0,3.1,7.12,4.7,6.4,.64),P(h==="swahili"?d:g,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&P(p,0,7.35,8.4,13,.45,3.3),t.cold&&(P(x,0,3,8.2,5,6.5,2.4),P(d,0,2.7,9.53,3.6,5.7,.3))}let Z=(F,$=p,j=16)=>P($,0,F,0,j,.91,j-.5),J=(F,$,j)=>{for(let q=0;q<$;q++){let W=16-q*12/$;P(q%2?j:l,0,F+2+q*4,0,W,4,W),Z(F+4+q*4,q%2?x:d,W+.7)}};switch(h){case"nile":Z(R,g),Z(R+1,x,17);for(let F of[-1,1]){let $=F*6;P(l,$,R*.52,7.7,4,R+3,3),P(d,$,R+2,7.7,4.5,.7,3.5),f&&(D(x,$,R+6,7.7,.76,9),_("cone",x,$,R+11,7.7,1,2,1))}P(g,0,7,8,9,1,1),_("ball",x,0,8,8,.95,.95,.5);break;case"sumer":if(J(R,f?5:2,p),o)for(let F=-2;F<=2;F++)P(d,F*3,R-1,7.6,1,.9,1.45);break;case"babel":Z(R,x),Z(R-2,g),Z(1,x);for(let F=-3;F<=3;F++)P(F%2?p:g,F*2,R+1,6,1.3,2,2);for(let F of[-1,1]){P(p,F*6,R/2+2,7.7,3,R+5,3);for(let $=3;$<R+4;$+=4)_("ball",x,F*6,$,9.24,1,.72,.24)}f&&J(R+2,3,g);break;case"hellas":case"roma":case"salon":Z(R,x,18);for(let F of[-7,-3,3,7])D(x,F,R/2,9,.53,R),P(x,F,R-.65,9,1.65,1,1.65),D(x,F,.5,9,.89,.85);if(P(x,0,R,8,18,1.4,5),h==="hellas")U(R+1,4.2,p,9.6,10.4),V(x,[-9,R+1,10.3],[9,R+1,10.3],[0,R+5,10.3]),V(g,[-6,R+1.55,10.4],[6,R+1.55,10.4],[0,R+4.3,10.4]);else if(h==="roma"){if(B(R+1,10,p),o)for(let F of[-5,0,5])_("round",d,F,R-2.6,7.8,2,2.35,.52),_("round",x,F,R-2.9,8,1.53,2,.55);f&&_("round","#28857e",0,R+5,0,6,8,6)}else{P(p,0,R+2,0,14,4,13),B(R+4,8,p);for(let F of[-4,0,4])P(x,F,R+2,6.7,2.3,3,1);f&&_("round",g,0,R+8,0,4,5,4)}break;case"pueblo":Z(R,l),P(l,-2,R+3,-2,10,7,10),P(d,-2,R+3,3.2,2.2,3.4,.3);for(let F=-3;F<=3;F++)D(p,F*2,R,7,.38,1.5);if(o){for(let F of[3,5])z(d,[F,0,10],[F,R+3,6.5],.23);for(let F=1;F<10;F++)P(d,4,F,10-F*.29,2.4,.25,.4)}break;case"sahel":Z(R,l);for(let F of[-6,-2.5,2.5,6]){P(p,F,R/2,7.3,1.2,R+3,1.8),_("cone",l,F,R+2,7.3,1.15,3,1.15);for(let $=2;$<R;$+=3)P(d,F,$,8.5,.48,.46,2.4)}f&&_("cliff",p,0,R+6,0,4,13,4);break;case"swahili":case"stone":case"wind":Z(R,l);for(let F of[-1,1])P(d,F*2.4,3.6,7.7,.7,7.3,.82);if(P(d,0,7.4,7.7,5.8,.8,.8),h==="swahili"){if(o)for(let F of[-1,1])for(let $=1;$<=5;$++)_("ball",x,F*1.25,$,7.88,.14,.14,.17);P(d,0,R,8,16,.8,4);for(let F=-7;F<=7;F++)P(d,F,R+1,9.8,.28,2,.31)}else if(h==="wind"){P(l,3,R+6,0,6,13,5);for(let F=-1;F<=1;F++)P(m,3+1.6*F,R+8,2.6,.98,6,.32);P(d,3,R+12,0,7,1,6),_("round",p,-3,R,0,4,4,4)}else if(_("round",p,0,R,0,7,4.3,6),o)for(let F=1;F<R;F+=1.4)P("#c5ab87",0,F,0,15.08,.14,14.05);break;case"white":for(let F=0;F<=k;F++)P(l,0,F*8+.3,1,16,1,18),_("cylinder",l,5,F*8+.3,7,3.1,1,3.1),F<k&&P("#274b61",0,F*8+5,7.6,14,1.9,.3);P(l,-3,R+1,0,6,3,9);break;case"loft":if(Z(R,d),Z(R+.8,p,17),o)for(let F=0;F<k;F++){P(d,0,F*8+1,8.4,6,.36,2);for(let $ of[-2.6,2.6])z(d,[$,F*8+1,9],[$,(F+1)*8+1,9],.17);z(d,[-2.6,F*8+1,9],[2.6,(F+1)*8+1,9],.25)}if(f||e%3>1){for(let F of[-1,1])for(let $ of[-1,1])P(d,2.5*F,R+3,2.5*$,.6,6,.6);D("#995136",0,R+8,0,4,7);for(let F of[5,10])D(d,0,R+F,0,4.2,.44);_("cone",p,0,R+13,0,4.5,3,4.5)}else D(l,4,R+7,-4,1.4,16);break;case"han":case"edo":for(let F=0;F<(h==="han"?2:1)+(f?1:0);F++){let $=R+F*5,j=Q-F*1.4;F&&P(l,0,$-2,0,1.46*j,5,1.4*j),P(d,0,$,0,2*j,1,2*j),B($+.4,j,p);for(let q of[-1,1])for(let W of[-1,1])V(p,[q*j,$,W*4],[q*4,$,W*j],[q*(j+1),$+(h==="han"?4:2),W*(j+1)]),o&&P(g,q*.8*j,$-.65,W*.8*j,2,1.3,2)}if(o){for(let F of[-1,1])if(_("round",g,F*3,6.5,8.2,.72,1.23,.72),h==="edo")for(let $=0;$<5;$++)P(d,F*(3.2+$*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":J(R,f?5:2,h==="khmer"?p:g);for(let F=-2;F<=2;F++)F&&P(d,F*3.2,R/2,7.6,1,R,1.3),o&&_("ball",x,F*2,R+2,7.3,.95,1.21,.82);_("round",x,0,R+(f?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":U(R,h==="ranch"?4:6,p,9.5,Q),P(p,0,7.5,8.7,17,.68,4.7);for(let F of[-7,-3,3,7])P(h==="paraty"?d:x,F,3.65,10.5,.54,7.4,.54);if(h==="ranch"){if(P(d,5,R+3,-3,2.2,9,2.2),o)for(let F=1;F<9;F++)P(x,0,F,-7.05,15,.12,.14)}else if(h==="paraty"){for(let F of[-1,1])for(let $ of[-1,1])P(g,4.65*F+$*1.98,4,7.54,1.1,4.2,.48);Z(R,d)}else P(x,-5,R+3,-3,2.4,11,2.4);break;case"andean":U(R,9,p,9.3,Q);for(let F=1;F<9;F+=1.8)P(d,0,F,0,15.2,.14,14.15);for(let F of[-1,1])z(d,[2.35*F,0,8.15],[1.58*F,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":U(R,h==="oar"?5:10,p,10,10);for(let F of[-1,1])z(d,[F*9,R,10],[-F*2,R+(h==="oar"?7:13),10],.44),h==="fjord"&&_("cylinder",g,F*4,5,8,1.8,.6,1.8),h==="oar"&&z(x,[F*7,1,8],[F*4,R+4,9],.32),h==="malay"&&V(g,[F*8,R,10],[0,R+10,10],[F*5,R+9,10]);break;case"rus":if(U(R,10,p),o)for(let F=1;F<R;F+=1.3)P(d,0,F,0,15.5,.38,14.2);f&&(D(x,0,R+10,0,3.4,8),_("round",g,0,R+15,0,5,5,5),_("cone",g,0,R+20,0,4,8,4),D(x,0,R+24,0,.26,5));break;case"tudor":case"guild":U(R,11,p);for(let F of[-1,1])z(d,[7*F,R,7.5],[0,R+9,7.5],.35);if(h==="tudor"){for(let F=-2;F<=2;F++)P(d,2.1*F,R+2,7.4,.55,5,.61);for(let F of[-1,1])z(d,[7*F,8,7.8],[2*F,R,7.8],.34)}else f&&(D(d,0,R+10,0,3,9),_("cone",p,0,R+21,0,4,14,4));break}}var{cos:Be,sin:_e,PI:rn,hypot:F7}=Math,Zs="#67412e",mn="#fff0bd",zn="#efb64d",fs="#292336",Ol=["#f04b31","#ffba25","#92bf43","#9e5585"],Bl=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function ki(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function f2(i,t,e,n,s,r){let[,a,o,f]=ls(t),h=qi(t,e,n).glow.clone().multiplyScalar(1.55);for(let u of[-1,1])for(let l of[-1,1]){let d=e+u*10.7,p=n+l*13.6,g=s(d,p);if(roadDistance(t,d,p)<6||coastDistance(t,d,p)<18)continue;let x=(S,b,w)=>[d+u*S,g+b,p+w],m=(S,b,w,A,M,...E)=>i.part(S,b,...x(w,A,M),...E),y=(S,...b)=>m("box",S,...b);if(t.alien){m("cylinder",a,0,1,0,2.2,2.8,2.2),m("cylinder",f,0,2.45,0,2.45,.32,2.45);for(let S=-1;S<=1;S++){let b=S?3.4:4.25;m(t.alien==="rem"?"box":t.alien==="myco"?"round":"ball",S?o:h,0,b,S*1.45,.78,S?.7:1.44,.78)}i.blocks.push([d,p,2.45]);continue}let T=(t.id+3*u+l+8)%5,v=u===l?f:Bl[T];if(r&&u!==l){for(let S of[-1,1]){m("cliff",a,0,1,S*1.34,1,2.5,1);for(let b of[.35,1.73])m("cylinder",fs,0,b,S*1.34,1.02,.19,1.02)}i.blocks.push([d,p,2.45]);continue}for(let S of[-1,1])i.bar(a,x(-2,0,S*3.6),x(-2,5.8,S*3.6),.15),i.bar(a,x(2,0,S*3.6),x(2,7.3,S*3.6),.17),i.bar(Zs,x(-2,5.8,S*3.6),x(2,7.3,S*3.6),.15);for(let S=0;S<8;S++){let b=S-4,w=S%2?mn:v;ki(i,x(-2.4,5.7,b),x(2.45,7.51,b),x(2.45,7.51,b+1),x(-2.4,5.7,b+1),w),i.tri(x(-2.4,5.7,b),x(-2.4,5.7,b+1),x(-2.4,5,b+.5),w)}y(a,-.9,.92,0,2.3,2,7);for(let S of[.32,1.91])y(zn,-2.11,S,0,.15,.12,7.1);for(let S=-1;S<=1;S++){y("#b07642",-1,2.1,S*2.23,2,.42,2.11);let b=Ol[(T+S+1)%4];for(let w=0;w<5;w++)m("ball",b,-1+.49*Be(w*1.57),w===4?2.99:2.53,S*2.23+.5*_e(w*1.57),.41,.39,.4)}m("ball",h,-2.15,4.68,3.61,.52,.77,.52),m("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([d,p,3.97])}for(let u of[-1,1])for(let l of[-1,1]){let d=e+u*11.5,p=n+l*47,g=s(d,p);if(!(roadDistance(t,d,p)<7||coastDistance(t,d,p)<15)){i.part("cliff",a,d,g+1,p,1.8,2.4,1.8),i.part("cylinder",zn,d,g+2,p,1.61,.15,1.61),r||(i.bar(a,[d,g+1,p],[d,g+9,p],.21),i.part("round",h,d,g+9,p,.81,1.3,.81),i.part("roof",o,d,g+10.4,p,1.41,1,1.41));for(let x=0;x<9;x++){let m=x*2.4,y=d+Be(m)*1.38,T=p+_e(m)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",y,g+2.4,T,.89,.78,.89),i.part("ball",x%2?mn:Ol[t.id%4],y,g+3.15,T,.47,.5,.46)}i.blocks.push([d,p,2.06])}}}function h2(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let c of[-5,0,5])for(let h of[-11,0,11])if(coastDistance(t,s+c,r+h)>-4)return!1;let a=Bl[(t.id+n+1)%5],o=(c,h,u)=>[c+s,h,u+r],f=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let c=1;c<f.length;c++){let h=(u,l,d)=>{let[p,g,x]=f[u];return o(g*l*(.73+.27*d),-1.3+d*(x+1.3),p)};for(let u of[-1,1]){for(let l=0;l<4;l++)ki(i,h(c,u,l/4),h(c-1,u,l/4),h(c-1,u,(l+1)/4),h(c,u,(l+1)/4),[Zs,a,mn,a][l]);i.bar(zn,h(c,u,1),h(c-1,u,1),.14)}ki(i,h(c,1,1),h(c,-1,1),h(c-1,-1,1),h(c-1,1,1),"#bf8749")}i.bar(Zs,o(0,1,0),o(0,19,0),.26),i.bar(Zs,o(0,4,-8),o(0,4,7),.17);for(let c of[-1,1]){i.bar(fs,o(0,17,0),o(0,3.3,c*9),.069);for(let h=0;h<6;h++){let u=(l,d)=>o(n*_e(l*rn/6)*1.14,4+l*2.08,c*(.3+d*(6-l)));ki(i,u(h,0),u(h,1),u(h+1,1),u(h+1,0),h===3||c<0&&h===1?a:mn)}i.bar(Zs,o(0,2.8,c*7),o(-n*7.2,2.5,c*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var l2={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},t8={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function Mr(i){return i.alien?i.culture:Object.keys(l2).find(t=>l2[t].includes(i.id))||"human"}function u2(i){return i.alien?i.tradition:t8[Mr(i)]||""}var e8=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],Zh={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function ca(i,t,e,n,s,r,a="balanced"){let o=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+e.id*199+t*313)%991,f=Zh[r?.kind]||Zh.town,c=s?"traveler":t===2||t===3?"neighbor":f[(t+e.id)%f.length],h=!s&&t>0&&(t+e.id)%6===2,u=!s&&t>1&&(t+e.id)%7===4&&!h&&c!=="watch",l=s?2:c==="envoy"?3:c==="scholar"||c==="watch"?2:c==="trader"?1:0,d=["han","edo","chola","khmer","malay"].includes(e.culture),p=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(e.culture),g=["loft","salon","tudor","colonial","guild","white","stone"].includes(e.culture),x=e.wet||["rain","squall"].includes(e.weather),m=e.cold||["arctic","fjord","rus","ger"].includes(e.culture),[y,T,v,S,b]=ls(e),w=a==="ultra",A=a==="lite",M=n==="centaur",E=n==="reef",I=n==="dwarf",H=n==="giant",_=E?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,P=e8[_][(t+e.id)%6],D=s?.hair||(h?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][o%6]),z=Bl[(t+e.id)%5],V=["#713321","#b36b32","#e4c5a7"][t%3];if((i.paintedPeople||i.realPeople)&&!M){let tt=i.paintedPeople?Bh:Rh,lt=s?!!(s.style%2):(t+e.id)%2===0,mt=h?"#9590a1":s?.hair||["#301e31","#3e2330","#8f4233","#b96b35","#22182c","#301a20"][o%6];return tt({hero:!1,i:t,seed:o,job:c,elder:h,youth:u,kind:n,guest:s,rank:l,east:d,draped:p,tailored:g,rain:x,rugged:m,rich:w,plain:A,b:e,base:y,leather:T,tile:v,local:S,edge:b,skin:P,hair:mt,coat:z,iris:e.cold?"#3178a3":t%2?"#33857a":"#9b5437",look:(o+3*t)%7,female:lt,quality:a}).group}let N=new qt,k=new i,R=n==="broad"?1.62:n==="slender"?.68:I?1.25:M||s?1:c==="porter"?1.26:c==="watch"?1.17:[.89,1,1.13,.96,1.24][o%5],B=n==="stride"?4.9:I?1.29:M?2.65:1.8,U=B-1.8+(M?.65:0),L=n==="reach"?2.98:1.4,C=(tt,lt,mt,yt,At,Nt,Ht,Lt)=>{if(tt==="ball"&&At>.5&&Nt<.34&&Lt<.17){let Xt=Wt=>[mt+Nt*Be(Wt),yt+U+Ht*_e(Wt),At];for(let Wt=0;Wt<6;Wt++)k.tri([mt,yt+U,At+Lt],Xt(Wt*rn/3),Xt((Wt+1)*rn/3),lt)}else k.part(tt,lt,mt,yt+U,At,Nt,Ht,Lt)},O=(tt,lt,mt,yt,At=yt)=>{let Nt=[lt[0]+yt,lt[1],lt[2]],Ht=[mt[0]+At,mt[1],mt[2]];for(let Lt=1;Lt<=6;Lt++){let Xt=yt*Be(Lt*rn/3),Wt=yt*_e(Lt*rn/3),fe=[lt[0]+Xt,lt[1],lt[2]+Wt],ti=[mt[0]+Xt*At/yt,mt[1],mt[2]+Wt*At/yt];k.tri(Nt,fe,Ht,tt),k.tri(Ht,fe,ti,tt),Nt=fe,Ht=ti}},X=s?.coat||(c==="watch"?v:c==="envoy"?S:[S,Bl[o%5],v,y,"#287780","#754875","#ca4149"][(o+3*t)%7]),Q=c==="porter"?T:p||d?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],Z=E?"#205167":D,J=l>=2?b:c==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],F=E?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",$=(tt,lt=8)=>{for(let mt=1;mt<tt.length;mt++){let yt=([Xt,Wt,fe,,ti=0],ei)=>[Wt*_e(ei),Xt+U,ti+fe*Be(ei)],At=tt[mt-1],Nt=tt[mt],Ht=yt(At,0),Lt=yt(Nt,0);for(let Xt=1;Xt<=lt;Xt++){let Wt=2*rn*Xt/lt,fe=yt(At,Wt),ti=yt(Nt,Wt);k.tri(Ht,fe,Lt,At[3]),k.tri(fe,ti,Lt,At[3]),Ht=fe,Lt=ti}}},j=(tt,lt,mt,yt)=>k.tri([lt[0],lt[1]+U,lt[2]],[mt[0],mt[1]+U,mt[2]],[yt[0],yt[1]+U,yt[2]],tt),q=!I&&!M&&!H&&n!=="moss",W=u?.715:q?.596:M?.69:I?.87:.74,ot=n==="stride"?1.11:q?1.55:M?1:I?1.08:1.32,ft=q?u?.75:.81:M?.92:.96,nt=tt=>tt<B?tt*ot:B*ot+(tt-B),et=s?s.style%7:(o+3*t)%7,rt=!I&&!M&&!u&&(p||l===3||et===1||et===5||m&&t%2),K=M?2.1:I?1.65:rt?.66:e.cold?1.29:1.5,Y=R*(rt?1.21:t%3===1?1.09:.94);$([[K,Y,.79*R,Q],[K+.11,Y,.8*R,J],[K+.19,.98*Y,.79*R,X],[2.05,.85*R,.67*R,X],[2.22,.75*R,.59*R,Q],[2.5,.71*R,.57*R,X],[2.74,.7*R,.56*R,X],[3.23,.93*R,.71*R,X],[3.58,.74*R,.5*R,mn],[3.84,.26,.27]]),n==="broad"&&C("round",X,0,2.88,0,1.54,.91,1.2),C("ball",zn,0,2.36,.69*R,.21,.17,.12);for(let tt=0;tt<8;tt++){let lt=(mt,yt,At)=>[Y*At*_e(rn*mt/4),K+yt,.83*R*At*Be(rn*mt/4)];j(tt%2?J:mn,lt(tt,.18,1.01),lt(tt+1,.18,1.01),lt(tt+.5,rt?.51:.31,.946))}if(et===3||rt||d)for(let tt of[-1,1])j(Q,[tt*.62*R,3.57,.57*R],[tt*.26*R,3.44,.75*R],[-tt*.48*R,2.29,.66*R]),j(J,[tt*.77*R,2.51,.09*R],[tt*.73*R,2.21,.31*R],[0,2.35,.81*R]);C("ball",e.cold?mn:Q,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let tt of[-1,1])j(J,[tt*.87*R,3.58,.4],[tt*.44*R,3.67,.72],[0,3.13,.78*R]),j(mn,[tt*.44*R,3.67,.72],[0,3.55,.79],[0,3.13,.78*R]),j(J,[0,3.22,.79*R],[tt*.25,2.77,.77*R],[tt*.07,2.87,.8*R]);if(C("ball",zn,0,3.2,.84*R,.17,.17,.12),s||x||l>=2||et===4)for(let tt of[-1,1]){let lt=(mt,yt)=>[tt*(.045+mt*(.86+yt*.44))*R,3.52+U-yt*(s?2.28:1.81)+mt*yt*.32,(-.69-.55*yt+.44*mt*mt+.08*Be(mt*12))*R];for(let mt=0;mt<6;mt++){let yt=mt/6,At=(mt+1)/6;ki(k,lt(yt,0),lt(At,0),lt(At,.9),lt(yt,.9),mt%3?X:Q),ki(k,lt(yt,.9),lt(At,.9),lt(At,1),lt(yt,1),J),k.tri(lt(yt,.91),lt(At,.91),lt((yt+At)/2,.74),zn)}}if(c==="artisan"||c==="gardener"){let tt=c==="gardener"?"#fff1bd":T;for(let lt of[-1,1]){let mt=(yt,At,Nt)=>[lt*yt*R,At+U,Nt*R];ki(k,mt(0,2.29,.81),mt(.51,2.29,.64),mt(.73,K+.08,.71),mt(0,K+.08,.95),tt),ki(k,mt(0,2.96,.81),mt(.3,3.06,.78),mt(.45,2.45,.64),mt(0,2.45,.82),tt),k.tri(mt(0,2.09,.89),mt(.5,2.08,.79),mt(.25,1.79,.88),Q)}}else if(l>=2)for(let tt of[-1,1]){C("ball",c==="watch"?"#465677":J,tt*.89*R,3.48,0,.56,.34,.57);for(let lt=-2;lt<=2;lt++){let mt=(yt,At)=>[tt*(.88*R+.58*Be(yt)),At,.62*_e(yt)];j(zn,mt(lt*.49-.26,3.53),mt(lt*.49+.26,3.53),mt(lt*.49,3.05+.08*Be(lt*3)))}}else if(!s){let tt=c==="porter",lt=R*(x?1.21:.92);C("box",T,0,2.76,-lt,tt?1.47:1.16,tt?1.56:.83,.67),C("box",J,0,2.96,-lt-.34,tt?1.48:1.19,.19,.065),C("ball",zn,0,2.93,-lt-.41,.14,.16,.072),tt&&k.bar(mn,[-.89,3.61+U,-lt],[.89,3.61+U,-lt],.22)}if(d||p||l===3){let tt=.84*R;for(let lt of[-1,1]){let mt=(yt,At)=>[lt*tt*(.24+.24*yt+.29*At),2.48+U-At*(rt?1.65:1.12),R*(.76+.19*At-.11*yt)];ki(k,mt(0,0),mt(1,0),mt(1,.87),mt(0,.97),Q),ki(k,mt(0,.97),mt(1,.87),mt(1,.91),mt(0,1),J)}}if(w||l===3)for(let tt=0;tt<7;tt++){let lt=(tt-3)*.34;C("ball",tt%2?b:zn,.91*R*_e(lt),3.26-.17*Be(lt),.83*R*Be(lt),.068,.097,.068)}$([[3.55,.33,.31,P],[4.04,.29,.29,P]]);let G=k.p.length,it=h?"#fff3e3":E?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];$([[3.77,.08,.21,P,.43],[3.94,.49,.54,P,.27],[4.18,.76,.78,P,.126],[4.4,.91,.86,P,.096],[4.74,1,.94,P,.045],[5.16,.94,.88,P],[5.6,.28,.22]],16),$([[3.92,.55,.28,Z,-.52],[4.71,1.08,.84,Z,-.32],[5.32,1.15,1.07,Z,-.13],[5.81,.82,.76,Z,-.13],[6.03,0,0,Z,-.13]],10);let ut=(tt,lt,mt,yt,At,Nt,Ht)=>{let Lt=[tt-Ht,lt,mt],Xt=[tt+Ht,lt,mt],Wt=[tt+.31*yt,lt+At*.34,mt+Nt*.34+(mt>0?.15:-.15)],fe=[tt+yt,lt+At,mt+Nt];j(Z,Lt,Wt,fe),j(Z,Xt,fe,Wt),j(Z,Lt,Xt,Wt),j(it,Lt,[Wt[0],Wt[1]+.09,Wt[2]],Wt)};for(let tt=-3;tt<=3;tt++){let lt=.295*tt,mt=-1.22+lt*lt*.6;ut(lt,5.29,mt,et===2?.43:.2*_e(tt),et===2?-1.94+.6*Math.abs(lt):-1.03+.18*_e(t+tt),-.16,.26)}if(et===1||et===4)for(let tt of et===1?[1,-1]:[1]){C("ball",Z,tt*.93,5.26,-.66,.51,.56,.52),C("ball",J,tt*.96,4.99,-.76,.46,.19,.45);for(let lt=-1;lt<=1;lt++)ut(tt*.99+lt*.19,4.99,-.82,tt*(.38+lt*.16),-1.71+.35*lt,-.38,.33)}let ct=u?.125:c==="watch"?-.052:[.012,.083,.057,.101][o%4],dt=u||o%3===1,St=k.p.length;for(let tt of[-1,1]){let lt=(yt,At,Nt=0)=>[tt*yt,4.53+(At-4.53)*(dt?1.18:h?.68:.91)+U,1.004-.5*yt*yt+Nt],mt=c==="watch"?.088:(et%3-1)*.065;for(let yt=0;yt<6;yt++){let At=(Ht,Lt)=>lt(.115+Ht*.092,4.53+mt*Ht/6+Lt*.159*_e(rn*Ht/6),.019);ki(k,At(yt,-1),At(yt+1,-1),At(yt+1,1),At(yt,1),"#fff9ed");let Nt=Ht=>lt(.115+Ht*.092,4.558+mt*Ht/6+.19*_e(rn*Ht/6),.049);ki(k,Nt(yt),Nt(yt+1),At(yt+1,1),At(yt,1),fs)}k.tri(lt(.54,4.66,.06),lt(.75,4.639+mt,.04),lt(.65,4.52+mt,.04),fs);for(let[yt,At,Nt,Ht,Lt]of[[fs,4.53,.148,.178,.059],[F,4.51,.122,.139,.083],[fs,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let Xt=yt==="#ffffff"?.36-tt*.052:.36,Wt=fe=>lt(Xt+Nt*Be(fe*rn/4),At+Ht*_e(fe*rn/4),Lt);for(let fe=0;fe<8;fe++)k.tri(lt(Xt,At,Lt+.008),Wt(fe),Wt(fe+1),yt)}}let bt=k.p.length;j(P,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),j("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let tt of[-1,1])if(j("#762e46",[tt*.216,4.105+ct,.928],[0,4.11,.945],[0,4.092-.33*ct,.947]),h){j("#824545",[tt*.6,4.38,.827],[tt*.81,4.42,.659],[tt*.57,4.347,.842]);for(let lt=0;lt<3;lt++)ut(tt*(.19+.152*lt),4.098,.924-lt*.085,tt*.12,-.64+lt*.14,-.16,.201)}else if(dt)for(let lt=0;lt<3;lt++)C("ball","#ba604b",tt*(.32+lt*.083),4.31+.027*_e(lt*2),.934-.037*lt,.029,.024,.018);if(et===5||et===6||et===3)for(let tt=-4;tt<=4;tt++){let lt=tt*.348,mt=tt%2?.3:-.28,yt=(At,Nt)=>[_e(lt+At)*(1.13+.19*Nt)+.31*_e(Nt*4+mt)*Nt,5.41-Nt*(et===3?2.47:3.37)+Nt*mt,-Be(lt+At)*(1.17+.87*Nt)-.3*Nt];for(let At=0;At<4;At++){let Nt=At*.25,Ht=Nt+.25;for(let Lt of[-1,1])ki(k,yt(0,Nt),yt(Lt*.24*(1-Nt*Nt),Nt),yt(Lt*.24*(1-Ht*Ht),Ht),yt(0,Ht),Lt===1&&At===1?it:Z)}}for(let tt of[-1,1]){if(C("ball",P,tt*.96,4.44,0,.17,.26,.16),et%2===0&&C("ball",zn,tt*.995,4.24,.12,.083,.16,.092),j(Z,[tt*.14,4.87,.994],[tt*.6,4.98-.055*(et%3),.835],[tt*.32,4.955,.967]),C("ball",_===1?"#9d5257":"#e98c82",tt*.61,4.275,.73,.132,.064,.053),j(Z,[tt*.66,5.36,.65],[tt*1.063,5.12,.27],[tt*.865,4.24,.59]),j(Z,[tt*.66,5.36,.65],[tt*.865,4.24,.59],[tt*.73,4.81,.76]),E){for(let lt=0;lt<3;lt++){let mt=4.23+U+lt*.26;k.tri([tt*.69,mt,.17],[tt*1.64,mt+.29+lt*.21,-.36],[tt*.71,mt+.39,0],"#ff945b"),C("ball",mn,tt*.57,4.36+lt*.12,.64,.057,.042,.047)}C("ball",zn,tt*.84,4.09,0,.13,.23,.13),k.tri([0,2+U,-2.1],[tt*1.05,2.4+U,-3.18],[0,2.06+U,-2.93],P)}(H||I||M)&&C("ball",zn,tt*.89,3.55,0,.42,.29,.51)}if(!I&&!H){ct>.08&&j("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let tt=-2;tt<=2;tt++){let lt=tt*.345;ut(lt,5.46,1.017-lt*lt*.57,et===2?.255:-.16+.04*tt,-.53+.14*Be(tt+et),.066,.29)}}if(n==="plume"){for(let tt of[-1,1])for(let lt=0;lt<5;lt++){let mt=tt*(1.4+lt*.35),yt=4.6-lt*.44;k.bar(lt%2?mn:"#8acce9",[tt*.44,3.21,-.63],[mt,yt,-1.73],.26),k.tri([tt*.44,3.21,-.63],[mt,yt,-1.73],[mt+tt*.23,yt+.79,-1.98],mn)}C("cylinder",zn,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let tt of[-1,1]){k.bar(Zs,[tt*.49,5,0],[tt*.91,6.92,-.14],.14),k.bar(Zs,[tt*.75,6.09,0],[tt*1.54,6.45,0],.11);for(let[lt,mt]of[[.91,6.92],[1.54,6.45],[.48,5.93]])C("round",e.cold?mn:"#80bf53",tt*lt,mt,0,.43,.34,.41);C("ball","#fec451",tt*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let tt=-2;tt<=2;tt++)C("cone",tt%2?"#55f1ed":"#c38bff",tt*.38,5.86-.17*Math.abs(tt),0,.34,2.1-.3*Math.abs(tt),.34);for(let tt of[-1,1])C("cliff","#6386b6",tt*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){C("round",mn,0,5.38,0,1.77,.31,1.61),C("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let tt=0;tt<8;tt++)C("ball",mn,1.37*_e(tt*.785),6.16,1.22*Be(tt*.785),.24,.17,.24)}else if(E)C("cone","#ed6345",0,5.65,0,.43,1.37,.65),C("ball",P,0,2.16,-1.38,.49,.51,1.37);else if(H||I)if(C("round",D,0,3.99,.66,.79,.62,.47),C("ball",P,0,4.26,.97,.23,.17,.19),C("cliff",I?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),C("cylinder",zn,0,5.17,0,1.12,.15,1.08),H)for(let tt of[-1,1])C("cone",mn,tt*.85,5.83,0,.24,1.26,.24);else C("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(m)C("round",X,0,5.56,-.13,1.14,.72,1.05),C("ball",mn,0,6.22,-.13,.32,.35,.31),C("cylinder",mn,0,5.23,0,1.17,.24,1.15);else if(!s&&(d&&(x||t%2)||c==="gardener")){$([[5.14,1.02,1.01,Q],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let tt=0;tt<12;tt++){let lt=tt*rn/6;j(T,[0,6.24,0],[2.03*_e(lt),5.08,2.03*Be(lt)],[2.03*_e(lt+.055),5.08,2.03*Be(lt+.055)])}}else if(!s&&(p||e.dry)){$([[5.08,1.11,1.09,S],[5.26,1.31,1.26,mn],[5.61,1.36,1.29,y],[6.01,1.04,1.05,mn],[6.31,0,0]],10),C("ball",b,0,5.41,1.29,.24,.27,.097);for(let tt of[-1,1])j(y,[tt*.71,5.52,-.94],[tt*1.27,5.6,-.36],[tt*1.41,3.34,-1.64])}else!s&&g?$([[5.19,1.57,1.53,Q],[5.34,1.58,1.56,fs],[5.36,1.18,1.16,J],[5.62,1.17,1.16,Q],[l>1?6.99:6.22,1.19,1.18,Q],[l>1?7:6.23,0,0]],10):!s&&d?(C("round",Z,.03,6.22,-.41,.61,.69,.66),C("cliff",J,0,5.94,-.41,.56,.26,.6),k.bar(zn,[-1.25,5.73+U,-.49],[1.36,6.26+U,-.43],.066),C("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(t%2||e.dry)&&(C("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),C("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),C("cylinder",X,0,5.41,0,1.18,.16,1.18));if(!s&&(l>=2||w)&&!H&&!I){let tt=o%2?1:-1;for(let lt=0;lt<3;lt++){let mt=tt*(.96+lt*.18),yt=5.36-lt*.25;C("ball",lt===1?zn:J,mt,yt,.77,.21,.21,.19),j(J,[mt-.2,yt,.83],[mt+.19,yt,.82],[mt+tt*(.79+.26*lt),yt+1.69-lt*.27,.1])}}if(s){let tt=s.style%4;for(let lt=-tt-1;lt<=tt+1;lt++){let mt=lt*.33,yt=.21,At=(Ht,Lt)=>[_e(mt+Ht)*(1.15+Lt*.18),5.33+U+Lt,Be(mt+Ht)*(1.14+Lt*.24)],Nt=At(.18,.68+.28*Be(lt*2)+.14*tt);k.tri(At(-yt,0),Nt,At(0,.23),zn),k.tri(At(0,.23),Nt,At(yt,0),X)}C("round",J,0,5.48,1.25,.14,.21,.085)}let Rt=k.p.length,gt=Rt;M&&(k.part("round",V,0,2.78,-1.46,1.06,1.08,2.43),k.part("ball",V,0,2.79,-3,1.04,1.14,1.2),k.part("cliff",z,0,3.25,-1.58,1.16,1,1.18),k.part("cylinder",zn,0,3.49,-1.58,1.17,.12,1.18),k.bar(D,[0,3.06,-3.66],[0,1.23,-4.78],.38));let pt=Array(k.p.length).fill(0);for(let tt=St;tt<bt;tt+=3)pt[tt]=3,pt[tt+1]=4.54+U;function Tt(tt,lt,mt){for(;pt.length<k.p.length;)pt.push(tt,lt,mt)}for(let tt of[-1,1]){for(let Lt of M?[0,-3]:[0]){let Xt=tt*(M?.64:.4*R),Wt=M?V:fs,fe=[Xt,B*.53,Lt+.074];O(Wt,[Xt,B,Lt],fe,M?.35:.323,M?.24:.216),O(Wt,fe,[Xt,.31,Lt],M?.24:.218,.18),M||(O(Zs,[Xt,.2,Lt],[Xt,.79,Lt],.21,.266),k.part("ball",J,Xt,.79,Lt,.283,.082,.286)),M?k.part("ball",fs,Xt,.24,Lt+.1,.36,.28,.52):Zd(k,Xt,Lt,fs,Zs,J),M&&k.part("ball",mn,Xt,.68,Lt,.3,.32,.32),Tt(Lt?-tt:tt,B,Lt)}let lt=-tt*R,mt=3.57+U,yt=L*(q?1.34:1.14),At=[lt*1.16,mt-yt*.55,-.075],Nt=[lt*1.21,mt-yt,.19];k.part("ball",X,lt*.84,mt-.24,0,.36,.39,.345),O(X,[lt*.82,mt-.16,0],At,.336,.224),O(Q,At,[lt*1.17,mt-yt*.65,.012],.266,.267),O(J,[lt*1.17,mt-yt*.65,.012],[lt*1.177,mt-yt*.7,.04],.27,.274),O(e.cold?X:P,[lt*1.17,mt-yt*.68,.02],Nt,.206,.128);let Ht=e.cold?Q:P;if(k.part("round",Ht,...Nt,.165,.209,.19),!A){let[Lt,Xt,Wt]=Nt;O(J,[Lt,Xt+.19,Wt-.036],[Lt,Xt+.26,Wt-.061],.17,.18);for(let fe=0;fe<4;fe++){let ti=Wt-.111+.075*fe;O(Ht,[Lt,Xt-.09,ti],[Lt+tt*.068,Xt-.288+.027*Math.abs(fe-1),ti+.027],.056,.04)}}if(k.part("ball",Ht,Nt[0]+tt*.112,Nt[1]-.024,.31,.088,.123,.105),!A&&tt===1&&!s){let[Lt,Xt,Wt]=Nt;if(c==="neighbor")k.part("ball",Ol[(t+e.id)%4],Lt,Xt-.18,Wt+.16,.22,.23,.22),k.tri([Lt,Xt-.32,Wt+.19],[Lt+.32,Xt-.34,Wt+.21],[Lt+.21,Xt-.51,Wt+.18],"#8bb649");else if(c==="watch"||c==="scholar")k.bar(T,[Lt,Xt-.94,Wt],[Lt,Xt+1.42,Wt],.057),k.part("ball",c==="watch"?"#ffcd62":S,Lt,Xt+1.54,Wt,.24,.42,.24),k.part("cone",Q,Lt,Xt+1.98,Wt,.31,.33,.31);else if(c==="gardener"||c==="trader"){k.part("cliff","#b4703d",Lt,Xt-.42,Wt+.38,.47,.58,.44);for(let fe=0;fe<3;fe++)k.part("ball",Ol[(fe+t)%4],Lt+Be(fe*2)*.24,Xt-.12,Wt+.38+_e(fe*2)*.24,.18,.19,.18)}else c==="artisan"&&k.part("box",fs,Lt,Xt-.21,Wt+.27,.26,.26,.63)}Tt(2*tt,mt,0)}let It=3.77+U;for(let tt=0;tt<k.p.length;tt+=3){let lt=tt>=G&&tt<Rt;if(M&&tt>=gt&&!pt[tt])continue;let mt=lt?W:ft;k.p[tt]*=mt,k.p[tt+2]*=mt,k.p[tt+1]=lt?nt(It)+.09+(k.p[tt+1]-It)*W:nt(k.p[tt+1]),pt[tt]&&(pt[tt+1]=lt?nt(It)+.09+(pt[tt+1]-It)*W:nt(pt[tt+1]),pt[tt+2]*=mt)}let Dt=k.finish(),Pt=Dt.material.clone(),Ut={value:0},Ft={value:0},Gt={value:0};Dt.geometry.setAttribute("hinge",new $t(pt,3));let ht=Pt.onBeforeCompile;Pt.onBeforeCompile=tt=>{ht?.call(Pt,tt),tt.uniforms.stride=Ut,tt.uniforms.blink=Ft,tt.uniforms.wave=Gt,tt.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
`+tt.vertexShader.replace("#include <begin_vertex>",`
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
  `)},Dt.material=Pt,Dt.castShadow=!1,N.add(Dt),N.userData.stride=Ut,N.userData.blink=Ft,N.userData.trade=c,N.userData.gesture=Gt;let _t=s?.88+.048*(t%4):u?.754:h?.89:.927+.038*(o%5);return N.scale.setScalar(_t*(H?2.13:I?.69:M?1.18:1)),N}function n8(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(Mr(i)==="giant"?.5:1)))}function d2(i,t,e,n="balanced"){let s=[],r,a,o;return(f,c,h,u,l=n,d)=>{let p,g=1/0;if(c)for(let b of c.districts){if(!Zh[b.kind])continue;let w=h-c.x-b.x,A=u-c.y-b.z,M=b.kind==="capital"?255:174,E=(w*w+A*A)/(M*M);if(E>=1)continue;let I=E*(b===r?.81:1);I<g&&(g=I,p=b)}if(!p){for(let b of s)b.visible=!1;return}if(r!==p||o!==l){for(let b of s)i.remove(b),b.children[0].geometry.dispose(),b.children[0].material.dispose();r=p,o=l,a=Mr(c)==="giant",s=[]}let x=p.kind==="ward",m=p.kind==="farm",y=p.kind==="capital",T=n8(c,p),v=Be(f*rn/180),S=l==="lite"?Math.max(3,Math.ceil(T*.64)):T;for(;s.length<S;){let b=c.alien?zl(t,s.length,c,l):ca(t,s.length,c,Mr(c),null,p,l);c.alien&&$d(b.children[0],c.alien),s.push(b),i.add(b)}for(let b=0;b<S;b++){let w=s[b],A=w.userData,M=A.trade;if(w.visible=b<2||M==="watch"||v>-.12-.085*((b+c.id)%7),!w.visible)continue;let E=M==="neighbor",I=p.kind==="town"&&b>=2&&(M==="trader"||M==="gardener"||M==="artisan"),H=x?p.end/2-3:E?28:m?44:y?94:I?9+Math.floor(b/2)*1.92:b<2?45:b<6?49:p.kind==="port"?48+b*.72:51+Math.floor(b/2)*1.67,_=!E&&(y?b%3!==0:!m&&!x&&!I&&b%2),P=H*rn/4.1,D=E?8:I?7.5:M==="watch"?1.8:3.7,z=((E?2:b)*2.4+1.02+rn/2)/rn,V=f+z*P+Math.floor(z)*D,N=Math.floor(V/(P+D)),k=V-N*(P+D),R=N*rn-rn/2+Math.min(1,k/P)*rn,B=Math.max(0,Math.min(1,(k-P)*3,(P+D-k)*3)),U=E?(b===2?-1:1)*(a?3.15:2.46):I?(b%2?1:-1)*(5.33+.42*B):(a?3:4)*Be(R),L=H*_e(R);if(p.kind==="town"&&b>0)for(let $=0;$<b;$++){if(!s[$].visible)continue;let j=s[$].position,q=j.x-c.x-p.x,W=j.z-c.y-p.z,ot=L-(_?q:W),ft=U-(_?W:q);if(ot*ot+ft*ft<3.24){let nt=Math.abs(U)>4.5?-Math.sign(U):ft>=0?1:-1;U=Math.max(-5.8,Math.min(5.8,U+nt*(1.8-Math.sqrt(ot*ot+ft*ft))))}}let C=p.x+(_?L:U),O=p.z+(_?U:L);x&&([C,O]=p.point(H+6+L,U)),y&&(_?O+=b%3===1?-24:104:O+=43),m&&(O+=21);let X=c.alien&&b===0&&p.kind==="town";X&&(C=p.x,O=p.z+45);let Q=X?0:_e(5.2*f/w.scale.x+b)*(.11+.37*Math.abs(Be(R)))*(1-B),Z=_?Math.atan2(H*Be(R),-4*_e(R)):Math.atan2(-4*_e(R),H*Be(R))+(x?Math.atan2(p.dx,p.dz):0),J=E?-Math.sign(U)*rn/2+(x?Math.atan2(p.dx,p.dz):0):I?Math.sign(U)*rn/2:Z+.83;w.position.set(c.x+C,e(c,C,O)+.14,c.y+O),w.rotation.y=Z+B*Math.atan2(_e(J-Z),Be(J-Z)),X&&d&&d.copy(w.position),X&&(w.rotation.y=({velshari:1.13,skaari:-1.14,stone:1.04,rem:.39,thal:.23,arb:.22}[c.alien]||0)+.105*_e(.68*f)),w.children[0].position.y=.075*Math.abs(Q),A.stride.value=Q,A.clock&&(A.clock.value=f);let F=E&&l!=="lite"&&Math.abs(_e((f+3)*rn/180))<.43;A.gesture.value=B*(F?.65+1.98*Math.max(0,_e(2*f+b)):E?.66+.49*_e(4*f+b*3):M==="artisan"?.85+.47*_e(f*7):I?1.04+.26*_e(f*3):.44+.16*_e(f*4)),A.blink.value=Math.max(0,.95-Math.abs((f+b*1.37)%(3.36+.31*(b%5))-2.24)*11),A.move?A.move(f,5.2*f/(w.scale.z*(A.stepScale||1))+b,k>=P?0:.48*Math.hypot(Be(R),(E||I?0:(a?3:4)/H)*_e(R))):w.scale.y=w.scale.x*(1+.012*Be(4*f+b))}}}var{PI:gn,sin:be,cos:Fn}=Math,Ss=2*gn,de="#ffbe3f",ji="#fff2a3",On="#121733",_i="#1d4265",Jh="#f32c23",Jn="#6a3026",wr="#a1502e",la="#197d85",i8="#fff1c7";function bn(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function Vl(i,t,e){for(let n=0;n<8;n++){let s=n*gn/4,r=(a,o)=>t(be(a)*e*o,Fn(a)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),ji),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),de)}}function p2(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let f=a*(o?8:4);for(let c=0;c<s.count;c++){let h=r[c*3],u=r[c*3+1],l=r[c*3+2],d=e?-h/6:(-.58-l)/3,p=be(f-6*d)*d;e?s.setXYZ(c,h,u+.24*p,l+.73*p):s.setXYZ(c,h+.38*p,u+.23*p+(o?.7:0)*d,l)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function m2(i,t){if(i.paintedPeople)return Wd();if(i.realPeople)return _d();let e=new t.Group,n=new t.Group,s=[],r=[],a=[],o=[];e.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let f=new i,c=new i,h=new i,u=new i,l="#ffb888",d="#d36b55",p="#221b38",g="#493254",x="#956080",m="#15244a",y="#147a8c",T="#40dfd3",v="#d51a40",S="#8d183e",b="#ffefd4";function w(k,R,B=10){let U=([L,C,O,X],Q)=>[C*be(Q*Ss/B),L,X+O*Fn(Q*Ss/B)];for(let L=1;L<R.length;L++)for(let C=0;C<B;C++){let O=R[L-1],X=R[L];bn(k,U(O,C),U(O,C+1),U(X,C+1),U(X,C),O[4])}}function A(k,R,B,U,L){let C=k.finish();return C.position.set(B,U,L),R.add(C),C}w(f,[[2.43,0,0,0,m],[2.64,.61,.43,0,m],[3,.56,.39,0,_i],[3.27,.51,.38,0,m],[4.13,.72,.46,0,_i],[4.48,.79,.39,0,m],[4.6,.31,.27,0,l],[5,.26,.26,0]],12);for(let k of[-1,1]){f.tri([0,3.38,.45],[k*.44,4.49,.4],[0,4.5,.5],b),f.tri([0,3.38,.45],[k*.66,4.11,.3],[k*.44,4.49,.4],y),f.bar(de,[0,3.38,.46],[k*.44,4.49,.41],.034),f.part("round",y,k*.74,4.35,0,.36,.23,.38),f.part("ball",de,k*.74,4.45,.02,.35,.15,.39);for(let X=0;X<3;X++)f.part("ball",de,k*(.18+.09*X),3.49+.2*X,.425,.059,.064,.052);for(let X=-3;X<=3;X++){let Q=X*.46,Z=(J,F)=>[k*(.74+.356*Fn(J)),4.4-F,.38*be(J)];f.tri(Z(Q-.23,0),Z(Q+.23,0),Z(Q,.34+.04*Fn(X*gn)),X%2?de:ji)}let R=new i,B=new i,U=new i,L=new i;w(R,[[-1.72,.168,.16,.08,On],[-1.55,.197,.19,.065,m],[-1.26,.19,.202,.034,_i],[-1.13,.207,.204,.017,m],[-.64,.263,.294,0,m],[-.23,.288,.336,0,On],[.12,.217,.22,0]]),Yd(B,k,On,wr,Jn,de),w(B,[[-.64,.218,.22,0,Jn],[-.5,.256,.29,-.028,de],[-.455,.27,.3,-.029,Jn],[-.322,.286,.29,-.015,On],[-.29,.199,.185,0,m],[.084,.185,.175,0]]),B.part("box",de,k*.196,-1.251,0,.046,.122,.18);for(let X=0;X<4;X++){let Q=-.62-.139*X;B.bar(wr,[k*.103,Q,.19],[-k*.103,Q-.117,.196],.026)}let C=A(R,e,k*.285,3.38,0);C.rotation.z=k*.034,s.push(C),a.push(A(B,C,0,-1.61,.065)),w(U,[[-1.14,.16,.181,0,_i],[-1.025,.193,.194,0,On],[-.94,.196,.208,0,_i],[-.89,.23,.23,0,m],[-.54,.211,.216,0,_i],[-.28,.279,.285,0,m],[0,.25,.25,0,m],[.16,.1,.13,0]]),w(L,[[-1.063,.127,.16,0,Jn],[-.824,.123,.153,0,de],[-.793,.14,.165,0,la],[-.439,.211,.203,0,de],[-.398,.22,.209,0,Jn],[-.293,.227,.224,0,m],[-.244,.174,.17,0,_i],[.097,.183,.172,0]]);for(let X=0;X<3;X++)L.part("ball",ji,k*.18,-.467-.11*X,.042,.04,.046,.045);L.part("round",Jn,0,-1.01,0,.146,.203,.194),L.part("ball",de,k*.138,-.989,0,.042,.103,.104);for(let X=0;X<4;X++){let Q=.13-.083*X;L.bar(l,[0,-1.102,Q],[-k*.056,-1.303+.024*Math.abs(X-1),Q+.024],.044)}L.bar(l,[-k*.076,-.953,.126],[-k*.123,-1.114,.191],.069);let O=A(U,n,k*.763,4.332,0);O.rotation.z=k*.113,r.push(O),o.push(A(L,O,0,-1.012,0))}w(f,[[2.79,.65,.48,0,S],[2.96,.662,.5,0,v],[3.15,.6,.48,0,Jn],[3.38,.6,.46,0,de],[3.42,.56,.44,0]]),f.part("box",de,.05,3.265,.5,.48,.27,.084),f.part("box",Jn,.05,3.265,.56,.31,.132,.06),f.bar(Jn,[-.57,4.41,-.39],[.52,3.15,-.41],.105),f.part("box",Jn,.55,2.99,-.39,.53,.54,.35,-.36),f.part("box",wr,.55,3.12,-.41,.56,.29,.4,-.36),f.part("ball",de,.61,3.06,-.61,.076,.08,.053),w(f,[[4.27,.49,.51,0,S],[4.47,.74,.62,0,v],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,S],[4.71,.25,.24,0]]),f.part("ball",v,.46,4.57,-.49,.3,.28,.27),f.part("ball",m,-.26,4.48,.59,.26,.245,.13),Vl(f,(k,R)=>[k-.26,R+4.48,.74],.225);let M=k=>[-.87+.96*k,2.68+1.096*k,-.565-.057*k];for(let[k,R,B,U]of[[0,1,.169,Jn],[0,.1,.192,de],[.8,.85,.19,de],[.92,1,.192,de],[1,1.11,.131,b],[1.11,1.16,.132,ji]])f.bar(U,M(k),M(R),B);f.part("ball",v,-.435,3.16,-.725,.111,.109,.05);for(let k=0;k<16;k++){let R=k/15;f.part("ball",k%2?de:ji,.16+.51*R,3.211-.142*be(gn*R)+.322*R,.51-.263*R*R,.043,.038,.05)}f.part("round",T,.396,3.106,.48,.061,.116,.065);let E=A(f,n,0,0,0);w(c,[[.03,.08,.1,.36,d],[.17,.36,.36,.29,l],[.41,.638,.568,.16,l],[.8,.765,.702,.07,l],[1.19,.739,.72,.02,l],[1.5,.55,.5,0,p],[1.66,0,0,0]],16),c.part("round",p,0,.964,-.191,.84,.911,.78);let I=(k,R,B=0)=>[k,R,.783-.58*k*k+B];for(let k of[-1,1]){let L=function(C,O,X,Q,Z,J){let F=$=>B(C+Fn($)*X,O+be($)*Q,Z);for(let $=0;$<14;$++)h.tri(B(C,O,Z+.012),F($*Ss/14),F(($+1)*Ss/14),J)};c.part("ball",l,k*.716,.61,.047,.15,.215,.15),c.part("ball",de,k*.79,.437,.12,.088,.096,.086),c.part("cliff",T,k*.79,.28,.12,.065,.21,.072);let R=(C,O,X=0)=>I(k*C,O,X),B=(C,O,X=0)=>R(C,O,X+.021),U=(C,O,X=0)=>B(.108+.417*C,.066*C-.035+(O?.145:-.117)*be(gn*C)**.68,X);for(let C=0;C<10;C++){let O=C/10,X=(C+1)/10;bn(h,U(O,0),U(X,0),U(X,1),U(O,1),"#fff9eb");let Q=Z=>{let J=U(Z,1,.083);return J[1]+=.022+.038*Z,J};bn(h,U(O,1,.082),U(X,1,.082),Q(X),Q(O),On)}L(.301,.005,.131,.15,.016,On),L(.301,-.009,.111,.117,.032,"#007483"),L(.301,-.051,.097,.067,.048,T),L(.301,.034,.062,.094,.061,On),L(.3-k*.061,.07,.041,.045,.097,"#fffff5"),L(.348,-.063,.021,.02,.087,ji),h.tri(B(.399,.13,.082),B(.472,.067,.08),B(.599,.142,.051),On),h.tri(B(.429,.119,.083),B(.508,.059,.081),B(.557,.179,.049),On),c.tri(R(.101,.969,.014),R(.432,1.065,.013),R(.285,.969,.025),p),c.tri(R(.285,.969,.025),R(.432,1.065,.013),R(.592,1.02,.003),p);for(let C=0;C<3;C++){let O=.38+C*.056;c.tri(R(O,.569,.01),R(O+.029,.616,.011),R(O+.045,.614,.016),"#ec917e")}}c.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],d),c.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let k=0;k<8;k++){let R=(C,O)=>I(.357*C-.174,.365+.063*(2*C-1)**2+.023*C-(1-C)*C*O,-.024),B=k/8,U=(k+1)/8;bn(c,R(B,0),R(U,0),R(U,.302),R(B,.302),"#7f283d");let L=C=>{let O=R(C,.138);return O[2]+=.014,O};c.tri(R(B,0),R(U,0),L((B+U)/2),b)}function H(k,R,B,U,L,C){let[O,X,Q]=k,Z=[O+(R[0]-O)*.39+U,X+(R[1]-X)*.42,Q+(R[2]-Q)*.39+L],J=W=>[Z[0]+W*B*L/.22,Z[1],Z[2]-W*B*U/.22],F=J(-1),$=J(1),j=[Z[0]+U*.43,Z[1],Z[2]+L*.43];c.tri(k,F,j,C),c.tri(k,j,$,p),c.tri(F,R,j,p),c.tri(j,R,$,C),c.tri(F,k,$,p),c.tri(F,$,R,p);let q=W=>j.map((ot,ft)=>ot+(R[ft]-ot)*W+(ft===0?U:ft===2?L:0)*.046);c.tri(F,q(.06),q(.19),x)}for(let k=-5;k<=5;k++){let R=gn+k*.324;H([.68*be(R),1.42,.67*Fn(R)-.13],[1.02*be(R+.19),.13+.23*Fn(k*2),1.05*Fn(R+.19)-.09],.251,.213*be(R),.213*Fn(R),k%3?g:x)}for(let[k,R,B]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])H([k,1.61,.51],[R,B,.86-.88*R*R],.191,.05,.226,g);w(c,[[1.37,.92,.85,0,S],[1.64,.918,.86,0,v],[1.75,.89,.847,0,m],[2.05,.808,.741,0,On],[2.16,.04,.04,0]],14);let _=(k,R,B=0)=>{let U=.5+.5*Fn(3*k),L=.73+R*(.94-.47*U);return[L*be(k),1.371+B+.585*R*R*U+.117*be(k),L*Fn(k)]};for(let k=0;k<30;k++){let R=Ss*k/30,B=Ss*(k+1)/30;for(let U of[.5,1])bn(c,_(R,U-.5),_(B,U-.5),_(B,U),_(R,U),U<1?_i:On);bn(c,_(R,1),_(B,1),_(B,1,.08),_(R,1,.08),de)}for(let k of[-1,1]){let R=k<0?-1.018:1.209;c.part("round",y,0,1.864,R,.369,.345,.112),Vl(c,(B,U)=>[B,1.864+U,R+k*.128],.348)}for(let k=0;k<30;k++){let R=k*Ss/30,B=(k+1)*Ss/30;bn(c,_(R,.851,.028),_(B,.851,.028),_(B,.906,.028),_(R,.906,.028),v),k%2===0&&c.tri(_(R,.85,.031),_(B,.85,.031),_((R+B)/2,.72,.031),de)}let P=(k,R)=>[-.69-1.89*k+.206*be(k*gn)+R,1.626+3.19*k-1.97*k*k+R*.887,-.476+.273*be(k*gn)];for(let k=0;k<16;k++){let R=k/16,B=(k+1)/16;c.bar(ji,P(R,0),P(B,0),.025);for(let U of[-1,1]){let L=.393*U*be(R*gn),C=.393*U*be(B*gn);bn(c,P(R,0),P(B,0),P(B,C),P(R,k%3?L:L*.39),k>12?b:U<0?y:T),c.tri(P(R,.16*L),P(B,C),P(B,.71*C),U<0?T:b)}}for(let k=0;k<10;k++){let R=(L,C)=>[-.89-1.47*L+.28*be(gn*L)+C*.4,1.72+.52*L+.44*be(gn*L)+C,-.66-.39*L],B=k/10,U=(k+1)/10;bn(c,R(B,0),R(U,0),R(U,.22*be(gn*U)),R(B,.22*be(gn*B)),k>7?ji:v),c.tri(R(B,0),R(U,0),R(U,-.14*be(gn*U)),de)}for(let k of[-1,1])for(let R=0;R<4;R++){let B=R*.091;H([k*(.578+B),1.369,.463-B],[k*(.622+B),.496-R*.136,.521-B],.136,k*.064,.12,g)}let D=A(c,E,0,4.718,0),z=A(h,D,0,.768,0);D.scale.set(.717,.722,.721);for(let k of[-1,1]){let R=(U,L)=>[k*(.057+U*(.581+.58*L)+L*.17),2.965-L*(1.59-.36*U),-.59-.54*L+U*U*.616];for(let U=0;U<6;U++){let L=U/6,C=(U+1)/6;for(let[O,X,Q]of[[0,.69,m],[.69,.889,y],[.889,.942,de],[.942,1,On]])bn(u,R(L,O),R(C,O),R(C,X),R(L,X),Q);u.tri(R(L,.69),R(C,.69),R((L+C)/2,.852),T)}let B=(U,L)=>[.46+U*(k===1?2.44:.85),4.558-.82*U+.16*be(U*7)+L*(1-U*.36)-(k<0?.47*U:0),-.59-U*(k===1?2.4:2.93)];for(let U=0;U<14;U++){let L=U/14,C=(U+1)/14;bn(u,B(L,-.26),B(L,.26),B(C,.26),B(C,-.26),U===12?de:k===1?v:S),bn(u,B(L,.26),B(L,.31),B(C,.31),B(C,.26),U===12?b:"#ff7151")}}let V=(k,R,B=0)=>[-.655+k*.934-R*(1.32-.61*k)+.13*be(R*gn),4.547-R*(2.77-.63*k+.162*Fn(k*6*gn))-.145*k,-.633-R*(1.61+.22*be(k*gn))+.094*Fn(k*6*gn)*R-B];for(let k=0;k<18;k++){let R=k/18,B=(k+1)/18,U=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let L=1;L<U.length;L++){let C=U[L-1],O=U[L],X=[m,_i,y][k%3];bn(u,V(R,C),V(B,C),V(B,O),V(R,O),k===0||k===17?de:L<5?X:L===5?la:L===6?T:L===7?de:On)}k%3===0&&u.tri(V(R,.865,.018),V(B,.865,.018),V((R+B)/2,.574,.018),ji)}Vl(u,(k,R)=>V(.49+.71*k,.424-.37*R,.088),.44),p2(n,u,!1);let N=n.userData.tick;return e.userData.tick=(k,R,B)=>{if(!e.visible)return;N(k,R),z.scale.y=1-.972*Math.max(0,1-Math.abs(k%4.38-3.91)*12),D.rotation.y=(R?.036:.164)*be(k*1.42),D.rotation.z=.039*be(k*1.32)+(R?.045*s[0].rotation.x:0),D.rotation.x=R?.038*be(k*9):.047*be(k*1.84),E.position.y=.029*be(k*2.55);let U=R?B===void 0?s[0].rotation.x/.69:be(B):0,L=.69*Math.abs(U),C=Math.min(1,Math.max(0,(L-.28)/.22)),O=1.61*(1-Fn(L))+1.67*(1-Fn(.31*L))+.046*L+.19*Math.abs(U)*C;n.position.y=.54-O;for(let X=0;X<2;X++){let Q=.69*(X?-U:U);s[X].position.y=3.38-O,a[X].rotation.x=Q<0?-Q*.69:Q*.36,o[X].rotation.x=-.186-(R?.31*Math.max(0,-r[X].rotation.x):.032*be(k*1.93+X))}},{group:e,legs:s,arms:r}}function Hl(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(h,u,l)=>{let[d,p,g]=s[h];return[u*p*(.62+l*.38),-1.3+l*(g+1.3),d]},a=[Jn,wr,Jn,wr,de,_i,_i,de];for(let h=0;h<s.length;h++){for(let u of[-1,1])if(h){for(let d=0;d<8;d++)bn(n,r(h-1,u,d/8),r(h,u,d/8),r(h,u,(d+1)/8),r(h-1,u,(d+1)/8),a[d]);let l=(d,p)=>{let g=r(d,u,1);return g[1]+=p,g};n.bar(_i,l(h-1,0),l(h-1,1.02),.127),n.bar(wr,l(h-1,1),l(h,1),.145),n.bar(de,l(h-1,.5),l(h,.5),.053)}if(h)bn(n,r(h-1,-1,1),r(h-1,1,1),r(h,1,1),r(h,-1,1),h%2?"#ce8044":"#b96935");else for(let u=0;u<8;u++)bn(n,r(0,-1,u/8),r(0,1,u/8),r(0,1,(u+1)/8),r(0,-1,(u+1)/8),a[u])}n.part("box",_i,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",de,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",la,0,5.93,-6.58,4.02,1.36,3.47);for(let h of[-1,1]){for(let u of[.88,1.71])n.part("box",ji,h*u,4.04,-8.59,.67,1.21,.12),n.part("box",de,h*u,4.03,-8.68,.78,.093,.08),n.part("box",ji,h*2.36,4.05,-7+1.57*(u-1.3),.09,1.14,.84);n.part("box",de,h*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",Jn,h*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",h*2.75,6,-7.88,.5,.63,.5),n.part("cone",On,h*2.75,6.57,-7.88,.58,.54,.58),n.bar(de,[0,1.31,-8.75],[h*2.1,2.37,-8.75],.12);for(let u=1;u<6;u++){let[l,d,p]=r(u,h,.75);n.part("round",de,l,d,p,.16,.29,.29),n.part("round",On,l+h*.09,d,p,.14,.2,.2)}}n.part("round",la,0,2.36,-8.77,.96,.98,.15),Vl(n,(h,u)=>[h,2.36+u,-8.97],.95),n.bar(wr,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",de,0,5.31,10.76,.83,.94,1.6);for(let h of[-1,1]){n.part("ball",On,h*.67,5.56,11.32,.18,.24,.25);for(let u=0;u<3;u++)n.tri([h*.41,5.5,10.31],[h*(2.94-u*.54),7.3-.47*u,8.56-u*.44],[h*.48,4.79,10.45-u*.4],u%2?de:ji)}n.part("cylinder",Jn,0,9.62,0,.25,16.8,.25),n.bar(wr,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let h of[-1,1]){n.bar(Jn,[h*5.02,14.41,0],[h*3.28,2.17,-4.56],.068),n.bar(de,[h*5,14.41,0],[0,16.57,0],.071);for(let u=0;u<8;u++){let l=u/8,d=(u+1)/8,p=m=>[h*3.37*m,15.75-m*13.35,4.86*m],g=p(l),x=p(d);n.bar(On,g,x,.061),n.tri(g,x,[g[0]+h*.44,g[1]-.9,g[2]-.99],u%2?de:Jh)}}let o=(h,u,l=0)=>[h,u,.36+2.34*be((u-5.44)*gn/9)-l];for(let h=0;h<18;h++){let u=5.44+.5*h;for(let[l,d]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let p=h===1||h===16?de:h===0||h===17||l!==-4.21?la:i8;bn(n,o(l,u),o(d,u),o(d,u+.5),o(l,u+.5),p)}}let f=(h,u)=>o(u*be(h),9.95+Fn(h)*u,.112);for(let h=0;h<32;h++){let u=Ss*h/32,l=Ss*(h+1)/32;bn(n,f(u,2.09),f(l,2.09),f(l,2.44),f(u,2.44),Jh)}for(let h=0;h<8;h++){let u=h*gn/4;for(let l of[-1,1]){let d=(x,m)=>o(x*be(u)+m*Fn(u),9.95+x*Fn(u)-m*be(u),.26),p=h%2?1.99:3.31,g=l<0?_i:la;n.tri(d(0,0),d(.79,l*.49),d(.79,0),g),bn(n,d(.79,0),d(.79,l*.49),d(.5*p+.395,l*.245),d(.5*p+.395,0),g),n.tri(d(.5*p+.395,l*.245),d(.5*p+.395,0),d(p,0),g)}}n.part("ball",de,0,17.98,0,.34,.34,.34),e.add(n.finish());let c=new i;for(let h=0;h<10;h++){let u=h/10,l=u+.1,d=(p,g)=>[-6*p,16.63+g*(.95-.32*p)+.16*be(5*p),0];bn(c,d(u,-1),d(l,-1),d(l,1),d(u,1),h===2?de:Jh)}return p2(e,c,!0),e}var{sin:we,cos:Yi,PI:Mi,abs:Gl,max:hs,min:$h,hypot:j7}=Math,Ts=Mi*2,Qh={chest:"box #7a3f22 0 .8 0 1.7 1.2 1.1;box #a35a2c 0 1.65 0 1.8 .5 1.2;box #ffc64f 0 1.2 .6 1.9 .22 .1;box #ffc64f 0 1.25 .66 .4 .6 .1;box #ffc64f -.7 1.2 0 .16 1.5 1.24;box #ffc64f .7 1.2 0 .16 1.5 1.24",crate:"box #a9713f 0 .9 0 1.8 1.8 1.8;box #6f4426 0 1.75 0 1.95 .2 1.95;box #6f4426 0 .1 0 1.95 .2 1.95;box #6f4426 .85 .9 .92 .2 1.8 .1;box #6f4426 -.85 .9 .92 .2 1.8 .1",barrel:"cylinder #9a5a2e 0 1.1 0 .85 2.1 .85;cylinder #333c4c 0 1.7 0 .9 .18 .9;cylinder #333c4c 0 .5 0 .9 .18 .9;cylinder T 0 2.17 0 .7 .1 .7",bell:"cylinder #5d3823 -1.6 2.4 0 .18 4.8 .18;cylinder #5d3823 1.6 2.4 0 .18 4.8 .18;box #7b4a2b 0 4.8 0 4 .3 .4;cone T 0 3.7 0 1.05 1.5 1.05;cylinder T 0 2.95 0 1.15 .25 1.15;ball #473028 0 2.7 0 .27 .4 .27",beacon:"cliff #746c70 0 1 0 1.3 2 1.3;cylinder #3c3f4c 0 2.2 0 1.15 .5 1.15;cylinder #6b3a22 0 2.5 0 .8 .3 .8",lit:"cliff #746c70 0 1 0 1.3 2 1.3;cylinder #3c3f4c 0 2.2 0 1.15 .5 1.15;cone #ff8a2b 0 3.6 0 .85 2.4 .85;cone #ffe07a 0 3.3 0 .5 1.6 .5",stone:"cliff #8d8b93 0 2 0 1.15 4 .75;box T 0 2.5 .62 .16 1.9 .16;box T 0 2.9 .62 .8 .16 .16;box T .24 2 .62 .6 .14 .16",lamp:"cylinder #39343f 0 2 0 .13 4 .13;box #2c2b38 0 4.15 0 .95 .16 .95;ball T 0 4.8 0 .52 .62 .52;cone #2c2b38 0 5.6 0 .72 .5 .72",strand:"cylinder T 0 .3 0 1.25 .25 1.25;cylinder U 0 .6 0 1.05 .25 1.05;cylinder T 0 .9 0 .85 .25 .85;ball #fffbe0 0 1.9 0 .3 .3 .3;ball T .7 2.6 .2 .14 .14 .14;ball U -.6 3 -.3 .12 .12 .12",buoy:"cylinder T 0 .4 0 2.2 1.3 2.2;cone #f7ecd2 0 2.6 0 1.6 3.6 1.6;cylinder T 0 2.8 0 1 .7 1;ball #ffe27a 0 4.8 0 .55 .55 .55",door:"cliff #54505e -2.3 2.6 0 1.1 5.4 1.5;cliff #54505e 2.3 2.6 0 1.1 5.4 1.5;box #615c6c 0 5.5 0 6 1.3 2.2;box #0b0a14 0 2.4 0 3.6 4.9 1.1;ball T 0 5.6 1.15 .4 .4 .2",sign:"cylinder #6a4427 0 1.5 0 .14 3 .14;box #b98a53 0 2.6 .1 2.2 1 .14;box #6a4427 0 2.8 .2 1.5 .12 .06;box #6a4427 -.2 2.45 .2 1.1 .12 .06",flower:"cylinder #3a8a4d 0 .8 0 .07 1.6 .07;ball T .35 1.75 0 .34 .2 .34;ball T -.35 1.75 0 .34 .2 .34;ball T 0 1.75 .35 .34 .2 .34;ball T 0 1.75 -.35 .34 .2 .34;ball U 0 1.85 0 .24 .24 .24",book:"box T 0 .3 0 1.2 .3 .9;box #fff3d6 .04 .3 .04 1.18 .2 .86;box U -.5 .47 0 .14 .04 .92",egg:"round T 0 .8 0 .62 .85 .62;ball U .3 1.1 .45 .16 .16 .1;ball U -.3 .6 .5 .18 .14 .1",cage:"cylinder #394150 0 .15 0 1.5 .3 1.5;cylinder #394150 0 3.6 0 1.5 .25 1.5;cone #394150 0 4.2 0 1.4 1 1.4;"+[0,1,2,3,4,5,6,7].map(i=>`cylinder #7e8798 ${(1.35*we(i*Ts/8)).toFixed(2)} 1.9 ${(1.35*Yi(i*Ts/8)).toFixed(2)} .08 3.4 .08`).join(";"),lever:"box #5a5563 0 .4 0 1.4 .8 1;cylinder #cfd6df .4 1.7 0 .11 2.2 .11 .4;ball T .4 2.9 0 .3 .3 .3",flag:"cylinder #7b5733 0 2.6 0 .1 5.2 .1;box T .95 4.4 0 1.8 1.2 .08;box U .95 4.4 .05 .5 .5 .06",mirror:"cylinder #7c5a35 0 .9 0 .18 1.8 .18;box #c99c4a 0 3.1 0 2 2.6 .2;box #d8f6ff 0 3.1 .13 1.7 2.3 .06;box T .3 3.4 .17 .2 1.2 .02 .3",net:"box #d8c292 0 1.5 0 3.4 .08 .08;box #d8c292 0 .8 0 3.4 .08 .08;box #d8c292 0 .2 0 3.4 .08 .08;box #d8c292 -1.2 .8 0 .08 1.6 .08;box #d8c292 0 .8 0 .08 1.6 .08;box #d8c292 1.2 .8 0 .08 1.6 .08",kite:"cylinder #7b5733 0 1.6 0 .05 3 .05;box T 0 2.1 .05 1.5 1.5 .05;box U 0 2.1 .1 .5 .5 .03;ball U 0 .2 0 .17 .17 .17",drum:"cylinder T 0 1 0 1.2 1.8 1.2;cylinder #ffeccb 0 1.95 0 1.25 .15 1.25;cylinder U 0 1.75 0 1.28 .16 1.28;cylinder U 0 .25 0 1.28 .16 1.28",statue:"box #8e8a92 0 .5 0 2 1 2;cliff #a29da6 0 2.7 0 .75 3.4 .6;round #aaa6ae 0 5 0 .6 .75 .6;box T 0 5.05 .5 .7 .12 .2;cylinder #a29da6 .9 3.6 .3 .2 2.2 .2 .5",clock:"box #6a4025 0 2 0 1.3 4 .9;cylinder #f7ecd2 0 3.2 .3 .5 .5 .5;box #222 0 3.35 .82 .07 .5 .04;box #222 .13 3.2 .82 .3 .07 .04;cone #6a4025 0 4.4 0 1.1 .9 1.1",jar:"round T 0 .9 0 .8 .9 .8;cylinder T 0 1.75 0 .4 .5 .4;cylinder U 0 2 0 .48 .14 .48",mushroom:"cylinder #f4e6cc 0 .7 0 .28 1.4 .28;round T 0 1.5 0 1 .55 1;ball U .4 1.8 .4 .16 .12 .16;ball U -.4 1.85 .2 .13 .1 .13",feather:"box T 0 .9 0 .4 1.6 .05 .2;cylinder U 0 .8 0 .04 1.9 .04",fish:"round T 0 .9 0 .4 .35 .9;cone U 0 .9 -1 .5 .6 .2;ball #111 .28 1 .5 .08 .08 .08;ball #111 -.28 1 .5 .08 .08 .08",shell:"cone T 0 .6 0 .8 1.2 .8 .4;cylinder U 0 .3 0 .85 .15 .85;ball #fff4e0 0 .35 .6 .35 .3 .3",key:"cylinder T 0 1 0 .1 1.4 .1;ball T 0 1.9 0 .4 .4 .12;box T .25 .5 0 .5 .14 .1;box T .2 .8 0 .4 .14 .1",letter:"box #fff6df 0 .5 0 1.2 .06 .8;ball T 0 .56 0 .17 .06 .17",mask:"round T 0 1.4 0 .75 .95 .3;box #17131f -.28 1.55 .28 .26 .16 .1;box #17131f .28 1.55 .28 .26 .16 .1;box U 0 .95 .28 .5 .1 .1",anchor:"cylinder #3f4a5a 0 2.2 0 .2 3.6 .2;cylinder #3f4a5a 0 3.4 0 1 .18 .18;box #3f4a5a 0 .5 0 2.4 .35 .35;cone #3f4a5a 1.2 .9 0 .35 .9 .35;cone #3f4a5a -1.2 .9 0 .35 .9 .35;ball T 0 4.2 0 .35 .35 .12",gem:"ball T 0 1 0 .6 .9 .6;ball U .45 .5 .2 .25 .4 .25;ball U -.4 .5 -.2 .25 .35 .25",fire:"cylinder #6b4227 0 .2 0 1 .3 .3 .5;cylinder #6b4227 0 .2 0 .3 .3 1 .2;cone #ff7a2b 0 1.4 0 .75 2.2 .75;cone #ffe07a 0 1.1 0 .42 1.4 .42",cart:"box #8d5a30 0 1.5 0 2.4 .9 3.6;cylinder #5b3820 1.35 .9 -.9 .9 .9 .2;cylinder #5b3820 -1.35 .9 -.9 .9 .9 .2;box T 0 2.2 0 2.1 .7 3.1",boat:"box #7d4a28 0 .5 0 2.2 .9 6;cone #7d4a28 0 .5 3.6 1.1 1.5 .45;box #b98048 0 1 0 2.4 .2 6.1;box T 0 1.2 -1 2 .15 .7;box T 0 1.2 1.2 2 .15 .7",wreck:"box #4c382e 0 .8 0 7 1.6 15 .1;cylinder #3a2b25 1 5 2 .4 11 .4 .2;cylinder #3a2b25 -1 3.5 -4 .35 7 .35;box #bfae91 1 7.5 2 5 3 .1 .3;box #6a4d3a 0 1.8 3 6.4 .3 6 .12;cylinder #2f2521 3.4 2 0 .25 4 .25;cylinder #2f2521 -3.4 2 3 .25 4 .25;cylinder #2f2521 3.4 1.7 -4 .25 3.4 .25",raft:"cylinder #8a6238 0 .4 0 2.6 .5 2.6;box #b98a53 0 .8 0 3.6 .2 4.2;cylinder #6a4427 0 2.8 0 .12 4 .12;box T .7 3.8 0 1.4 1.3 .06",crown:"cylinder T 0 .6 0 .7 .6 .7;cone T .5 1.1 0 .2 .7 .2;cone T -.5 1.1 0 .2 .7 .2;cone T 0 1.1 .5 .2 .7 .2;cone T 0 1.1 -.5 .2 .7 .2;ball U 0 .7 .7 .16 .16 .12",lyre:"cylinder T -.6 1.4 0 .12 2.4 .12 .1;cylinder T .6 1.4 0 .12 2.4 .12 .1;box T 0 2.5 0 1.5 .16 .16;round U 0 .4 0 .9 .5 .4;box #fff 0 1.5 0 .03 2.1 .03;box #fff .25 1.5 0 .03 2.1 .03;box #fff -.25 1.5 0 .03 2.1 .03",pod:"round T 0 1.2 0 1 1.4 1;ball U 0 2.5 0 .3 .5 .3;cone #3a8a4d 0 .1 0 1.2 .4 1.2",gear:"cylinder T 0 .5 0 1.1 .35 1.1;box T 0 .5 0 2.7 .3 .5;box T 0 .5 0 .5 .3 2.7;box T 0 .5 0 2.1 .3 2.1 .78;cylinder U 0 .7 0 .35 .3 .35",grave:"box #8b8a93 0 1.3 0 1.5 2.6 .4;ball #8b8a93 0 2.6 0 .75 .6 .2;box T 0 1.7 .24 .8 .12 .05;box T 0 1.4 .24 .6 .1 .05",table:"box #8d5a30 0 1.6 0 3 .2 2;cylinder #6a4025 1.2 .8 .7 .12 1.6 .12;cylinder #6a4025 -1.2 .8 .7 .12 1.6 .12;cylinder #6a4025 1.2 .8 -.7 .12 1.6 .12;cylinder #6a4025 -1.2 .8 -.7 .12 1.6 .12;ball T .5 1.9 0 .3 .3 .3;cylinder U -.6 1.85 .2 .4 .12 .4",seed:"round T 0 .5 0 .4 .55 .4;cone U 0 1.1 0 .14 .5 .14",bones:"cylinder #efe6d0 0 .3 0 .15 2 .15 1;round #efe6d0 .9 .5 .4 .5 .45 .55;box #17131f 1 .55 .85 .15 .15 .1;cylinder #efe6d0 -.6 .2 .5 .12 1.4 .12;box #efe6d0 -.4 .2 -.5 1.3 .15 .15 .6",rope:"cylinder T 0 .15 0 1.1 .22 1.1;cylinder #cfae72 0 .4 0 .95 .22 .95;cylinder T 0 .62 0 .8 .2 .8",tomb:"box #77737f 0 .8 0 2.4 1.6 4.4;box #8f8b98 0 1.75 0 2.7 .3 4.7;box T 0 1.95 0 .4 .1 3;box T 0 1.95 .8 1.4 .1 .3",shard:"cone T 0 1.6 0 .7 3.2 .7;cone U .8 .9 .3 .4 1.8 .4 .3;cone T -.7 .7 -.3 .35 1.4 .35",post:"cylinder #6a4427 0 1.6 0 .3 3.2 .3;cylinder T 0 2.6 0 .36 .3 .36",knot:"round T 0 3 0 1.1 .7 1.1;cylinder U 0 1.4 0 .3 2.9 .3;cylinder T .9 3.4 0 .25 1.8 .25 .5;cylinder T -.9 2.6 0 .25 1.8 .25 .5",bridge:"box #9a6b3f 0 .3 0 4 .3 9;cylinder #6a4427 1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 1.9 1.4 -4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 -4 .15 2.4 .15",ball:"round #22242e 0 0 0 .7 .7 .7",bolt:"cone T 0 0 0 .22 1.2 .22",spit:"ball T 0 0 0 .5 .5 .5;ball U .2 .2 .2 .28 .28 .28",crateSea:"box #a9713f 0 .4 0 2.4 1.6 2.4;box #6f4426 0 1.2 0 2.6 .2 2.6;box T 0 .7 1.25 .8 .8 .1",bottle:"cylinder #7fd6a8 0 .6 0 .4 1 .4;cylinder #7fd6a8 0 1.3 0 .17 .5 .17;ball #7b5733 0 1.6 0 .18 .18 .18;box #fff6df 0 .6 .3 .3 .6 .2",spire:"cone #5f7f92 0 4 0 3.4 12 3.4;cone #86a9b8 1.8 2 1.2 1.8 7 1.8;cone #4b6677 -1.9 1.5 -.8 1.7 6 1.7",berg:"cliff #cfeefa 0 3 0 6 9 5;ball #f3fcff 1 8 0 4 3 4;ball #a7d8ea -3 1 2 3 4 3",mine:"round #353846 0 .6 0 1.5 1.5 1.5;cone T 0 2.3 0 .3 .8 .3;cone T 1.7 .8 0 .3 .5 .3;cone T -1.7 .8 0 .3 .5 .3"},Kh={hound:{legs:4,h:1.9,body:[.75,.8,1.6],head:.62,snout:1,ears:1,tail:1,c:["#4f5566","#2d3140","#e8d36b"]},boar:{legs:4,h:1.5,body:[1.1,1.1,1.7],head:.8,snout:.7,tusks:1,c:["#6d4331","#3c2622","#ffd9a0"]},cat:{legs:4,h:1.9,body:[.8,.75,2],head:.68,ears:1,tail:2,c:["#c9823a","#5d3520","#9df08a"]},bull:{legs:4,h:2.7,body:[1.5,1.6,2.3],head:1,snout:.6,horns:1,c:["#5a3f3a","#2b2024","#ff9a4a"]},stag:{legs:4,h:3,body:[.9,1,1.7],head:.62,snout:.8,horns:2,c:["#9a6b45","#5a3a26","#e9f6ff"]},rat:{legs:4,h:.8,body:[.6,.6,1.1],head:.42,snout:1,ears:1,tail:2,c:["#6c6470","#3c3742","#ff8f7a"]},lizard:{legs:4,h:1.1,body:[1,.65,2.4],head:.8,snout:1.1,tail:3,fins:1,c:["#4f8a5c","#2c4f45","#ffd34a"]},crab:{legs:6,h:1.1,body:[1.9,.8,1.3],head:0,claws:1,stalks:1,c:["#d4573c","#8f2f2c","#fff0c0"]},spider:{legs:8,h:1.7,body:[1.1,.9,1.3],head:.7,c:["#3b3344","#221c2c","#ff5964"]},beetle:{legs:6,h:.9,body:[1.2,1,1.6],head:.6,horns:1,c:["#2f6a78","#173842","#b8ff8a"]},crow:{wings:2.3,fly:4,body:[.55,.55,1],head:.42,snout:1,c:["#2a2b3c","#15161f","#ffcf5a"]},moth:{wings:2.8,fly:4,body:[.4,.45,.9],head:.34,stalks:1,c:["#cdb7e6","#8169a8","#fff"]},bat:{wings:2.4,fly:4.4,body:[.45,.5,.6],head:.42,ears:1,c:["#4a3550","#2b2033","#ff7a6a"]},wasp:{wings:1.6,fly:3.6,body:[.5,.5,1.1],head:.4,tail:1,c:["#f2b632","#3a2a1c","#ff6a4a"]},ray:{wings:3,fly:3,body:[.9,.3,1.4],head:.3,tail:2,c:["#3f77a8","#22456b","#c6fbff"]},jelly:{bell:1,fly:3.4,c:["#8fe3ff","#d98cff","#fff"]},wisp:{orb:1,fly:3,c:["#ffe9a0","#ffb14a","#fff"]},slack:{ghost:1,c:["#cfd8dd","#8b98a6","#10151f"]},drowned:{ghost:1,c:["#7fa79c","#3f5f60","#ffeea0"]},shade:{ghost:1,c:["#2a2440","#15112a","#ff5a6a"]},bride:{ghost:1,veil:1,c:["#efe9f7","#b9add0","#4a2f66"]},golem:{golem:1,c:["#85808c","#5b5765","#ffb14a"]},brass:{golem:1,c:["#c08c3c","#7a5526","#8af0ff"]},ice:{golem:1,c:["#a9def2","#6da9c9","#ffffff"]},scarecrow:{golem:1,thin:1,hat:1,c:["#b9975a","#6b4a2c","#ff8a3a"]},puppet:{golem:1,thin:1,c:["#d9b48a","#8a3f4a","#222"]},mossman:{golem:1,c:["#5f8f4a","#3b5a35","#ffe27a"]},snake:{coils:9,c:["#5e9a4a","#2f5a34","#ffd34a"]},eel:{coils:9,c:["#3f5f86","#1f3353","#d7ff8a"]},worm:{coils:8,c:["#c98f6a","#8a5a44","#ffe0c0"]},slime:{blob:1,c:["#7fcf7a","#4f9a5c","#103018"]},cap:{blob:1,cap:1,c:["#f4e6cc","#c0425c","#2a1a20"]},urchin:{blob:1,spikes:1,c:["#5c3f78","#2f2142","#ffb0d0"]},fin:{fin:1,c:["#4a6378","#2b3d50","#fff"]},serpent:{hump:6,c:["#2f8a78","#17504e","#ffe06a"]},leviathan:{hump:5,big:1,c:["#4a4668","#282543","#ff7a5a"]},arms:{arms:7,c:["#a8455c","#6b2440","#ffe0b0"]},whale:{whale:1,c:["#4d6d8c","#c9dbe6","#111"]},maw:{maw:1,c:["#0f3c52","#0a2536","#c8fbff"]}},s8=[...Object.keys(Qh),...Object.keys(Kh)];function g2(i,t,e,n,s,r){let a=(Z,J)=>new Bi({color:Z,transparent:!0,opacity:J,depthWrite:!1,blending:Xc,side:en,fog:!1}),o=(...Z)=>new at(...Z),f=new Map,c=new qt;i.add(c);function h(Z,J="#ffd257",F="#ff7a4a"){let $=new e;for(let q of Qh[Z].split(";")){let[W,ot,...ft]=q.trim().split(/\s+/),nt=ft.map(Number);$.part(W,ot==="T"?J:ot==="U"?F:ot.length===4?"#"+[...ot.slice(1)].map(et=>et+et).join(""):ot,nt[0],nt[1],nt[2],nt[3],nt[4],nt[5],nt[6]||0)}let j=new qt;return j.add($.finish()),{group:j}}function u(Z,J,F,$){let j=Kh[Z],q=J||j.c[0],W=F||j.c[1],ot=$||j.c[2],ft=new qt,nt=new t,et=[],rt=(K,Y,G,it)=>{let ut=new t;it(ut);let ct=ut.finish();return ct.position.set(K,Y,G),ft.add(ct),et.push(ct),ct};if(j.legs){let[K,Y,G]=j.body,it=j.h;if(nt.part("round",q,0,it,0,K,Y,G),nt.part("round",W,0,it+Y*.35,-G*.1,K*.8,Y*.75,G*.86),j.legs>4&&nt.part("round",W,0,it+Y*.2,0,K*1.04,Y*.6,G*1.04),j.head){let ct=G+j.head*.5,dt=it+Y*.45;nt.part("round",q,0,dt,ct,j.head,j.head*.95,j.head),j.snout&&nt.part("round",W,0,dt-.18*j.head,ct+j.head*.9*j.snout,j.head*.5,j.head*.4,j.head*.8*j.snout);for(let St of[-1,1])if(nt.part("ball",ot,St*j.head*.45,dt+j.head*.25,ct+j.head*.75,j.head*.2,j.head*.2,j.head*.16),j.ears&&nt.part("cone",W,St*j.head*.55,dt+j.head*1.05,ct-.1,j.head*.28,j.head*.8,j.head*.18),j.tusks&&nt.part("cone","#fff2d6",St*j.head*.5,dt-.1,ct+j.head*.95,.12,.7,.12),j.horns&&(nt.bar("#efe2c4",[St*j.head*.5,dt+j.head*.6,ct],[St*j.head*1.5,dt+j.head*(j.horns>1?2.6:1.3),ct+(j.horns>1?-.5:.5)],.13*j.head+.03),j.horns>1))for(let bt of[.45,.75])nt.bar("#efe2c4",[St*j.head*(.5+bt),dt+j.head*(.6+2*bt),ct-.4*bt],[St*j.head*(1.1+bt),dt+j.head*(1.6+2*bt),ct+.4],.08)}if(j.stalks)for(let ct of[-1,1])nt.bar(q,[ct*.5,it+Y*.6,G*.8],[ct*.6,it+Y+.7,G],.1),nt.part("ball",ot,ct*.6,it+Y+.8,G,.22,.22,.22);if(j.fins)for(let ct=0;ct<5;ct++)nt.part("cone",ot,0,it+Y,G*.7-ct*.75,.12,.6,.35);if(j.tail){let ct=[0,it,-G*.8];for(let dt=1;dt<4;dt++){let St=[0,it+(j.tail===1?.35*dt:-.12*dt),-G*.8-dt*.45*j.tail];nt.bar(W,ct,St,.2-.04*dt),ct=St}}let ut=j.legs/2;for(let ct of[-1,1])for(let dt=0;dt<ut;dt++){let St=ut===1?0:G*.72*(1-2*dt/(ut-1));j.legs>4?rt(ct*K*.8,it,St,bt=>{bt.bar(W,[0,0,0],[ct*K*.8,.5,(dt-ut/2)*-.2],.14),bt.bar(W,[ct*K*.8,.5,0],[ct*K*1.35,-it,0],.1)}):rt(ct*K*.62,it-Y*.2,St,bt=>{bt.bar(W,[0,.1,0],[0,-(it-Y*.2)+.1,0],.2*hs(.6,Y)),bt.part("ball",W,0,-(it-Y*.2)+.14,.12,.26*hs(.6,Y),.18,.34*hs(.6,Y))})}if(j.claws)for(let ct of[-1,1])rt(ct*K*.9,it,G*.8,dt=>{dt.bar(q,[0,0,0],[ct*.7,.2,.9],.2),dt.part("round",q,ct*.75,.35,1.5,.5,.42,.75),dt.part("cone","#fff0d8",ct*.55,.4,2.3,.18,.7,.18)})}else if(j.wings){let[K,Y,G]=j.body;nt.part("round",q,0,0,0,K,Y,G),nt.part("round",W,0,-.1,-.2,K*.85,Y*.7,G*.9),nt.part("round",q,0,.15,G+.1,j.head,j.head,j.head),j.snout&&nt.part("cone","#f0b040",0,.05,G+.1+j.head*1.2,.14,.5,.14);for(let it of[-1,1])nt.part("ball",ot,it*j.head*.6,.3,G+.1+j.head*.6,.13,.13,.12),j.ears&&nt.part("cone",W,it*.24,.62,G+.1,.12,.5,.1),j.stalks&&nt.bar(W,[it*.1,.3,G+.2],[it*.5,.9,G+.7],.04),rt(it*K*.6,.1,0,ut=>{ut.tri([0,0,G*.8],[it*j.wings,.2,.2],[0,0,-G*.7],q),ut.tri([it*j.wings,.2,.2],[it*j.wings*.75,.05,-G*1.3],[0,0,-G*.7],W),Z==="moth"&&ut.part("ball",ot,it*j.wings*.55,.12,0,.25,.05,.25)});j.tail&&nt.bar(W,[0,0,-G],[0,-.1,-G-1.1*j.tail],.07),ft.userData.fly=j.fly}else if(j.ghost){for(let K=0;K<7;K++){let Y=.7+K*.62,G=.9-.09*K+.12*we(K*2);nt.part("round",K%2?q:W,.12*we(K*1.7),Y,.1*Yi(K*2.1),G,.5,G*.8)}nt.part("round",q,0,5.2,.05,.62,.78,.62),nt.part("ball",ot,0,5.1,.5,.4,.5,.2),j.veil&&(nt.part("cone",q,0,5.4,-.1,1.1,2,1.1),nt.part("cone",q,0,2,0,2,4,2));for(let K of[-1,1])rt(K*.8,4.1,0,Y=>{let G=[0,0,0];for(let it=1;it<6;it++){let ut=[K*.1*it,-.6*it,.28*it];Y.bar(it%2?q:W,G,ut,.17-.02*it),G=ut}});for(let K=0;K<6;K++)rt(we(K*Ts/6)*.7,.9,Yi(K*Ts/6)*.5,Y=>{Y.bar(W,[0,.4,0],[we(K*Ts/6)*.4,-.9,Yi(K*Ts/6)*.4],.09)});ft.userData.drift=1}else if(j.golem){let K=j.thin?.62:1.15;nt.part("cliff",q,0,3.1,0,K*1.1,2.2,K*.8),nt.part("box",W,0,1.95,0,K*1.5,.5,K*1.1),nt.part(j.thin?"round":"box",q,0,4.75,.1,j.thin?.6:1.15,j.thin?.7:1,j.thin?.6:1);for(let Y of[-1,1])nt.part("ball",ot,Y*.27,4.85,j.thin?.6:.62,.15,.17,.1),rt(Y*K*1.15,3.9,0,G=>{G.bar(W,[0,0,0],[Y*.25,-1.4,.1],.3*K),G.part(j.thin?"ball":"round",q,Y*.3,-1.9,.2,.5*K,.55*K,.5*K)}),rt(Y*K*.55,1.8,0,G=>{G.bar(W,[0,0,0],[0,-1.4,0],.32*K),G.part("box",q,0,-1.6,.15,.75*K,.4,1*K)});j.hat&&(nt.part("cylinder",W,0,5.35,.1,1.2,.12,1.2),nt.part("cone",W,0,5.9,.1,.65,1.2,.65))}else if(j.coils){for(let K=0;K<j.coils;K++){let Y=.62-.05*K;rt(0,.6,-K*.8,G=>{if(G.part("round",K%2?q:W,0,0,0,Y,Y*.9,.62),!K){G.part("round",q,0,.35,.6,.6,.5,.75);for(let it of[-1,1])G.part("ball",ot,it*.35,.6,1,.15,.15,.12);G.part("cone","#fff",0,.05,1.2,.08,.4,.08)}})}ft.userData.coil=1}else if(j.blob){if(nt.part("round",q,0,1,0,1.15,1,1.15),j.cap){nt.part("cone",W,0,2.2,0,1.8,1.4,1.8);for(let K=0;K<5;K++)nt.part("ball","#fff4dc",we(K*1.26)*1,2.2,Yi(K*1.26)*1,.2,.14,.2)}if(j.spikes)for(let K=0;K<18;K++){let Y=K*2.4,G=1-K/10,it=Math.sqrt(hs(0,1-G*G));nt.bar(W,[it*Yi(Y),1+G,it*we(Y)],[2*it*Yi(Y),1+2*G,2*it*we(Y)],.08)}for(let K of[-1,1])nt.part("ball",ot,K*.4,1.25,.95,.17,.24,.14);ft.userData.hop=1}else if(j.bell){nt.part("round",q,0,.5,0,1.3,.9,1.3),nt.part("round",W,0,.2,0,1.05,.5,1.05);for(let K=0;K<7;K++)rt(we(K*.9)*.8,0,Yi(K*.9)*.8,Y=>Y.bar(K%2?q:W,[0,0,0],[0,-2.2,0],.07));ft.userData.fly=j.fly}else if(j.orb){let K=new ce(new mr(.62,1),new Bi({color:q}));ft.add(K);let Y=new ce(new mr(1.25,1),a(W,.35));ft.add(Y),ft.userData.fly=j.fly}else if(j.fin){nt.tri([0,0,2],[0,5,-1],[0,0,-2],q),nt.tri([.4,0,0],[0,5,-1],[0,0,-2],W),nt.part("round",q,0,-1.4,0,1.7,1.6,5),nt.tri([0,0,-6],[0,2.4,-7.6],[0,0,-7],W);for(let K of[-1,1])nt.part("ball",j.c[2],K*1,-.5,3.7,.2,.2,.2)}else if(j.hump){let K=j.big?2:1;for(let Y=0;Y<j.hump;Y++)rt(0,0,-Y*7*K,G=>{let it=(2.4-.25*Y)*K;G.part("round",Y%2?q:W,0,0,0,it,it*1.5,it*1.6),G.part("cone",ot,0,it*1.6,0,.3*K,1.8*K,.9*K)});rt(0,0,6*K,Y=>{Y.bar(q,[0,-3,-3],[0,7*K,0],1.5*K),Y.part("round",q,0,8.5*K,1.4*K,2*K,1.7*K,3*K),Y.part("round",W,0,7.4*K,2.4*K,1.6*K,.7*K,2.6*K);for(let G of[-1,1]){Y.part("ball",ot,G*1.5*K,9.3*K,2.6*K,.5*K,.5*K,.4*K),Y.part("cone",ot,G*1.2*K,10.8*K,0,.4*K,2.4*K,.4*K);for(let it=0;it<4;it++)Y.part("cone","#fff6e2",G*(1.2-.15*it)*K,7.7*K,(2.2+.7*it)*K,.17*K,.9*K,.17*K)}})}else if(j.arms){for(let K=0;K<j.arms;K++)rt(we(K*Ts/j.arms)*8,0,Yi(K*Ts/j.arms)*8,Y=>{let G=[0,-3,0];for(let it=1;it<8;it++){let ut=[1.6*we(it*.7+K),it*2.3-3,1.6*Yi(it*.7+K)*.6];Y.bar(it%2?q:W,G,ut,1.15-.12*it),Y.part("ball",ot,ut[0]+.6,ut[1],ut[2],.3,.3,.3),G=ut}});nt.part("round",q,0,-1,0,5,4,5);for(let K of[-1,1])nt.part("ball",ot,K*2.4,2,3.4,.9,1.1,.6)}else if(j.whale){nt.part("round",q,0,0,0,5,3.6,13),nt.part("round",W,0,-1.4,2,4.4,2.6,10),rt(0,.4,-12,K=>{K.tri([0,0,0],[-6,1.4,-5],[0,.6,-3],q),K.tri([0,0,0],[6,1.4,-5],[0,.6,-3],q)});for(let K of[-1,1])nt.part("ball","#111",K*4.4,.4,8,.35,.35,.35)}else if(j.maw){for(let Y=0;Y<5;Y++){let G=26-Y*5,it=new ce(new jr(G-2.6,G,40,1,0,Ts*.82),a(Y%2?ot:"#6fd6ea",.35));it.rotation.x=-Mi/2,it.position.y=.5-.1*Y,ft.add(it),et.push(it)}let K=new ce(new Bo(8,30),new Bi({color:W}));K.rotation.x=-Mi/2,K.position.y=.35,ft.add(K),ft.userData.spin=1}if(nt.p.length){let K=nt.finish();ft.add(K),ft.userData.body=K}return{group:ft,moving:et,o:j}}class l extends e{part(J,F,...$){super.part(J,l.map(F),...$)}tri(J,F,$,j){super.tri(J,F,$,typeof j=="string"?l.map(j):j)}}let d={company:{"#fff1c7":"#e9eef0","#f32c23":"#5a7f86","#1d4265":"#dfe5e4","#197d85":"#8fa9ab","#a1502e":"#c9cfcc","#6a3026":"#7d8f92","#ffbe3f":"#c7d2d2","#fff2a3":"#fbffff"},raider:{"#fff1c7":"#3a2f3c","#f32c23":"#e0752c","#1d4265":"#5b2733","#197d85":"#7a3340","#a1502e":"#4a3229","#ffbe3f":"#d8b06a"},ghost:{"#fff1c7":"#8fb7b2","#f32c23":"#3f6a6c","#1d4265":"#38545a","#197d85":"#5d8a88","#a1502e":"#4c6462","#6a3026":"#33474a","#ffbe3f":"#a5d8c8","#ce8044":"#5b7a76","#b96935":"#4c6865"},trader:{"#fff1c7":"#f6d79a","#f32c23":"#2f8a5a","#1d4265":"#8a4a2c","#197d85":"#c98a3a"},crown:{"#fff1c7":"#7a2036","#f32c23":"#ffd257","#1d4265":"#2a1d3a","#197d85":"#a83246"}};function p(Z){return l.map=J=>d[Z]?.[J]||J,{group:Hl(l,{Group:qt}),ship:!0}}let g=(()=>{let Z=new e;return Z.part("box","#dfe9f2",0,0,1.7,.09,.34,3),Z.part("cone","#dfe9f2",0,.1,3.3,.05,.7,.17),Z.part("box","#ffc64f",0,0,.15,.6,.5,.14),Z.part("cylinder","#6a3026",0,0,-.3,.12,.12,.8),Z})(),x=()=>{let Z=g.finish();return Z.castShadow=!1,Z};function m(Z){let J=Z.look||{},F=J.home||{id:3,culture:"colonial",tradition:"",biome:""},$=J.seed??7,j;try{j=F.alien&&!J.body&&!J.coat?zl(t,$%7,F,"balanced"):ca(t,$,F,J.body||"human",J.coat?{coat:J.coat,hair:J.hair||"#33262c",style:J.style??$}:null,J.job?{kind:J.job,x:$*3,z:$}:{kind:"town",x:$*3,z:$},"balanced")}catch(W){console.warn("person",W),j=ca(t,1,F,"human",null,{kind:"town",x:0,z:0},"lite")}let q=new qt;if(q.add(j),J.armed){let W=x();W.position.set(1.15,2.9,.4),W.rotation.x=-.5,q.add(W),q.userData.sword=W}return{group:q,person:j}}function y(Z){if(Z.kind==="person")return m(Z);if(Z.kind==="ship")return p(Z.tint);if(Z.kind==="beam"){let J=new ce(new Vi(1.5,2.2,90,14,1,!0),a(Z.tint||"#ffe08a",.3));J.position.y=45;let F=new ce(new jr(3.2,4,30),a(Z.tint||"#ffe08a",.8));F.rotation.x=-Mi/2,F.position.y=.35;let $=new qt;return $.add(J,F),{group:$,beam:J,ring:F}}if(Z.kind==="mark"){let J=new ce(new jr(.86,1,34),new Bi({color:Z.tint||"#ff4a30",transparent:!0,opacity:.9,depthWrite:!1,depthTest:!1,side:en,fog:!1})),F=new ce(new Bo(1,34),new Bi({color:Z.tint||"#ff4a30",transparent:!0,opacity:.26,depthWrite:!1,depthTest:!1,side:en,fog:!1}));J.rotation.x=F.rotation.x=-Mi/2,J.position.y=F.position.y=.4;let $=new qt;return $.add(J,F),$.renderOrder=3,J.renderOrder=F.renderOrder=3,{group:$,mark:F}}if(Z.kind==="cone"){let J=new ce(new Bo(1,20,Mi/2-(Z.arc||.5),(Z.arc||.5)*2),new Bi({color:Z.tint||"#ffd24a",transparent:!0,opacity:.28,depthWrite:!1,side:en,fog:!1}));J.rotation.x=-Mi/2,J.rotation.z=Mi,J.position.y=.5;let F=new qt,$=new qt;return J.scale.y=-1,$.add(J),F.add($),{group:F}}if(Z.kind==="line"){let J=new ce(new Vi(.2,.2,1,6),new Bi({color:Z.tint||"#ffe08a"})),F=new qt;return F.add(J),{group:F,line:J}}return Qh[Z.kind]?h(Z.kind,Z.tint,Z.tint2):Kh[Z.kind]?u(Z.kind,Z.tint,Z.tint2,Z.eye):(console.warn("Unknown actor",Z.kind),h("crate"))}function T(Z){c.remove(Z.group),Z.group.traverse(J=>{J.isMesh&&J.geometry.dispose()})}let v=(Z,J)=>n(s(Z,J),Z,J),S=null;function b(Z,J,F){let $=new Set;for(let j of Z){$.add(j.id);let q=f.get(j.id),W=j.kind+(j.tint||"")+(j.look?.seed??"")+(j.look?.coat||"");q&&q.key!==W&&(T(q),f.delete(j.id),q=null),q||(q=y(j),q.key=W,f.set(j.id,q),c.add(q.group),q.seen=J);let ot=q.group,ft=(j.size||1)*(j.grow??1),nt=j.wind||0,et=j.move||0,K=(j.y!=null?j.y:S?0:hs(0,(F||v)(j.x,j.z)))+(j.lift||0),Y=J+(j.id.length*1.7+j.x*.01);if(q.ship&&(K+=.4*we(Y*1.4)),q.group.userData.fly&&(K+=q.group.userData.fly*ft+.5*we(Y*2.2)-nt*1.4*ft),ot.userData.drift&&(K+=.25+.2*we(Y*1.7)),ot.userData.hop&&(K+=et*Gl(we(Y*6))*1.2*ft),j.sink&&(K-=j.sink),ot.position.set(j.x,K,j.z),ot.rotation.set(j.tilt||0,j.rot||0,q.ship?.05*we(Y):j.roll||0,"YXZ"),ot.scale.set(ft*(1+.25*(j.hurt||0)),ft*(1-.22*(j.hurt||0)+nt*.1),ft*(1+.25*(j.hurt||0))),ot.visible=!j.hidden,q.person){let it=q.person.userData;it.move&&it.move(Y,Y*8,et*.48),it.gesture&&(it.gesture.value=nt?1.6+nt:j.talk?.7+.5*we(J*4):.3),it.blink&&(it.blink.value=hs(0,.95-Gl(Y%4-2)*11));let ut=ot.userData.sword;ut&&(ut.rotation.x=-.5-nt*1.5+(j.swing||0)*2.1,ut.rotation.y=(j.swing||0)*.8)}if(q.beam&&(q.beam.material.opacity=.2+.1*we(J*3),q.ring.scale.setScalar(1+.2*we(J*3)),q.beam.visible=!S),q.mark&&(ot.scale.set(j.size,1,j.size),q.mark.scale.setScalar(hs(.02,j.fill||0))),j.kind==="cone"&&ot.scale.set(j.size,1,j.size),q.line){let it=o(j.x,K,j.z),ut=o(j.x2,(j.y2??hs(0,v(j.x2,j.z2)))+(j.lift||0),j.z2),ct=ut.clone().sub(it),dt=ct.length();ot.rotation.set(0,0,0),ot.scale.set(1,1,1),q.line.position.copy(ct).multiplyScalar(.5),q.line.scale.set(j.size||1,dt,j.size||1),q.line.quaternion.setFromUnitVectors(o(0,1,0),ct.normalize())}let G=q.moving;if(G){let it=ot.userData;it.coil?G.forEach((ut,ct)=>{ut.position.x=.55*we(Y*5-ct*.9)*(.3+et),ut.position.y=.6+(ct===0?nt*1.8:ct===1?nt*1:0)}):q.o.hump?G.forEach((ut,ct)=>{ct<G.length-1?ut.position.y=(q.o.big?1.4:.7)*(1.4*we(Y*2-ct*1.1)-1.2):(ut.position.y=-1+1.2*we(Y*1.6)+nt*3,ut.rotation.x=nt*.5)}):q.o.arms?G.forEach((ut,ct)=>{ut.rotation.x=.25*we(Y*1.5+ct)+nt*.3,ut.rotation.z=.25*Yi(Y*1.3+ct*2)}):it.spin?G.forEach((ut,ct)=>{ut.rotation.z=-J*(1+.5*ct)}):q.o.wings?G.forEach((ut,ct)=>{ut.rotation.z=(ct%2?1:-1)*(.2+.65*we(Y*(q.o.wings>2.5?7:13))-nt*.4)}):q.o.golem?G.forEach((ut,ct)=>{let dt=ct%2===0,St=ct<2?1:-1;ut.rotation.x=dt?-nt*2.4+et*.6*we(Y*6)*St:et*.7*we(Y*6)*-St}):q.o.whale?G.forEach(ut=>{ut.rotation.x=.3*we(Y*1.4)}):q.o.ghost?G.forEach((ut,ct)=>{ut.rotation.x=ct<2?-.35-nt*1.5+.2*we(Y*2+ct):.3*we(Y*2.6+ct)}):q.o.bell?G.forEach((ut,ct)=>{ut.rotation.x=.3*we(Y*2+ct)}):G.forEach((ut,ct)=>{ut.rotation.x=et*.75*we(Y*9+ct*Mi*(ct%2?1:.5)+(ct>=G.length/2?Mi:0))-(q.o.claws&&ct>=G.length-2?nt*.9:0)})}j.fade!=null&&j.fade<1&&(ot.visible=ot.visible&&j.fade>.05),j.dead&&(ot.rotation.z=$h(1.5,j.dead*3))}for(let[j,q]of f)$.has(j)||(T(q),f.delete(j))}let w=260,A=new Float32Array(w*3),M=new Float32Array(w*3),E=[];for(let Z=0;Z<w;Z++)A[Z*3+1]=-9999,E.push({life:0,v:o()});let I=new Ce;I.setAttribute("position",new Ke(A,3)),I.setAttribute("color",new Ke(M,3));let H=new qr(I,new pr({size:.8,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1}));H.frustumCulled=!1,i.add(H);let _=0,P=0,D=new Et;function z(Z,J,F,$,j,q=9,W=8,ot=.7){D.set(j);for(let ft=0;ft<$;ft++){let nt=_=(_+1)%w,et=E[nt],rt=Math.random()*Ts,K=q*(.3+Math.random()*.8);et.life=ot*(.6+Math.random()*.6),et.v.set(Yi(rt)*K,W*(.3+Math.random()),we(rt)*K),A[nt*3]=Z,A[nt*3+1]=J,A[nt*3+2]=F,M[nt*3]=D.r,M[nt*3+1]=D.g,M[nt*3+2]=D.b}}let V=[];function N(Z,J,F,$="#eaffff",j=1,q=3){let W=new ce(new jr(3.4*j,6.4*j,22,1,Mi/2-1.05,2.1),a($,.75));W.rotation.set(-Mi/2,0,0);let ot=new qt;W.scale.y=-1,W.rotation.z=Mi,ot.add(W),ot.rotation.set(.12,F,.25*(Math.random()-.5),"YXZ"),ot.position.set(Z,(S?0:v(Z,J))+q,J),c.add(ot),V.push({g:ot,m:W,t:.2})}let k=x();k.visible=!1,k.scale.setScalar(1.05);let R,B;function U(){B!==r.group&&(B=r.group,R=B.userData.bones,(R?.["hand+"]||B).add(k),R?.["hand+"]&&k.position.set(.03,-.2,.1))}function L(Z,J){if(U(),k.visible=Z,!Z)return;let F=hs(0,$h(1,J)),$=we(F*Mi);R?.["hand+"]?(k.rotation.set(F?-.1:.75,0,0),F&&(R["upper+"].rotation.set(-1.5-.5*$,.9-2.3*F,.25,"YXZ"),R["forearm+"].rotation.set(-.25*(1-F),0,0),R.chest.rotation.y+=.5-F)):(k.position.set(1.05-1.7*F,2.95+.6*$,.45+.9*$),k.rotation.set(F?.1:-.62,F?1.5-3*F:.12,0,"YXZ"))}function C(Z){let J=$h(.05,hs(0,Z-P));P=Z;for(let F=0;F<w;F++){let $=E[F];if(!($.life<=0)){if($.life-=J,$.life<=0){A[F*3+1]=-9999;continue}$.v.y-=22*J,A[F*3]+=$.v.x*J,A[F*3+1]+=$.v.y*J,A[F*3+2]+=$.v.z*J}}I.attributes.position.needsUpdate=!0,I.attributes.color.needsUpdate=!0;for(let F=V.length;F--;){let $=V[F];$.t-=J,$.m.material.opacity=hs(0,$.t*3.6),$.t<=0&&(c.remove($.g),$.m.geometry.dispose(),$.m.material.dispose(),V.splice(F,1))}}let O={cave:["#4b4a58","#6a6474","#3a3947","#ffb35c"],mine:["#5b4a40","#7a5f4a","#3f342f","#ffc26a"],crypt:["#57586a","#72748a","#3c3d4e","#8fc7ff"],hold:["#5b3b28","#7d5233","#3c281e","#ffcf86"],temple:["#8a744e","#b0925c","#5e4f38","#ffe08a"],ice:["#7fb4cf","#c1e6f3","#5d8fae","#dffaff"],root:["#4a5a3a","#6d7a45","#33412c","#c9ff8a"],lava:["#4a3034","#6a3d38","#2d1f26","#ff7a3a"],library:["#6a4530","#8d5f3d","#45302a","#ffd9a0"],reef:["#3b6f7c","#5fa3a0","#28505e","#8affea"],slack:["#8d949c","#b4bbc1","#6c737c","#e8f4ff"],dream:["#6a4f8c","#9a74bd","#46356b","#ffc0f5"]};function X(Z,J,F){Q();let[$,j,q,W]=O[J]||O.cave,ot=new e,ft=new qt,nt=(rt,K)=>(Z[K]?.[rt]??"#")==="#";for(let rt=-1;rt<=Z.length;rt++)for(let K=-1;K<=Z[0].length;K++){let Y=K*F,G=rt*F;if(nt(K,rt)){let it=!1;for(let ct=-1;ct<2;ct++)for(let dt=-1;dt<2;dt++)nt(K+ct,rt+dt)||(it=!0);if(!it)continue;let ut=J==="hold"||J==="library"||J==="temple"?7:6+2.6*Gl(we(K*3.1+rt*5.7));if(ot.part("box",(K+rt)%2?$:j,Y,ut/2,G,F,ut,F),J!=="hold"&&J!=="library"&&J!=="temple"&&ot.part("cliff",(K*3+rt)%2?j:$,Y,ut*.45,G,F*.68,ut*.95,F*.68,K+rt),J==="library")for(let ct=0;ct<3;ct++)ot.part("box",["#b0413e","#3d6d8c","#d9a441","#4f8a5c"][Gl(K+rt+ct)%4],Y,1.4+ct*2.1,G,F*1.02,1.5,F*1.02)}else ot.part("box",(K+rt)%2?q:$,Y,-.5,G,F,1,F),(K*7+rt*13)%5===0&&J!=="hold"&&J!=="library"&&ot.part("cone",j,Y+F*.3,.8,G+F*.3,.8,1.8,.8)}ft.add(ot.finish());let et=[];for(let rt=0;rt<Z.length;rt++)for(let K=0;K<Z[0].length;K++)if(Z[rt][K]==="*"){let Y=h("lamp",W).group;if(Y.position.set(K*F,0,rt*F),ft.add(Y),et.length<5){let G=new Go(W,420,70,1.6);G.position.set(K*F,5.6,rt*F),ft.add(G),et.push(G)}}i.add(ft),S={g:ft,lamps:et,theme:J,color:new Et(O[J]?.[2]||"#22222c").multiplyScalar(.35),lampc:W}}function Q(){S&&(i.remove(S.g),S.g.traverse(Z=>{Z.isMesh&&Z.geometry.dispose()}),S=null)}return{sync:b,tick:C,burst:z,slash:N,sword:L,enter:X,leave:Q,height:v,get below(){return S},group:c,points:H,kinds:s8}}var{sin:ie,cos:De,PI:io,hypot:r8,min:o8,max:$7}=Math,wi=io*2,a8={velshari:"Unfurl the magsail",lumen:"Flash the light lattice",stone:"Launch an ore capsule",myco:"Awaken the spore pod",thal:"Send a sonar pulse",skaari:"Signal a flyby",arb:"Energize the force cage",rem:"Assemble a probe",choir:"Call a stellar flare",arch:"Run a forecast"};function x2(i,t,e){let n,s,r=-20,a=0,o=(f,c,h,u)=>{let l=c?.alien&&c.sites.find(m=>m.kind==="farm"),d=l?r8(h-c.x-l.x,u-c.y-l.z):1/0;if(s&&(c!==n||d>360)&&(i.remove(s.root),s.root.traverse(m=>{m.geometry&&m.geometry.dispose()}),n=s=null),d>360)return"";s||(n=c,r=-20,s=c8(t,c.alien),s.root.position.set(c.x+l.x,e(c,l.x,l.z),c.y+l.z),i.add(s.root)),a=f;let p=f-r,g=p>=0&&p<6,x=g?p/6:f%18/18;return s.tick(x,f,g?ie(io*x):0),d<94?a8[c.alien]:""};return o.activate=()=>{s&&(r=a)},o}function c8(i,t){let e=new qt,n=new i,s=new i,r=new i,[a,o,f,c,h]=ec(t),u=new Et(h).multiplyScalar(2.8),l=new Et("#ffbb48").multiplyScalar(2.5),d=new Et("#48ebff").multiplyScalar(2.6),p=(A,M,E,I,H,_,P=_,D=_)=>A.part("round",M,E,I,H,_,P,D),g=(A,M,E,I,H,_,P,D,z=0)=>A.part("box",M,E,I,H,_,P,D,z);function x(A,M,E,I,H=40){for(let _=0;_<H;_++){let P=wi*_/H,D=wi*(_+1)/H;A.tri(E(P,-I),E(P,I),E(D,I),M),A.tri(E(P,-I),E(D,I),E(D,-I),M)}}let m=(A,M,E,I,H=E)=>x(A,M,(_,P)=>[(E+P)*De(_),I+(H+P)*ie(_),0],.31),y=(A,M,E,I)=>x(A,M,(H,_)=>[(E+_)*De(H),I,(E+_)*ie(H)],.48),T=A=>{let M=A.finish();return M.castShadow=!1,e.add(M),M},v=(A,M,E,I,H=1)=>{A.position.set(M,E,I),A.scale.setScalar(H)},S;for(let A of[-1,1])for(let M of[-16,18]){let E=A*17;n.part("cylinder",o,E,1,M,3,4,3);for(let I=0;I<6;I++){let H=wi*I/6,_=De(H),P=ie(H);n.bar(a,[E+3.2*_,.25,M+3.2*P],[E+1.48*_,4.4,M+1.48*P],.29),n.bar(c,[E+1.48*_,4.4,M+1.48*P],[E+.43*_,6.2,M+.43*P],.11)}n.part("cylinder",c,E,3,M,3.3,.7,3.3),p(n,u,E,4.2,M,1.25,1.8,1.25)}switch(t){case"velshari":for(let A of[18.7,19.4,19.7])x(s,A>19?d:c,(M,E)=>[(A+E)*De(M),(A+E)*ie(M)*.68,.38*ie(6*M)],.068,88);m(s,d,19,0,11),m(s,c,18.4,0,10.5);for(let A=0;A<12;A++){let M=A*wi/12;s.bar(c,[0,0,5],[19*De(M),11*ie(M),0],.09)}p(s,c,0,0,5,6,1.8,2.8);for(let A=-2;A<=2;A++)g(s,f,2*A,.6,7,1.6,1.7,1.5);r.part("cone",d,0,0,0,2.2,6,2.2),S=(A,M,E,I,H)=>{v(A,6*ie(E*wi),22+3*ie(I),-2,1+.25*H),A.rotation.y=.63*ie(E*wi),v(M,0,9,13,1+.5*H),M.rotation.y=I};break;case"lumen":for(let A=0;A<16;A++){let M=A*wi/16;s.bar(c,[0,0,0],[10*De(M),4,10*ie(M)],.059),s.bar(a,[0,7,0],[10*De(M),4,10*ie(M)],.079)}for(let A=-5;A<=5;A++){let M=(E,I)=>[E*2,I+E*E*.15,De(E*.3)*3];s.tri(M(A,0),M(A+1,0),[0,9,0],A%2?a:"#fffce9"),p(r,A%2?l:u,2*A,1.7*De(A),0,1.15),A<5&&r.bar(c,[2*A,1.7*De(A),0],[2*A+2,1.7*De(A+1),0],.2)}for(let A of[-1,1])p(s,c,4*A,-1,0,1.9,2.6,1.9);S=(A,M,E,I,H)=>{v(A,0,14+23*E*E,-3,1-.64*E**8),A.rotation.z=.16*ie(I),v(M,0,8,3,1+.2*H),M.rotation.y=.22*ie(I)};break;case"stone":for(let A of[-1,1]){for(let M=0;M<10;M++){let E=-15+M*3,I=6+(E+16)*24/29;n.bar(f,[E,0,A*2],[E,I,A*2],.31),n.bar(c,[E,I-1,A*2],[E+3,0,A*2],.13)}n.bar(o,[-16,6,A*2],[13,30,A*2],1);for(let M=0;M<12;M++)p(n,d,-16+2.6*M,6.8+2.15*M,A*2,.57);n.bar(c,[A*13,0,0],[A*13,18+A*10.76,0],1.1)}p(s,l,0,0,0,3.4,1.4,1.4),s.part("cylinder",a,0,0,0,1.6,1,1.6);for(let A=0;A<6;A++)r.part("cone",d,De(A)*3,1,ie(A)*3,1.7,6+A%3,1.7);S=(A,M,E,I,H)=>{let _=E*E;v(A,-16+50*_,7+41.38*_,0,1-_**6),A.rotation.z=.692,v(M,12,6,11,1+.23*H),M.rotation.y=I*.4};break;case"myco":for(let A=0;A<12;A++){let M=14*De(A*2.4),E=10*ie(A*2.4);for(let I=0;I<5;I++){let H=_=>[M*_/5,.45+.23*ie(_*1.7+A),E*_/5+ie(_*1.6+A)];s.bar(c,H(I),H(I+1),.12),s.bar(u,H(I),[H(I)[0]+ie(I),.4,H(I)[2]+1.1],.049)}s.bar("#ffe1ac",[0,0,0],[M,1,E],.28),s.bar(a,[M,0,E],[M,5+A%4,E],.5),p(s,A%2?f:u,M,5+A%4,E,2.2,1.2,2.2),r.part("ball",u,.6*M,A,.6*E,.42,.6,.42)}for(let A of[-1,1])p(n,c,A*3,4,0,3,4,5);S=(A,M,E,I,H)=>{v(A,0,.4,0,.2+.85*ie(io*E)),v(M,0,6+E*17,0,1+.3*H),M.rotation.y=I};break;case"thal":for(let A=0;A<3;A++){let M=A*wi/3;n.bar(f,[De(M)*7,0,ie(M)*7],[De(M)*4,11,ie(M)*4],.9)}for(let A=0;A<8;A++)x(n,A%2?d:c,(M,E)=>[(5.4+E)*De(M)*De(A*.39),12+(5.4+E)*ie(M),(5.4+E)*De(M)*ie(A*.39)],.063);p(n,f,0,12,0,5),m(n,u,5.6,12);for(let A of[s,r])m(A,d,14,0),y(A,u,14,0);S=(A,M,E,I,H)=>{for(let[_,P]of[[A,0],[M,.5]]){let D=(3*E+P)%1;v(_,0,12,3+15*D,.19+D),_.rotation.y=.36*ie(I)}};break;case"skaari":for(let A of[-1,1]){for(let M=-5;M<=5;M++){let E=3.16-.043*M*M;g(s,M===-2?"#be3737":"#8a99ba",M*1.9,0,E*A,1.76,2.52,.52),g(s,d,M*1.9,.55,(E+.3)*A,.72,.21,.16)}for(let M=0;M<4;M++)s.part("cone",M%2?l:"#d05531",-11-M,0,A*2,1-.21*M,1.2,1-.21*M)}p(s,o,0,0,0,13,2.4,3),g(s,c,-2,1,0,13,2,6),g(s,d,1,2,2,26,.56,.7);for(let A of[-1,1])s.tri([7,0,0],[-11,0,10*A],[-6,0,0],a),p(s,l,-11,0,A*2,3,1,1);p(r,d,0,0,0,5,.47,.47),S=(A,M,E,I,H)=>{let _=50*E-25;v(A,_,22+2*ie(I),0),A.rotation.x=.3*ie(I),v(M,_+14+33*E,24+2*ie(I),2,E<.6?1:.04)};break;case"arb":for(let A=0;A<8;A++)x(r,A%2?l:c,(M,E)=>[(5.35+A*.43+E)*De(M),.16*ie(4*M+A),(5.35+A*.43+E)*ie(M)],.114,68);m(n,l,5.33,18),p(n,"#09061d",0,18,0,5.1);for(let A=0;A<6;A++){let M=A*wi/6;g(s,o,13*De(M),13*ie(M),0,3.6,3.6,3.6),g(s,u,13*De(M),13*ie(M),1.9,2,.61,.34)}m(s,u,13,0),y(r,l,8,0),y(r,u,6.2,0),S=(A,M,E,I,H)=>{v(A,0,18,0,1-.27*H),A.rotation.z=E*wi,v(M,0,18,0),M.rotation.set(.32,0,I*.46)};break;case"rem":for(let A=0;A<18;A++){let M=A*wi/18;g(s,o,4*De(M),2*ie(M*3),4*ie(M),2,3,2,M),p(r,u,8*De(M),3*ie(M*3),8*ie(M),.55)}for(let A of[-1,1])for(let M=-1;M<=1;M++)s.bar(a,[3*A,0,M*2],[A*8,-4,M*6],.48),s.bar(o,[A*8,-4,M*6],[A*9,-9,M*7],.39);for(let A=-4;A<=4;A++)for(let M=-2;M<=2;M++)A*A+M*M<18&&g(s,(A+M)%4?"#576477":u,A*.93,M*.97,4.4-.088*A*A,.81,.86,.62);p(s,u,0,1,5,1.4),S=(A,M,E,I,H)=>{v(A,0,10+E**4*24,0,o8(1,.12+2*E)),v(M,0,12,0,1.7-E),M.rotation.y=I*2,A.rotation.y=.41*ie(I)};break;case"choir":for(let A=0;A<9;A++)x(s,A%3?"#ff721c":l,(M,E)=>[(8+A*.67+E)*De(M),(7+.58*A+E)*ie(M)+.5*ie(6*M+A*.41),ie(M*2+A*.53)*5],.12,72);p(n,l,0,16,0,6.8);for(let A=-4;A<=4;A++)g(n,f,4*A,29-A*A*.28,-3,3.1,4,1,.15*A);for(let A of[-1,1])x(s,l,(M,E)=>[12*De(M)+E,8*ie(M)+2*ie(6*M+A)+E,2*De(6*M+A)],.45,84);p(r,d,0,0,0,1.7),S=(A,M,E,I,H)=>{v(A,0,18,0,1+.41*H),A.rotation.z=I*.34,v(M,12*De(E*wi),18+9*ie(E*wi),3)};break;case"arch":for(let A=0;A<6;A++){let M=E=>[De(E*io/3)*4,0,ie(E*io/3)*4];s.tri(M(A),M(A+1),[0,8,0],A%2?c:l),s.tri(M(A+1),M(A),[0,-8,0],A%2?"#dc8030":l),p(r,A%2?h:d,12*De(A*io/3),12*ie(A*io/3),0,1.3)}for(let A=0;A<3;A++){let M=A*1.047;x(r,l,(E,I)=>[(13+I)*De(E),(13+I)*ie(E)*De(M),(13+I)*ie(E)*ie(M)],.097,64)}m(r,u,12,0),y(r,c,15,0),S=(A,M,E,I,H)=>{v(A,0,17+2*ie(I),0,1+.28*H),A.rotation.y=I,v(M,0,17,0),M.rotation.set(.3,E*wi,I*.27)};break}T(n);let b=T(s),w=T(r);return{root:e,tick:(A,M,E)=>S(b,w,A,M,E)}}var{sin:Zi,cos:Sr,PI:Wl,hypot:nc,atan2:tu}=Math,l8=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],f8=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],h8=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),v2=i=>{let t=i.sites.find(e=>e.kind==="town");return{id:i.id,x:i.x+t.x,z:i.y+t.z}},y2=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function b2(i,t,e,n){let s=l8.map(([S,b,w,A,M,E],I)=>{let H=n[S],_=n[h8.get(S)];return{...v2(H),name:b,role:w,coat:"#"+A,hair:"#"+M,kind:E,style:I,line:f8[I],trip:_&&{away:v2(_),a:y2(H),b:y2(_)}}}),r=n[7],a={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(a);let o=new Map,f=[a];for(let S of s)S.boat||(o.set(S.id,S),S.trip&&(o.set(S.trip.away.id,S),f.push(S)));function c(S,b){if(S.boat){let D=b*.084;return{x:S.x+66*Sr(D),z:S.z+36*Zi(D),yaw:tu(-66*Zi(D),36*Sr(D)),sailing:!0,to:7}}let w=S,A=(b+S.style*37)%360;if(S.trip){let{away:D,a:z,b:V}=S.trip;if(A>=90&&A<180||A>=270){let N=A<180,k=A%90/90,R=N?k:1-k;return{x:z.x+(V.x-z.x)*R,z:z.z+(V.z-z.z)*R,yaw:tu(V.x-z.x,V.z-z.z)+(N?0:Wl),sailing:!0,to:N?D.id:S.id}}A>=180&&(w=D)}let M=34+S.style%7*4,E=(b+S.style*7)%M,I=E<5,H=Math.max(0,E-5)/(M-5)*Wl*2+S.style,_=1.1+S.style%4*.4,P=16+S.style%6*2;return{x:w.x+_*Sr(H),z:w.z+P*Zi(H),yaw:tu(-_*Zi(H),P*Sr(H)),id:w.id,rest:I}}function h(S,b){let w=c(S,y(S,b));return(w.sailing?S.boat?"Off ":"Sailing to ":"")+n[w.to??w.id].name}let u,l,d,p,g,x,m;function y(S,b){if(S!==g||b<x||b>=x+21)return b;let w=b-x;if(w<7)return x;let A=(w-7)/14;return b-7*(1-A)*(1-A)*(1+2*A)}function T(S,b,w=!1){let A=c(S,b),{x:M,z:E,yaw:I,sailing:H}=A,_=H?56:S.kind==="giant"?18:10;return w&&(g=S,x=b),{x:M+(H?33:0),y:E+(H?_:Math.sign(Sr(I)||1)*_),yaw:H?-.53:Sr(I)>=0?0:Wl,pitch:H?.29:S.kind==="dwarf"?.59:S.kind==="giant"?.2:.47}}function v(S,b,w,A,M){u&&(u.visible=!1);let E,I;if(b){if(E=o.get(b.id),!E||typeof Play<"u"&&Play.on&&Play.hides(E.name)||(I=c(E,y(E,S)),I.id!==b.id||nc(w-I.x,A-I.z)>173))return""}else{let _=520;for(let P of f){let D=c(P,y(P,S));if(!D.sailing)continue;let z=nc(w-D.x,A-D.z);z<_&&(_=z,I=D,E=P)}if(!E)return""}let H=!!I.sailing;if((l!==E||H!==d||m!==M)&&(u&&(i.remove(u),u.traverse(_=>{_.isMesh&&_.geometry.dispose()}),p&&p.children[0].material.dispose()),p=E.boat?null:ca(t,12+E.style,n[E.id],E.kind,E,null,M),u=H?u8(t,E.coat):p,H&&p&&(p.position.set(0,4.1,7),u.add(p)),i.add(u),l=E,d=H,m=M),u.visible=!0,u.rotation.y=I.yaw,H?(u.position.set(I.x,.35*Zi(1.55*S),I.z),u.rotation.z=.045*Zi(S*1.2)):u.position.set(I.x,e(b,I.x-b.x,I.z-b.y)+.12,I.z),p){let _=E===g&&S>=x&&S<x+7;p.userData.gesture.value=_?1.6+.46*Zi(S*6):I.rest?.47+.27*Zi(S*3+E.style):0,p.userData.stride.value=H||I.rest||_?0:.36*Zi(4.4*S)*nc(.14*Zi(I.yaw),Sr(I.yaw)),p.userData.blink.value=Math.max(0,1-Math.abs((S+E.style)%4.4-1.21)*13),p.userData.move?.(S,4.4*S,H||I.rest||_?0:.36*nc(.14*Zi(I.yaw),Sr(I.yaw)))}return nc(w-I.x,A-I.z)<(H?115:32)?E.name+" \xB7 "+E.role:""}return{list:s,update:v,meet:T,route:c,where:h,get current(){return l}}}function u8(i,t="#eb5943"){let e=new qt,n=new i,s="#ffc64c",r="#182843";for(let a of[-1,1]){n.part("round",r,a*4,1,0,2.2,3,15),n.part("round",s,a*4,2.5,0,2.35,1.4,15.4),n.bar(s,[a*4,3,10],[a*3,7,16],.47);for(let o=0;o<5;o++)n.part("ball","#66ddea",a*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let f=(l,d)=>[a*(.32+d*(10-7*l)),6+18*l,3-7*l+4*Zi(l*Wl)*d],c=o/8,h=c+.125,u=o===0||o===7?s:o===4?r:t;n.tri(f(c,0),f(c,1),f(h,1),u),n.tri(f(h,1),f(h,0),f(c,0),u)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),e.add(n.finish()),e}function _2(){let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=rand(52433);t.fillStyle="#fff",t.fillRect(0,1008,16,16);let n=(a,o=0)=>"rgb("+a+","+(a-o)+","+(a-o*.75)+")";function s(a,o,f,c,h,u,l=!1){t.save(),t.translate(a,o),t.rotate(f);let d=(e()-.5)*h*.47;t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-h*.73,-c*.36,-h*(l?.68:.36),-c*.86,d,-c),t.bezierCurveTo(h*.57,-c*.83,h*.62,-c*.36,0,0),t.fillStyle=n(u-27),t.fill(),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(d*.32,-c*.51,d,-c),t.bezierCurveTo(h*.57,-c*.83,h*.62,-c*.36,0,0),t.fillStyle=n(u+22,l?5:0),t.fill(),t.restore()}function r(a,o,f,c,h){t.strokeStyle=n(78,14),t.lineWidth=h,t.beginPath(),t.moveTo(a,o),t.lineTo(f,c),t.stroke()}for(let a=0;a<4;a++){if(t.save(),t.translate(a%2*512,Math.floor(a/2)*512),t.beginPath(),t.rect(7,7,498,498),t.clip(),a===3){r(256,512,256,10,7);for(let h of[-1,1])for(let u=0;u<38;u++){let l=(u+e()*.48)/39,d=256,p=494-l*455,g=(46+166*Math.sin(l*3.14)**.7)*(1-.19*e()),x=(1.05-l)*-43-50*l-e()*39,m=d+g*h;t.beginPath(),t.moveTo(d,p+7),t.quadraticCurveTo(d+g*.57*h,p+x*.43,m,p+x),t.quadraticCurveTo(d+g*.56*h,p+x*.45-16,d,p-8),t.fillStyle=n(132+e()*121),t.fill()}t.restore();continue}let o=[],f=a===2,c=a===1;if(f){let h=256,u=510;for(let l=0;l<12;l++){let d=l/12,p=258+13*Math.sin(d*5),g=466-36*l;r(h,u,p,g,10-7*d),h=p,u=g;for(let x of[-1,1]){let m=194*(.7+.29*e())*(1-d**2.3),y=62*(.62+.58*e()),T=p,v=g;for(let S=1;S<=6;S++){let b=S/6,w=p+x*m*b,A=g-y*(b*.63+b*b*.37)+9*Math.sin(b*3+l);r(T,v,w,A,5-b*3);let M=Math.atan2(w-T,v-A);for(let E=0;E<12;E++){let I=e();o.push([T+(w-T)*I,v+(A-v)*I,M+(E%2?1:-1)*(.24+e()*.94),22+36*e(),5+8*e()])}T=w,v=A}}}}else{let h=[[256,511],[242,408],[267,317],[244,235],[260,149],[233,60]];for(let u=1;u<h.length;u++)r(...h[u-1],...h[u],7-u);for(let u=0;u<10;u++){let[l,d]=h[1+Math.floor(u/2)],p=(u%2?1:-1)*(1.34-.085*u+.27*(e()-.5)),g=(125+e()*91)*(u>=8?.32:1);u>7&&(d+=60);for(let x=0;x<4;x++){let m=l+Math.sin(p+x*.12)*g/4,y=d-Math.cos(p+x*.12)*g/4;r(l,d,m,y,4-x*.8);let T=p+(x%2?1:-1)*(.35+.73*e()),v=27+53*e(),S=m+Math.sin(T)*v,b=y-Math.cos(T)*v;r(m,y,S,b,2.3);for(let w=0;w<5;w++){let A=.15+w*.21;o.push([m+(S-m)*A,y+(b-y)*A,T+(w%2?1:-1)*(w===4?.07:.53+e()*.88),31+25*e(),21+15*e()])}l=m,d=y}}}o.sort((h,u)=>u[1]-h[1]);for(let[h,u,l,d,p]of o){let g=139+82*e()+26*(1-u/512);if(c&&e()<.59){let x=13+12*e();for(let m=0;m<5;m++)s(h,u,l+m*1.257,x,x*.91,g+14,!0);t.fillStyle="#ffc585",t.beginPath(),t.arc(h,u,3,0,6.29),t.fill()}else s(h,u,l,d,p,c?g-41:g)}t.restore()}return i}function fa(i,t,e,n,s,r=[0,0,0],a=1,o=0,f=null,c=!1){let{sin:h,cos:u,PI:l}=Math,d=rand(5384+n*751+o*173),p=e==="sakura"||e==="candy",g=e==="pine"||e==="snow",x=e==="cypress",m=e==="marsh",y=e==="savanna",T=e==="forest"||e==="cloudwood",v=e==="palm"||e==="canal"||e==="desert",S=e==="thorn",b=t(p?"#542c38":v?"#996344":S?"#402f4d":"#593b34"),A=(f||(v?["#134139","#25743e","#7bbf35","#d3e44d"]:p?["#9f3f62","#eb789c","#ffc8d3","#fff4de"]:e==="snow"?["#20435a","#528396","#d3edf4","#fffaff"]:g||x?["#103941","#175c50","#3c9167","#94c968"]:y?["#6d4725","#9c7d22","#deac39","#ffde76"]:e==="sky"||e==="gem"?["#243558","#267794","#46c9bf","#b6ffda"]:e==="bamboo"?["#154637","#488340","#8fbd3c","#d6ec71"]:[["#113a42","#226944","#70af38","#c8df62"],["#123d48","#257755","#52b864","#b7e36e"],["#712f29","#c25922","#ff9c28","#ffdf67"],["#123b44","#357048","#71a83b","#c7dd66"],["#193e53","#116655","#54af79","#bcdf86"]][n%5])).map(t),M=C=>(C=Math.min(2.999,Math.max(0,C)),A[C|0].clone().lerp(A[(C|0)+1],C%1)),E=(C,O,X,Q)=>[C[0]+u(O)*X,C[1]+Q,C[2]+h(O)*X],I=(C,O,X)=>C.map((Q,Z)=>Q+(O[Z]-Q)*X);function H(C,O){i.push(r[0]+a*C[0],r[1]+a*C[1],r[2]+a*C[2],O)}function _(C,O,X=5){let Q=$=>{let j=Math.hypot(...$)||1;return $.map(q=>q/j)},Z=([$,j,q],[W,ot,ft])=>[j*ft-q*ot,q*W-$*ft,$*ot-j*W];if(s&&X>=5&&C.length>=5){let $=[],j=[];for(let q=1;q<C.length;q++){let W=C[q-1],ot=C[q],ft=C[Math.max(0,q-2)],nt=C[Math.min(C.length-1,q+1)];$.push(W,W.map((et,rt)=>(9*(et+ot[rt])-ft[rt]-nt[rt])/16)),j.push(O[q-1],.47*O[q-1]+.53*O[q])}C=$.concat([C.at(-1)]),O=j.concat(O.at(-1))}let J,F=[0,0,1];for(let $=0;$<C.length;$++){let j=C[$],q=C[Math.max(0,$-1)],W=C[Math.min($+1,C.length-1)],ot=Q(W.map((et,rt)=>et-q[rt]));Math.abs(ot[2])>.94&&!$&&(F=[1,0,0]);let ft=Q(Z(ot,F));F=Q(Z(ft,ot));let nt=[];for(let et=0;et<X;et++){let rt=et*2*l/X+.039*$,K=O[$]*(1+.103*h(et*13.1+$*.31)),Y=j.map((it,ut)=>it+K*(ft[ut]*u(rt)+F[ut]*h(rt))),G=b.clone().multiplyScalar(.95+.37*u(rt+.5)+.32*h(15*et)+.18*$/C.length);nt.push([Y,G])}if(J)for(let et=0;et<X;et++){let rt=(et+1)%X;for(let K of[J[et],nt[et],nt[rt],J[et],nt[rt],J[rt]])H(...K)}J=nt}}function P(C,O,X,Q,Z,J,F,$,j=0,q=s?2:1){let W=j%2*.5,ot=j>1?0:.5,ft;for(let nt=0;nt<=q;nt++){let et=nt/q,rt=Q*et+F*4*et*(1-et),K=E(C,O,X*et,rt),Y=[-1,1].map(G=>{let it=J+(et-.4)*.83*h(O*7),ut=Z*(j<2?.68+.43*h(l*et):1);return[E(K,O+l/2,G*ut*.5*u(it),G*ut*.5*h(it)),M($+.96*et+.13*G+.18*h(et*l)),W+(G>0?.5:j===2?.019:0),ot+et*.5]});if(ft){let G=i.p.length/3,it=[];for(let[ut,ct,dt,St]of[ft[0],Y[0],ft[1],ft[1],Y[0],Y[1]])H(ut,ct),it.push(dt,St);(i.sprays??=[]).push([G,null,it])}ft=Y}}if(c){for(let C=0;C<9;C++){let O=o+C*2.4,X=7+2*h(C*13+o),Q=3+4*u(O*5),Z=E([0,0,0],O+.31,X*.52,Q*.42),J=E([0,0,0],O,X,Q);_([[0,0,0],Z,J],[.92,.51,.065],4);for(let F=0;F<7;F++)P(F%2?Z:J,O+2.4*F,5.7,2.2+3*h(F+C),6.6,.7*u(F+C),.88,.8+.59*h(O*6+F),p?1:0)}return}let D=[0,-2,0],z=[0,.25,0];function V(C){if(s)for(let O=0;O<5;O++){let X=O*2.4+n+.52*d(),Q=C*(1.48+d()*1.25);_([[0,C*(1.88+d()),0],E(z,X,C*.79,.45*C),E(z,X+.17,Q*.73,-.34*C),E(z,X+.29,Q,-1.3*C)],[C*.52,C*.59,C*.41,.19],5)}}if(v){let C=[2.8,15,.36];_([D,z,[-.61,3,0],[-.69,6,.32],[0,10,.68],[1.46,13,.56],C],[1.2,.97,.74,.58,.54,.45,.38],s?9:4);for(let O=0;O<15;O++){let X=O*2.4,Q=10.8-3.6*(O/15)**2+h(O)*1.3;P(C,X,Q,-6.4+O*.96,4.7+d(),h(O)*.42,3.1+d()*1.35,.58+O*.087,3,s?6:3)}for(let O=0;O<3;O++)i.part("ball","#986329",r[0]+(2.8+u(O*2)*.57)*a,r[1]+14.5*a,r[2]+(.36+h(O*2)*.57)*a,.54*a,.75*a,.54*a);return}if(e==="bamboo"){for(let C=0;C<5;C++){let O=C*2.4,X=E(D,O,2.1,0),Q=17+h(C*7)*5,Z=E(X,O,2,Q+2),J=[X,I(X,Z,.42),I(X,Z,.76),Z];if(s)for(let F=1;F<4;F++)i.bar("#609348",...J.slice(F-1,F+1),.26);else i.bar("#609348",X,Z,.26);for(let F=0;F<(s?10:4);F++)P(I(X,Z,.61+.37*F/(s?10:4)),O+F*2.4,4.3,1,2.7,h(F),.66,1.2,2)}return}if(g||x){let C=x?26:28;_([D,z,[.24,5,.1],[-.23,14,0],[.13,21,.2],[0,C,0]],[1.45,1.08,.86,.58,.31,.05],s?8:4),V(.93);let O=x?36:42;for(let X=0;X<O;X++){let Q=(X+.4*h(X*17))/O,Z=X*2.4+n+.38*h(X*15),J=[h(Q*5)*.15,(x?3.3:6.1)+Q*(C-(x?4.3:7.1)),.08],F=(x?2.85*(.8+.22*h(Q*4)):7.44)*(1-.88*Q**(x?4:1))*(.91+.13*h(X*17)),$=x?6.5*(1-Q**4):-.41*F+2.13+.66*h(X*9),j=(e==="snow"?1.12:.37)+.85*Q+.22*h(Z),q=x?.84:1;s&&X<33&&_([J,E(J,Z,F*.51,$*.52-.45),E(J,Z,F*.91,$*.88)],[.23*(1-Q),.13*(1-Q),.035],3);for(let W of[-1,1])P(J,Z+W*.19,F*1.19,$,F*(x?1.13:.77)+1,W*q*.59,-.38,j,2);if(s)for(let W of[-1,1])P(E(J,Z,F*.43,$*.42-.39),Z+W*.65,F*.57,1+$*.58,F*.46+.63,W*.41,.33,j+.42,2)}return}let N=T?24:m?13:y?15:p?13:16,k=y?1.32:m?.87:1,R=n*1.34+o*.816,B=T?1.78:1.23,U=[D,z,E(z,R,.57,N*.19),E(z,R+.26,1.32,N*.37),E(z,R+1.04,1.24,N*.51),E(z,R+2.06,1.64,N*.68),E(z,R+2.35,2.25,N*.86),E(z,R+2,2.8,N)];_(U,[1.53,1.28,.94,.76,.58,.43,.26,.05].map(C=>C*B),s?13:4),V(B);let L=9;for(let C=0;C<L;C++){let O=C*2.4+R+.44*h(C*81+o),X=C/L,Q=2.32+X*4.66,Z=I(U[Q|0],U[(Q|0)+1],Q%1),J=k*(7.8-4*X*X+2.53*h(C*3.7+R)),F=N*(y?.97:.67+.47*X)+1.29*h(C*5.4+R),$=E(Z,O-.36*u(C),J*.14,(F-Z[1])*.33),j=E(Z,O-.28*h(C*4+1),J*.39,(F-Z[1])*(.51+.11*h(C*4+1))),q=E(Z,O+.118*u(C*7),J*.71,(F-Z[1])*.78),W=E(Z,O,J,F-Z[1]),ot=B*(.47-.28*X);if(_(s?[Z,$,j,q,W]:[Z,q,W],s?[ot*1.07,ot*.78,ot*.51,ot*.31,.045]:[ot,ot*.5,.08],s?5:3),m&&C<4){let ft=I(U[2],U[3],.17+.21*C),nt=E(z,O+.35,3.4+.84*u(C*3),-1.45),et=E(ft,O-.21,2.9+.44*h(C*3),.26),rt=K=>I(I(ft,et,K),I(et,nt,K),K);_([ft,rt(.28),rt(.54),rt(.79),nt],[.64,.47,.35,.27,.15],s?5:3)}for(let ft=-1;ft<=1;ft++){if(S&&!s&&ft!==0)continue;let nt=ft===0?W:ft<0?j:q,et=O+ft*(.84+.37*h(C*4.1))+.18*h(C),rt=(ft===0?1.57:3.31)+.69*u(10*C+ft),K=E(nt,et,rt,(ft===0?1.22:F-nt[1])+.75*h(O+ft)),Y=E(I(nt,K,.52),et+1.57,.26,.22);if((s||S)&&_([nt,Y,K],[ot*.33,ot*.16,.012],3),S){for(let ct of[-1,1])_([Y,E(K,et+ct,1.45,2.25)],[.14,.02],3);s&&C%2===0&&i.part("ball","#ff994f",...K,.36,.75,.36);continue}let G=.46+.81*X+.26*u(et)+.13*h(C*5)+ +p*.23,it=(y?1.23:T?1.19:1)*(.95+.16*h(C*9+ft)),ut=s?6:2;for(let ct=0;ct<ut;ct++){let dt=et+ct*2.4,St=h(C*1.72+ft*2.36+ct*6.91),bt=ct%3===1,Rt=it*(bt?2.67:3.65)*(s?1:1.38),gt=(bt?2.78:.98)+St*1.39;P(s?ct%2?K:Y:I(nt,K,.44),dt,Rt,gt*(y?.48:1),it*(s?4.35:7.2),.78*u(dt*3+C),.76+.26*St,G+(bt?.34:0),p?1:0)}if(s&&!y){let ct=E(K,et+.87,1.82,1.83+h(O));_([Y,ct],[.118,.012],3),P(ct,et+.93,2.56,.37+h(C),3.02,.81,.31,G+.5,p?1:0)}if(s&&(m||p||e==="cloudwood")&&ft!==0){let ct=m?3.3:2.2,dt=E(K,et,1.44,-.34),St=E(dt,et+.26,.75,-ct*.63);_([K,dt,St],[.067,.036,.01],3);for(let bt=0;bt<2;bt++){let Rt=I(dt,St,bt*.88),gt=et+(bt-.5)*1.6;P(Rt,gt,1.36,-ct*(.53+.29*u(C+bt)),1.84,.5*h(bt),.19,G-.07,p?1:0)}}}}}var eu=new WeakMap,d8;function p8(){if(!ae)return new Li(_2());let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=rand(6451);t.fillStyle="white",t.fillRect(0,448,64,64);function n(r,a,o,f,c,h){t.save(),t.translate(r,a),t.rotate(o),t.fillStyle="rgb("+h+","+h+","+h+")",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(c,-f*.32,1,-f),t.quadraticCurveTo(-c*.82,-f*.64,0,0),t.fill(),t.fillStyle="rgba(255,255,246,.45)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(c,-f*.32,1,-f),t.fill(),t.restore()}function s(){for(let r=0;r<2;r++){t.save(),t.translate(r===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip(),t.strokeStyle="rgb(70,60,52)";let a=[];for(let o=0;o<13;o++){let f=(e()-.5)*2.9,c=52+e()*52,h=128+Math.sin(f)*c,u=160-Math.cos(f)*c;t.lineWidth=2,t.beginPath(),t.moveTo(128,170),t.quadraticCurveTo(128+Math.sin(f)*c*.3,160-c*.6,h,u),t.stroke();for(let l=0;l<44;l++){let d=.25+e()*.85,p=(e()-.5)*34;a.push([128+Math.sin(f)*c*d+p*Math.cos(f),165-Math.cos(f)*c*d+p*Math.sin(f)+(e()-.5)*16,f])}}a.forEach(([o,f,c],h)=>{let u=95+Math.floor(150*h/a.length*(.55+.45*e()));if(r===1){for(let l=0;l<5;l++)n(o,f,h+l*1.257,7+e()*2,6,u+20);t.fillStyle="rgb("+u+","+(u-40)+","+(u-40)+")",t.beginPath(),t.arc(o,f,1.4,0,6.29),t.fill()}else n(o,f,c+(e()-.5)*2.6,10+e()*8,5+e()*3,u)}),t.restore()}}return s(),new Li(i)}function nu(i){if(!eu.has(i)){let t=i.clone();t.onBeforeCompile=e=>{i.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.x+vMapUv.y>.001)totalEmissiveRadiance+=diffuseColor.rgb*`+(ae?".05":".31")+";")},t.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",t.map=d8??=p8(),t.alphaTest=.39,eu.set(i,t)}return eu.get(i)}function M2(i){let t=new Float32Array(2*i.p.length/3);for(let[e,n,s]of i.sprays)t.set(s||[n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*e);return t}function m8(){let i=mi.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=oe.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var g8=`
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
}`;function w2(i,t,e,n,s,r){m8(),i.info.autoReset=!1;let a=new dr(1,1,ns),o=new Ii(1,1,{depthTexture:a}),f=new ys,c=new ur,h=new ne,u=new Ln({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:h},dusk:n,night:s,other:r},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:g8,depthWrite:!1,depthTest:!1}),l=new ce(new vs(2,2),u);return l.frustumCulled=!1,f.add(l),()=>{let{width:d,height:p}=i.domElement;!d||!p||((o.width!==d||o.height!==p)&&(o.setSize(d,p),h.set(1/d,1/p)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(f,c))}}function S2(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let f=0;f<12;f++){let c=(f+.36*i())*e/12,h=f%3===0?72+i()*54:19+i()*27,u=68+i()*98;for(let l=0;l<18;l++){let d=i()*2-1,p=(1-d*d)*h*(.5+.54*i()),g=14+i()*25+h*.12;r.push([c+u*d,213-p,g*1.21,g]);for(let x=0;x<3;x++)r.push([c+u*d+i()*g*1.6-g*.8,213-p-g*.74,g*.51,g*(.22+i()*.3)])}}function a(f,c,h,u,l){s.fillStyle=l;for(let d of[0,-e,e])f+d+h<0||f+d-h>e||(s.beginPath(),s.ellipse(f+d,c,h,u,-.1,0,Math.PI*2),s.fill())}for(let[f,c,h,u]of r)a(f+1,c-2,h+1,u+1,"#ffff00");for(let[f,c,h,u]of r)a(f,c,h,u,"#ff0000");for(let[f,c,h,u]of r)a(f-4,c+6,h*.96,u*.91,"#db0000");for(let[f,c,h,u]of r)a(f-8,c+15,h*.94,u*.86,"#9b0000");for(let[f,c,h,u]of r)a(f-9,c+21,h*.88,u*.83,"#400000");for(let f=0;f<170;f++)a(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new Li(t);return o.wrapS=Oi,{value:o}}function T2({watch:i,focus:t,wind:e,grain:n,blankRoad:s}){return{built:(c=!1)=>h=>{h.uniforms.guard=i,h.uniforms.focus=t,h.uniforms.brushMap=n,h.uniforms.clock=e,tc(h),h.vertexShader=`attribute float mat; varying float stuff; varying vec3 surface,own;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;own=position;stuff=mat;`),h.fragmentShader="const bool SOLID="+c+`;
`+aa+`uniform sampler2D brushMap; uniform float clock; uniform vec3 guard,focus; varying float stuff; varying vec3 surface,own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},cliffs:c=>{tc(c),c.uniforms.grain=n,c.vertexShader=`varying vec3 own;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 own=position;`),c.fragmentShader=aa+`uniform sampler2D grain; varying vec3 own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump*1.2);")},land:function(c){tc(c),c.uniforms.grain=n,c.uniforms.routes={value:this.userData.routes||s},c.uniforms.cell={value:this.userData.cell||new ne},c.uniforms.clock=e,c.vertexShader=`varying vec3 localPos,lie; varying vec2 shore;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localPos=position; lie=normal; shore=uv;`),c.fragmentShader=aa+`uniform sampler2D grain,routes; uniform vec2 cell; uniform float clock; varying vec3 localPos,lie; varying vec2 shore;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},greens:(c=!1)=>h=>{tc(h),h.uniforms.breeze=e,h.uniforms.washMap=n,h.uniforms.guard=i,h.uniforms.focus=t,h.vertexShader=`attribute float mat; varying float stuff; varying vec3 foliage,own,heart,lay,trunk; varying vec3 bend; uniform float breeze;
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
 `),c&&(h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>","if(stuff>9.5&&stuff<12.5){vec4 shotTexel=texture2D(map,vMapUv);diffuseColor*=shotTexel;}")),h.fragmentShader=aa+`uniform sampler2D washMap; varying float stuff; varying vec3 foliage,own,heart,bend,lay,trunk; uniform vec3 guard,focus;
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
  #include <opaque_fragment>`)}}}var E2=i=>i+`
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
}`,A2=i=>i+aa+`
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
}`;var{sin:xn,cos:C2,PI:Js}=Math,Ie=(i,t,e,n=0)=>[i[0]+e*C2(t),i[1]+n,i[2]+e*xn(t)],R2=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),ha=(i,t=1)=>new Et(i).multiplyScalar(t);function Xl(i,t,e,n,s){function r(c,h,u,l,d=13,p=null){let g=new at().subVectors(new at(...h),new at(...c)).cross(new at(...u).sub(new at(...c))).normalize(),x=0;for(let m of[c,h,u])i.push(...m),t.push(g.x,g.y,g.z),p?n.push(...p[x++]):n.push(0,0),e.push(l.r,l.g,l.b),s.push(d)}function a(c,h,u,l=9,d=0){let p;c.forEach(([g,x,m,y,T=1],v)=>{let S=Array.from({length:h},(b,w)=>Ie([g,x,m],w*2*Js/h,y*(1+(w%2?d:0))));if(v)for(let b=0;b<h;b++){let w=(b+1)%h,A=ha(u,T*(.91+.09*C2(b*2.4)));r(p[b],S[b],p[w],A,l),r(p[w],S[b],S[w],A,l)}p=S})}function o(c,h,u,l,d,p){let g=R2(c,h,.44);g[1]+=d;let x=Ie(g,u,l),m=Ie(g,u,-l),y=c[1]>4?13.1:13;r(c,x,h,p,y,[[0,0],[-1,.44],[0,1]]),r(c,h,m,p.clone().multiplyScalar(.78),y,[[0,0],[0,1],[1,.44]])}function f(c,h,u,l,d,p){let g=(x,m)=>Ie(Ie(c,h,x*u,l*x+.54*xn(Js*x)),h+Js/2,d*m*xn(Js*x),-.14*Math.abs(m)*xn(Js*x));for(let x of[-1,1]){let m=g(.38,x),y=g(.76,x),T=g(.62,0),v=g(1,0),S=[x,.38],b=[x,.76],w=[0,.62];r(c,m,T,p,13.25,[[0,0],S,w]),r(T,m,y,p,13.25,[w,S,b]),r(T,y,v,p,13.25,[w,b,[0,1]])}}return{tri:r,stem:a,blade:o,rosette:f}}function ql(i,t,e,n){let s=[],r=[],a=[],o=[],f=[],{tri:c,stem:h,blade:u}=Xl(s,r,a,o,f),l=t*.37;if(i==="palm"){let p=2.8+1.6*xn(l),g=[0,-2,0],x=[p,19,1],m=v=>[p*v*v-.72*xn(Js*v),19*v,v],y=[[...g,1.68]],T=e?16:4;for(let v=0;v<=T;v++){let S=v/T,b=.99-.45*S+.66*Math.exp(-14*S);e&&v&&y.push([...m(S-.012),b*1.13,.76]),y.push([...m(S),b,1+.16*xn(23*S)])}h(y,e?8:5,"#937252");for(let v=0;v<14;v++){let S=l+v*2.4,b=13.7-v*.52+xn(v*19),w=3+v*.65,A=ha(v<3?"#887338":v<9?"#517732":"#89ab42",.85+.15*xn(v)),M=I=>Ie(x,S+I*.14,b*I,w*I+14*I*(1-I)-9*I*I),E=e?10:4;for(let I=0;I<E;I++){let H=I/E,_=M(H),P=M((I+1)/E);for(let D of[-1,1]){let z=D*(.35+1.7*xn((H+.07)*Js))*(1-.25*H),V=(R,B)=>Ie(M(R),S+Js/2,B,-Math.abs(B)*.29),N=V(H,z*.64),k=V((I+1)/E,I===E-1?0:z*.64);if(c(_,N,P,A),c(N,k,P,A),e){let R=V(Math.min(1,H+.16),z*1.38);R[1]-=.6+.42*xn(v*7+I),c(_,P,R,A.clone().multiplyScalar(.83+.22*xn(I*17+v)))}}}}if(e)for(let v=0;v<6;v++){let[S,b,w]=Ie(x,v*2.4,.84,-1.5+.39*xn(v));h([[S,b-.72,w,.12],[S,b,w,.61],[S,b+.82,w,.23]],6,"#8a7034",13)}}else if(i==="bamboo")for(let p=0;p<(e?6:4);p++){let g=l+p*2.4,x=19+5*xn(p*7+l),m=T=>Ie([0,T*x,0],g,2.2+T*T*(1.6+xn(p))),y=[[...m(-.1),.38]];for(let T=1;T<=10;T++){let v=T*.1,S=.36-.2*v;e&&y.push([...m(v-.009),S*1.28,1.58]),(e||T===5||T===10)&&y.push([...m(v),S,.82])}h(y,e?6:4,p%2?"#83924a":"#566e34",13);for(let T=0;T<(e?9:6);T++){let v=1-T*.067,S=g+2.4*T,b=m(v),w=Ie(b,S,3.7+xn(T),1.72);c(Ie(b,S+1.57,.14),b,w,ha("#606b30"));for(let A=0;A<(e?10:4);A++){let M=S+(A%2?1:-1)*(.53+xn(A)*.33),E=R2(b,w,.21+.077*A);u(E,Ie(E,M,2.4+xn(A+T),.35+xn(A*5)),M+1.57,e?.22:.41,.53,ha(A%3?"#678935":"#95ad4b"))}}}else if(i==="cactus"){let p="#487953";for(let g=0;g<4;g++){let x=l+g*2.4,m=g?7+g*1.9:16,y=g?.83:1.38,[T,,v]=Ie([0,0,0],x,g?3.8:0),S=g?[[0,m-6,0,.48],[T*.85,m-5,v*.85,y]]:[[0,-2,0,y]];if(S.push([T,m-3.6,v,y],[T,m,v,y*.91],[T,m+.74*y,v,.56*y],[T,m+y,v,.01]),h(S,e?20:8,p,13,.18),e)for(let b=0;b<6;b++)u([T,m+y,v],Ie([T,m+y,v],b,.55,.4),b+1.57,.23,.12,ha("#ee8667"))}}else if(i==="spore"){let p=["#ad4536","#754579","#d68841","#b64d65","#557193"][n];for(let g=0;g<(e?4:1);g++){let x=g?.19+.08*xn(g):1,[m,,y]=Ie([0,0,0],l+g*2.4,g?5:0),T=([v,S,b])=>[m+x*.92*xn(v*.16),x*v,y,x*S,b];if(h([[-3,2.6],[1,2.1],[7,1.24],[11,2.22],[13,1.63]].map(T),e?10:6,"#dbc49c",13),h([[11.4,1.4,.6],[12,6.4],[12.8,8.1]].map(T),e?20:9,"#e5c79e",13),h([[12.8,8.1,.63],[14,7.8],[16.3,6.3],[17.8,3.3],[18.1,.01]].map(T),e?20:9,p,13),e)for(let v=0;v<36;v++){let S=v*Js/18;c(Ie(T([12.77]),S,8*x),Ie(T([11.4]),S,1.6*x),Ie(T([12.77]),S+.06,8*x),ha("#936043"))}}}else return null;for(let p=0;p<f.length;p++)f[p]===13&&(f[p]=12.75);let d=new Ce;for(let[p,g,x]of[["position",s,3],["normal",r,3],["color",a,3],["uv",o,2],["mat",f,1]])d.setAttribute(p,new $t(g,x));return d.userData.solidPlant=!0,d}var ic=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(t){this.m_w=123456789+t&this.mask,this.m_z=987654321-t&this.mask}random(t=1,e=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(t-e)*n+e}};var ua=class{constructor(t=new at,e=new ln,n=0,s=0,r=0,a=0,o=0){this.origin=t.clone(),this.orientation=e.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=a,this.segmentCount=o}};var sc={Single:"single",Double:"double"},da={Deciduous:"deciduous",Evergreen:"evergreen"};var rc=class{constructor(){this.seed=0,this.type=da.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:sc.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(t,e=this){for(let n in t)if(t.hasOwnProperty(n)&&e.hasOwnProperty(n)){let s=t[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,e[n]):e[n]=s}}};var jl=class extends qt{constructor(t){super(),this.name="Trellis",this.options=t,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let t=this.options;this.dispose(),this.material=new Yr({color:t.color,roughness:.8}),this.hCylinderGeo=new Vi(t.cylinderRadius,t.cylinderRadius,t.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new Vi(t.cylinderRadius,t.cylinderRadius,t.height,8);let e=Math.floor(t.height/t.spacing)+1;for(let s=0;s<e;s++){let r=s*t.spacing,a=new ce(this.hCylinderGeo,this.material);a.position.set(t.position.x,t.position.y+r,t.position.z),this.add(a)}let n=Math.floor(t.width/t.spacing)+1;for(let s=0;s<n;s++){let r=-t.width/2+s*t.spacing,a=new ce(this.vCylinderGeo,this.material);a.position.set(t.position.x+r,t.position.y+t.height/2,t.position.z),this.add(a)}}getNearestPoint(t){let e=this.options,n=e.position.x,s=e.position.y,r=e.position.z,a=n-e.width/2,o=n+e.width/2,f=s,c=s+e.height,h=Math.max(a,Math.min(o,t.x)),u=Math.max(f,Math.min(c,t.y)),l=Math.round((u-f)/e.spacing)*e.spacing+f,d=Math.max(f,Math.min(c,l)),p=Math.round((h-a)/e.spacing)*e.spacing+a,g=Math.max(a,Math.min(o,p)),x=new at(h,d,r),m=new at(g,u,r),y=t.distanceTo(x),T=t.distanceTo(m);return y<T?x:m}dispose(){this.children.forEach(t=>{t.geometry&&(t.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var Yl=class i extends qt{rng;options;branchQueue=[];constructor(t=new rc){super(),this.name="Tree",this.branchesMesh=new ce,this.leavesMesh=new ce,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=t}update(t){let e=this.leavesMesh.material.userData.shader;e&&(e.uniforms.uTime.value=t)}loadPreset(t){throw Error("Presets are not bundled")}loadFromJson(t){this.options.copy(t),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:sc.Single}}];generate(){this.#i(),this.#e();let t=this.#n();this.branches=t.branches,this.leaves=t.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(t=i.defaultLODLevels){this.#i(),this.#e();let e=this.#r(),n=this.#o();this.lod=new el,this.lod.name="TreeLOD",[...t].sort((r,a)=>(r.distance??0)-(a.distance??0)).forEach((r,a)=>{let o=this.#n(r.detail??{}),f,c;a===0?(this.branches=o.branches,this.leaves=o.leaves,f=this.branchesMesh,c=this.leavesMesh,f.geometry.dispose(),f.material.dispose(),c.geometry.dispose(),c.material.dispose()):(f=new ce,c=new ce),f.geometry=this.#t(o.branches),f.material=e,c.geometry=this.#t(o.leaves),c.material=n;for(let u of[f,c])u.castShadow=!0,u.receiveShadow=!0;let h=new qt;h.add(f,c),this.lod.addLevel(h,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(t={}){this.skeleton||this.#e();let e=this.#n(t);return{branches:this.#t(e.branches),leaves:this.#t(e.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(t=>{for(let e of t.object.children)e===this.branchesMesh||e===this.leavesMesh||e.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#e(){for(this.skeleton={branches:[],leaves:[]},this.rng=new ic(this.options.seed),this.branchQueue.push(new ua(new at,new ln,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let t=this.branchQueue.shift();this.#a(t)}}#n(t={}){let e=Math.max(1,Math.floor(t.sectionStride??1)),n=t.segmentFactor??1,s=Math.max(1,Math.floor(t.leafStride??1)),r=t.leafScale??1,a=t.billboard??this.options.leaves.billboard,o={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},f={verts:[],normals:[],indices:[],uvs:[]};for(let c of this.skeleton.branches)this.#l(o,c,e,n);for(let c=0;c<this.skeleton.leaves.length;c+=s)this.#c(f,this.skeleton.leaves[c],r,a);return{branches:o,leaves:f}}#a(t){let e=t.orientation.clone(),n=t.origin.clone(),s=t.length/t.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let a=0;a<=t.sectionCount;a++){let o=t.radius;a===t.sectionCount&&t.level===this.options.branch.levels?o=.001:this.options.type===da.Deciduous?o*=1-this.options.branch.taper[t.level]*(a/t.sectionCount):this.options.type===da.Evergreen&&(o*=1-a/t.sectionCount),r.push({origin:n.clone(),orientation:e.clone(),radius:o}),n.add(new at(0,s,0).applyEuler(e));let f=Math.max(1,1/Math.sqrt(o))*this.options.branch.gnarliness[t.level];e.x+=this.rng.random(f,-f),e.z+=this.rng.random(f,-f);let c=new ye().setFromEuler(e),h=new ye().setFromAxisAngle(new at(0,1,0),this.options.branch.twist[t.level]);c.multiply(h);let u=new at(0,1,0).applyQuaternion(c),l=new at().copy(this.options.branch.force.direction).normalize(),d=new at().crossVectors(u,l),p=d.length();if(p>1e-6){d.divideScalar(p);let g=Math.atan2(p,u.dot(l)),x=this.options.branch.force.strength/o,m=Math.max(-g,Math.min(g,x));c.premultiply(new ye().setFromAxisAngle(d,m))}if(this.options.trellis.enabled){let g=this.calculateTrellisForce(n,o);if(g){let x=new ye().setFromUnitVectors(new at(0,1,0),g.direction);c.rotateTowards(x,g.strength)}}e.setFromQuaternion(c)}if(this.skeleton.branches.push({sections:r,segmentCount:t.segmentCount,baseRadius:t.radius}),this.options.type==="deciduous"){let a=r[r.length-1];t.level<this.options.branch.levels?this.branchQueue.push(new ua(a.origin,a.orientation,this.options.branch.length[t.level+1],a.radius,t.level+1,t.sectionCount,t.segmentCount)):this.#s(a.origin,a.orientation)}t.level===this.options.branch.levels?this.generateLeaves(r):t.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[t.level],t.level+1,r)}generateChildBranches(t,e,n){let s=this.rng.random(),r=this.options.branch.start[e],a=(1-r)/t,o=this.shuffledIndices(t);for(let f=0;f<t;f++){let c=r+(f+this.rng.random())*a,h=Math.floor(c*(n.length-1)),u,l;u=n[h],h===n.length-1?l=u:l=n[h+1];let d=(c-h/(n.length-1))/(1/(n.length-1)),p=new at().lerpVectors(u.origin,l.origin,d),g=this.options.branch.radius[e]*((1-d)*u.radius+d*l.radius),x=new ye().setFromEuler(u.orientation),m=new ye().setFromEuler(l.orientation),y=new ln().setFromQuaternion(m.slerp(x,d)),T=this.rng.random(.5,-.5),v=2*Math.PI*(s+(o[f]+T)/t),S=new ye().setFromAxisAngle(new at(1,0,0),this.options.branch.angle[e]/(180/Math.PI)),b=new ye().setFromAxisAngle(new at(0,1,0),v),w=new ye().setFromEuler(y),A=new ln().setFromQuaternion(w.multiply(b.multiply(S))),M=this.options.branch.length[e]*(this.options.type===da.Evergreen?1-c:1);this.branchQueue.push(new ua(p,A,M,g,e,this.options.branch.sections[e],this.options.branch.segments[e]))}}generateLeaves(t){let e=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,a=this.shuffledIndices(n);for(let o=0;o<n;o++){let f=s+(o+this.rng.random())*r,c=Math.floor(f*(t.length-1)),h,u;h=t[c],c===t.length-1?u=h:u=t[c+1];let l=(f-c/(t.length-1))/(1/(t.length-1)),d=new at().lerpVectors(h.origin,u.origin,l),p=new ye().setFromEuler(h.orientation),g=new ye().setFromEuler(u.orientation),x=new ln().setFromQuaternion(g.slerp(p,l)),m=this.rng.random(.5,-.5),y=2*Math.PI*(e+(a[o]+m)/n),T=new ye().setFromAxisAngle(new at(1,0,0),this.options.leaves.angle/(180/Math.PI)),v=new ye().setFromAxisAngle(new at(0,1,0),y),S=new ye().setFromEuler(x),b=new ln().setFromQuaternion(S.multiply(v.multiply(T)));this.#s(d,b)}}#s(t,e){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:t.clone(),orientation:e.clone(),size:n})}#c(t,e,n,s){let r=t.verts.length/3,{origin:a,orientation:o}=e,f=e.size*n,c=f,h=f,u=l=>{let d=[new at(-c/2,h,0),new at(-c/2,0,0),new at(c/2,0,0),new at(c/2,h,0)].map(v=>v.applyEuler(new ln(0,l,0)).applyEuler(o).add(a));t.verts.push(d[0].x,d[0].y,d[0].z,d[1].x,d[1].y,d[1].z,d[2].x,d[2].y,d[2].z,d[3].x,d[3].y,d[3].z);let p=new at(0,0,1).applyEuler(o),g=this.options.leaves.roundedNormals,x=g?new at().copy(p).add(d[0]).sub(a).normalize():p,m=g?new at().copy(p).add(d[1]).sub(a).normalize():p,y=g?new at().copy(p).add(d[2]).sub(a).normalize():p,T=g?new at().copy(p).add(d[3]).sub(a).normalize():p;t.normals.push(x.x,x.y,x.z,m.x,m.y,m.z,y.x,y.y,y.z,T.x,T.y,T.z),t.uvs.push(0,1,0,0,1,0,1,1),t.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};u(0),s===sc.Double&&u(Math.PI/2)}shuffledIndices(t){let e=Array.from({length:t},(n,s)=>s);for(let n=t-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}#l(t,e,n,s){let{sections:r,segmentCount:a,baseRadius:o}=e,f=Math.max(3,Math.round(a*s)),c=Math.max(1,Math.round(o*this.options.bark.textureScale.x)),h=[];for(let m=0;m<r.length;m+=n)h.push(r[m]);(r.length-1)%n!==0&&h.push(r[r.length-1]);let u=t.verts.length/3;for(let m=0;m<h.length;m++){let y=h[m],T;for(let v=0;v<f;v++){let S=2*Math.PI*v/f,b=new at(Math.cos(S),0,Math.sin(S)).multiplyScalar(y.radius).applyEuler(y.orientation).add(y.origin),w=new at(Math.cos(S),0,Math.sin(S)).applyEuler(y.orientation).normalize(),A=new ne(v/f*c,m%2===0?0:1);t.verts.push(...Object.values(b)),t.normals.push(...Object.values(w)),t.uvs.push(...Object.values(A)),v===0&&(T={vertex:b,normal:w,uv:A})}t.verts.push(...Object.values(T.vertex)),t.normals.push(...Object.values(T.normal)),t.uvs.push(c,T.uv.y)}let l,d,p,g,x=f+1;for(let m=0;m<h.length-1;m++)for(let y=0;y<f;y++)l=u+m*x+y,d=u+m*x+(y+1),p=l+x,g=d+x,t.indices.push(l,p,d,d,p,g)}#t(t){let e=new Ce;return e.setAttribute("position",new Ke(new Float32Array(t.verts),3)),e.setAttribute("normal",new Ke(new Float32Array(t.normals),3)),e.setAttribute("uv",new Ke(new Float32Array(t.uvs),2)),e.setIndex(new Ke(new Uint16Array(t.indices),1)),e.computeBoundingSphere(),e}#r(){let t=new Yr({name:"branches",flatShading:this.options.bark.flatShading,color:new Et(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let e=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=Oi,r.wrapT=Oi,r.repeat.x=1,r.repeat.y=1/e.y,r):null;n.color&&(t.map=s(n.color)),n.ao&&(t.aoMap=s(n.ao)),n.normal&&(t.normalMap=s(n.normal)),n.roughness&&(t.roughnessMap=s(n.roughness),t.metalnessMap=t.roughnessMap)}return t}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#t(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#o(){let t=new Yr({name:"leaves",map:this.options.leaves.map??null,color:new Et(this.options.leaves.tint),side:en,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return t.onBeforeCompile=e=>{e.uniforms.uTime={value:0},e.uniforms.uWindStrength={value:new at(.5,0,.5)},e.uniforms.uWindFrequency={value:.5},e.uniforms.uWindScale={value:70},e.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},e.vertexShader=`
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
`+e.fragmentShader.replace("#include <normal_fragment_begin>",oe.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(t.userData,"shader",{value:e,configurable:!0,enumerable:!1})},t}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#t(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#o(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new jl(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(t){let e=this.options.trellis,n=e.position.x,s=e.position.y,r=e.position.z,a=n-e.width/2,o=n+e.width/2,f=s,c=s+e.height,h=Math.max(a,Math.min(o,t.x)),u=Math.max(f,Math.min(c,t.y)),l=Math.round((u-f)/e.spacing)*e.spacing+f,d=Math.max(f,Math.min(c,l)),p=Math.round((h-a)/e.spacing)*e.spacing+a,g=Math.max(a,Math.min(o,p)),x=new at(h,d,r),m=new at(g,u,r),y=t.distanceTo(x),T=t.distanceTo(m);return y<T?x:m}calculateTrellisForce(t,e){let n=this.options.trellis,s=this.getNearestTrellisPoint(t),r=t.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let a=new at().subVectors(s,t).normalize(),o=1-Math.pow(r/n.force.maxDistance,n.force.falloff),f=n.force.strength*o/e;return{direction:a,strength:f}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};var{sin:$l,cos:pa,PI:Jl}=Math,P2=(()=>{if(!ae)return null;let i=new qn;i.colorSpace=In,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=Ri;{let e=new Image;e.onload=()=>{i.dispose(),i.image=e,i.needsUpdate=!0},e.src="textures/foliage.webp"}let t=document.createElement("canvas");return t.width=t.height=2,i.image=t,i.needsUpdate=!0,i})(),x8={ash:[0,1],aspen:[1,1],oak:[2,1],pine:[0,0],blossom:[1,0],grass:[2,0]},Zl=.004,iu=(i,t,e)=>{let[n,s]=x8[i];return[(n+Zl+t*(1-2*Zl))/3,(s+Zl+e*(1-2*Zl))/2]},v8={oak:{cell:"oak",h:20,r:1.5,kids:[7,5],ang:[58,52],len:[15,9],start:[.34,.12],gnarl:[.03,.12,.16],leaf:7.4,n:6,up:.012},ash:{cell:"ash",h:25,r:1.2,kids:[8,5],ang:[46,48],len:[13,8],start:[.3,.15],gnarl:[.02,.09,.12],leaf:7.6,n:6,up:.018},aspen:{cell:"aspen",h:24,r:1.05,kids:[8,5],ang:[50,48],len:[11,7.4],start:[.26,.12],gnarl:[.02,.08,.1],leaf:6.6,n:6,up:.016},blossom:{cell:"blossom",h:13.5,r:1.35,kids:[7,6],ang:[62,50],len:[14.5,8.6],start:[.3,.14],gnarl:[.07,.17,.2],leaf:7,n:6,up:.008},spread:{cell:"ash",h:19,r:1.4,kids:[9,6],ang:[70,46],len:[14,7.5],start:[.62,.4],gnarl:[.05,.12,.12],leaf:5.6,n:8,up:.004},column:{cell:"ash",h:30,r:.95,kids:[24,3],ang:[24,30],len:[7,3.6],start:[.1,.1],gnarl:[.01,.05,.08],leaf:5,n:4,up:.05},pine:{cell:"pine",h:34,r:1.05,kids:[46],ang:[104],len:[13.5],start:[.16],gnarl:[.015,.04],leaf:5.2,n:7,up:-.006,evergreen:!0},bare:{cell:null,h:19,r:1.7,kids:[8,5],ang:[58,54],len:[14,9],start:[.3,.1],gnarl:[.12,.28,.3],leaf:0,n:0,up:.004}};function y8(i,t){let e=v8[i],n=new Yl,s=n.options,r=e.kids.length,a=(o,f)=>Object.fromEntries([0,1,2,3].map(c=>[c,o[c]??f]));return s.seed=t,s.type=e.evergreen?"evergreen":"deciduous",Object.assign(s.branch,{levels:r,angle:a([0,...e.ang],30),children:a(e.kids,0),gnarliness:a(e.gnarl,.1),length:a([e.h*(e.evergreen?1:r>1?r-1:1),...e.len],2),radius:a(e.evergreen?[e.r,.34]:[e.r,.62,.6],.6),sections:a(e.evergreen?[9,4]:[7,5,3],2),segments:a(e.evergreen?[7,3]:[8,5,3],3),start:a([0,...e.start],.1),taper:a([.62,.6,.7],.7),twist:a([],0)}),s.branch.force.direction={x:0,y:1,z:0},s.branch.force.strength=e.up,Object.assign(s.leaves,{count:e.n,start:e.evergreen?.12:.2,size:e.leaf||1,sizeVariance:.35,angle:e.evergreen?34:46,billboard:"double"}),n.createGeometry({leafStride:1e6}),[n,e]}function ci(i,t,e,{tint:n="#ffffff",size:s=1,snow:r=!1,dye:a=!1,flat:o=0,marsh:f=!1}={}){let[c,h]=y8(i,t),u=c.skeleton.branches,l=u.slice();e?c.skeleton.branches=u.filter(E=>E.baseRadius>.09):c.skeleton.branches=u.filter((E,I)=>I===0||!h.cell&&E.baseRadius>.42);let{branches:d,leaves:p}=c.createGeometry(e?{leafStride:1}:{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:1.91,billboard:"single"});c.skeleton.branches=l;let g=[],x=[],m=[],y=[],T=[],v=Array.isArray(n)?new Et().setRGB(...n):new Et(n),S=h.h*.5,b=E=>o&&E>S?S+(E-S)*o:E,w=E=>o&&E>S?.86:1,A=new Et(i==="bare"?"#4b4038":i==="aspen"?"#a59c8d":"#6d5a4b"),M=(E,I)=>{let H=E.attributes.position,_=E.attributes.normal,P=E.attributes.uv,D=E.index;for(let z=0;z<D.count;z++){let V=D.getX(z),N=H.getY(V);if(g.push(H.getX(V)*s*w(N),b(N)*s-1.2,H.getZ(V)*s*w(N)),T.push(_.getX(V),_.getY(V),_.getZ(V)),I){let k=(Math.imul(V>>2,2654435761)>>>0)/4294967296,R=(.81+.36*k)*(.78+.27*Math.min(1,N/h.h))*(.9+.2*P.getY(V));x.push(v.r*R,v.g*R*(r?1:.96+.08*k),v.b*R),m.push(...iu(h.cell,P.getX(V),P.getY(V))),y.push((r?11:10)+(a?.3:0))}else x.push(A.r,A.g,A.b),m.push(0,0),y.push(yi.bark)}};if(M(d,!1),h.cell&&M(p,!0),e){let{stem:E}=Xl(g,T,x,m,y);for(let I=0;I<7;I++){let H=t+I*2.4,_=h.r*s,P=f?[[4.6,-1,.18],[3.4,2.5,.38],[1.4,4.3,.52],[0,6,.6]]:[[3.1*_,-1,.07],[1.67*_,.22,.34*_],[.62*_,1.06*_,.51*_],[.12*_,2.7*_,.33*_]];E(P.map(([D,z,V])=>[...Ie([0,z,0],H,D),V]),5,A)}}return su(g,T,x,m,y)}function su(i,t,e,n,s){let r=new Ce;for(let[a,o,f]of[["position",i,3],["normal",t,3],["color",e,3],["uv",n,2],["mat",s,1]])r.setAttribute(a,new $t(o,f));return r.userData.photo=!0,r}function Ql(i,{tint:t="#ffffff",tall:e=1,flower:n=null,dye:s=!1,habitat:r=""}={}){let a=[],o=[],f=[],c=[],h=[],u=Array.isArray(t)?new Et().setRGB(...t):new Et(t),l=(y,T,v,S,b,w,A,M=0,E=0)=>{let I=pa(v)*S/2,H=$l(v)*S/2,_=[y-I,E,T-H],P=[y+I,E,T+H],D=[y-I+M,E+b,T-H],z=[y+I+M,E+b,T+H];for(let[V,N,k]of[[_,0,0],[P,1,0],[D,0,1],[D,0,1],[P,1,0],[z,1,1]])a.push(...V),o.push(0,1,0),f.push(A.r,A.g,A.b),c.push(...iu(w,N,k)),h.push(s?12.3:12)};for(let y=0;y<6;y++){let T=(i()-.5)*7,v=(i()-.5)*7,S=(1.16+i()*1.14)*e,b=i()*Jl,w=.8+i()*.4,A=u.clone().multiplyScalar(w);l(T,v,b,2.5*e+i(),S,"grass",A,(i()-.5)*.4,-.39),l(T,v,b+1.3,2.3*e+i(),S*.92,"grass",A,(i()-.5)*.4,-.39)}let{tri:d,blade:p,rosette:g}=Xl(a,o,f,c,h),x=new Et("#658442"),m=new Et("#c29e5b");if(r==="bog"||r==="meadow"||r==="frost"){let y=r==="frost",T=r==="bog";for(let v=0;v<5;v++){let S=v*2.4,b=Ie([0,-.25,0],S,i()*1.8),w=(1.8+i()*1.68)*(y?.38:1),A=Ie(b,S,.36,w),M=T?.095:.055,E=T?x:m;p(b,A,S+1.57,.055,.12,E),p(b,Ie(b,S,1.04,w*.55),S+1.57,.13,.4,E);let I=Ie(A,S,-.09,-w*.24);p(I,A,S+1.57,M,.01,T?new Et("#814726"):new Et("#edd397"))}}else if(r==="scrub"||r==="palm"){let y=r==="scrub";for(let T=0;T<9;T++){let v=T*2.4,S=[0,-.17,0],b=.54+1.2*(T/9);g(S,v,1.76-.11*T,b,y?.17:.32,new Et(y?"#9da772":"#69964c").multiplyScalar(.72+.5*i()))}}else if(r==="fern")for(let y=0;y<4;y++){let T=y*2.4,v=1.13+i()*1.15,S=b=>Ie([0,-.18+v*b*(2.76-2.03*b),0],T,b*v);for(let b=0;b<7;b++){let w=b/7,A=S(w),M=S(w+1/7);d(A,M,Ie(A,T+1.57,.035),x);for(let E of[-1,1]){let I=Ie(S(w+.115),T+E*1.13,.39-.046*b,-.09);d(A,S(w+.081),I,new Et(E<0?"#57823b":"#87a74c"),13.25,[[-1,0],[1,0],[0,1]])}}}else if(r==="bush")for(let y=0;y<9;y++){let T=y*2.4;l(1.12*pa(T),1.12*$l(T),T+1.57,2.8,1.84+i()*1.12,y%2?"oak":"ash",new Et("#b7cb97"),.4*pa(T),-.32)}if(n)for(let y=0;y<2;y++){let T=(i()-.5)*4,v=(i()-.5)*4,S=1.42+i()*.76,b=.16+i()*.107,w=new Et(n),A=new Et("#e2ae32"),M=[T,S,v];p([T-.21,-.14,v],M,y,.044,0,x),p([T-.13,S*.48,v],Ie(M,y,.54,-.4),y+1.57,.15,.18,x);for(let E=0;E<6;E++){let I=E*Jl/3+y,H=Ie(M,I,b*.24,.05);d(M,H,Ie(M,I+Jl/3,b*.24,.05),A);let _=(N,k)=>Ie(Ie(M,I,b*N,b*N*(.4+.52*pa(I+y))),I+1.57,b*k),P=_(.72,-.31),D=_(.72,.31),z=_(1,.15),V=_(1,-.15);d(H,P,D,w.clone().multiplyScalar(.8)),d(P,V,z,w),d(P,z,D,w)}}return su(a,o,f,c,h)}function I2(i,t,e){let n=[],s=[],r=[],a=[],o=[],f=new Et(e),c=t?210:70,h=new ye,u=new ln;for(let l=0;l<c;l++){let d=(l+.5)/c,p=1-1.72*d,g=Math.sqrt(Math.max(0,1-p*p)),x=l*2.39996,m=.62+.38*(l*7%10)/10,y=[pa(x)*g*21*m,p*19*m,$l(x)*g*21*m],T=(t?9.5:16)*(.8+.4*(l*13%7)/7),v=new at(pa(x)*(g+.35),p*.8+.35,$l(x)*(g+.35)).normalize();h.setFromUnitVectors(new at(0,1,0),v);let S=.7+.5*(l*11%9)/9;for(let b=0;b<2;b++){u.set(0,x+b*Jl/2,0);let w=new at(1,0,0).applyEuler(u).applyQuaternion(h).multiplyScalar(T/2),A=v.clone().multiplyScalar(T),M=(E,I)=>[y[0]+w.x*E+A.x*I,y[1]+w.y*E+A.y*I,y[2]+w.z*E+A.z*I];for(let[E,I]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])n.push(...M(E,I)),s.push(v.x,v.y,v.z),r.push(f.r*S,f.g*S,f.b*S),a.push(...iu(i,E*.5+.5,I)),o.push(10)}}return su(n,s,r,a,o)}var{sin:on,cos:li,PI:b8,hypot:_8}=Math,M8={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function L2(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*b8/n;switch(i){case"rise":return[s*19+on(r)*6,25+14*on(r),7*li(r)];case"pair":return[26*on(r),21+5*li(r),12*li(r)];case"glide":return[22*on(r*.56),23+4*on(r),9*li(r*.56)];case"chase":return[36*on(t*.7-e*.53),23+8*on(t*1.4-e*1.06),13*li(t*.7-e*.53)];case"ring":return[25*li(r),30+17*on(r),5*on(2*r)];case"spiral":return[24*li(r),29+6*s+5*on(r),11*on(r)];case"sweep":return[32*on(t*.53)+s*11,14+15*li(t*.53)**2+3*s,s*8+8*li(t*.53)];case"sway":return[14*on(r),20+7*li(2*r),8*li(r)];case"coil":return[21*li(r),25+13*on(2*r),12*on(r)];case"march":return[s*15+14*on(t*.4),18+2*on(r*2),s*4+6*li(t*.4)]}}function w8(i,t){let e=new qt,n=new i,s=(...v)=>v.includes(t),r="#fff2c2",a="#ffb638",o="#193459",f="#19cfc4",c="#ff6152",h={carp:c,moth:"#b376ff",lion:"#de4633",heron:r,ray:f,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],u=s("lion","wolf","stag"),l=s("finch","heron"),d=s("beetle","dragonfly","bee","moth"),p=(v,...S)=>n.part("round",v,...S),g=(v,...S)=>n.bar(v,...S),x=v=>{let S=v.finish();S.castShadow=!1,e.add(S)},m=u?1.6:l?.85:0,y=u?3:l?2.8:1.8;if(p(h,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(u||l)&&g(h,[1,0,0],[y,m,0],.68),p(h,y,m,0,l?.92:1.27,l?.93:1.23,l?.91:1.33),t==="lion"&&p("#ff792d",2,1.53,0,1.51,2,1.92),u&&p(r,y+1,m-.34,0,.77,.51,.66),l&&g(a,[y+.46,m,0],[t==="heron"?6.5:4.47,m-.14,0],.19),t==="whale"&&p(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){p("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let v=-3;v<=3;v++){let S=[v*.67,-.68,0],b=[v*.75-1,-3-on(v),on(v)],w=[v*.86,-6-1.6*li(v),on(v)];g(r,S,b,.1),g(a,b,w,.09),p(a,...w,.19,.26,.19)}}if(t==="bee")for(let v of[-1.6,-.45])p(o,v,0,0,.47,1.48,1.52);if(t==="beetle"&&g(a,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let v=0;v<11;v++){let S=(11-v)*.09;p(v%3?h:a,-2-v*.84,on(v*.68),0,.86,S,S)}for(let v of[-1,1]){let S=v*(l?.74:1.09);if(p(o,y+.51,m+.23,S,.28,.31,.21),p(r,y+.62,m+.32,S*1.11,.085,.09,.09),u){n.part("cone",h,y,m+1,v*.8,.46,1.75,.5);for(let b of[-1,1])g(T(),[b*1.45,-.53,v*.65],[b*2.92,-1.94,v*.68],.32);t==="stag"&&kl(n,v,y,m+.73,2.61,a,r)}t==="frog"&&p(h,-1.42,.08,1.71*v,1.2,.95,1.05),d&&g(a,[y,.75,v*.54],[y+1.73,2.33,v*1.55],.09),(s("carp","whale")||l)&&(n.tri([-2,0,0],[-5.9,t==="carp"?v*2:0,t==="carp"?0:3*v],[-4,.2,v*.25],t==="carp"?c:h),g(r,[-2,0,0],[-4,.2,v*.25],.28))}function T(){return t==="wolf"?o:h}x(n);for(let v of[-1,1]){let S=new i,b=s("ray","bat","moth")?8:d||l?6.7:4;for(let w=0;w<4;w++){let A=1.85-w*1.18,M=b*(1-w*.12),E=t==="bat"?o:d?r:h,I=[A,.33,.47*v],H=[A-1.65,.2,.43*v],_=[A-(t==="dragonfly"?w:1.7),.53,M*v],P=[A-2.9,.12,(M-1.46)*v];S.tri(I,H,_,E),S.tri(H,P,_,w%2?a:r),S.bar(w%2?r:a,I,_,.075)}x(S)}return e}function D2(i,t,e){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,f,c)=>{let h=discovery(o),u=h?.site;if(!u||_8(f-o.x-u.x,c-o.y-u.z)>385){n&&r();return}let l=M8[h.formation];if(n!==h){r(),n=h;let d=w8(t,h.animal);for(let p=0;p<l;p++){let g=p?d.clone():d;g.scale.setScalar(1.38*(l===1?1.85:l===2?1.24:.93)*(h.animal==="whale"?1.37:1)),i.add(g),s.push(g)}}for(let[d,p]of s.entries()){let[g,x,m]=L2(h.formation,a,d,l),[y,,T]=L2(h.formation,a+.08,d,l),v=u.x+g,S=u.z+(o.name==="Heron Ring"?-76:76)+m;p.position.set(o.x+v,e(o,v,S)+x,o.y+S),p.rotation.set(.15*on(a+d),Math.atan2(m-T,y-g),.09*li(a+d),"YXZ");let b=.23+.44*on(a*(h.animal==="whale"?1.21:3.67)+d);p.children[1].rotation.x=b,p.children[2].rotation.x=-b}}}var S8={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},$e="#201d32",an="#fff1cb",Tr="#ffb436",{sin:Te,cos:An,hypot:oc,PI:us}=Math;function Bn(i,t,e,n,s,r){let a;for(let[o,f,c,h,u,l]of e){let d=[];for(let p=0;p<n;p++){let g=2*us*p/n,x=h*An(g),m=u*Te(g);d.push(t==="x"?[o,f+m,c+x]:t==="y"?[o+x,f,c+m]:[o+x,f+m,c])}if(a)for(let p=0;p<n;p++){let g=(p+1)%n,x=r&&Te((p+.5)*2*us/n)<-.66?r:l||s;i.tri(a[p],d[p],d[g],x),i.tri(a[p],d[g],a[g],x)}a=d}}function ru(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var T8={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function E8(i,t,e){let n=new qt,s=new i,r=[new i,new i],a=n.name=ru(t),[o,f,c]=T8[a],h=a==="Frost owl",u=a==="Petal fox",l=a==="Dusk wyvern",d=a==="Cloud ray",p=a==="Lantern koi",g=a==="Sun scarab",x=e==="ultra",m=e==="lite",y=(A,M,E,I,H,_,P)=>s.part("ball",A,M,E,I,H,_,P),T=(A,M,E,I)=>{for(let H=1;H<M.length;H++){let[_,P]=M[H-1],[D,z]=M[H];A.tri(_,P,D,E),A.tri(P,D,z,I)}},v=h||g?.78:1,S=d?.46:g?.73:1;Bn(s,"x",[[-1.63*v,0,0,.016,.016],[-1.19*v,.02,0,.29,.34*S],[-.45*v,.09,0,.66,.63*S],[.36,.09,0,.69,.71*S],[.97,.07,0,.49,.54*S],[1.28,.03,0,.06,.08]],m?6:10,o,c);let b=h?.69:1,w=d?.09:h?.62:.4;if((h||u||l)&&(y(o,b,w,0,.76,.71,.74),y(h?Tr:c,b+.61,w-.18,0,.36,.22,.32),h||y($e,b+.93,w-.11,0,.09,.08,.13)),g){y(Tr,.03,1.25,0,.57,.57,.57),y(c,.04,1.25,0,.49,.46,.59);for(let A=0;A<10;A++){let M=(I,H)=>[.03+H*An(I),1.25+H*Te(I),0],E=A*.2*us;s.tri(M(E-.17,.49),M(E+.17,.49),M(E,.84),Tr)}}(d||l)&&T(s,Array.from({length:7},(A,M)=>{let E=-1-M*.61,I=.48*Te(M*.84),H=.21-.028*M;return[[E,I-H,0],[E,I+H,0]]}),o,f);for(let A of[-1,1]){let M=r[+(A>0)],E=A*(h||u||l?.48:.43),I=b+(h?.42:u||l?.38:-.12),H=h?.27:g?.13:.2;if(y(c,I,w,E,H*1.4,H*1.42,H),y($e,I+.06,w,E+A*.081,H,H*1.16,H*.81),y("#ffffff",I+.12,w+.073,E+A*(H*.66+.083),.062,.068,.059),u||h||l){let V=[b-(l?.93:.38),w+(u?1.24:.86),A*.76],N=[b+.32,w+.39,A*.18],k=[b+.24,w+.22,A*.69];s.tri(N,k,V,o),s.tri(k,V,[b-.61,w+.19,A*.16],f),s.tri([b+.32,w+.42,A*.29],[b+.27,w+.33,A*.59],[V[0]+.19,V[1]-.33,A*.63],c)}if(p||u){let V=Array.from({length:7},(N,k)=>{let R=Te(k*.61)*.74+k*.09,B=-.93-k*.38,U=A*(.16+k*.23),L=.07+Te(k*us/6)*(u?.47:.68);return[[B,R+L,U],[B,R-L,U]]});T(s,V.slice(0,5),o,f),T(s,V.slice(4),c,f)}if(p||l||d)for(let V=0;V<(m?2:5);V++)y(V%2?Tr:c,.45-V*.29,.24,A*(.66-V*.04),.083,.113,.091);if(u)for(let V of[-.67,.51])y(o,V,-.41,A*.29,.22,.31,.21),y(an,V+.19,-.57,A*.29,.27,.16,.2);if(g)for(let V=0;V<3;V++){let N=.54-V*.46;s.tri([N,.1,A*.31],[N-.16,-.28,A*1.01],[N-.33,-.68,A*.68],Tr)}let _=d?3.65:p?1.89:u?1.92:2.78,P=g?.6:h?.88:p?.59:.78,D=m?5:x?13:8,z=(V,N)=>{let k=P*(.55+.68*Te(V*us))*(1-V*V);return[(l?.84*Te(V*us)-V:d?.55*Te(V*us)-V*.49:u?-.74*V:-.41*V*V)+N*k,.13+.48*Te(V*us)+.12*N+V*V*(d?.72:.16),A*(.29+_*V)]};for(let V=0;V<D;V++){let N=V/D,k=(V+1)/D,R=z(N,1),B=z(k,1),U=z(N,-1),L=z(k,-1),C=l?o:d||u||g?f:c;M.tri(R,B,U,C),M.tri(B,U,L,f);let O=z((k+N)/2,-1);O[0]-=(h?.78:d?.19:.58)*(.58+Te(us*N)),O[2]+=A*(h?.57:.21),M.tri(U,L,O,l?o:V%2?c:f),m||M.tri(R,B,z(k,.78),c),(x||V===3)&&M.tri(z(N,.32),z(k,.09),z(N,-.41),Tr)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:d?1.14:u?1.07:.96,beat:g?11:u?6:d?1.9:l?2.7:4},n}function k2(i,t,e,n){let[s,r]=t.split(":"),a="#"+r,o=(...m)=>m.includes(s),f=new qt,c=new i,h=[new i,new i],u=(m,...y)=>c.part("ball",m,...y),l=(m,...y)=>c.part(n==="lite"?"ball":"round",m,...y),d=(...m)=>c.bar(...m);if(f.name=s,e){let m=o("ibis","crane","heron"),y=o("hornbill","macaw","puffin"),T=m?1.8:.69,v=o("glowmoth"),S=v?"#6fffe0":o("macaw","jay","roller")?"#1648a0":o("eagle","owl","pigeon")?an:$e;Bn(c,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[T,.31,0,.17,.17]],10,a,an),l(a,T,.31,0,.39,.36,.35),v||u(y?Tr:m?"#e34928":$e,T+.44,.26,0,m||y?.57:.27,y?.29:.11,.15),u(o("macaw")?"#277fe6":a,-.96,0,0,.65,.13,.39);for(let b of[-1,1]){v&&d($e,[T,.48,0],[1.17,.97,.42*b],.027),u(an,T+.12,.39,.28*b,.21,.17,.09),u($e,T+.14,.39,.34*b,.106,.124,.083),u("#ffffff",T+.18,.43,.41*b,.039,.039,.03),m&&d($e,[-.44,0,.12*b],[-2.1,-.13,.13*b],.045);let w=h[+(b>0)],A=[.46,0,0],M=[-.75,0,0],E=[.25,.25,1.45*b],I=[-.94,.18,1.52*b],H=[-.5,.04,2.65*b];if(v){for(let _ of[-1,1])w.part("round",S,_*.67,.05,b*1.16,.89,.13,_>0?1.39:1.07),w.part("ball","#155c80",_*.77,.07,b*1.58,.57,.16,.62),w.part("ball",an,_*.75,.08,b*1.55,.34,.18,.38);continue}w.tri(A,M,E,a),w.tri(M,I,E,o("macaw")?Tr:a),w.tri(E,I,H,S);for(let _=0;_<6;_++){let P=[-.16-_*.13,.21,b*1.38],D=[-.48-_*.24,.02,b*(2.84-_*.23)],z=[D[0]+.08,.12,D[2]-b*.32];w.tri(P,[P[0]+.29,.24,b*1.53],z,S),w.tri(P,z,D,_%2?S:a),w.tri(P,D,[z[0]-.31,.09,z[2]],S)}}f.scale.setScalar(o("condor","eagle","vulture")?1.33:o("robin","swallow","honeycreeper")?.64:.93)}else{let m=o("elephant","mammoth"),y=o("shellback","pangolin","monitor","tortoise","gecko"),T=o("sheep","alpaca","poodle"),v=o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),S=y?.42:v?1.93:1.29,b=S+(v?1.33:y?.14:.56),w=v?1.38:1.14,A=o("sunhare","snowhare","redpanda")?.63:m?1.52:o("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:o("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;f.scale.setScalar(A);let M=o("panda","fox","raccoon","horse","yak")?$e:a,E=o("deer","gazelle","elk","fox","cat","coyote"),I=v||o("goat","ibex","longhorn","sheep","bison","yak","muskox"),H=y?.76:1,_=y?.45:m||T?1.03:E?.66:.83,P=E||o("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),D=E?.635:.79;Bn(c,"x",[[-1.48,S,0,.01,.02],[-1.32,S+.02,0,D*.64,_*.68],[-.99,S+.05,0,D*.94,_],[-.61,S+.05,0,D*.98,_*.9],[-.28,S+.06,0,D*.91,_*.82],[.26,S-.02,0,D,_*.98],[.73,S,0,D,_*1.05],[1.13,S,0,D*.76,_*.78],[1.37,S,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,a,P?an:null),y||Bn(c,"y",[[.69,S-_*.38,0,.58,D*.79],[.77,S+.22,0,.66,D*.91],[w-.39,S+(b-S)*.49,0,v?.51:.52,.43],[w-.22,b-.12,0,.4,.4],[w,b+.21,0,.29,.3]],10,a);let z=o("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),V=I?.34:o("cat","hare","snowhare","sunhare")?.19:.24;Bn(c,"x",[[w-.63,b,0,.025,.025],[w-.48,b+.03,0,.44,.47*H],[w-.22,b+.04,0,.62,.63*H],[w+.13,b+.02,0,.67,.68*H],[w+.37,b-.01,0,.61,.58*H],[w+.54,b-.11,0,.5,.43*H],[w+.72,b-V+.015,0,.35,.27],[w+.92,b-V,0,.26,.19,P?an:a],[w+1,b-V,0,.02,.02,P?an:a]],n==="lite"?8:n==="ultra"?16:12,a,P?an:null),m||l($e,w+.94,b-V+.085,0,.095,.103,.19);for(let N of[-1,1]){for(let B of[-1,1]){let U=h[+(N*B>0)],L=B*(y?1.02:.82),C=N*(y?.66:.39),O=y?.15:m?.32:v?.13:.2,X=m||y?.22:1,Q=(J,F,$,j)=>[L+J*X,S*F,C,$*O,$*O*.87,j],Z=I&&!y?an:M;Bn(U,"y",[Q(0,1.19,1.06),Q(B<0?-.06:0,.98,v?2.6:1.65),Q(B<0?.08:-.08,.74,v?2.08:1.48),Q(B<0?.12:-.06,.62,1.5),Q(B<0?-.18:.03,.44,1.02),Q(B<0?-.16:.02,.37,1.14,M),Q(-.06,.21,.77,Z),Q(-.06,.14,.9,Z),[L+.04,.16,C,m?.34:.19,m?.34:.15,$e],[L+.06,.02,C,m?.35:.22,m?.34:.17,$e],[L+.06,.015,C,.01,.01,$e]],7,a)}o("raccoon","panda","badger")&&u($e,w+.27,b+.09,N*.49,.31,.26,.18);let k=o("fox","cat","lion","monitor","gecko")?"#ee9d2e":o("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",R=z?1.31:I?.82:1;if(l($e,w+.43,b+.11,N*.52,.181*R,.223*R,.148),c.tri([w+.57,b+.23,N*.56],[w+.39,b+.31,N*.601],[w+.13,b+.39,N*.665],$e),c.tri([w+.31,b+.16,N*.651],[w+.41,b+.32,N*.598],[w+.13,b+.39,N*.665],$e),l(k,w+.49,b+.08,N*.599,.143*R,.168*R,.094),u($e,w+.51,b+.12,N*.633,.095*R,.12*R,.083),u("#ffffff",w+.568,b+.183,N*.698,.062,.062,.046),u("#fff4bd",w+.45,b-.003,N*.688,.037,.035,.024),z&&(u("#ed9e83",w+.21,b-.132,N*.639,.13,.068,.049),c.tri([w+.64,b-.25,N*.46],[w+.85,b-.25,N*.33],[w+.6,b-.186,N*.48],$e)),I&&!y){let B=[w-.37,b-.01,N*.54];for(let U=0;U<(n==="ultra"?7:4);U++){let L=B[0]-.15*U,C=b-U*(b-S)*.19;c.tri([L,C+.21,N*.22],[L+.12,C-.26,N*.27],[L-.46,C-.36,N*.22],o("horse","donkey")?$e:a)}}if(!y&&!m&&(u(an,w+.39,b-.112,N*.504,.224,.115,.122),c.tri([w+.65,b-.095,N*.525],[w+.12,b-.01,N*.627],[w+.26,b-.21,N*.638],an)),m)u(a,.78,b,N*.62,.52,.75,.34),d(an,[1.48,b-.28,N*.41],[2.38,b-.64,N*.52],.12),d(an,[2.38,b-.64,N*.52],[2.67,b-.36,N*.56],.08);else if(!y)if(o("panda","redpanda","bear"))l(M,w-.17,b+.55,N*.48,.243,.294,.255),u("#945453",w-.01,b+.59,N*.55,.109,.179,.166);else if(o("deer","gazelle","elk","llama","alpaca")){let B=[w-.49,b+.84,N*1.05],U=[w-.19,b+.36,N*.29],L=[w-.15,b+.38,N*.88],C=[w-.26,b+.77,N*.63],O=[w-.54,b+.54,N*.66];c.tri(U,L,C,a),c.tri(L,C,B,a),c.tri(O,B,L,a),c.tri(O,C,B,a),c.tri([w-.14,b+.44,N*.53],[w-.15,b+.45,N*.79],[w-.38,b+.762,N*.959],"#e99583")}else if(o("fox","cat","dog","coyote","horse","donkey","hare")){let B=o("hare")?1.25:o("donkey")?.86:.62,U=[w-.19,b+.38+B*.89,N*.56],L=[w+.1,b+.46,N*.18],C=[w+.05,b+.37,N*.61],O=[w-.38,b+.36,N*.37];c.tri(L,C,U,a),c.tri(C,O,U,M),c.tri(O,L,U,a),c.tri([w+.11,b+.52,N*.27],[w+.09,b+.47,N*.54],[w-.098,b+.38+B*.69,N*.515],"#ee927e")}else u(M,w-.23,b+.48,N*.42,.24,.25,.23);if(o("deer","elk")?kl(c,N,w,b+.4,o("elk")?1.3:1,"#92613b",an):o("longhorn","yak","muskox","bison")?Ul(c,N,w,b+.28,!1,an,$e):o("goat","ibex","gazelle")&&d(an,[w,b+.26,N*.36],[w-.38,b+1.38,N*.67],.12),o("gazelle","deer","longhorn","gecko","monitor","boar"))for(let B=0;B<9;B++){let U=B%2?.43:.19;u(an,B*.205-1.02,S+_*U,N*D*(.966-.43*U*U),.115,.079,.05)}}if(m&&(d(a,[1.7,b,0],[2,.36,0],.25),d(a,[2,.36,0],[2.49,.47,0],.19)),o("deer","elk","gazelle")&&Bn(c,"x",[[-1.08,S+.34,0,.19,.22],[-1.49,S+.16,0,.24,.18],[-1.66,S-.21,0,.01,.01]],8,a,an),o("sunhare","snowhare")){for(let N of[-1,1])u(a,w-.13,b+.97,N*.38,.25,.86,.24),u("#fba083",w+.02,b+1,N*.38,.14,.69,.15);u(an,-1.39,S+.27,0,.49,.51,.49)}if(o("pangolin")){for(let N=-3;N<=3;N++)for(let k of[-1,0,1])c.part("cone",N%2?"#945939":"#d89349",N*.38,S+.77-k*k*.28,k*.51,.42,.82,.46);d(a,[-1,S,0],[-2.8,.38,0],.39)}if(o("glowmoth"))for(let N of[-1,1])u("#30cfbe",.22,.39,N*.87,.93,.19,.89),u("#fff68c",.28,.53,N*1.09,.34,.1,.35),d($e,[.83,.53,0],[1.44,1.13,.45*N],.05);if(o("redpanda")){for(let N of[-1,1])u(an,w+.21,b+.28,N*.54,.27,.18,.16);for(let N=0;N<7;N++)u(N%2?an:a,-1.34-N*.27,S+.13*N,0,.39,.37,.37)}if(o("shellback")){u("#008377",-.15,S+.39,0,1.29,.91,.89);for(let N=-1;N<=1;N++)c.part("cone","#ffb47d",N*.5,S+1.29,0,.23,.81,.27)}if(T)for(let N=-1;N<=1;N++)u(a,N*.69,S+.43,0,.74,.76,.91);if(o("panda")){for(let N of[-1,1])for(let k of[-1,1])u($e,.78*k,S*.73,N*.47,.39,.51,.36);Bn(c,"x",[[.34,S,0,.823,.86],[.63,S,0,.84,.93],[.94,S,0,.8,.85]],10,$e)}if(o("camel","bison","yak","muskox")&&u(a,o("camel")?-.2:.58,S+.59,0,.82,.83,.74),o("lion")){l("#84391f",.72,b,0,.51,.99,.99);for(let N=0;N<12;N++){let k=N*us/6;c.tri([1,b+.61*An(k-.42),.61*Te(k-.42)],[1,b+.61*An(k+.42),.61*Te(k+.42)],[.48,b+1.28*An(k),1.28*Te(k)],N%2?"#c25a24":"#89341e")}}if(o("tortoise")){l("#754123",-.17,S+.18,0,1.28,.73,.99);for(let N of[-1,1])for(let k=-1;k<=1;k++)u("#cc943d",k*.61-.19,S+.67-.15*k*k,N*.46,.36,.18,.32)}if(o("horse","donkey")&&d($e,[.24,S+.55,0],[1,b+.36,0],.28),o("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let N=y?.22:o("horse","donkey")?.54:S+1.02,k=[];for(let R=0;R<8;R++){let B=o("raccoon")&&R%2?$e:o("fox")&&R>3?an:o("horse","donkey")?M:a,U=o("fox","raccoon")?.21+.21*Te(R*.6):.19,L=R===7?.012:R===6?.12:U;k.push([-1.18-R*.23,S+(N-S)*R/7-.31*Te(R*.5),.17*Te(R*.7),L,L,B])}Bn(c,"x",k,8,a)}}f.add(c.finish(),h[0].finish(),h[1].finish());let p=f.children[0].material.clone();for(let m of f.children)m.material=p;let g=new i;if(e)for(let m of[-1,1])g.tri([0,0,0],[m*.5,.13,-1.2],[m*.32,0,-3.2],"#a9ffff");else for(let m=-1;m<=1;m++){let y=m*.41;g.tri([y-.13,.12,0],[y+.13,.12,0],[y-.35,.48+.17*An(m*3),0],"#ffe39c"),g.part("ball","#fff3c3",y-.35,.5+.17*An(m*3),0,.09,.09,.09)}let x=g.finish();return x.material=x.material.clone(),x.position.y=e?0:o("monitor","tortoise","gecko")?.81:o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,f.add(x),f.userData.base=f.scale.x,f}function U2(i,t,e,n){let s,r=[],a,o=[],f,c,h;function u(g){for(let x of r){t.remove(x),x.children[3]&&(x.children[0].material.dispose(),x.children[3].material.dispose());for(let m of x.children)m.geometry.dispose()}if(s=g,a=null,o=[],r=g?S8[g.fauna||g.culture].split(" ").map((x,m)=>k2(i,x,m===2,h)):[],g){let x=g.cold?"snowhare:fff7ea":g.dry?"sunhare:f6c777":["coral","palm","canal"].includes(g.type)?"shellback:57b7af":["forest","sakura","pine"].includes(g.type)?"redpanda:de5626":["spore","crystal","sky"].includes(g.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let m of[1,.61]){let y=k2(i,x,x.startsWith("glowmoth"),h);y.userData.base*=m,r.push(y)}}g&&r.push(E8(i,g,h));for(let x of r)x.visible=!1,t.add(x)}function l(g,x,m){f=x,c=m;let y=Math.round(x/384)*384,T=Math.round(m/384)*384,v=155,S=!1;for(let M of g.districts){let E=oc(x-M.x,m-M.z);E<v&&(y=M.x,T=M.z,v=E,S=M.kind==="town")}if(!S&&v===155&&(oc(y-x,T-m)>155||g.sites.some(M=>oc(y-M.x,T-M.z)<305))){a="empty",o=[];return}let b=y+","+T;if(b===a)return;a=b,o=[];let w=n.get(g)?.blocks||[];for(let M of[-1,1])for(let[E,I]of[[8,M<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let H=y+E*M,_=T+I;if(coastDistance(g,H,_)<10||w.some(([D,z,V])=>(D-H)**2+(z-_)**2<(V+5.5)**2))continue;let P=e(g,H,_);if(!(Math.abs(P-e(g,H+3,_+3))>1.7||Math.abs(P-e(g,H-3,_-3))>1.7)){o[+(M>0)]=[H,_];break}}o[2]=[y,T,S];let A=g.name.endsWith(" Ring");o[5]=A?[4,g.name==="Heron Ring"?-112:112]:[y,T+(S?31:0)];for(let[M,E]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let I=y+M,H=T+E;if(!(coastDistance(g,I,H)<17||w.some(([_,P,D])=>oc(_-I,P-H)<D+10))&&!(Math.abs(e(g,I+5,H)-e(g,I-5,H))>3)){o[3]=[I,H],o[4]=[I+4,H+2];break}}}let d=0,p;return(g,x,m,y,T=Ka,v="balanced")=>{d+=Math.min(.25,Math.max(0,g-(p??g)))*T.speed,p=g;let S=d,b=x?.culture?x:null;if((b!==s||v!==h)&&(h=v,u(b)),!b)return;let w=m-b.x,A=y-b.y;(!a||oc(f-w,c-A)>12)&&l(b,w,A);for(let M=0;M<r.length;M++){let E=r[M],I=o[M];if(E.visible=!!I,!I)continue;let[H,_]=I,[P,D,z,V]=E.children;if(M===5){let C=S*.55,O=H+2.6*An(C),X=_+8*Te(C),Q=Te(E.userData.beat*S),Z=e(b,O,X)+7.65+1.09*Te(2*C)+.16*Q;E.position.set(b.x+O,Z,b.y+X),E.rotation.set(.19*An(C),Math.atan2(-8*An(C),-2.6*Te(C)),-.095*Te(2*C),"YXZ");let J=Q*(.31+.24*An(1.6*S))-.18;D.rotation.x=J,z.rotation.x=-J,E.scale.setScalar(E.userData.base*(1+.1*T.play));continue}let{dark:N,magic:k,play:R,power:B}=T,U=.5+.5*Te(2*S+M),L=P.material;if(L.color.setRGB(1,1,1).lerp(T.stone,B*.61),L.emissive&&L.emissive.copy(T.glow).multiplyScalar((.018+.058*U)*B),V.visible=B>.07,V.scale.setScalar(B*(.86+.17*U)),V.material.emissive&&V.material.emissive.copy(T.glow).multiplyScalar(.46+.54*U),E.scale.set(1+R*.21,1+N*.41+R*.12*Te(S*6),1+R*.21).multiplyScalar(E.userData.base),M===2||E.name==="glowmoth"){let C=S*.38+b.id+M,O=M>2?4:I[2]?6:22,X=H+O*Te(C),Q=_+(M>2?4:22)*An(C);E.position.set(b.x+X,e(b,X,Q)+(M>2?4:I[2]?10:32)+2*Te(2*C),b.y+Q),E.rotation.set(.16,Math.atan2(22*Te(C),O*An(C)),.04*An(C),"YXZ"),D.rotation.x=Te(7*S)*(.44+.29*An(C*3)),z.rotation.x=-D.rotation.x}else{let C=S*(M?.53:.42)+(M>2?M*.3:M*us)+b.id*.5,O=H+1.84*Te(C),X=_+2.53*An(C),Q=Te(S*(M?6:5)+M);E.position.set(b.x+O,e(b,O,X),b.y+X),E.rotation.y=Math.atan2(2.53*Te(C),1.84*An(C)),E.position.y+=k*(.46+.42*Te(S*3+M))+R*Math.abs(Q)*.74,P.position.y=.056*Q*Q,P.rotation.z=.047*Te(2*C),D.position.x=.18*Q,z.position.x=-D.position.x,D.position.y=.13*Math.max(0,An(S*(M?6:5)+M)),z.position.y=.13*Math.max(0,-An(S*(M?6:5)+M))}}}}var{sin:xe,cos:Es,PI:z2,hypot:ma,atan2:ou}=Math,tn="#ffbd35",$n="#fff5cb",fi="#132039",so="#83ffed",N2="#a52e46",au={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function Kl(i){return Object.keys(au).find(t=>au[t].includes(i.id))}var A8={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function C8(i,t){let e=[];for(let[n,s]of Object.entries(A8))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let f=(25+o*37)%100,[c,h]=a.points[f],u=ma(c,h),l=n==="mermaid"?195:390,d=a.x+c*(1+l/u),p=a.y+h*(1+l/u);if(!(t(d,p).offshore<l*.81||e.some(g=>ma(g.x-d,g.z-p)<900))){e.push({id:r,x:d,z:p,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function ds(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function R8(i,t,e){let n=new qt,s=new i,r=(o,...f)=>s.part("round",o,...f),a=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",f=e===22?"#ecab85":"#88472e",c=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let l=0;l<5;l++)r(o,1.12+l*.33,5.28-l*.66,-.53,.66,.94,.69);s.part("cliff",c,0,3.67,0,1.05,3.4,.86),r(f,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",tn,0,6.63,0,1.28,.22,1.2);for(let l of[-1,1])r(fi,l*.44,5.97,1.21,.16,.232,.093),r($n,l*.42,6.07,1.28,.061,.061,.05),s.part("cone",tn,l*.73,7.2,.57,.21,1.13,.23),s.bar(c,[l*.78,4.7,0],[l*1.43,3.42,.21],.31),s.bar(f,[l*1.43,3.42,.21],[l*1.56,2,.74],.24),r(so,l*.99,5.54,.9,.13,.3,.13);for(let l=-2;l<=2;l++)r(tn,l*.35,4.21+.11*Math.abs(l),.84,.14,.14,.14);s.part("ball",so,0,7.34,.84,.35,.79,.26);for(let l=0;l<7;l++)r(l%2?c:"#36bfc7",-.32*l,2.26-.22*l,.64+l*.68,1.21-l*.12,.81-l*.06,1.04);let h=new i;for(let l of[-1,1])h.tri([-.46,0,0],[l*2.21,1,2.25],[.53,0,.33],so);let u=ds(n,h);u.position.set(-1.94,1,4.6),a.push(l=>u.rotation.x=xe(l*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(tn,o*4,7.7,8.64,2.35,2.57,1.33),r(fi,o*4,7.7,9.81,.83,1.93,.61),r($n,o*4+.29,8.48,10.32,.34,.45,.18);for(let f=0;f<4;f++)r("#fa926c",o*(1.4+f*.97),14-f*.49,6.76,.49,.77,.54);s.part("cone",N2,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let f=new i,c=o*z2/4,h=[0,-4,0];for(let l=1;l<=10;l++){let d=[0,-4+l*2.6,10*xe(l*.33)];f.bar(l%2?N2:"#882957",h,d,3.4-.3*l),f.part("ball","#fa926c",0,d[1],d[2]-3.4+.3*l,1.45-.103*l,1.3-.08*l,.55),h=d}let u=ds(n,f);u.position.set(xe(c)*12,-2,Es(c)*12),a.push(l=>u.rotation.set(.23*xe(.71*l+o),c,.32*Es(.88*l+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let f=new i,c=5.2-o*.19;f.part("round","#186875",0,0,0,c,c,4.2),f.part("ball",so,0,.45,0,c*1.03,c*.8,1.13),f.part("cone",tn,0,c+.9,0,c*.4,4,c*.35);let h=ds(n,f);a.push(u=>h.position.set(4*xe(u+o*.5),13*Math.exp(-o*.3)+4.5*xe(u*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar($n,[o*3,3,-1],[o*6,11,-7],1.12),r(tn,o*4.1,2.24,4.48,1.7,1.4,1.2),r(fi,o*4.2,2.2,5.47,.56,1,.53),r($n,o*4.23,2.56,5.96,.26,.32,.19),s.bar(tn,[o*3,-1,9],[o*12,-3,14],.39),s.bar(tn,[o*12,-3,14],[o*16,0,11],.24);for(let f=0;f<5;f++)s.tri([o*4,2-f,3],[o*4,4-f,-3],[o*(11-f*.4),6-f*2,-5],f%2?so:"#0897a5");for(let f=0;f<4;f++)s.part("cone",$n,o*4,-3,f*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(tn,6*o,4,34,1.55,1.68,1.25),r(fi,6.5*o,4,34.4,1.03,1.39,1.12),r($n,7*o,4.47,35.24,.42,.48,.37);for(let f=0;f<4;f++)r("#91c87c",o*6.4,4.62,31-f*1.7,.62,.56,.92);for(let f=0;f<2;f++)r("#52856c",o*23,0,16-34*f,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let f=xe(o*3)*11,c=Es(o*1.4)*11,h=22+xe(o)*4;s.bar("#815034",[f,12,c],[f+2,h,c],.83);for(let u=0;u<8;u++)s.tri([f+2,h,c],[f+2+7*Es(u*.79),h-1,c+7*xe(u*.79)],[f+2+3*Es(u*.79+.5),h+2,c+3*xe(u*.79+.5)],u%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",f=o?"#315581":"#486780";r(f,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",f,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],f);let c=new i,h=new i;for(let l of[-1,1]){if(s.tri([l*2,0,3],[l*(o?9:6),-.95,-4],[l*2,-1,-3],f),r(o?so:tn,2.27*l,.23,6.39,.49,.55,.55),r(fi,2.4*l,.26,6.47,.41,.45,.46),r($n,2.66*l,.43,6.73,.115,.14,.13),o)for(let d=0;d<7;d++){let p=4-d*1.48,g=1.22+.42*xe(d*1.35),x=3.3*Math.sqrt(1-(p/9.75)**2-(g/3)**2);s.part("ball","#9fdcde",l*x,g,p,.14,.24,.46)}if(c.tri([0,0,1],o?[l*6,0,-3]:[0,l*5,-3],[0,0,-2],f),!o)for(let d=0;d<3;d++)s.bar(fi,[l*3.09,.77,d*.6+1],[l*3,-.76,d*.6+1.3],.095);if(o)for(let d=0;d<11;d++)h.part("ball","#c1faff",l*.025*d*d,1.3*d-.087*d*d,xe(d)*.49,.19+d*.026,.53,.22+d*.04)}let u=ds(n,c);if(u.position.z=-12,a.push(l=>{o?u.rotation.x=.5*xe(l):u.rotation.y=.74*xe(l*2.53)}),o){let l=ds(n,h);l.position.set(0,2.55,3),a.push(d=>l.scale.setScalar(Math.max(.001,1.74*xe(d*.79)-.72))),n.scale.setScalar(2.17)}}return ds(n,s),n.userData.tick=o=>{for(let f of a)f(o)},n}function P8(i,t){let e=new qt,n=new i,s=t==="dragon",r=t==="griffin",a=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",f=a?"#ab76e1":s?tn:$n,c=(p,...g)=>n.part("round",p,...g),h=s?"#f89943":r?"#ffd078":"#ffe0da";if(Bn(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,h),Bn(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),Bn(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,a?"#f7d5cc":o],[0,2.25,5.31,.62,.5,a?"#efb7bd":o],[0,2.25,5.47,.05,.03,a?"#efb7bd":o]],14,r?$n:o),r&&(n.part("ball",tn,0,2.57,4.61,.89,.7,1.17),n.part("cone",tn,0,2.19,5.21,.38,1.22,.43)),a){let p=[];for(let g=0;g<=24;g++){let x=.36*(1-g/24)*(g%4===1?.79:1);p.push([0,3.84+g*.12,3.74+g*.031,x,x,g%4===1?$n:g%4===2?"#e68532":tn])}Bn(n,"y",p,8,tn);for(let g of[-1,1])for(let x=0;x<6;x++){let m=3.88-x*.44,y=2.5-x*.364,T=g*(.66-.035*x);Bn(n,"z",[[0,m-.23,y+.43,.45,.38],[T,m,y,.54,.51],[T*1.36,m-.15,y-.55,.51,.45],[T*1.25,m-.57,y-1.05,.42,.34],[T*.91,m-1.06,y-1.33,.26,.26],[T*.89,m-1.4,y-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][x%3],"#6451b1")}}if(!a)for(let p=0;p<6;p++){let g=3.88-p*.58,x=2.56-p*.39,m=a?["#9f6eff","#44b9ed","#f692bb"][p%3]:s?tn:$n;for(let y of[-1,1]){let T=[0,g,x],v=[y*.9,g-.42,x-.12],S=[y*(s?.15:.83),g+(s?.95:-.78),x-(s?1.37:1.83)];n.tri(T,v,S,m),n.tri(v,S,[y*.57,g-1,x+.13],a?"#7249bd":s?"#d84a2b":"#efa951")}}let u=[];for(let p of[-1,1]){if(c(fi,p*.95,3.1,3.83,.26,.37,.29),c(a?"#2094be":tn,p*1.03,3.04,3.93,.194,.272,.211),c(fi,p*1.07,3.12,3.98,.141,.213,.17),c("#ffffff",p*1.137,3.22,4.103,.079,.093,.073),n.tri([p*.67,3.39,4.28],[p*1.21,3.41,3.61],[p*1.36,s?3.88:3.59,3.4],fi),!r){c(fi,p*.43,2.49,5.34,.092,.089,.115);for(let g=0;g<3;g++)n.part("ball",s?tn:so,p*1.097,2.66+.096*g,3.38-.24*g,.073,.087,.105)}if(s){Ul(n,p,0,0,!0,$n,tn);for(let g=0;g<4;g++)n.tri([p*.93,3-g*.36,2.94],[p*.83,3.56-g*.36,2.16],[p*2.43,3.94-g*.69,1.48],g%2?tn:"#e55736")}Bn(n,"y",[[p*.67,3.49,2.64,.4,.45],[p*.72,4,2.68,.39,.29],[p*.88,4.64,2.61,.22,.21],[p*.99,4.98,2.58,.01,.01]],8,s?$n:o),n.tri([p*.56,3.94,2.98],[p*.94,3.93,2.97],[p*.942,4.78,2.75],s?fi:"#ef9a90");for(let g=0;g<2;g++){let x=new i,m=s?fi:tn;Bn(x,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,g?-.13:.21,.51,.68],[0,-1.16,g?-.11:.33,.396,.44],[0,-1.7,g?.09:-.24,.289,.36],[0,-1.91,g?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,f],[0,-2.94,.048,.33,.33,h],[0,-3.1,.16,.392,.43,m],[0,-3.37,.24,.44,.57,m],[0,-3.38,.23,.02,.02,m]],9,o);let y=ds(e,x);y.position.set(p*.84,-.4,g?1.94:-1.96),u.push(T=>y.rotation.x=a?p*(g?1:-1)*.36*xe(T*3):.91+.12*xe(T*2+g))}if(!a){let g=new i;for(let m=0;m<9;m++){let y=w=>[p*(4+7*xe(w*.26)),1.52*xe(w*.48),3-w*.95],T=w=>[0,0,1.6-.42*w],v=y(m),S=y(m+1);g.tri(T(m),v,T(m+1),o),g.tri(T(m+1),v,S,s?"#da5242":"#90432c"),g.tri(v,[v[0]+p*1.22,v[1]-.15,v[2]-1.17],S,r?$n:tn);let b=[p*3.96,.49,1.17];if(r){let w=[v[0]+p*.91,v[1]-.02,v[2]-.74];g.tri(b,v,w,"#e59a46"),g.tri(b,w,S,m%2?$n:"#ffd99a")}else g.tri(T(m),[v[0]*.72,v[1]*.72+.04,v[2]*.72],T(m+1),"#ee6d35");m%2===0&&g.bar(s?fi:tn,T(m),v,.094)}let x=ds(e,g);x.position.y=.84,u.push(m=>x.rotation.z=p*(.22+.6*xe(m*(s?1.8:2.7))))}}let l=new i;if(a)for(let p=-1;p<=1;p++){let g=.41*p;Bn(l,"y",[[0,.78,0,.36,.43],[g,.57,-.63,.44,.49],[1.4*g,.15,-1.04,.46,.56],[1.56*g,-.74,-1.37,.46,.6],[1.45*g,-1.6,-1.41,.43,.56],[g,-2.18,-1.71,.36,.514],[g,-2.55,-2.22,.26,.33],[1.5*g,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][p+1])}else for(let p=0;p<(s?12:6);p++){let g=.85-p*(s?.052:.09);l.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][p%3]:o,0,a?-p*.51:.19*p,-p*(a?.27:.78),g,g,.98),s&&l.part("cone",tn,0,.19*p+g,-p*.78,.47,1.42,.47)}let d=ds(e,l);return d.position.z=-2.46,ds(e,n),e.userData.tick=p=>{d.rotation.y=.36*xe(p*1.86);for(let g of u)g(p)},e}function I8(i,t){let e=[];for(let s=0;s<14;s++){let r=new qt;for(let a of[-1,1]){let o=new t;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?fi:$n),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],fi),ds(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let f=(s+n)/34,c=Math.floor(f),h=f-c,u=xe(c*517+n)*z2,l=Es(u),d=xe(u),p=7+Math.floor(8*(.5+.499*xe(c*183+n)));for(let[g,x]of e.entries()){if(x.visible=g<p&&h<.39,!x.visible)continue;let m=(h-.19)*1570-6*g,y=(g%2?1:-1)*(3+g*3)+xe(c+n)*60;x.position.set(r+l*m-d*y,a+36+xe(g*4.2)*6+1.37*xe(s+g),o+d*m+l*y),x.rotation.y=ou(l,d),x.children[0].rotation.z=.66*xe(s*10+g),x.children[1].rotation.z=-x.children[0].rotation.z}}}function F2(i,t,e,n,s){let r=C8(n,s),a=I8(i,t),o=new Map;function f(d,p=0){let g=d==="mermaid"?d+p:d;if(!o.has(g)){let m=d in au?P8(t,d):R8(t,d,p);i.add(m),o.set(g,m)}let x=o.get(g);return x.visible=!0,x}let c,h;function u(d,p){let g=Math.floor(d/1500),x=Math.floor(p/1500),m=Math.imul(g,73856093)^Math.imul(x,19349663);if(m!==c){c=m,h=null;let y=Math.abs(Math.sin(m*1e-4)*12345)%1,T=g*1500+750,v=x*1500+750;y<.36&&s(T,v).offshore>480&&!r.some(S=>ma(T-S.x,v-S.z)<1100)&&(h={kind:y<.16?"shark":y<.26?"whale":y<.3?"kraken":y<.34?"serpent":"isleback",x:T,z:v,size:.72+Math.abs(m)%10*.074})}return r.find(y=>ma(y.x-d,y.z-p)<580)||h}function l(d,p,g,x,m){a(d,g,x,m);for(let A of o.values())A.visible=!1;if(p?.culture){let A=Kl(p);if(!A)return;let M=p.sites.find(k=>k.kind==="town"&&ma(k.x+p.x-g,k.z+p.y-m)<252);if(!M)return;let E=f(A),I=A==="unicorn",H=A==="dragon",_=d*(I?.39:H?.18:.26)+(I?-.71:p.id*.07),P=I?3.2:H?64:52,D=I?9:38,z=M.x+P*xe(_),V=M.z+(I?20:-22)+D*Es(_),N=I?1.04:H?2.37:1.74;E.scale.setScalar(N),E.position.set(p.x+z,e(p,z,V)+(I?3.87:H?58+6*xe(_*2):49+4*xe(_*2)),p.y+V),E.rotation.set(0,ou(P*Es(_),-D*xe(_)),I?0:-.2,"YXZ"),E.userData.tick(d);return}if(p)return;let y=u(g,m);if(!y)return;let T=ma(y.x-g,y.z-m);if(T>560)return;let{kind:v,size:S}=y,b=f(v,y.id),w=d*(v==="shark"?.34:.13);if(v==="mermaid")b.position.set(y.x,.19*xe(d*1.72),y.z),b.rotation.y=.25*xe(d*.71);else{let A=v==="shark"||v==="whale"||v==="serpent";b.scale.setScalar(S*(v==="whale"?2.17:1));let M=A?31*xe(w):0,E=A?12*Es(w):0;b.position.set(y.x+M,(v==="shark"?-1.45:0)+S*.92*xe(d*1.14)-Math.max(0,T-410)*.35,y.z+E),b.rotation.y=A?ou(31*Es(w),-12*xe(w)):.29*xe(d*.44)}b.userData.tick(d)}return l.sites=r,l}var{sin:Ui,cos:ps,hypot:L8,PI:O2}=Math;function B2(i,t,e){function n(y){let T=new t,v=y?"#172238":"#407599",S="#e1fdff";T.part("round",v,0,0,0,1.12,1,3),T.part("round",S,0,-.41,.55,.92,.67,2.43),y||T.part("ball",v,0,-.17,2.99,.49,.29,.86),T.part("ball",v,0,0,-2.47,.59,.48,1.85),T.tri([0,.9,.55],[0,y?3:1.87,-1.14],[0,.71,-1.28],v);for(let b of[-1,1])T.tri([0,0,-3],[b*1.74,0,-4.3],[0,0,-4.14],v),T.tri([b*.8,0,1.1],[b*2,-.65,-.67],[b*.9,-.47,-.47],v),T.part("ball",y?S:"#142336",b*.87,.16,1.77,.105,y?.27:.09,y?.53:.13);return T.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let y of[-1,1])r.tri([0,0,.45],[y*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,y*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),f=new t;f.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let y of[-1,1]){for(let T=-1;T<=1;T++)f.bar("#cd361c",[y*.42,.34,T*.24],[y*1.22,0,T*.53],.094);f.part("ball","#ff7431",y*.81,.61,.64,.32,.31,.35),f.part("ball","#2f1e28",y*.25,.74,.31,.11,.15,.11)}let c=f.finish();function h(y){let T=new qt,v=["#ff9930","#66edf7","#36253c"][y];for(let S of[-1,1]){let b=new t,w=[.66,.98,1.67][y];b.tri([0,0,.34],[S*w,0,.64],[S*w*.7,0,-.22],v),b.tri([0,0,.36],[S*w*.71,0,-.22],[0,0,-.62],v),b.tri([0,0,.34],[S*w,0,.64],[S*w*.92,0,.83],y===1?"#dafefe":"#372036"),b.part("ball","#272535",0,0,0,.08,.09,y===1?.81:.44),T.add(b.finish())}return T}let u=[h(0),h(1),h(2)],l=[...s,...o,c,...u];for(let y of l)i.add(y),y.visible=!1;let d,p,g,x,m;return(y,T,v,S,b,w,A)=>{for(let N of l)N.visible=!1;if(T?.type==="ridge")return;let M=L8(v-d,S-p);if((T!==g||d===void 0||M>(T?48:168))&&(m=y,d=v,p=S,g=T,x=w),!T){if(A<220)return;let N=7*Math.max(0,1-(y-m)*2,((M||0)-96)/60),k=ps(d*8e-4+p*4e-4)>.32;for(let[R,B]of o.entries()){let U=(y+d*.003+p*.005+100)%8.3-R*.107;if(U>1.28||U<0)continue;let L=23+9*U+R*.8,C=9+6*Ui(R*2.3),O=9.6*U*(1.28-U)-.37-N;B.visible=O>-.64,B.position.set(d+L*ps(x)-C*Ui(x),O,p+L*Ui(x)+C*ps(x)),B.rotation.set(-Math.atan2(9.6*(1.28-2*U),9),O2/2-x,0,"YXZ")}for(let R=0;R<3;R++){if(R===2?!k:R<2&&k)continue;let B=s[R],U=y*(R===2?.64:1.34)+R*.49,L=34+25*Ui(U*.51)+R*5,C=18*ps(U*.51)-R*7,O=Ui(U)*(R===2?2.7:3.64)-N;O<-.95||(B.position.set(d+L*ps(x)-C*Ui(x),O,p+L*Ui(x)+C*ps(x)),B.rotation.set(-.55*ps(U),O2/2-x+Math.atan2(18*Ui(U*.51),25*ps(U*.51)),0,"YXZ"),B.visible=!0)}return}let E=d-T.x,I=p-T.y;if(coastDistance(T,E,I)<36){let N=E+5*ps(y*.81),k=I+5*Ui(y*.63);coastDistance(T,N,k)>2&&!quay(T,N,k)&&!T.cold&&(c.visible=!0,c.position.set(T.x+N,e(T,N,k),T.y+k));return}if(T.cold)return;let _=b>.47?2:T.wet?1:0,P=y*(_===2?1.28:.71),D=u[_],z=E+10*Ui(P),V=I+7*ps(P*.71);D.position.set(T.x+z,e(T,z,V)+(_===2?11:2.5)+Ui(P*2),T.y+V),D.visible=!0,D.rotation.y=Math.atan2(10*ps(P),-4.97*Ui(P*.71)),D.children[0].rotation.z=.83*Ui(y*(_===1?36:13)),D.children[1].rotation.z=-D.children[0].rotation.z}}function V2(i,t,e,n,s,r,a,o){let{x:f,z:c}=e,h=e.kind==="capital",u=["forest","pine","snow","crystal"].includes(t.type),l=["han","edo"].includes(t.culture),d=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[p,g,x,m,y]=ls(t),T="#ffbd40",v="#774434",S="#384157",b=(D,z)=>n(f+D,c+z),w=(D,z,V,N,k,R,B)=>i.part("box",D,f+z,V,c+N,k,R,B),A=(D,z,V)=>i.blocks.push([f+D,c+z,V]),M=(D,z,V,N,k,R)=>i.part("cylinder",D,f+z,V,c+N,k,R,k);function E(D,z,V){M(v,D,z+5,V,.28,12),i.tri([f+D,z+11,c+V],[f+D+11,z+9,c+V+2],[f+D,z+5,c+V],"#e43528")}if(e.kind==="port"){a(i,t,f,c,n,s,r),r&&o(i,f,c,n,t);let D=e.shore-c,z=e.sign;w(v,0,1.85,D+26*z,14,1,100);for(let V=-24;V<76;V+=2){let N=D+z*V;if(r&&w(V%4?"#ba814c":"#cf9359",0,2.39,N+1*z,14,.12,1.92),V%12===0)for(let k of[-1,1])M(v,6.8*k,0,N,.73,8),r&&M("#f7d392",6.8*k,3.4,N,.81,.72)}for(let V of[-1,1]){let N=V*24,k=z*86,R=b(N,k);ai(i,t,f+N,R,c+k,-V*Math.PI/2,1.08,r,!1,"shed"),A(N,k,12);for(let B=0;B<4;B++){let U=V*(12+5*(B%2)),L=(101+5*Math.floor(B/2))*z;w("#ce8842",U,b(U,L)+1.8,L,4,4,4),w(v,U,b(U,L)+2,L,4.2,.5,4.2)}E(V*6,4,D+z*72)}return}if(e.kind==="farm"){let D=b(0,-45);if(ai(i,t,f,D,c-45,0,1.36,r,!1,"shed"),A(0,-45,17),t.alien){for(let z of[-39,39])for(let V of[-9,26])ai(i,t,f+z,b(z,V),c+V,-Math.sign(z)*Math.PI/2,.92,r,!1,"shed"),A(z,V,11);return}for(let z of[-1,1]){for(let V=0;V<5;V++){let N=z*(17+V*13);w(u?"#935933":"#ae733f",N,b(N,23)+.08,23,11,.3,96);for(let k=0;k<7;k++){let R=k*14-20,B=b(N,R);if(M(v,N,B+3,R,.85,8),i.part(u?"cone":"ball",u?"#235b49":t.dry?"#71973a":"#5f9c31",f+N,B+8,c+R,5,u?17:5,5),r&&!u)for(let U=-1;U<=1;U++)i.part("ball","#ff7531",f+N+U*2,B+7,c+R+4,.88,.88,.88)}}for(let V of[1,3])w(v,z*44,b(0,75)+V,75,68,.5,.7);for(let V=0;V<=6;V++)w(v,z*(10+V*11),b(0,75)+1.9,75,1,4,1)}return}let I=b(0,0);function H(D,z,V,N){let k=b(D,z);if(M(p,D,k+V/2-2,z,N,V+5),A(D,z,N+.7),M(g,D,k+V,z,N*1.1,3),i.part(d?"round":l?"roof":"cone",x,f+D,k+V+(d?2:N),c+z,N*1.29,N*(d?1.22:2.3),N*1.29),r)for(let R=0;R<8;R++){let B=R*Math.PI/4;i.part("box",S,f+D+Math.sin(B)*N,k+V-7,c+z+Math.cos(B)*N,1.7,6,.75,B)}E(D,k+V+N*(d?1.18:1.88),z)}let _=h?-104:-30,P=h?2.5:1.82;if(ai(i,t,f,b(0,_),c+_,0,P,r,!0),A(0,_,P*10.5),h){for(let D of[-1,1])H(D*43,_,46,11);for(let D of[-1,1]){for(let z of[-24,104]){let V=D*98;a(i,t,f+V,c+z,n,s,r),r&&o(i,f+V,c+z,n,t)}w(p,D*187,I+12,0,8,25,374),w(p,D*100,I+12,187,174,25,8),w(p,D*94,I+12,-187,188,25,8);for(let z=-180;z<=180;z+=8)if(A(D*187,z,6),A(z,-187,6),Math.abs(z)>13&&A(z,187,6),w(g,D*187,I+26,z,9,5,4),D>0)for(let V of[-187,187])w(g,z,I+26,V,4,5,9);for(let z of[-187,187])H(D*187,z,42,13);H(D*22,187,39,12)}if(r)for(let D of[-1,1]){for(let z of[4,21,23])w(g,D*105,I+z,191.1,153,z===21?.64:1.31,.94),w(g,D*191.1,I+z,0,.94,z===21?.64:1.31,362);for(let z=0;z<4;z++){let V=D*(48+z*36);w(g,V,I+10,191,4.7,26,3.5),w(x,V,I+22,191,6,1.38,4.52),w(m,V,I+16,192.95,2.76,9,.46),i.tri([f+V-1.38,I+11.5,c+193.2],[f+V,I+8.44,c+193.2],[f+V+1.38,I+11.5,c+193.2],m);for(let N of[-1,1])i.tri([f+V,I+18,c+193.4],[f+V+N,I+15,c+193.4],[f+V,I+12,c+193.4],N>0?T:y)}}w(m,0,I+24,187,33,14,10),w(T,0,I+25,192,6,7,1)}else for(let D of[-1,1])for(let z=0;z<6;z++){let V=D*26,N=z*12+6;w("#316538",V,b(V,N)+1.6,N,6,3.5,12),i.part("ball","#639642",f+V,b(V,N)+4,c+N,3,4,3)}}function t1(i,t,e,n,s,r,a){let[o,f,c,h,u]=ls(t),l=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),d=[];for(let y of[-1,1])for(let T of[-1,1])d.push([y*24,T*24,T>0?Math.PI:0]),(!l||y===T)&&d.push([y*51,T*(22+4*r()),T>0?Math.PI:0]),!l&&r()>.28&&d.push([y*(22+4*r()),T*51,-y*Math.PI/2]);let p=t.sites.find(y=>y.x===e&&y.z===n&&["port","town"].includes(y.kind)),g=H2(t);if(p)D8(i,t,e,n,s,a,p);else if(g>.42)for(let y of[-1,1])for(let T of[-1,1]){let v=e+y*50,S=n+T*49;(g>.79||y===T)&&roadDistance(t,v,S)>16&&coastDistance(t,v,S)>30&&d.push([y*50,T*49,T>0?Math.PI:0])}let x=(t.style+Math.floor(r()*d.length))%d.length;for(let[y,[T,v,S]]of d.entries()){let b=e+T,w=n+v,A=y===x?1.05:.87+.13*r();ai(i,t,b,s(b,w),w,S,A,a,y===x),i.blocks.push([b,w,A*10.6+.6])}if(!a)return;let m=Mr(t)==="giant"?6:0;p?.kind==="town"&&t.alien&&Qd(i,t,e,n+45,s),p&&f2(i,t,e,n,s,l);for(let y of[-1,1]){let T=n+y*35,v=s(e,T);for(let b of[-1,1]){let w=e+13*b,A=s(w,T);i.part("cylinder",f,w,A+7+m/2,T,.45,16+m,.45),i.part("ball",u,w,A+15+m,T,.9,1.41,.9),i.part("roof",c,w,A+16.5+m,T,1.72,1.5,1.72),i.blocks.push([w,T,1.25])}if(l||t.alien)continue;let S=(b,w=0)=>[e-13+b*26,v+14+m-7*b*(1-b)-w,T+.18*w];for(let b=0;b<10;b++)i.bar(f,S(b/10),S((b+1)/10),.1),i.tri(S((b+.1)/10),S((b+.9)/10),S((b+.5)/10,2.7),[h,o,u][b%3])}}function H2(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function D8(i,t,e,n,s,r,a){let o=a.kind==="town",f=H2(t),c=Math.round((o?32:17)*f),h=[];for(let p of[1,-1])for(let g of[-1,1])h.push([51*p,51*g,g>0?Math.PI:0]);for(let p=0;p<(o?3:2);p++){let g=78+p*26;for(let x of[0,1])for(let m of[-1,1])for(let y of[-1,1])!o&&x===1||h.push(x?[y*24,m*g,y*-Math.PI/2]:[m*g,y*24,y>0?Math.PI:0])}if(o)for(let p of[78,104,130])for(let g of[-1,1])for(let x of[-1,1])h.push([g*p,x*51,x>0?Math.PI:0],[x*51,g*p,-x*Math.PI/2]);let u=0,l=[0,0,0,0],d=new Map;for(let[p,g,x]of h){if(u>=c)break;let m=e+p,y=n+g;if(coastDistance(t,m,y)<32||roadDistance(t,m,y)<17||t.sites.some(w=>w!==a&&Math.hypot(m-w.x,y-w.z)<(w.kind==="capital"?294:180)))continue;let T=s(m,y);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([w,A])=>Math.abs(T-s(m+w,y+A))>2.7))continue;let v=.81+.12*Math.abs(Math.sin(m*71+y));ai(i,t,m,T,y,x,v,r),i.blocks.push([m,y,10.6*v+.6]),u++;let S=Math.abs(p)>Math.abs(g)?p:g,b=(S===p?0:2)+(S>0?1:0);if(l[b]=Math.max(l[b],Math.abs(S)),r&&Math.min(Math.abs(p),Math.abs(g))===51){let w=Math.abs(p)>=Math.abs(g)?0:1,A=w+","+Math.sign(p)+","+Math.sign(g),M=w?g:p;d.set(A,{axis:w,along:M,side:Math.sign(w?p:g)})}}for(let{axis:p,along:g,side:x}of d.values()){let m=(y,T)=>{let v=Math.sign(g)*y,S=x*37.5+T,b=e+(p?S:v),w=n+(p?v:S);return[b,s(b,w)+.17,w]};for(let y=5;y<Math.abs(g);y+=4){let T=m(y,-1.8),v=m(y,1.8),S=m(y+4,1.8),b=m(y+4,-1.8);i.tri(T,v,S,"#ab885f"),i.tri(T,S,b,"#ab885f")}}r&&l.forEach((p,g)=>{let x=(m,y)=>{let T=g%2?m:-m,v=e+(g<2?T:y),S=n+(g<2?y:T);return[v,s(v,S)+.14,S]};for(let m=65;m<p;m+=4){let y=x(m,-5),T=x(m,5),v=x(m+4,5),S=x(m+4,-5),b=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(y,T,v,b),i.tri(v,S,y,b)}})}function G2(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[a,o,f,c,h]=ls(t);for(let u=0;u<e.n;u++)for(let l of[-1,1]){let[d,p]=e.point(36+u*e.step,l*22),g=.78+.12*Math.abs(Math.sin(d+p));if(ai(i,t,d,n(d,p),p,r-l*Math.PI/2,g,s,u===e.n-1&&l===1),i.blocks.push([d,p,10.6*g+.6]),!s)continue;let x=36+u*e.step,m=(b,w)=>{let[A,M]=e.point(x+b,l*w);return[A,n(A,M)+.13,M]},y=m(-2,4),T=m(2,4),v=m(2,16),S=m(-2,16);if(i.tri(y,T,v,"#b79064"),i.tri(y,v,S,"#b79064"),u===0||u===e.n-1){let[b,w,A]=m(-7,8);i.part("cylinder",o,b,w+3,A,.22,6,.22),i.part("ball",h,b,w+6,A,.81,1,.81),i.part("roof",f,b,w+7,A,1,.7,1)}}}function W2(i,t,e,n,s,r,a,o){let{sin:f,cos:c,PI:h,max:u,min:l}=Math,d=2*h,p=s(e,n),g="#f4b23c",x="#ffe985",m="#a05b33",y="#ffeecc",T="#233856",v="#1e8a97",[S,b,w]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[T,v,"#f97889"],A=(R,B,U)=>[e+R,p+B,n+U],M=(R,B,U,L,C,O,X,Q,Z=0)=>i.part(R,B,...A(U,L,C),O,X,Q,Z),E=(R,B,U)=>i.blocks.push([e+R,n+B,U]),I=(R,B)=>s(e+R,n+B)-p,H=(R,B,U,L,C,O=C,X=C)=>M(a?"round":"ball",R,B,U,L,C,O,X),_=(R,B,U,L=3)=>M("cylinder",R,0,B,0,U,L,U),P=(R,B,U,L,C,O,X,Q=0)=>M("box",R,B,U,L,C,O,X,Q),D=(R,B,U,L)=>i.bar(R,A(...B),A(...U),L),z=(R,B,U,L)=>i.tri(A(...B),A(...U),A(...L),R);function V(R,B,U,L,C){let O=l(I(B,U)-6,L-3);M("cliff",R,B,(L+O)/2,U,C,L-O,C),E(B,U,C+.9)}function N(R,B,U,L,C=0,O=0,X=0,Q=d){let Z=a?32:12,J=a?6:3;function F($,j){let q=X+(Q-X)*$/Z,W=d*j/J,ot=U+L*c(W),ft=c(q)*ot,nt=f(q)*ot,et=f(W)*L,rt=nt*c(O)-et*f(O),K=nt*f(O)+et*c(O);return[ft*c(C)-K*f(C),B+rt,ft*f(C)+K*c(C)]}for(let $=0;$<Z;$++)for(let j=0;j<J;j++){let q=F($,j),W=F($+1,j+1);z(R,q,F($,j+1),W),z(R,q,W,F($+1,j))}}function k(R,B,U,L,C,O,X){z(O,R,B,C),z(O,B,L,C),z(X,R,C,U),z(X,C,L,U)}switch(o){case"orrery":{V(S,0,0,25,19),_(g,24,20),_(v,29,14,7),H(x,0,82,0,18);for(let R=0;R<3;R++){let B=30+11*R,U=.5*R+.07*t.style,L=R===1?-.8:.39+R*.42;if(N(R===1?b:g,82,B,1.8,U,L),H(R===2?w:b,B*c(U),82,B*f(U),5+R),a){H(y,-B*c(U),82,-B*f(U),3);for(let C=0;C<12;C++){let O=C*d/12;M("ball",R===0?x:g,c(O)*B*c(U)-f(O)*B*f(L)*f(U),82+f(O)*B*c(L),c(O)*B*f(U)+f(O)*B*f(L)*c(U),2,2,2)}}}if(a)for(let R=0;R<8;R++){let B=c(R*h/4)*46,U=f(R*h/4)*46;V(S,B,U,18,4),M("cone",g,B,24,U,5,14,5),H(x,B,32,U,1.8)}break}case"fossil":{for(let R=0;R<8;R++){let B=-49+13*R,U=f(R*.65)*7,L=.68+.44*f(R*.45),C=I(U,B);H(y,U,C+36*L,B,5*L,5*L,10);for(let O of[-1,1]){let X=U+22*O*L,Q=I(X,B);E(X,B,3.1);let Z=[X,Q-3,B],J=[U+O*28*L,C+21*L,B],F=[U,C+36*L,B];a?(D("#e9cd9d",Z,J,2.65*L),D(y,J,F,3.3*L),M("ball",y,...J,4*L,4*L,4*L),M("cone",y,U+4*O,C+42*L,B,3,15*L,3)):(z(y,Z,J,[X-5*O,C+19*L,B+3]),z(y,J,F,[X-5*O,C+19*L,B+3]))}}H(y,-5,25,52,20,19,17),H("#dbb980",-5,16,64,11,9,13),E(-5,55,17);for(let R of[-1,1])if(H(T,-5+R*10,26,64,6,7,6),D(y,[-5+11*R,35,49],[-5+19*R,62,29],4.5),a)for(let B=0;B<5;B++)M("cone",y,-5+9*R,10,52+B*4,2,9,2);break}case"falls":{let R=["#445c74","#617f83","#526573"];for(let B=-3;B<=3;B++){let U=B*17,L=-30+B*B*3,C=108-B*B*8+f(B*4)*10;if(V(R[(B+3)%3],U,L,C,19),M("cliff","#69af47",U,C,L,16,5,15),a)for(let O=0;O<7;O++){let X=O*d/7,Q=U+12*c(X),Z=L+12*f(X);M("ball",O%2?"#408146":"#91c940",Q,C+3,Z,6,6,6),B&&D("#377c4a",[Q,C,Z],[Q+2,C-23*r(),Z+5],1)}}for(let[B,U,L]of[[109,-14,8],[69,-1,15],[34,10,20]]){let C=B>90?68:B>40?33:2;if(C>2&&(P("#416273",0,C/2,U-4,L*2+11,C,28),E(0,U,15)),P("#4bbad8",0,(B+C)/2,U,L*2,B-C,6),a)for(let O=-5;O<=5;O++){let X=O*L*.2;P(O%2?"#85ecfa":"#b9fbff",X,(B+C)/2,U+3.2,.5+r(),B-C,.8),M("ball","#e4ffff",X,C+1,U+5,4,r()*6+1,5)}}M("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let R of[-1,1])if(V(S,18*R,0,28,11),D(g,[R*18,21,0],[R*48,81,0],6),D(x,[R*48,81,0],[R*30,108,0],5),H(b,R*30,108,0,8),a)for(let B=1;B<7;B++){let U=35+B*7,L=R*(25+B*3.5);k([L,U,0],[L+10*R,U+14,1],[L+7*R,U,0],[L+18*R,U+20,0],[L+9*R,U+6,3],y,w)}if(P(m,0,86,0,88,5,6),P(g,0,22,0,47,10,11),a)for(let R=-8;R<=8;R++){let B=R*4;D(x,[B,22+u(0,Math.abs(B)-17)*2,0],[B,89,0],.44),M("ball",b,B,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let R=o==="icegate",B=R?"#70bfdc":"#cea279",U=R?"#d5ffff":"#f9dca1";N(B,40,39,7,0,0,0,h),N(U,40,45,2,0,0,0,h);for(let L of[-1,1])if(V(B,39*L,0,43,10),P(U,39*L,40,0,22,5,23),V(B,58*L,-14,60,8),M("cone",U,58*L,77,-14,9,35,9),a)for(let C=0;C<7;C++){let O=L*(24+C*5),X=15+C*3,Q=I(O,X)+8+r()*37;V(B,O,X,Q,4),M(R?"cone":"box",U,O,Q+2,X,7,R?25:5,7),R||M("ball","#699755",O,Q+6,X,5,2,5)}if(R){N("#affaff",49,16,1.6);for(let L=0;L<6;L++)D(y,[0,49,0],[c(L*h/3)*19,49+f(L*h/3)*19,0],1.4)}else if(H(x,0,80,0,10),N(g,80,15,2),a)for(let L=0;L<11;L++){let C=L*h/10;D(g,[c(C)*16,80+f(C)*16,0],[c(C)*28,80+f(C)*28,0],1.6)}break}case"orchid":case"lotus":{let R=o==="orchid",B=R?88:24;V("#317953",0,0,B,R?7:13);for(let U=0;U<18;U++){let L=U*2.4,C=U%3,O=63-C*15,X=B-16+C*9,Q=(Z,J,F)=>[Z*c(L+F),J,Z*f(L+F)];if(k([0,X,0],Q(O*.66,X+10,-.48),Q(O*.66,X+10,.48),Q(O,X+18+C*11,0),Q(O*.64,X+3,0),C===0?"#429b69":w,C===0?"#207052":C===1?"#d24b86":y),a&&C!==0){let Z=Q(12+r()*9,B+20+r()*14,0);D(g,[0,B,0],Z,.82),H(x,...Z,2.6)}if(R&&C===0){let Z=Q(45,X+10,0),J=Q(45,X-23,0);D("#68a558",Z,J,.9),H(b,...J,4,8,4)}}H(g,0,B+5,0,15,12,15),H(x,0,B+23,0,9,14,9);break}case"windmill":{V(y,0,0,72,21),_(S,71,21),M("cone",b,0,84,0,22,28,22),_(g,46,23,4),H(g,0,99,0,3),H(m,0,62,22,6);let R=i.rotor=new i.constructor;for(let B=0;B<4;B++){let U=B*h/2+.4+t.style*.22,L=(C,O)=>[C*c(U)-O*f(U),C*f(U)+O*c(U),0];R.bar(m,L(1,0),L(52,0),1.6);for(let C=0;C<6;C++){let O=10+7*C,X=C===4?w:y;R.tri(L(O,0),L(O+7,0),L(O,12),X),R.tri(L(O+7,0),L(O+7,12),L(O,12),X),a&&R.bar(g,L(O,0),L(O,12),.4)}}if(a)for(let B=0;B<16;B++){let U=B*h/8;P(S,f(U)*18,56,c(U)*18,4,7,1,U),P(x,f(U)*18.6,56,c(U)*18.6,2,5,1,U),M("cylinder",m,f(U)*22,49,c(U)*22,.52,6,.52)}break}case"forge":{V("#582c3a",0,0,32,28),_("#fa5825",32,29),P(T,0,42,0,61,18,29),P("#713944",0,51,0,65,3,32);for(let R of[-1,1])z(T,[30*R,35,15],[30*R,52,15],[54*R,52,0]),z(T,[30*R,35,-15],[30*R,52,-15],[54*R,52,0]),z("#fb8447",[30*R,52,15],[30*R,52,-15],[54*R,52,0]),V("#532b3e",R*43,-22,68,11),M("cone","#ff6c24",43*R,83,-22,8,38,8);if(P("#441c36",0,71,0,26,28,27),P(g,0,72,0,28,9,29),D(m,[0,77,0],[45,119,0],5),H(g,45,119,0,7),a)for(let R=0;R<42;R++){let B=r()*d,U=23+r()*32;M("ball",R%2?x:"#ff6827",c(B)*U,30+r()*47,f(B)*U,1.5,2.4,1.5)}break}case"nautilus":{V("#ed8564",0,0,27,21);let R=a?56:19;for(let B=0;B<R;B++){let U=B/R,L=-U*2.22*d,C=6+42*U*U,O=6+19*U,X=c(L)*C,Q=54+f(L)*C;H(B%2?y:w,X,Q,0,O,O,O*1.19),a&&B%4===0&&D(g,[X,Q,0],[X+c(L)*O*1.4,Q+f(L)*O*1.4,0],2)}if(H("#dcffff",0,54,14,10),a)for(let B=0;B<14;B++){let U=B*d/14,L=c(U)*43,C=f(U)*31;H(B%2?b:"#ffa080",L,I(L,C)+1,C,6,6+r()*11,5)}break}case"kites":{for(let R=-1;R<=1;R++){let B=R*19,U=R*33,L=115-R*R*37+R*7,C=R===0?w:R===1?b:v;V(m,B-21,U,L,2.6),H(g,B-21,L,U,4),H(C,B+9,L-8,U,24,11,10);for(let O of[-1,1])if(z(C,[B+20,L-8,U],[B+49,L-8+O*18,U],[B+39,L-8,U+3]),z(g,[B+6,L-8,U+O*7],[B+18,L-11,U+O*6],[B+24,L-16,U+O*18]),H(y,B-4,L-6,U+O*8,4),H(T,B-5,L-6,U+O*10,2.5),a)for(let X=0;X<5;X++)D(X%2?y:g,[B+7+X*4,L-2,U+O*6],[B+4+X*4,L-9,U+O*9],1);a&&D(g,[B-21,L,U],[B-14,L-8,U],.7)}break}case"hourglass":{V(S,0,0,12,33),_(g,13,36),_(S,100,36,7),_(g,96,36);let R=a?30:10;for(let B=0;B<R;B++){let U=B*d/R,L=(B+1)*d/R;z(B%2?"#ffbe53":x,[0,51,0],[c(U)*26,94,f(U)*26],[c(L)*26,94,f(L)*26]),a&&M("ball",g,c(U)*32,104,f(U)*32,2,4,2)}M("cone",g,0,27,0,27,30,27),D(x,[0,37,0],[0,56,0],1.5);for(let B=0;B<6;B++){let U=B*d/6;D(m,[c(U)*31,12,f(U)*31],[c(U)*31,102,f(U)*31],3.5),H(b,c(U)*31,108,f(U)*31,5)}M("cone",S,0,110,0,25,15,25),H(x,0,120,0,5);break}case"moth":{V(S,0,0,44,9),H(T,0,62,0,7,29,7),H(g,0,87,0,9);for(let R of[-1,1]){D(g,[0,85,0],[R*16,109,0],1.3),H(x,R*16,109,0,3);for(let B of[-1,1]){let U=(C,O,X)=>[R*C,66+B*O,X],L=51+17*B;if(k(U(0,0,0),U(25,55,-5),U(L,6,-7),U(L,49,-15),U(L*.66,20,9),S,b),k(U(8,5,2),U(27,43,1),U(L-8,10,0),U(L-3,41,-10),U(L*.66,20,11),w,g),H(S,...U(L*.66,20,12),9,10,4),H(b,...U(L*.66,20,15),6,7,3),a)for(let C=0;C<6;C++)M("ball",x,...U(L*C/8,7*C,-1),2,2,2)}}break}}}var{sin:Ct,cos:Bt,sqrt:pu,hypot:Cs,atan2:y9,pow:X2,abs:ee,max:cn,min:Ti,PI:Qn}=Math,Vn=2*Qn,Rr=(...i)=>new at(...i),As=i=>new Et(i),k8={box:new Hr,ball:new mr(1,0),round:new mr(1,1),cylinder:new Vi(1,1,1,10),cone:new Ba(1,1,9),roof:new Ba(1,1,4,1,!1,Qn/4),cliff:new Vi(.79,1,1,8)},_a=new Bs({vertexColors:!0,flatShading:!0,side:en}),xa=_a.clone();xa.flatShading=!1;var ba={value:0},va={value:Rr(0,-1e4,0)},Cr=_a.clone(),lc={value:Rr()};Cr.onBeforeCompile=i=>{i.uniforms.guard=va,i.uniforms.focus=lc,i.uniforms.brushMap=Ma,i.uniforms.clock=ba,i.vertexShader=`varying vec3 surface;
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
 `)};function U8(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let f=0;f<4;f++){let c=8<<f,h=a*c/256,u=r*c/256,l=Math.floor(h),d=Math.floor(u),p=(T,v)=>n[(T+c)%c+(v+c)%c*256+f*64],g=h-l,x=u-d,m=g*g*(3-2*g),y=x*x*(3-2*x);t[o+f]=255*((1-y)*((1-m)*p(l,d)+m*p(l+1,d))+y*((1-m)*p(l,d+1)+m*p(l+1,d+1)))}}let s=new Wr(t,256,256);return s.magFilter=gi,s.minFilter=Ri,s.wrapS=s.wrapT=Oi,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var Ma=U8(),mu=_a.clone();mu.onBeforeCompile=i=>{Cr.onBeforeCompile(i),i.uniforms.grain=Ma,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var gu=new Wr(new Uint8Array(4),1,1);gu.needsUpdate=!0;xa.onBeforeCompile=function(i){i.uniforms.grain=Ma,i.uniforms.routes={value:this.userData.routes||gu},i.uniforms.cell={value:this.userData.cell||new ne},i.uniforms.clock=ba,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var ya=ae?T2({watch:va,focus:lc,wind:ba,grain:Ma,blankRoad:gu}):null;ae&&(Cr.onBeforeCompile=ya.built(),mu.onBeforeCompile=ya.cliffs,xa.onBeforeCompile=ya.land);var Cn=new hn,N8=Rr(0,1,0),e1=Rr(),cu=new Map;function _n(i){return i.isColor?i:(cu.has(i)||cu.set(i,As(i)),cu.get(i))}var Kn=class{constructor(){this.p=[],this.c=[],this.m=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b),ae&&this.m.push(s.mat??s2(s))}tri(t,e,n,s){let r=_n(s);for(let a of[t,e,n])this.push(...a,r)}part(t,e,n,s,r,a,o,f,c=0){let h=k8[t],u=h.index,l=h.attributes.position,d=_n(e);Cn.position.set(n,s,r),Cn.scale.set(a,o,f),typeof c=="number"?Cn.rotation.set(0,c,0):Cn.quaternion.copy(c),Cn.updateMatrix();let p=u?u.count:l.count;for(let g=0;g<p;g++)e1.fromBufferAttribute(l,u?u.getX(g):g).applyMatrix4(Cn.matrix),this.push(e1.x,e1.y,e1.z,d)}bar(t,e,n,s){let r=Rr(...n).sub(Rr(...e)),a=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new ye().setFromUnitVectors(N8,r.normalize()))}finish(t=_a){let e=new Ce;e.setAttribute("position",new $t(this.p,3)),e.setAttribute("color",new $t(this.c,3)),ae&&e.setAttribute("mat",new $t(this.m,1)),this.sprays&&(e.setAttribute("uv",new Ke(M2(this),2)),t=nu(t)),e.computeVertexNormals();let n=new ce(e,t);return n.castShadow=n.receiveShadow=!0,n}},uu=class extends Bs{onBeforeCompile(t){t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eyeDir=normalize(vViewPosition);
   float grazing=1.-abs(dot(normal,eyeDir));
   float upLight=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
   vec3 sheen=mix(vec3(.54,.77,1.),vec3(1.,.87,.59),upLight);
   outgoingLight+=sheen*grazing*grazing*(.08+.32*upLight)*(reflectedLight.indirectDiffuse+.35*reflectedLight.directDiffuse);
   #include <opaque_fragment>`)}},Z2=new uu({vertexColors:!0,side:en}),Si=class extends Kn{static paintedPeople=!ae;static realPeople=ae;finish(t=Z2){let e=super.finish(t),n=e.geometry,s=n.attributes.position.array,r=n.attributes.normal.array,a=h=>Math.imul(Math.round(s[h]*5e3),73856093)^Math.imul(Math.round(s[h+1]*5e3),19349663)^Math.imul(Math.round(s[h+2]*5e3),83492791),o=new Int32Array(s.length/3),f=new Map,c=r.slice();for(let h=0;h<s.length;h+=3){let u=a(h);o[h/3]=f.get(u)??-1,f.set(u,h)}for(let h=0;h<r.length;h+=3){let u=0,l=0,d=0;for(let g=f.get(a(h));g>=0;g=o[g/3])ee(s[h]-s[g])+ee(s[h+1]-s[g+1])+ee(s[h+2]-s[g+2])>5e-4||c[h]*c[g]+c[h+1]*c[g+1]+c[h+2]*c[g+2]<.54||(u+=c[g],l+=c[g+1],d+=c[g+2]);let p=1/(pu(u*u+l*l+d*d)||1);r[h]=u*p,r[h+1]=l*p,r[h+2]=d*p}return e}},le=i=>(i=cn(0,Ti(1,i)),i*i*(3-2*i)),n1=384,Ji=12;function lu(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,a=Ct(1.4*s+Ct(r*1.7))*Bt(r-.7*Ct(s)),o=Ct(s*.47+r*.51)+Bt(r*.68-s*.22)+a*.7,f=Ct(.014*t+n)*Bt(e*.012)+.5*Bt(t*.022-e*.018),c=Ct(.008*t+.003*e+n)+Ct(e*.009+n),h=le((o+.3)*.49),u=le((Cs(t,e)-120)/410),l;switch(i.relief){case"grassland":l=27+20*Ct(s*.69)+14*Bt(r*.98)+9*a;break;case"estuary":l=8+11*h+4*c;break;case"badlands":l=164*le((o-.3)*2.2)+57*le((o-1.1)*3)+34*a;break;case"glacier":l=64*h+93*le((ee(Ct(s*.54+r*.26))-.5)*3);break;case"ravine":l=142*le(ee(Ct(.55*s+.25*Ct(r)))*1.5)+26*a;break;case"kopjes":l=21*h+144*le((o-1.32)*2.7);break;case"cordillera":l=64*h+45*(le(o+1.2)+le(o+.2)+le(o-.8))+86*ee(c);break;case"limestone":l=90*h+40*le((c-.4)*1.7);break;case"alpine":l=(i.type==="ridge"?640:360)*h*h+68*ee(c);break;case"karst":l=240*le((o-.94)*1.9)+60*h+46*a;break;case"table":l=125*le((o+.58)*2.1)+98*le((o-1.12)*1.6);break;case"crater":l=260*X2(cn(0,1-ee(Cs(t/i.w,e/i.h)-.36+.045*a)*5.7),2)+52*h;break;case"terrace":l=43*(le(o*2+2.3)+le(o*2+.3)+le(o*2-1.7))+21*a;break;case"lagoon":l=30*h+80*le(o-1.12);break;case"dunes":l=31*(1+Ct(r*2.8+Ct(2*s)))+86*h;break;default:l=130*h+42*a}let d=qi(i,t,e),p=ee(Ct(s*1.63+a+.4*c));return l+=d.dark*(58*p*p-17+14*f)+d.red*92*X2(p,6)+d.magic*(32+29*a+18*c),i.alien&&(l*=i.alien==="stone"||i.alien==="skaari"?.54:.77),21+cn(0,l+12)*u+5*f+(i.type==="sky"?i.alien?190:305:0)}function xu(i,t,e,n){if(n<0)return cn(-6,n*.16);let s=Ti(i.type==="sky"?535:305,Ti(i.w,i.h)*.59),r=lu(i,t,e),a=0,o=0;for(let c of i.districts){if(ee(c.x-t)>324||ee(c.z-e)>324)continue;if(c.kind==="ward"){let l=t-c.x,d=e-c.z,p=Math.max(Math.abs(l*c.dz-d*c.dx),Math.abs(l*c.dx+d*c.dz)-c.end/2);if(p<145){c.level??=lu(i,c.x,c.z);let g=le((145-p)/86);a*=le((p-59)/50),r+=(c.level-r)*g}continue}let h=c.kind==="capital"?cn(ee(c.x-t),ee(c.z-e)):Cs(c.x-t,c.z-e);if(c.kind==="port"){if(h<145)return Ti(5,n*.1)+r*le((h-130)/194)*le((n-42)/305);r*=le((h-130)/194);continue}if(h>=324)continue;c.level===void 0&&(c.level=lu(i,c.x,c.z));let u=c.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(le((e-c.z-32)/10)-le((c.z-e-32)/10)):0;if(c.kind==="town"||c.kind==="farm"||c.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let l=ee(t-c.x),d=ee(e-c.z),p=c.kind==="center",g=Ti(i.w,i.h)<900,x=p?cn(l-(i.type==="canal"?185:160),d-191):c.kind==="farm"?cn(l,d)-96:cn(cn(l,d)-(g?76:150),Ti(l,d)-73),m=le(1-x/(g?44:87))*le((n-8)/62);m>a&&(c.bench??=c.level*le((coastDistance(i,c.x,c.z)-42)/s),a=m,o=c.bench+u)}if(i.type==="sky"&&["harp","kites","falls"].includes(c.kind)){let l=cn(ee(t-c.x)-73,ee(e-c.z-54)-127),d=le(1-l/92)*le((n-8)/94);d>a&&(c.bench??=c.level*le((coastDistance(i,c.x,c.z)-42)/s),a=d,o=c.bench)}r+=(c.level+u-r)*le((324-h)/(c.kind==="capital"?110:155))}let f=r*le((n-42)/s);return Ti(5,n*.126)+f+(o-f)*a}function Rn(i,t,e,n){let s=Math.floor(t/Ji)*Ji,r=Math.floor(e/Ji)*Ji,a=(t-s)/Ji,o=(e-r)/Ji,f=(l,d)=>xu(i,l,d,coastDistance(i,l,d)),c=f(s,r),h=f(s+Ji,r+Ji),u=a>o?f(s+Ji,r):f(s,r+Ji);return n&&(n[0]=(a>o?u-c:h-u)/Ji,n[1]=(a>o?h-u:u-c)/Ji),cn(.08,c*(1-cn(a,o))+h*Ti(a,o)+ee(a-o)*u)}function ga(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=Rn(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of z8)s!==i&&ee(t-s.x)<1.25*s.w&&ee(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=cn(n,Rn(s,t-s.x,e-s.y)));return n}var z8=worlds.filter(i=>i.type==="ridge"),F8={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function O8(i,t,e,n){let s=n?32:8,r=s+1,a=n1/s,o=t*n1,f=e*n1,c=[],h=[],u=[],l=[],[d,p,g]=F8[i.biome].map(_n),x=_n(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),m=new Et,y=-10;for(let b=0;b<=s;b++)for(let w=0;w<=s;w++){let A=o+w*a,M=f+b*a,E=coastDistance(i,A,M),I=xu(i,A,M,E);y=cn(y,I);let H=.5+.27*Ct(A*.013+i.id)*Bt(M*.011)+.19*Ct(A*.024-M*.018);m.copy(d).lerp(p,H).lerp(g,le((I-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&m.lerp(_n("#e8faff"),le((I-322)/84));let _=qi(i,A,M);if(m.lerp(_.stone,_.power*(.24+.23*H)).multiplyScalar(1-.67*_.dark),_.red>.01&&m.lerp(_.glow,.3*_.red*le((Ct(A*.031+Ct(.019*M)+M*.023)-.88)*9)),m.lerp(x,1-le((E-32)/41)),c.push(A,I,M),h.push(m.r,m.g,m.b),u.push(E,i.paving+(ae?s1(i)?8:vu(i)?16:0:0)),w&&b){let P=w+b*r;l.push(P-r-1,P-1,P,P,P-r,P-r-1)}}if(y<=0)return null;for(let b=0;b<s;b++)for(let[w,A]of[[b,1],[b*r,r],[s*r+b,1],[b*r+s,r]]){let M=c.length/3;for(let E of[w,w+A])c.push(c[3*E],c[3*E+1]-110,c[3*E+2]),h.push(...h.slice(E*3,E*3+3)),u.push(u[E*2],u[E*2+1]);l.push(w,w+A,M,M,M+1,w+A)}let T=new Ce;for(let[b,w,A]of[["position",c,3],["color",h,3],["uv",u,2]])T.setAttribute(b,new $t(w,A));T.setIndex(l),T.computeVertexNormals();let v=xa;if(i.roads.length&&roadDistance(i,o+192,f+192)<281){let b=document.createElement("canvas");b.width=b.height=n?384:96;let w=b.getContext("2d");w.scale(b.width/384,b.width/384),w.translate(-o,-f),w.lineWidth=11,w.strokeStyle="white",drawRoutes(w,i),v=xa.clone(),v.onBeforeCompile=xa.onBeforeCompile;let A=new Li(b);A.flipY=!1,v.userData={routes:A,cell:new ne(o,f)}}let S=new ce(T,v);return S.receiveShadow=n,S}function B8(i,t,e,n,s,r){let a=t+2*s,o=e+14*s;if(ae)i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[a,o,n],.61*s);else{fa(i,_n,"palm",0,!0,[t,e,n],s,Math.floor(t+n));for(let f=0;f<10;f++)r();return}for(let f=0;f<10;f++){let c=f*2.4,h=(7+r()*5)*s,u=(f%2?1:3.6)*s,l=[a+Bt(c)*h*.54,o+u,n+Ct(c)*h*.54],d=[a+Bt(c)*h,o+u-3.8*s,n+Ct(c)*h];for(let p of[-1,1]){let g=[l[0]-Ct(c)*p*1.7*s,l[1]-1.3*s,l[2]+Bt(c)*p*1.7*s],x=p>0?f%2?"#419e33":"#93c936":f%2?"#17754a":"#51b943";i.tri([a,o,n],l,g,x),i.tri(g,l,d,x);for(let m=1;m<8;m++){let y=m/8,T=p*s*(1.2+1.45*Ct(y*Qn)),v=(S,b,w)=>[a+Bt(c)*S*h-Ct(c)*b,o+u*Ct(S*Qn)-w*s+S*(u-3.8*s),n+Ct(c)*S*h+Bt(c)*b];i.tri(v(y-.09,0,0),v(y+.09,0,0),v(y+.16,T,2+Ct(m)*.5),x)}}}for(let f=0;f<3;f++)i.part("ball","#904027",a+Bt(f*2)*s,o-s,n+Ct(f*2)*s,s,s,s)}function fu(i,t,e,n,s,r){let[a,,o,f]=ls(t);i.blocks.push([e,s,7*r+1]);let c=(h,u,l,d,p,g,x,m)=>i.part(h,u,e+l*r,n+d*r,s+p*r,g*r,x*r,m*r);for(let h=0;h<5;h++)c("cylinder",h%2?f:a,0,3+h*7,0,7-h*.6,7.1,7-h*.6);c("cylinder","#253847",0,35,0,7,2,7),c("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let h=0;h<Vn;h+=Qn/4)c("cylinder","#283549",4*Bt(h),39,4*Ct(h),.28,7,.28);c("cone",o,0,46,0,6.7,7,6.7),c("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let h=0;h<3;h++)c("box","#244055",0,3+h*14,6.9-h*1.18,2,4,1)}function V8(i,t,e,n,s,r){switch(t.type){case"town":case"palm":fu(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let a=0;a<4;a++){let o=48-a*10,f=n+a*12;i.part("cylinder","#e6b572",e,f+4,s,o,13,o),i.part("cylinder","#fff2cd",e,f+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,f+11,s,o,.6,o);for(let c=0;c<Vn;c+=Qn/4)i.bar("#51cfee",[e+Bt(c)*o,f+11,s+Ct(c)*o],[e+Bt(c)*(o+6),f-2,s+Ct(c)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let f=0;f<Vn;f+=Qn/16){let c=e+Ct(f+.1)*o,h=s+Bt(f+.1)*o;i.part("cylinder","#d08a55",c,n+a*12+4,h,1.15,10,1.15),i.part("ball","#ffeea3",c,n+a*12+10,h,1.6,1.5,1.6)}}for(let a=Qn/8;a<Vn;a+=Qn/4){let o=e+Ct(a)*51,f=s+Bt(a)*51;i.part("cylinder","#ffdfad",o,n+5,f,5,21,5),i.part("cylinder","#7a4b36",o,n+13,f,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,f,6,10,6),i.part("ball","#ffcd49",o,n+25,f,1,1,1)}fu(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let a=[];for(let o=0;o<7;o++){let f=[];for(let c=0;c<36;c++){let h=c*Vn/36+.039*Ct(c+o),u=[76,58,41,31,24,15,0][o]*(1+.083*Bt(h*7)+.076*Ct(h*5+o*.61));f.push([e+Ct(h)*u,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+Bt(h)*u])}a.push(f)}for(let o=1;o<7;o++)for(let f=0;f<36;f++){let c=(f+1)%36,h=a[o-1][f],u=a[o-1][c],l=a[o][c],d=a[o][f],p=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(h,u,d,p),o<6&&i.tri(u,l,d,p),o<5&&f%9===3){let g=(x,m,y)=>[x[0]+(m[0]-x[0])*y,x[1]+.85,x[2]+(m[2]-x[2])*y];i.bar("#fc531f",g(h,u,.5),g(d,l,.5),.92),i.bar("#ffb938",g(h,u,.5),g(d,l,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+Ct(o)*7,8+o,10+o,9+o);break}case"pine":fu(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let a=t.type==="snow";for(let o=0;o<6;o++){let f=e+(o?Bt(o*2)*48:0),c=s+(o?Ct(o*2)*42:0),h=o?32+r()*61:117;i.blocks.push([f,c,24]),i.part("cliff",a?"#7694ae":"#954438",f,n+h*.42-12,c,23,h+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",f,n+h*.92,c,19,9,19,o),!o&&a&&ai(i,t,f,n+h*.92+5,c,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let a=t.name==="Tanglewood",o=t.name==="Giantfoot",f=t.name==="Lost Orchard",c=a?"#372238":o?"#683929":"#654032",h=a?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:f?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],u=["clump:"+(a?"aspen":f?"blossom":o?"pine":"oak"),a?"#e8a58a":f?"#ffd9d2":o?"#c6dcd4":"#d3e2bd"],l=(m,y,T,v,S)=>ae?(i.photo??=[]).push([u[0],...m,[y/25,T/19,v/25],S,u[1]]):J8(i,h,...m,y,T,v,S,!0,f),d=[e,n-5,s],p=[e-3,n+34,s+1],g=[e+5,n+54,s-2];i.bar(c,d,p,9),i.bar(c,p,g,6);for(let m=0;m<10;m++){let y=m*2.4+t.id,T=Bt(y),v=Ct(y),S=o?35-m*2:32+6*Ct(m*7),b=a?48+Ct(m)*15:o?44+m*6:55+m*3,w=[e+T*13,n+6,s+v*13],A=[e+T*S*.64,n+b-15,s+v*S*.64],M=[e+T*S,n+b,s+v*S];if(i.bar(c,[e,n+19,s],w,4),i.bar(c,w,[e+T*30,n-6,s+v*30],2.5),i.bar(c,m<4?p:g,A,3.7),i.bar(c,A,M,2.4),l(M,25,o?10:16,23,y),a||!o&&m%2===0){let E=[M[0]+v*9,M[1]-22-m,M[2]-T*9];i.bar(c,M,E,.44),i.part("round",a?"#ff6d39":"#fff490",...E,1.3,3,1.3)}}let x=[e-6,n+(o?109:a?71:91),s];i.bar(c,g,x,4),l(x,o?15:32,19,28,t.id);break}default:ai(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function H8(i,t,e,n,s,r,a){if(ae){for(let o=0;o<253;o++)r();(i.photo??=[]).push(["blossom",t,e,n,s*(.6+.12*Math.abs(Ct(t*3.1+n))),t*1.7+n]);return}fa(i,_n,"sakura",0,a,[t,e,n],s*.88,Math.floor(100*r()));for(let o=1;o<253;o++)r()}function G8(i,t,e,n,s){for(let r of[-1,1]){let a=t+r*9*s;i.part("cylinder","#c83224",a,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function W8(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),f=e+a*s*11;i.part("box","#ffdfaa",t,f+4*s,n,o*1.45,s*10,o*1.45);for(let c of[-1,1])for(let h=-2;h<=2;h++)i.part("box","#8d2323",t+h*o*.34,f+4*s,n+c*o*.73,s,10*s,s),i.part("box","#772536",t+c*o*.73,f+4*s,n+h*o*.34,s,10*s,s),h<2&&i.part("box","#ffa53a",t+(h+.5)*o*.34,f+4*s,n+c*o*.74,o*.21,s*4,s);for(let c of[-1,1]){i.part("box","#aa2c23",t,f+8*s,n+c*o*.84,2*o,1.3*s,s);for(let h of[-1,1])i.bar("#205169",[t+c*o*.72,f+10*s,n+h*o*.72],[t+c*o*1.05,f+13*s,n+h*o*1.05],s*.95)}i.part("roof","#193951",t,f+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,f+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function du(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function J2(i,t,e,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let f=o*2.4,c=t+Bt(f)*4*s,h=n+Ct(f)*4*s;i.bar(a,[t,e+(o+1)*s,n],[c,e+(o+3)*s,h],s*.68),i.bar(a,[c,e+(o+3)*s,h],[c,e+(o+7)*s,h],s*.65),i.part("ball","#ffdf98",c,e+(o+7)*s,h,s,s,s)}}function q2(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",t+5*s*Bt(a),e+16.6*s,n+5*s*Ct(a),1.2*s,s,1.2*s)}function X8(i,t,e,n,s,r,a){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(ai(i,t,e,n,s,0,2.45,a,!0),i.blocks.push([e,s,26])):W8(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[f,c]of[[8,31],[-6,-6],[0,-41]])G8(i,f,Rn(t,f,c),c,1);if(a)for(let f of[-1,1])for(let c=0;c<8;c++){let h=49-c*12,u=8*Ct(.04*h)+f*(10+r()*3),l=Rn(t,u,h);i.part("box","#654353",u,l+2,h,.75,6,.75),i.part("box","#ffad46",u,l+5,h,1.7,2,1.7),i.part("roof","#224055",u,l+6.6,h,2.1,1.4,2.1),c%3===0&&H8(i,u+17*f,l,h,1.12,r,!0)}}else if(o==="sky"){ai(i,t,e,n,s,0,1.55,a,!0),i.blocks.push([e,s,17]);for(let f=0;f<16;f++){let c=f*Vn/16,h=e+Bt(c)*29,u=s+Ct(c)*29,l=f%4?24:37;i.part("cylinder","#fff1cb",h,n+l/2-4,u,2.6,l+8,2.6),i.part("cylinder","#d79842",h,n+l,u,3.4,3,3.4),i.part("cone","#158b9b",h,n+l+8,u,4,15,4)}for(let f=0;f<50;f++){let[c,h]=t.points[f*2];i.part("round","#fff7ed",c*.74,279,h*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){q2(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let f=0;f<6;f++)q2(i,e+Bt(f)*40,n,s+Ct(f)*40,1.7+r(),r)}else if(o==="coral"){for(let f=0;f<8;f++){let c=f*Vn/8,h=e+Bt(c)*32,u=s+Ct(c)*32;J2(i,h,n,u,2.1,r),i.part("cylinder","#e6c087",h,n+8,u,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let f=0;f<13;f++){let c=e+Ct(f*2.4)*f*4,h=s+Bt(f*2.4)*f*4,u=100-f*6;du(i,c,n-3,h,u,f%2?"#69bbda":"#9473da"),i.blocks.push([c,h,u*.18])}else return!1;return!0}var Pr=_a.clone();Pr.onBeforeCompile=i=>{i.uniforms.breeze=ba,i.uniforms.washMap=Ma,i.uniforms.guard=va,i.uniforms.focus=lc,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};ae&&(Pr.onBeforeCompile=ya.greens());var Ar=Pr.clone();ae&&(Ar.onBeforeCompile=ya.greens(!0),Ar.customProgramCacheKey=()=>"photo-sprigs",Ar.map=P2,Ar.alphaTest=.42);var s1=i=>i.cold||["snow","crystal"].includes(i.type)||i.biome==="snow"||i.biome==="crystal",vu=i=>!s1(i)&&(i.dry||["cactus","desert","ridge","volcano"].includes(i.type)||["cactus","desert","mesa","savanna"].includes(i.biome)),cc=ae?Ar.clone():null;ae&&(cc.alphaTest=0,cc.onBeforeCompile=Ar.onBeforeCompile,cc.customProgramCacheKey=()=>"solid-plant");var q8=[.62,.58,.2],j8=[.36,.6,.56];function Y8(i,t,e,n=!1){let s=t*77+i.length*13+5;if(["palm","desert","canal"].includes(i))return ql("palm",s,e,t);if(["bamboo","spore","cactus"].includes(i))return ql(i,s,e,t);if(i==="sakura")return ci("blossom",s,e,{size:.86,tint:["#ffffff","#fff4f6","#ffd9e0"][t%3]});if(i==="pine"||i==="snow"||i==="tundra")return ci("pine",s,e,{size:i==="snow"?.8:.9,snow:i==="snow"||n,tint:["#d8e4d0","#e6efdc","#c9dcd6","#f0e2c4","#cfe0d2"][t]});if(i==="cypress")return ci("column",s,e,{size:.86,tint:"#a9bb9a"});if(i==="savanna")return ci("spread",s,e,{size:.92,tint:q8,dye:!0,flat:.36});if(i==="marsh")return ci("spread",s,e,{size:.72,marsh:!0,tint:"#b9cbb0"});if(i==="cloudwood")return ci("oak",s,e,{size:1.28,tint:"#b4cdb0"});if(i==="sky")return ci("ash",s,e,{size:.9,tint:"#d5f0dc"});if(["town","forest"].includes(i)){let r=i==="forest"?1.32:.88;return ci(t===2?"aspen":t%2?"ash":"oak",s,e,{size:r,tint:["#dfe9cf","#e2efd2","#ffffff","#f2f5d6","#cfe3d4"][t]})}return null}function $2(i,t,e){let n=new Map;for(let s of t.photo||[])n.has(s[0])||n.set(s[0],[]),n.get(s[0]).push(s);for(let[s,r]of n){let a="planted:"+s+e;Er.has(a)||Er.set(a,s==="coconut"?ql("palm",34,e):s==="rush"?Ql(rand(552),{habitat:"bog",tall:1.08}):s==="dune"?Ql(rand(231),{habitat:"meadow",dye:!0,tint:[.78,.66,.32],tall:.82}):s.startsWith("clump:")?I2(s.slice(6),e,r[0][6]):ci(s,21,e,{tint:"#fff2f5"}));let o=new Oa(Er.get(a),s==="coconut"?cc:Ar,r.length);r.forEach(([,f,c,h,u,l],d)=>{Cn.position.set(f,c,h),Cn.rotation.set(0,l,0),Array.isArray(u)?Cn.scale.set(...u):Cn.scale.setScalar(u),Cn.updateMatrix(),o.setMatrixAt(d,Cn.matrix)}),o.instanceColor=new Xr(new Float32Array(r.length*3),3),o.castShadow=o.receiveShadow=e,i.add(o)}}function Z8(i,t){let e=s1(i),n=vu(i),s=i.biome==="prairie",r=i.biome==="marsh",a=e?"frost":n?"scrub":s?"meadow":r?"bog":["palm","coral","canal"].includes(i.biome)?"palm":t===1?"fern":"bush",o=n||e||t===2?null:i.type==="sakura"?"#ffd4da":["#f0c65c","#fff6da","#e78560","#b68ce4","#eed382"][i.style];return Ql(rand(571+i.style+t*701),{habitat:t?a:"",flower:o,dye:e||n||s,tint:e?[.66,.62,.52]:n||s?[.8,.58,.24]:r?"#c5d3a0":"#e9f2c4",tall:s?1.34:e?.68:n?.88:.96})}var Er=new Map;function J8(i,t,e,n,s,r,a,o,f,c,h=!1){fa(i,_n,h?"sakura":"forest",0,!0,[e,n,s],r/12,Math.floor(f*51),t,!0)}function $8(i,t,e,n,s=0){let r=new Kn,a=i==="spore",o=i==="volcano"||i==="ridge";if(i==="tundra"||i==="mesa"){let f=i==="tundra";for(let c=0;c<4;c++){let h=(f?4:18)*(1-c*.19);r.part("cliff",f?"#71b4db":"#b74629",c*2,h*.39,Ct(c)*3,3,h,3,c),r.part("cliff",f?"#effbff":"#f78d51",c*2,h*.89,Ct(c)*3,2.56,h*.18,2.6,c)}}else if(i==="prairie")for(let f=0;f<9;f++){let c=Bt(f*2.4)*2,h=Ct(f*2.4)*2,u=1+e()*3;r.tri([c-.25,-1,h],[c+.25,-1,h+.3],[c+1,u,h],"#bb8c29"),r.part("ball","#ffda78",c+1,u,h,.25,.96,.29)}else if(o){let f=i==="volcano"?"#47324b":"#9c392d";if(r.part("cliff",f,0,3,0,6,14,5,.6),r.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let c=0;c<6;c++)r.part("ball","#562738",Bt(c)*5,1,Ct(c)*5,2,4*e(),3)}else if(i==="crystal"){if(du(r,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let f=0;f<5;f++)du(r,Bt(f)*4,-2,Ct(f)*4,7+e()*9,f%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(r.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let f of[-1,1])r.bar("#379851",[0,4+f,0],[4*f,6+f,0],1),r.bar("#61b356",[4*f,6+f,0],[4*f,11+f,0],1),r.part("round","#fd5866",4*f,11+f,0,1.1,.92,1.25)}else if(i==="coral"&&n)J2(r,0,0,0,1.5,e);else if(a){let f=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(r.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),r.part(n?"round":"ball",f,0,14,0,8,4.9,8),n){r.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let c=0;c<16;c++){let h=c*2.4,u=2+e()*5;r.part("ball","#ffedc3",Bt(h)*u,14+4.85*pu(1-u*u/64),Ct(h)*u,1,.45,1)}}}else fa(r,_n,i,t,n,[0,0,0],1,s);return r.finish(Pr).geometry}function Q8(i,t){let e=new Kn,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let f=0;f<30;f++){let c=t()*6-3,h=t()*6-3,u=.32+t()*.84;e.tri([c-.17,-.4,h],[c+.21,-.32,h+.08],[c+.42,u,h+.24],f%4?a:o)}if(!r&&!s){let f=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let c=0;c<3;c++){let h=c*.66,u=1.32-t()*.64,l=Ct(c);for(let d=0;d<5;d++){let p=d*Vn/5;e.tri([h,u,l],[h+Bt(p)*.48,u+.35,l+Ct(p)*.48],[h+Bt(p+1)*.5,u+.22,l+Ct(p+1)*.5],c===0?"#fffbe1":f)}e.tri([h-.12,u+.12,l],[h+.17,u+.12,l+.08],[h,u+.37,l+.14],"#ffd749")}}for(let f=0;f<5;f++){let c=t()*6-3,h=t()*6-3,u=t()*Vn,l=.13+t()*.32;if(f<2||r||s)e.part("ball",s?"#d7f1ff":r?f%2?"#aa6343":"#ebaf69":f?"#767367":"#b4ab85",c,.04,h,l,l*.61,l*.81,u);else{let d=Bt(u)*l,p=Ct(u)*l,g=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([c-d,.06,h-p],[c+p*.5,.12,h-d*.5],[c+d,.06,h+p],g),e.tri([c-d,.06,h-p],[c-p*.5,.07,h+d*.5],[c+d,.06,h+p],g)}}return e.finish(Pr).geometry}function K8(i,t){let e=new Kn;return fa(e,_n,i,0,t),e.finish(Pr).geometry}function j2(i,t,e,n){let s=n===3,r=s?48:144,a=ae&&s?[]:null,o=a?Math.floor(rand(1441+t*47131+e*7919+i.id*941)()*3):0,f=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),c=[],h=[],u=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),l=s?u||i.type==="snow"?33:115:u?7:i.type==="forest"?30:16;for(let b=0;b<l;b++){let w=(t+f())*r,A=(e+f())*r,M=.65+f()*.86,E=f()*Vn,I=Ct(w*.015+i.id)*Bt(A*.012)+.41*Ct(A*.027+w*.023);if(I<-.53||coastDistance(i,w,A)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&ee(w)>26&&ee(w)<171&&ee(A)<181||roadDistance(i,w,A)<(s?5.5:15)||i.districts.some(z=>{let V=w-z.x,N=A-z.z;if(z.kind==="ward")return ee(V*z.dz-N*z.dx)<40&&ee(V*z.dx+N*z.dz)<z.end/2+23;if(!s&&z.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&ee(w)<183&&ee(A)<189)return!0;if(z.kind==="capital")return ee(V)<212&&ee(N)<212||ee(V)<46&&N>0&&N<320;if(z.kind==="town"||z.kind==="port"){let k=z.kind==="town"?148:122;if(ee(V)<k&&ee(N)<70||ee(N)<k&&ee(V)<70)return!0}return["port","manor","farm"].includes(z.kind)?ee(V)<94&&ee(N)<106:s?z.kind==="town"&&ee(V)<69&&ee(N)<69:V*V+N*N<(z.kind==="town"?100:120)**2||ee(V)<34&&N>0&&N<211}))continue;let _=n===0?xu(i,w,A,coastDistance(i,w,A)):Rn(i,w,A,a);Cn.position.set(w,_,A),Cn.rotation.set(0,E,0);let P=M*(s?.91:1.02+.42*I);Cn.scale.set(P,P*(s?1:1.1+.25*Ct(w)),P);let D=qi(i,w,A);if(h.push(D.dark,D.magic,D.play),Cn.scale.y*=1+.32*D.magic+.29*D.dark,Cn.updateMatrix(),a){let z=Cn.matrix.elements;z[1]=z[0]*a[0]+z[2]*a[1],z[9]=z[8]*a[0]+z[10]*a[1]}c.push(...Cn.matrix.elements)}if(!c.length)return null;let d=qi(i,(t+.5)*r,(e+.5)*r),p=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<d.power*.78,g=d.play>.48?"candy":d.dark>.39?"thorn":"gem",x=ae&&s1(i),m=ae&&vu(i),y=ae||s||p||!["forest","town","sakura","sky","savanna","marsh","cloudwood"].includes(i.biome)?0:Math.abs(t*7+e*11+i.id)%3,T=a?i.biome+":"+i.style+":under"+o+":"+x+":"+m:p?g+n+(x?"ice":m?"dry":""):i.biome+":"+i.style+":"+n+":"+y+(x?"ice":m?"dry":"");if(ae&&!Er.has(T)){let b=n===2,w=p&&x&&g!=="thorn"?ci("pine",61,b,{size:.86,snow:!0,tint:"#c9dcd8"}):p?g==="thorn"?ci("bare",91,b,{size:.95}):g==="candy"?ci("blossom",37,b,{size:1.05}):m?ci("spread",53,b,{size:.8,tint:[.5,.56,.36],dye:!0,flat:.42}):ci("ash",53,b,{size:.95,tint:j8,dye:!0}):s?Z8(i,o):Y8(i.biome,i.style,b,x);w&&Er.set(T,w)}Er.has(T)||Er.set(T,p?K8(g,n===2):s?Q8(i,rand(571)):$8(i.biome,i.style,rand(159+i.style),n===2,y));let v=Er.get(T),S=new Oa(v,v.userData.solidPlant?cc:v.userData.photo?Ar:v.attributes.uv?nu(Pr):Pr,c.length/16);return S.instanceMatrix.array.set(c),S.instanceColor=new Xr(new Float32Array(h),3),S.castShadow=n===2,S.receiveShadow=n>=2,S}function tx(i){let t=[],e=new Kn,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],f=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let h=0;h<f;h++){let u=h*2.4+i.id*.37,l=.21+n()*.61,d=Bt(u)*i.w*l,p=Ct(u)*i.h*l;h||(d=-Ti(451,i.w*.23),p=-Ti(874,i.h*.31));let g=coastDistance(i,d,p);if(g<270||i.sites.some(I=>Cs(d-I.x,p-I.z)<450)||roadDistance(i,d,p)<360)continue;let x=Ti(g*.95,(h?185+n()*416:526)*(i.relief==="dunes"?.48:1)),m=i.type==="volcano"&&h%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(h+i.id)%5],y=s||i.biome==="tundra"||m==="horn"&&x>470&&i.relief==="cordillera",T=Ti(roadDistance(i,d,p)*.74,g*.72,...i.sites.map(I=>(Cs(d-I.x,p-I.z)-(I.kind==="capital"?275:165))*.72),x*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[m]),v=n()*Vn,S=n()*.44-.22,b=n()*Vn,w=Rn(i,d,p)+x*.9,A={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[m],M=[],E=18;t.push([d,p,T*(m==="spine"?.36:.68)+2]);for(let I=0;I<A.length;I++){let H=[],_=[0,.15,.36,.56,.75,.9,.97,1][I];for(let P=0;P<E;P++){let D=P*Vn/E,z=.14*Ct(5*D+v+_)+.095*Bt(8*D-2*_)+.11*Ct(3*D+v),V=A[I]*(.94+z+.05*n()),N=T*(V*Bt(D)+_*S),k=T*V*Ct(D)*(m==="spine"?.5:.87),R=d+N*Bt(b)-k*Ct(b),B=p+k*Bt(b)+N*Ct(b),U=w-x*(1-_)*.93;I?I<7&&(U+=x*((n()-.5)*.072+.09*z+.038*Ct(4*D+v))):U=Math.min(U,Rn(i,R,B))-32,m==="caldera"&&I>5&&(U-=x*(I===6?.17:.26)),H.push([R,U,B])}if(I===1)for(let[P,,D]of H)t.push([d+.89*(P-d),p+.89*(D-p),T*.25+2]);M.push(H)}for(let I=1;I<M.length;I++)for(let H=0;H<E;H++){let _=(H+1)%E,P=M[I-1][H],D=M[I-1][_],z=M[I][_],V=M[I][H],N=I/7,k=.5+.5*Bt(5*H+v),R=_n(r).clone().lerp(_n(a),.24+.46*N+.25*k);m==="mesa"&&R.multiplyScalar(I%2?.97:.71),y?R.lerp(_n("#f1f9ff"),le((N-.53+.23*Bt(3*H+v))*3.8)):m==="caldera"&&I>5?R.lerp(_n("#ff6225"),I===7?.94:.35):m!=="horn"&&m!=="spine"&&R.lerp(_n(o),le((N-.72)*3.9)*.84),e.tri(P,V,D,R),I<7&&e.tri(D,V,z,R)}}if(!e.p.length)return null;let c=e.finish(mu);return c.userData.blocks=t,c.castShadow=!1,c}function hu(i,t,e,n,s){let[r,a,o]=s.alien?["#323349","#424659","#93724b"]:[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],f=s.paving===3,c=f?52:26,h=130/c,u=f?2:s.paving===0?1:6,l=12/u;for(let d=0;d<2;d++){let p=(g,x)=>{let m=t+(d?g:x),y=e+(d?x:g);return[m,n(m,y)+.105,y]};for(let g=-c/2;g<c/2;g++){let x=g*h;if(!(d&&ee(x+h/2)<5))for(let m=0;m<u;m++){let y=m*l-6,T=u>2&&(m===0||m===u-1)?o:(m+g)%3?r:a,v=x+h-(f?.15:.04),S=p(x,y),b=p(v,y),w=p(v,y+l-.04),A=p(x,y+l-.04);i.tri(S,b,w,T),i.tri(w,A,S,T)}}}}function ex(i,t,e,n){let s=new Kn,r=rand(i.id*7919+e*3517+6931),a=(f,c)=>Rn(i,f,c);if(s.blocks=[],t.kind==="center"){let f=i.id?0:-24,c=i.id?0:-74,h=a(f,c);if(i.alien?c2(s,i,f,h,c):X8(s,i,f,h,c,r,n)||V8(s,i,f,h,c,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(ai(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let u=i.type==="sakura"?2:3;for(let l of[-1,1])for(let d=0;d<u;d++){let p=l*(87+(i.type==="canal"?24:0)),g=(d-1)*119;coastDistance(i,p,g)<134||(t1(s,i,p,g,a,rand(32191+i.id*179+d*691+l),n),n&&hu(s,p,g,a,i))}}if(i.type==="sakura"&&n)for(let u=0;u<2;u++){let l=37-36*u;for(let d=-10;d<10;d++){let p=d*2,g=h+22+.032*p*p;if(s.bar("#623944",[p,g,l],[p+2,h+22+.032*(p+2)**2,l],.083),d%2===0){s.part("round",d%4?"#f73929":"#ff9d30",p,g-1.3,l,.8,1.17,.8);for(let x of[-1,1])s.part("cylinder","#722934",p,g-1.3+x,l,.45,.33,.45);s.part("cone","#ffc960",p,g-2.86,l,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?V2(s,i,t,a,r,n,t1,hu):t.kind==="ward"?G2(s,i,t,a,n):t.kind==="town"?(t1(s,i,t.x,t.z,a,r,n),n&&hu(s,t.x,t.z,a,i)):W2(s,i,t.x,t.z,a,r,n,t.kind);let o=s.finish(Cr);if(o.userData.blocks=s.blocks,ae&&$2(o,s,n),t.kind==="port"){o.userData.fleet=[];for(let f of[-1,1]){let c=new Kn;if(!h2(c,i,t,f))continue;let h=c.finish(Cr);h.castShadow=n,o.add(h),o.userData.fleet.push(h)}}if(s.rotor){let f=s.rotor.finish(Cr);f.position.set(t.x,a(t.x,t.z)+62,t.z+24),f.castShadow=n,o.add(f),o.userData.rotor=f}return o.castShadow=o.receiveShadow=n,o}function nx(i,t,e){let n=new Kn,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let c=0;c<96;c++){let h=(t+s())*144,u=(e+s())*144,l=coastDistance(i,h,u);if(l<1||l>68||i.port&&ee(h-i.port.x)<26&&ee(u-i.port.shore)<130||roadDistance(i,h,u)<14)continue;let d=Rn(i,h,u),p=qi(i,h,u),g=Ct(h*.044+i.id)+Bt(u*.059);if(g>.73||r&&s()<.37){let x=.45+s()*1.34;for(let m=0;m<5;m++){let y=h+Ct(m*2.4)*m*x,T=u+Bt(m*2.4)*m*x,v=Rn(i,y,T),S=(2.1-.39*m)*x;n.part("ball",m%2?"#807976":o,y,v-.16,T,S,.58*S,.74*S,m),r&&n.part("ball","#e5faff",y,v+.19*S,T,S*.95,.46*S,.72*S,m)}}else if(l>27&&!r&&!a){if(l>42&&s()<.15&&["palm","coral"].includes(i.biome))if(ae){(n.photo??=[]).push(["coconut",h,d,u,.56,g*4]);for(let m=0;m<10;m++)s()}else B8(n,h,d,u,.72,s);ae&&(n.photo??=[]).push([i.wet?"rush":"dune",h,d,u,.82+g*.09,h+u]);let x=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let m=0;m<22;m++){let y=m*2.4,T=h+2.8*Ct(y)*s(),v=u+2.8*Bt(y)*s(),S=d+1+s()*2.2;ae||n.tri([T-.26,d-.52,v],[T+.21,d-.5,v+.15],[T+2*Ct(y),S,v+Bt(y)],m%4?x:"#ead88b")}if(p.magic>.38)for(let m=0;m<3;m++)n.part("ball",p.glow,h+Ct(m*3)*2,d+2.16,u+Bt(m*3)*2,.46,.44,.42)}else if(l>10&&!r&&s()<.16)n.bar("#9a7550",[h-3,d+.04,u-1],[h+3,d+.19,u+1],.43),n.bar("#bb9465",[h,d+.21,u],[h-1,d+.54,u+2],.25);else if(l<26&&!r){let x=s()<.5?"#ff8958":"#ffd8bd";for(let m=0;m<5;m++){let y=m*Vn/5;n.tri([h-.19*Bt(y),d+.1,u+.19*Ct(y)],[h+.19*Bt(y),d+.12,u-.19*Ct(y)],[h+Ct(y)*.85,d+.11,u+Bt(y)*.85],x)}n.part("ball",x,h,d+.09,u,.33,.18,.33)}}if(!n.p.length&&!n.photo)return null;let f=n.finish(Cr);return ae&&$2(f,n,!1),f.castShadow=!1,f}function ix(i,t){let e=new Map,n=-1e6,s=0;function r(o){o&&(i.remove(o),o.isInstancedMesh?o.dispose():o.traverse(f=>{f.material.userData.routes&&(f.material.userData.routes.dispose(),f.material.dispose()),f.isInstancedMesh?f.dispose():f.geometry.dispose()}))}function a(o,f,c=!1){if(!(!c&&Cs(n-o,s-f)<20)){n=o,s=f;for(let h of worlds){let m=function(b,w){if(!g.has(b)){let A=w();g.set(b,A),A&&(A.position.set(h.x,0,h.y),i.add(A))}return x.add(b),g.get(b)},T=function(b,w,A){let M=Math.floor((u-w)/b),E=Math.floor((u+w)/b),I=Math.floor((l-w)/b),H=Math.floor((l+w)/b);for(let _=M;_<=E;_++)for(let P=I;P<=H;P++){let D=(_+.5)*b,z=(P+.5)*b,V=Cs(D-u,z-l);V>w||ee(D)>1.25*h.w+b||ee(z)>1.25*h.h+b||A(_,P,V)}},u=o-h.x,l=f-h.y,d=e.get(h);if(ee(u)>1.25*h.w+2900||ee(l)>1.25*h.h+2900){if(d){for(let b of d.parts.values())r(b);e.delete(h)}continue}planRoads(h);let p=d||{parts:new Map,blocks:[]},g=p.parts,x=new Set;p.rotors=[],p.fleet=[],p.blocks=[],e.set(h,p);let y=m("p",()=>tx(h));if(y)for(let b of y.userData.blocks)ee(u-b[0])<510&&ee(l-b[1])<510&&p.blocks.push(b);for(let b=0;b<h.districts.length;b++){let w=h.districts[b],A=Cs(u-w.x,l-w.z);if(A>(w.kind==="ward"?1320:2300))continue;let M=A<(w.kind==="capital"?525:390),E=m("s"+b+":"+M,()=>ex(h,w,b,M));M&&p.blocks.push(...E.userData.blocks),E.userData.fleet&&p.fleet.push(...E.userData.fleet),E.userData.rotor&&p.rotors.push(E.userData.rotor)}T(n1,2620,(b,w,A)=>{let M=A<645;m("g"+b+":"+w+":"+M,()=>O8(h,b,w,M))});let v=t.mode==="lite",S=t.mode==="ultra";T(144,v?650:S?1030:870,(b,w,A)=>{let M=A<(v?105:S?225:160)?2:0;m("t"+b+":"+w+":"+M,()=>j2(h,b,w,M))}),ee(coastDistance(h,u,l))<510&&T(144,335,(b,w)=>m("beach"+b+":"+w,()=>nx(h,b,w))),T(48,v?74:S?142:113,(b,w)=>m("f"+b+":"+w,()=>j2(h,b,w,3)));for(let[b,w]of g)x.has(b)||(r(w),g.delete(b))}}}return{nearby:e,stream:a}}var sx=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function rx(i){let t=new qt,e=[],n=new Si;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let v of[-1,1]){n.part("round","#10263d",v*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",v*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[v*2,0,-5],[v*4,2,-10],.57);let S=new Si;S.tri([0,0,-6],[17*v,.4,1],[0,0,6],"#25a8b7"),S.tri([0,0,-6],[17*v,.4,1],[13*v,.5,-3],"#ffb23e"),S.tri([0,0,6],[17*v,.4,1],[7*v,.2,6],"#154771");for(let w=0;w<5;w++)S.part("ball","#ffe69e",(3+2*w)*v,.11*w,-2+.5*w,.63,.26,1.2);let b=S.finish();b.position.x=1.4*v,t.add(b),e.push(b)}t.add(n.finish()),i.add(t);let s=new qt,r=new Si,a=new Si;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let v of[-1,1])for(let S of[-1,1])r.part("cliff","#318579",4*v,3,2.35*S,1.63,8,1.54);for(let v=0;v<8;v++)r.part("ball","#47a085",6+v*1.85,7-v*.45,0,3,3-v*.32,3-v*.32),r.part("cone","#ff945f",v*2,12-v*.85,0,1.6-v*.14,4-v*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let v of[-1,1])a.part("round","#173345",-6.7,15.7,v*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,v*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,v],[-3,20,3*v],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let f=Z2.clone();for(let v of[s,t])v.traverse(S=>{S.isMesh&&(S.material=f)});let c=rand(4841),h=430,u=new Ce,l=new Ke(new Float32Array(3*h),3),d=Array.from({length:h},()=>[c()*86,c()*48,c()*86]);u.setAttribute("position",l);let p=new qr(u,new pr({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));p.material.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},p.frustumCulled=!1,i.add(p);let g={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},x=(v,S)=>v-S*Math.floor(v/S)-S*.5,m=-9999,y=0,T=!1;return(v,S,b,w,A,M,E)=>{let I=M.power*E;f.color.setRGB(1,1,1).lerp(M.stone,.73*I),f.emissive.copy(M.glow).multiplyScalar(.057*I);let H=S?.type;if(s.visible=["pine","forest","spore","cactus"].includes(H),s.visible){let R=v*.21,B=22+4*Bt(R),U=103+4*Ct(R);s.position.set(S.x+B,Rn(S,B,U),S.y+U),s.rotation.y=.28+.15*Ct(R),o.rotation.z=.24+.36*Ct(v*.8),o.rotation.x=.17*Bt(R)}Cs(b-m,A-y)>330&&(m=b,y=A,T=!S);let _=v*.19,P=m+Ct(_)*84,D=y-(T?142:34)-Bt(_)*56,z=islandAt(P,D),V=1-le((Cs(P-b,D-A)-58)/48),N=T?4+8*Ct(2*_)+V*(w+52):w+55+13*Ct(_);if(t.position.set(P,cn(N,z?Rn(z,P-z.x,D-z.y)+35:0),D),t.rotation.set(.09*Bt(2*_),-Qn/2-_,.17*Ct(_),"YXZ"),e[0].rotation.z=Ct(v*2)*.39,e[1].rotation.z=-e[0].rotation.z,p.visible=!!g[H]||I>.015,!p.visible)return;p.material.opacity=g[H]?.84:I*.83,p.material.size=.33+.24*M.magic*E,p.material.color.setHex(g[H]||16772524).lerp(M.glow,I);let k=["snow","sakura","sky","crystal"].includes(H);for(let R=0;R<h;R++){let[B,U,L]=d[R],C=1.2+I*3.4;l.setXYZ(R,b+x(B-b+Ct(v+R)*C+v*2,86),w+14+x(U-w+v*(k?-3:2)+I*Ct(v*.81+R)*3,48),A+x(L-A+Bt(v+R)*C,86))}l.needsUpdate=!0}}var i1=`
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
`,ox=i1+`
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
}`,Y2=ae?{sky:E2(i1),sea:A2(i1)}:null,ax=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,cx=i1+`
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
}`,ac={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function lx(i){let t=new Ce,e=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,f=n()*75,c=n()*120;e.push(o,f,c,o,f,c)}t.setAttribute("position",new $t(e,3));let s={clock:{value:0},force:{value:0}},r=new sl(t,new Ln({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let t=new zo({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=ae?rh:cl;let e=new ys,n=new Wn(61,1,.34,6500);e.fog=new tl(13494772,57e-5);let s=new Wo(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new Ho(16776703,10205642,1.85),a=new Go(16762497,0,47,1.5);e.add(s,s.target,r,a);let o={value:0},f={value:0},c=rx(e),h={value:0},u=(ae?o2:w2)(t,e,n,o,f,h),l=As(ae?12833757:13494772),d=As(ae?14722434:16755322),p=As(ae?2503247:3690377),g=new Et,x=As(16772816),m=As(9555967),y=As(16750417),T=lx(e),v={grain:Ma,surfaces:Xh,reliefs:qh,cloudRoll:S2(rand(819)),solar:{value:Rr()},luna:{value:Rr()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:As(16777215)},t:{value:0},dusk:o,night:f,horizonTint:{value:As(16777215)},zenith:{value:As(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:ac.clear[4]}},S=new ce(new rl(5260,42,24),new Ln({side:Xn,vertexShader:sx,fragmentShader:ae?Y2.sky:ox,uniforms:v,depthWrite:!1})),b=new ce(new vs(2,2,96,96),new Ln({vertexShader:ax,fragmentShader:ae?Y2.sea:cx,uniforms:v}));b.frustumCulled=!1,b.rotation.x=-Qn/2,e.add(S,b);let w=rand(905),A=new Ce,M=[];for(let et=0;et<120;et++)M.push((w()<.5?1:-1)*(1+w()*2),w(),w());A.setAttribute("position",new $t(M,3));let E=new qr(A,new pr({size:.56,color:15466495,transparent:!0,opacity:.82}));E.frustumCulled=!1,e.add(E);let I=m2(Si,{Group:qt}),H=Hl(Kn,{Group:qt});e.add(I.group,H),ae&&H.traverse(et=>{et.isMesh&&et.geometry.attributes.mat&&(et.material=_a.clone(),et.material.onBeforeCompile=ya.built(!0),et.material.customProgramCacheKey=()=>"real-boat")});let _=new Kn;for(let et=0;et<4;et++){let rt=et*1.53+.32,K=Ct(rt)*781,Y=Bt(rt)*781,G=125+et*20;_.part("ball","#776355",K,G,Y,58,32,49),_.part("cylinder","#88bd4a",K,G+20,Y,44,7,44);for(let it=0;it<7;it++)_.part("round","#fffdfa",K+Bt(it)*31,G-9,Y+Ct(it)*31,26,12,24),_.part("cone","#317b4c",K+Bt(it)*26,G+33,Y+Ct(it)*26,8,26,8);_.part("cylinder","#ffdf9d",K,G+38,Y,10,31,10),_.part("cone","#198287",K,G+66,Y,13,29,13)}let P=_.finish();e.add(P);let D=new Kn;for(let et=0;et<45;et++){let rt=et*2.4,K=69+w()*270,Y=38+w()*117,G=Ct(rt)*K,it=Bt(rt)*K;D.part("round",et%3?"#ff6b32":"#ffb44e",G,Y,it,1.65,2.7,1.65),D.part("cylinder","#77333d",G,Y-2,it,1.27,.42,1.27),D.part("ball","#fff3ad",G,Y-2.3,it,.74,.85,.74),D.part("box","#e34530",G,Y-3.61,it,.25,2,.13)}let z=D.finish(Cr);z.castShadow=!1,e.add(z);let V=[];for(let et=0;et<9;et++){let rt=new qt;for(let K of[-1,1]){let Y=new Kn;Y.tri([0,0,0],[K*2,.5,0],[0,0,1.1],"#fffefa"),Y.tri([K*2,.5,0],[K*3.4,.22,.6],[0,0,1.1],"#fffbec"),rt.add(Y.finish())}V.push(rt),e.add(rt)}let N={mode:"balanced"},{nearby:k,stream:R}=ix(e,N),B=x2(e,Kn,Rn),U=D2(e,Si,Rn),L=F2(e,Si,Rn,worlds,climateAt),C=b2(e,Si,Rn,worlds),O=d2(e,Si,Rn),X=B2(e,Si,Rn),Q=U2(Si,e,Rn,k),Z=g2(e,Si,Kn,ga,islandAt,I),J=null;function F(et,rt,K,Y){let G=et/1e3,it=Play.cave,ut=it.x,ct=it.z,dt=Z.below;if(!J){J=e.children.filter(gt=>gt.visible&&!gt.isLight&&gt!==Z.group&&gt!==Z.points&&gt!==dt.g&&gt!==I.group&&gt!==s.target);for(let gt of J)gt.visible=!1}e.background=dt.color,e.fog.color.copy(dt.color),e.fog.density=.0085,s.intensity=.35,s.color.copy(m),s.position.set(ut+40,90,ct+60),s.target.position.set(ut,0,ct),r.intensity=it.dark?.28:.85,r.color.set(dt.lampc),a.color.set(16767392),a.position.set(ut,6.5,ct),a.intensity=it.dark?70:120,I.group.userData.tick(G,walking,gait),(walking||Play.facing>Play.time)&&($=Qn/2-dir);let St=jumpHeight();I.group.visible=!Y,H.visible=!1,E.visible=!1,I.group.position.set(ut,St+(walking?.19*ee(Ct(gait)):0),ct),I.group.rotation.y=$,Play.pose(G,Z);let bt=cn(.74,Ti(1.3,K+.45)),Rt=30/zoom;Y?(n.position.set(ut,5.5+St,ct),n.lookAt(ut+Ct(rt),5.5+St+Math.tan(.28-K),ct-Bt(rt))):(n.position.set(ut-Ct(rt)*Rt*Bt(bt),3+Ct(bt)*Rt,ct+Bt(rt)*Rt*Bt(bt)),n.lookAt(ut+Ct(rt)*3,2.5,ct-Bt(rt)*3)),va.value.y=-1e4,lc.value.set(ut,3,ct),o.value=0,f.value=.4,ba.value=G,u()}nt.stage=Z,nt.folk=Mr;let $=Qn,j=1,q=0,W=0,ot=0;function ft(){let et=N.mode==="lite",rt=N.mode==="ultra",K=et?82e4:rt?4e6:185e4;j=Math.min(rt?cn(1.35,devicePixelRatio||1):devicePixelRatio||1,et?.87:rt?2.35:1.55,pu(K/(innerWidth*innerHeight))),t.setPixelRatio(j),t.setSize(globalThis.pirateViewport?.width||innerWidth,globalThis.pirateViewport?.height||innerHeight,!1),n.aspect=(globalThis.pirateViewport?.width||innerWidth)/(globalThis.pirateViewport?.height||innerHeight),n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}ft(),addEventListener("resize",ft);function nt(et,rt,K,Y,G){let it=typeof Play<"u"&&Play.on;if(it&&Play.cave&&Z.below)return F(et,K,Y,G);if(J){for(let Ee of J)Ee.visible=!0;J=null,e.background=null,a.color.set(16762497)}let ut=player.x,ct=player.y,dt=et/1e3,St=ga(rt,ut,ct),{weather:bt,strength:Rt,offshore:gt,coast:pt}=rt?{weather:rt.weather,strength:1}:climateAt(ut,ct),[Tt,It,Dt,Pt,Ut]=ac[bt]||ac.clear,Ft=Pt*Rt,Gt=bt==="aurora"?Rt:0,ht=Bt(dt*Vn/360),_t=f.value=le((.08-ht)*2.3),tt=o.value=le(1-ee(ht-.08)*2.1),lt=dt*Vn/360,mt=v.solar.value.set(.47-.38*Ct(lt),.41*ht+.044,-.88).normalize(),yt=v.luna.value.set(-.36+.4*Ct(lt),-.42*ht+.03,-.9).normalize();s.intensity=(2.32-_t*1.16)*(1-Ft*.61),s.color.copy(x).lerp(y,tt).lerp(m,_t),r.intensity=1.91-.97*_t-.31*tt,r.color.setHex(16776703).lerp(m,_t).lerp(_n(Tt),Rt*.25),e.fog.color.copy(l).lerp(_n(Tt),Rt).lerp(d,tt*.91).lerp(p,_t*.94),e.fog.density=ac.clear[4]+(Ut-ac.clear[4])*Rt;let At=rt||pt,Nt=At?qi(At,ut-At.x,ct-At.y):Ka,Ht=rt?1:1-le(gt/650),Lt=Nt.dark*Ht,Xt=Nt.magic*Ht,Wt=Nt.power*Ht;a.position.set(ut,St+6,ct),a.intensity=(3+41*_t)*Lt,c(dt,rt,ut,St,ct,Nt,Ht),v.gloom.value=Lt,v.spell.value=Xt,v.joy.value=Nt.play*Ht,v.ember.value=Nt.red*Ht,v.realmSky.value.copy(Nt.sky).lerp(_n(9413557),ae?.45:0).multiplyScalar(1-.83*_t).convertLinearToSRGB(),(ae?e.fog.color.lerp(g.copy(Nt.fog).lerp(_n(11451590),.5),Wt*.72):e.fog.color.lerp(Nt.fog,Wt*.89)).multiplyScalar(1-Wt*.66*_t),e.fog.density+=Nt.mist*Ht,s.intensity*=1-.63*Lt+.17*Xt,s.color.lerp(Nt.glow,Wt*.31),r.color.lerp(Nt.fog,Wt*.48),r.intensity*=1-.41*Lt+.15*Xt,v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.zenith.value.copy(_n(It)).multiplyScalar(1-_t*.92).convertLinearToSRGB(),v.fogfall.value=e.fog.density,v.veil.value=Rt*Dt,v.storm.value=Ft,v.t.value=dt,v.curtain.value=Gt*(.56+.44*_t),v.bow.value=(1-Lt)*(bt==="bloom"||bt==="rain"?Rt:0)*(1-_t),h.value=At?.alien?Ht:0,h.value&&(Jd(At.alien,Ht,e,r,s,v,_t),v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.fogfall.value=e.fog.density),T(dt,Ft),R(ut,ct),va.value.y=-1e4,O(dt,rt,ut,ct,N.mode,va.value),nt.visitor=C.update(dt,rt,ut,ct,N.mode),L(dt,rt,ut,St,ct),U(dt,rt,ut,ct),nt.action=B(dt,rt,ut,ct);for(let Ee of k.values())Ee.fleet.forEach((Fe,hi)=>Fe.position.y=.26*Ct(dt*1.6+hi*2));Q(dt,rt,ut,ct,Nt,N.mode),X(dt,rt,ut,ct,_t,dir,gt);for(let Ee of k.values())for(let Fe of Ee.rotors)Fe.rotation.z=dt*.44;b.position.set(ut,0,ct),S.position.set(ut,St,ct),P.position.set(ut,cn(St+40,rt?.type==="sky"?525:154)+Ct(dt*.3)*6,ct),z.visible=!!rt&&["spore","sakura","town"].includes(rt.type),z.visible&&z.position.set(rt.x+Ct(dt*.13)*21,23+Ct(dt*.31)*7,rt.y+Bt(dt*.11)*19),P.visible=rt?.type==="sky"||bt==="bloom"&&Rt>.45,s.target.position.set(ut,St,ct),s.position.copy(mt).lerp(yt,_t),s.position.y=cn(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let Ee=0;Ee<V.length;Ee++){let Fe=V[Ee],hi=dt*.11+Ee*.74;Fe.position.set(ut+Ct(hi)*(90+12*Ee),38+St+Ct(Ee*5)*12,ct+Bt(hi)*131),Fe.rotation.y=hi,Fe.children[0].rotation.z=Ct(dt*4+Ee)*.4,Fe.children[1].rotation.z=-Fe.children[0].rotation.z}if(ba.value=dt,I.group.userData.tick(dt,walking,gait),H.userData.tick(dt,walking),(walking||dir===-Qn/2||it&&Play.facing>Play.time)&&($=Qn/2-dir),!walking&&I.group.userData.bones){let Ee=cn(0,Bt($+K));I.group.userData.bones.head.rotation.x-=Ee*Ti(.21,cn(0,Y-.11)*.54)}I.group.visible=!!rt&&!G,H.visible=!rt&&!G;let fe=rt&&typeof jumpHeight=="function"?jumpHeight():0;I.group.position.set(ut,St+fe+(walking?.19*ee(Ct(gait)):0),ct),I.group.rotation.y=$;for(let Ee=0;Ee<2;Ee++){let Fe=walking?Ct(gait+Ee*Qn):0;I.legs[Ee].rotation.x=Fe*.69+fe*(Ee?.15:-.2),I.arms[Ee].rotation.x=-Fe*.52-fe*.26}let ti=Ct(ut*.086+ct*.044+dt*1.45)+.57*Bt(ut*.14-ct*.094-dt*1.93);H.position.set(ut,.16+ti*(.26+.23*Ft),ct),H.rotation.set(.03*Ct(dt),$,.055*Ct(1.5*dt),"YXZ");let ei=(rt?25:42)/zoom,$s=rt?5.5+fe*(G?1:.32):9;if(E.visible=walking&&!rt,E.visible){E.position.set(ut,0,ct),E.rotation.y=$;let Ee=A.attributes.position;for(let Fe=0;Fe<120;Fe++){let hi=(M[Fe*3+2]+dt*1.3)%1;Ee.setXYZ(Fe,M[Fe*3]*(1+hi*1.9),.15+M[Fe*3+1]*(1-hi),-3-23*hi)}Ee.needsUpdate=!0}if(it&&Play.pose(dt,Z,{fog:e.fog,light:s,ambient:r,lantern:a,boat:H}),G)n.position.set(ut,St+$s,ct),n.lookAt(ut+Ct(K),St+$s+Math.tan(.28-Y),ct-Bt(K));else{let Ee=ut-Ct(K)*ei*Bt(Y),Fe=ct+Bt(K)*ei*Bt(Y),hi=islandAt(Ee,Fe);n.position.set(Ee,cn(St+$s+Ct(Y)*ei,2+ga(hi,Ee,Fe)),Fe),n.lookAt(ut,St+$s+ei*.173,ct)}it&&Play.shake>0&&(n.position.x+=(Math.random()-.5)*Play.shake,n.position.y+=(Math.random()-.5)*Play.shake),lc.value.set(ut,St+3,ct),u();let ro=et-q;q=et,ro>0&&ro<2e3&&(ot+=ro,++W===25&&(N.mode!=="ultra"&&ot/25>32&&j>.77&&(j*=.83,t.setPixelRatio(j)),ot=W=0))}return nt.grade=(et,rt,K,Y,G)=>Math.abs(ga(et,rt+Y*10,K+G*10)-ga(et,rt,K))*.1,nt.landAt=et=>{let rt=islandAt(et.x,et.y);if(!rt)return;R(et.x,et.y,!0);let K=k.get(rt).blocks.slice();if(rt.type==="ridge"){for(let[G,it]of k)if(G!==rt&&G.type==="ridge")for(let[ut,ct,dt]of it.blocks)K.push([ut+G.x-rt.x,ct+G.y-rt.y,dt])}let Y=(G,it)=>!K.some(([ut,ct,dt])=>(G-rt.x-ut)**2+(it-rt.y-ct)**2<dt*dt);if(!Y(et.x,et.y))for(let G=3;G<cn(rt.w,rt.h);G+=3)for(let it=0;it<36;it++){let ut=et.x+Ct(it*Vn/36)*G,ct=et.y+Bt(it*Vn/36)*G;if(Y(ut,ct)&&islandAt(ut,ct)===rt){et.x=ut,et.y=ct;return}}},nt.blocked=(et,rt)=>{let K=islandAt(et,rt),Y=k.get(K);if(!Y)return!1;function G(it,ut){return ut.blocks.some(([ct,dt,St])=>{let bt=it.x+ct,Rt=it.y+dt,gt=(et-bt)**2+(rt-Rt)**2;return gt<St*St&&gt<(player.x-bt)**2+(player.y-Rt)**2})}if(G(K,Y))return!0;if(K.type==="ridge"){for(let[it,ut]of k)if(it!==K&&it.type==="ridge"&&G(it,ut))return!0}return!1},nt.free=(et,rt)=>{let K=islandAt(et,rt),Y=k.get(K);return!!Y&&!Y.blocks.some(([G,it,ut])=>(et-K.x-G)**2+(rt-K.y-it)**2<(ut+1.5)**2)},nt.height=(et,rt)=>ga(islandAt(et,rt),et,rt),nt.legend=Kl,nt.sightings=L.sites,nt.quality=et=>{if(!["lite","balanced","ultra"].includes(et)||et===N.mode)return;N.mode=et,ot=W=0,Wh.value=et==="lite"?0:1;let rt=et==="ultra"?2048:et==="lite"?512:1024;s.shadow.mapSize.set(rt,rt),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),t.shadowMap.enabled=et!=="lite",ft(),R(player.x,player.y,!0)},nt.operate=B.activate,nt.skySpecies=ru,nt.visitors=C,nt.population=et=>[u2(et),Kl(et)].filter(Boolean).join(" \xB7 "),nt.realm=qi,nt.routeNames=e2,nt};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
