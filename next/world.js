/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var V2=0,cu=1,H2=2;var Yc=1,Xf=2,Ss=3,Ks=0,Wn=1,Pn=2,$s=0,lo=1,lu=2,fu=3,hu=4,G2=5,Ar=100,W2=101,X2=102,q2=103,j2=104,Y2=200,Z2=201,J2=202,$2=203,E1=204,A1=205,Q2=206,K2=207,tp=208,ep=209,np=210,ip=211,sp=212,rp=213,op=214,C1=0,R1=1,P1=2,po=3,I1=4,L1=5,D1=6,U1=7,qf=0,ap=1,cp=2,Qs=0,lp=1,fp=2,hp=3,up=4,dp=5,pp=6,mp=7,uu="attached",gp="detached",A0=300,mo=301,go=302,k1=303,N1=304,Zc=306,ki=1e3,Pr=1001,F1=1002,Si=1003,xp=1004;var qa=1005;var di=1006,Xl=1007;var wi=1008;var Cs=1009,C0=1010,R0=1011,pa=1012,jf=1013,Zi=1014,Yi=1015,ba=1016,Yf=1017,Zf=1018,xo=1020,P0=35902,I0=1021,L0=1022,Ui=1023,D0=1024,U0=1025,fo=1026,vo=1027,Jf=1028,$f=1029,k0=1030,Qf=1031;var Kf=1033,bc=33776,Mc=33777,wc=33778,Sc=33779,z1=35840,O1=35841,B1=35842,V1=35843,H1=36196,G1=37492,W1=37496,X1=37808,q1=37809,j1=37810,Y1=37811,Z1=37812,J1=37813,$1=37814,Q1=37815,K1=37816,tf=37817,ef=37818,nf=37819,sf=37820,rf=37821,Tc=36492,of=36494,af=36495,N0=36283,cf=36284,lf=36285,ff=36286;var Ec=2300,hf=2301,ql=2302,du=2400,pu=2401,mu=2402;var vp=3200,yp=3201;var th=0,_p=1,Js="",Rn="srgb",Eo="srgb-linear",Jc="linear",Fe="srgb";var jr=7680;var gu=519,bp=512,Mp=513,wp=514,F0=515,Sp=516,Tp=517,Ep=518,Ap=519,xu=35044;var vu="300 es",Es=2e3,Ac=2001,tr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var jl=Math.PI/180,uf=180/Math.PI;function Ao(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function hi(i,t,e){return Math.max(t,Math.min(e,i))}function Cp(i,t){return(i%t+t)%t}function Yl(i,t,e){return(1-e)*i+e*t}function na(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ie=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ue=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],g=s[0],x=s[3],m=s[6],_=s[1],T=s[4],v=s[7],S=s[2],b=s[5],M=s[8];return r[0]=a*g+o*_+l*S,r[3]=a*x+o*T+l*b,r[6]=a*m+o*v+l*M,r[1]=c*g+h*_+u*S,r[4]=c*x+h*T+u*b,r[7]=c*m+h*v+u*M,r[2]=f*g+d*_+p*S,r[5]=f*x+d*T+p*b,r[8]=f*m+d*v+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=f*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Zl.makeScale(t,e)),this}rotate(t){return this.premultiply(Zl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Zl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zl=new ue;function z0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rp(){let i=Cc("canvas");return i.style.display="block",i}var yu={};function ha(i){i in yu||(yu[i]=!0,console.warn(i))}function Pp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ip(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Lp(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Se={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Fe&&(i.r=As(i.r),i.g=As(i.g),i.b=As(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Fe&&(i.r=ho(i.r),i.g=ho(i.g),i.b=ho(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Js?Jc:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function As(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ho(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _u=[.64,.33,.3,.6,.15,.06],bu=[.2126,.7152,.0722],Mu=[.3127,.329],wu=new ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Se.define({[Eo]:{primaries:_u,whitePoint:Mu,transfer:Jc,toXYZ:wu,fromXYZ:Su,luminanceCoefficients:bu,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:_u,whitePoint:Mu,transfer:Fe,toXYZ:wu,fromXYZ:Su,luminanceCoefficients:bu,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}});var Yr,df=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yr===void 0&&(Yr=Cc("canvas")),Yr.width=t.width,Yr.height=t.height;let n=Yr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=As(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(As(e[n]/255)*255):e[n]=As(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Dp=0,Rc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ao(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Jl(s[a].image)):r.push(Jl(s[a]))}else r=Jl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Jl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?df.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Up=0,Xn=class i extends tr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Pr,s=Pr,r=di,a=wi,o=Ui,l=Cs,c=i.DEFAULT_ANISOTROPY,h=Js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=Ao(),this.name="",this.source=new Rc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ue,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==A0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ki:t.x=t.x-Math.floor(t.x);break;case Pr:t.x=t.x<0?0:1;break;case F1:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ki:t.y=t.y-Math.floor(t.y);break;case Pr:t.y=t.y<0?0:1;break;case F1:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=A0;Xn.DEFAULT_ANISOTROPY=1;var Pe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],g=l[2],x=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+g)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,v=(d+1)/2,S=(m+1)/2,b=(h+f)/4,M=(u+g)/4,R=(p+x)/4;return T>v&&T>S?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=b/n,r=M/n):v>S?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=R/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=M/r,s=R/r),this.set(n,s,r,e),this}let _=Math.sqrt((x-p)*(x-p)+(u-g)*(u-g)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(x-p)/_,this.y=(u-g)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pf=class extends tr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Pe(0,0,t,e),this.scissorTest=!1,this.viewport=new Pe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Xn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Rc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ti=class extends pf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},yo=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Si,this.minFilter=Si,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var mf=class extends Xn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Si,this.minFilter=Si,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(u!==g||l!==f||c!==d||h!==p){let x=1-o,m=l*f+c*d+h*p+u*g,_=m>=0?1:-1,T=1-m*m;if(T>Number.EPSILON){let S=Math.sqrt(T),b=Math.atan2(S,m*_);x=Math.sin(x*b)/S,o=Math.sin(o*b)/S}let v=o*_;if(l=l*x+f*v,c=c*x+d*v,h=h*x+p*v,u=u*x+g*v,x===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(hi(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},it=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $l.copy(this).projectOnVector(t),this.sub($l)}reflect(t){return this.sub($l.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$l=new it,Tu=new ye,cs=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xi):Xi.fromBufferAttribute(r,a),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ia),Ya.subVectors(this.max,ia),Zr.subVectors(t.a,ia),Jr.subVectors(t.b,ia),$r.subVectors(t.c,ia),Ws.subVectors(Jr,Zr),Xs.subVectors($r,Jr),_r.subVectors(Zr,$r);let e=[0,-Ws.z,Ws.y,0,-Xs.z,Xs.y,0,-_r.z,_r.y,Ws.z,0,-Ws.x,Xs.z,0,-Xs.x,_r.z,0,-_r.x,-Ws.y,Ws.x,0,-Xs.y,Xs.x,0,-_r.y,_r.x,0];return!Ql(e,Zr,Jr,$r,Ya)||(e=[1,0,0,0,1,0,0,0,1],!Ql(e,Zr,Jr,$r,Ya))?!1:(Za.crossVectors(Ws,Xs),e=[Za.x,Za.y,Za.z],Ql(e,Zr,Jr,$r,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ys=[new it,new it,new it,new it,new it,new it,new it,new it],Xi=new it,ja=new cs,Zr=new it,Jr=new it,$r=new it,Ws=new it,Xs=new it,_r=new it,ia=new it,Ya=new it,Za=new it,br=new it;function Ql(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){br.fromArray(i,r);let o=s.x*Math.abs(br.x)+s.y*Math.abs(br.y)+s.z*Math.abs(br.z),l=t.dot(br),c=e.dot(br),h=n.dot(br);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var kp=new cs,sa=new it,Kl=new it,Ji=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);let e=sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Kl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(Kl)),this.expandByPoint(sa.copy(t.center).sub(Kl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},_s=new it,t1=new it,Ja=new it,qs=new it,e1=new it,$a=new it,n1=new it,_o=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){t1.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),qs.copy(this.origin).sub(t1);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ja),o=qs.dot(this.direction),l=-qs.dot(Ja),c=qs.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let g=1/h;u*=g,f*=g,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(t1).addScaledVector(Ja,f),d}intersectSphere(t,e){_s.subVectors(t.center,this.origin);let n=_s.dot(this.direction),s=_s.dot(_s)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,n,s,r){e1.subVectors(e,t),$a.subVectors(n,t),n1.crossVectors(e1,$a);let a=this.direction.dot(n1),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qs.subVectors(this.origin,t);let l=o*this.direction.dot($a.crossVectors(qs,$a));if(l<0)return null;let c=o*this.direction.dot(e1.cross(qs));if(c<0||l+c>a)return null;let h=-o*qs.dot(n1);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,g,x)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=d,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Qr.setFromMatrixColumn(t,0).length(),r=1/Qr.setFromMatrixColumn(t,1).length(),a=1/Qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-g*c,e[9]=-o*l,e[2]=g-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f+g*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=g+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,g=c*u;e[0]=f-g*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=g-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,g=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+g,e[1]=l*u,e[5]=g*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-g*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+g,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=g*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Np,t,Fp)}lookAt(t,e,n){let s=this.elements;return bi.subVectors(t,e),bi.lengthSq()===0&&(bi.z=1),bi.normalize(),js.crossVectors(n,bi),js.lengthSq()===0&&(Math.abs(n.z)===1?bi.x+=1e-4:bi.z+=1e-4,bi.normalize(),js.crossVectors(n,bi)),js.normalize(),Qa.crossVectors(bi,js),s[0]=js.x,s[4]=Qa.x,s[8]=bi.x,s[1]=js.y,s[5]=Qa.y,s[9]=bi.y,s[2]=js.z,s[6]=Qa.z,s[10]=bi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],g=n[6],x=n[10],m=n[14],_=n[3],T=n[7],v=n[11],S=n[15],b=s[0],M=s[4],R=s[8],w=s[12],E=s[1],I=s[5],V=s[9],y=s[13],P=s[2],U=s[6],k=s[10],B=s[14],z=s[3],D=s[7],C=s[11],F=s[15];return r[0]=a*b+o*E+l*P+c*z,r[4]=a*M+o*I+l*U+c*D,r[8]=a*R+o*V+l*k+c*C,r[12]=a*w+o*y+l*B+c*F,r[1]=h*b+u*E+f*P+d*z,r[5]=h*M+u*I+f*U+d*D,r[9]=h*R+u*V+f*k+d*C,r[13]=h*w+u*y+f*B+d*F,r[2]=p*b+g*E+x*P+m*z,r[6]=p*M+g*I+x*U+m*D,r[10]=p*R+g*V+x*k+m*C,r[14]=p*w+g*y+x*B+m*F,r[3]=_*b+T*E+v*P+S*z,r[7]=_*M+T*I+v*U+S*D,r[11]=_*R+T*V+v*k+S*C,r[15]=_*w+T*y+v*B+S*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],g=t[7],x=t[11],m=t[15];return p*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+g*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+x*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],g=t[13],x=t[14],m=t[15],_=u*x*c-g*f*c+g*l*d-o*x*d-u*l*m+o*f*m,T=p*f*c-h*x*c-p*l*d+a*x*d+h*l*m-a*f*m,v=h*g*c-p*u*c+p*o*d-a*g*d-h*o*m+a*u*m,S=p*u*l-h*g*l-p*o*f+a*g*f+h*o*x-a*u*x,b=e*_+n*T+s*v+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/b;return t[0]=_*M,t[1]=(g*f*r-u*x*r-g*s*d+n*x*d+u*s*m-n*f*m)*M,t[2]=(o*x*r-g*l*r+g*s*c-n*x*c-o*s*m+n*l*m)*M,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*M,t[4]=T*M,t[5]=(h*x*r-p*f*r+p*s*d-e*x*d-h*s*m+e*f*m)*M,t[6]=(p*l*r-a*x*r-p*s*c+e*x*c+a*s*m-e*l*m)*M,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*M,t[8]=v*M,t[9]=(p*u*r-h*g*r-p*n*d+e*g*d+h*n*m-e*u*m)*M,t[10]=(a*g*r-p*o*r+p*n*c-e*g*c-a*n*m+e*o*m)*M,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*M,t[12]=S*M,t[13]=(h*g*s-p*u*s+p*n*f-e*g*f-h*n*x+e*u*x)*M,t[14]=(p*o*s-a*g*s-p*n*l+e*g*l+a*n*x-e*o*x)*M,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,g=a*h,x=a*u,m=o*u,_=l*c,T=l*h,v=l*u,S=n.x,b=n.y,M=n.z;return s[0]=(1-(g+m))*S,s[1]=(d+v)*S,s[2]=(p-T)*S,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(f+m))*b,s[6]=(x+_)*b,s[7]=0,s[8]=(p+T)*M,s[9]=(x-_)*M,s[10]=(1-(f+g))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Qr.set(s[0],s[1],s[2]).length(),a=Qr.set(s[4],s[5],s[6]).length(),o=Qr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],qi.copy(this);let c=1/r,h=1/a,u=1/o;return qi.elements[0]*=c,qi.elements[1]*=c,qi.elements[2]*=c,qi.elements[4]*=h,qi.elements[5]*=h,qi.elements[6]*=h,qi.elements[8]*=u,qi.elements[9]*=u,qi.elements[10]*=u,e.setFromRotationMatrix(qi),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Es){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,p;if(o===Es)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Ac)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Es){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,p,g;if(o===Es)p=(a+r)*u,g=-2*u;else if(o===Ac)p=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qr=new it,qi=new ve,Np=new it(0,0,0),Fp=new it(1,1,1),js=new it,Qa=new it,bi=new it,Eu=new ve,Au=new ye,rn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(hi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hi(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(hi(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-hi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(hi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-hi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Au.setFromEuler(this),this.setFromQuaternion(Au,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var Pc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zp=0,Cu=new it,Kr=new ye,bs=new ve,Ka=new it,ra=new it,Op=new it,Bp=new ye,Ru=new it(1,0,0),Pu=new it(0,1,0),Iu=new it(0,0,1),Lu={type:"added"},Vp={type:"removed"},to={type:"childadded",child:null},i1={type:"childremoved",child:null},ln=class i extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=Ao(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new rn,n=new ye,s=new it(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new ue}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Kr.setFromAxisAngle(t,e),this.quaternion.multiply(Kr),this}rotateOnWorldAxis(t,e){return Kr.setFromAxisAngle(t,e),this.quaternion.premultiply(Kr),this}rotateX(t){return this.rotateOnAxis(Ru,t)}rotateY(t){return this.rotateOnAxis(Pu,t)}rotateZ(t){return this.rotateOnAxis(Iu,t)}translateOnAxis(t,e){return Cu.copy(t).applyQuaternion(this.quaternion),this.position.add(Cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ru,t)}translateY(t){return this.translateOnAxis(Pu,t)}translateZ(t){return this.translateOnAxis(Iu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ka.copy(t):Ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bs.lookAt(ra,Ka,this.up):bs.lookAt(Ka,ra,this.up),this.quaternion.setFromRotationMatrix(bs),s&&(bs.extractRotation(s.matrixWorld),Kr.setFromRotationMatrix(bs),this.quaternion.premultiply(Kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Lu),to.child=t,this.dispatchEvent(to),to.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),i1.child=t,this.dispatchEvent(i1),i1.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bs.multiply(t.parent.matrixWorld)),t.applyMatrix4(bs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Lu),to.child=t,this.dispatchEvent(to),to.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,Op),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Bp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new it(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ji=new it,Ms=new it,s1=new it,ws=new it,eo=new it,no=new it,Du=new it,r1=new it,o1=new it,a1=new it,c1=new Pe,l1=new Pe,f1=new Pe,Cr=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ji.subVectors(t,e),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ji.subVectors(s,e),Ms.subVectors(n,e),s1.subVectors(t,e);let a=ji.dot(ji),o=ji.dot(Ms),l=ji.dot(s1),c=Ms.dot(Ms),h=Ms.dot(s1),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ws)===null?!1:ws.x>=0&&ws.y>=0&&ws.x+ws.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ws)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ws.x),l.addScaledVector(a,ws.y),l.addScaledVector(o,ws.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return c1.setScalar(0),l1.setScalar(0),f1.setScalar(0),c1.fromBufferAttribute(t,e),l1.fromBufferAttribute(t,n),f1.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(c1,r.x),a.addScaledVector(l1,r.y),a.addScaledVector(f1,r.z),a}static isFrontFacing(t,e,n,s){return ji.subVectors(n,e),Ms.subVectors(t,e),ji.cross(Ms).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Ms.subVectors(this.a,this.b),ji.cross(Ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;eo.subVectors(s,n),no.subVectors(r,n),r1.subVectors(t,n);let l=eo.dot(r1),c=no.dot(r1);if(l<=0&&c<=0)return e.copy(n);o1.subVectors(t,s);let h=eo.dot(o1),u=no.dot(o1);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(eo,a);a1.subVectors(t,r);let d=eo.dot(a1),p=no.dot(a1);if(p>=0&&d<=p)return e.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(no,o);let x=h*p-d*u;if(x<=0&&u-h>=0&&d-p>=0)return Du.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Du,o);let m=1/(x+g+f);return a=g*m,o=f*m,e.copy(n).addScaledVector(eo,a).addScaledVector(no,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},O0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},tc={h:0,s:0,l:0};function h1(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=n,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Se.workingColorSpace){if(t=Cp(t,1),e=hi(e,0,1),n=hi(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=h1(a,r,t+1/3),this.g=h1(a,r,t),this.b=h1(a,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let n=O0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}copyLinearToSRGB(t){return this.r=ho(t.r),this.g=ho(t.g),this.b=ho(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return Se.fromWorkingColorSpace(Hn.copy(this),t),Math.round(hi(Hn.r*255,0,255))*65536+Math.round(hi(Hn.g*255,0,255))*256+Math.round(hi(Hn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(Hn.copy(this),e);let n=Hn.r,s=Hn.g,r=Hn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(Hn.copy(this),e),t.r=Hn.r,t.g=Hn.g,t.b=Hn.b,t}getStyle(t=Rn){Se.fromWorkingColorSpace(Hn.copy(this),t);let e=Hn.r,n=Hn.g,s=Hn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ys),this.setHSL(Ys.h+t,Ys.s+e,Ys.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ys),t.getHSL(tc);let n=Yl(Ys.h,tc.h,e),s=Yl(Ys.s,tc.s,e),r=Yl(Ys.l,tc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Hn=new Tt;Tt.NAMES=O0;var Hp=0,ls=class extends tr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=Ao(),this.name="",this.blending=lo,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=E1,this.blendDst=A1,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jr,this.stencilZFail=jr,this.stencilZPass=jr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(n.blending=this.blending),this.side!==Ks&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==E1&&(n.blendSrc=this.blendSrc),this.blendDst!==A1&&(n.blendDst=this.blendDst),this.blendEquation!==Ar&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==po&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==jr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==jr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==jr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ic=class extends ls{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=qf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var gn=new it,ec=new ie,cn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=Yi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ec.fromBufferAttribute(this,e),ec.applyMatrix3(t),this.setXY(e,ec.x,ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=na(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fi(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=na(e,this.array)),e}setX(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=na(e,this.array)),e}setY(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=na(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=na(e,this.array)),e}setW(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fi(e,this.array),n=fi(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fi(e,this.array),n=fi(n,this.array),s=fi(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fi(e,this.array),n=fi(n,this.array),s=fi(s,this.array),r=fi(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xu&&(t.usage=this.usage),t}};var er=class extends cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Lc=class extends cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var te=class extends cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gp=0,Di=new ve,u1=new ln,io=new it,Mi=new cs,oa=new cs,Cn=new it,ze=class i extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Ao(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(z0(t)?Lc:er)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,n){return Di.makeTranslation(t,e,n),this.applyMatrix4(Di),this}scale(t,e,n){return Di.makeScale(t,e,n),this.applyMatrix4(Di),this}lookAt(t){return u1.lookAt(t),u1.updateMatrix(),this.applyMatrix4(u1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new te(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Mi.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,Mi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,Mi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(Mi.min),this.boundingBox.expandByPoint(Mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(Mi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Cn.addVectors(Mi.min,oa.min),Mi.expandByPoint(Cn),Cn.addVectors(Mi.max,oa.max),Mi.expandByPoint(Cn)):(Mi.expandByPoint(oa.min),Mi.expandByPoint(oa.max))}Mi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Cn.fromBufferAttribute(o,c),l&&(io.fromBufferAttribute(t,c),Cn.add(io)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new cn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new it,l[R]=new it;let c=new it,h=new it,u=new it,f=new ie,d=new ie,p=new ie,g=new it,x=new it;function m(R,w,E){c.fromBufferAttribute(n,R),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,R),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,E),h.sub(c),u.sub(c),d.sub(f),p.sub(f);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(I),x.copy(u).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(I),o[R].add(g),o[w].add(g),o[E].add(g),l[R].add(x),l[w].add(x),l[E].add(x))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let R=0,w=_.length;R<w;++R){let E=_[R],I=E.start,V=E.count;for(let y=I,P=I+V;y<P;y+=3)m(t.getX(y+0),t.getX(y+1),t.getX(y+2))}let T=new it,v=new it,S=new it,b=new it;function M(R){S.fromBufferAttribute(s,R),b.copy(S);let w=o[R];T.copy(w),T.sub(S.multiplyScalar(S.dot(w))).normalize(),v.crossVectors(b,w);let I=v.dot(l[R])<0?-1:1;a.setXYZW(R,T.x,T.y,T.z,I)}for(let R=0,w=_.length;R<w;++R){let E=_[R],I=E.start,V=E.count;for(let y=I,P=I+V;y<P;y+=3)M(t.getX(y+0)),M(t.getX(y+1)),M(t.getX(y+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new it,r=new it,a=new it,o=new it,l=new it,c=new it,h=new it,u=new it;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),g=t.getX(f+1),x=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let g=0,x=l.length;g<x;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let m=0;m<h;m++)f[p++]=c[d++]}return new cn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uu=new ve,Mr=new _o,nc=new Ji,ku=new it,ic=new it,sc=new it,rc=new it,d1=new it,oc=new it,Nu=new it,ac=new it,Ie=class extends ln{constructor(t=new ze,e=new Ic){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){oc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(d1.fromBufferAttribute(u,t),a?oc.addScaledVector(d1,h):oc.addScaledVector(d1.sub(e),h))}e.add(oc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),nc.copy(n.boundingSphere),nc.applyMatrix4(r),Mr.copy(t.ray).recast(t.near),!(nc.containsPoint(Mr.origin)===!1&&(Mr.intersectSphere(nc,ku)===null||Mr.origin.distanceToSquared(ku)>(t.far-t.near)**2))&&(Uu.copy(r).invert(),Mr.copy(t.ray).applyMatrix4(Uu),!(n.boundingBox!==null&&Mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let x=f[p],m=a[x.materialIndex],_=Math.max(x.start,d.start),T=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,S=T;v<S;v+=3){let b=o.getX(v),M=o.getX(v+1),R=o.getX(v+2);s=cc(this,m,t,n,c,h,u,b,M,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let _=o.getX(x),T=o.getX(x+1),v=o.getX(x+2);s=cc(this,a,t,n,c,h,u,_,T,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=f.length;p<g;p++){let x=f[p],m=a[x.materialIndex],_=Math.max(x.start,d.start),T=Math.min(l.count,Math.min(x.start+x.count,d.start+d.count));for(let v=_,S=T;v<S;v+=3){let b=v,M=v+1,R=v+2;s=cc(this,m,t,n,c,h,u,b,M,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let _=x,T=x+1,v=x+2;s=cc(this,a,t,n,c,h,u,_,T,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function Wp(i,t,e,n,s,r,a,o){let l;if(t.side===Wn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Ks,o),l===null)return null;ac.copy(o),ac.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ac);return c<e.near||c>e.far?null:{distance:c,point:ac.clone(),object:i}}function cc(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ic),i.getVertexPosition(l,sc),i.getVertexPosition(c,rc);let h=Wp(i,t,e,n,ic,sc,rc,Nu);if(h){let u=new it;Cr.getBarycoord(Nu,ic,sc,rc,u),s&&(h.uv=Cr.getInterpolatedAttribute(s,o,l,c,u,new ie)),r&&(h.uv1=Cr.getInterpolatedAttribute(r,o,l,c,u,new ie)),a&&(h.normal=Cr.getInterpolatedAttribute(a,o,l,c,u,new it),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new it,materialIndex:0};Cr.getNormal(ic,sc,rc,f.normal),h.face=f,h.barycoord=u}return h}var Ir=class i extends ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new te(c,3)),this.setAttribute("normal",new te(h,3)),this.setAttribute("uv",new te(u,2));function p(g,x,m,_,T,v,S,b,M,R,w){let E=v/M,I=S/R,V=v/2,y=S/2,P=b/2,U=M+1,k=R+1,B=0,z=0,D=new it;for(let C=0;C<k;C++){let F=C*I-y;for(let N=0;N<U;N++){let L=N*E-V;D[g]=L*_,D[x]=F*T,D[m]=P,c.push(D.x,D.y,D.z),D[g]=0,D[x]=0,D[m]=b>0?1:-1,h.push(D.x,D.y,D.z),u.push(N/M),u.push(1-C/R),B+=1}}for(let C=0;C<R;C++)for(let F=0;F<M;F++){let N=f+F+U*C,L=f+F+U*(C+1),A=f+(F+1)+U*(C+1),O=f+(F+1)+U*C;l.push(N,L,O),l.push(L,A,O),z+=6}o.addGroup(d,z,w),d+=z,f+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function bo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qn(i){let t={};for(let e=0;e<i.length;e++){let n=bo(i[e]);for(let s in n)t[s]=n[s]}return t}function Xp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function B0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var qp={clone:bo,merge:Qn},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends ls{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=bo(t.uniforms),this.uniformsGroups=Xp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},nr=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=Es}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Zs=new it,Fu=new ie,zu=new ie,Gn=class extends nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=uf*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(jl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return uf*2*Math.atan(Math.tan(jl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zs.x,Zs.y).multiplyScalar(-t/Zs.z),Zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zs.x,Zs.y).multiplyScalar(-t/Zs.z)}getViewSize(t,e){return this.getViewBounds(t,Fu,zu),e.subVectors(zu,Fu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(jl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},so=-90,ro=1,gf=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Gn(so,ro,t,e);s.layers=this.layers,this.add(s);let r=new Gn(so,ro,t,e);r.layers=this.layers,this.add(r);let a=new Gn(so,ro,t,e);a.layers=this.layers,this.add(a);let o=new Gn(so,ro,t,e);o.layers=this.layers,this.add(o);let l=new Gn(so,ro,t,e);l.layers=this.layers,this.add(l);let c=new Gn(so,ro,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Es)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ac)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Dc=class extends Xn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:mo,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},xf=class extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Dc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ir(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:bo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Wn,blending:$s});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===wi&&(e.minFilter=di),new gf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},p1=new it,Zp=new it,Jp=new ue,Ts=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=p1.subVectors(n,e).cross(Zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(p1),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jp.getNormalMatrix(t),s=this.coplanarPoint(p1).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},wr=new Ji,lc=new it,ma=class{constructor(t=new Ts,e=new Ts,n=new Ts,s=new Ts,r=new Ts,a=new Ts){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Es){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],p=s[9],g=s[10],x=s[11],m=s[12],_=s[13],T=s[14],v=s[15];if(n[0].setComponents(l-r,f-c,x-d,v-m).normalize(),n[1].setComponents(l+r,f+c,x+d,v+m).normalize(),n[2].setComponents(l+a,f+h,x+p,v+_).normalize(),n[3].setComponents(l-a,f-h,x-p,v-_).normalize(),n[4].setComponents(l-o,f-u,x-g,v-T).normalize(),e===Es)n[5].setComponents(l+o,f+u,x+g,v+T).normalize();else if(e===Ac)n[5].setComponents(o,u,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),wr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),wr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(wr)}intersectsSprite(t){return wr.center.set(0,0,0),wr.radius=.7071067811865476,wr.applyMatrix4(t.matrixWorld),this.intersectsSphere(wr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(lc.x=s.normal.x>0?t.max.x:t.min.x,lc.y=s.normal.y>0?t.max.y:t.min.y,lc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(lc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function V0(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function $p(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,p)=>d.start-p.start);let f=0;for(let d=1;d<u.length;d++){let p=u[f],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,u[f]=g)}u.length=f+1;for(let d=0,p=u.length;d<p;d++){let g=u[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var fs=class i extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],g=[],x=[];for(let m=0;m<h;m++){let _=m*f-a;for(let T=0;T<c;T++){let v=T*u-r;p.push(v,-_,0),g.push(0,0,1),x.push(T/o),x.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let T=_+c*m,v=_+c*(m+1),S=_+1+c*(m+1),b=_+1+c*m;d.push(T,v,b),d.push(v,S,b)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(g,3)),this.setAttribute("uv",new te(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Qp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kp=`#ifdef USE_ALPHAHASH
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
#endif`,t3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,e3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,n3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,i3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,s3=`#ifdef USE_AOMAP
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
#endif`,r3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,o3=`#ifdef USE_BATCHING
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
#endif`,a3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,c3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,l3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,h3=`#ifdef USE_IRIDESCENCE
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
#endif`,u3=`#ifdef USE_BUMPMAP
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
#endif`,d3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,p3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,m3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,g3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,y3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,b3=`#define PI 3.141592653589793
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
} // validated`,M3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,w3=`vec3 transformedNormal = objectNormal;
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
#endif`,S3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,E3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,A3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C3="gl_FragColor = linearToOutputTexel( gl_FragColor );",R3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P3=`#ifdef USE_ENVMAP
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
#endif`,I3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,L3=`#ifdef USE_ENVMAP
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
#endif`,D3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U3=`#ifdef USE_ENVMAP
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
#endif`,k3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,N3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,F3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,O3=`#ifdef USE_GRADIENTMAP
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
}`,B3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,H3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,G3=`uniform bool receiveShadow;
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
#endif`,W3=`#ifdef USE_ENVMAP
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
#endif`,X3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Y3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Z3=`PhysicalMaterial material;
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
#endif`,J3=`struct PhysicalMaterial {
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
}`,$3=`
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
#endif`,Q3=`#if defined( RE_IndirectDiffuse )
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
#endif`,K3=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,tm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,em=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,im=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,om=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,am=`#if defined( USE_POINTS_UV )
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
#endif`,cm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,um=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dm=`#ifdef USE_MORPHTARGETS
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
#endif`,pm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_m=`#ifdef USE_NORMALMAP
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
#endif`,bm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Em=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Am=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Im=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Um=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Nm=`float getShadowMask() {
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
}`,Fm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zm=`#ifdef USE_SKINNING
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
#endif`,Om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Bm=`#ifdef USE_SKINNING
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
#endif`,Vm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xm=`#ifdef USE_TRANSMISSION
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
#endif`,qm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ym=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$m=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qm=`uniform sampler2D t2D;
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
}`,Km=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,e4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,i4=`#include <common>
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
}`,s4=`#if DEPTH_PACKING == 3200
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
}`,r4=`#define DISTANCE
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
}`,o4=`#define DISTANCE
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
}`,a4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,c4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l4=`uniform float scale;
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
}`,f4=`uniform vec3 diffuse;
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
}`,h4=`#include <common>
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
}`,u4=`uniform vec3 diffuse;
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
}`,d4=`#define LAMBERT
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
}`,p4=`#define LAMBERT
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
}`,m4=`#define MATCAP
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
}`,g4=`#define MATCAP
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
}`,x4=`#define NORMAL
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
}`,v4=`#define NORMAL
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
}`,y4=`#define PHONG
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
}`,_4=`#define PHONG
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
}`,b4=`#define STANDARD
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
}`,M4=`#define STANDARD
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
}`,w4=`#define TOON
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
}`,S4=`#define TOON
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
}`,T4=`uniform float size;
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
}`,E4=`uniform vec3 diffuse;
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
}`,A4=`#include <common>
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
}`,C4=`uniform vec3 color;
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
}`,R4=`uniform float rotation;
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
}`,P4=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Qp,alphahash_pars_fragment:Kp,alphamap_fragment:t3,alphamap_pars_fragment:e3,alphatest_fragment:n3,alphatest_pars_fragment:i3,aomap_fragment:s3,aomap_pars_fragment:r3,batching_pars_vertex:o3,batching_vertex:a3,begin_vertex:c3,beginnormal_vertex:l3,bsdfs:f3,iridescence_fragment:h3,bumpmap_pars_fragment:u3,clipping_planes_fragment:d3,clipping_planes_pars_fragment:p3,clipping_planes_pars_vertex:m3,clipping_planes_vertex:g3,color_fragment:x3,color_pars_fragment:v3,color_pars_vertex:y3,color_vertex:_3,common:b3,cube_uv_reflection_fragment:M3,defaultnormal_vertex:w3,displacementmap_pars_vertex:S3,displacementmap_vertex:T3,emissivemap_fragment:E3,emissivemap_pars_fragment:A3,colorspace_fragment:C3,colorspace_pars_fragment:R3,envmap_fragment:P3,envmap_common_pars_fragment:I3,envmap_pars_fragment:L3,envmap_pars_vertex:D3,envmap_physical_pars_fragment:W3,envmap_vertex:U3,fog_vertex:k3,fog_pars_vertex:N3,fog_fragment:F3,fog_pars_fragment:z3,gradientmap_pars_fragment:O3,lightmap_pars_fragment:B3,lights_lambert_fragment:V3,lights_lambert_pars_fragment:H3,lights_pars_begin:G3,lights_toon_fragment:X3,lights_toon_pars_fragment:q3,lights_phong_fragment:j3,lights_phong_pars_fragment:Y3,lights_physical_fragment:Z3,lights_physical_pars_fragment:J3,lights_fragment_begin:$3,lights_fragment_maps:Q3,lights_fragment_end:K3,logdepthbuf_fragment:tm,logdepthbuf_pars_fragment:em,logdepthbuf_pars_vertex:nm,logdepthbuf_vertex:im,map_fragment:sm,map_pars_fragment:rm,map_particle_fragment:om,map_particle_pars_fragment:am,metalnessmap_fragment:cm,metalnessmap_pars_fragment:lm,morphinstance_vertex:fm,morphcolor_vertex:hm,morphnormal_vertex:um,morphtarget_pars_vertex:dm,morphtarget_vertex:pm,normal_fragment_begin:mm,normal_fragment_maps:gm,normal_pars_fragment:xm,normal_pars_vertex:vm,normal_vertex:ym,normalmap_pars_fragment:_m,clearcoat_normal_fragment_begin:bm,clearcoat_normal_fragment_maps:Mm,clearcoat_pars_fragment:wm,iridescence_pars_fragment:Sm,opaque_fragment:Tm,packing:Em,premultiplied_alpha_fragment:Am,project_vertex:Cm,dithering_fragment:Rm,dithering_pars_fragment:Pm,roughnessmap_fragment:Im,roughnessmap_pars_fragment:Lm,shadowmap_pars_fragment:Dm,shadowmap_pars_vertex:Um,shadowmap_vertex:km,shadowmask_pars_fragment:Nm,skinbase_vertex:Fm,skinning_pars_vertex:zm,skinning_vertex:Om,skinnormal_vertex:Bm,specularmap_fragment:Vm,specularmap_pars_fragment:Hm,tonemapping_fragment:Gm,tonemapping_pars_fragment:Wm,transmission_fragment:Xm,transmission_pars_fragment:qm,uv_pars_fragment:jm,uv_pars_vertex:Ym,uv_vertex:Zm,worldpos_vertex:Jm,background_vert:$m,background_frag:Qm,backgroundCube_vert:Km,backgroundCube_frag:t4,cube_vert:e4,cube_frag:n4,depth_vert:i4,depth_frag:s4,distanceRGBA_vert:r4,distanceRGBA_frag:o4,equirect_vert:a4,equirect_frag:c4,linedashed_vert:l4,linedashed_frag:f4,meshbasic_vert:h4,meshbasic_frag:u4,meshlambert_vert:d4,meshlambert_frag:p4,meshmatcap_vert:m4,meshmatcap_frag:g4,meshnormal_vert:x4,meshnormal_frag:v4,meshphong_vert:y4,meshphong_frag:_4,meshphysical_vert:b4,meshphysical_frag:M4,meshtoon_vert:w4,meshtoon_frag:S4,points_vert:T4,points_frag:E4,shadow_vert:A4,shadow_frag:C4,sprite_vert:R4,sprite_frag:P4},Bt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ue}},envmap:{envMap:{value:null},envMapRotation:{value:new ue},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ue},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0},uvTransform:{value:new ue}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ue},alphaMap:{value:null},alphaMapTransform:{value:new ue},alphaTest:{value:0}}},ui={basic:{uniforms:Qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Qn([Bt.common,Bt.specularmap,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,Bt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Qn([Bt.common,Bt.envmap,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.roughnessmap,Bt.metalnessmap,Bt.fog,Bt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Qn([Bt.common,Bt.aomap,Bt.lightmap,Bt.emissivemap,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.gradientmap,Bt.fog,Bt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Qn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,Bt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Qn([Bt.points,Bt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Qn([Bt.common,Bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Qn([Bt.common,Bt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Qn([Bt.common,Bt.bumpmap,Bt.normalmap,Bt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Qn([Bt.sprite,Bt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ue}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:Qn([Bt.common,Bt.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:Qn([Bt.lights,Bt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};ui.physical={uniforms:Qn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ue},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ue},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ue},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ue},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ue},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ue},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ue}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var fc={r:0,b:0,g:0},Sr=new rn,I4=new ve;function L4(i,t,e,n,s,r,a){let o=new Tt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function p(_){let T=_.isScene===!0?_.background:null;return T&&T.isTexture&&(T=(_.backgroundBlurriness>0?e:t).get(T)),T}function g(_){let T=!1,v=p(_);v===null?m(o,l):v&&v.isColor&&(m(v,1),T=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||T)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(_,T){let v=p(T);v&&(v.isCubeTexture||v.mapping===Zc)?(h===void 0&&(h=new Ie(new Ir(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:bo(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,b,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Sr.copy(T.backgroundRotation),Sr.x*=-1,Sr.y*=-1,Sr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Sr.y*=-1,Sr.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(I4.makeRotationFromEuler(Sr)),h.material.toneMapped=Se.getTransfer(v.colorSpace)!==Fe,(u!==v||f!==v.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ie(new fs(2,2),new In({name:"BackgroundMaterial",uniforms:bo(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=Se.getTransfer(v.colorSpace)!==Fe,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,T){_.getRGB(fc,B0(i)),n.buffers.color.setClear(fc.r,fc.g,fc.b,T,a)}return{getClearColor:function(){return o},setClearColor:function(_,T=1){o.set(_),l=T,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,m(o,l)},render:g,addToRenderList:x}}function D4(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(E,I,V,y,P){let U=!1,k=u(y,V,I);r!==k&&(r=k,c(r.object)),U=d(E,y,V,P),U&&p(E,y,V,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,v(E,I,V,y),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,I,V){let y=V.wireframe===!0,P=n[E.id];P===void 0&&(P={},n[E.id]=P);let U=P[I.id];U===void 0&&(U={},P[I.id]=U);let k=U[y];return k===void 0&&(k=f(l()),U[y]=k),k}function f(E){let I=[],V=[],y=[];for(let P=0;P<e;P++)I[P]=0,V[P]=0,y[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:V,attributeDivisors:y,object:E,attributes:{},index:null}}function d(E,I,V,y){let P=r.attributes,U=I.attributes,k=0,B=V.getAttributes();for(let z in B)if(B[z].location>=0){let C=P[z],F=U[z];if(F===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(F=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(F=E.instanceColor)),C===void 0||C.attribute!==F||F&&C.data!==F.data)return!0;k++}return r.attributesNum!==k||r.index!==y}function p(E,I,V,y){let P={},U=I.attributes,k=0,B=V.getAttributes();for(let z in B)if(B[z].location>=0){let C=U[z];C===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(C=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(C=E.instanceColor));let F={};F.attribute=C,C&&C.data&&(F.data=C.data),P[z]=F,k++}r.attributes=P,r.attributesNum=k,r.index=y}function g(){let E=r.newAttributes;for(let I=0,V=E.length;I<V;I++)E[I]=0}function x(E){m(E,0)}function m(E,I){let V=r.newAttributes,y=r.enabledAttributes,P=r.attributeDivisors;V[E]=1,y[E]===0&&(i.enableVertexAttribArray(E),y[E]=1),P[E]!==I&&(i.vertexAttribDivisor(E,I),P[E]=I)}function _(){let E=r.newAttributes,I=r.enabledAttributes;for(let V=0,y=I.length;V<y;V++)I[V]!==E[V]&&(i.disableVertexAttribArray(V),I[V]=0)}function T(E,I,V,y,P,U,k){k===!0?i.vertexAttribIPointer(E,I,V,P,U):i.vertexAttribPointer(E,I,V,y,P,U)}function v(E,I,V,y){g();let P=y.attributes,U=V.getAttributes(),k=I.defaultAttributeValues;for(let B in U){let z=U[B];if(z.location>=0){let D=P[B];if(D===void 0&&(B==="instanceMatrix"&&E.instanceMatrix&&(D=E.instanceMatrix),B==="instanceColor"&&E.instanceColor&&(D=E.instanceColor)),D!==void 0){let C=D.normalized,F=D.itemSize,N=t.get(D);if(N===void 0)continue;let L=N.buffer,A=N.type,O=N.bytesPerElement,W=A===i.INT||A===i.UNSIGNED_INT||D.gpuType===jf;if(D.isInterleavedBufferAttribute){let q=D.data,Y=q.stride,Z=D.offset;if(q.isInstancedInterleavedBuffer){for(let G=0;G<z.locationSize;G++)m(z.location+G,q.meshPerAttribute);E.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let G=0;G<z.locationSize;G++)x(z.location+G);i.bindBuffer(i.ARRAY_BUFFER,L);for(let G=0;G<z.locationSize;G++)T(z.location+G,F/z.locationSize,A,C,Y*O,(Z+F/z.locationSize*G)*O,W)}else{if(D.isInstancedBufferAttribute){for(let q=0;q<z.locationSize;q++)m(z.location+q,D.meshPerAttribute);E.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let q=0;q<z.locationSize;q++)x(z.location+q);i.bindBuffer(i.ARRAY_BUFFER,L);for(let q=0;q<z.locationSize;q++)T(z.location+q,F/z.locationSize,A,C,F*O,F/z.locationSize*q*O,W)}}else if(k!==void 0){let C=k[B];if(C!==void 0)switch(C.length){case 2:i.vertexAttrib2fv(z.location,C);break;case 3:i.vertexAttrib3fv(z.location,C);break;case 4:i.vertexAttrib4fv(z.location,C);break;default:i.vertexAttrib1fv(z.location,C)}}}}_()}function S(){R();for(let E in n){let I=n[E];for(let V in I){let y=I[V];for(let P in y)h(y[P].object),delete y[P];delete I[V]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let V in I){let y=I[V];for(let P in y)h(y[P].object),delete y[P];delete I[V]}delete n[E.id]}function M(E){for(let I in n){let V=n[I];if(V[E.id]===void 0)continue;let y=V[E.id];for(let P in y)h(y[P].object),delete y[P];delete V[E.id]}}function R(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:M,initAttributes:g,enableAttribute:x,disableUnusedAttributes:_}}function U4(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],f[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g]*f[g];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function k4(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Ui&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let R=M===ba&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Cs&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==Yi&&!R)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:_,maxVaryings:T,maxFragmentUniforms:v,vertexTextures:S,maxSamples:b}}function N4(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ts,o=new ue,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!x)r?h(null):c();else{let _=r?0:n,T=_*4,v=m.clippingState||null;l.value=v,v=h(p,f,T,d);for(let S=0;S!==T;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=l.value,p!==!0||x===null){let m=d+g*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(x===null||x.length<m)&&(x=new Float32Array(m));for(let T=0,v=d;T!==g;++T,v+=4)a.copy(u[T]).applyMatrix4(_,o),a.normal.toArray(x,v),x[v+3]=a.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function F4(i){let t=new WeakMap;function e(a,o){return o===k1?a.mapping=mo:o===N1&&(a.mapping=go),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===k1||o===N1)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new xf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Uc=class extends nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},co=4,Ou=[.125,.215,.35,.446,.526,.582],Rr=20,m1=new Uc,Bu=new Tt,g1=null,x1=0,v1=0,y1=!1,Er=(1+Math.sqrt(5))/2,oo=1/Er,Vu=[new it(-Er,oo,0),new it(Er,oo,0),new it(-oo,0,Er),new it(oo,0,Er),new it(0,Er,-oo),new it(0,Er,oo),new it(-1,1,-1),new it(1,1,-1),new it(-1,1,1),new it(1,1,1)],kc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){g1=this._renderer.getRenderTarget(),x1=this._renderer.getActiveCubeFace(),v1=this._renderer.getActiveMipmapLevel(),y1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(g1,x1,v1),this._renderer.xr.enabled=y1,t.scissorTest=!1,hc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===mo||t.mapping===go?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),g1=this._renderer.getRenderTarget(),x1=this._renderer.getActiveCubeFace(),v1=this._renderer.getActiveMipmapLevel(),y1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:ba,format:Ui,colorSpace:Eo,depthBuffer:!1},s=Hu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z4(r)),this._blurMaterial=O4(r,t,e)}return s}_compileMaterial(t){let e=new Ie(this._lodPlanes[0],t);this._renderer.compile(e,m1)}_sceneToCubeUV(t,e,n,s){let o=new Gn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Bu),h.toneMapping=Qs,h.autoClear=!1;let d=new Ic({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),p=new Ie(new Ir,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(Bu),g=!0);for(let m=0;m<6;m++){let _=m%3;_===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):_===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let T=this._cubeSize;hc(s,_*T,m>2?T:0,T,T),h.setRenderTarget(s),g&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===mo||t.mapping===go;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Gu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;hc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,m1)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Vu[(s-r-1)%Vu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Rr-1),g=r/p,x=isFinite(r)?1+Math.floor(h*g):Rr;x>Rr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Rr}`);let m=[],_=0;for(let M=0;M<Rr;++M){let R=M/g,w=Math.exp(-R*R/2);m.push(w),M===0?_+=w:M<x&&(_+=2*w)}for(let M=0;M<m.length;M++)m[M]=m[M]/_;f.envMap.value=t.texture,f.samples.value=x,f.weights.value=m,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:T}=this;f.dTheta.value=p,f.mipInt.value=T-n;let v=this._sizeLods[s],S=3*v*(s>T-co?s-T+co:0),b=4*(this._cubeSize-v);hc(e,S,b,3*v,2*v),l.setRenderTarget(e),l.render(u,m1)}};function z4(i){let t=[],e=[],n=[],s=i,r=i-co+1+Ou.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-co?l=Ou[a-i+co-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,p=6,g=3,x=2,m=1,_=new Float32Array(g*p*d),T=new Float32Array(x*p*d),v=new Float32Array(m*p*d);for(let b=0;b<d;b++){let M=b%3*2/3-1,R=b>2?0:-1,w=[M,R,0,M+2/3,R,0,M+2/3,R+1,0,M,R,0,M+2/3,R+1,0,M,R+1,0];_.set(w,g*p*b),T.set(f,x*p*b);let E=[b,b,b,b,b,b];v.set(E,m*p*b)}let S=new ze;S.setAttribute("position",new cn(_,g)),S.setAttribute("uv",new cn(T,x)),S.setAttribute("faceIndex",new cn(v,m)),t.push(S),s>co&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hu(i,t,e){let n=new Ti(i,t,e);return n.texture.mapping=Zc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function hc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function O4(i,t,e){let n=new Float32Array(Rr),s=new it(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:eh(),fragmentShader:`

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
		`,blending:$s,depthTest:!1,depthWrite:!1})}function Gu(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:eh(),fragmentShader:`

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
		`,blending:$s,depthTest:!1,depthWrite:!1})}function Wu(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:eh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$s,depthTest:!1,depthWrite:!1})}function eh(){return`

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
	`}function B4(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===k1||l===N1,h=l===mo||l===go;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new kc(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new kc(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function V4(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ha("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function H4(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);for(let p in f.morphAttributes){let g=f.morphAttributes[p];for(let x=0,m=g.length;x<m;x++)t.remove(g[x])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let p in f)t.update(f[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let g=d[p];for(let x=0,m=g.length;x<m;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,p=u.attributes.position,g=0;if(d!==null){let _=d.array;g=d.version;for(let T=0,v=_.length;T<v;T+=3){let S=_[T+0],b=_[T+1],M=_[T+2];f.push(S,b,b,M,M,S)}}else if(p!==void 0){let _=p.array;g=p.version;for(let T=0,v=_.length/3-1;T<v;T+=3){let S=T+0,b=T+1,M=T+2;f.push(S,b,b,M,M,S)}}else return;let x=new(z0(f)?Lc:er)(f,1);x.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function G4(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*a,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,n,1)}function u(f,d,p,g){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<f.length;m++)c(f[m]/a,d[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,g,0,p);let m=0;for(let _=0;_<p;_++)m+=d[_]*g[_];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function W4(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function X4(i,t,e){let n=new WeakMap,s=new Pe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],T=0;d===!0&&(T=1),p===!0&&(T=2),g===!0&&(T=3);let v=o.attributes.position.count*T,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*S*4*u),M=new yo(b,v,S,u);M.type=Yi,M.needsUpdate=!0;let R=T*4;for(let E=0;E<u;E++){let I=x[E],V=m[E],y=_[E],P=v*S*4*E;for(let U=0;U<I.count;U++){let k=U*R;d===!0&&(s.fromBufferAttribute(I,U),b[P+k+0]=s.x,b[P+k+1]=s.y,b[P+k+2]=s.z,b[P+k+3]=0),p===!0&&(s.fromBufferAttribute(V,U),b[P+k+4]=s.x,b[P+k+5]=s.y,b[P+k+6]=s.z,b[P+k+7]=0),g===!0&&(s.fromBufferAttribute(y,U),b[P+k+8]=s.x,b[P+k+9]=s.y,b[P+k+10]=s.z,b[P+k+11]=y.itemSize===4?s.w:1)}}f={count:u,texture:M,size:new ie(v,S)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function q4(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ir=class extends Xn{constructor(t,e,n,s,r,a,o,l,c,h=fo){if(h!==fo&&h!==vo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===fo&&(n=Zi),n===void 0&&h===vo&&(n=xo),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Si,this.minFilter=l!==void 0?l:Si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},H0=new Xn,Xu=new ir(1,1),G0=new yo,W0=new mf,X0=new Dc,qu=[],ju=[],Yu=new Float32Array(16),Zu=new Float32Array(9),Ju=new Float32Array(4);function Co(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qu[s];if(r===void 0&&(r=new Float32Array(s),qu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $c(i,t){let e=ju[t];e===void 0&&(e=new Int32Array(t),ju[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j4(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Y4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function Z4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function J4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function $4(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(_n(e,n))return;Ju.set(n),i.uniformMatrix2fv(this.addr,!1,Ju),bn(e,n)}}function Q4(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(_n(e,n))return;Zu.set(n),i.uniformMatrix3fv(this.addr,!1,Zu),bn(e,n)}}function K4(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(_n(e,n))return;Yu.set(n),i.uniformMatrix4fv(this.addr,!1,Yu),bn(e,n)}}function t5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function e5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function n5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function i5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function s5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function r5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function o5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function a5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function c5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Xu.compareFunction=F0,r=Xu):r=H0,e.setTexture2D(t||r,s)}function l5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||W0,s)}function f5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||X0,s)}function h5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||G0,s)}function u5(i){switch(i){case 5126:return j4;case 35664:return Y4;case 35665:return Z4;case 35666:return J4;case 35674:return $4;case 35675:return Q4;case 35676:return K4;case 5124:case 35670:return t5;case 35667:case 35671:return e5;case 35668:case 35672:return n5;case 35669:case 35673:return i5;case 5125:return s5;case 36294:return r5;case 36295:return o5;case 36296:return a5;case 35678:case 36198:case 36298:case 36306:case 35682:return c5;case 35679:case 36299:case 36307:return l5;case 35680:case 36300:case 36308:case 36293:return f5;case 36289:case 36303:case 36311:case 36292:return h5}}function d5(i,t){i.uniform1fv(this.addr,t)}function p5(i,t){let e=Co(t,this.size,2);i.uniform2fv(this.addr,e)}function m5(i,t){let e=Co(t,this.size,3);i.uniform3fv(this.addr,e)}function g5(i,t){let e=Co(t,this.size,4);i.uniform4fv(this.addr,e)}function x5(i,t){let e=Co(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function v5(i,t){let e=Co(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function y5(i,t){let e=Co(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function _5(i,t){i.uniform1iv(this.addr,t)}function b5(i,t){i.uniform2iv(this.addr,t)}function M5(i,t){i.uniform3iv(this.addr,t)}function w5(i,t){i.uniform4iv(this.addr,t)}function S5(i,t){i.uniform1uiv(this.addr,t)}function T5(i,t){i.uniform2uiv(this.addr,t)}function E5(i,t){i.uniform3uiv(this.addr,t)}function A5(i,t){i.uniform4uiv(this.addr,t)}function C5(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||H0,r[a])}function R5(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||W0,r[a])}function P5(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||X0,r[a])}function I5(i,t,e){let n=this.cache,s=t.length,r=$c(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||G0,r[a])}function L5(i){switch(i){case 5126:return d5;case 35664:return p5;case 35665:return m5;case 35666:return g5;case 35674:return x5;case 35675:return v5;case 35676:return y5;case 5124:case 35670:return _5;case 35667:case 35671:return b5;case 35668:case 35672:return M5;case 35669:case 35673:return w5;case 5125:return S5;case 36294:return T5;case 36295:return E5;case 36296:return A5;case 35678:case 36198:case 36298:case 36306:case 35682:return C5;case 35679:case 36299:case 36307:return R5;case 35680:case 36300:case 36308:case 36293:return P5;case 36289:case 36303:case 36311:case 36292:return I5}}var vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=u5(e.type)}},yf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=L5(e.type)}},_f=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},_1=/(\w+)(\])?(\[|\.)?/g;function $u(i,t){i.seq.push(t),i.map[t.id]=t}function D5(i,t,e){let n=i.name,s=n.length;for(_1.lastIndex=0;;){let r=_1.exec(n),a=_1.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){$u(e,c===void 0?new vf(o,i,t):new yf(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new _f(o),$u(e,u)),e=u}}}var uo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);D5(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var U5=37297,k5=0;function N5(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Ku=new ue;function F5(i){Se._getMatrix(Ku,Se.workingColorSpace,i);let t=`mat3( ${Ku.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(i)){case Jc:return[t,"LinearTransferOETF"];case Fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function t0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+N5(i.getShaderSource(t),a)}else return s}function z5(i,t){let e=F5(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function O5(i,t){let e;switch(t){case lp:e="Linear";break;case fp:e="Reinhard";break;case hp:e="Cineon";break;case up:e="ACESFilmic";break;case pp:e="AgX";break;case mp:e="Neutral";break;case dp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uc=new it;function B5(){Se.getLuminanceCoefficients(uc);let i=uc.x.toFixed(4),t=uc.y.toFixed(4),e=uc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function V5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function H5(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function G5(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ua(i){return i!==""}function e0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function n0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var W5=/^[ \t]*#include +<([\w\d./]+)>/gm;function bf(i){return i.replace(W5,q5)}var X5=new Map;function q5(i,t){let e=oe[t];if(e===void 0){let n=X5.get(t);if(n!==void 0)e=oe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return bf(e)}var j5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i0(i){return i.replace(j5,Y5)}function Y5(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function s0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Z5(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Yc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Xf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ss&&(t="SHADOWMAP_TYPE_VSM"),t}function J5(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case mo:case go:t="ENVMAP_TYPE_CUBE";break;case Zc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function $5(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case go:t="ENVMAP_MODE_REFRACTION";break}return t}function Q5(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case qf:t="ENVMAP_BLENDING_MULTIPLY";break;case ap:t="ENVMAP_BLENDING_MIX";break;case cp:t="ENVMAP_BLENDING_ADD";break}return t}function K5(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function tg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Z5(e),c=J5(e),h=$5(e),u=Q5(e),f=K5(e),d=V5(e),p=H5(r),g=s.createProgram(),x,m,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ua).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ua).join(`
`),m.length>0&&(m+=`
`)):(x=[s0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),m=[s0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qs?"#define TONE_MAPPING":"",e.toneMapping!==Qs?oe.tonemapping_pars_fragment:"",e.toneMapping!==Qs?O5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,z5("linearToOutputTexel",e.outputColorSpace),B5(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),a=bf(a),a=e0(a,e),a=n0(a,e),o=bf(o),o=e0(o,e),o=n0(o,e),a=i0(a),o=i0(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let T=_+x+a,v=_+m+o,S=Qu(s,s.VERTEX_SHADER,T),b=Qu(s,s.FRAGMENT_SHADER,v);s.attachShader(g,S),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(I){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(g).trim(),y=s.getShaderInfoLog(S).trim(),P=s.getShaderInfoLog(b).trim(),U=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,S,b);else{let B=t0(s,S,"vertex"),z=t0(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+V+`
`+B+`
`+z)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(y===""||P==="")&&(k=!1);k&&(I.diagnostics={runnable:U,programLog:V,vertexShader:{log:y,prefix:x},fragmentShader:{log:P,prefix:m}})}s.deleteShader(S),s.deleteShader(b),R=new uo(s,g),w=G5(s,g)}let R;this.getUniforms=function(){return R===void 0&&M(this),R};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,U5)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=k5++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=b,this}var eg=0,Mf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new wf(t),e.set(t,n)),n}},wf=class{constructor(t){this.id=eg++,this.code=t,this.usedTimes=0}};function ng(i,t,e,n,s,r,a){let o=new Pc,l=new Mf,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function x(w,E,I,V,y){let P=V.fog,U=y.geometry,k=w.isMeshStandardMaterial?V.environment:null,B=(w.isMeshStandardMaterial?e:t).get(w.envMap||k),z=B&&B.mapping===Zc?B.image.height:null,D=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let C=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,F=C!==void 0?C.length:0,N=0;U.morphAttributes.position!==void 0&&(N=1),U.morphAttributes.normal!==void 0&&(N=2),U.morphAttributes.color!==void 0&&(N=3);let L,A,O,W;if(D){let kt=ui[D];L=kt.vertexShader,A=kt.fragmentShader}else L=w.vertexShader,A=w.fragmentShader,l.update(w),O=l.getVertexShaderID(w),W=l.getFragmentShaderID(w);let q=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),Z=y.isInstancedMesh===!0,G=y.isBatchedMesh===!0,H=!!w.map,$=!!w.matcap,et=!!B,X=!!w.aoMap,K=!!w.lightMap,nt=!!w.bumpMap,ot=!!w.normalMap,rt=!!w.displacementMap,mt=!!w.emissiveMap,ct=!!w.metalnessMap,J=!!w.roughnessMap,j=w.anisotropy>0,lt=w.clearcoat>0,xt=w.dispersion>0,vt=w.iridescence>0,gt=w.sheen>0,Dt=w.transmission>0,wt=j&&!!w.anisotropyMap,Nt=lt&&!!w.clearcoatMap,yt=lt&&!!w.clearcoatNormalMap,ft=lt&&!!w.clearcoatRoughnessMap,St=vt&&!!w.iridescenceMap,Ct=vt&&!!w.iridescenceThicknessMap,Ut=gt&&!!w.sheenColorMap,Pt=gt&&!!w.sheenRoughnessMap,It=!!w.specularMap,bt=!!w.specularColorMap,Rt=!!w.specularIntensityMap,at=Dt&&!!w.transmissionMap,Lt=Dt&&!!w.thicknessMap,Q=!!w.gradientMap,st=!!w.alphaMap,ht=w.alphaTest>0,pt=!!w.alphaHash,Et=!!w.extensions,Ot=Qs;w.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let Xt={shaderID:D,shaderType:w.type,shaderName:w.name,vertexShader:L,fragmentShader:A,defines:w.defines,customVertexShaderID:O,customFragmentShaderID:W,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:G,batchingColor:G&&y._colorsTexture!==null,instancing:Z,instancingColor:Z&&y.instanceColor!==null,instancingMorph:Z&&y.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Eo,alphaToCoverage:!!w.alphaToCoverage,map:H,matcap:$,envMap:et,envMapMode:et&&B.mapping,envMapCubeUVHeight:z,aoMap:X,lightMap:K,bumpMap:nt,normalMap:ot,displacementMap:f&&rt,emissiveMap:mt,normalMapObjectSpace:ot&&w.normalMapType===_p,normalMapTangentSpace:ot&&w.normalMapType===th,metalnessMap:ct,roughnessMap:J,anisotropy:j,anisotropyMap:wt,clearcoat:lt,clearcoatMap:Nt,clearcoatNormalMap:yt,clearcoatRoughnessMap:ft,dispersion:xt,iridescence:vt,iridescenceMap:St,iridescenceThicknessMap:Ct,sheen:gt,sheenColorMap:Ut,sheenRoughnessMap:Pt,specularMap:It,specularColorMap:bt,specularIntensityMap:Rt,transmission:Dt,transmissionMap:at,thicknessMap:Lt,gradientMap:Q,opaque:w.transparent===!1&&w.blending===lo&&w.alphaToCoverage===!1,alphaMap:st,alphaTest:ht,alphaHash:pt,combine:w.combine,mapUv:H&&g(w.map.channel),aoMapUv:X&&g(w.aoMap.channel),lightMapUv:K&&g(w.lightMap.channel),bumpMapUv:nt&&g(w.bumpMap.channel),normalMapUv:ot&&g(w.normalMap.channel),displacementMapUv:rt&&g(w.displacementMap.channel),emissiveMapUv:mt&&g(w.emissiveMap.channel),metalnessMapUv:ct&&g(w.metalnessMap.channel),roughnessMapUv:J&&g(w.roughnessMap.channel),anisotropyMapUv:wt&&g(w.anisotropyMap.channel),clearcoatMapUv:Nt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:yt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(w.sheenRoughnessMap.channel),specularMapUv:It&&g(w.specularMap.channel),specularColorMapUv:bt&&g(w.specularColorMap.channel),specularIntensityMapUv:Rt&&g(w.specularIntensityMap.channel),transmissionMapUv:at&&g(w.transmissionMap.channel),thicknessMapUv:Lt&&g(w.thicknessMap.channel),alphaMapUv:st&&g(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ot||j),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!U.attributes.uv&&(H||st),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Y,skinning:y.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:N,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:H&&w.map.isVideoTexture===!0&&Se.getTransfer(w.map.colorSpace)===Fe,decodeVideoTextureEmissive:mt&&w.emissiveMap.isVideoTexture===!0&&Se.getTransfer(w.emissiveMap.colorSpace)===Fe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Pn,flipSided:w.side===Wn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Et&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&w.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Xt.vertexUv1s=c.has(1),Xt.vertexUv2s=c.has(2),Xt.vertexUv3s=c.has(3),c.clear(),Xt}function m(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)E.push(I),E.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(_(E,w),T(E,w),E.push(i.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function _(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function T(w,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),w.push(o.mask)}function v(w){let E=p[w.type],I;if(E){let V=ui[E];I=qp.clone(V.uniforms)}else I=w.uniforms;return I}function S(w,E){let I;for(let V=0,y=h.length;V<y;V++){let P=h[V];if(P.cacheKey===E){I=P,++I.usedTimes;break}}return I===void 0&&(I=new tg(i,E,w,r),h.push(I)),I}function b(w){if(--w.usedTimes===0){let E=h.indexOf(w);h[E]=h[h.length-1],h.pop(),w.destroy()}}function M(w){l.remove(w)}function R(){l.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:v,acquireProgram:S,releaseProgram:b,releaseShaderCache:M,programs:h,dispose:R}}function ig(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function r0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function o0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,p,g,x){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:f,material:d,groupOrder:p,renderOrder:u.renderOrder,z:g,group:x},i[t]=m):(m.id=u.id,m.object=u,m.geometry=f,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=g,m.group=x),t++,m}function o(u,f,d,p,g,x){let m=a(u,f,d,p,g,x);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(u,f,d,p,g,x){let m=a(u,f,d,p,g,x);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,f){e.length>1&&e.sort(u||sg),n.length>1&&n.sort(f||r0),s.length>1&&s.sort(f||r0)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function rg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new o0,i.set(n,[a])):s>=r.length?(a=new o0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function og(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new it,color:new Tt};break;case"SpotLight":e={position:new it,direction:new it,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function ag(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var cg=0;function lg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function fg(i){let t=new og,e=ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new it);let s=new it,r=new ve,a=new ve;function o(c){let h=0,u=0,f=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,g=0,x=0,m=0,_=0,T=0,v=0,S=0,b=0,M=0;c.sort(lg);for(let w=0,E=c.length;w<E;w++){let I=c[w],V=I.color,y=I.intensity,P=I.distance,U=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=V.r*y,u+=V.g*y,f+=V.b*y;else if(I.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(I.sh.coefficients[k],y);M++}else if(I.isDirectionalLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,z=e.get(I);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=I.shadow.matrix,_++}n.directional[d]=k,d++}else if(I.isSpotLight){let k=t.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(V).multiplyScalar(y),k.distance=P,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,n.spot[g]=k;let B=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,B.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[g]=B.matrix,I.castShadow){let z=e.get(I);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=U,v++}g++}else if(I.isRectAreaLight){let k=t.get(I);k.color.copy(V).multiplyScalar(y),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),n.rectArea[x]=k,x++}else if(I.isPointLight){let k=t.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){let B=I.shadow,z=e.get(I);z.shadowIntensity=B.intensity,z.shadowBias=B.bias,z.shadowNormalBias=B.normalBias,z.shadowRadius=B.radius,z.shadowMapSize=B.mapSize,z.shadowCameraNear=B.camera.near,z.shadowCameraFar=B.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=U,n.pointShadowMatrix[p]=I.shadow.matrix,T++}n.point[p]=k,p++}else if(I.isHemisphereLight){let k=t.get(I);k.skyColor.copy(I.color).multiplyScalar(y),k.groundColor.copy(I.groundColor).multiplyScalar(y),n.hemi[m]=k,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Bt.LTC_FLOAT_1,n.rectAreaLTC2=Bt.LTC_FLOAT_2):(n.rectAreaLTC1=Bt.LTC_HALF_1,n.rectAreaLTC2=Bt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==d||R.pointLength!==p||R.spotLength!==g||R.rectAreaLength!==x||R.hemiLength!==m||R.numDirectionalShadows!==_||R.numPointShadows!==T||R.numSpotShadows!==v||R.numSpotMaps!==S||R.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=v+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=M,R.directionalLength=d,R.pointLength=p,R.spotLength=g,R.rectAreaLength=x,R.hemiLength=m,R.numDirectionalShadows=_,R.numPointShadows=T,R.numSpotShadows=v,R.numSpotMaps=S,R.numLightProbes=M,n.version=cg++)}function l(c,h){let u=0,f=0,d=0,p=0,g=0,x=h.matrixWorldInverse;for(let m=0,_=c.length;m<_;m++){let T=c[m];if(T.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),u++}else if(T.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),d++}else if(T.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(x),a.identity(),r.copy(T.matrixWorld),r.premultiply(x),a.extractRotation(r),v.halfWidth.set(T.width*.5,0,0),v.halfHeight.set(0,T.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(T.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(T.matrixWorld),v.position.applyMatrix4(x),f++}else if(T.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(T.matrixWorld),v.direction.transformDirection(x),g++}}}return{setup:o,setupView:l,state:n}}function a0(i){let t=new fg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function hg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new a0(i),t.set(s,[o])):r>=a.length?(o=new a0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sf=class extends ls{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Tf=class extends ls{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},ug=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dg=`uniform sampler2D shadow_pass;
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
}`;function pg(i,t,e){let n=new ma,s=new ie,r=new ie,a=new Pe,o=new Sf({depthPacking:yp}),l=new Tf,c={},h=e.maxTextureSize,u={[Ks]:Wn,[Wn]:Ks,[Pn]:Pn},f=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:ug,fragmentShader:dg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new ze;p.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Ie(p,f),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yc;let m=this.type;this.render=function(b,M,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;let w=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),V=i.state;V.setBlending($s),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let y=m!==Ss&&this.type===Ss,P=m===Ss&&this.type!==Ss;for(let U=0,k=b.length;U<k;U++){let B=b[U],z=B.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let D=z.getFrameExtents();if(s.multiply(D),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,z.mapSize.y=r.y)),z.map===null||y===!0||P===!0){let F=this.type!==Ss?{minFilter:Si,magFilter:Si}:{};z.map!==null&&z.map.dispose(),z.map=new Ti(s.x,s.y,F),z.map.texture.name=B.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let C=z.getViewportCount();for(let F=0;F<C;F++){let N=z.getViewport(F);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),V.viewport(a),z.updateMatrices(B,F),n=z.getFrustum(),v(M,R,z.camera,B,this.type)}z.isPointLightShadow!==!0&&this.type===Ss&&_(z,R),z.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(w,E,I)};function _(b,M){let R=t.update(g);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ti(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(M,null,R,f,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(M,null,R,d,g,null)}function T(b,M,R,w){let E=null,I=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)E=I;else if(E=R.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let V=E.uuid,y=M.uuid,P=c[V];P===void 0&&(P={},c[V]=P);let U=P[y];U===void 0&&(U=E.clone(),P[y]=U,M.addEventListener("dispose",S)),E=U}if(E.visible=M.visible,E.wireframe=M.wireframe,w===Ss?E.side=M.shadowSide!==null?M.shadowSide:M.side:E.side=M.shadowSide!==null?M.shadowSide:u[M.side],E.alphaMap=M.alphaMap,E.alphaTest=M.alphaTest,E.map=M.map,E.clipShadows=M.clipShadows,E.clippingPlanes=M.clippingPlanes,E.clipIntersection=M.clipIntersection,E.displacementMap=M.displacementMap,E.displacementScale=M.displacementScale,E.displacementBias=M.displacementBias,E.wireframeLinewidth=M.wireframeLinewidth,E.linewidth=M.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let V=i.properties.get(E);V.light=R}return E}function v(b,M,R,w,E){if(b.visible===!1)return;if(b.layers.test(M.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===Ss)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);let y=t.update(b),P=b.material;if(Array.isArray(P)){let U=y.groups;for(let k=0,B=U.length;k<B;k++){let z=U[k],D=P[z.materialIndex];if(D&&D.visible){let C=T(b,D,w,E);b.onBeforeShadow(i,b,M,R,y,C,z),i.renderBufferDirect(R,null,y,C,b,z),b.onAfterShadow(i,b,M,R,y,C,z)}}}else if(P.visible){let U=T(b,P,w,E);b.onBeforeShadow(i,b,M,R,y,U,null),i.renderBufferDirect(R,null,y,U,b,null),b.onAfterShadow(i,b,M,R,y,U,null)}}let V=b.children;for(let y=0,P=V.length;y<P;y++)v(V[y],M,R,w,E)}function S(b){b.target.removeEventListener("dispose",S);for(let R in c){let w=c[R],E=b.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}var mg={[C1]:R1,[P1]:D1,[I1]:U1,[po]:L1,[R1]:C1,[D1]:P1,[U1]:I1,[L1]:po};function gg(i,t){function e(){let at=!1,Lt=new Pe,Q=null,st=new Pe(0,0,0,0);return{setMask:function(ht){Q!==ht&&!at&&(i.colorMask(ht,ht,ht,ht),Q=ht)},setLocked:function(ht){at=ht},setClear:function(ht,pt,Et,Ot,Xt){Xt===!0&&(ht*=Ot,pt*=Ot,Et*=Ot),Lt.set(ht,pt,Et,Ot),st.equals(Lt)===!1&&(i.clearColor(ht,pt,Et,Ot),st.copy(Lt))},reset:function(){at=!1,Q=null,st.set(-1,0,0,0)}}}function n(){let at=!1,Lt=!1,Q=null,st=null,ht=null;return{setReversed:function(pt){if(Lt!==pt){let Et=t.get("EXT_clip_control");Lt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT);let Ot=ht;ht=null,this.setClear(Ot)}Lt=pt},getReversed:function(){return Lt},setTest:function(pt){pt?q(i.DEPTH_TEST):Y(i.DEPTH_TEST)},setMask:function(pt){Q!==pt&&!at&&(i.depthMask(pt),Q=pt)},setFunc:function(pt){if(Lt&&(pt=mg[pt]),st!==pt){switch(pt){case C1:i.depthFunc(i.NEVER);break;case R1:i.depthFunc(i.ALWAYS);break;case P1:i.depthFunc(i.LESS);break;case po:i.depthFunc(i.LEQUAL);break;case I1:i.depthFunc(i.EQUAL);break;case L1:i.depthFunc(i.GEQUAL);break;case D1:i.depthFunc(i.GREATER);break;case U1:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=pt}},setLocked:function(pt){at=pt},setClear:function(pt){ht!==pt&&(Lt&&(pt=1-pt),i.clearDepth(pt),ht=pt)},reset:function(){at=!1,Q=null,st=null,ht=null,Lt=!1}}}function s(){let at=!1,Lt=null,Q=null,st=null,ht=null,pt=null,Et=null,Ot=null,Xt=null;return{setTest:function(kt){at||(kt?q(i.STENCIL_TEST):Y(i.STENCIL_TEST))},setMask:function(kt){Lt!==kt&&!at&&(i.stencilMask(kt),Lt=kt)},setFunc:function(kt,Gt,Wt){(Q!==kt||st!==Gt||ht!==Wt)&&(i.stencilFunc(kt,Gt,Wt),Q=kt,st=Gt,ht=Wt)},setOp:function(kt,Gt,Wt){(pt!==kt||Et!==Gt||Ot!==Wt)&&(i.stencilOp(kt,Gt,Wt),pt=kt,Et=Gt,Ot=Wt)},setLocked:function(kt){at=kt},setClear:function(kt){Xt!==kt&&(i.clearStencil(kt),Xt=kt)},reset:function(){at=!1,Lt=null,Q=null,st=null,ht=null,pt=null,Et=null,Ot=null,Xt=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],p=null,g=!1,x=null,m=null,_=null,T=null,v=null,S=null,b=null,M=new Tt(0,0,0),R=0,w=!1,E=null,I=null,V=null,y=null,P=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,B=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=B>=1):z.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=B>=2);let D=null,C={},F=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),L=new Pe().fromArray(F),A=new Pe().fromArray(N);function O(at,Lt,Q,st){let ht=new Uint8Array(4),pt=i.createTexture();i.bindTexture(at,pt),i.texParameteri(at,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(at,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<Q;Et++)at===i.TEXTURE_3D||at===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(Lt+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return pt}let W={};W[i.TEXTURE_2D]=O(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=O(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=O(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=O(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(i.DEPTH_TEST),a.setFunc(po),nt(!1),ot(cu),q(i.CULL_FACE),X($s);function q(at){h[at]!==!0&&(i.enable(at),h[at]=!0)}function Y(at){h[at]!==!1&&(i.disable(at),h[at]=!1)}function Z(at,Lt){return u[at]!==Lt?(i.bindFramebuffer(at,Lt),u[at]=Lt,at===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Lt),at===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function G(at,Lt){let Q=d,st=!1;if(at){Q=f.get(Lt),Q===void 0&&(Q=[],f.set(Lt,Q));let ht=at.textures;if(Q.length!==ht.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Et=ht.length;pt<Et;pt++)Q[pt]=i.COLOR_ATTACHMENT0+pt;Q.length=ht.length,st=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,st=!0);st&&i.drawBuffers(Q)}function H(at){return p!==at?(i.useProgram(at),p=at,!0):!1}let $={[Ar]:i.FUNC_ADD,[W2]:i.FUNC_SUBTRACT,[X2]:i.FUNC_REVERSE_SUBTRACT};$[q2]=i.MIN,$[j2]=i.MAX;let et={[Y2]:i.ZERO,[Z2]:i.ONE,[J2]:i.SRC_COLOR,[E1]:i.SRC_ALPHA,[np]:i.SRC_ALPHA_SATURATE,[tp]:i.DST_COLOR,[Q2]:i.DST_ALPHA,[$2]:i.ONE_MINUS_SRC_COLOR,[A1]:i.ONE_MINUS_SRC_ALPHA,[ep]:i.ONE_MINUS_DST_COLOR,[K2]:i.ONE_MINUS_DST_ALPHA,[ip]:i.CONSTANT_COLOR,[sp]:i.ONE_MINUS_CONSTANT_COLOR,[rp]:i.CONSTANT_ALPHA,[op]:i.ONE_MINUS_CONSTANT_ALPHA};function X(at,Lt,Q,st,ht,pt,Et,Ot,Xt,kt){if(at===$s){g===!0&&(Y(i.BLEND),g=!1);return}if(g===!1&&(q(i.BLEND),g=!0),at!==G2){if(at!==x||kt!==w){if((m!==Ar||v!==Ar)&&(i.blendEquation(i.FUNC_ADD),m=Ar,v=Ar),kt)switch(at){case lo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lu:i.blendFunc(i.ONE,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",at);break}else switch(at){case lo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case hu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",at);break}_=null,T=null,S=null,b=null,M.set(0,0,0),R=0,x=at,w=kt}return}ht=ht||Lt,pt=pt||Q,Et=Et||st,(Lt!==m||ht!==v)&&(i.blendEquationSeparate($[Lt],$[ht]),m=Lt,v=ht),(Q!==_||st!==T||pt!==S||Et!==b)&&(i.blendFuncSeparate(et[Q],et[st],et[pt],et[Et]),_=Q,T=st,S=pt,b=Et),(Ot.equals(M)===!1||Xt!==R)&&(i.blendColor(Ot.r,Ot.g,Ot.b,Xt),M.copy(Ot),R=Xt),x=at,w=!1}function K(at,Lt){at.side===Pn?Y(i.CULL_FACE):q(i.CULL_FACE);let Q=at.side===Wn;Lt&&(Q=!Q),nt(Q),at.blending===lo&&at.transparent===!1?X($s):X(at.blending,at.blendEquation,at.blendSrc,at.blendDst,at.blendEquationAlpha,at.blendSrcAlpha,at.blendDstAlpha,at.blendColor,at.blendAlpha,at.premultipliedAlpha),a.setFunc(at.depthFunc),a.setTest(at.depthTest),a.setMask(at.depthWrite),r.setMask(at.colorWrite);let st=at.stencilWrite;o.setTest(st),st&&(o.setMask(at.stencilWriteMask),o.setFunc(at.stencilFunc,at.stencilRef,at.stencilFuncMask),o.setOp(at.stencilFail,at.stencilZFail,at.stencilZPass)),mt(at.polygonOffset,at.polygonOffsetFactor,at.polygonOffsetUnits),at.alphaToCoverage===!0?q(i.SAMPLE_ALPHA_TO_COVERAGE):Y(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(at){E!==at&&(at?i.frontFace(i.CW):i.frontFace(i.CCW),E=at)}function ot(at){at!==V2?(q(i.CULL_FACE),at!==I&&(at===cu?i.cullFace(i.BACK):at===H2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Y(i.CULL_FACE),I=at}function rt(at){at!==V&&(k&&i.lineWidth(at),V=at)}function mt(at,Lt,Q){at?(q(i.POLYGON_OFFSET_FILL),(y!==Lt||P!==Q)&&(i.polygonOffset(Lt,Q),y=Lt,P=Q)):Y(i.POLYGON_OFFSET_FILL)}function ct(at){at?q(i.SCISSOR_TEST):Y(i.SCISSOR_TEST)}function J(at){at===void 0&&(at=i.TEXTURE0+U-1),D!==at&&(i.activeTexture(at),D=at)}function j(at,Lt,Q){Q===void 0&&(D===null?Q=i.TEXTURE0+U-1:Q=D);let st=C[Q];st===void 0&&(st={type:void 0,texture:void 0},C[Q]=st),(st.type!==at||st.texture!==Lt)&&(D!==Q&&(i.activeTexture(Q),D=Q),i.bindTexture(at,Lt||W[at]),st.type=at,st.texture=Lt)}function lt(){let at=C[D];at!==void 0&&at.type!==void 0&&(i.bindTexture(at.type,null),at.type=void 0,at.texture=void 0)}function xt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function vt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function gt(){try{i.texSubImage2D.apply(i,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Dt(){try{i.texSubImage3D.apply(i,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function wt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Nt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function yt(){try{i.texStorage2D.apply(i,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function ft(){try{i.texStorage3D.apply(i,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch(at){console.error("THREE.WebGLState:",at)}}function Ut(at){L.equals(at)===!1&&(i.scissor(at.x,at.y,at.z,at.w),L.copy(at))}function Pt(at){A.equals(at)===!1&&(i.viewport(at.x,at.y,at.z,at.w),A.copy(at))}function It(at,Lt){let Q=c.get(Lt);Q===void 0&&(Q=new WeakMap,c.set(Lt,Q));let st=Q.get(at);st===void 0&&(st=i.getUniformBlockIndex(Lt,at.name),Q.set(at,st))}function bt(at,Lt){let st=c.get(Lt).get(at);l.get(Lt)!==st&&(i.uniformBlockBinding(Lt,st,at.__bindingPointIndex),l.set(Lt,st))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},D=null,C={},u={},f=new WeakMap,d=[],p=null,g=!1,x=null,m=null,_=null,T=null,v=null,S=null,b=null,M=new Tt(0,0,0),R=0,w=!1,E=null,I=null,V=null,y=null,P=null,L.set(0,0,i.canvas.width,i.canvas.height),A.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:Y,bindFramebuffer:Z,drawBuffers:G,useProgram:H,setBlending:X,setMaterial:K,setFlipSided:nt,setCullFace:ot,setLineWidth:rt,setPolygonOffset:mt,setScissorTest:ct,activeTexture:J,bindTexture:j,unbindTexture:lt,compressedTexImage2D:xt,compressedTexImage3D:vt,texImage2D:St,texImage3D:Ct,updateUBOMapping:It,uniformBlockBinding:bt,texStorage2D:yt,texStorage3D:ft,texSubImage2D:gt,texSubImage3D:Dt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Nt,scissor:Ut,viewport:Pt,reset:Rt}}function c0(i,t,e,n){let s=xg(n);switch(e){case I0:return i*t;case D0:return i*t;case U0:return i*t*2;case Jf:return i*t/s.components*s.byteLength;case $f:return i*t/s.components*s.byteLength;case k0:return i*t*2/s.components*s.byteLength;case Qf:return i*t*2/s.components*s.byteLength;case L0:return i*t*3/s.components*s.byteLength;case Ui:return i*t*4/s.components*s.byteLength;case Kf:return i*t*4/s.components*s.byteLength;case bc:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wc:case Sc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case O1:case V1:return Math.max(i,16)*Math.max(t,8)/4;case z1:case B1:return Math.max(i,8)*Math.max(t,8)/2;case H1:case G1:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case W1:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case X1:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case q1:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case j1:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Y1:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Z1:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case J1:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case $1:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Q1:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case K1:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case tf:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ef:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case nf:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case sf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case rf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tc:case of:case af:return Math.ceil(i/4)*Math.ceil(t/4)*16;case N0:case cf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case lf:case ff:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xg(i){switch(i){case Cs:case C0:return{byteLength:1,components:1};case pa:case R0:case ba:return{byteLength:2,components:1};case Yf:case Zf:return{byteLength:2,components:4};case Zi:case jf:case Yi:return{byteLength:4,components:1};case P0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function vg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(J,j){return d?new OffscreenCanvas(J,j):Cc("canvas")}function g(J,j,lt){let xt=1,vt=ct(J);if((vt.width>lt||vt.height>lt)&&(xt=lt/Math.max(vt.width,vt.height)),xt<1)if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap||typeof VideoFrame<"u"&&J instanceof VideoFrame){let gt=Math.floor(xt*vt.width),Dt=Math.floor(xt*vt.height);u===void 0&&(u=p(gt,Dt));let wt=j?p(gt,Dt):u;return wt.width=gt,wt.height=Dt,wt.getContext("2d").drawImage(J,0,0,gt,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+gt+"x"+Dt+")."),wt}else return"data"in J&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),J;return J}function x(J){return J.generateMipmaps}function m(J){i.generateMipmap(J)}function _(J){return J.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:J.isWebGL3DRenderTarget?i.TEXTURE_3D:J.isWebGLArrayRenderTarget||J.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(J,j,lt,xt,vt=!1){if(J!==null){if(i[J]!==void 0)return i[J];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+J+"'")}let gt=j;if(j===i.RED&&(lt===i.FLOAT&&(gt=i.R32F),lt===i.HALF_FLOAT&&(gt=i.R16F),lt===i.UNSIGNED_BYTE&&(gt=i.R8)),j===i.RED_INTEGER&&(lt===i.UNSIGNED_BYTE&&(gt=i.R8UI),lt===i.UNSIGNED_SHORT&&(gt=i.R16UI),lt===i.UNSIGNED_INT&&(gt=i.R32UI),lt===i.BYTE&&(gt=i.R8I),lt===i.SHORT&&(gt=i.R16I),lt===i.INT&&(gt=i.R32I)),j===i.RG&&(lt===i.FLOAT&&(gt=i.RG32F),lt===i.HALF_FLOAT&&(gt=i.RG16F),lt===i.UNSIGNED_BYTE&&(gt=i.RG8)),j===i.RG_INTEGER&&(lt===i.UNSIGNED_BYTE&&(gt=i.RG8UI),lt===i.UNSIGNED_SHORT&&(gt=i.RG16UI),lt===i.UNSIGNED_INT&&(gt=i.RG32UI),lt===i.BYTE&&(gt=i.RG8I),lt===i.SHORT&&(gt=i.RG16I),lt===i.INT&&(gt=i.RG32I)),j===i.RGB_INTEGER&&(lt===i.UNSIGNED_BYTE&&(gt=i.RGB8UI),lt===i.UNSIGNED_SHORT&&(gt=i.RGB16UI),lt===i.UNSIGNED_INT&&(gt=i.RGB32UI),lt===i.BYTE&&(gt=i.RGB8I),lt===i.SHORT&&(gt=i.RGB16I),lt===i.INT&&(gt=i.RGB32I)),j===i.RGBA_INTEGER&&(lt===i.UNSIGNED_BYTE&&(gt=i.RGBA8UI),lt===i.UNSIGNED_SHORT&&(gt=i.RGBA16UI),lt===i.UNSIGNED_INT&&(gt=i.RGBA32UI),lt===i.BYTE&&(gt=i.RGBA8I),lt===i.SHORT&&(gt=i.RGBA16I),lt===i.INT&&(gt=i.RGBA32I)),j===i.RGB&&lt===i.UNSIGNED_INT_5_9_9_9_REV&&(gt=i.RGB9_E5),j===i.RGBA){let Dt=vt?Jc:Se.getTransfer(xt);lt===i.FLOAT&&(gt=i.RGBA32F),lt===i.HALF_FLOAT&&(gt=i.RGBA16F),lt===i.UNSIGNED_BYTE&&(gt=Dt===Fe?i.SRGB8_ALPHA8:i.RGBA8),lt===i.UNSIGNED_SHORT_4_4_4_4&&(gt=i.RGBA4),lt===i.UNSIGNED_SHORT_5_5_5_1&&(gt=i.RGB5_A1)}return(gt===i.R16F||gt===i.R32F||gt===i.RG16F||gt===i.RG32F||gt===i.RGBA16F||gt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),gt}function v(J,j){let lt;return J?j===null||j===Zi||j===xo?lt=i.DEPTH24_STENCIL8:j===Yi?lt=i.DEPTH32F_STENCIL8:j===pa&&(lt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):j===null||j===Zi||j===xo?lt=i.DEPTH_COMPONENT24:j===Yi?lt=i.DEPTH_COMPONENT32F:j===pa&&(lt=i.DEPTH_COMPONENT16),lt}function S(J,j){return x(J)===!0||J.isFramebufferTexture&&J.minFilter!==Si&&J.minFilter!==di?Math.log2(Math.max(j.width,j.height))+1:J.mipmaps!==void 0&&J.mipmaps.length>0?J.mipmaps.length:J.isCompressedTexture&&Array.isArray(J.image)?j.mipmaps.length:1}function b(J){let j=J.target;j.removeEventListener("dispose",b),R(j),j.isVideoTexture&&h.delete(j)}function M(J){let j=J.target;j.removeEventListener("dispose",M),E(j)}function R(J){let j=n.get(J);if(j.__webglInit===void 0)return;let lt=J.source,xt=f.get(lt);if(xt){let vt=xt[j.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&w(J),Object.keys(xt).length===0&&f.delete(lt)}n.remove(J)}function w(J){let j=n.get(J);i.deleteTexture(j.__webglTexture);let lt=J.source,xt=f.get(lt);delete xt[j.__cacheKey],a.memory.textures--}function E(J){let j=n.get(J);if(J.depthTexture&&(J.depthTexture.dispose(),n.remove(J.depthTexture)),J.isWebGLCubeRenderTarget)for(let xt=0;xt<6;xt++){if(Array.isArray(j.__webglFramebuffer[xt]))for(let vt=0;vt<j.__webglFramebuffer[xt].length;vt++)i.deleteFramebuffer(j.__webglFramebuffer[xt][vt]);else i.deleteFramebuffer(j.__webglFramebuffer[xt]);j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer[xt])}else{if(Array.isArray(j.__webglFramebuffer))for(let xt=0;xt<j.__webglFramebuffer.length;xt++)i.deleteFramebuffer(j.__webglFramebuffer[xt]);else i.deleteFramebuffer(j.__webglFramebuffer);if(j.__webglDepthbuffer&&i.deleteRenderbuffer(j.__webglDepthbuffer),j.__webglMultisampledFramebuffer&&i.deleteFramebuffer(j.__webglMultisampledFramebuffer),j.__webglColorRenderbuffer)for(let xt=0;xt<j.__webglColorRenderbuffer.length;xt++)j.__webglColorRenderbuffer[xt]&&i.deleteRenderbuffer(j.__webglColorRenderbuffer[xt]);j.__webglDepthRenderbuffer&&i.deleteRenderbuffer(j.__webglDepthRenderbuffer)}let lt=J.textures;for(let xt=0,vt=lt.length;xt<vt;xt++){let gt=n.get(lt[xt]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(lt[xt])}n.remove(J)}let I=0;function V(){I=0}function y(){let J=I;return J>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+J+" texture units while this GPU supports only "+s.maxTextures),I+=1,J}function P(J){let j=[];return j.push(J.wrapS),j.push(J.wrapT),j.push(J.wrapR||0),j.push(J.magFilter),j.push(J.minFilter),j.push(J.anisotropy),j.push(J.internalFormat),j.push(J.format),j.push(J.type),j.push(J.generateMipmaps),j.push(J.premultiplyAlpha),j.push(J.flipY),j.push(J.unpackAlignment),j.push(J.colorSpace),j.join()}function U(J,j){let lt=n.get(J);if(J.isVideoTexture&&rt(J),J.isRenderTargetTexture===!1&&J.version>0&&lt.__version!==J.version){let xt=J.image;if(xt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{A(lt,J,j);return}}e.bindTexture(i.TEXTURE_2D,lt.__webglTexture,i.TEXTURE0+j)}function k(J,j){let lt=n.get(J);if(J.version>0&&lt.__version!==J.version){A(lt,J,j);return}e.bindTexture(i.TEXTURE_2D_ARRAY,lt.__webglTexture,i.TEXTURE0+j)}function B(J,j){let lt=n.get(J);if(J.version>0&&lt.__version!==J.version){A(lt,J,j);return}e.bindTexture(i.TEXTURE_3D,lt.__webglTexture,i.TEXTURE0+j)}function z(J,j){let lt=n.get(J);if(J.version>0&&lt.__version!==J.version){O(lt,J,j);return}e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture,i.TEXTURE0+j)}let D={[ki]:i.REPEAT,[Pr]:i.CLAMP_TO_EDGE,[F1]:i.MIRRORED_REPEAT},C={[Si]:i.NEAREST,[xp]:i.NEAREST_MIPMAP_NEAREST,[qa]:i.NEAREST_MIPMAP_LINEAR,[di]:i.LINEAR,[Xl]:i.LINEAR_MIPMAP_NEAREST,[wi]:i.LINEAR_MIPMAP_LINEAR},F={[bp]:i.NEVER,[Ap]:i.ALWAYS,[Mp]:i.LESS,[F0]:i.LEQUAL,[wp]:i.EQUAL,[Ep]:i.GEQUAL,[Sp]:i.GREATER,[Tp]:i.NOTEQUAL};function N(J,j){if(j.type===Yi&&t.has("OES_texture_float_linear")===!1&&(j.magFilter===di||j.magFilter===Xl||j.magFilter===qa||j.magFilter===wi||j.minFilter===di||j.minFilter===Xl||j.minFilter===qa||j.minFilter===wi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(J,i.TEXTURE_WRAP_S,D[j.wrapS]),i.texParameteri(J,i.TEXTURE_WRAP_T,D[j.wrapT]),(J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY)&&i.texParameteri(J,i.TEXTURE_WRAP_R,D[j.wrapR]),i.texParameteri(J,i.TEXTURE_MAG_FILTER,C[j.magFilter]),i.texParameteri(J,i.TEXTURE_MIN_FILTER,C[j.minFilter]),j.compareFunction&&(i.texParameteri(J,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(J,i.TEXTURE_COMPARE_FUNC,F[j.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(j.magFilter===Si||j.minFilter!==qa&&j.minFilter!==wi||j.type===Yi&&t.has("OES_texture_float_linear")===!1)return;if(j.anisotropy>1||n.get(j).__currentAnisotropy){let lt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(J,lt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(j.anisotropy,s.getMaxAnisotropy())),n.get(j).__currentAnisotropy=j.anisotropy}}}function L(J,j){let lt=!1;J.__webglInit===void 0&&(J.__webglInit=!0,j.addEventListener("dispose",b));let xt=j.source,vt=f.get(xt);vt===void 0&&(vt={},f.set(xt,vt));let gt=P(j);if(gt!==J.__cacheKey){vt[gt]===void 0&&(vt[gt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,lt=!0),vt[gt].usedTimes++;let Dt=vt[J.__cacheKey];Dt!==void 0&&(vt[J.__cacheKey].usedTimes--,Dt.usedTimes===0&&w(j)),J.__cacheKey=gt,J.__webglTexture=vt[gt].texture}return lt}function A(J,j,lt){let xt=i.TEXTURE_2D;(j.isDataArrayTexture||j.isCompressedArrayTexture)&&(xt=i.TEXTURE_2D_ARRAY),j.isData3DTexture&&(xt=i.TEXTURE_3D);let vt=L(J,j),gt=j.source;e.bindTexture(xt,J.__webglTexture,i.TEXTURE0+lt);let Dt=n.get(gt);if(gt.version!==Dt.__version||vt===!0){e.activeTexture(i.TEXTURE0+lt);let wt=Se.getPrimaries(Se.workingColorSpace),Nt=j.colorSpace===Js?null:Se.getPrimaries(j.colorSpace),yt=j.colorSpace===Js||wt===Nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,j.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,j.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let ft=g(j.image,!1,s.maxTextureSize);ft=mt(j,ft);let St=r.convert(j.format,j.colorSpace),Ct=r.convert(j.type),Ut=T(j.internalFormat,St,Ct,j.colorSpace,j.isVideoTexture);N(xt,j);let Pt,It=j.mipmaps,bt=j.isVideoTexture!==!0,Rt=Dt.__version===void 0||vt===!0,at=gt.dataReady,Lt=S(j,ft);if(j.isDepthTexture)Ut=v(j.format===vo,j.type),Rt&&(bt?e.texStorage2D(i.TEXTURE_2D,1,Ut,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,Ut,ft.width,ft.height,0,St,Ct,null));else if(j.isDataTexture)if(It.length>0){bt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ut,It[0].width,It[0].height);for(let Q=0,st=It.length;Q<st;Q++)Pt=It[Q],bt?at&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,St,Ct,Pt.data):e.texImage2D(i.TEXTURE_2D,Q,Ut,Pt.width,Pt.height,0,St,Ct,Pt.data);j.generateMipmaps=!1}else bt?(Rt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ut,ft.width,ft.height),at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ft.width,ft.height,St,Ct,ft.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,ft.width,ft.height,0,St,Ct,ft.data);else if(j.isCompressedTexture)if(j.isCompressedArrayTexture){bt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ut,It[0].width,It[0].height,ft.depth);for(let Q=0,st=It.length;Q<st;Q++)if(Pt=It[Q],j.format!==Ui)if(St!==null)if(bt){if(at)if(j.layerUpdates.size>0){let ht=c0(Pt.width,Pt.height,j.format,j.type);for(let pt of j.layerUpdates){let Et=Pt.data.subarray(pt*ht/Pt.data.BYTES_PER_ELEMENT,(pt+1)*ht/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,pt,Pt.width,Pt.height,1,St,Et)}j.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Pt.width,Pt.height,ft.depth,St,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Ut,Pt.width,Pt.height,ft.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?at&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Pt.width,Pt.height,ft.depth,St,Ct,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Ut,Pt.width,Pt.height,ft.depth,0,St,Ct,Pt.data)}else{bt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ut,It[0].width,It[0].height);for(let Q=0,st=It.length;Q<st;Q++)Pt=It[Q],j.format!==Ui?St!==null?bt?at&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,St,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Ut,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?at&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,St,Ct,Pt.data):e.texImage2D(i.TEXTURE_2D,Q,Ut,Pt.width,Pt.height,0,St,Ct,Pt.data)}else if(j.isDataArrayTexture)if(bt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ut,ft.width,ft.height,ft.depth),at)if(j.layerUpdates.size>0){let Q=c0(ft.width,ft.height,j.format,j.type);for(let st of j.layerUpdates){let ht=ft.data.subarray(st*Q/ft.data.BYTES_PER_ELEMENT,(st+1)*Q/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,ft.width,ft.height,1,St,Ct,ht)}j.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,St,Ct,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,ft.width,ft.height,ft.depth,0,St,Ct,ft.data);else if(j.isData3DTexture)bt?(Rt&&e.texStorage3D(i.TEXTURE_3D,Lt,Ut,ft.width,ft.height,ft.depth),at&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,St,Ct,ft.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,ft.width,ft.height,ft.depth,0,St,Ct,ft.data);else if(j.isFramebufferTexture){if(Rt)if(bt)e.texStorage2D(i.TEXTURE_2D,Lt,Ut,ft.width,ft.height);else{let Q=ft.width,st=ft.height;for(let ht=0;ht<Lt;ht++)e.texImage2D(i.TEXTURE_2D,ht,Ut,Q,st,0,St,Ct,null),Q>>=1,st>>=1}}else if(It.length>0){if(bt&&Rt){let Q=ct(It[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Ut,Q.width,Q.height)}for(let Q=0,st=It.length;Q<st;Q++)Pt=It[Q],bt?at&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,St,Ct,Pt):e.texImage2D(i.TEXTURE_2D,Q,Ut,St,Ct,Pt);j.generateMipmaps=!1}else if(bt){if(Rt){let Q=ct(ft);e.texStorage2D(i.TEXTURE_2D,Lt,Ut,Q.width,Q.height)}at&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ct,ft)}else e.texImage2D(i.TEXTURE_2D,0,Ut,St,Ct,ft);x(j)&&m(xt),Dt.__version=gt.version,j.onUpdate&&j.onUpdate(j)}J.__version=j.version}function O(J,j,lt){if(j.image.length!==6)return;let xt=L(J,j),vt=j.source;e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+lt);let gt=n.get(vt);if(vt.version!==gt.__version||xt===!0){e.activeTexture(i.TEXTURE0+lt);let Dt=Se.getPrimaries(Se.workingColorSpace),wt=j.colorSpace===Js?null:Se.getPrimaries(j.colorSpace),Nt=j.colorSpace===Js||Dt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,j.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,j.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let yt=j.isCompressedTexture||j.image[0].isCompressedTexture,ft=j.image[0]&&j.image[0].isDataTexture,St=[];for(let st=0;st<6;st++)!yt&&!ft?St[st]=g(j.image[st],!0,s.maxCubemapSize):St[st]=ft?j.image[st].image:j.image[st],St[st]=mt(j,St[st]);let Ct=St[0],Ut=r.convert(j.format,j.colorSpace),Pt=r.convert(j.type),It=T(j.internalFormat,Ut,Pt,j.colorSpace),bt=j.isVideoTexture!==!0,Rt=gt.__version===void 0||xt===!0,at=vt.dataReady,Lt=S(j,Ct);N(i.TEXTURE_CUBE_MAP,j);let Q;if(yt){bt&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,It,Ct.width,Ct.height);for(let st=0;st<6;st++){Q=St[st].mipmaps;for(let ht=0;ht<Q.length;ht++){let pt=Q[ht];j.format!==Ui?Ut!==null?bt?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ht,0,0,pt.width,pt.height,Ut,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ht,It,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ht,0,0,pt.width,pt.height,Ut,Pt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ht,It,pt.width,pt.height,0,Ut,Pt,pt.data)}}}else{if(Q=j.mipmaps,bt&&Rt){Q.length>0&&Lt++;let st=ct(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,It,st.width,st.height)}for(let st=0;st<6;st++)if(ft){bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,St[st].width,St[st].height,Ut,Pt,St[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,It,St[st].width,St[st].height,0,Ut,Pt,St[st].data);for(let ht=0;ht<Q.length;ht++){let Et=Q[ht].image[st].image;bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ht+1,0,0,Et.width,Et.height,Ut,Pt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ht+1,It,Et.width,Et.height,0,Ut,Pt,Et.data)}}else{bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ut,Pt,St[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,It,Ut,Pt,St[st]);for(let ht=0;ht<Q.length;ht++){let pt=Q[ht];bt?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ht+1,0,0,Ut,Pt,pt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,ht+1,It,Ut,Pt,pt.image[st])}}}x(j)&&m(i.TEXTURE_CUBE_MAP),gt.__version=vt.version,j.onUpdate&&j.onUpdate(j)}J.__version=j.version}function W(J,j,lt,xt,vt,gt){let Dt=r.convert(lt.format,lt.colorSpace),wt=r.convert(lt.type),Nt=T(lt.internalFormat,Dt,wt,lt.colorSpace),yt=n.get(j),ft=n.get(lt);if(ft.__renderTarget=j,!yt.__hasExternalTextures){let St=Math.max(1,j.width>>gt),Ct=Math.max(1,j.height>>gt);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,gt,Nt,St,Ct,j.depth,0,Dt,wt,null):e.texImage2D(vt,gt,Nt,St,Ct,0,Dt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,J),ot(j)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xt,vt,ft.__webglTexture,0,nt(j)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xt,vt,ft.__webglTexture,gt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function q(J,j,lt){if(i.bindRenderbuffer(i.RENDERBUFFER,J),j.depthBuffer){let xt=j.depthTexture,vt=xt&&xt.isDepthTexture?xt.type:null,gt=v(j.stencilBuffer,vt),Dt=j.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=nt(j);ot(j)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,wt,gt,j.width,j.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,wt,gt,j.width,j.height):i.renderbufferStorage(i.RENDERBUFFER,gt,j.width,j.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,J)}else{let xt=j.textures;for(let vt=0;vt<xt.length;vt++){let gt=xt[vt],Dt=r.convert(gt.format,gt.colorSpace),wt=r.convert(gt.type),Nt=T(gt.internalFormat,Dt,wt,gt.colorSpace),yt=nt(j);lt&&ot(j)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,Nt,j.width,j.height):ot(j)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,Nt,j.width,j.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,j.width,j.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Y(J,j){if(j&&j.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,J),!(j.depthTexture&&j.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xt=n.get(j.depthTexture);xt.__renderTarget=j,(!xt.__webglTexture||j.depthTexture.image.width!==j.width||j.depthTexture.image.height!==j.height)&&(j.depthTexture.image.width=j.width,j.depthTexture.image.height=j.height,j.depthTexture.needsUpdate=!0),U(j.depthTexture,0);let vt=xt.__webglTexture,gt=nt(j);if(j.depthTexture.format===fo)ot(j)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,vt,0);else if(j.depthTexture.format===vo)ot(j)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0,gt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Z(J){let j=n.get(J),lt=J.isWebGLCubeRenderTarget===!0;if(j.__boundDepthTexture!==J.depthTexture){let xt=J.depthTexture;if(j.__depthDisposeCallback&&j.__depthDisposeCallback(),xt){let vt=()=>{delete j.__boundDepthTexture,delete j.__depthDisposeCallback,xt.removeEventListener("dispose",vt)};xt.addEventListener("dispose",vt),j.__depthDisposeCallback=vt}j.__boundDepthTexture=xt}if(J.depthTexture&&!j.__autoAllocateDepthBuffer){if(lt)throw new Error("target.depthTexture not supported in Cube render targets");Y(j.__webglFramebuffer,J)}else if(lt){j.__webglDepthbuffer=[];for(let xt=0;xt<6;xt++)if(e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer[xt]),j.__webglDepthbuffer[xt]===void 0)j.__webglDepthbuffer[xt]=i.createRenderbuffer(),q(j.__webglDepthbuffer[xt],J,!1);else{let vt=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=j.__webglDepthbuffer[xt];i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,gt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),j.__webglDepthbuffer===void 0)j.__webglDepthbuffer=i.createRenderbuffer(),q(j.__webglDepthbuffer,J,!1);else{let xt=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=j.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(J,j,lt){let xt=n.get(J);j!==void 0&&W(xt.__webglFramebuffer,J,J.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),lt!==void 0&&Z(J)}function H(J){let j=J.texture,lt=n.get(J),xt=n.get(j);J.addEventListener("dispose",M);let vt=J.textures,gt=J.isWebGLCubeRenderTarget===!0,Dt=vt.length>1;if(Dt||(xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture()),xt.__version=j.version,a.memory.textures++),gt){lt.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(j.mipmaps&&j.mipmaps.length>0){lt.__webglFramebuffer[wt]=[];for(let Nt=0;Nt<j.mipmaps.length;Nt++)lt.__webglFramebuffer[wt][Nt]=i.createFramebuffer()}else lt.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(j.mipmaps&&j.mipmaps.length>0){lt.__webglFramebuffer=[];for(let wt=0;wt<j.mipmaps.length;wt++)lt.__webglFramebuffer[wt]=i.createFramebuffer()}else lt.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let wt=0,Nt=vt.length;wt<Nt;wt++){let yt=n.get(vt[wt]);yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture(),a.memory.textures++)}if(J.samples>0&&ot(J)===!1){lt.__webglMultisampledFramebuffer=i.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let wt=0;wt<vt.length;wt++){let Nt=vt[wt];lt.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,lt.__webglColorRenderbuffer[wt]);let yt=r.convert(Nt.format,Nt.colorSpace),ft=r.convert(Nt.type),St=T(Nt.internalFormat,yt,ft,Nt.colorSpace,J.isXRRenderTarget===!0),Ct=nt(J);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,St,J.width,J.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,lt.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),J.depthBuffer&&(lt.__webglDepthRenderbuffer=i.createRenderbuffer(),q(lt.__webglDepthRenderbuffer,J,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(gt){e.bindTexture(i.TEXTURE_CUBE_MAP,xt.__webglTexture),N(i.TEXTURE_CUBE_MAP,j);for(let wt=0;wt<6;wt++)if(j.mipmaps&&j.mipmaps.length>0)for(let Nt=0;Nt<j.mipmaps.length;Nt++)W(lt.__webglFramebuffer[wt][Nt],J,j,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Nt);else W(lt.__webglFramebuffer[wt],J,j,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);x(j)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let wt=0,Nt=vt.length;wt<Nt;wt++){let yt=vt[wt],ft=n.get(yt);e.bindTexture(i.TEXTURE_2D,ft.__webglTexture),N(i.TEXTURE_2D,yt),W(lt.__webglFramebuffer,J,yt,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,0),x(yt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((J.isWebGL3DRenderTarget||J.isWebGLArrayRenderTarget)&&(wt=J.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,xt.__webglTexture),N(wt,j),j.mipmaps&&j.mipmaps.length>0)for(let Nt=0;Nt<j.mipmaps.length;Nt++)W(lt.__webglFramebuffer[Nt],J,j,i.COLOR_ATTACHMENT0,wt,Nt);else W(lt.__webglFramebuffer,J,j,i.COLOR_ATTACHMENT0,wt,0);x(j)&&m(wt),e.unbindTexture()}J.depthBuffer&&Z(J)}function $(J){let j=J.textures;for(let lt=0,xt=j.length;lt<xt;lt++){let vt=j[lt];if(x(vt)){let gt=_(J),Dt=n.get(vt).__webglTexture;e.bindTexture(gt,Dt),m(gt),e.unbindTexture()}}}let et=[],X=[];function K(J){if(J.samples>0){if(ot(J)===!1){let j=J.textures,lt=J.width,xt=J.height,vt=i.COLOR_BUFFER_BIT,gt=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(J),wt=j.length>1;if(wt)for(let Nt=0;Nt<j.length;Nt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Nt=0;Nt<j.length;Nt++){if(J.resolveDepthBuffer&&(J.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),J.stencilBuffer&&J.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let yt=n.get(j[Nt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,yt,0)}i.blitFramebuffer(0,0,lt,xt,0,0,lt,xt,vt,i.NEAREST),l===!0&&(et.length=0,X.length=0,et.push(i.COLOR_ATTACHMENT0+Nt),J.depthBuffer&&J.resolveDepthBuffer===!1&&(et.push(gt),X.push(gt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,X)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Nt=0;Nt<j.length;Nt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Nt]);let yt=n.get(j[Nt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Nt,i.TEXTURE_2D,yt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(J.depthBuffer&&J.resolveDepthBuffer===!1&&l){let j=J.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[j])}}}function nt(J){return Math.min(s.maxSamples,J.samples)}function ot(J){let j=n.get(J);return J.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&j.__useRenderToTexture!==!1}function rt(J){let j=a.render.frame;h.get(J)!==j&&(h.set(J,j),J.update())}function mt(J,j){let lt=J.colorSpace,xt=J.format,vt=J.type;return J.isCompressedTexture===!0||J.isVideoTexture===!0||lt!==Eo&&lt!==Js&&(Se.getTransfer(lt)===Fe?(xt!==Ui||vt!==Cs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",lt)),j}function ct(J){return typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement?(c.width=J.naturalWidth||J.width,c.height=J.naturalHeight||J.height):typeof VideoFrame<"u"&&J instanceof VideoFrame?(c.width=J.displayWidth,c.height=J.displayHeight):(c.width=J.width,c.height=J.height),c}this.allocateTextureUnit=y,this.resetTextureUnits=V,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=B,this.setTextureCube=z,this.rebindTextures=G,this.setupRenderTarget=H,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=W,this.useMultisampledRTT=ot}function yg(i,t){function e(n,s=Js){let r,a=Se.getTransfer(s);if(n===Cs)return i.UNSIGNED_BYTE;if(n===Yf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===P0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===C0)return i.BYTE;if(n===R0)return i.SHORT;if(n===pa)return i.UNSIGNED_SHORT;if(n===jf)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Yi)return i.FLOAT;if(n===ba)return i.HALF_FLOAT;if(n===I0)return i.ALPHA;if(n===L0)return i.RGB;if(n===Ui)return i.RGBA;if(n===D0)return i.LUMINANCE;if(n===U0)return i.LUMINANCE_ALPHA;if(n===fo)return i.DEPTH_COMPONENT;if(n===vo)return i.DEPTH_STENCIL;if(n===Jf)return i.RED;if(n===$f)return i.RED_INTEGER;if(n===k0)return i.RG;if(n===Qf)return i.RG_INTEGER;if(n===Kf)return i.RGBA_INTEGER;if(n===bc||n===Mc||n===wc||n===Sc)if(a===Fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===wc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===z1||n===O1||n===B1||n===V1)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===z1)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===O1)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===B1)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===V1)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===H1||n===G1||n===W1)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===H1||n===G1)return a===Fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===W1)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===X1||n===q1||n===j1||n===Y1||n===Z1||n===J1||n===$1||n===Q1||n===K1||n===tf||n===ef||n===nf||n===sf||n===rf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===X1)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===q1)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===j1)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Y1)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Z1)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===J1)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$1)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Q1)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===K1)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ef)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===nf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===sf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rf)return a===Fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tc||n===of||n===af)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tc)return a===Fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===of)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===af)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===N0||n===cf||n===lf||n===ff)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===cf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===lf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ff)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===xo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ef=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ne=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},_g={type:"move"},da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),m=this._getHandJoint(c,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(_g)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mg=`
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

}`,Af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Xn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new In({vertexShader:bg,fragmentShader:Mg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new fs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Cf=class extends tr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,g=new Af,x=e.getContextAttributes(),m=null,_=null,T=[],v=[],S=new ie,b=null,M=new Gn;M.viewport=new Pe;let R=new Gn;R.viewport=new Pe;let w=[M,R],E=new Ef,I=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(A){let O=T[A];return O===void 0&&(O=new da,T[A]=O),O.getTargetRaySpace()},this.getControllerGrip=function(A){let O=T[A];return O===void 0&&(O=new da,T[A]=O),O.getGripSpace()},this.getHand=function(A){let O=T[A];return O===void 0&&(O=new da,T[A]=O),O.getHandSpace()};function y(A){let O=v.indexOf(A.inputSource);if(O===-1)return;let W=T[O];W!==void 0&&(W.update(A.inputSource,A.frame,c||a),W.dispatchEvent({type:A.type,data:A.inputSource}))}function P(){s.removeEventListener("select",y),s.removeEventListener("selectstart",y),s.removeEventListener("selectend",y),s.removeEventListener("squeeze",y),s.removeEventListener("squeezestart",y),s.removeEventListener("squeezeend",y),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",U);for(let A=0;A<T.length;A++){let O=v[A];O!==null&&(v[A]=null,T[A].disconnect(O))}I=null,V=null,g.reset(),t.setRenderTarget(m),d=null,f=null,u=null,s=null,_=null,L.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(A){r=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(A){o=A,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(A){c=A},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(A){if(s=A,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",y),s.addEventListener("selectstart",y),s.addEventListener("selectend",y),s.addEventListener("squeeze",y),s.addEventListener("squeezestart",y),s.addEventListener("squeezeend",y),s.addEventListener("end",P),s.addEventListener("inputsourceschange",U),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let O={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,O),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new Ti(d.framebufferWidth,d.framebufferHeight,{format:Ui,type:Cs,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let O=null,W=null,q=null;x.depth&&(q=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,O=x.stencil?vo:fo,W=x.stencil?xo:Zi);let Y={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Y),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),_=new Ti(f.textureWidth,f.textureHeight,{format:Ui,type:Cs,depthTexture:new ir(f.textureWidth,f.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,O),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),L.setContext(s),L.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function U(A){for(let O=0;O<A.removed.length;O++){let W=A.removed[O],q=v.indexOf(W);q>=0&&(v[q]=null,T[q].disconnect(W))}for(let O=0;O<A.added.length;O++){let W=A.added[O],q=v.indexOf(W);if(q===-1){for(let Z=0;Z<T.length;Z++)if(Z>=v.length){v.push(W),q=Z;break}else if(v[Z]===null){v[Z]=W,q=Z;break}if(q===-1)break}let Y=T[q];Y&&Y.connect(W)}}let k=new it,B=new it;function z(A,O,W){k.setFromMatrixPosition(O.matrixWorld),B.setFromMatrixPosition(W.matrixWorld);let q=k.distanceTo(B),Y=O.projectionMatrix.elements,Z=W.projectionMatrix.elements,G=Y[14]/(Y[10]-1),H=Y[14]/(Y[10]+1),$=(Y[9]+1)/Y[5],et=(Y[9]-1)/Y[5],X=(Y[8]-1)/Y[0],K=(Z[8]+1)/Z[0],nt=G*X,ot=G*K,rt=q/(-X+K),mt=rt*-X;if(O.matrixWorld.decompose(A.position,A.quaternion,A.scale),A.translateX(mt),A.translateZ(rt),A.matrixWorld.compose(A.position,A.quaternion,A.scale),A.matrixWorldInverse.copy(A.matrixWorld).invert(),Y[10]===-1)A.projectionMatrix.copy(O.projectionMatrix),A.projectionMatrixInverse.copy(O.projectionMatrixInverse);else{let ct=G+rt,J=H+rt,j=nt-mt,lt=ot+(q-mt),xt=$*H/J*ct,vt=et*H/J*ct;A.projectionMatrix.makePerspective(j,lt,xt,vt,ct,J),A.projectionMatrixInverse.copy(A.projectionMatrix).invert()}}function D(A,O){O===null?A.matrixWorld.copy(A.matrix):A.matrixWorld.multiplyMatrices(O.matrixWorld,A.matrix),A.matrixWorldInverse.copy(A.matrixWorld).invert()}this.updateCamera=function(A){if(s===null)return;let O=A.near,W=A.far;g.texture!==null&&(g.depthNear>0&&(O=g.depthNear),g.depthFar>0&&(W=g.depthFar)),E.near=R.near=M.near=O,E.far=R.far=M.far=W,(I!==E.near||V!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,V=E.far),M.layers.mask=A.layers.mask|2,R.layers.mask=A.layers.mask|4,E.layers.mask=M.layers.mask|R.layers.mask;let q=A.parent,Y=E.cameras;D(E,q);for(let Z=0;Z<Y.length;Z++)D(Y[Z],q);Y.length===2?z(E,M,R):E.projectionMatrix.copy(M.projectionMatrix),C(A,E,q)};function C(A,O,W){W===null?A.matrix.copy(O.matrixWorld):(A.matrix.copy(W.matrixWorld),A.matrix.invert(),A.matrix.multiply(O.matrixWorld)),A.matrix.decompose(A.position,A.quaternion,A.scale),A.updateMatrixWorld(!0),A.projectionMatrix.copy(O.projectionMatrix),A.projectionMatrixInverse.copy(O.projectionMatrixInverse),A.isPerspectiveCamera&&(A.fov=uf*2*Math.atan(1/A.projectionMatrix.elements[5]),A.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(A){l=A,f!==null&&(f.fixedFoveation=A),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=A)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)};let F=null;function N(A,O){if(h=O.getViewerPose(c||a),p=O,h!==null){let W=h.views;d!==null&&(t.setRenderTargetFramebuffer(_,d.framebuffer),t.setRenderTarget(_));let q=!1;W.length!==E.cameras.length&&(E.cameras.length=0,q=!0);for(let Z=0;Z<W.length;Z++){let G=W[Z],H=null;if(d!==null)H=d.getViewport(G);else{let et=u.getViewSubImage(f,G);H=et.viewport,Z===0&&(t.setRenderTargetTextures(_,et.colorTexture,f.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(_))}let $=w[Z];$===void 0&&($=new Gn,$.layers.enable(Z),$.viewport=new Pe,w[Z]=$),$.matrix.fromArray(G.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(G.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(H.x,H.y,H.width,H.height),Z===0&&(E.matrix.copy($.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),q===!0&&E.cameras.push($)}let Y=s.enabledFeatures;if(Y&&Y.includes("depth-sensing")){let Z=u.getDepthInformation(W[0]);Z&&Z.isValid&&Z.texture&&g.init(t,Z,s.renderState)}}for(let W=0;W<T.length;W++){let q=v[W],Y=T[W];q!==null&&Y!==void 0&&Y.update(q,O,c||a)}F&&F(A,O),O.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:O}),p=null}let L=new V0;L.setAnimationLoop(N),this.setAnimationLoop=function(A){F=A},this.dispose=function(){}}},Tr=new rn,wg=new ve;function Sg(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,B0(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,_,T,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),h(x,m)):m.isMeshStandardMaterial?(r(x,m),f(x,m),m.isMeshPhysicalMaterial&&d(x,m,v)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?l(x,m,_,T):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Wn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Wn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let _=t.get(m),T=_.envMap,v=_.envMapRotation;T&&(x.envMap.value=T,Tr.copy(v),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),x.envMapRotation.value.setFromMatrix4(wg.makeRotationFromEuler(Tr)),x.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function l(x,m,_,T){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*_,x.scale.value=T*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function h(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function f(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,_){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Wn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=_.texture,x.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let _=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(_.matrixWorld),x.nearDistance.value=_.shadow.camera.near,x.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Tg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,T){let v=T.program;n.uniformBlockBinding(_,v)}function c(_,T){let v=s[_.id];v===void 0&&(p(_),v=h(_),s[_.id]=v,_.addEventListener("dispose",x));let S=T.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(f(_),r[_.id]=b)}function h(_){let T=u();_.__bindingPointIndex=T;let v=i.createBuffer(),S=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,v),v}function u(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let T=s[_.id],v=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,M=v.length;b<M;b++){let R=Array.isArray(v[b])?v[b]:[v[b]];for(let w=0,E=R.length;w<E;w++){let I=R[w];if(d(I,b,w,S)===!0){let V=I.__offset,y=Array.isArray(I.value)?I.value:[I.value],P=0;for(let U=0;U<y.length;U++){let k=y[U],B=g(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,V+P,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,P),P+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,T,v,S){let b=_.value,M=T+"_"+v;if(S[M]===void 0)return typeof b=="number"||typeof b=="boolean"?S[M]=b:S[M]=b.clone(),!0;{let R=S[M];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return S[M]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function p(_){let T=_.uniforms,v=0,S=16;for(let M=0,R=T.length;M<R;M++){let w=Array.isArray(T[M])?T[M]:[T[M]];for(let E=0,I=w.length;E<I;E++){let V=w[E],y=Array.isArray(V.value)?V.value:[V.value];for(let P=0,U=y.length;P<U;P++){let k=y[P],B=g(k),z=v%S,D=z%B.boundary,C=z+D;v+=D,C!==0&&S-C<B.storage&&(v+=S-C),V.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=v,v+=B.storage}}}let b=v%S;return b>0&&(v+=S-b),_.__size=v,_.__cache={},this}function g(_){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=48,T.storage=48):_.isMatrix4?(T.boundary=64,T.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),T}function x(_){let T=_.target;T.removeEventListener("dispose",x);let v=a.indexOf(T.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Nc=class{constructor(t={}){let{canvas:e=Rp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,_=[],T=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=Qs,this.toneMappingExposure=1;let v=this,S=!1,b=0,M=0,R=null,w=-1,E=null,I=new Pe,V=new Pe,y=null,P=new Tt(0),U=0,k=e.width,B=e.height,z=1,D=null,C=null,F=new Pe(0,0,k,B),N=new Pe(0,0,k,B),L=!1,A=new ma,O=!1,W=!1,q=new ve,Y=new ve,Z=new it,G=new Pe,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function et(){return R===null?z:1}let X=n;function K(tt,ut){return e.getContext(tt,ut)}try{let tt={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",pt,!1),X===null){let ut="webgl2";if(X=K(ut,tt),X===null)throw K(ut)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(tt){throw console.error("THREE.WebGLRenderer: "+tt.message),tt}let nt,ot,rt,mt,ct,J,j,lt,xt,vt,gt,Dt,wt,Nt,yt,ft,St,Ct,Ut,Pt,It,bt,Rt,at;function Lt(){nt=new V4(X),nt.init(),bt=new yg(X,nt),ot=new k4(X,nt,t,bt),rt=new gg(X,nt),ot.reverseDepthBuffer&&f&&rt.buffers.depth.setReversed(!0),mt=new W4(X),ct=new ig,J=new vg(X,nt,rt,ct,ot,bt,mt),j=new F4(v),lt=new B4(v),xt=new $p(X),Rt=new D4(X,xt),vt=new H4(X,xt,mt,Rt),gt=new q4(X,vt,xt,mt),Ut=new X4(X,ot,J),ft=new N4(ct),Dt=new ng(v,j,lt,nt,ot,Rt,ft),wt=new Sg(v,ct),Nt=new rg,yt=new hg(nt),Ct=new L4(v,j,lt,rt,gt,d,l),St=new pg(v,gt,ot),at=new Tg(X,mt,ot,rt),Pt=new U4(X,nt,mt),It=new G4(X,nt,mt),mt.programs=Dt.programs,v.capabilities=ot,v.extensions=nt,v.properties=ct,v.renderLists=Nt,v.shadowMap=St,v.state=rt,v.info=mt}Lt();let Q=new Cf(v,X);this.xr=Q,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let tt=nt.get("WEBGL_lose_context");tt&&tt.loseContext()},this.forceContextRestore=function(){let tt=nt.get("WEBGL_lose_context");tt&&tt.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(tt){tt!==void 0&&(z=tt,this.setSize(k,B,!1))},this.getSize=function(tt){return tt.set(k,B)},this.setSize=function(tt,ut,_t=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=tt,B=ut,e.width=Math.floor(tt*z),e.height=Math.floor(ut*z),_t===!0&&(e.style.width=tt+"px",e.style.height=ut+"px"),this.setViewport(0,0,tt,ut)},this.getDrawingBufferSize=function(tt){return tt.set(k*z,B*z).floor()},this.setDrawingBufferSize=function(tt,ut,_t){k=tt,B=ut,z=_t,e.width=Math.floor(tt*_t),e.height=Math.floor(ut*_t),this.setViewport(0,0,tt,ut)},this.getCurrentViewport=function(tt){return tt.copy(I)},this.getViewport=function(tt){return tt.copy(F)},this.setViewport=function(tt,ut,_t,Mt){tt.isVector4?F.set(tt.x,tt.y,tt.z,tt.w):F.set(tt,ut,_t,Mt),rt.viewport(I.copy(F).multiplyScalar(z).round())},this.getScissor=function(tt){return tt.copy(N)},this.setScissor=function(tt,ut,_t,Mt){tt.isVector4?N.set(tt.x,tt.y,tt.z,tt.w):N.set(tt,ut,_t,Mt),rt.scissor(V.copy(N).multiplyScalar(z).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(tt){rt.setScissorTest(L=tt)},this.setOpaqueSort=function(tt){D=tt},this.setTransparentSort=function(tt){C=tt},this.getClearColor=function(tt){return tt.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(tt=!0,ut=!0,_t=!0){let Mt=0;if(tt){let dt=!1;if(R!==null){let zt=R.texture.format;dt=zt===Kf||zt===Qf||zt===$f}if(dt){let zt=R.texture.type,Vt=zt===Cs||zt===Zi||zt===pa||zt===xo||zt===Yf||zt===Zf,qt=Ct.getClearColor(),jt=Ct.getClearAlpha(),re=qt.r,he=qt.g,Yt=qt.b;Vt?(p[0]=re,p[1]=he,p[2]=Yt,p[3]=jt,X.clearBufferuiv(X.COLOR,0,p)):(g[0]=re,g[1]=he,g[2]=Yt,g[3]=jt,X.clearBufferiv(X.COLOR,0,g))}else Mt|=X.COLOR_BUFFER_BIT}ut&&(Mt|=X.DEPTH_BUFFER_BIT),_t&&(Mt|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(Mt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Nt.dispose(),yt.dispose(),ct.dispose(),j.dispose(),lt.dispose(),gt.dispose(),Rt.dispose(),at.dispose(),Dt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",le),Q.removeEventListener("sessionend",fe),Me.stop()};function st(tt){tt.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let tt=mt.autoReset,ut=St.enabled,_t=St.autoUpdate,Mt=St.needsUpdate,dt=St.type;Lt(),mt.autoReset=tt,St.enabled=ut,St.autoUpdate=_t,St.needsUpdate=Mt,St.type=dt}function pt(tt){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",tt.statusMessage)}function Et(tt){let ut=tt.target;ut.removeEventListener("dispose",Et),Ot(ut)}function Ot(tt){Xt(tt),ct.remove(tt)}function Xt(tt){let ut=ct.get(tt).programs;ut!==void 0&&(ut.forEach(function(_t){Dt.releaseProgram(_t)}),tt.isShaderMaterial&&Dt.releaseShaderCache(tt))}this.renderBufferDirect=function(tt,ut,_t,Mt,dt,zt){ut===null&&(ut=H);let Vt=dt.isMesh&&dt.matrixWorld.determinant()<0,qt=z2(tt,ut,_t,Mt,dt);rt.setMaterial(Mt,Vt);let jt=_t.index,re=1;if(Mt.wireframe===!0){if(jt=vt.getWireframeAttribute(_t),jt===void 0)return;re=2}let he=_t.drawRange,Yt=_t.attributes.position,Ee=he.start*re,We=(he.start+he.count)*re;zt!==null&&(Ee=Math.max(Ee,zt.start*re),We=Math.min(We,(zt.start+zt.count)*re)),jt!==null?(Ee=Math.max(Ee,0),We=Math.min(We,jt.count)):Yt!=null&&(Ee=Math.max(Ee,0),We=Math.min(We,Yt.count));let Ye=We-Ee;if(Ye<0||Ye===1/0)return;Rt.setup(dt,Mt,qt,_t,jt);let li,De=Pt;if(jt!==null&&(li=xt.get(jt),De=It,De.setIndex(li)),dt.isMesh)Mt.wireframe===!0?(rt.setLineWidth(Mt.wireframeLinewidth*et()),De.setMode(X.LINES)):De.setMode(X.TRIANGLES);else if(dt.isLine){let Zt=Mt.linewidth;Zt===void 0&&(Zt=1),rt.setLineWidth(Zt*et()),dt.isLineSegments?De.setMode(X.LINES):dt.isLineLoop?De.setMode(X.LINE_LOOP):De.setMode(X.LINE_STRIP)}else dt.isPoints?De.setMode(X.POINTS):dt.isSprite&&De.setMode(X.TRIANGLES);if(dt.isBatchedMesh)if(dt._multiDrawInstances!==null)De.renderMultiDrawInstances(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount,dt._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))De.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{let Zt=dt._multiDrawStarts,vs=dt._multiDrawCounts,Ue=dt._multiDrawCount,Wi=jt?xt.get(jt).bytesPerElement:1,qr=ct.get(Mt).currentProgram.getUniforms();for(let _i=0;_i<Ue;_i++)qr.setValue(X,"_gl_DrawID",_i),De.render(Zt[_i]/Wi,vs[_i])}else if(dt.isInstancedMesh)De.renderInstances(Ee,Ye,dt.count);else if(_t.isInstancedBufferGeometry){let Zt=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,vs=Math.min(_t.instanceCount,Zt);De.renderInstances(Ee,Ye,vs)}else De.render(Ee,Ye)};function kt(tt,ut,_t){tt.transparent===!0&&tt.side===Pn&&tt.forceSinglePass===!1?(tt.side=Wn,tt.needsUpdate=!0,Xa(tt,ut,_t),tt.side=Ks,tt.needsUpdate=!0,Xa(tt,ut,_t),tt.side=Pn):Xa(tt,ut,_t)}this.compile=function(tt,ut,_t=null){_t===null&&(_t=tt),m=yt.get(_t),m.init(ut),T.push(m),_t.traverseVisible(function(dt){dt.isLight&&dt.layers.test(ut.layers)&&(m.pushLight(dt),dt.castShadow&&m.pushShadow(dt))}),tt!==_t&&tt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(ut.layers)&&(m.pushLight(dt),dt.castShadow&&m.pushShadow(dt))}),m.setupLights();let Mt=new Set;return tt.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;let zt=dt.material;if(zt)if(Array.isArray(zt))for(let Vt=0;Vt<zt.length;Vt++){let qt=zt[Vt];kt(qt,_t,dt),Mt.add(qt)}else kt(zt,_t,dt),Mt.add(zt)}),T.pop(),m=null,Mt},this.compileAsync=function(tt,ut,_t=null){let Mt=this.compile(tt,ut,_t);return new Promise(dt=>{function zt(){if(Mt.forEach(function(Vt){ct.get(Vt).currentProgram.isReady()&&Mt.delete(Vt)}),Mt.size===0){dt(tt);return}setTimeout(zt,10)}nt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let Gt=null;function Wt(tt){Gt&&Gt(tt)}function le(){Me.stop()}function fe(){Me.start()}let Me=new V0;Me.setAnimationLoop(Wt),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(tt){Gt=tt,Q.setAnimationLoop(tt),tt===null?Me.stop():Me.start()},Q.addEventListener("sessionstart",le),Q.addEventListener("sessionend",fe),this.render=function(tt,ut){if(ut!==void 0&&ut.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),ut.parent===null&&ut.matrixWorldAutoUpdate===!0&&ut.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(ut),ut=Q.getCamera()),tt.isScene===!0&&tt.onBeforeRender(v,tt,ut,R),m=yt.get(tt,T.length),m.init(ut),T.push(m),Y.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),A.setFromProjectionMatrix(Y),W=this.localClippingEnabled,O=ft.init(this.clippingPlanes,W),x=Nt.get(tt,_.length),x.init(),_.push(x),Q.enabled===!0&&Q.isPresenting===!0){let zt=v.xr.getDepthSensingMesh();zt!==null&&$n(zt,ut,-1/0,v.sortObjects)}$n(tt,ut,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(D,C),$=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,$&&Ct.addToRenderList(x,tt),this.info.render.frame++,O===!0&&ft.beginShadows();let _t=m.state.shadowsArray;St.render(_t,tt,ut),O===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();let Mt=x.opaque,dt=x.transmissive;if(m.setupLights(),ut.isArrayCamera){let zt=ut.cameras;if(dt.length>0)for(let Vt=0,qt=zt.length;Vt<qt;Vt++){let jt=zt[Vt];iu(Mt,dt,tt,jt)}$&&Ct.render(tt);for(let Vt=0,qt=zt.length;Vt<qt;Vt++){let jt=zt[Vt];nu(x,tt,jt,jt.viewport)}}else dt.length>0&&iu(Mt,dt,tt,ut),$&&Ct.render(tt),nu(x,tt,ut);R!==null&&(J.updateMultisampleRenderTarget(R),J.updateRenderTargetMipmap(R)),tt.isScene===!0&&tt.onAfterRender(v,tt,ut),Rt.resetDefaultState(),w=-1,E=null,T.pop(),T.length>0?(m=T[T.length-1],O===!0&&ft.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,_.pop(),_.length>0?x=_[_.length-1]:x=null};function $n(tt,ut,_t,Mt){if(tt.visible===!1)return;if(tt.layers.test(ut.layers)){if(tt.isGroup)_t=tt.renderOrder;else if(tt.isLOD)tt.autoUpdate===!0&&tt.update(ut);else if(tt.isLight)m.pushLight(tt),tt.castShadow&&m.pushShadow(tt);else if(tt.isSprite){if(!tt.frustumCulled||A.intersectsSprite(tt)){Mt&&G.setFromMatrixPosition(tt.matrixWorld).applyMatrix4(Y);let Vt=gt.update(tt),qt=tt.material;qt.visible&&x.push(tt,Vt,qt,_t,G.z,null)}}else if((tt.isMesh||tt.isLine||tt.isPoints)&&(!tt.frustumCulled||A.intersectsObject(tt))){let Vt=gt.update(tt),qt=tt.material;if(Mt&&(tt.boundingSphere!==void 0?(tt.boundingSphere===null&&tt.computeBoundingSphere(),G.copy(tt.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),G.copy(Vt.boundingSphere.center)),G.applyMatrix4(tt.matrixWorld).applyMatrix4(Y)),Array.isArray(qt)){let jt=Vt.groups;for(let re=0,he=jt.length;re<he;re++){let Yt=jt[re],Ee=qt[Yt.materialIndex];Ee&&Ee.visible&&x.push(tt,Vt,Ee,_t,G.z,Yt)}}else qt.visible&&x.push(tt,Vt,qt,_t,G.z,null)}}let zt=tt.children;for(let Vt=0,qt=zt.length;Vt<qt;Vt++)$n(zt[Vt],ut,_t,Mt)}function nu(tt,ut,_t,Mt){let dt=tt.opaque,zt=tt.transmissive,Vt=tt.transparent;m.setupLightsView(_t),O===!0&&ft.setGlobalState(v.clippingPlanes,_t),Mt&&rt.viewport(I.copy(Mt)),dt.length>0&&Wa(dt,ut,_t),zt.length>0&&Wa(zt,ut,_t),Vt.length>0&&Wa(Vt,ut,_t),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function iu(tt,ut,_t,Mt){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[Mt.id]===void 0&&(m.state.transmissionRenderTarget[Mt.id]=new Ti(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?ba:Cs,minFilter:wi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Se.workingColorSpace}));let zt=m.state.transmissionRenderTarget[Mt.id],Vt=Mt.viewport||I;zt.setSize(Vt.z,Vt.w);let qt=v.getRenderTarget();v.setRenderTarget(zt),v.getClearColor(P),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),$&&Ct.render(_t);let jt=v.toneMapping;v.toneMapping=Qs;let re=Mt.viewport;if(Mt.viewport!==void 0&&(Mt.viewport=void 0),m.setupLightsView(Mt),O===!0&&ft.setGlobalState(v.clippingPlanes,Mt),Wa(tt,_t,Mt),J.updateMultisampleRenderTarget(zt),J.updateRenderTargetMipmap(zt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Yt=0,Ee=ut.length;Yt<Ee;Yt++){let We=ut[Yt],Ye=We.object,li=We.geometry,De=We.material,Zt=We.group;if(De.side===Pn&&Ye.layers.test(Mt.layers)){let vs=De.side;De.side=Wn,De.needsUpdate=!0,su(Ye,_t,Mt,li,De,Zt),De.side=vs,De.needsUpdate=!0,he=!0}}he===!0&&(J.updateMultisampleRenderTarget(zt),J.updateRenderTargetMipmap(zt))}v.setRenderTarget(qt),v.setClearColor(P,U),re!==void 0&&(Mt.viewport=re),v.toneMapping=jt}function Wa(tt,ut,_t){let Mt=ut.isScene===!0?ut.overrideMaterial:null;for(let dt=0,zt=tt.length;dt<zt;dt++){let Vt=tt[dt],qt=Vt.object,jt=Vt.geometry,re=Mt===null?Vt.material:Mt,he=Vt.group;qt.layers.test(_t.layers)&&su(qt,ut,_t,jt,re,he)}}function su(tt,ut,_t,Mt,dt,zt){tt.onBeforeRender(v,ut,_t,Mt,dt,zt),tt.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,tt.matrixWorld),tt.normalMatrix.getNormalMatrix(tt.modelViewMatrix),dt.onBeforeRender(v,ut,_t,Mt,tt,zt),dt.transparent===!0&&dt.side===Pn&&dt.forceSinglePass===!1?(dt.side=Wn,dt.needsUpdate=!0,v.renderBufferDirect(_t,ut,Mt,dt,tt,zt),dt.side=Ks,dt.needsUpdate=!0,v.renderBufferDirect(_t,ut,Mt,dt,tt,zt),dt.side=Pn):v.renderBufferDirect(_t,ut,Mt,dt,tt,zt),tt.onAfterRender(v,ut,_t,Mt,dt,zt)}function Xa(tt,ut,_t){ut.isScene!==!0&&(ut=H);let Mt=ct.get(tt),dt=m.state.lights,zt=m.state.shadowsArray,Vt=dt.state.version,qt=Dt.getParameters(tt,dt.state,zt,ut,_t),jt=Dt.getProgramCacheKey(qt),re=Mt.programs;Mt.environment=tt.isMeshStandardMaterial?ut.environment:null,Mt.fog=ut.fog,Mt.envMap=(tt.isMeshStandardMaterial?lt:j).get(tt.envMap||Mt.environment),Mt.envMapRotation=Mt.environment!==null&&tt.envMap===null?ut.environmentRotation:tt.envMapRotation,re===void 0&&(tt.addEventListener("dispose",Et),re=new Map,Mt.programs=re);let he=re.get(jt);if(he!==void 0){if(Mt.currentProgram===he&&Mt.lightsStateVersion===Vt)return ou(tt,qt),he}else qt.uniforms=Dt.getUniforms(tt),tt.onBeforeCompile(qt,v),he=Dt.acquireProgram(qt,jt),re.set(jt,he),Mt.uniforms=qt.uniforms;let Yt=Mt.uniforms;return(!tt.isShaderMaterial&&!tt.isRawShaderMaterial||tt.clipping===!0)&&(Yt.clippingPlanes=ft.uniform),ou(tt,qt),Mt.needsLights=B2(tt),Mt.lightsStateVersion=Vt,Mt.needsLights&&(Yt.ambientLightColor.value=dt.state.ambient,Yt.lightProbe.value=dt.state.probe,Yt.directionalLights.value=dt.state.directional,Yt.directionalLightShadows.value=dt.state.directionalShadow,Yt.spotLights.value=dt.state.spot,Yt.spotLightShadows.value=dt.state.spotShadow,Yt.rectAreaLights.value=dt.state.rectArea,Yt.ltc_1.value=dt.state.rectAreaLTC1,Yt.ltc_2.value=dt.state.rectAreaLTC2,Yt.pointLights.value=dt.state.point,Yt.pointLightShadows.value=dt.state.pointShadow,Yt.hemisphereLights.value=dt.state.hemi,Yt.directionalShadowMap.value=dt.state.directionalShadowMap,Yt.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,Yt.spotShadowMap.value=dt.state.spotShadowMap,Yt.spotLightMatrix.value=dt.state.spotLightMatrix,Yt.spotLightMap.value=dt.state.spotLightMap,Yt.pointShadowMap.value=dt.state.pointShadowMap,Yt.pointShadowMatrix.value=dt.state.pointShadowMatrix),Mt.currentProgram=he,Mt.uniformsList=null,he}function ru(tt){if(tt.uniformsList===null){let ut=tt.currentProgram.getUniforms();tt.uniformsList=uo.seqWithValue(ut.seq,tt.uniforms)}return tt.uniformsList}function ou(tt,ut){let _t=ct.get(tt);_t.outputColorSpace=ut.outputColorSpace,_t.batching=ut.batching,_t.batchingColor=ut.batchingColor,_t.instancing=ut.instancing,_t.instancingColor=ut.instancingColor,_t.instancingMorph=ut.instancingMorph,_t.skinning=ut.skinning,_t.morphTargets=ut.morphTargets,_t.morphNormals=ut.morphNormals,_t.morphColors=ut.morphColors,_t.morphTargetsCount=ut.morphTargetsCount,_t.numClippingPlanes=ut.numClippingPlanes,_t.numIntersection=ut.numClipIntersection,_t.vertexAlphas=ut.vertexAlphas,_t.vertexTangents=ut.vertexTangents,_t.toneMapping=ut.toneMapping}function z2(tt,ut,_t,Mt,dt){ut.isScene!==!0&&(ut=H),J.resetTextureUnits();let zt=ut.fog,Vt=Mt.isMeshStandardMaterial?ut.environment:null,qt=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Eo,jt=(Mt.isMeshStandardMaterial?lt:j).get(Mt.envMap||Vt),re=Mt.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,he=!!_t.attributes.tangent&&(!!Mt.normalMap||Mt.anisotropy>0),Yt=!!_t.morphAttributes.position,Ee=!!_t.morphAttributes.normal,We=!!_t.morphAttributes.color,Ye=Qs;Mt.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Ye=v.toneMapping);let li=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,De=li!==void 0?li.length:0,Zt=ct.get(Mt),vs=m.state.lights;if(O===!0&&(W===!0||tt!==E)){let Li=tt===E&&Mt.id===w;ft.setState(Mt,tt,Li)}let Ue=!1;Mt.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==vs.state.version||Zt.outputColorSpace!==qt||dt.isBatchedMesh&&Zt.batching===!1||!dt.isBatchedMesh&&Zt.batching===!0||dt.isBatchedMesh&&Zt.batchingColor===!0&&dt.colorTexture===null||dt.isBatchedMesh&&Zt.batchingColor===!1&&dt.colorTexture!==null||dt.isInstancedMesh&&Zt.instancing===!1||!dt.isInstancedMesh&&Zt.instancing===!0||dt.isSkinnedMesh&&Zt.skinning===!1||!dt.isSkinnedMesh&&Zt.skinning===!0||dt.isInstancedMesh&&Zt.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&Zt.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&Zt.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&Zt.instancingMorph===!1&&dt.morphTexture!==null||Zt.envMap!==jt||Mt.fog===!0&&Zt.fog!==zt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==ft.numPlanes||Zt.numIntersection!==ft.numIntersection)||Zt.vertexAlphas!==re||Zt.vertexTangents!==he||Zt.morphTargets!==Yt||Zt.morphNormals!==Ee||Zt.morphColors!==We||Zt.toneMapping!==Ye||Zt.morphTargetsCount!==De)&&(Ue=!0):(Ue=!0,Zt.__version=Mt.version);let Wi=Zt.currentProgram;Ue===!0&&(Wi=Xa(Mt,ut,dt));let qr=!1,_i=!1,ta=!1,Ze=Wi.getUniforms(),as=Zt.uniforms;if(rt.useProgram(Wi.program)&&(qr=!0,_i=!0,ta=!0),Mt.id!==w&&(w=Mt.id,_i=!0),qr||E!==tt){rt.buffers.depth.getReversed()?(q.copy(tt.projectionMatrix),Ip(q),Lp(q),Ze.setValue(X,"projectionMatrix",q)):Ze.setValue(X,"projectionMatrix",tt.projectionMatrix),Ze.setValue(X,"viewMatrix",tt.matrixWorldInverse);let Hs=Ze.map.cameraPosition;Hs!==void 0&&Hs.setValue(X,Z.setFromMatrixPosition(tt.matrixWorld)),ot.logarithmicDepthBuffer&&Ze.setValue(X,"logDepthBufFC",2/(Math.log(tt.far+1)/Math.LN2)),(Mt.isMeshPhongMaterial||Mt.isMeshToonMaterial||Mt.isMeshLambertMaterial||Mt.isMeshBasicMaterial||Mt.isMeshStandardMaterial||Mt.isShaderMaterial)&&Ze.setValue(X,"isOrthographic",tt.isOrthographicCamera===!0),E!==tt&&(E=tt,_i=!0,ta=!0)}if(dt.isSkinnedMesh){Ze.setOptional(X,dt,"bindMatrix"),Ze.setOptional(X,dt,"bindMatrixInverse");let Li=dt.skeleton;Li&&(Li.boneTexture===null&&Li.computeBoneTexture(),Ze.setValue(X,"boneTexture",Li.boneTexture,J))}dt.isBatchedMesh&&(Ze.setOptional(X,dt,"batchingTexture"),Ze.setValue(X,"batchingTexture",dt._matricesTexture,J),Ze.setOptional(X,dt,"batchingIdTexture"),Ze.setValue(X,"batchingIdTexture",dt._indirectTexture,J),Ze.setOptional(X,dt,"batchingColorTexture"),dt._colorsTexture!==null&&Ze.setValue(X,"batchingColorTexture",dt._colorsTexture,J));let ea=_t.morphAttributes;if((ea.position!==void 0||ea.normal!==void 0||ea.color!==void 0)&&Ut.update(dt,_t,Wi),(_i||Zt.receiveShadow!==dt.receiveShadow)&&(Zt.receiveShadow=dt.receiveShadow,Ze.setValue(X,"receiveShadow",dt.receiveShadow)),Mt.isMeshGouraudMaterial&&Mt.envMap!==null&&(as.envMap.value=jt,as.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),Mt.isMeshStandardMaterial&&Mt.envMap===null&&ut.environment!==null&&(as.envMapIntensity.value=ut.environmentIntensity),_i&&(Ze.setValue(X,"toneMappingExposure",v.toneMappingExposure),Zt.needsLights&&O2(as,ta),zt&&Mt.fog===!0&&wt.refreshFogUniforms(as,zt),wt.refreshMaterialUniforms(as,Mt,z,B,m.state.transmissionRenderTarget[tt.id]),uo.upload(X,ru(Zt),as,J)),Mt.isShaderMaterial&&Mt.uniformsNeedUpdate===!0&&(uo.upload(X,ru(Zt),as,J),Mt.uniformsNeedUpdate=!1),Mt.isSpriteMaterial&&Ze.setValue(X,"center",dt.center),Ze.setValue(X,"modelViewMatrix",dt.modelViewMatrix),Ze.setValue(X,"normalMatrix",dt.normalMatrix),Ze.setValue(X,"modelMatrix",dt.matrixWorld),Mt.isShaderMaterial||Mt.isRawShaderMaterial){let Li=Mt.uniformsGroups;for(let Hs=0,Gs=Li.length;Hs<Gs;Hs++){let au=Li[Hs];at.update(au,Wi),at.bind(au,Wi)}}return Wi}function O2(tt,ut){tt.ambientLightColor.needsUpdate=ut,tt.lightProbe.needsUpdate=ut,tt.directionalLights.needsUpdate=ut,tt.directionalLightShadows.needsUpdate=ut,tt.pointLights.needsUpdate=ut,tt.pointLightShadows.needsUpdate=ut,tt.spotLights.needsUpdate=ut,tt.spotLightShadows.needsUpdate=ut,tt.rectAreaLights.needsUpdate=ut,tt.hemisphereLights.needsUpdate=ut}function B2(tt){return tt.isMeshLambertMaterial||tt.isMeshToonMaterial||tt.isMeshPhongMaterial||tt.isMeshStandardMaterial||tt.isShadowMaterial||tt.isShaderMaterial&&tt.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(tt,ut,_t){ct.get(tt.texture).__webglTexture=ut,ct.get(tt.depthTexture).__webglTexture=_t;let Mt=ct.get(tt);Mt.__hasExternalTextures=!0,Mt.__autoAllocateDepthBuffer=_t===void 0,Mt.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Mt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(tt,ut){let _t=ct.get(tt);_t.__webglFramebuffer=ut,_t.__useDefaultFramebuffer=ut===void 0},this.setRenderTarget=function(tt,ut=0,_t=0){R=tt,b=ut,M=_t;let Mt=!0,dt=null,zt=!1,Vt=!1;if(tt){let jt=ct.get(tt);if(jt.__useDefaultFramebuffer!==void 0)rt.bindFramebuffer(X.FRAMEBUFFER,null),Mt=!1;else if(jt.__webglFramebuffer===void 0)J.setupRenderTarget(tt);else if(jt.__hasExternalTextures)J.rebindTextures(tt,ct.get(tt.texture).__webglTexture,ct.get(tt.depthTexture).__webglTexture);else if(tt.depthBuffer){let Yt=tt.depthTexture;if(jt.__boundDepthTexture!==Yt){if(Yt!==null&&ct.has(Yt)&&(tt.width!==Yt.image.width||tt.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(tt)}}let re=tt.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Vt=!0);let he=ct.get(tt).__webglFramebuffer;tt.isWebGLCubeRenderTarget?(Array.isArray(he[ut])?dt=he[ut][_t]:dt=he[ut],zt=!0):tt.samples>0&&J.useMultisampledRTT(tt)===!1?dt=ct.get(tt).__webglMultisampledFramebuffer:Array.isArray(he)?dt=he[_t]:dt=he,I.copy(tt.viewport),V.copy(tt.scissor),y=tt.scissorTest}else I.copy(F).multiplyScalar(z).floor(),V.copy(N).multiplyScalar(z).floor(),y=L;if(rt.bindFramebuffer(X.FRAMEBUFFER,dt)&&Mt&&rt.drawBuffers(tt,dt),rt.viewport(I),rt.scissor(V),rt.setScissorTest(y),zt){let jt=ct.get(tt.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+ut,jt.__webglTexture,_t)}else if(Vt){let jt=ct.get(tt.texture),re=ut||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,jt.__webglTexture,_t||0,re)}w=-1},this.readRenderTargetPixels=function(tt,ut,_t,Mt,dt,zt,Vt){if(!(tt&&tt.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=ct.get(tt).__webglFramebuffer;if(tt.isWebGLCubeRenderTarget&&Vt!==void 0&&(qt=qt[Vt]),qt){rt.bindFramebuffer(X.FRAMEBUFFER,qt);try{let jt=tt.texture,re=jt.format,he=jt.type;if(!ot.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ut>=0&&ut<=tt.width-Mt&&_t>=0&&_t<=tt.height-dt&&X.readPixels(ut,_t,Mt,dt,bt.convert(re),bt.convert(he),zt)}finally{let jt=R!==null?ct.get(R).__webglFramebuffer:null;rt.bindFramebuffer(X.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(tt,ut,_t,Mt,dt,zt,Vt){if(!(tt&&tt.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=ct.get(tt).__webglFramebuffer;if(tt.isWebGLCubeRenderTarget&&Vt!==void 0&&(qt=qt[Vt]),qt){let jt=tt.texture,re=jt.format,he=jt.type;if(!ot.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ut>=0&&ut<=tt.width-Mt&&_t>=0&&_t<=tt.height-dt){rt.bindFramebuffer(X.FRAMEBUFFER,qt);let Yt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Yt),X.bufferData(X.PIXEL_PACK_BUFFER,zt.byteLength,X.STREAM_READ),X.readPixels(ut,_t,Mt,dt,bt.convert(re),bt.convert(he),0);let Ee=R!==null?ct.get(R).__webglFramebuffer:null;rt.bindFramebuffer(X.FRAMEBUFFER,Ee);let We=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Pp(X,We,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Yt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,zt),X.deleteBuffer(Yt),X.deleteSync(We),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(tt,ut=null,_t=0){tt.isTexture!==!0&&(ha("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ut=arguments[0]||null,tt=arguments[1]);let Mt=Math.pow(2,-_t),dt=Math.floor(tt.image.width*Mt),zt=Math.floor(tt.image.height*Mt),Vt=ut!==null?ut.x:0,qt=ut!==null?ut.y:0;J.setTexture2D(tt,0),X.copyTexSubImage2D(X.TEXTURE_2D,_t,0,0,Vt,qt,dt,zt),rt.unbindTexture()},this.copyTextureToTexture=function(tt,ut,_t=null,Mt=null,dt=0){tt.isTexture!==!0&&(ha("WebGLRenderer: copyTextureToTexture function signature has changed."),Mt=arguments[0]||null,tt=arguments[1],ut=arguments[2],dt=arguments[3]||0,_t=null);let zt,Vt,qt,jt,re,he,Yt,Ee,We,Ye=tt.isCompressedTexture?tt.mipmaps[dt]:tt.image;_t!==null?(zt=_t.max.x-_t.min.x,Vt=_t.max.y-_t.min.y,qt=_t.isBox3?_t.max.z-_t.min.z:1,jt=_t.min.x,re=_t.min.y,he=_t.isBox3?_t.min.z:0):(zt=Ye.width,Vt=Ye.height,qt=Ye.depth||1,jt=0,re=0,he=0),Mt!==null?(Yt=Mt.x,Ee=Mt.y,We=Mt.z):(Yt=0,Ee=0,We=0);let li=bt.convert(ut.format),De=bt.convert(ut.type),Zt;ut.isData3DTexture?(J.setTexture3D(ut,0),Zt=X.TEXTURE_3D):ut.isDataArrayTexture||ut.isCompressedArrayTexture?(J.setTexture2DArray(ut,0),Zt=X.TEXTURE_2D_ARRAY):(J.setTexture2D(ut,0),Zt=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,ut.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,ut.unpackAlignment);let vs=X.getParameter(X.UNPACK_ROW_LENGTH),Ue=X.getParameter(X.UNPACK_IMAGE_HEIGHT),Wi=X.getParameter(X.UNPACK_SKIP_PIXELS),qr=X.getParameter(X.UNPACK_SKIP_ROWS),_i=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,Ye.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ye.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,jt),X.pixelStorei(X.UNPACK_SKIP_ROWS,re),X.pixelStorei(X.UNPACK_SKIP_IMAGES,he);let ta=tt.isDataArrayTexture||tt.isData3DTexture,Ze=ut.isDataArrayTexture||ut.isData3DTexture;if(tt.isRenderTargetTexture||tt.isDepthTexture){let as=ct.get(tt),ea=ct.get(ut),Li=ct.get(as.__renderTarget),Hs=ct.get(ea.__renderTarget);rt.bindFramebuffer(X.READ_FRAMEBUFFER,Li.__webglFramebuffer),rt.bindFramebuffer(X.DRAW_FRAMEBUFFER,Hs.__webglFramebuffer);for(let Gs=0;Gs<qt;Gs++)ta&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ct.get(tt).__webglTexture,dt,he+Gs),tt.isDepthTexture?(Ze&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,ct.get(ut).__webglTexture,dt,We+Gs),X.blitFramebuffer(jt,re,zt,Vt,Yt,Ee,zt,Vt,X.DEPTH_BUFFER_BIT,X.NEAREST)):Ze?X.copyTexSubImage3D(Zt,dt,Yt,Ee,We+Gs,jt,re,zt,Vt):X.copyTexSubImage2D(Zt,dt,Yt,Ee,We+Gs,jt,re,zt,Vt);rt.bindFramebuffer(X.READ_FRAMEBUFFER,null),rt.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ze?tt.isDataTexture||tt.isData3DTexture?X.texSubImage3D(Zt,dt,Yt,Ee,We,zt,Vt,qt,li,De,Ye.data):ut.isCompressedArrayTexture?X.compressedTexSubImage3D(Zt,dt,Yt,Ee,We,zt,Vt,qt,li,Ye.data):X.texSubImage3D(Zt,dt,Yt,Ee,We,zt,Vt,qt,li,De,Ye):tt.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,dt,Yt,Ee,zt,Vt,li,De,Ye.data):tt.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,dt,Yt,Ee,Ye.width,Ye.height,li,Ye.data):X.texSubImage2D(X.TEXTURE_2D,dt,Yt,Ee,zt,Vt,li,De,Ye);X.pixelStorei(X.UNPACK_ROW_LENGTH,vs),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ue),X.pixelStorei(X.UNPACK_SKIP_PIXELS,Wi),X.pixelStorei(X.UNPACK_SKIP_ROWS,qr),X.pixelStorei(X.UNPACK_SKIP_IMAGES,_i),dt===0&&ut.generateMipmaps&&X.generateMipmap(Zt),rt.unbindTexture()},this.copyTextureToTexture3D=function(tt,ut,_t=null,Mt=null,dt=0){return tt.isTexture!==!0&&(ha("WebGLRenderer: copyTextureToTexture3D function signature has changed."),_t=arguments[0]||null,Mt=arguments[1]||null,tt=arguments[2],ut=arguments[3],dt=arguments[4]||0),ha('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(tt,ut,_t,Mt,dt)},this.initRenderTarget=function(tt){ct.get(tt).__webglFramebuffer===void 0&&J.setupRenderTarget(tt)},this.initTexture=function(tt){tt.isCubeTexture?J.setTextureCube(tt,0):tt.isData3DTexture?J.setTexture3D(tt,0):tt.isDataArrayTexture||tt.isCompressedArrayTexture?J.setTexture2DArray(tt,0):J.setTexture2D(tt,0),rt.unbindTexture()},this.resetState=function(){b=0,M=0,R=null,rt.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}},Fc=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var sr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var dc=new it,l0=new it,zc=class extends ln{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){dc.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(dc);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){dc.setFromMatrixPosition(t.matrixWorld),l0.setFromMatrixPosition(this.matrixWorld);let n=dc.distanceTo(l0)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&(a-=a*e[s].hysteresis),n>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},f0=new it,h0=new Pe,u0=new Pe,Eg=new it,d0=new ve,pc=new it,b1=new Ji,p0=new ve,M1=new _o,Mo=class extends Ie{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uu,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new cs),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,pc),this.boundingBox.expandByPoint(pc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ji),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,pc),this.boundingSphere.expandByPoint(pc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),b1.copy(this.boundingSphere),b1.applyMatrix4(s),t.ray.intersectsSphere(b1)!==!1&&(p0.copy(s).invert(),M1.copy(t.ray).applyMatrix4(p0),!(this.boundingBox!==null&&M1.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,M1)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Pe,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===uu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===gp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;h0.fromBufferAttribute(s.attributes.skinIndex,t),u0.fromBufferAttribute(s.attributes.skinWeight,t),f0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=u0.getComponent(r);if(a!==0){let o=h0.getComponent(r);d0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Eg.copy(f0).applyMatrix4(d0),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Lr=class extends ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},Dr=class extends Xn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Si,h=Si,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},m0=new ve,Ag=new ve,wo=class i{constructor(t=[],e=[]){this.uuid=Ao(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ve;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Ag;m0.multiplyMatrices(o,e[r]),m0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Dr(e,t,t,Ui,Yi);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Lr),this.bones.push(a),this.boneInverses.push(new ve().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Ur=class extends cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ao=new ve,g0=new ve,mc=[],x0=new cs,Cg=new ve,aa=new Ie,ca=new Ji,ga=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Cg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new cs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ao),x0.copy(t.boundingBox).applyMatrix4(ao),this.boundingBox.union(x0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ao),ca.copy(t.boundingSphere).applyMatrix4(ao),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ao),g0.multiplyMatrices(n,ao),aa.matrixWorld=g0,aa.raycast(t,mc);for(let a=0,o=mc.length;a<o;a++){let l=mc[a];l.instanceId=r,l.object=this,e.push(l)}mc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dr(new Float32Array(s*this.count),s,this.count,Jf,Yi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Rf=class extends ls{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Oc=new it,Bc=new it,v0=new ve,la=new _o,gc=new Ji,w1=new it,y0=new it,Pf=class extends ln{constructor(t=new ze,e=new Rf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Oc.fromBufferAttribute(e,s-1),Bc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Oc.distanceTo(Bc);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),gc.copy(n.boundingSphere),gc.applyMatrix4(s),gc.radius+=r,t.ray.intersectsSphere(gc)===!1)return;v0.copy(s).invert(),la.copy(t.ray).applyMatrix4(v0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,x=p-1;g<x;g+=c){let m=h.getX(g),_=h.getX(g+1),T=xc(this,t,la,l,m,_);T&&e.push(T)}if(this.isLineLoop){let g=h.getX(p-1),x=h.getX(d),m=xc(this,t,la,l,g,x);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=d,x=p-1;g<x;g+=c){let m=xc(this,t,la,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=xc(this,t,la,l,p-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xc(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Oc.fromBufferAttribute(a,s),Bc.fromBufferAttribute(a,r),e.distanceSqToSegment(Oc,Bc,w1,y0)>n)return;w1.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(w1);if(!(l<t.near||l>t.far))return{distance:l,point:y0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var _0=new it,b0=new it,Vc=class extends Pf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_0.fromBufferAttribute(e,s),b0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_0.distanceTo(b0);t.setAttribute("lineDistance",new te(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var So=class extends ls{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},M0=new ve,If=new _o,vc=new Ji,yc=new it,xa=class extends ln{constructor(t=new ze,e=new So){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),vc.copy(n.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,t.ray.intersectsSphere(vc)===!1)return;M0.copy(s).invert(),If.copy(t.ray).applyMatrix4(M0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=f,g=d;p<g;p++){let x=c.getX(p);yc.fromBufferAttribute(u,x),w0(yc,x,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=f,g=d;p<g;p++)yc.fromBufferAttribute(u,p),w0(yc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function w0(i,t,e,n,s,r,a){let o=If.distanceSqToPoint(i);if(o<e){let l=new it;If.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ei=class extends Xn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Rs=class i extends ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,g=[],x=n/2,m=0;_(),a===!1&&(t>0&&T(!0),e>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new te(u,3)),this.setAttribute("normal",new te(f,3)),this.setAttribute("uv",new te(d,2));function _(){let v=new it,S=new it,b=0,M=(e-t)/n;for(let R=0;R<=r;R++){let w=[],E=R/r,I=E*(e-t)+t;for(let V=0;V<=s;V++){let y=V/s,P=y*l+o,U=Math.sin(P),k=Math.cos(P);S.x=I*U,S.y=-E*n+x,S.z=I*k,u.push(S.x,S.y,S.z),v.set(U,M,k).normalize(),f.push(v.x,v.y,v.z),d.push(y,1-E),w.push(p++)}g.push(w)}for(let R=0;R<s;R++)for(let w=0;w<r;w++){let E=g[w][R],I=g[w+1][R],V=g[w+1][R+1],y=g[w][R+1];(t>0||w!==0)&&(h.push(E,I,y),b+=3),(e>0||w!==r-1)&&(h.push(I,V,y),b+=3)}c.addGroup(m,b,0),m+=b}function T(v){let S=p,b=new ie,M=new it,R=0,w=v===!0?t:e,E=v===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,x*E,0),f.push(0,E,0),d.push(.5,.5),p++;let I=p;for(let V=0;V<=s;V++){let P=V/s*l+o,U=Math.cos(P),k=Math.sin(P);M.x=w*k,M.y=x*E,M.z=w*U,u.push(M.x,M.y,M.z),f.push(0,E,0),b.x=U*.5+.5,b.y=k*.5*E+.5,d.push(b.x,b.y),p++}for(let V=0;V<s;V++){let y=S+V,P=I+V;v===!0?h.push(P,P+1,y):h.push(P+1,P,y),R+=3}c.addGroup(m,R,v===!0?1:2),m+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class i extends Rs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Lf=class i extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new te(r,3)),this.setAttribute("normal",new te(r.slice(),3)),this.setAttribute("uv",new te(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let T=new it,v=new it,S=new it;for(let b=0;b<e.length;b+=3)d(e[b+0],T),d(e[b+1],v),d(e[b+2],S),l(T,v,S,_)}function l(_,T,v,S){let b=S+1,M=[];for(let R=0;R<=b;R++){M[R]=[];let w=_.clone().lerp(v,R/b),E=T.clone().lerp(v,R/b),I=b-R;for(let V=0;V<=I;V++)V===0&&R===b?M[R][V]=w:M[R][V]=w.clone().lerp(E,V/I)}for(let R=0;R<b;R++)for(let w=0;w<2*(b-R)-1;w++){let E=Math.floor(w/2);w%2===0?(f(M[R][E+1]),f(M[R+1][E]),f(M[R][E])):(f(M[R][E+1]),f(M[R+1][E+1]),f(M[R+1][E]))}}function c(_){let T=new it;for(let v=0;v<r.length;v+=3)T.x=r[v+0],T.y=r[v+1],T.z=r[v+2],T.normalize().multiplyScalar(_),r[v+0]=T.x,r[v+1]=T.y,r[v+2]=T.z}function h(){let _=new it;for(let T=0;T<r.length;T+=3){_.x=r[T+0],_.y=r[T+1],_.z=r[T+2];let v=x(_)/2/Math.PI+.5,S=m(_)/Math.PI+.5;a.push(v,1-S)}p(),u()}function u(){for(let _=0;_<a.length;_+=6){let T=a[_+0],v=a[_+2],S=a[_+4],b=Math.max(T,v,S),M=Math.min(T,v,S);b>.9&&M<.1&&(T<.2&&(a[_+0]+=1),v<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,T){let v=_*3;T.x=t[v+0],T.y=t[v+1],T.z=t[v+2]}function p(){let _=new it,T=new it,v=new it,S=new it,b=new ie,M=new ie,R=new ie;for(let w=0,E=0;w<r.length;w+=9,E+=6){_.set(r[w+0],r[w+1],r[w+2]),T.set(r[w+3],r[w+4],r[w+5]),v.set(r[w+6],r[w+7],r[w+8]),b.set(a[E+0],a[E+1]),M.set(a[E+2],a[E+3]),R.set(a[E+4],a[E+5]),S.copy(_).add(T).add(v).divideScalar(3);let I=x(S);g(b,E+0,_,I),g(M,E+2,T,I),g(R,E+4,v,I)}}function g(_,T,v,S){S<0&&_.x===1&&(a[T]=_.x-1),v.x===0&&v.z===0&&(a[T]=S/2/Math.PI+.5)}function x(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ya=class i extends Lf{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Hc=class i extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new it,f=new it,d=[],p=[],g=[],x=[];for(let m=0;m<=n;m++){let _=[],T=m/n,v=0;m===0&&a===0?v=.5/e:m===n&&l===Math.PI&&(v=-.5/e);for(let S=0;S<=e;S++){let b=S/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+T*o),u.y=t*Math.cos(a+T*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+T*o),p.push(u.x,u.y,u.z),f.copy(u).normalize(),g.push(f.x,f.y,f.z),x.push(b+v,1-T),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<e;_++){let T=h[m][_+1],v=h[m][_],S=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&d.push(T,v,b),(m!==n-1||l<Math.PI)&&d.push(v,S,b)}this.setIndex(d),this.setAttribute("position",new te(p,3)),this.setAttribute("normal",new te(g,3)),this.setAttribute("uv",new te(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kr=class extends ls{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ps=class extends ls{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=th,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=qf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _c(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var To=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Df=class extends To{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:du,endingEnd:du}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pu:r=t,o=2*e-n;break;case mu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pu:a=t,l=2*n-e;break;case mu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),g=p*p,x=g*p,m=-f*x+2*f*g-f*p,_=(1+f)*x+(-1.5-2*f)*g+(-.5+f)*p+1,T=(-1-d)*x+(1.5+d)*g+.5*p,v=d*x-d*g;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+_*a[c+S]+T*a[l+S]+v*a[u+S];return r}},Uf=class extends To{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},kf=class extends To{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},$i=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_c(e,this.TimeBufferType),this.values=_c(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_c(t.times,Array),values:_c(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new kf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Uf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Df(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ec:e=this.InterpolantFactoryMethodDiscrete;break;case hf:e=this.InterpolantFactoryMethodLinear;break;case ql:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ec;case this.InterpolantFactoryMethodLinear:return hf;case this.InterpolantFactoryMethodSmooth:return ql}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Rg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ql,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let g=e[u+p];if(g!==e[f+p]||g!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};$i.prototype.TimeBufferType=Float32Array;$i.prototype.ValueBufferType=Float32Array;$i.prototype.DefaultInterpolation=hf;var Nr=class extends $i{constructor(t,e,n){super(t,e,n)}};Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=Ec;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Nf=class extends $i{};Nf.prototype.ValueTypeName="color";var Ff=class extends $i{};Ff.prototype.ValueTypeName="number";var zf=class extends To{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},Gc=class extends $i{InterpolantFactoryMethodLinear(t){return new zf(this.times,this.values,this.getValueSize(),t)}};Gc.prototype.ValueTypeName="quaternion";Gc.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends $i{constructor(t,e,n){super(t,e,n)}};Fr.prototype.ValueTypeName="string";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=Ec;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var Of=class extends $i{};Of.prototype.ValueTypeName="vector";var Bf=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},Pg=new Bf,Vf=class{constructor(t){this.manager=t!==void 0?t:Pg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vf.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Wc=class extends _a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},S1=new ve,S0=new it,T0=new it,Xc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;S0.setFromMatrixPosition(t.matrixWorld),e.position.copy(S0),T0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(T0),e.updateMatrixWorld(),S1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(S1),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(S1)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var E0=new ve,fa=new it,T1=new it,Hf=class extends Xc{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new Pe(2,1,1,1),new Pe(0,1,1,1),new Pe(3,1,1,1),new Pe(1,1,1,1),new Pe(3,0,1,1),new Pe(1,0,1,1)],this._cubeDirections=[new it(1,0,0),new it(-1,0,0),new it(0,0,1),new it(0,0,-1),new it(0,1,0),new it(0,-1,0)],this._cubeUps=[new it(0,1,0),new it(0,1,0),new it(0,1,0),new it(0,1,0),new it(0,0,1),new it(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fa.setFromMatrixPosition(t.matrixWorld),n.position.copy(fa),T1.copy(n.position),T1.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(T1),n.updateMatrixWorld(),s.makeTranslation(-fa.x,-fa.y,-fa.z),E0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(E0)}},qc=class extends _a{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Gf=class extends Xc{constructor(){super(new Uc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},jc=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new Gf}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var nh="\\[\\]\\.:\\/",Ig=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",Lg="[^"+nh.replace("\\.","")+"]",Dg=/((?:WC+[\/:])*)/.source.replace("WC",ih),Ug=/(WCOD+)?/.source.replace("WCOD",Lg),kg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),Ng=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),Fg=new RegExp("^"+Dg+Ug+kg+Ng+"$"),zg=["material","materials","bones","map"],Wf=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ig,"")}static parseTrackName(t){let e=Fg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=Wf;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var q8=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var zr={velshari:[16624754,3619440,16755540,5864703],lumen:[5470655,462391,16759875,5742591],stone:[13140320,3358818,16755283,5677055],myco:[6567824,592422,16734657,1765119],thal:[1204876,202027,4322047,13981167],skaari:[10996198,4608902,16757084,7462911],arb:[12098421,3360360,16762460,7331071],rem:[8541522,1976125,16731673,9684731],choir:[2571392,462124,16749625,3710975],arch:[8938586,1121596,16757049,5950207]};for(let i in zr)zr[i]=zr[i].map(t=>new Tt(t));function q0(i,t,e,n,s,r,a){let[o,l,c,h]=zr[i];e.fog.color.lerp(o,t*.86).multiplyScalar(1-.56*a*t),e.fog.density+=(.00385-e.fog.density)*t,n.color.lerp(h,.47*t),n.intensity*=1-.52*t,s.color.lerp(c,.51*t),s.intensity*=1-.27*t,r.zenith.value.lerp(l.clone().convertLinearToSRGB(),t),r.veil.value+=(.86-r.veil.value)*t}function j0(i,t){let e=i.material,n=e.onBeforeCompile;e.flatShading=!1,e.customProgramCacheKey=()=>"emissary-21",e.onBeforeCompile=s=>{n(s),s.uniforms.sunEdge={value:zr[t][2]},s.uniforms.skyEdge={value:zr[t][3]},s.vertexShader=`varying vec3 shellPoint;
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
  `)}}function Y0(i,t,e,n,s){let[,,r,a]=zr[t.alien],o=5+t.id%6,l=(c,h)=>{let u=e+h*Math.cos(c),f=n+h*Math.sin(c);return[u,s(u,f)+.16,f]};for(let c=0;c<o*8;c++){let h=Math.PI*2*c/(o*8),u=Math.PI*2*(c+1)/(o*8),f=(d,p,g)=>{i.tri(l(h,d),l(u,d),l(h,d+p),g),i.tri(l(u,d),l(u,d+p),l(h,d+p),g)};f(4.24,.046,r),f(4.55,.033,a),c%4===0&&i.tri(l(h,4.1),l(u,4.1),l((h+u)/2,c%8===0?3.31:3.81),c%8===0?a:r)}}var{PI:pi,sin:pe,cos:ge,floor:Og,abs:sh}=Math,qn=pi*2,Bg={velshari:"f3cd83 583561 244baf d68a37 61f7ff",lumen:"ffe3af a75073 fb9993 ffbe56 fff7c0",stone:"715661 302d43 464055 d98546 6ce4ff",myco:"b782bf 513855 643c99 e891c7 f2adff",thal:"276388 172c49 1070cf e85260 60f7fc",skaari:"7e849d 342e43 35476a c32637 ffc860",arb:"f4edd5 134859 307762 e6af4f 6dffb7",rem:"586377 1a2032 383a52 b03333 ff7048",choir:"64c9e2 373073 3353b6 f8c453 bcffff",arch:"89334b 351d3f 62214c e58041 edb0ff"},Z0=Object.fromEntries(Object.entries(Bg).map(([i,t])=>[i,t.split(" ").map(e=>"#"+e)])),Vg=Object.fromEntries(Object.entries(Z0).map(([i,t])=>[i,new Tt(t[4]).multiplyScalar(2.2)])),Ma=i=>Z0[i];function Hg(i,t,e,n,s,r){let a=ge(s),o=pe(s),l=(v,S,b)=>[t+r*(a*v+o*b),e+r*S,n+r*(a*b-o*v)],c=(v,S,b,M,R,w,E,I,V=0)=>i.part(v,S,...l(b,M,R),r*w,r*E,r*I,s+V),h=(...v)=>c("box",...v);function u(v,S,b,M,R,w=R,E=R){if(R>.74)return c("ball",v,S,b,M,R,w,E);let I=[S,b+w,M],V=[S-R,b-w*.51,M+E],y=[S+R,b-w*.51,M+E],P=[S,b-w*.51,M-E];d(v,I,V,y),d(v,I,y,P),d(v,I,P,V),d(v,P,y,V)}let f=(v,S,b,M,R,w)=>c("cylinder",v,S,b,M,R,w,R),d=(v,S,b,M)=>i.tri(l(...S),l(...b),l(...M),v),p=(v,S,b,M,R)=>{d(v,S,b,M),d(v,S,M,R)};function g(v,[S,b,M],[R,w,E],I){let V=Math.abs(b-w)>Math.abs(S-R),y=(P,U,k,B)=>[P+(V?B:0),U+(V?0:B),k];p(v,y(S,b,M,-I),y(S,b,M,I),y(R,w,E,I),y(R,w,E,-I)),Math.abs(E-M)>Math.abs(w-b)+Math.abs(R-S)?p(v,[S-I,b,M],[S+I,b,M],[R+I,w,E],[R-I,w,E]):p(v,[S,b,M-I],[S,b,M+I],[R,w,E+I],[R,w,E-I])}function x(v,S,b,M,R,w,E,I=0,V=0,y=qn,P=20){let U=(k,B)=>{let z=(R+B)*ge(k),D=(w+B)*pe(k);return[S+z*ge(I)+D*pe(V)*pe(I),b+D*ge(V),M-z*pe(I)+D*pe(V)*ge(I)]};for(let k=0;k<P;k++){let B=k*y/P,z=B+y/P;p(v,U(B,E),U(B,-E),U(z,-E),U(z,E))}}function m(v,S,b,M=10,R=0){let w;for(let[E,I,V,y=0,P=0,U=1]of b){let k=[];for(let B=0;B<M;B++){let z=qn*B/M,D=I*(1+R*(pe(3*z+E*.13)+.5*ge(5*z-E*.1)));k.push([v+y+D*pe(z),E,S+P+U*D*ge(z)])}if(w)for(let B=0;B<M;B++){let z=(B+1)%M;I?p(V,w[B],w[z],k[z],k[B]):d(V,w[B],w[z],k[B])}w=k}}function _(v,S,b,M,R,w,E,I,V,y,P=0,U=!1){let k=(B,z,D=1)=>{let C=R+(w-R)*z/y,F=E+(I-E)*B/V,N=S*D*ge(C)*pe(F),L=S*D*pe(C);return[N*ge(P)-L*pe(P),v+N*pe(P)+L*ge(P),S*D*ge(C)*ge(F)]};for(let B=0;B<y;B++)for(let z=0;z<V;z++){let D=U?.04:0;p((z+3*B)%5?b:M,k(z,B),k(z+1-D,B),k(z+1-D,B+1-D),k(z,B+1-D)),U&&(z*7+B*3)%4===0&&p(U,k(z+.14,B+.24,1.01),k(z+.33,B+.24,1.01),k(z+.33,B+.35,1.01),k(z+.14,B+.35,1.01))}}function T(v,S,b,M,R,w,E){p(w,[v-M,S,b],[v+M,S,b],[v+M,S+R,b],[v-M,S+R,b]);for(let I=0;I<6;I++){let V=y=>[v+M*ge(y),S+R+M*pe(y),b];d(w,[v,S+R,b],V(I*pi/6),V((I+1)*pi/6))}E&&x(E,v,S+R,b+.03,M,M,M*.13,0,0,pi,8)}return{part:c,box:h,post:f,orb:u,tri:d,panel:p,spar:g,halo:x,loft:m,shell:_,arch:T}}function rh(i,t,e,n,s,r,a,o,l=!1,c="house"){let h=t.alien,[u,f,d,p,g]=Ma(h),x=Vg[h],{part:m,box:_,post:T,orb:v,tri:S,panel:b,spar:M,halo:R,loft:w,shell:E,arch:I}=Hg(i,e,n,s,r,a),V=c==="heart",y=c==="shed",P=Og(sh(pe(e*.131+s*.817))*4),U=V?17:y?7:l?14:8+P*1.41,k=V?24:o?10:7,B=[-1,1],z="#fffce4",D="#ffbd55",C=new Tt("#ffdb82").multiplyScalar(2.1),F=(A,O,W=0)=>{for(let q=0;q<A;q++){let Y=q*qn/A+W;O(pe(Y),ge(Y),q,Y)}};if(t.wet||h==="thal"){T(f,0,.12,0,8.3,1.07);for(let A of B)for(let O of B)_(f,5*A,-2,5*O,1.65,5,1.65)}else T(f,0,-1.25,0,8,3.7);function N(A,O=y?3:1.72){if(o){_(f,0,2.05,A-1.78,O*2,3.6,3.51);for(let W=0;W<6;W++){let q=(Y,Z)=>[O*ge(Y*pi/6),3.86+O*pe(Y*pi/6),A-Z];b(d,q(W,0),q(W+1,0),q(W+1,3.47),q(W,3.47))}I(0,.42,A,O,3.44,f,p);for(let W of B)M(p,[W*O,.36,A+.08],[W*O,3.94,A+.08],.22),M(x,[W*.31,1.9,A+.07],[W*.31,3,A+.07],.072);_(u,0,.31,A+.47,O*2+.9,.59,1.66)}}function L(A=5.65){w(0,0,[[.4,A+1.4],[1,A+.5,d],[5.2,A*.81,f],[6.12,A+.4,p],[6.51,A+.4,g],[7,0,d]],k),N(A+.5)}switch(h){case"velshari":{let W=function(Y,Z,G,H){return[Y*G,A+Z*G*.2+H,Z*G]};L();let A=V?15:U+1,O=V?9:8.25;w(0,0,[[6,4],[7,2,u],[A,1.24,d]],k),m(o?"round":"ball","#198eaa",0,A,0,4,4,4),F(V?37:o?9:4,(Y,Z,G)=>{let H=1.03*pe(G*2.46),$=ge(H),et=Y*$,X=Z*$,K=4.73+1.64*sh(ge(G*1.9));o&&v(G%2?"#64a978":"#acce86",3.65*et,A+3.65*pe(H),3.65*X,.88,.82,.89),M(G%3?D:x,[3.54*et,A+3.54*pe(H),3.54*X],[K*et,A+K*pe(H),K*X],.18)});let q=V?64:o?24:16;F(q,(Y,Z,G,H)=>{let $=pe(H+qn/q),et=ge(H+qn/q),X=(nt,ot)=>W(Y,Z,nt,ot),K=(nt,ot)=>W($,et,nt,ot);if(b("#6984a9",X(O,-.65),X(O,.65),K(O,.65),K(O,-.65)),b("#c2d4ff",X(O,.65),X(O-1,.65),K(O-1,.65),K(O,.65)),b(f,X(O,-.65),X(O-1,-.65),K(O-1,-.65),K(O,-.65)),o){let nt=ot=>W(pe(H+qn/q*.68),ge(H+qn/q*.68),O+.07,ot);b(C,X(O+.07,-.4),X(O+.07,.27),nt(.27),nt(-.4))}G%(q/8)||M("#b4ceff",X(3.7,0),X(O,0),.107)});for(let Y of B)(V||l)&&w(Y*5.37,-3,[[.45,2],[A*.59,1.2,d],[A+.4,.71,p],[A+1,.91,x],[A+5.4,0,p]],6);if(V)for(let Y of B){R("#a2d2ff",Y*8,14+Y*7,2,3.47,3.47,.051,.24,.35),_(p,Y*8,14+Y*7,2,2,.8,.89);for(let Z of B)M(u,[Y*8,14+Y*7,2],[Y*8+3.33*Z,14+Y*7,2-.8*Z],.035)}break}case"lumen":{let A=V?18:U+2,O=V?12:8.78;(V||l)&&(E(A-1,O*.73,"#384796","#c080da",.16,1.56,0,qn,V?28:12,V?6:3,0,x),R(C,0,A+.44,0,O*.75,O*.75,.131,0,1.54,qn,36)),w(0,0,[[.46,4.5],[1.6,3,p],[4,1.85,d],[A-3,1.35,u],[A,4,z]],k),N(4.3),m(o?"round":"ball",C,0,A,0,3.6,2.32,3.6);let W=V?36:o?11:5;F(W,(q,Y,Z,G)=>{let H=A-4.7+1.85*ge(G*3+P),$=.7+.3*pe(G*7),et=[0,A+1,0];for(let K=1;K<=4;K++){let nt=G+K*.135,ot=[O*K*.25*pe(nt),A+1+1.9*pe(pi*K*.25)+(H-A-1)*K*K/16,O*K*.25*ge(nt)];if(M(z,et,ot,.053),o&&K<4&&(V||K===2)&&v([u,d,x][(K+Z)%3],...ot,.67*$,.95*$,.67*$),V||K===4){let rt=2*pi/W;M("#ffc3c9",ot,[O*K*.25*pe(nt+rt),ot[1]+1.85*(ge((G+rt)*3+P)-ge(G*3+P))*K*K/16,O*K*.25*ge(nt+rt)],.031)}et=ot}let X=Math.max(1,H-1.8-sh(ge(Z*4))*6);M(p,et,[et[0]*.97,X,et[2]*.97],.049),o&&v(C,et[0]*.97,X,et[2]*.97,.22,.31,.22)});break}case"skaari":case"stone":{let A=h==="stone",O=V?4:l?3:U>10?2:1,W=5.25,q=1+O*W,Y=A?8.23:7.9,Z=5.79;for(let G=0;G<O;G++){let H=1+W*G,$=Y-G*(A?.14:.71),et=Z-G*.47;if(w(0,0,[[H-.6,$,f,0,-1,.68],[H+2.48,$-.24,G%2?f:d,0,-1,.68],[H+2.82,$-.09,u,0,-1,.68],[H+W-.57,$-.6,G%2?d:f,0,-1,.68],[H+W-.55,0,u,0,-1]],8,.042),_(f,0,H+2.17,et-.97,$*1.52,4.97,2.94),_(u,0,H,et+.38,$*1.74,.52,2.96),A)for(let X of B){let K=X*3.52;if(I(K,H+.32,et+.58,2.26,1.44,"#ff9639","#6e3823"),o){I(K,H+.32,et+.65,1.65,1,C);for(let nt=-1;nt<=1;nt++)M(f,[K+nt*1.45,H+.3,et+.71],[K+nt*1.45,H+3.1,et+.71],.107);M(f,[K-2.22,H+1.71,et+.74],[K+2.22,H+1.71,et+.74],.109)}}else{for(let X=-2;X<=2;X++){let K=$*.274*X;I(K,H+.32,et+.58,$*.105,2.42,X%2?C:"#ff9039")}if(o||l){let X=$*.61;M(f,[X,H,et+1.65],[X,H+6.74,et+1.65],.105),S(p,[X,H+6.73,et+1.65],[X+2.9,H+5.64,et+1],[X,H+4.76,et+1.65])}}}if(A){for(let H of B)M(f,[H*1,1,7.45],[H*1,q+4,5.5],.16),M(p,[H*3,q,1],[-H*.88,q+5,1],.24);_(p,0,q+5,1,3,.67,1.23);let G=q*.69+1.3;_(f,0,G,6.49,1.78,3.22,1.39),_(C,0,G,7.21,1.34,1.26,.14)}else w(0,0,[[q-.69,Y-O*.73],[q+1,4.39,d,-1,-1],[q+3+P,0,u,-2,-2]],7,.1);N(7.41,A?1.22:1.39);break}case"myco":{let O=function(W,q,Y,Z,G){let H=G?k:8;w(W,q,[[.32,Z*.72],[Y*.27,Z*.39,f],[Y*.61,Z*.2,d,.4],[Y*.83,Z*.43,u],[Y*.92,Z*.84,d],[Y,Z,f],[Y+.31,Z,x],[Y+Z*.24,Z*.66,"#873ed9"],[Y+Z*.34,0,f]],H,.073),G&&o&&F(V?24:9,($,et,X,K)=>{let nt=[$*1.92,Y*.58,et*1.92],ot=[$*4.26,Y*.84,et*4.26],rt=[$*8.04,Y+.09,et*8.04];M(X%2?p:f,nt,ot,.179),M(f,ot,rt,.18);let mt=X%2?x:"#36e6ff";if(M(mt,ot,[pe(K+.28)*7.76,Y,ge(K+.28)*7.76],.064),v(mt,$*5.92,Y*.9,et*5.92,.21,.45,.21),V){let ct=K+1.43;M(p,[$*2,Y*.32,et*2],[pe(ct)*2.58,Y*.73,ge(ct)*2.58],.123),M("#8dfdff",[$*6.55,1,et*6.55],[$*2.4,Y*.5,et*2.4],.054)}})},A=1.32*U;O(0,0,A,7.8,!0),F(V?6:o?3:2,(W,q,Y)=>{let Z=A*(.3+.13*(Y%3)),G=V?8:5.38;if(O(W*G,q*G,Z,V?4:2.85,!1),V){let H=(Y+.5)*pi/3+1,$=[pe(H)*7,Z*.86,ge(H)*7];M(x,[W*G,Z,q*G],$,.068),M(x,$,[pe(H+.524)*G,A*(.3+.13*((Y+1)%3)),ge(H+.524)*G],.068)}},1),N(5.83);break}case"thal":{let O=function(W,q,Y,Z,G){if(w(W,q,[[0,Z],[1,Z,"#fa6232"],[2,Z*.95,f],[Y*.47,Z*.66,"#173a51"],[Y*.59,Z*.57,f],[Y*.61,Z*.61,u],[Y*.86,Z*.33,f],[Y,Z*.22,d],[Y+.5,0,p]],G,.106),o&&G>8)for(let H=1;H<=3;H++)F(V?9:3,($,et,X)=>{let K=Y*.23*H,nt=Z*(1-.19*H),ot=X%2?x:C;v("#2181c5",$*nt,K,et*nt,nt*.56,nt*.43,nt*.56),v(ot,$*nt*1.47,K+.11,et*nt*1.47,.34,.33,.34)},H*1.1)},A=U*1.42;O(0,-1,A,5.43,k);for(let W of B)O(W*5.34,-2,A*(.6+.19*W),2.93,7);if(o&&F(V?30:14,(W,q,Y,Z)=>{if(q>.93)return;let G=W*7.26,H=q*7.26,$=2.45+1.84*pe(Y*1.74);M("#f2d9bb",[G,0,H],[G+.39,$,H],.08),M("#f2d9bb",[G+.39,$,H],[G+.18,$+.58,H+.2],.08),v("#ff455d",G+.18,$+.57,H+.2,.28,.54,.28)}),N(5.12),V)for(let W=0;W<3;W++)R(x,0,A+W*1.35,0,3+W*1.5,3+W*1.5,.067,0,1.43);break}case"arb":{let A=U+4;w(0,0,[[.32,7.7],[2,6.64,p],[6,5.71,"#33415b"],[A*.8,1.76,f],[A,0,u]],k);let O=V?18:o?9:5;F(O,(W,q,Y)=>{let Z=A*(Y%2?.92:1.4),G=[6.92*W,1,6.92*q],H=[4.81*W,Z*.63,4.81*q],$=[6.09*W,Z,6.09*q],et=[H[0]-q*1.11,H[1],H[2]+W*1.11],X=[H[0]+q*1.11,H[1],H[2]-W*1.11];S("#29334b",G,et,X),S("#596889",et,X,$),M(p,G,H,.104),M(p,H,$,.095),o&&(M("#59cfff",[G[0],2,G[2]],et,.06),v(C,...H,.28,.57,.28))},pi/O),N(7.17),m(o?"round":"ball",x,0,A,0,3.96,3.96,3.96);for(let W of B)E(A,5.11+W*.55,"#15283a",f,-.18,.18,.21,qn-.4,V?30:14,2,.65*W,o?x:!1);V&&F(6,(W,q,Y)=>{w(8.19*W,8.19*q,[[1,1.4],[11,.78,f],[12,1.1,p],[12.4,.93,x],[18,0,"#354466"]],6)},pi/6);break}case"rem":{let A=U*.78;w(0,0,[[.5,6],[A*.49,7.47,"#363645",-.3,0,.86],[A*.78,7.26,u,.55,0,.9],[A*1.19,6.38,d,-.87],[A*1.49,4.58,"#484253",.46],[A*1.62,0,f,2]],k,.143),o&&F(V?18:9,(W,q,Y,Z)=>{let G=[W*7.66,1,q*7.66],H=[W*8.2,A*.68,q*8.2],$=[W*5.3+.3,A*1.44,q*5.3];M(p,G,H,.046),M(p,H,$,.054),M(p,H,[pe(Z+qn/(V?18:9))*8.2,A*.68,ge(Z+qn/(V?18:9))*8.2],.057),v(x,...H,.176,.19,.176),v(f,6*W,A*(.69+.38*pe(Y*5)),6*q,1.23,1.76,1.47)});let O=A*1.05+1.33;if(v(f,0,O,6.31,3.01,3.05,1.42),v("#e71c1b",0,O,7.28,2.26,2.24,.93),v(x,0,O,7.94,1.4,1.33,.53),R(p,0,O,7.42,2.66,2.66,.19),N(7.84),V)for(let W=0;W<9;W++)for(let q=0;q<3;q++){let Y=W*1.26,Z=q*1.65,G=22+W*.72+q*1.21;v(f,Y,G,Z,.76,.5,.62),v(x,Y,G,Z+.52,.19);for(let H of B)M(u,[Y,G,Z],[Y-.48,G-.58,Z+H*.91],.063)}break}case"choir":{let A=U*.47;w(0,0,[[.5,7.56],[A,7.91,d],[A+2,7.26,u],[A+4.34,5.25,"#639dff"],[A+5.56,0,g]],k),N(8);let O=V?9:o?5:3;for(let W=0;W<O;W++){let q=W*pi/O,Y=U*(.73+.32*ge(W*2.44+P)),Z=6.93,G=.39*pe(W*1.65+P),H=(X,K)=>[Z*ge(X)*ge(q)+K*pe(q),A+Y*pe(X),-Z*ge(X)*pe(q)+K*ge(q)],$=V?32:o?12:8,et;for(let X=0;X<=$;X++){let K=X*pi/$,nt=Y*pe(K)*G,ot=H(K,nt);X&&M(W%2?x:C,et,ot,V?.21:.11),o&&X%3===0&&v(x,...ot,.19),X&&o&&M("#69beff",H(K-pi/$,nt-.45*ge(K*11)),H(K,nt+.45*ge(K*11)),.06),et=ot}}if(V){m("round",C,0,A+6,0,1.84,1.94,1.84);for(let W=0;W<7;W++){let q;for(let Y=0;Y<29;Y++){let Z=Y*.39,G=Y*.19+W*qn/7,H=[Z*pe(G),A+6+Z*ge(G),2*pe(Y*.41)];Y&&M(W%2?x:C,q,H,.081),q=H}}}break}case"arch":{L(5.03);let A=U+2,O=7.51;V&&(R(C,0,8,0,4,4,.21,0,1.54),F(7,(q,Y)=>M("#83b7ff",[q*4,8,Y*4],[q*1.6,A-6,Y*1.6],.067))),m(o?"round":"ball",C,0,A,0,3.78,3.78,3.78);let W=V?36:o?12:8;for(let q=0;q<(o?2:1);q++){let Y=O-1.77*q,Z=q?"#ba4327":"#631f23",G=.81-q*.39,H=q?.61:.32;E(A,Y,Z,q?"#ea7632":"#461629",-1.52,1.52,G,qn-G,W,V?12:o?7:4,H,o?C:!1);for(let $ of B)E(A,Y,Z,p,$*G*.85,$*1.52,-G,G,V?9:4,V?4:2,H)}R(p,0,A,0,8.92,8.92,.18,.18,1.33),o&&R("#80deff",0,A,0,8.47,8.47,.074,.18,1.33),V&&(R(f,0,A+5,0,11,11,.61,0,1.48,qn,48),R(C,0,A+5,0,11,11,.12,0,1.45,qn,48),F(16,(q,Y)=>M(p,[q*7,A+1,Y*7],[q*11,A+5,Y*11],.079)));break}}}function J0(i,t,e,n,s){i.blocks.push([e,s,23]),rh(i,t,e,n,s,0,2.6,!0,!0,"heart")}var{sin:ee,cos:Le,PI:Or,hypot:Gg,min:Wg,max:K8}=Math,mi=Or*2,Xg={velshari:"Unfurl the magsail",lumen:"Flash the light lattice",stone:"Launch an ore capsule",myco:"Awaken the spore pod",thal:"Send a sonar pulse",skaari:"Signal a flyby",arb:"Energize the force cage",rem:"Assemble a probe",choir:"Call a stellar flare",arch:"Run a forecast"};function $0(i,t,e){let n,s,r=-20,a=0,o=(l,c,h,u)=>{let f=c?.alien&&c.sites.find(m=>m.kind==="farm"),d=f?Gg(h-c.x-f.x,u-c.y-f.z):1/0;if(s&&(c!==n||d>360)&&(i.remove(s.root),s.root.traverse(m=>{m.geometry&&m.geometry.dispose()}),n=s=null),d>360)return"";s||(n=c,r=-20,s=qg(t,c.alien),s.root.position.set(c.x+f.x,e(c,f.x,f.z),c.y+f.z),i.add(s.root)),a=l;let p=l-r,g=p>=0&&p<6,x=g?p/6:l%18/18;return s.tick(x,l,g?ee(Or*x):0),d<94?Xg[c.alien]:""};return o.activate=()=>{s&&(r=a)},o}function qg(i,t){let e=new ne,n=new i,s=new i,r=new i,[a,o,l,c,h]=Ma(t),u=new Tt(h).multiplyScalar(2.8),f=new Tt("#ffbb48").multiplyScalar(2.5),d=new Tt("#48ebff").multiplyScalar(2.6),p=(R,w,E,I,V,y,P=y,U=y)=>R.part("round",w,E,I,V,y,P,U),g=(R,w,E,I,V,y,P,U,k=0)=>R.part("box",w,E,I,V,y,P,U,k);function x(R,w,E,I,V=40){for(let y=0;y<V;y++){let P=mi*y/V,U=mi*(y+1)/V;R.tri(E(P,-I),E(P,I),E(U,I),w),R.tri(E(P,-I),E(U,I),E(U,-I),w)}}let m=(R,w,E,I,V=E)=>x(R,w,(y,P)=>[(E+P)*Le(y),I+(V+P)*ee(y),0],.31),_=(R,w,E,I)=>x(R,w,(V,y)=>[(E+y)*Le(V),I,(E+y)*ee(V)],.48),T=R=>{let w=R.finish();return w.castShadow=!1,e.add(w),w},v=(R,w,E,I,V=1)=>{R.position.set(w,E,I),R.scale.setScalar(V)},S;for(let R of[-1,1])for(let w of[-16,18]){let E=R*17;n.part("cylinder",o,E,1,w,3,4,3);for(let I=0;I<6;I++){let V=mi*I/6,y=Le(V),P=ee(V);n.bar(a,[E+3.2*y,.25,w+3.2*P],[E+1.48*y,4.4,w+1.48*P],.29),n.bar(c,[E+1.48*y,4.4,w+1.48*P],[E+.43*y,6.2,w+.43*P],.11)}n.part("cylinder",c,E,3,w,3.3,.7,3.3),p(n,u,E,4.2,w,1.25,1.8,1.25)}switch(t){case"velshari":for(let R of[18.7,19.4,19.7])x(s,R>19?d:c,(w,E)=>[(R+E)*Le(w),(R+E)*ee(w)*.68,.38*ee(6*w)],.068,88);m(s,d,19,0,11),m(s,c,18.4,0,10.5);for(let R=0;R<12;R++){let w=R*mi/12;s.bar(c,[0,0,5],[19*Le(w),11*ee(w),0],.09)}p(s,c,0,0,5,6,1.8,2.8);for(let R=-2;R<=2;R++)g(s,l,2*R,.6,7,1.6,1.7,1.5);r.part("cone",d,0,0,0,2.2,6,2.2),S=(R,w,E,I,V)=>{v(R,6*ee(E*mi),22+3*ee(I),-2,1+.25*V),R.rotation.y=.63*ee(E*mi),v(w,0,9,13,1+.5*V),w.rotation.y=I};break;case"lumen":for(let R=0;R<16;R++){let w=R*mi/16;s.bar(c,[0,0,0],[10*Le(w),4,10*ee(w)],.059),s.bar(a,[0,7,0],[10*Le(w),4,10*ee(w)],.079)}for(let R=-5;R<=5;R++){let w=(E,I)=>[E*2,I+E*E*.15,Le(E*.3)*3];s.tri(w(R,0),w(R+1,0),[0,9,0],R%2?a:"#fffce9"),p(r,R%2?f:u,2*R,1.7*Le(R),0,1.15),R<5&&r.bar(c,[2*R,1.7*Le(R),0],[2*R+2,1.7*Le(R+1),0],.2)}for(let R of[-1,1])p(s,c,4*R,-1,0,1.9,2.6,1.9);S=(R,w,E,I,V)=>{v(R,0,14+23*E*E,-3,1-.64*E**8),R.rotation.z=.16*ee(I),v(w,0,8,3,1+.2*V),w.rotation.y=.22*ee(I)};break;case"stone":for(let R of[-1,1]){for(let w=0;w<10;w++){let E=-15+w*3,I=6+(E+16)*24/29;n.bar(l,[E,0,R*2],[E,I,R*2],.31),n.bar(c,[E,I-1,R*2],[E+3,0,R*2],.13)}n.bar(o,[-16,6,R*2],[13,30,R*2],1);for(let w=0;w<12;w++)p(n,d,-16+2.6*w,6.8+2.15*w,R*2,.57);n.bar(c,[R*13,0,0],[R*13,18+R*10.76,0],1.1)}p(s,f,0,0,0,3.4,1.4,1.4),s.part("cylinder",a,0,0,0,1.6,1,1.6);for(let R=0;R<6;R++)r.part("cone",d,Le(R)*3,1,ee(R)*3,1.7,6+R%3,1.7);S=(R,w,E,I,V)=>{let y=E*E;v(R,-16+50*y,7+41.38*y,0,1-y**6),R.rotation.z=.692,v(w,12,6,11,1+.23*V),w.rotation.y=I*.4};break;case"myco":for(let R=0;R<12;R++){let w=14*Le(R*2.4),E=10*ee(R*2.4);for(let I=0;I<5;I++){let V=y=>[w*y/5,.45+.23*ee(y*1.7+R),E*y/5+ee(y*1.6+R)];s.bar(c,V(I),V(I+1),.12),s.bar(u,V(I),[V(I)[0]+ee(I),.4,V(I)[2]+1.1],.049)}s.bar("#ffe1ac",[0,0,0],[w,1,E],.28),s.bar(a,[w,0,E],[w,5+R%4,E],.5),p(s,R%2?l:u,w,5+R%4,E,2.2,1.2,2.2),r.part("ball",u,.6*w,R,.6*E,.42,.6,.42)}for(let R of[-1,1])p(n,c,R*3,4,0,3,4,5);S=(R,w,E,I,V)=>{v(R,0,.4,0,.2+.85*ee(Or*E)),v(w,0,6+E*17,0,1+.3*V),w.rotation.y=I};break;case"thal":for(let R=0;R<3;R++){let w=R*mi/3;n.bar(l,[Le(w)*7,0,ee(w)*7],[Le(w)*4,11,ee(w)*4],.9)}for(let R=0;R<8;R++)x(n,R%2?d:c,(w,E)=>[(5.4+E)*Le(w)*Le(R*.39),12+(5.4+E)*ee(w),(5.4+E)*Le(w)*ee(R*.39)],.063);p(n,l,0,12,0,5),m(n,u,5.6,12);for(let R of[s,r])m(R,d,14,0),_(R,u,14,0);S=(R,w,E,I,V)=>{for(let[y,P]of[[R,0],[w,.5]]){let U=(3*E+P)%1;v(y,0,12,3+15*U,.19+U),y.rotation.y=.36*ee(I)}};break;case"skaari":for(let R of[-1,1]){for(let w=-5;w<=5;w++){let E=3.16-.043*w*w;g(s,w===-2?"#be3737":"#8a99ba",w*1.9,0,E*R,1.76,2.52,.52),g(s,d,w*1.9,.55,(E+.3)*R,.72,.21,.16)}for(let w=0;w<4;w++)s.part("cone",w%2?f:"#d05531",-11-w,0,R*2,1-.21*w,1.2,1-.21*w)}p(s,o,0,0,0,13,2.4,3),g(s,c,-2,1,0,13,2,6),g(s,d,1,2,2,26,.56,.7);for(let R of[-1,1])s.tri([7,0,0],[-11,0,10*R],[-6,0,0],a),p(s,f,-11,0,R*2,3,1,1);p(r,d,0,0,0,5,.47,.47),S=(R,w,E,I,V)=>{let y=50*E-25;v(R,y,22+2*ee(I),0),R.rotation.x=.3*ee(I),v(w,y+14+33*E,24+2*ee(I),2,E<.6?1:.04)};break;case"arb":for(let R=0;R<8;R++)x(r,R%2?f:c,(w,E)=>[(5.35+R*.43+E)*Le(w),.16*ee(4*w+R),(5.35+R*.43+E)*ee(w)],.114,68);m(n,f,5.33,18),p(n,"#09061d",0,18,0,5.1);for(let R=0;R<6;R++){let w=R*mi/6;g(s,o,13*Le(w),13*ee(w),0,3.6,3.6,3.6),g(s,u,13*Le(w),13*ee(w),1.9,2,.61,.34)}m(s,u,13,0),_(r,f,8,0),_(r,u,6.2,0),S=(R,w,E,I,V)=>{v(R,0,18,0,1-.27*V),R.rotation.z=E*mi,v(w,0,18,0),w.rotation.set(.32,0,I*.46)};break;case"rem":for(let R=0;R<18;R++){let w=R*mi/18;g(s,o,4*Le(w),2*ee(w*3),4*ee(w),2,3,2,w),p(r,u,8*Le(w),3*ee(w*3),8*ee(w),.55)}for(let R of[-1,1])for(let w=-1;w<=1;w++)s.bar(a,[3*R,0,w*2],[R*8,-4,w*6],.48),s.bar(o,[R*8,-4,w*6],[R*9,-9,w*7],.39);for(let R=-4;R<=4;R++)for(let w=-2;w<=2;w++)R*R+w*w<18&&g(s,(R+w)%4?"#576477":u,R*.93,w*.97,4.4-.088*R*R,.81,.86,.62);p(s,u,0,1,5,1.4),S=(R,w,E,I,V)=>{v(R,0,10+E**4*24,0,Wg(1,.12+2*E)),v(w,0,12,0,1.7-E),w.rotation.y=I*2,R.rotation.y=.41*ee(I)};break;case"choir":for(let R=0;R<9;R++)x(s,R%3?"#ff721c":f,(w,E)=>[(8+R*.67+E)*Le(w),(7+.58*R+E)*ee(w)+.5*ee(6*w+R*.41),ee(w*2+R*.53)*5],.12,72);p(n,f,0,16,0,6.8);for(let R=-4;R<=4;R++)g(n,l,4*R,29-R*R*.28,-3,3.1,4,1,.15*R);for(let R of[-1,1])x(s,f,(w,E)=>[12*Le(w)+E,8*ee(w)+2*ee(6*w+R)+E,2*Le(6*w+R)],.45,84);p(r,d,0,0,0,1.7),S=(R,w,E,I,V)=>{v(R,0,18,0,1+.41*V),R.rotation.z=I*.34,v(w,12*Le(E*mi),18+9*ee(E*mi),3)};break;case"arch":for(let R=0;R<6;R++){let w=E=>[Le(E*Or/3)*4,0,ee(E*Or/3)*4];s.tri(w(R),w(R+1),[0,8,0],R%2?c:f),s.tri(w(R+1),w(R),[0,-8,0],R%2?"#dc8030":f),p(r,R%2?h:d,12*Le(R*Or/3),12*ee(R*Or/3),0,1.3)}for(let R=0;R<3;R++){let w=R*1.047;x(r,f,(E,I)=>[(13+I)*Le(E),(13+I)*ee(E)*Le(w),(13+I)*ee(E)*ee(w)],.097,64)}m(r,u,12,0),_(r,c,15,0),S=(R,w,E,I,V)=>{v(R,0,17+2*ee(I),0,1+.28*V),R.rotation.y=I,v(w,0,17,0),w.rotation.set(.3,E*mi,I*.27)};break}T(n);let b=T(s),M=T(r);return{root:e,tick:(R,w,E)=>S(b,M,R,w,E)}}var{PI:jn,cos:Mn,sin:Be,abs:oh,max:nx}=Math,Ln=2*jn,Q0="#e69842",Qc="#ffdc89",Kc="#ffefd8",K0="#5de8db",jg="#a4bcff",td="#fd6040",Br=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),wa=(i,t)=>new Tt(i).multiplyScalar(t);function ed(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",f="head")=>i.part(u,f);function a(u,f,d,p){let g;for(let x=0;x<=f;x++){let m=x/f,_=[];for(let T=0;T<=u;T++){let v=T/u;if(_.push([d(v,m),p(v,m)]),T&&x){let S=g[T-1],b=g[T],M=_[T],R=_[T-1];i.quad(S[0],b[0],M[0],R[0],[S[1],b[1],M[1],R[1]])}}g=_}}function o([u,f,d],p,g,x=p,m=p,_=7){a(_,4,(T,v)=>[u+p*Be(v*jn)*Be(T*Ln),f-x*Mn(v*jn),d+m*Be(v*jn)*Mn(T*Ln)],(T,v)=>wa(g,.45+.77*v))}function l(u,f,d,p,g){let x=new it(...f).sub(new it(...u)).normalize(),m=new it(0,0,1).cross(x).normalize(),_=x.clone().cross(m);a(6,1,(T,v)=>{let S=new it(...Br(u,f,v)),b=d+(p-d)*v;return S.addScaledVector(m,b*Mn(T*Ln)).addScaledVector(_,b*Be(T*Ln)).toArray()},(T,v)=>wa(g,.74+.35*v))}function c(u,f,d,p,g,x=0){let m=Math.atan2(f[1]-u[1],f[0]-u[0]);a(n?2:4,n?5:8,(_,T)=>{let[v,S,b]=Br(u,f,T),M=_*2-1,R=d*M*(.045+Be(T*jn)**.76)+x*Be(T*jn);return[v-R*Be(m),S+R*Mn(m),b+.049*Be(T*jn)-.043*oh(M)]},(_,T)=>new Tt(p).lerp(new Tt(g),T*T).multiplyScalar(.72+.37*_+.15*(_===.5)))}let h=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),a(26,2,(f,d)=>{let p=Ln*f,g=.491+.02*d;return[h*g*Be(p),5.956+.1*Mn(p)+.074*d+.021*Be(p)**2,(g+.018+.023*Mn(p))*Mn(p)-.019]},(f,d)=>d===.5?Qc:Q0),o([0,6.039,.531],.079,Q0,.103,.033),o([0,6.042,.554],.053,e==="gem"?K0:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let f=0;f<3;f++)c([u*.344,5.983,.239],[u*(.809-.095*f),6.287+.171*f,-.029],.071,jg,Kc,u*.033);r("silk","chest");for(let f=0;f<2;f++){let d=f?7:9;for(let p=0;p<d;p++){let g=p/(d-1),x=[u*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*f],m=[u*((f?1.489:1.941)-.826*g+.293*Be(jn*g)),(f?3.551:2.96)+2.227*g,-1.66-.228*g-.158*f];c(x,m,f?.163:.217,f?"#447bb4":"#6296d8",f?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),o([u*.403,4.542,-.379],.144,Qc,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let f of[-1,1]){let d=[f*.263,6.137,-.042],p=[f*.523,6.496,-.128],g=[f*.396,6.875,-.168],x=[f*.889,6.593,-.116];r("suede"),l(d,p,.117,.071,"#734236"),l(p,g,.076,.019,"#984c34"),l(p,x,.058,.016,"#995439"),l(p,[f*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,_]of[g,x,p].entries()){r();for(let T=-1;T<2;T++){let v=.918+T*1.013+.17*Be(2.6*m+s);c(_,[_[0]+f*.261*Mn(v),_[1]+.239*Be(v),_[2]+T*.099],.093,"#19604c",u,.039*f)}(m===1||m===2)&&(r("metal"),l(_,[_[0],_[1]-.14,_[2]],.009,.008,Qc),o([_[0],_[1]-.168,_[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let f=oh(u),d=.138-.014*f,p=[u*.129,5.994,.107-.063*f],g=[u*.308,6.971-.173*f,.163-.134*f],x=m=>{let _=Br(p,g,.675);return[_[0]+d*Mn(Ln*m/6),_[1]-u*.021*Mn(Ln*m/6),_[2]+d*Be(Ln*m/6)]};for(let m=0;m<6;m++){let _=f===1?["#2574a0",K0,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],T=x(m),v=x(m+1),S=b=>Br(b,p,.968);i.quad(S(T),S(v),v,T,[_[0],_[0],_[m%2+1],_[1]]),i.tri(T,v,g,[_[1],_[(m+1)%3],_[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",f=(g,x,m)=>[x*Be(g),m+.039*Be(4*g)*x+.097*x*Be(g),.929*x*Mn(g)-.054],d=(g,x)=>{let m=jn*x*.5;return f(Ln*g,.904*Be(m),6.058+.531*Mn(m)+.088*Be(jn*x))},p=n?24:38;a(p,8,d,(g,x)=>wa(u,.789+.32*Mn(x*jn)+.069*Mn(9*Ln*g))),a(p*2,3,(g,x)=>f(Ln*g,.902-.569*x,6.058+.022*Be(x*jn)+.061*x),(g,x)=>wa(Kc,.61+.173*Mn(p*Ln*g)-.22*x)),a(p,2,(g,x)=>f(Ln*g,.901+.013*Be(x*jn),6.056+.052*x),()=>Kc);for(let g=0;g<12;g++){let x=g*.382%1,m=.394+.462*((.62*g+.21)%1),_=.066+.021*Mn(g*5);a(8,1,(T,v)=>{let[S,b,M]=d(x+v*.19*_*Be(T*Ln),m+v*.888*_*Mn(T*Ln));return[S*1.008,b+.021-.009*v,M*1.008]},()=>Kc)}}if(e==="reef"){let u=(f,d,p,g)=>Br(Br(f,d,g),Br(d,p,g),g);for(let f of[-1,1]){let d=(p,g)=>u([f*.361,5.498+.251*p,.024],[f*(.669+.174*p),5.337+.517*p,.057],[f*(.773+.148*p),5.416+.837*p,-.38],g);r(),a(16,5,(p,g)=>d(p,g*(1-.141*oh(Be(4*jn*p)))),(p,g)=>new Tt(t.skin).lerp(new Tt(td),g).multiplyScalar(.88+.18*Mn(8*jn*p))),r("metal");for(let p=0;p<=4;p++)for(let g=0;g<3;g++)l(d(p/4,g/3),d(p/4,(g+1)/3),.017-.004*g,.013-.004*g,Qc)}r();for(let f=0;f<5;f++)c([0,6.03,.34-f*.161],[0,6.563+.18*Be(f*.879),.137-f*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),a(12,9,(f,d)=>{let p=.207-.147*d;return[p*Mn(Ln*f),3.144+.19*d+.161*Be(d*jn)+p*Be(Ln*f),-.166-1.164*d]},(f,d)=>wa(t.skin,.8+.21*Be(Ln*f))),r("silk","hips");for(let f of[-1,1])c([0,3.35,-1.266],[f*.592,3.64,-1.714],.176,t.skin,td,-.156*f)}}var{sin:Ls,cos:Sa,PI:el}=Math,tl=2*el;function nd(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",a=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!a&&!o)return;let l="#432621",c="#7d4931",h="#b28b56",u="#8c5b36",f="#244649";i.part("leather","chest");let d=(g,x,m,_,T,v,S)=>[g+_*Ls(S),x+T,m+v*Sa(S)],p=(g,x,m,_)=>{let T=x(0),v=m(0);for(let S=1;S<=g;S++){let b=x(S/g*tl),M=m(S/g*tl);i.quad(T,v,M,b,typeof _=="function"?_(S):_),T=b,v=M}};if(r){let g=(m,_=0)=>T=>d(0,3.34,-.526-.056*m,.316+.115*m+_,m*.873,.212+.046*m+_,T);i.part("suede","chest");let x=t.plain?7:17;for(let m=0;m<x;m++){let _=(T,v)=>S=>g(T,.005*Ls(S*9+el*m)+v)(S);p(26,_(m/x,0),_((m+.76)/x,.006),m%2?"#916137":"#8a5e3e"),p(26,_((m+.76)/x,.006),_((m+1)/x,-.001),"#7b563d")}for(let m=0;m<11;m++){let _=m*tl/11,T=(v,S)=>g(v,.018)(_+S);i.quad(T(.02,-.035),T(.02,.035),T(.992,.026),T(.992,-.026),"#805032")}for(let m of[0,.07,.88,.955])p(24,g(m,.017),g(m+.052,.021),m===.88?l:h);p(24,g(.995,.023),g(1,-.029),u),p(24,g(.984),()=>[0,4.17,-.59],"#553021"),p(24,g(.006),()=>[0,3.34,-.525],c);for(let m=0;m<16;m++){let _=m*2.4,T=-.647+.176*Ls(_),v=.322*Sa(_),S=(M,R)=>[v*(.74+M*M*.92)+R*.078*Ls(M*el),4.18+(.355+.151*Ls(7*m))*M,T-.223*M*M+.074*Math.abs(R)*Ls(M*el)],b=["#3e6437","#6a7936","#80914c"][m%3];for(let M=0;M<4;M++)for(let R of[-1,1])i.quad(S(M/4,R),S(M/4,0),S((M+1)/4,0),S((M+1)/4,R),R>0?b:new Tt(b).multiplyScalar(.66));if(!t.plain&&m%3===1){let[M,R,w]=S(1,0);for(let E=0;E<5;E++){let I=E*tl/5,V=(y,P)=>[M+y*.087*Ls(I+P),R+y*.087*Sa(I+P),w-y*.041];i.quad(V(0,0),V(.73,-.71),V(1,0),V(.73,.71),m%2?"#d59743":"#e6d4af")}}}}else{let g=(x,m,_,T,v,S)=>{let b=(M,R,w)=>[M*m,T+R*x,v+w*_];for(let M of[-1,1])i.quad(b(M,-1,-1),b(M,-1,1),b(M,1,1),b(M,1,-1),S),i.quad(b(-1,M,-1),b(-1,M,1),b(1,M,1),b(1,M,-1),S),i.quad(b(-1,-1,M),b(-1,1,M),b(1,1,M),b(1,-1,M),S)};g(.452,.45,.225,3.833,-.592,o?f:c),g(.209,.463,.256,4.085,-.592,o?"#214455":l);for(let x of[3.5,3.86,4.18])g(.028,.461,.262,x,-.59,h);for(let x=0;x<(o?3:1);x++){let m=o?.091:.184,_=T=>v=>[T,4.27+m+(x-1)*m*.65+m*Sa(v),-.547-x*m*1.51+m*Ls(v)];p(12,_(-.531),_(.531),o?"#ffdba0":f);for(let T of[-1,1])p(12,_(T*.531),v=>_(T*.534)(0),h),p(12,_(T*.296),v=>{let[S,b,M]=_(.36*T)(v);return[S,b+.014*Sa(v),M+.014*Ls(v)]},l)}}}var Yg=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function id(){let i=[],t=[],e=[],n=[],s=[],r=[],a=[],o=[],l=new Map,c=new Map,h=0,u="",f=(m,_="")=>{h=Math.max(0,Yg.indexOf(m)),u=_};function d(m,_){let T=_;T.isColor||(l.has(T)||l.set(T,new Tt(T)),T=l.get(T));let v=m[0],S=m[1],b=m[2],M=m[3]??0,R=m[4]??0,w=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(S*1e5),19349663)^Math.imul(Math.round(b*1e5),83492791),E=c.get(w)??-1;for(let V=E;V>=0;V=o[V]){let y=V*3;if(r[V]===h&&a[V]===u&&t[y]===T.r&&t[y+1]===T.g&&t[y+2]===T.b&&s[V*2]===M&&s[V*2+1]===R&&Math.abs(v-i[y])+Math.abs(S-i[y+1])+Math.abs(b-i[y+2])<1e-5)return V}let I=i.length/3;return c.set(w,I),o.push(E),i.push(v,S,b),t.push(T.r,T.g,T.b),s.push(M,R),r.push(h),a.push(u),I}let p=(m,_,T,v)=>{let[S,b,M]=Array.isArray(v)?v:[v,v,v];n.push(d(m,S),d(_,b),d(T,M))},g=(m,_,T,v,S)=>{Array.isArray(S)?(p(m,_,T,S),p(m,T,v,[S[0],S[2],S[3]])):(p(m,_,T,S),p(m,T,v,S))};function x(){let m=new ze;m.setAttribute("position",new te(i,3)),m.setAttribute("color",new te(t,3)),m.setAttribute("uv",new te(s,2)),m.setAttribute("finishId",new te(r,1)),m.setIndex(n),m.computeVertexNormals();let _=m.attributes.normal.array;for(let T of c.values())for(let v=T;v>=0;v=o[v]){let S=3*v,b=0,M=0,R=0;for(let E=T;E>=0;E=o[E]){let I=3*E;a[v]!==a[E]||Math.abs(i[S]-i[I])+Math.abs(i[S+1]-i[I+1])+Math.abs(i[S+2]-i[I+2])>2e-5||_[S]*_[I]+_[S+1]*_[I+1]+_[S+2]*_[I+2]<.48||(b+=_[I],M+=_[I+1],R+=_[I+2])}let w=1/(Math.hypot(b,M,R)||1);e[S]=b*w,e[S+1]=M*w,e[S+2]=R*w}return _.set(e),m.userData.bones=a,m}return{part:f,tri:p,quad:g,finish:x}}function sd(i){let t=new Ps({side:Pn,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"oils-2",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:un,cos:me,sin:Qt,min:rr,max:gi,abs:Ke}=Math,fn=2*un,ah=new Map;function Ft(i,t=1){return typeof i=="string"&&(ah.has(i)||ah.set(i,new Tt(i)),i=ah.get(i)),t===1?i:i.clone().multiplyScalar(t)}var Us=(i,t,e)=>i+(t-i)*e,ch=(i,t,e)=>i.map((n,s)=>Us(n,t[s],e)),nl="#211b1b",Xe="#b48b54",il="#e0bd83",Zg="#dbc99f",hn="#472920",xn="#694130",Ds="#191a27",Vr="#34384f",Ro="#596078",lh="#1d5156",Qi="#915b34",Po="#291c20",Jg=[["#61343a","#633d2e","#dcb782"],["#27585c","#272e3e","#b09e79"],["#49354b","#214044","#b88049"],["#243658","#302638","#997854"],["#7e4636","#443431","#c9a572"],["#434f36","#523326","#c9a777"]];function rd(i,t){let{hero:e,job:n,female:s,skin:r,seed:a=0,plain:o,kind:l,b:c}=t,h=e||n==="watch",u=n==="trader",f=u&&c.culture==="roma",d=n==="gardener",p=d||n==="artisan"||n==="porter",g=(p||n==="sailor")&&!t.rugged,x=l==="plume"||l==="reef",m=n==="envoy"||n==="scholar",[_,T,v]=e?[Vr,lh,Xe]:h?["#414757","#592a29",Xe]:d?["#777640","#50432c","#b3a060"]:f?["#33505b","#412735","#c6a96b"]:u?["#264347","#523650","#c3a679"]:Jg[(a+t.i+c.id)%6],S=t.guest?.coat?new Tt(t.guest.coat).lerp(new Tt(_),.51):_,b=e?36:o?14:26,M=e?20:o?8:14,R=(L="cloth",A="torso")=>i.part(L,A);function w(L,A,O=0,W=!1,q=null,Y=0){let Z=(H,$,et=0)=>{let[X,K,nt,ot,,rt=0,mt=0,ct=0]=H,J=et+mt*(.74*me(O*$+1.7*X)+.32*me(3*$-4*X)+.18*Qt(5*$+.9*X)),j=W&&X<2.87&&rt*Qt($)<0?.88:1;return[rt+(K+J)*Qt($)*j,X+ct*me($)+(q?q($,X):0),ot+(nt+J)*me($)]},G;for(let H=0;H<L.length;H++){let $=L[H],et=L[H-1],X=Array.from({length:A},(K,nt)=>{let ot=fn*nt/A,rt=me(O*ot+1.7*$[0]);return{p:Z($,ot),v:1+.067*me(ot-.45)+rr(.24,Ke($[6]||0)*7)*rt}});if(G&&et[4])for(let K=0;K<A;K++){let nt=(K+1)%A,ot=G[K],rt=G[nt],mt=X[nt],ct=X[K],J=et[4],j=Y&&$[4]?Ft(J).clone().lerp(Ft($[4]),Y):J;i.quad(ot.p,rt.p,mt.p,ct.p,[Ft(J,.953*ot.v),Ft(J,.953*rt.v),Ft(j,mt.v),Ft(j,ct.v)])}G=X}return(H,$,et=0)=>{let X=1;for(;X<L.length-1&&L[X][0]<$;)X++;let K=L[X-1],nt=L[X],ot=gi(0,rr(1,($-K[0])/(nt[0]-K[0]||1)));return ch(Z(K,H,et),Z(nt,H,et),ot)}}function E([L,A,O],W,q,Y,Z,G=8,H=4){let $=(et,X)=>[L+W*me(X)*Qt(et),A+q*Qt(X),O+Y*me(X)*me(et)];for(let et=0;et<H;et++){let X=un*(et/H-.5),K=X+un/H,nt=Ft(Z,.67+.54*et/H);for(let ot=0;ot<G;ot++){let rt=fn*ot/G,mt=rt+fn/G;et&&i.tri($(rt,X),$(mt,X),$(mt,K),nt),et<H-1&&i.tri($(mt,K),$(rt,K),$(rt,X),nt)}}}function I(L,A,O){let W=L(0,0),q=L(0,1);for(let Y=1;Y<=A;Y++){let Z=L(Y/A,0),G=L(Y/A,1);i.quad(W,Z,G,q,typeof O=="function"?O((Y-.5)/A):O),W=Z,q=G}}function V(L,A,O=8){let W=(q,Y)=>L(A*Y*Qt(q),A*Y*me(q));for(let q=0;q<O;q++){let Y=fn*q/O,Z=W(Y,q%2?.67:1);i.tri(W(Y-un/O,.298),W(Y,0),Z,il),i.tri(Z,W(Y,0),W(Y+un/O,.298),Xe)}}let y=s?.609:.753,P=s?.451:.477,U=s?.173:.22;R("skin","neck");let k=w([[4.74,y*.589,.231,.013,Ft(r,.68),0,.012,-.075],[4.93,y*.602,.284,.014,Ft(r,.83),0,.011,-.066],[4.987,y*.638,.304,.004,Ft(r,.97),0,.005,-.048],[5.042,y*.519,.284,-.003,Ft(r,1.02),0,.007,-.033],[5.119,U*1.378,U*1.144,-.028,r,0,.006,-.021],[5.199,U*1.121,U*1.067,-.031,Ft(r,.84),0,.007],[5.324,U*1.065,U*1.046,-.027,Ft(r,.77),0,.008],[5.397,U*1.043,U,-.018,Ft(r,.67)],[5.58,U*.656,U*.81,0]],b,4,!1,(L,A)=>-.036*me(L*4)*gi(0,1-Ke(A-4.97)*5));if(g)for(let L of[-1,1]){let A=O=>Ft(r,O*.46+.54);for(let[O,W,q]of[[0,.62,.843],[.62,1,1.09]])I((Y,Z)=>k(L*(.054+.898*Y),4.962+.061*Us(O,W,Z)-.028*Y*Y,.012*Qt(un*Y)),9,A(q)),I((Y,Z)=>k(L*(.146+.947*Y+.208*Us(O,W,Z)),4.991+Y*.341,.01*Qt(un*Y)),9,A(q+.025))}R(h?"suede":"cloth");let B=h?Ds:Ft(S,.63),z=w([[2.805,.33,.239,-.03,B],[3.09,.5,.301,-.01,B],[3.46,P,.31,-.01,S],[3.651,P+.007,.333,-.02,Ft(S,.55),0,.018],[3.743,P+.061,.387,-.017,Ft(S,.77),0,.021,.027],[3.815,P+.072,.379,-.004,Ft(S,1.15),0,.027,-.013],[3.87,P+.047,.345,.006,Ft(S,.73),0,.026,-.019],[3.937,P+.069,.366,.007,S,0,.028,-.017],[4.029,P+.054,.336,.001,Ft(S,.85),0,.018,-.026],[4.108,y-.112,.344,.012,S,0,.022,-.041],[4.288,y-.059,.366,.024,Ft(S,.877),0,.021,-.002],[4.38,y-.014,.382,.028,S,0,.012,.018],[4.562,y,.406,.031,Ft(S,1.134),0,.009],[4.711,y+.015,.386,.011,S,0,.017,.018],[4.86,y-.01,.328,.01,Ft(S,.88),0,.007],[4.939,y-.109,.274,-.01,S,0,0,g?-.052:0],[4.972,.477,.279,-.018,S,0,0,g?-.114:0],[4.98,.407,.238,-.018,null,0,0,g?-.114:0]],b,6,!1,(L,A)=>Qt(L*2+A*4.43)*.116*gi(0,1-Ke(A-3.872)*2.3),.849);function D(L,A,O,W,q=.015,Y=b){I((Z,G)=>L(fn*Z,typeof A=="number"?A+G*O:A(fn*Z)+G*O,q),Y,W)}function C(L,A,O){let[W,q,Y]=L;E([W,q,Y-.063],A*.944,A*.947,.095,hn,12,5),E(L,A,A,.045,Xe,12,5),E([W,q,Y+.024],A*.834,A*.83,.037,Ds,12,5),V((Z,G)=>[W+Z,q+G,Y+.064],A*.815),E([W,q,Y+.066],A*.233,A*.239,.022,O)}if(h||u||m)for(let L of[-1,1]){let A=(O,W,q=.038)=>{let Y=3.667+O*1.069,Z=.091*gi(0,(O-.729)/.271)+.107*gi(0,1-9*O);return z(L*(W*(.443+.384*O)+.042+.052*O),Y,q+.026*Qt(un*W)-Z)};R(h?"leather":"silk");for(let O=0;O<6;O++)I((W,q)=>A(W,(O+q)/6),17,h?Ft(L<0?Vr:_,.81+Qt(O*.61)*.32):Ft(S,.782+Qt(O*.61)*.28));for(let O of[.022,.926])I((W,q)=>A(W,O+q*.052,.057),17,h?Ro:v);if(!o&&(I((O,W)=>A(.052+O*.857,.087+W*.029,.059),15,O=>Ft(h?L>0?Xe:Ro:Zg,.74+.26*Qt(O*un))),h&&L===1)){let O=(W,q)=>A(.591+.11*W,.268+.552*q,.078);for(let W=0;W<2;W++)I((q,Y)=>O(.076*Y+.74*q+.182*W,.031+.321*q),4,Ft(Ro,.94))}if(h)for(let O=0;O<3;O++){let W=.151+O*.161;I((q,Y)=>A(W-.066*me(.5*un*q)+Y*.029,q,.061),9,Ft(Ds,1.14)),I((q,Y)=>A(W-.066*me(.5*un*q)+.029+Y*.011,q,.062),9,Ft(Ro,.759)),o||E(A(W+.006,.885,.068),.013,.015,.011,v,5,3)}}if(g){let L=w([[4.903,.506,.351,.009,Ft(T,.71),0,0,-.123],[4.954,.503,.358,.013,T,0,0,-.117],[4.973,.484,.347,.014,v,0,0,-.107],[4.994,.472,.332,.009,Ft(T,1.12),0,0,-.101],[5.006,.453,.326,.003,Ft(T,.57),0,0,-.096],[4.948,.369,.257,-.015,null,0,0,-.092]],b,5,!1,(Z,G)=>-.027*me(Z*4)+.013*me(Z*2)-.089*gi(0,-me(Z)));D(L,4.936,.012,xn,.007);let A=(Z,G,H=0)=>z(-1.243+2.136*Z+.219*G,3.557+1.244*Z+.093*(1-G),.049+.017*Qt(un*G)+H);R("leather");for(let[Z,G,H]of[[0,.076,Qi],[.076,.41,xn],[.41,.924,xn],[.924,1,Qi]])I(($,et)=>A($,Us(Z,G,et)),25,H);if(!o)for(let Z of[.121,.834])for(let G=0;G<17;G++)I((H,$)=>A(.091+.884/17*(G+H*.593),Z+.031*$,.012),1,Ft(v,.91));let O=Z=>A(1,Z),W=Z=>[O(Z),[.535+.166*Z,4.946-.05*Z,.183],[.491+.158*Z,4.976-.034*Z,.117],[.476+.152*Z,4.989-.028*Z,.01],[.449+.154*Z,4.964-.026*Z,-.131],[.387+.162*Z,4.86,-.291],[.308+.142*Z,4.52,-.351],[.265+.13*Z,4.151,-.51]],q=W(0),Y=W(1);for(let Z=1;Z<q.length;Z++)for(let[G,H,$]of[[0,.076,Qi],[.076,.41,xn],[.41,.924,xn],[.924,1,Qi]]){let et=(X,K)=>X===0?O(K):ch(q[X],Y[X],K);i.quad(et(Z-1,G),et(Z,G),et(Z,H),et(Z-1,H),$)}R("metal");for(let Z of[.25,.32,.745,.792])I((G,H)=>A(Z+.016*H,-.092+1.184*G,.011),4,Xe);if(C(z(-.077,4.556,.019),.089,"#478982"),d){let[Z,G,H]=A(.827,.5),$=(et,X,K,nt,ot,rt)=>{let mt=(ct,J)=>[Z+X*me(et)*ct-K*Qt(et)*J,G+X*Qt(et)*ct+K*me(et)*J,H+ot-X*.38*me(et)*ct+nt*ct+.012*(1-Ke(J))];for(let ct of[-1,1]){let J=Ft(rt,ct>0?1:.74);i.quad(mt(0,0),mt(.51,ct),mt(.85,.6*ct),mt(.75,0),J),i.tri(mt(.75,0),mt(.85,.6*ct),mt(1,0),J)}};R("cloth");for(let et of[.298,1.44,3.76,4.73])$(et,.213,.056,.024,.043,"#80a054");for(let et=0;et<6;et++)$(fn*et/6+.25,.135,.053,.046,.058,"#fff1c3");R("metal"),E([Z,G,H+.092],.049,.049,.052,"#e5a52e")}R("leather");for(let Z of[-1,1]){let G=(H,$)=>z(-.077+Z*(.023+.44*H+.022*$),4.556+.288*H+.037*H*H,.021);I(G,12,Po),o||I((H,$)=>z(-.077+Z*(.025+.44*H+.007*$),4.556+.288*H+.037*H*H,.028),12,Xe),I((H,$)=>ch(G(1,$),L(Z*(.697+.033*$),4.953,.009),H),4,Po)}}if(h||u||m||t.rugged){R("silk","chest");let L=h&&!e?"#612f36":T,A=w([[4.49,.448,.396,.043,Ft(L,.39),0,.016,-.031],[4.567,.543,.554,.032,Ft(L,.651),0,.012,-.066],[4.643,.593,.584,.033,Ft(L,1.144),0,.018,-.066],[4.696,.616,.541,.032,Ft(L,.719),0,.017,-.059],[4.725,.628,.513,.031,Ft(L,.53),0,.016,-.057],[4.794,.684,.564,.024,Ft(L,.963),0,.014,-.057],[4.856,.731,.557,.024,Ft(L,1.14),0,.025,-.052],[4.895,.699,.507,.019,Ft(L,.812),0,.015,-.048],[4.934,.664,.459,.012,Ft(L,.492),0,.016,-.044],[5.01,.674,.477,.018,Ft(L,1.067),0,.013,-.038],[5.078,.578,.451,0,Ft(L,1.28),0,.017,-.034],[5.15,.474,.378,0,Ft(L,1.061),0,.014,-.023],[5.192,.326,.318,-.009,Ft(L,.638),0,.01,-.017],[5.209,.158,.152,-.027,Ft(L,.488)]],b,6,!1,(W,q)=>{let Y=Math.max(0,1-(q-4.49)*1.31);return Qt(W+.156)*.144*Y+.106*Qt(W)**4*Y+.043*Qt(W*2-q*4.068)+.026*me(W*3-.387)*Y},.89);if(D(A,W=>4.609+.009*Qt(4*W),.019,e?"#437e7e":Ft(L,1.49),.011),u){R("leather","chest");for(let W of[4.62,4.827]){let q=(Y,Z,G=0)=>A(Y-.5,W+.079*Z+.022*Qt(4*Y),.023+G);I(q,14,Ft(xn,.86));for(let Y of[.045,.843])I((Z,G)=>q(Z,Y+.102*G,.006),14,Qi);R("metal","chest");for(let Y of[-1,1])E(q(.5+Y*.399,.46,.024),.03,.036,.026,Xe);if(!o){for(let Y of[1,-1])I((Z,G)=>q(.5+Y*(.074+.024*G),-.16+Z*1.31,.022),5,Xe);for(let Y of[-.191,1.08])I((Z,G)=>q(.409+.182*Z,Y+G*.116,.022),4,Xe)}R("leather","chest")}}else R("metal","chest"),C(A(-.44,4.669,.031),e?.168:.139,"#6ab5af")}if((e||u)&&!x){R("cloth","cape");let L=(Z,G,H=0)=>[(Z-.5)*((e?1.286:1.227)+.186*G)-.044*G,4.956-.126*(2*Z-1)**2-G*((e?2.093:.992)-.31*Ke(Z-.5)+.103*Qt(Z*9))+.396*gi(0,1-Ke(Z-.5)*9)*G**7,-.325-(e?.923:.456)*G-(u?.05*Ke(Z-.5):0)-.023*G*Qt(Z*33+1.74*G)-.063*Qt(G*un)-(.024+.085*G)*me(Z*un*6+G)-H],A="#ffdc91",O="#fff1ba",W="#c38b44",q="#126d71",Y=[0,.16,.32,.49,.62,.78,.82,.86,.916,.954,.98,1];for(let Z=0;Z<22;Z++)for(let G=1;G<Y.length;G++){let H=(X,K)=>L((Z+X)/22,Y[G-1+K]),$=e?G===9?A:G>9||Z===0||Z===21?Ds:G===8?lh:Ft(q,.594+.665*(G/10)+.243*me(.822*Z+Y[G])):Z===0||Z===21?S:G===9?v:G>9?Ds:Ft(T,.54+.43*(G/10)+.12*me(.822*Z)),et=(X,K)=>Ft($,.953-.127*(G===1)+.185*me(.863*(X+Z)+.6*Y[G-1+K]));i.quad(H(0,0),H(0,1),H(1,1),H(1,0),[et(0,0),et(0,1),et(1,1),et(1,0)])}if(e){R("silk","cape");let Z=(G,H,$=.018)=>L(.5+G*.722,.439-H*.521,$);for(let[G,H,$]of[[.356,.029,A],[.316,.013,W]])I((et,X)=>Z(Qt(fn*et)*(G+X*H),me(fn*et)*(G+X*H)),56,$);for(let G=0;G<8;G++){let H=G*un/4,$=G%2?.313:.508,et=(X,K)=>Z($*X*Qt(H)+me(H)*K*.094,$*X*me(H)-Qt(H)*K*.094,.028);for(let X of[-1,1])I((K,nt)=>et(K,X*nt*(1-K)),11,X===1?O:W)}for(let G=0;G<10;G++){let H=G*fn/10,$=H+fn/10,et=X=>Z(.082*Qt(X),.082*me(X),.047);i.tri(Z(0,0,.064),et(H),et($),G<4?"#7dc2ac":"#214051")}for(let G of[-1,1]){let H=($,et,X=.016)=>L(.5+G*(.451-$),et,X);I(($,et)=>H(et*.011,.091+.84*$),19,W);for(let[$,et]of[[.083,.797],[.189,.854]]){let X=(K,nt)=>H($+K,et+nt,.024);i.tri(X(0,-.094),X(-.051,0),X(0,.063),A),i.tri(X(0,-.094),X(.051,0),X(0,.063),W)}}}}R("leather");let F=w([[3.077,.638,.452,-.017,Po,0,0,-.026],[3.15,.653,.457,-.011,Ft(xn,.81),0,.007,-.018],[3.237,.638,.461,-.009,xn,0,.012,.037],[3.342,.607,.418,-.01,hn,0,.007,.017],[3.471,P+.078,.398,-.004,Po,0,.008,.006],[3.564,P+.086,.391,-.009,xn],[3.663,P+.074,.394,-.018,hn,0,.011,.007],[3.703,P+.062,.381,-.012,hn],[3.761,P-.024,.33,-.021]],b,5,!1,null,.744);D(F,L=>3.224-.05*Qt(L),.014,Ft(Qi,.923),.017),D(F,L=>3.337+.085*Qt(L),.176,xn,.028);for(let L of[3.352,3.479])D(F,A=>L+.085*Qt(A),.012,Qi,.038);R("metal");let N=(L,A)=>F(L,3.431+A+.081*L,.061);for(let L of[-1,1]){R("leather");for(let A of[.354,1.322])I((O,W)=>F(L*(A+W*.093),3.266+.297*O+.063*L,.049),6,A>1?xn:hn);R("metal"),I((A,O)=>N(L*(.237+.056*O),-.134+A*.268),6,Xe),I((A,O)=>N((A-.5)*.585,L*(.096+.035*O)),7,Ft(Xe,L===1?1.19:.87));for(let A=0;A<3;A++)E(N(L*(.453+.211*A),0),.024,.026,.02,A===1?Po:Xe,6,4)}if(I((L,A)=>N(-.24+.282*L,A*.037),4,il),e||u||p){R("leather");let L=u?1:-1,A=(O,W,q=0)=>{let Y=2.944+W*.575+.044*O**4*(1-W),Z=L*(.789+.297*O+.039*(1-W)),G=q+.126+.038*Qt(W*un)-.044*O**4-.039*(.5-W)**2;return[(.663+G)*Qt(Z),Y+.041*O,(.473+G)*me(Z)+.037]};for(let O of[-1,1])I((W,q)=>A(O,W,-q*.169),7,O<0?hn:xn),I((W,q)=>A(2*W-1,(1+O)*.5,-q*.169),7,xn);for(let O=-4;O<4;O++){let W=(Y,Z)=>A((O+Z)/4,Y),q=(Y,Z,G=0)=>{let H=(O+Z)/4;return A(H,.517+.124*H*H+.489*Y*(1-.251*H*H),.037-.031*Y+G)};I(W,7,Ft(xn,1-.047*Ke(O+.5))),I(q,5,Ft(Qi,1-.071*Ke(O+.5))),I((Y,Z)=>q(.069*Y,Z,.006),2,hn)}I((O,W)=>A(1.007,.118+.69*W,.011-O*.14),6,Ft(hn,.91));for(let O of[-.78,.78])I((W,q)=>A(O+q*.034,.055+W*.564,.012),7,hn);if(!o)for(let O=0;O<16;O++)I((W,q)=>{let Y=(O+W*.616)/8-1;return A(Y,.593+.107*Y*Y+.014*q,.043)},1,Ft(v,.893));I((O,W)=>A((W-.5)*.473,.263+O*.577,.043),6,hn),I((O,W)=>A((W-.5)*.421,.257+O*.133,.053),3,Qi),R("metal"),E(A(0,.43,.056),.044,.049,.033,Xe)}for(let L of[-1,1]){let A=L>0?"+":"-",O="leg"+A,W="arm"+A,q="hand"+A;R("suede",O);let Y=g||t.rugged,Z=g?"#613a2d":t.draped?"#544352":"#292637",G=Y?.246:.206,H=Y?.277:.226,$=w([[.908,.153,.144,.004,nl,.36*L],[1.117,.162,.181,.009,Z,.36*L,.014],[1.301,.171,.185,.03,Ft(Z,.61),.351*L,.006],[1.363,.198,.242,.051,Z,.354*L,.021,.021],[1.435,.198,.227,.055,Ft(Z,.76),.351*L,.016,-.021],[1.492,G*.944,H,.056,Z,.35*L,.022,.013],[1.54,G*.937,H*.818,.087,Ft(Z,.81),.353*L,.016,.029],[1.637,G,H,.07,Ft(Z,1.2),.35*L,.018,.022],[1.812,G,H,.055,Ft(Z,.87),.35*L,.017,-.042],[1.868,G-.009,H,.045,Ft(Z,.842),.346*L,.016,-.044],[1.935,G+.023,H+.019,.041,Z,.347*L,.021,-.054],[1.979,G+.011,H+.025,.041,Ft(Z,.89),.352*L,.013,-.063],[2.096,G+.027,H+.051,.027,Ft(Z,1.17),.354*L,.013],[2.356,G+.046,H+.068,-.009,Z,.35*L,.017],[2.71,Y?.316:.282,Y?.339:.295,-.012,Ft(Z,.78),.334*L,.021],[2.917,.264,.307,-.012,Ft(Z,.62),.299*L,.013],[3.055,.23,.283,-.011,Z,.293*L,.007],[3.184,.234,.296,-.009,Z,.265*L],[3.259,.13,.179,0,null,.225*L]],M,5,Y,(yt,ft)=>(h?.049:.114)*Qt(yt*L+ft*5)*gi(0,1-Ke(ft-1.884)*2.46),.855);R(e?"suede":"cloth",O);let et=h?-.693:g?-.884:-.727,X=u?1.577:h?2.278:g?2.529:m?2.108:2.47,K=(yt,ft,St=0)=>{let Ct=Us(et+.037*ft**2,4.211-.081*ft,yt),Ut=(e?.466:u?.203:.109)*yt+.055*Qt(7*yt+.795*L),Pt=(h||u?.062:.048)*L*me(yt*un*1.68),It=Us(3.291,X-Ut+Pt+.069*Qt(11*yt+.143*L)-.081*Ke(Qt(8*yt-.913)),ft),bt=$(L*Ct,It,St+.076+(g?.082:u?.123:.147)*ft*ft+.022*Qt(yt*32));bt[0]+=L*(.021*ft*ft+.026*Qt(yt*19)*ft),bt[2]+=.031*ft*Qt(yt*28+.3*ft);let Rt=rr(1,gi(0,(It-3.077)/.194)),at=L*(.033+(.619-.107*Rt)*Qt(yt*un)),Lt=(.443-.098*Rt)*me(yt*un),Q=gi(0,rr(1,(It-2.664)*2.4)),st=rr(1,Ke(.5-yt)*2)**3,ht=Q+(1-Q)*st*gi(0,rr(1,(It-2.476)*3.01));return[Us(bt[0],at,ht),It,Us(bt[2],Lt+Math.sign(Lt)*St,ht)]},nt=e?22:o?9:16,ot=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let yt=0;yt<nt;yt++)for(let ft=1;ft<ot.length;ft++){let St=(Pt,It)=>K((yt+Pt)/nt,ot[ft-1+It]),Ct=ft===7?h||u?v:Ft(S,.71):ft===8?T:yt<nt*.26&&h?lh:yt<nt*.18&&u?T:S,Ut=(Pt,It)=>{let bt=ot[ft-1+It],Rt=(yt+Pt)/nt*31+1.4*bt;return Ft(Ct,.591+.413*Qt(1.73*bt)+.162*me(Rt)+.123*Qt(2.13*Rt))};i.quad(St(0,0),St(0,1),St(1,1),St(1,0),[Ut(0,0),Ut(0,1),Ut(1,1),Ut(1,0)])}if(h||u){for(let yt of[.018,.043,.969])I((ft,St)=>K(yt+.01*St,ft,.022),14,v);if(!o)for(let yt of[.065,.895]){let ft=(St,Ct,Ut=.024)=>K(yt+St,.748+Ct,Ut);i.tri(ft(0,-.112),ft(.037,0),ft(0,.078),il),i.tri(ft(0,-.112),ft(-.037,0),ft(0,.078),v)}for(let yt=1;yt<nt;yt++){let ft=yt/nt;i.tri(K(ft-.026,.856,.022),K(ft,.808,.023),K(ft+.026,.856,.022),v)}}let rt=h?"#3e2827":g?"#66432e":"#473134",mt=g?"#835737":"#704335";R("leather",O);let ct=L*.36,J=w([[.007,0,0,.129,nl,ct],[.005,.162,.318,.134,nl,ct+L*.011],[.051,.177,.343,.143,nl,ct+L*.012],[.088,.179,.349,.15,Ft(rt,1.35),ct+L*.011],[.117,.175,.345,.146,rt,ct+L*.011],[.173,.17,.332,.138,rt,ct+L*.017],[.225,.161,.28,.097,rt,ct+L*.013],[.252,.16,.241,.062,Ft(rt,.81),ct+L*.006],[.339,.151,.181,.002,rt,ct,.007,.015],[.411,.176,.194,.006,Ft(rt,.68),ct,.016,.018],[.487,.154,.166,-.013,rt,ct,.008,.008],[.622,.16,.162,-.026,rt,ct],[.907,.199,.207,-.021,rt,ct],[1.08,.212,.219,-.009,Ft(rt,.82),ct],[1.182,.218,.228,.007,rt,ct],[1.239,.148,.157,.019,null,ct]],M,5),j=g?Qi:xn,lt=w([[.862,.194,.196,-.018,hn,ct],[.893,.234,.231,-.015,Ft(j,.72),ct,.009,-.044],[1.003,.266,.257,-.011,j,ct,.013,-.029],[1.114,.239,.251,.012,Ft(j,.86),ct,.006,.039],[1.233,.269,.282,.023,j,ct,.018,.036],[1.326,.251,.27,.036,hn,ct,.003,.062],[1.343,.146,.139,.019,null,ct]],M,5,!1,(yt,ft)=>.102*Qt(yt*L-.48)*(.721+.167*me(ft*6.51)));if(D(lt,1.274,.018,g?xn:Xe,.017,M),!g){I((yt,ft)=>J(-.288+ft*.576,.298+.565*yt,.012),8,hn),I((yt,ft)=>J((yt-.5)*2.953,.168+.072*me((yt-.5)*3.1)+.014*ft,.012),14,Ft(Qi,.972));for(let yt=0;yt<4;yt++)for(let ft of[-1,1])I((St,Ct)=>J(ft*(St-.5)*1.19,.448+.112*yt+.093*St+.029*Ct,.036),7,mt),E(J(ft*.584,.477+.109*yt,.033),.015,.021,.018,Xe,5,3)}if(D(lt,yt=>1.068+.054*Qt(yt),.067,hn,.022,M),g)for(let yt=0;yt<4;yt++)D(J,ft=>.498+yt*.091+.059*Qt(ft+un*yt),.051,mt,.019+.009*(yt%2),M);if(D(J,yt=>.272+.041*me(yt-L*.741),.046,hn,.019,M),E(J(L*1.027,.339,.033),.032,.033,.039,Xe),R("metal",O),E(lt(L*1.19,1.173,.031),.021,.051,.047,Xe),h){let yt=(ft,St,Ct=0)=>{let Ut=$(1.213*ft,1.324+.524*St-.128*(1-Ke(ft))*(1-St)-.073*Ke(ft)*St,Ct+.038+.046*(1-Ke(ft))-.017*St);return Ut[2]=.057+(.32+.031*Qt(St*un)+Ct)*(1-.619*Ke(ft)),Ut};for(let ft=-4;ft<4;ft++){I((St,Ct)=>yt((ft+Ct)/4,St),9,Ke(ft+.5)>3?Ro:Vr);for(let St of[.042,.905])I((Ct,Ut)=>yt((ft+Ut)/4,St+.052*Ct,.013),2,Xe)}for(let ft of[-1,1])i.tri(yt(ft*.263,.631,.022),yt(0,.881,.022),yt(0,.431,.022),ft<0?v:il),E(yt(ft*.777,.511,.02),.018,.021,.016,Xe,6,4)}let xt=g?r:u?S:h?Ft(Vr,.76):T,vt=p&&g?null:xt;R(g?"skin":"cloth",W);let gt=w([[3.612,.143,.153,.012,xt,L*1.003],[3.756,.174,.173,-.024,xt,L*.973],[3.842,.166,.189,-.068,xt,L*.955],[3.946,.169,.159,-.041,xt,L*.947,.009],[4.059,g?.209:.184,g?.223:.21,-.019,xt,L*.917,.009],[4.247,g?.229:.22,g?.254:.242,-.015,xt,L*.889,.009],[4.389,.207,.218,-.033,xt,L*.849,.008],[4.542,.249,.262,-.029,vt,L*.821],[4.702,.277,.292,-.013,vt,L*.787],[4.816,.244,.257,-.01,vt,L*.753],[4.896,.156,.171,-.03,vt,L*.707],[4.91,.04,.034,-.02,null,L*.674]],M,5);if(p||!g){R("cloth",W);let yt=g?4.344:3.892,ft=u?T:S,St=[[0,.008,T],[.031,.054,v],[.074,.067,ft],[.153,.079,ft],[.173,.026,Ft(ft,.61)],[.224,.054,ft],[.316,.036,ft],[.407,.047,ft],[.485,.051,ft],[.536,.045,ft],[.571,.028,ft]];for(let Ct=1;Ct<St.length;Ct++)I((Ut,Pt)=>{let[It,bt]=St[Ct-1+Pt],Rt=gi(0,-Qt(Ut*fn)*L),at=bt*(.95-.61*Rt)+.01*Qt(18*Ut);return gt(Ut*fn,rr(4.902,yt+It*(g?1.018:1)+.036*me(fn*Ut)+.042*Qt(Ut*fn*L+7*It)),at)},M,St[Ct-1][2]);if(g){let Ct=Ut=>gt(Ut*fn,rr(4.902,yt+.581278+.036*me(fn*Ut)+.042*Qt(Ut*fn*L+3.997)),.028*(.95-.61*gi(0,-Qt(fn*Ut)*L))+.01*Qt(18*Ut));I((Ut,Pt)=>Pt?[L*.641,4.954,-.019]:Ct(Ut),M,S)}}if(h||u){let yt=u?.342:L===1?.354:.319,ft=u?4.247:L===1?4.351:4.503,St=u?5.019:L===1?5.054:5.012;R(u?"silk":"suede",u?W:"pauldron"+A);let Ct=u?T:Ds,Ut=w([[ft-.03,.224,.257,-.022,Ds,L*.856,.008,.047],[ft,yt+.051,yt+.054,-.023,Ct,L*.857,.009,.042],[ft+.066,yt+.038,yt+.045,-.02,v,L*.858,.009,.041],[ft+.104,yt+.029,yt+.037,-.02,Ct,L*.833,.009,.032],[St-.249,yt+.056,yt+.051,-.017,Ft(Ct,1.19),L*.782,.006,.036],[St-.129,yt,yt+.018,-.022,u?T:Vr,L*.726,.014,.026],[St-.056,yt*.887,yt*.731,-.014,Ct,L*.653,.016,.013],[St,.238,.226,-.01,Ct,L*.588],[St-.032,.008,.006,-.013,null,L*.558]],M,6,!1,(Pt,It)=>((u?.143:.102)*me(Pt+L*1.02)+.04*me(Pt*2-L*.35))*gi(0,1-(It-ft)*1.811));if(u){D(Ut,ft+.152,.03,v,.02,M);for(let Pt=0;Pt<M;Pt++){let It=fn*Pt/M,bt=(Rt,at)=>Ut(It+fn*Rt/M,ft+at,.03);i.tri(bt(-.357,.167),bt(0,.229),bt(.357,.167),v)}}else{R("suede","pauldron"+A);let Pt=(It,bt,Rt=0)=>{let at=2*It-1;return Ut(L*(1.143+1.596*at),Us(ft+.159+.112*Ke(at),St-.074-.086*at*at,bt),.048+Rt+.048*(1-Ke(at)))};for(let It of[0,1])I((bt,Rt)=>Pt(bt,It,-.113*Rt),18,It?Ds:hn),I((bt,Rt)=>Pt(It,bt,-.061*Rt),4,Ds);for(let It=0;It<5;It++)I((bt,Rt)=>Pt(bt,(It+Rt)/5),18,Ft(Vr,.743+It*.109));if(I((It,bt)=>Pt(It,.822+.146*bt,.006),18,Ft(Ro,1.25)),R("metal","pauldron"+A),I((It,bt)=>Pt(It,.09*bt,.013),18,Ft(v,.752)),o||I((It,bt)=>Pt(It,.753+.026*bt,.012),18,Ft(Xe,.795)),e&&L===1)for(let It=0;It<3;It++){let bt=.246+.064*It,Rt=(at,Lt)=>Pt(bt+.029*at,.37+Lt*.137,.014);i.tri(Rt(-1,0),Rt(0,1),Rt(0,-1),v),i.tri(Rt(1,0),Rt(0,1),Rt(0,-1),Xe)}for(let It=0;It<3;It++)E(Ut((.181+.766*It)*L,ft+.109,.011),.028,.031,.026,Xe,6,3)}}let Dt=h?hn:r;R("leather",W);let wt=w([[2.996,.117,.148,.126,Po,L*1.035],[3.052,.136,.159,.107,xn,L*1.036],[3.191,.156,.163,.089,rt,L*1.033,.012,.011],[3.257,.159,.164,.061,xn,L*1.031,.01,-.013],[3.432,.19,.198,.033,rt,L*1.012,.006,.023],[3.569,.21,.209,.013,xn,L*.995,.012,.052],[3.662,.209,.213,-.007,hn,L*.992,.003,.041],[3.713,.148,.136,-.01,null,L*.99]],M,5);if(e||u){R("suede",W);let yt=(ft,St,Ct=0)=>wt(ft+L*.56,3.157+.437*St+.064*Ke(ft),.028+.036*(1-Ke(ft))+Ct);for(let ft=-3;ft<3;ft++)I((St,Ct)=>yt((ft+Ct)*.269,St),5,Ft(e?Vr:T,1-.15*Ke(ft+.5)));for(let ft of[.051,.873])I((St,Ct)=>yt((St-.5)*1.611,ft+.032*Ct,.019),6,v);for(let ft of[-1,1])i.tri(yt(ft*.376,.463,.019),yt(0,.678,.02),yt(0,.183,.014),ft===1?v:Xe);R("leather",W)}for(let yt of[3.098,3.503])D(wt,ft=>yt+.062*me(ft),.074,g?xn:hn,.023,M);for(let yt=0;yt<3;yt++)E(wt(1.247*L,3.178+yt*.171,.014),.024,.028,.028,Xe,6,3);let Nt=h;R(Nt?"leather":"skin",q),w([[2.704,.071,.127,.16,Dt,L*1.035],[2.779,.096,.17,.158,Dt,L*1.055],[2.904,.099,.167,.147,Dt,L*1.055],[2.999,.1,.133,.13,Dt,L*1.041],[3.073,.099,.123,.121,null,L*1.035]],e?10:7),e&&E([L*1.138,2.869,.134],.022,.066,.073,Xe,8,3),R(!Nt||e?"skin":"leather","fingers"+A);for(let yt=0;yt<4;yt++){let ft=.274-.079*yt,St=2.473+.029*Ke(yt-1)+.023*(yt===3),Ct=e?r:Nt?hn:r;w([[St,.007,.008,ft+.014,Ct,L*.928],[St+.031,.029,.03,ft+.014,Ct,L*.946],[St+.101,.032,.034,ft+.014,Ft(Ct,.87),L*1.009],[2.717,.04,.04,ft,Nt?hn:Ct,L*1.048],[2.775,.029,.031,ft-.005,null,L*1.049]],e?7:5)}R(Nt?"leather":"skin",q),w([[2.636,.01,.012,.309,Dt,L*.922],[2.729,.045,.043,.322,Dt,L*.935],[2.824,.057,.051,.302,Dt,L*.973],[2.936,.051,.065,.231,null,L*1.033]],e?8:6)}}var{sin:Io,cos:sl,PI:rl,pow:$g,abs:Ta,exp:od,sqrt:hx,min:Qg,max:ad}=Math,ks=(i,t,e)=>new Tt(i).lerp(new Tt(t),e);function fh(i){let{hero:t,female:e,job:n,seed:s,youth:r,elder:a}=i,o=!e&&!r,l=(e?.961:t?1.005:1.003+.014*(s%6))*(r?1.018:1),c=o&&(t||a||n!=="gardener"&&s%4===2),h=!t&&["human","dwarf","giant","broad","slender","reach","stride"].includes(i.kind)&&(n==="trader"&&e||n==="scholar"||i.rugged&&s%2===0),u=t||s%2===1?1:-1,f=e?157:t?155:152+(s%4-2)*3;return{square:o,width:l,beard:c,hood:h,side:u,eye:f}}function Kg(i,t){let{skin:e,hair:n,iris:s,female:r,youth:a,elder:o,hero:l,seed:c}=i,{beard:h,hood:u,eye:f}=t,d=document.createElement("canvas"),p=l?768:i.plain?192:448;d.width=p,d.height=p*2;let g=d.getContext("2d"),x=(U,k,B)=>"#"+ks(U,k,B).getHexString(),m=(U,k)=>"#"+new Tt(U).multiplyScalar(k).getHexString(),_=x(e,"#fff0c9",.26),T=x(e,"#ffe8bd",.17),v=x(e,"#a73d31",.54),S=m(x(e,"#662e39",.51),.59),b=x(e,"#b14b3e",.37),M=m(x(S,"#281824",.57),.59),R=x("#190f19",n,.043),w=m(x("#26161a",n,o?.45:.36),.59),E=(U,k,B=1)=>{g.globalAlpha=B,g.fillStyle=U,g.fill(new Path2D(k)),g.globalAlpha=1},I=(U,k,B,z,D,C=1)=>{g.fillStyle=U,g.globalAlpha=C,g.beginPath(),g.ellipse(k,B,z,D,0,0,2*rl),g.fill(),g.globalAlpha=1};function V(U,k,B,z,D,C=1,F=0){g.save(),g.translate(k,B),g.rotate(F),g.scale(z,D);let N=g.createRadialGradient(0,0,0,0,0,1);N.addColorStop(0,U),N.addColorStop(1,U+"00"),g.fillStyle=N,g.globalAlpha=C,g.fillRect(-1,-1,2,2),g.restore()}function y(U,k,...B){let z=g.createLinearGradient(0,U,0,k);return B.forEach((D,C)=>z.addColorStop(C/(B.length-1),D)),z}for(let U of[0,1]){g.setTransform(p/1e3,0,0,p/1e3,p*.5,U*p),g.fillStyle=y(93,995,S,e,e,b,e,m(e,.66)),g.fillRect(-500,0,1e3,1e3),V(T,-10,380,306,218,.61),V(S,0,269,399,138,u?.76:.25);for(let B of[-1,1]){let D=function(){return y(-24,30,x(w,n,.21),w,R)};if(g.save(),g.scale(B,1),E(S,"M249 355 L420 398 L425 900 L266 980 L206 883 L258 808 L226 719 L303 655 L318 567 L261 481Z",.36),E(_,"M57 584 L212 560 L292 559 L307 624 L216 662 L142 677 Z",.18),E(v,"M166 722 L294 630 L335 612 L312 662 L239 707 L215 833 Z",.142),V(v,226,645,163,106,.32,-.28),V(T,242,605,83,49,.461,-.25),V(S,180,521,147,95,.72,-.19),V(M,119,505,91,72,.57,-.37),E(S,"M42 424 L81 457 L283 408 L319 463 L249 515 L150 529 L74 515 L53 598 L21 610 Z",.24),E(T,"M91 412 L257 385 L268 407 L151 437 L73 449Z",.33),E(S,"M48 540 L73 611 L80 688 L49 714 L20 689Z",.24),E(v,"M77 690 Q131 725 157 798 L131 762Z",r?.083:.22),V(M,124,800,16,9,.31),g.save(),g.translate(f,520+(o?7:0)),g.scale(r?1.02:1,a?1.24:r?1.16:o?.81:1),g.rotate(r?-.112:l?-.084:.037*Io(c*12)),E(M,"M-93 2 Q-100 -34 -76 -43 Q-30 -58 70 -48 L94 -19 Q39 -48 -34 -36 Z",.51),U)E(R,"M-81 6 Q11 23 87 -10 Q36 43 -81 6"),E(x(b,T,.47),"M-66 -18 Q-31 -38 63 -21 Q21 0 -55 0Z",.68);else{let C="M-81 13 Q-63 -28 -1 -29 Q32 -32 79 -12 Q48 32 -3 31 Q-54 27 -81 13Z";g.save(),g.clip(new Path2D(C)),g.fillStyle=y(-33,31,"#694438","#cead91","#fff1d6","#e0b89c"),g.fillRect(-102,-50,204,100),g.translate(-4,l?-2:3),I("#201724",0,0,35,39),I(y(-32,33,"#120f1e","#15121a",s,x(s,"#f2ca78",.56)),0,0,29,33),I("#120e17",0,-2,16,20);for(let F=0;F<8;F++)I("#ffe8ad",21*sl(.5+F*.31),26*Io(.5+F*.31),1.1,2.1,.31);I("#fff5d7",-11*B,-7,5.7,5.7),I("#ffe8b3",13*B,9,2,2,.73),g.restore(),E(R,r?"M-88 16 Q-50 -55 57 -29 L97 -30 L73 -10 Q25 -30 -24 -22 Q-65 -17 -88 16":"M-85 15 Q-55 -41 14 -34 L95 -20 L67 -5 Q27 -30 -24 -23 Q-57 -20 -85 15"),E(M,"M-78 13 Q-4 53 79 -12 Q61 18 34 27 Q-39 46 -78 13",.83)}E(S,"M-80 23 Q-33 57 40 38 L9 51 Q-47 55 -80 23",.72),E(_,"M-45 36 L15 39 L50 29 Q22 56 -45 36",.49),(o||!r&&c%3===0)&&E(S,"M51 31 L119 5 L85 24 L121 27 L73 32 L103 44Z",.71),g.restore();let z=r?.045:l?-.112:i.job==="gardener"?.076:.052;g.translate(149,l?r?439:453:r?437:438+(B===1?9:-3)),g.rotate(z+(l?.032*B:.073*B)),g.scale(r?.907:.98,r?.64:l?1:.96),E(D(),"M-113 -6 Q-60 -13 16 -26 L78 -26 L137 17 L64 1 L-76 28 L-102 27 L-98 17Z"),E(w,"M-108 2 L-60 13 L64 -18 L115 12 L63 3 L-92 33Z"),g.restore()}V(T,-7,598,29,101,.67),E(b,"M-52 665 L-14 647 L51 653 L80 690 L41 719 L10 732 L-26 722 L-75 696Z",.69),E(S,"M-81 692 L-32 676 L17 684 L63 677 L77 692 L14 719 L-13 719Z",.82),E(M,"M-69 696 Q-55 678 -22 703 L-51 697 Z M23 704 Q58 681 72 696 L55 695Z"),V("#ffe4b1",-15,659,38,12,.67),E(S,"M-24 714 L15 719 L15 742 L-3 754 L-16 741Z",.41),g.save(),g.translate(0,793),g.scale(r?.8:h?1:.92,1),g.rotate(l?-.039:r?-.016:.018);let k=x(v,"#762838",r?.55:.32);if(E(k,"M-139 1 L-55 -19 L-18 -23 L0 -17 L24 -23 L73 -16 L133 -4 L34 11 L-50 9 Z",.84),E(x(k,e,.4),"M-111 6 L-47 9 L33 8 L106 1 L53 33 L-43 34Z"),r||i.job==="gardener"?(E("#4b1e25","M-143 -7 Q-64 4 -10 -3 Q74 1 148 -17 Q122 3 7 10 Q-97 11 -143 -7"),V(M,132,-12,21,9,.37,-.35),V(M,-128,-5,18,9,.37,.62)):E("#4a2021","M-145 -5 L-108 0 L-43 -3 L-3 1 L33 -4 L103 -3 L148 -13 L115 1 L42 8 L-6 13 L-47 7 L-125 8Z"),V("#ffce9e",-8,21,59,7,.59),g.restore(),V(M,0,850,98,21,.57),V(T,-9,908,126,66,.57),h||!r&&!a){E(w,"M-460 493 L-305 577 L-275 690 L-153 789 L-146 850 L-42 879 L-24 853 L18 853 L44 874 L135 851 L165 784 L274 700 L307 593 L426 535 L485 1010 L-464 1010Z",h?.83:l?.23:.097);for(let z=0;z<475;z++){let D=333*Io(491.14*z),C=696+292*Ta(sl(38.63*z+c));C>878-.42*Ta(D)&&Ta(D)<288&&I(M,D,C,1.2,3.7,.26)}}if(r){for(let B=0;B<19;B++){let z=(141+92*sl(B*114))*(B%2?1:-1),D=638+Io(B*24.4)*23;I(S,z,D,3.1,2.8,.33)}l&&I(M,-173,730,6.2,6.1,.73)}l&&(E(S,"M-203 367 L-164 486 L-173 487Z",.84),E(T,"M-212 352 L-193 399 L-172 486 L-187 453Z",.74))}let P=new Ei(d);return P.colorSpace=Rn,P.anisotropy=4,P}function cd(i,t){let e=fh(t),{width:n,square:s,eye:r}=e,a=[[0,1,11,-7,0],[26,141,105,-218,0],[109,273,239,-367,0],[218,338,344,-448,0],[303,364,388,-462,0],[379,362,393,-465,0],[421,366,397,-462,0],[453,364,409,-456,0],[481,362,395,-449,11],[503,356,382,-433,18],[523,354,378,-417,29],[546,353,381,-405,43],[571,357,390,-397,52],[607,362,397,-378,76],[633,359,397,-357,94],[655,354,392,-338,109],[673,349,388,-314,111],[689,348,382,-299,89],[708,345,379,-283,44],[723,339,381,-265,19],[744,333,389,-235,6],[774,325,392,-203,0],[789,322,396,-191,0],[799,320,390,-181,0],[817,317,394,-159,0],[845,304,375,-124,0],[875,288,379,-76,0],[918,242,389,-7,0],[966,168,373,108,0],[990,107,346,182,0],[1e3,1,264,257,0]],o={571:[357,388,-397],607:[361,391,-378],633:[360,390,-357],655:[356,388,-336],673:[352,386,-318],689:[348,384,-301],708:[343,382,-281],723:[339,381,-265],744:[333,380,-241],774:[323,379,-206],789:[317,378,-187],799:[312,377,-174],817:[302,375,-149],845:[281,372,-106],875:[252,369,-54],918:[197,362,23],966:[131,344,116],990:[81,316,193]},l=([u,f,d,p,g],x)=>{let m=rl*(2*x-1),_=Math.sign(m)*rl*$g(Ta(m)/rl,1.38),T=Qg(1,ad(0,(u-620)/350));!e.beard&&u>570&&u<1e3&&o[u]&&([f,d,p]=o[u]);let v=f*(1+T*(s?e.beard?.021:.029:t.hero?-.222:-.265))*Io(_)*n,S=Ta(v),b=6.225-915e-6*u+(s?0:.062*T**1.19),M=sl(_),w=(d+p)*.5+(d-p)*M*.5;if(M>0){let E=(V,y,P,U)=>od(-(((S-V)/P)**2+((u-y)/U)**2)),I=1-od(-((M/.47)**2));w+=I*(s?42:26)*Io(_)**2,w+=g*(s?t.job==="gardener"?.76:1:.684)*ad(0,1-(S/(u<648?58:t.job==="gardener"?91:72))**1.42),w+=(s?34:23)*E(61,685,20,24)-14*E(45,697,16,10),w+=(s?23:11)*E(r,450,104,34)-29*E(r,515,101,53),w+=19*E(r,522,69,26)+14*E(226,586,112,81)-8*E(219,733,69,130),w+=(s?13:9)*E(26,771,92,37)+11*E(28,811,86,18),w-=6*E(36,795,93,9),w+=12*E(0,914,101,53)-8*E(0,851,81,24)}return[v*915e-6,b,w*915e-6,.5+(M>0?v:v<0?-449:449)*.001,1-u*.001]},c=t.hero?80:t.plain?28:52;i.part("face","head");let h;for(let u of a){let f=Array.from({length:c+1},(d,p)=>l(u,p/c));if(h)for(let d=0;d<c;d++)i.quad(h[d],f[d],f[d+1],h[d+1],"#ffffff");h=f}return Kg(t,e)}var{PI:Dn,sin:Jt,cos:Ae,abs:Ki,sqrt:t6,max:Ns,min:hh}=Math,qe=2*Dn,Lo="#c08a4a",ld="#f3d594";function xi(i,t){return new Tt(i).multiplyScalar(t)}function uh(i,t,e,n,s){let r=1-s;return i.map((a,o)=>r**3*a+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function fd(i,t){let{hero:e,skin:n,hair:s,female:r,elder:a,seed:o,job:l,east:c}=t,{width:h,side:u,beard:f,hood:d}=fh(t),p=d&&r,g=p?"#c3b7a7":a?"#958c83":e?r?"#54242c":"#753824":ks(s,"#46201b",.26),x=ks(g,"#140f1c",p?.34:.45),m=ks(g,p?"#fff5ea":e?r?"#b36140":"#e89250":"#bb794f",p?.82:e?.389:.224),_=V=>i.part(V,"head");function T(V,y,P,U){let k;for(let B=0;B<=y;B++){let z=B/y,D=[];for(let C=0;C<=V;C++){let F=C/V;if(D.push([P(F,z),U(F,z)]),k&&C){let N=[k[C-1],k[C],D[C],D[C-1]];i.quad(...N.map(L=>L[0]),N.map(L=>L[1]))}}k=D}}let v=(V,y,P,U,k,B,z,D=12,C=7)=>T(D,C,(F,N)=>[V+U*Jt(Dn*N)*Jt(qe*F),y-k*Ae(Dn*N),P+B*Jt(Dn*N)*Ae(qe*F)],(F,N)=>xi(z,.55+.65*N));function S(V,y,P,U=10,k=5){let B,z;for(let D=0;D<=U;D++){let C=D/U,F=new it(...V(C)),N=typeof y=="function"?y(C):y,L=new it(...V(C+1e-4)).sub(new it(...V(C-1e-4))).normalize();z||(z=Ki(L.y)<.93?new it(0,1,0):new it(1,0,0));let A=L.clone().cross(z).normalize();z=A.clone().cross(L).normalize();let O=Array.from({length:k},(W,q)=>F.clone().addScaledVector(A,N*Ae(q*qe/k)).addScaledVector(z,N*Jt(q*qe/k)).toArray());if(B)for(let W=0;W<k;W++){let q=(W+1)%k;i.quad(B[W],O[W],O[q],B[q],P)}B=O}}let b=[[-1,-.06,.48],[-.76,.47,.66],[-.46,.76,.96],[-.35,.83,.82],[-.17,.914,1],[.04,1.02,1.04],[.38,.688,.81],[.84,.27,.61],[1,-.12,.52],[.16,-.73,.37]],M=[[-1,-.06,.53],[-.67,.62,.78],[-.28,.91,1.03],[.038,1,.89],[.52,.6,.7],[1,-.13,.54],[.05,-.77,.41]],R=[[-1,-.05,.55],[-.23,.97,1.02],[.59,.51,.78],[1,-.08,.53],[0,-.75,.44]];function w(V,y,P,U,k,B,z=x,D=.54,C=0,F=0){let N=Z=>uh(V,y,P,U,Z),L=t.plain||k<.036?R:F&&e?b:M,A=L.length,O=t.plain?4:F?e?11:8:k<.04?5:e?8:6,W=[],q=new it(...B).normalize(),Y=null;for(let Z=0;Z<=O;Z++){let G=Z/O,H=new it(...N(G+1e-4)).sub(new it(...N(G-1e-4))).normalize(),$=q.clone().cross(H).normalize();Y&&(Y.dot($)<0&&$.negate(),$.lerp(Y,.58).addScaledVector(H,-.58*Y.dot(H)).normalize()),Y=$;let et=$.clone().applyAxisAngle(H,C*(G-.31)),X=H.clone().cross(et).normalize(),K=k*(.36+.867*Jt(Dn*(.174+.826*G)))*(1-G**2.04)*hh(1,.17+5*G);W.push([new it(...N(G)),et,X,K])}T(A,O,(Z,G)=>{let[H,$,et,X]=W[Math.round(G*O)],[K,nt]=L[Math.round(Z*A)%A];return H.clone().addScaledVector($,X*K).addScaledVector(et,X*D*nt).toArray()},(Z,G)=>{let[H,$,et]=L[Math.round(Z*A)%A],X=Ns(0,$),K=Ns(0,1-Ki((G-.36-.12*H+.046*Jt(V[1]*57))*4.1)),nt=Ki(H+.28)<.2?.21:.035,ot=X*(nt+K*K*.28)*(F?1:.49);return xi(ks(z,m,ot),et*(.58+.644*Jt(Dn*(.086+.91*G))))})}for(let V of[-1,1]){_("skin");let y=V*.327*h;if(v(y,5.697,-.012,.062,.114,.068,ks(n,"#993d2c",.19),9,5),v(y+V*.023,5.708,.03,.032,.071,.025,ks(n,"#6f2827",.53),7,5),S(P=>[y+V*(.015+.026*Jt(P*Dn)),5.782-.117*P,.042+.013*Ae(P*Dn)],P=>.015*(1-.6*P),n,6,4),e&&V===-1||r&&!d||l==="sailor"){_("metal");let P=y+V*.017;v(P,5.613,.028,.02,.021,.026,ld,7,4),S(U=>[P+.033*Ae(U*qe),5.565+.052*Jt(U*qe),.028+.023*Ae(U*qe)],.008,Lo,12,4),e&&v(P,5.478,.028,.021,.048,.019,"#4dc3b5",7,4)}}_("hair");let E=(V,y)=>{let P=V*qe,U=Ae(P),k=1.671-.71*U+.103*Ns(0,1-Ki(U)*2)+.031*Jt(5*P),B=y*k,z=.48+.55*Ns(0,-U),D=.5+.5*Ae(P*17+2.3*y+Jt(7*P+y*5)),C=.5+.5*Jt(Dn*hh(1,y*1.32)),F=d?0:(.031*D+.022)*C*z*Ns(0,1-Ki(y-.54)*3.12);return[(.364*h+F)*Jt(P)*Jt(B),5.771+(.517+F)*Ae(B),-.037+(.471+F)*Ae(P)*Jt(B)]};T(e?48:t.plain||d?22:36,10,E,(V,y)=>xi(x,(1.31-.41*y+.143*Jt(qe*17*V+y*3.1))*(.95+.19*Ae(qe*V))));let I=l==="gardener"||!e&&(c||o%5===0);if(!d&&!(e&&r)){for(let y of[-1,1]){w([y*.265,6.039,.198],[y*.353,5.957,.146],[y*.347,5.765,.148],[y*.289,5.664,.178],.078,[y,0,.47],x,.45,-y*.49),w([y*.257,5.982,.211],[y*.346,5.892,.203],[y*.316,5.831,.178],[y*.303,5.732,.217],.036,[y,0,.47],g,.58,-y*.38);for(let P=0;P<3;P++){let U=5.94+P*.077;w([y*(.267-P*.038),U+.01,.212],[y*.458,U+.079,.047],[y*.399,U+.021,-.218],[y*(.215-P*.065),U-.182,-.379],.088,[y,.23,0],P===2?g:x,.49,.39*y,P===2)}for(let P=0;P<4;P++){let U=.134+P*.286,k=Jt(U),B=Ae(U),z=y*k,D=.037*Jt(13*U+y),C=.043*Ae(17*U-y);e?(w([z*.327,5.757,-.396*B],[z*.434,5.604,-.519*B],[z*.264+C,5.481,-.376*B],[z*.266-.039,5.366+.035*P+D,-.286*B],.083,[z,0,-B],x,.328,.525*y),w([z*.244,6.172,-.231*B],[z*.457+C,6.015,-.548*B],[z*.446,5.793+D,-.578*B],[z*.291+.067,5.654+.025*P+D,-.41*B],.117,[z,.248,-B],x,.52,.671*y)):w([z*.259,6.093,-.228*B],[z*.478+C,5.918,-.638*B],[z*.406,5.606,-.518*B],[z*.261+.054,5.391+.039*P+D,-.313*B],.119,[z,.113,-B],x,.478,.596*y,P%2===1)}w([y*.237,6.017,.233],[y*.323,6.027,.251],[y*.406,5.873,.111],[y*.37,5.864,-.12],.069,[y,.153,.619],x,.539,y*.634),e&&w([y*.176,6.067,.216],[y*.221,6.129,.374],[y*.336,5.962,.168],[y*.393,5.936,.05],.089,[y,.153,.613],x,.524,y*.646)}let V=(y,P,U,k,B,z=.55,D=g,C=.21,F=[0,.65,1])=>w(...[y,P,U,k].map(([N,L,A])=>[u*N,L,A]),B,[u*F[0],F[1],F[2]],D,z,u*C,1);if(I){for(let y=-2;y<=2;y++){let P=y*.124,U=.04*y*y-.022*y;w([P,6.018-U*.32,.219-.027*y*y],[P*1.081-.084,6.395-U,.256],[P+.062,6.346-U*.74,-.322],[P*.22,6.072,-.458],.124,[P,1,.16],y===1?x:g,.62,-P*.76,1)}V([-.268,5.896,.147],[-.303,6.162,.329],[-.084,6.144,.415],[.071,6.195,.224],.119,.697,x,-.38),V([-.124,5.987,.279],[-.049,6.206,.356],[.223,6.104,.387],[.357,5.97,.077],.115,.637,g,-.36),V([-.267,5.965,.09],[-.334,6.228,.241],[-.031,6.132,.443],[.183,6.171,.176],.101,.677,g,-.42),V([-.277,5.897,.186],[-.223,6.165,.379],[.013,5.992,.424],[.115,6.025,.335],.079,.581,x,-.57),V([-.162,5.977,.224],[-.153,6.049,.451],[.113,5.977,.394],[.079,5.844,.39],.039,.55,g,.32),t.plain||V([-.183,5.981,.23],[-.045,6.092,.447],[.082,6.053,.399],[.143,6.019,.352],.027,.68,g,-.45)}else{v(0,6.099,-.026,.359,.219,.377,x,14,7);for(let y of[-1,1]){let P=y*u;for(let U=0;U<3;U++){let k=U/2;w([P*(.288-.156*k),5.983+.143*k,.141],[P*(.437-.172*k),6.175+.153*k,-.039],[P*(.363-.14*k),6.012+.23*k,-.359],[P*(.167-.163*k),5.817+.092*k,-.491],.131,[P*(1-k),.41+k,-.48],U===1?g:x,.619,-P*.55,U===1)}w([P*.253,6.125,-.194],[P*.201,6.082,-.482],[P*.006,5.912,-.549],[-P*.149,5.738,-.492],.126,[P*.59,.21,-1],x,.49,-P*.55,1)}V([.104,6.175,.114],[.078,6.397,.127],[-.206,6.316,-.051],[-.245,6.101,-.377],.142,.65,g,.79,[0,1,-.16]),V([-.164,6.116,.246],[-.395,6.23,.247],[-.367,6.128,-.054],[-.411,6.168,-.221],.099,.53,x,.56,[-1,.682,.216]),V([.2,6.019,.186],[.312,6.358,-.015],[-.084,6.358,-.247],[-.317,6.163,-.33],.167,.59,x,.68,[0,1,.2]),V([.213,6.027,.172],[.21,6.415,.13],[-.177,6.329,-.034],[-.349,6.29,-.067],.144,.688,g,-.32,[0,1,.39]),V([.205,6.049,.221],[.072,6.443,.245],[-.27,6.18,.319],[-.458,6.258,.088],.156,.73,g,-.31),V([.167,6.053,.281],[.019,6.301,.372],[-.311,6.126,.302],[-.432,6.176,.168],.097,.63,x,-.24),V([.19,6.078,.281],[.098,6.236,.462],[-.214,6.012,.43],[-.414,6.116,.191],.099,.656,g,-.37),V([.208,6.064,.286],[.111,6.144,.46],[-.157,5.982,.466],[-.312,6.024,.361],.053,.636,x,-.37),V([.149,6.13,.249],[.195,6.007,.448],[-.079,6.066,.493],[-.123,5.926,.427],.046,.6,g,-.51),V([.171,6.081,.232],[.325,6.256,.272],[.359,6.062,.047],[.372,6.035,-.187],.138,.66,x,-.25,[.823,.84,.44]),V([.189,6.038,.198],[.268,6.15,.359],[.399,5.956,.135],[.374,5.941,-.133],.109,.67,g,-.25,[.54,.421,1]),V([.2,6.014,.237],[.264,6.031,.326],[.333,5.908,.166],[.382,5.919,.114],.057,.68,x,.5),t.plain||(V([.056,6.182,.269],[-.171,6.365,.256],[-.377,6.172,.078],[-.412,6.293,-.081],.039,.51,g,.31),V([-.166,6.073,.291],[-.357,6.202,.203],[-.408,6.071,.031],[-.431,6.135,-.138],.06,.53,g,-.42,[-1,.7,.4]),V([.14,6.128,.311],[.003,6.304,.464],[-.117,6.065,.462],[-.33,6.125,.323],.028,.56,g,.12),V([.239,6.11,.186],[.361,6.109,.125],[.386,5.912,-.079],[.332,5.911,-.31],.044,.54,g,-.23,[1,.52,.4]))}if(I||r){v(0,6.056,-.469,.166,.173,.148,x);for(let y=0;y<4;y++){let P=y*Dn*.5+.219,U=(k,B,z)=>[k*Ae(P)-B*Jt(P),6.049+k*Jt(P)+B*Ae(P),-.46+z];w(U(-.131,-.086,.073),U(-.22,.196,.024),U(.108,.239,-.186),U(.135,-.065,-.097),.11,[-Jt(P),Ae(P),-1],g,.66,.424,1)}_("metal"),S(y=>[.177*Ae(y*qe),6.029+.149*Jt(y*qe),-.389+.063*Jt(y*qe)],.021,Lo,16,5),_("hair")}}if(e&&!r){_("silk");let V=(y,P)=>{let U=qe*y,k=Ae(U),B=Jt(U),z=.382+.015*Jt(Dn*P)+.005*Jt(2*qe*P+.9*B);return[z*B,5.796+.134*k+.093*P+.036*B-.018*Jt(P*Dn+U*2),-.045+(z+.088)*k]};T(50,7,V,(y,P)=>xi("#992834",.73+.29*Jt(P*qe*1.8+3*Jt(8*y))+.19*P)),S(y=>V(y,.13),.004,"#c46d48",56,4),v(.232,5.734,-.426,.11,.081,.068,"#a02934",10,6);for(let y=0;y<2;y++){let P=U=>uh([.216,5.732,-.425],[.38,5.657,-.474],[.328+.301*y,5.41+.416*y,-.61],[.468+.18*y,5.212+.309*y,-.48-.19*y],U);T(5,10,(U,k)=>{let[B,z,D]=P(k),C=U-.5;return[B+.105*C,z+C*.123*(y?-1:.33)+.086*C*C*k,D+C*.096+.019*Jt(qe*U+k)]},(U,k)=>xi(y?"#862331":"#a62b32",.81+.29*Ae(U*qe+k*5)))}_("metal"),S(y=>[.268+.059*Jt(y*qe),5.692+.047*Ae(y*qe),-.466+.036*Jt(y*qe)],.013,Lo,17,5),_("hair")}if(e&&r){let V="#222435",y="#4b3025",P="#802336";for(let F of[-1,1])w([.197*F,5.978,.226],[.359*F,5.819,.221],[F*.222,5.639,.254],[F*.331,5.367,.319],.07,[F,.21,.65],g,.621,.588*F,1),w([.231*F,5.951,.224],[.37*F,5.819,.196],[F*.251,5.558,.234],[F*.222,5.484,.352],.03,[F,.21,.65],x,.539,.318*F),w([.259*F,5.972,-.117],[.416*F,5.745,-.219],[.304*F,5.446,-.107],[.407*F,5.196,-.201],.141,[F,0,0],g,.55,.73*F,1),w([.221*F,5.95,-.184],[.482*F,5.688,-.312],[.29*F,5.388,-.361],[.474*F,5.256,-.408],.135,[F,0,-.6],x,.54,.554*F,1),w([.243*F,5.928,-.125],[.433*F,5.692,-.124],[.289*F,5.442,-.01],[.366*F,5.241,-.098],.078,[F,.093,.368],g,.58,.627*F,1),w([.294*F,5.815,-.134],[.439*F,5.652,-.241],[.359*F,5.376,-.129],[.471*F,5.277,-.207],.069,[F,0,.077],g,.54,.679*F,1);for(let F=-3;F<=3;F++){let N=.356*F,L=Jt(N),A=Ae(N),O=.12*Jt(17*N);w([.337*L,5.993,-.351*A],[.389*L+O,5.73,-.617*A],[.419*L+.12-O,5.448,-.536*A],[.356*L+.084-O,5.204+.068*Jt(19*N),-.381*A],.131,[L,0,-A],F%2?x:g,.571,.593,1),F%2&&w([L*.325,5.761,-.297*A],[L*.445+.13,5.628,-.627*A],[L*.462+.103,5.431,-.533*A],[L*.412-.065,5.247,-.53*A],.058,[L,0,-A],g,.607,.8,1)}w([-.191,5.997,.236],[-.169,5.872,.461],[.102,6.024,.432],[.183,5.819,.312],.059,[0,0,1],g,.53,-.47,1),w([-.182,5.972,.261],[-.097,5.846,.442],[.073,5.95,.373],[.114,5.818,.379],.024,[0,0,1],x,.66,-.27),_("silk");let U=(F,N,L)=>{let A=qe*F,O=Jt(A),W=Ae(A);return[O*N,5.965+.052*O+.025*W+L,-.044+W*(N+.061)]};T(48,7,(F,N)=>U(F,.371+.018*Jt(Dn*N),-.049+.19*N+.014*Jt(N*Dn+qe*F)),(F,N)=>xi(P,.98+.26*Jt(F*9.4+N*12))),T(48,10,(F,N)=>{let L=t6(1-N*N),A=F*qe;return[.393*L*Jt(A),6.017+.369*N+L*(.052*Jt(A)+.025*Ae(A)),-.044+.454*L*Ae(A)]},(F,N)=>xi(V,.61+.77*N));let k=(F,N)=>{let L=F*qe,A=.5+.5*Ae(L*3-.19),O=.354+.355*N+.112*N*(1-A)-.23*N*N*A;return U(F,O,.072-.181*N+.151*N*N+.343*N**2.54*A)};_("leather"),T(72,12,k,(F,N)=>xi(V,.64+.52*N+.22*Ae(F*19))),S(F=>k(F,1),.025,y,84,7),_("silk"),S(F=>k(F,.998),.019,"#b98652",84,6),S(F=>k(F,.91),.006,Lo,84,5),_("metal");let[B,z,D]=k(.012,.814);v(B,z,D+.012,.089,.098,.026,Lo,10,5),v(B,z,D+.035,.067,.071,.018,"#163b48",10,5);for(let F=0;F<8;F++){let N=(A,O,W)=>[B+O*Jt(A),z+O*Ae(A),D+W],L=F*Dn/4;i.tri(N(L-.74,.021,.058),N(L+.74,.021,.058),N(L,F%2?.049:.09,.062),F%2?Lo:ld)}v(B,z,D+.063,.02,.021,.017,"#34bcba",8,4),_("silk");let C=F=>uh([-.478,6.02,.047],[-.642,6.57,.09],[-.38,6.607,-.327],[-.612,6.651,-.46],F);T(8,23,(F,N)=>{let[L,A,O]=C(N),W=2*F-1,q=W*.117*(1-.17*Ae(53*N))*Jt(Dn*N)**.76;return[L+q,A-.085*Ki(q)*4+.039*Jt(23*N)*q,O+.62*q]},(F,N)=>xi(ks("#137e84","#7fc6b1",N*N),F<.5?.62:1.03)),S(C,F=>.01*(1-.92*F),"#deba73",21,5)}if(f){let V=(y,P)=>{let U=Ki(y),k=1-P,B=(.335*k+.216*P+.028*Jt(Dn*P))*Jt(y*1.54),D=(5.424+.317*U**1.418+.025*Ns(0,1-Ki(y)*13))*k+(5.221+.218*U**2)*P,C=.036+.326*Ae(1.515*y)+.042*Jt(P*Dn)-.054*P**3-.087*U*P;return[h*B,D,C]};T(e?36:20,7,(y,P)=>V(2*y-1,P),(y,P)=>xi(x,.79-.39*P+.1*Jt(68*y))),v(0,5.371,.212,.22,.135,.136,x,14,6);for(let y=-4;y<=4;y++){let P=y*.215,U=V(P,0),k=V(P,.37),B=V(P*.948,.767),z=V(P*.812,1);z[1]+=.017*Jt(y*7)+.025*Ki(P)-.009,B[0]+=.021*Jt(y*7),z[0]*=.743,z[2]-=.017,U[2]-=.021,U[1]+=.008,k[2]+=.013*Jt(y*3.23),w(U,k,B,z,.064+.014*(1-Ki(P)),[P*1.45,-.1,1-Ki(P)],x,.487,.31,y%2===0&&e)}for(let y of[-1,1])w([.257*y,5.673,.005],[.341*y,5.548,-.064],[.278*y,5.422,.017],[y*.123,5.301,.223],.122,[y,-.436,0],x,.497,.23),w([.326*y,5.749,.106],[.354*y,5.589,.077],[.313*y,5.441,.209],[y*.112,5.321,.298],.077,[y,0,.431],x,.53,.49*y,1),w([.244*y,5.598,.153],[.312*y,5.535,.244],[.228*y,5.407,.329],[.071*y,5.282,.362],.071,[y,0,.58],x,.473,.453*y),w([.276*y,5.666,.125],[.376*y,5.578,.109],[.311*y,5.418,.256],[y*.134,5.274,.339],.073,[y,0,.433],x,.484,.69*y),w([.299*y,5.61,.186],[.291*y,5.53,.219],[.263*y,5.405,.34],[y*.107,5.286,.352],.059,[y,0,.717],x,.56,.63*y,1),w([.298*y,5.619,.155],[.299*y,5.568,.21],[.267*y,5.456,.292],[y*.231,5.439,.333],.041,[y,0,.7],x,.42,.221*y),w([.001*y,5.555,.355],[.053*y,5.558,.422],[.12*y,5.511,.388],[.204*y,5.474,.316],.047,[0,0,1],x,.661,.39*y,1),w([.009*y,5.548,.353],[.036*y,5.553,.407],[.125*y,5.507,.411],[.172*y,5.452,.329],.023,[0,0,1],x,.533,.56*y)}if(d){for(let U of[-1,1])w([U*.008,6.222,.14],[U*.091,6.045,.434],[U*.265,5.964,.34],[U*.275,5.672,.225],.093,[U*.41,.224,1],g,.607,.29*U,1),w([U*.048,6.154,.115],[U*.047,6.023,.432],[U*.236,5.928,.398],[U*.259,5.729,.259],.064,[U*.31,.29,1],x,.55,.59*U,1),w([U*.216,5.988,.196],[U*.299,5.757,.241],[U*.243,5.448,.271],[U*.346,5.214,.358],.088,[.47*U,0,1],x,.61,-.48*U,1),w([U*.251,5.946,.154],[U*.317,5.632,.297],[U*.236,5.451,.296],[U*.274,5.131+.066*U,.359],.062,[.41*U,0,1],g,.654,.48*U,1),w([U*.172,6.021,.178],[U*.264,5.848,.342],[U*.317,5.718,.345],[U*.234,5.443,.32],.038,[U*.327,0,1],g,.611,.481*U,1),w([U*.038,6.119,.21],[U*.079,6.049,.44],[U*.256,5.909,.397],[U*.247,5.823,.326],.024,[U*.4,.23,1],g,.646,.135);i.part("cloth","neck");let V=t.b?.culture==="roma"?"#412735":"#523650",y=[[4.934,.593,.495,.944],[5.118,.55,.495,1.02],[5.28,.545,.506,1.1],[5.37,.528,.567,1.081],[5.581,.474,.53,.986],[5.818,.457,.547,.923],[5.973,.428,.568,.777],[6.112,.388,.531,.58],[6.212,.33,.449,.353],[6.267,.268,.391,.12],[6.29,.226,.335,0],[6.343,.146,.196,0],[6.371,0,0,0]],P=(U,k,B=0)=>{let z=k*(y.length-1),D=Ns(0,hh(y.length-2,Math.floor(z))),C=z-D,[F,N,L,A]=y[D].map((Y,Z)=>Y*(1-C)+y[D+1][Z]*C),O=A+(qe-2*A)*U,W=Ae(O),q=(.038*Ae(O*7+k*4)+.021*Jt(O*4-k*5))*(1-k);return k>.9999?[0,6.371+B,-.07]:[(N+q+B)*Jt(O),F+.024*W-.054*Ns(0,(k-.707)*3.4)*W,-.07+(L+q+B)*W+.121*Ns(0,W)**3]};T(34,12,P,(U,k)=>xi(V,.58+.51*k+.129*Jt(U*41+4*k)+.09*Ae(U*17-k*6))),T(34,12,(U,k)=>P(U,k,-.039),()=>xi(V,.245));for(let U of[0,1]){let k=(B,z)=>P(U,B*.83333333,z);T(3,18,(B,z)=>k(z,-.04+.041*B),(B,z)=>xi(V,.22+.42*B)),S(B=>k(B,-.013),.027,xi(V,1.41),20,6),i.part("silk","neck"),S(B=>k(B,.022),.008,"#bb8856",20,4),i.part("cloth","neck")}}}var{PI:cl,sin:Ce,cos:Ai,abs:Do,max:mh,min:gh,acos:hd,atan2:Aa,hypot:ll,floor:e6}=Math,n6=cl*2,Fs=i=>mh(0,gh(1,i));function je(i,t,e){let n=Fs((e-i)/(t-i));return n*n*(3-2*n)}function i6({hero:i,female:t,job:e,kind:n,youth:s,elder:r}){return n==="stride"?{rise:.754*2.784,reach:0}:n==="reach"?{rise:0,reach:1.341}:n!=="human"||s||r?{rise:0,reach:0}:{rise:i?t?.238:.21:t?.185:e==="gardener"?.144:.177,reach:i?.102:t?.071:.095}}function ud(i,t,e,n){let{rise:s,reach:r}=t,a=n?s*Fs((i-.296)/2.784):s;return i+a-(e?r*Fs((4.52-i)/1.47):0)}function s6(i,t){if(!t.rise&&!t.reach)return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let a=e.getY(r),o=s[r],l=o.startsWith("arm")||o.startsWith("hand")||o.startsWith("fingers"),c=o.startsWith("leg");e.setY(r,ud(a,t,l,c));let h=c&&a>.296&&a<3.08?1+t.rise/2.784:l&&a>3.05&&a<4.52?1+t.reach/1.47:1;if(h!==1){let u=n.getX(r),f=n.getY(r)/h,d=n.getZ(r),p=1/(ll(u,f,d)||1);n.setXYZ(r,u*p,f*p,d*p)}}}function r6(i,t){let e={},n=[];function s(u,f,d,p,g){let x=e[u]=new Lr;x.name=u;let m=u.startsWith("forearm")||u.startsWith("hand")||u.startsWith("fingers"),_=u.startsWith("shin")||u.startsWith("foot");return x.userData.anchor=new it(d,ud(p,t,m,_),g),x.position.copy(x.userData.anchor),f&&x.position.sub(f.userData.anchor),(f||i).add(x),x.userData.index=n.length,n.push(x),x}let r=s("hips",null,0,3.08,0),a=s("chest",r,0,3.48,0);s("head",a,0,5.21,0);let o=s("cape",a,0,4.87,-.325),l=s("hem",o,0,4.06,-.68);s("cape-",l,-.323,3.74,-.71),s("cape+",l,.323,3.74,-.71);let c=s("scarf",a,-.36,4.99,-.28);s("tip",c,-.95,4.62,-1.27);for(let u of[-1,1]){let f=u<0?"-":"+",d=s("thigh"+f,r,u*.335,3.08,0),p=s("shin"+f,d,u*.35,1.668,.07);s("foot"+f,p,u*.36,.296,0);let g=s("upper"+f,a,u*.755,4.765,0);s("plate"+f,a,u*.66,4.785,-.014);let x=s("forearm"+f,g,u*.951,3.853,-.06),m=s("hand"+f,x,u*1.035,3.05,.122);s("fingers"+f,m,u*1.048,2.717,.154)}i.updateMatrixWorld(!0);let h=new wo(n);return i.bind(h),i.geometry.addEventListener("dispose",()=>h.dispose()),e}function o6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,a=new Uint16Array(4*r),o=new Float32Array(4*r),l=0;function c(h,u,f){a[l]=t[h].userData.index,o[l++]=1-f,f>0&&(a[l]=t[u].userData.index,o[l++]=f)}for(let h=0;h<r;h++){l=h*4;let u=s.getX(h),f=s.getY(h),d=s.getZ(h),p=u<0?"-":"+",g=n[h]||(f>5.19?"head":Do(u)>.761&&f>2.43?"arm"+p:f<2.96?"leg"+p:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",je(4.96,5.39,f));break;case"torso":c("hips","chest",je(3.19,4.01,f));break;case"pauldron-":case"pauldron+":c("plate"+g.slice(-1),null,0);break;case"fingers-":case"fingers+":c("hand"+g.slice(-1),g,je(2.798,2.705,f));break;case"cape":f>4.56?c("chest","cape",je(4.88,4.56,f)):f>3.88?c("cape","hem",je(4.38,3.88,f)):c("hem","cape"+p,je(3.88,3.09,f)*je(.04,.53,Do(u)));break;case"scarf":d>-.93?c("chest","scarf",je(-.29,-.93,d)):c("scarf","tip",je(-.95,-1.97,d));break;case"arm-":case"arm+":{let x=g[3];if(f>4.35){let m=je(.492,.81,Do(u))*je(5.1,4.58,f);c("chest","upper"+x,mh(m,je(4.78,4.4,f)))}else f>3.45?c("upper"+x,"forearm"+x,je(4.12,3.59,f)):c("forearm"+x,"hand"+x,je(3.19,2.945,f));break}case"leg-":case"leg+":{let x=g[3];f>2.19?c("hips","thigh"+x,je(3.154,2.72,f)):f>.82?c("thigh"+x,"shin"+x,je(1.95,1.386,f)):c("shin"+x,"foot"+x,je(.52,.214,f));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||p),je(3.17,2.55,f));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new er(a,4)),i.setAttribute("skinWeight",new te(o,4)),s6(i,e),delete i.userData.bones}var a6=[[0,1.268,0,-.259,-4.96],[.102,.762,0,-.018,-4.96],[.143,.559,0,0,-4.96],[.404,-.736,0,0,-4.96],[.483,-1.128,0,.246,-4.96],[.555,-1.485,0,.655,-4.96],[.618,-1.638,.131,.827,.14],[.729,-.943,.257,.639,12.51],[.855,.53,.17,.014,9.65],[.944,1.265,.102,-.266,3.62],[.977,1.337,.044,-.286,-.56],[1,1.268,0,-.259,-4.96]],c6=[[0,1.209,0,-.116,-19.3],[.048,.282,0,0,-19.3],[.104,-.798,0,.128,-19.3],[.157,-1.821,0,.823,-19.3],[.211,-2.418,.602,1.05,-.96],[.291,-2.309,1.118,1.343,4.15],[.397,-1.655,1.266,1.418,8.32],[.512,-.478,1.124,1.042,10.13],[.63,.514,.897,.461,6.44],[.747,1.339,.681,-.048,5.49],[.852,1.75,.369,-.251,.73],[.919,1.77,.237,-.29,-.57],[.968,1.634,.127,-.195,-7.34],[1,1.209,0,-.116,-19.3]];function l6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],a=r[0]-s[0],o=(i-s[0])/a,l=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*l+o*(1-o)*a*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var dh=new it(1,0,0),ph=new it(0,0,1),ol=new it,Ea=new ye,al=new ye;function f6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:ll(t.y,t.z),lowLen:ll(e.y,e.z),highAngle:Aa(t.z,-t.y),lowAngle:Aa(-e.z,-e.y)}}function h6(i,t,e,n,s,r){let{upLen:a,lowLen:o,highAngle:l,lowAngle:c}=r,h=i["thigh"+t],u=i["shin"+t],f=i["foot"+t],d=n.pitch*s,p=.291*Ai(d)+(d>0?.452:-.184)*Ce(d)+n.lift*s;ol.copy(h.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let g=e*n.lane-ol.x,x=d>0?.452:-.184,m=ol.y-p,_=n.z-ol.z+.291*Ce(d)+x*(1-Ai(d)),T=Math.sqrt(g*g+m*m-.025*.025),v=gh(a+o-2e-4,ll(T,_)),S=Aa(g,m)-Aa(e*.025,T),b=Aa(-_,T),M=b-hd((a*a+v*v-o*o)/(2*a*v))+l,R=b+hd((o*o+v*v-a*a)/(2*o*v))-c;al.setFromAxisAngle(ph,S).multiply(Ea.setFromAxisAngle(dh,M)),h.quaternion.copy(i.hips.quaternion).invert().multiply(al),u.rotation.x=R-M,al.multiply(u.quaternion),f.rotation.set(d,e*n.yaw,0,"YXZ"),f.quaternion.premultiply(al.invert())}function u6(i,t,e){let n=new ye,s=new ye,r=new ye,a=new it,o=new it,l=new it(0,1,0);return t?(a.set(-.29,-.701,.586),s.setFromAxisAngle(dh,-cl/2).multiply(Ea.setFromAxisAngle(ph,cl/2))):(e?a.set(-.401,-.804,.314):a.set(-.776,-.271,.479),s.setFromAxisAngle(dh,e?-1.583:-2.684).multiply(Ea.setFromAxisAngle(l,e?-1.46:1.27))),n.setFromUnitVectors(o.copy(i["forearm-"].position).normalize(),a.normalize()),t?a.set(.699,.381,.367):e?a.set(.079,.061,.86):a.set(-.041,.824,.184),o.copy(i["hand-"].position).applyQuaternion(s).normalize(),s.premultiply(Ea.setFromUnitVectors(o,a.normalize())),s.premultiply(Ea.copy(n).invert()),r.setFromAxisAngle(ph,t?.206:e?-.105:.087),{upper:n,elbow:s,palm:r}}function dd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,a=e.job==="trader",o=e.job==="gardener",l=n?.531:o?.448:a?.332:e.job==="neighbor"?.482:.402,c=n?.343:o?.348:a?.355:.394,h=new ne,u=new Mo(i,t);h.add(u);let f=i6(e),d=r6(u,f),p=f6(d),g=e.kind==="reach",x=e.kind==="stride";o6(i,d,f),i.computeBoundingSphere(),u.boundingSphere=i.boundingSphere.clone(),u.boundingSphere.radius+=1.42;let{hips:m,chest:_,head:T,scarf:v,tip:S,cape:b,hem:M}=d,R={},w=u6(d,n,a),E=h.userData;E.bones=d,E.stepScale=x?1.42:1,E.ground=0,E.trade=e.job,E.stride={value:0},E.gesture={value:0};let I=0;E.blink={get value(){return I},set value(B){I=Fs(B),t.userData.lids&&(t.userData.lids.value=I),u.morphTargetInfluences&&(u.morphTargetInfluences[0]=I)}};let V=s%2?1:-1,y=n?0:s*1.413;function P(B,z,D,C=0){let F=z/n6,N=F-e6(F),L=1-D,A=B+y,O=Ce(A*(n?1.78:a?1.926:1.521)),W=Ce(.813*A),q=je(.392,.93,W)-je(-.25,-.87,W),Y=V*(.61+.21*Ai(A*1.183))+.55*Ce(.734*A-.43),Z=Ce(z),G=Ai(z+(n?1.306:-.18)),H=n?-Ai(z-.528):-Ce(z-.127),$=Ai(z*2-(n?.967:.51)),et=n?.228+.146*$:.17+(a?.067:.095)*$,X=H*D,K=L*Y,nt=.052+.008*O+(a?.007:.013)*(1-gh(1,Do(Y)));m.position.set((n?.054:a?.079:.105)*X+.113*K,m.userData.anchor.y-nt*L-et*D*(x?1.24:1),L*(.015*O-.034)+.028*D*$),m.rotation.set(.011*D*$,(n?.204:a?.157:.133)*D*G+.127*L*V,-(a?.073:.044)*X-.031*K,"YXZ");let ot=n?.239:o?.086:a?.011:.043,rt=(n?.482:a?.297:.367)*D*Ai(z+(n?1.504:-.142)),mt=(n?.206:.166)*L*V;_.rotation.set(ot*D+(r?.086:0)+.022*O+.019*D*Ce(2*z-.21)+.067*C,-rt-mt+L*(.057*Ce(A*.83)+(n?.146:a?.092:-.125)*C),(a?.112:.091)*X-.006*K,"YXZ"),T.rotation.set(-ot*D*.843-.018*O+.027*Ai(A*1.26)+(n?.162:a?.103:.031)*C,rt*.594+L*(.192*q+.046*V-(n?.206:a?.142:-.113)*C),-.039*X+.043*L*Ce(A*1.183-.139),"YXZ");let ct=(n?z:B*6)+y;v.rotation.set(.042*Ce(B*2.2+y)+D*(.26+.094*Ce(ct)),.066*Ai(B*2.81)+D*.14*Z,-.072*Ce(B*2.52)),S.rotation.set(.119*Ce(B*2.6-.82)+D*.226*Ce(ct-.93),.077*Ce(B*2.33-.83)+D*.15*Ai(ct),.061*W),b.rotation.set(.041+.058*Ce(A*1.9)+D*(.302+.087*Ce(2*z-.61)),.046*Ce(A*1.691)+.102*D*G,.042*X),M.rotation.set(.086+.087*Ce(A*1.9-.86)+D*(.167+.142*Ce(2*z-1.44)),.078*Ce(A*1.67-.58)+.109*D*Z,.054*X);for(let J of[-1,1]){let j=J<0?"-":"+";d["cape"+j].rotation.set(.117*Ce(A*1.92-1.31+J*.83)+D*.174*Ce(2*z-1.923+J),.108*Ce(A*2.04+J*1.73)+.095*X,J*.061*Ai(A*1.615));let lt=J<0?N:(N+.5)%1;l6(lt,n?c6:a6,R);let xt=Ce(cl*Fs((lt-(n?.157:.555))/(n?.843:.445)));R.lane=l*L+D*(c+xt*(n?.065:a?.044:.079)),R.yaw=(n?.178:.127)*L+D*((n?.025:.08)+xt*.122),R.z=R.z*D*E.stepScale+L*V*J*(n?.242:a?.212:.097),x&&(R.lift*=1.32),h6(d,j,J,R,D,p);let vt=d["upper"+j],gt=d["forearm"+j],Dt=d["hand"+j],wt=-J*D*Ai(z+(n?1.468:-.215))*(g?.661:1),Nt=J<0?Fs(E.gesture.value/2.5):0,yt=Nt*(2-Nt)*(g?.836:1),ft=L*(.168+.081*J*V+.032*Ce(A*1.42+J*.51)),St=(n?.879:a?.383:o?.566:.494)*wt,Ct=(n?.054:a?.144:o?.13:.091)*D,Ut=(n?1.207:a?.318:o?.364:.286)*D,Pt=(n?.233:.045)*je(.14,.83,wt),It=g?mh(a?.097:.042,.067+.016*O+.092*D):(n?.089:a?.051:.071)+.024*O+(o?.101:.043)*D;vt.rotation.set((ft+St+Ct)*(1-yt)-1.08*yt,-J*(.038+.141*D+.021*W),J*(It+.148*yt+Pt),"ZXY"),gt.rotation.set(-L*(.238+.075*V*J)-Ut+.214*wt-1.061*yt,J*(.048*L+.081*D),J*(.024+.042*yt),"XYZ"),Dt.rotation.set(.069+L*.049+.071*wt+.121*Nt+.071*L*Ce(A*1.71+J),-J*(.108+.143*D+.097*L*Ai(A*1.63+J)),J*(.021+.163*Nt*Ce(5.34*B+y))),d["fingers"+j].rotation.z=-J*(.138+L*(a?.064:n?.172:.12)+.054*O+(n?.91:.211)*D-.108*yt),J<0&&C>0&&(vt.quaternion.slerp(w.upper,je(0,.87,C)),gt.quaternion.slerp(w.elbow,je(.22,1,C)),Dt.quaternion.slerp(w.palm,je(.31,1,C)),Dt.rotation.x+=(o?.241*Ce(7.22*B):a?.139*Ce(3.223*B):.023)*C,d["fingers-"].rotation.z+=C*(n?1.12:-.223)),d["plate"+j].rotation.set(vt.rotation.x*.381,vt.rotation.y*.15,vt.rotation.z*.55)}}E.move=(B,z,D)=>{u.position.y=0,P(B,z,Fs(D/.48))},E.action=(B,z)=>{u.position.y=0,P(B,0,0,Fs(z))};let U=-1,k=0;return E.tick=(B,z,D=0)=>{u.position.y=z?-.19*Do(Ce(D)):0,E.blink.value=je(.101,.009,Do((B+y)%4.117-3.672));let C=B-U;U<0||C<0||C>.24?k=z?1:0:k=Fs(k+(z?5.48:-6.4)*C),U=B,P(B,D,je(0,1,k))},P(0,0,0),{group:h,legs:[new ne,new ne],arms:[new ne,new ne]}}function pd(i=!1){return xh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#cc8862",hair:"#663522",iris:"#417b77",female:i,rich:!0,look:3,quality:"ultra"})}function xh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:a,job:o,female:l}=i,c=id();rd(c,i),nd(c,i);let h=cd(c,i);fd(c,i),ed(c,i);let u=c.finish();if(!t&&o==="gardener"){let p=u.userData.bones,g=u.attributes.position;for(let x=0;x<p.length;x++)p[x]==="head"&&g.setY(x,g.getY(x)-.104)}let f=dd(u,sd(h),i),d=f.group;if(d.userData.trade=o,t){d.scale.set(l?.875:.956,1,l?.961:.99);let p=d.userData.bones.head;p.scale.set((l?.942:.96)/d.scale.x,l?.975:.969,.993),p.position.y-=l?.052:.028}if(!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),g=a==="broad"?1.47:a==="slender"?.83:a==="dwarf"?1.29:l?.91:o==="gardener"?1.008:o==="watch"?1.17:1+.036*(r%5),x=a==="giant"?2.11:a==="dwarf"?.72:1;d.scale.set(g,1,Math.sqrt(g)).multiplyScalar(p*x),d.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:e||a!=="human"?1:l?.982:.961)}return f}var{PI:Yn,cos:wn,sin:Ve,abs:vh,max:Ax}=Math,Un=2*Yn,md="#e69842",fl="#ffdc89",hl="#ffefd8",gd="#5de8db",d6="#a4bcff",xd="#fd6040",Hr=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ca=(i,t)=>new Tt(i).multiplyScalar(t);function vd(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",f="head")=>i.part(u,f);function a(u,f,d,p){let g;for(let x=0;x<=f;x++){let m=x/f,_=[];for(let T=0;T<=u;T++){let v=T/u;if(_.push([d(v,m),p(v,m)]),T&&x){let S=g[T-1],b=g[T],M=_[T],R=_[T-1];i.quad(S[0],b[0],M[0],R[0],[S[1],b[1],M[1],R[1]])}}g=_}}function o([u,f,d],p,g,x=p,m=p,_=7){a(_,4,(T,v)=>[u+p*Ve(v*Yn)*Ve(T*Un),f-x*wn(v*Yn),d+m*Ve(v*Yn)*wn(T*Un)],(T,v)=>Ca(g,.45+.77*v))}function l(u,f,d,p,g){let x=new it(...f).sub(new it(...u)).normalize(),m=new it(0,0,1).cross(x).normalize(),_=x.clone().cross(m);a(6,1,(T,v)=>{let S=new it(...Hr(u,f,v)),b=d+(p-d)*v;return S.addScaledVector(m,b*wn(T*Un)).addScaledVector(_,b*Ve(T*Un)).toArray()},(T,v)=>Ca(g,.74+.35*v))}function c(u,f,d,p,g,x=0){let m=Math.atan2(f[1]-u[1],f[0]-u[0]);a(n?2:4,n?5:8,(_,T)=>{let[v,S,b]=Hr(u,f,T),M=_*2-1,R=d*M*(.045+Ve(T*Yn)**.76)+x*Ve(T*Yn);return[v-R*Ve(m),S+R*wn(m),b+.049*Ve(T*Yn)-.043*vh(M)]},(_,T)=>new Tt(p).lerp(new Tt(g),T*T).multiplyScalar(.72+.37*_+.15*(_===.5)))}let h=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),a(26,2,(f,d)=>{let p=Un*f,g=.491+.02*d;return[h*g*Ve(p),5.956+.1*wn(p)+.074*d+.021*Ve(p)**2,(g+.018+.023*wn(p))*wn(p)-.019]},(f,d)=>d===.5?fl:md),o([0,6.039,.531],.079,md,.103,.033),o([0,6.042,.554],.053,e==="gem"?gd:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let f=0;f<3;f++)c([u*.344,5.983,.239],[u*(.809-.095*f),6.287+.171*f,-.029],.071,d6,hl,u*.033);r("silk","chest");for(let f=0;f<2;f++){let d=f?7:9;for(let p=0;p<d;p++){let g=p/(d-1),x=[u*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*f],m=[u*((f?1.489:1.941)-.826*g+.293*Ve(Yn*g)),(f?3.551:2.96)+2.227*g,-1.66-.228*g-.158*f];c(x,m,f?.163:.217,f?"#447bb4":"#6296d8",f?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),o([u*.403,4.542,-.379],.144,fl,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let f of[-1,1]){let d=[f*.263,6.137,-.042],p=[f*.523,6.496,-.128],g=[f*.396,6.875,-.168],x=[f*.889,6.593,-.116];r("suede"),l(d,p,.117,.071,"#734236"),l(p,g,.076,.019,"#984c34"),l(p,x,.058,.016,"#995439"),l(p,[f*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,_]of[g,x,p].entries()){r();for(let T=-1;T<2;T++){let v=.918+T*1.013+.17*Ve(2.6*m+s);c(_,[_[0]+f*.261*wn(v),_[1]+.239*Ve(v),_[2]+T*.099],.093,"#19604c",u,.039*f)}(m===1||m===2)&&(r("metal"),l(_,[_[0],_[1]-.14,_[2]],.009,.008,fl),o([_[0],_[1]-.168,_[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let f=vh(u),d=.138-.014*f,p=[u*.129,5.994,.107-.063*f],g=[u*.308,6.971-.173*f,.163-.134*f],x=m=>{let _=Hr(p,g,.675);return[_[0]+d*wn(Un*m/6),_[1]-u*.021*wn(Un*m/6),_[2]+d*Ve(Un*m/6)]};for(let m=0;m<6;m++){let _=f===1?["#2574a0",gd,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],T=x(m),v=x(m+1),S=b=>Hr(b,p,.968);i.quad(S(T),S(v),v,T,[_[0],_[0],_[m%2+1],_[1]]),i.tri(T,v,g,[_[1],_[(m+1)%3],_[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",f=(g,x,m)=>[x*Ve(g),m+.039*Ve(4*g)*x+.097*x*Ve(g),.929*x*wn(g)-.054],d=(g,x)=>{let m=Yn*x*.5;return f(Un*g,.904*Ve(m),6.058+.531*wn(m)+.088*Ve(Yn*x))},p=n?24:38;a(p,8,d,(g,x)=>Ca(u,.789+.32*wn(x*Yn)+.069*wn(9*Un*g))),a(p*2,3,(g,x)=>f(Un*g,.902-.569*x,6.058+.022*Ve(x*Yn)+.061*x),(g,x)=>Ca(hl,.61+.173*wn(p*Un*g)-.22*x)),a(p,2,(g,x)=>f(Un*g,.901+.013*Ve(x*Yn),6.056+.052*x),()=>hl);for(let g=0;g<12;g++){let x=g*.382%1,m=.394+.462*((.62*g+.21)%1),_=.066+.021*wn(g*5);a(8,1,(T,v)=>{let[S,b,M]=d(x+v*.19*_*Ve(T*Un),m+v*.888*_*wn(T*Un));return[S*1.008,b+.021-.009*v,M*1.008]},()=>hl)}}if(e==="reef"){let u=(f,d,p,g)=>Hr(Hr(f,d,g),Hr(d,p,g),g);for(let f of[-1,1]){let d=(p,g)=>u([f*.361,5.498+.251*p,.024],[f*(.669+.174*p),5.337+.517*p,.057],[f*(.773+.148*p),5.416+.837*p,-.38],g);r(),a(16,5,(p,g)=>d(p,g*(1-.141*vh(Ve(4*Yn*p)))),(p,g)=>new Tt(t.skin).lerp(new Tt(xd),g).multiplyScalar(.88+.18*wn(8*Yn*p))),r("metal");for(let p=0;p<=4;p++)for(let g=0;g<3;g++)l(d(p/4,g/3),d(p/4,(g+1)/3),.017-.004*g,.013-.004*g,fl)}r();for(let f=0;f<5;f++)c([0,6.03,.34-f*.161],[0,6.563+.18*Ve(f*.879),.137-f*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),a(12,9,(f,d)=>{let p=.207-.147*d;return[p*wn(Un*f),3.144+.19*d+.161*Ve(d*Yn)+p*Ve(Un*f),-.166-1.164*d]},(f,d)=>Ca(t.skin,.8+.21*Ve(Un*f))),r("silk","hips");for(let f of[-1,1])c([0,3.35,-1.266],[f*.592,3.64,-1.714],.176,t.skin,xd,-.156*f)}}var{sin:or,cos:Ra,PI:_h}=Math,yh=2*_h;function yd(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",a=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!a&&!o)return;let l="#49242c",c="#935129",h="#edb75d",u="#cc7837",f="#1a6868";i.part("leather","chest");let d=(g,x,m,_,T,v,S)=>[g+_*or(S),x+T,m+v*Ra(S)],p=(g,x,m,_)=>{let T=x(0),v=m(0);for(let S=1;S<=g;S++){let b=x(S/g*yh),M=m(S/g*yh);i.quad(T,v,M,b,typeof _=="function"?_(S):_),T=b,v=M}};if(r){let g=(m,_=0)=>T=>d(0,3.32,-.599,.371+.122*m+_,m*.912,.242+.061*m+_,T);i.part("suede","chest");let x=t.plain?6:13;for(let m=0;m<x;m++)p(20,g(m/x),g((m+1)/x),_=>(m+_)%2?u:"#b55b2c");for(let m of[0,.133,.88,.955])p(20,g(m,.012),g(m+.052,.016),m===.88?l:h);p(20,g(.995),g(1,-.029),u),p(20,g(.984),()=>[0,4.211,-.59],"#553021");for(let m=0;m<16;m++){let _=m*2.4,T=-.647+.176*or(_),v=.346*Ra(_),S=(M,R)=>[v*(.74+M*M*.92)+R*.078*or(M*_h),4.18+(.355+.151*or(7*m))*M,T-.223*M*M+.074*Math.abs(R)*or(M*_h)],b=["#3a7b43","#66a13b","#85a04e"][m%3];for(let M=0;M<4;M++)for(let R of[-1,1])i.quad(S(M/4,R),S(M/4,0),S((M+1)/4,0),S((M+1)/4,R),R>0?b:new Tt(b).multiplyScalar(.66));if(!t.plain&&m%3===1){let[M,R,w]=S(1,0);for(let E=0;E<5;E++){let I=E*yh/5,V=(y,P)=>[M+y*.087*or(I+P),R+y*.087*Ra(I+P),w-y*.041];i.quad(V(0,0),V(.73,-.71),V(1,0),V(.73,.71),m%2?"#ffaf30":"#ffe9cc")}}}}else{let g=(x,m,_,T,v,S)=>{let b=(M,R,w)=>[M*m,T+R*x,v+w*_];for(let M of[-1,1])i.quad(b(M,-1,-1),b(M,-1,1),b(M,1,1),b(M,1,-1),S),i.quad(b(-1,M,-1),b(-1,M,1),b(1,M,1),b(1,M,-1),S),i.quad(b(-1,-1,M),b(-1,1,M),b(1,1,M),b(1,-1,M),S)};g(.452,.45,.225,3.833,-.592,o?f:c),g(.209,.463,.256,4.085,-.592,o?"#214455":l);for(let x of[3.5,3.86,4.18])g(.028,.461,.262,x,-.59,h);for(let x=0;x<(o?3:1);x++){let m=o?.091:.184,_=T=>v=>[T,4.27+m+(x-1)*m*.65+m*Ra(v),-.547-x*m*1.51+m*or(v)];p(12,_(-.531),_(.531),o?"#ffdba0":f);for(let T of[-1,1])p(12,_(T*.531),v=>_(T*.534)(0),h),p(12,_(T*.296),v=>{let[S,b,M]=_(.36*T)(v);return[S,b+.014*Ra(v),M+.014*or(v)]},l)}}}var p6=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function _d(){let i=[],t=[],e=[],n=[],s=[],r=[],a=[],o=[],l=new Map,c=new Map,h=0,u="",f=(m,_="")=>{h=Math.max(0,p6.indexOf(m)),u=_};function d(m,_){let T=_;T.isColor||(l.has(T)||l.set(T,new Tt(T)),T=l.get(T));let v=m[0],S=m[1],b=m[2],M=m[3]??0,R=m[4]??0,w=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(S*1e5),19349663)^Math.imul(Math.round(b*1e5),83492791),E=c.get(w)??-1;for(let V=E;V>=0;V=o[V]){let y=V*3;if(r[V]===h&&a[V]===u&&t[y]===T.r&&t[y+1]===T.g&&t[y+2]===T.b&&s[V*2]===M&&s[V*2+1]===R&&Math.abs(v-i[y])+Math.abs(S-i[y+1])+Math.abs(b-i[y+2])<1e-5)return V}let I=i.length/3;return c.set(w,I),o.push(E),i.push(v,S,b),t.push(T.r,T.g,T.b),s.push(M,R),r.push(h),a.push(u),I}let p=(m,_,T,v)=>{let[S,b,M]=Array.isArray(v)?v:[v,v,v];n.push(d(m,S),d(_,b),d(T,M))},g=(m,_,T,v,S)=>{Array.isArray(S)?(p(m,_,T,S),p(m,T,v,[S[0],S[2],S[3]])):(p(m,_,T,S),p(m,T,v,S))};function x(){let m=new ze;m.setAttribute("position",new te(i,3)),m.setAttribute("color",new te(t,3)),m.setAttribute("uv",new te(s,2)),m.setAttribute("finishId",new te(r,1)),m.setIndex(n),m.computeVertexNormals();let _=m.attributes.normal.array;for(let T of c.values())for(let v=T;v>=0;v=o[v]){let S=3*v,b=0,M=0,R=0;for(let E=T;E>=0;E=o[E]){let I=3*E;a[v]!==a[E]||Math.abs(i[S]-i[I])+Math.abs(i[S+1]-i[I+1])+Math.abs(i[S+2]-i[I+2])>2e-5||_[S]*_[I]+_[S+1]*_[I+1]+_[S+2]*_[I+2]<.48||(b+=_[I],M+=_[I+1],R+=_[I+2])}let w=1/(Math.hypot(b,M,R)||1);e[S]=b*w,e[S+1]=M*w,e[S+2]=R*w}return _.set(e),m.userData.bones=a,m}return{part:f,tri:p,quad:g,finish:x}}function bd(i){let t=new Ps({side:Pn,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"enamel-1",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:Kn,cos:Sn,sin:Ne,min:Gr,max:Pa,abs:ul}=Math,on=2*Kn,bh=new Map;function se(i,t=1){return typeof i=="string"&&(bh.has(i)||bh.set(i,new Tt(i)),i=bh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var Ni=(i,t,e)=>i+(t-i)*e,m6=(i,t,e)=>i.map((n,s)=>Ni(n,t[s],e)),g6="#fff1d5",ke="#f5ad4d",Uo="#ffea92",hs="#612d28",ko="#b35a32",Mh="#17152c",No="#d3203d",ar="#121a36",dl="#194479",cr="#188691",Md="#61e2d2",x6=[["#ba332d","#541d3a","#ffa45a","#ffeecb"],["#216e66","#122b45","#6bc7a5","#f4d8a2"],["#663750","#1f2540","#cd7182","#f3d9aa"],["#333e78","#141933","#799cc9","#f5da96"],["#94411f","#492130","#ffba5d","#fcedcc"],["#375466","#25304a","#a3cbc7","#ffd297"]];function wd(i,t){let{hero:e,east:n,job:s,rank:r,female:a,seed:o=0,skin:l,plain:c}=t,h=r>=2,u=s==="gardener"||s==="artisan",f=s==="sailor",d=n||t.draped,p=s==="watch",g=t.rugged,x=d&&s==="trader",m=x&&t.b.culture==="roma",[_,T,v,S]=e?[dl,ar,cr,g6]:m?["#117e8b","#16244f","#ecb551","#fff6d6"]:x6[n&&s==="trader"?0:n&&s==="gardener"?1:(o*5+(t.b?.id||0)*3+t.i)%6],b=t.guest?.coat||_,M=p?"#25314c":T,R=e?hs:d?M:"#4f2c29",w=g?"#e8cab0":h?ke:S,E=e?32:c?12:20,I=e?18:c?8:12,V=e||!c,y=(H="cloth",$="torso")=>i.part(H,$);function P(H,$,et=0,X=!1){let K=(ot,rt,mt=0)=>{let[ct,J,j,lt,,xt=0,vt=0,gt=0]=ot,Dt=mt+vt*(.74*Sn(et*rt+1.7*ct)+.32*Sn(3*rt-4*ct)+.18*Ne(5*rt+.9*ct)),wt=X&&ct<2.87&&xt*Ne(rt)<0?.88:1;return[xt+(J+Dt)*Ne(rt)*wt,ct+gt*Sn(rt),lt+(j+Dt)*Sn(rt)]},nt;for(let ot=0;ot<H.length;ot++){let rt=H[ot],mt=H[ot-1],ct=Array.from({length:$},(J,j)=>{let lt=on*j/$,xt=Sn(et*lt+1.7*rt[0]);return{p:K(rt,lt),v:1+.067*Sn(lt-.45)+Gr(.24,ul(rt[6]||0)*7)*xt}});if(nt&&mt[4])for(let J=0;J<$;J++){let j=(J+1)%$,lt=nt[J],xt=nt[j],vt=ct[j],gt=ct[J],Dt=mt[4];i.quad(lt.p,xt.p,vt.p,gt.p,[se(Dt,.978*lt.v),se(Dt,.978*xt.v),se(Dt,vt.v),se(Dt,gt.v)])}nt=ct}return(ot,rt,mt=0)=>{let ct=1;for(;ct<H.length-1&&H[ct][0]<rt;)ct++;let J=H[ct-1],j=H[ct],lt=Pa(0,Gr(1,(rt-J[0])/(j[0]-J[0]||1)));return m6(K(J,ot,mt),K(j,ot,mt),lt)}}function U([H,$,et],X,K,nt,ot,rt=8,mt=4){let ct=(J,j)=>[H+X*Sn(j)*Ne(J),$+K*Ne(j),et+nt*Sn(j)*Sn(J)];for(let J=0;J<mt;J++){let j=Kn*(J/mt-.5),lt=j+Kn/mt,xt=se(ot,.67+.54*J/mt);for(let vt=0;vt<rt;vt++){let gt=on*vt/rt,Dt=gt+on/rt;J&&i.tri(ct(gt,j),ct(Dt,j),ct(Dt,lt),xt),J<mt-1&&i.tri(ct(Dt,lt),ct(gt,lt),ct(gt,j),xt)}}}function k(H,$,et){let X=H(0,0),K=H(0,1);for(let nt=1;nt<=$;nt++){let ot=H(nt/$,0),rt=H(nt/$,1);i.quad(X,ot,rt,K,typeof et=="function"?et((nt-.5)/$):et),X=ot,K=rt}}function B(H,$,et=8){let X=(K,nt)=>H($*nt*Ne(K),$*nt*Sn(K));for(let K=0;K<et;K++){let nt=on*K/et,ot=X(nt,K%2?.67:1);i.tri(X(nt-Kn/et,.298),X(nt,0),ot,Uo),i.tri(ot,X(nt,0),X(nt+Kn/et,.298),ke)}}function z(H,$,et){if(m){i.quad(H(-$,0),H(0,$),H($,0),H(0,-$),[ke,S,ke,v]);return}for(let X=0;X<5;X++){let K=on*X/5,nt=(ot,rt)=>H($*rt*Ne(K+ot),$*rt*Sn(K+ot));i.quad(nt(-.43,.63),nt(0,0),nt(.43,.63),nt(.08,1),[et,v,et,et])}}y("skin","neck");let D=a?1.04:1.27;P([[4.82,.34,.267,0,se(l,.66)],[5.01,.197*D,.188*D,-.012,se(l,.84)],[5.225,.176*D,.17*D,-.017,se(l,.59)],[5.49,.204*D,.182*D,-.018,se(l,.67)],[5.59,.153*D,.148*D,-.013]],I),y();let C=a?.64:.693,F=a?.432:.494,N=p?.732:.697,L=e?dl:b,A=P([[2.864,.263,.167,0,e?"#282549":M],[2.995,.472,.318,-.02,e?"#282549":M],[3.16,.499,.306,-.019,b,0,.008],[3.329,.512,.322,-.016,se(L,.71),0,.011],[3.516,F+.048,.323,-.01,L,0,.009],[3.72,F,.313,-.009,se(L,.8),0,.011],[3.82,F+.038,.342,0,L,0,.016],[3.891,F+.032,.339,.002,se(L,.71),0,.008],[4.085,C-.105,.355,.022,L,0,.014],[4.316,C-.037,.415,.052,L,0,.011],[4.501,C,.44,.05,se(L,1.07),0,.009],[4.708,N,.396,.019,L,0,.008],[4.865,N-.009,.303,-.011,L,0,.003],[4.932,.56,.267,-.01,L],[5.032,.245,.217,-.01,L],[5.066,.16,.15,-.01]],E,7),O=e?3.95:d?4.075:4.253,W=(H,$)=>.053+(H-O)*.56+.026*Ne(5*H)+$,q=(H,$,et=.023)=>A(H,$,et);if(y("silk"),!u){let H=($,et)=>{let X=Ni(O,e?4.774:4.889,$);return q((2*et-1)*W(X,0),X)};for(let $=0;$<6;$++)k((et,X)=>H(et,($+X)/6),10,e?S:se(S,.87));for(let $ of[-1,1]){let et=(X,K)=>{let nt=Ni(O-.094,e?4.728:4.866,X);return q($*W(nt,K*(.26+.14*Ne(Kn*X))),nt,.041+.018*Ne(Kn*K))};for(let[X,K,nt]of[[0,.18,e?Uo:w],[.18,.76,e?cr:M],[.76,1,e?ke:v]])k((ot,rt)=>et(ot,Ni(X,K,rt)),12,nt);if(e||h){y("metal");for(let X=0;X<4;X++){let K=3.871+X*.196;U(q($*(.455+.145*X),K,.045),.039,.043,.031,ke,6,3)}y("silk")}}}y("silk");let Y=e?No:d?v:M,Z=P([[3.134,.646,.469,-.006,se(Y,.62),0,.004,-.028],[3.245,.649,.451,-.006,Y,0,.015,-.061],[3.346,.599,.422,-.009,se(Y,.72),0,.013,-.027],[3.391,.59,.397,-.013,Y,0,.013,.022],[3.515,F+.087,.381,-.012,se(Y,.73),0,.009,.024],[3.576,F+.078,.372,-.012,Y,0,.016,.017],[3.683,F+.04,.355,-.015,se(Y,.86),0,.009,.008],[3.699,F-.005,.311,-.018]],E,8);y(d&&!e?"silk":"leather"),k((H,$)=>Z(on*H,3.39+.169*$-.082*Ne(on*H),.016),E,R);for(let H of[3.383,3.548])k(($,et)=>Z(on*$,H+.019*et-.082*Ne(on*$),.028),E,e?ko:ke);y("metal");let G=(H,$)=>Z(H+.127,3.455+$-.082*Ne(H+.127),.047);for(let H of[-1,1])k(($,et)=>G(-.243+.486*$,H*(.083+.037*et)),4,ke),k(($,et)=>G(H*(.19+.053*et),-.118+.236*$),3,Uo);if((d||e)&&U(G(0,0),.067,.078,.04,e?Md:No),d&&!e&&!u){y("silk");let H=($,et)=>q(Ni(-.715,.717,$)+.231*et,4.859-1.188*$,.081);for(let[$,et,X]of[[0,.22,S],[.22,.88,M],[.88,1,v]])k((K,nt)=>H(K,Ni($,et,nt)),15,X);if(x){for(let $ of[-1,1]){let et=(X,K)=>[$*(.049+X*.478),3.469+.145*X+K*(.088+.094*X),-.491-.14*Ne(X*Kn)+.06*K*K];for(let X=-3;X<3;X++)k((K,nt)=>et(K,(X+nt)/3),5,X===2?ke:v);k((X,K)=>[$*(.235*X+.18*K),3.45-X*.58,-.525-.11*X+.047*K],5,v)}U([0,3.455,-.543],.173,.154,.143,b)}}if(u){y("suede");let H=($,et)=>q(et*(.556+.43*$**2),4.523-.846*$,.033);for(let $=-5;$<5;$++)k((et,X)=>H(et,($+X)/5),10,$===-5||$===4?v:S);for(let $ of[-1,1])k((X,K)=>q($*(.334+.345*X+.178*K),4.499+.405*X,.029),5,se(S,.8)),U(H(.069,.733*$),.044,.045,.033,hs,6,3);z(($,et)=>q($/.383,4.106+et,.054),.143,b)}if(!["plume","reef"].includes(t.kind)&&["gardener","porter","scholar","traveler","artisan"].includes(s))for(let H of[-1,1]){let $=(ot,rt)=>q(H*(.334+.345*rt+.178*ot),4.499+.405*rt,.029),et=s==="artisan"?.252:.516,X=ot=>[$(ot,1),[H*(.403+.081*ot),4.957,.171-.041*ot],[H*(.405+.081*ot),4.992,.084-.026*ot],[H*(.409+.081*ot),5.006,-.031],[H*(.411+.081*ot),4.973,-.133],[H*(.416+.077*ot),4.904,-.232],[H*(.388+.071*ot),4.709,-.365],[H*(.363+.071*ot),4.482,-(et-.085)],[H*(.349+.071*ot),4.138,-et]],K=X(0),nt=X(1);if(!u){let ot=(rt,mt)=>q(H*(.399+.28*rt+.178*mt),4.534+.37*rt,.044);k(ot,8,hs),U(ot(.02,.5),.049,.048,.028,ke,6,4)}for(let ot=1;ot<K.length;ot++)i.quad(K[ot-1],K[ot],nt[ot],nt[ot-1],u?se(S,.8):hs)}if(e){y("leather");let H=(K,nt,ot=0)=>q(Ni(-1.204,.916,K)+.18*nt,4.79-1.181*K+.068*nt,.114+ot);for(let[K,nt,ot]of[[-1,-.812,ko],[-.812,.81,hs],[.81,1,ko]])k((rt,mt)=>H(rt,Ni(K,nt,mt)),22,ot);y("metal");for(let K of[-1,1])k((nt,ot)=>H(.397+.149*nt,K*(.93+.272*ot),.022),4,ke),k((nt,ot)=>H(.471+.073*K+.024*ot,-1.15+2.3*nt,.024),6,Uo);for(let K of[.285,.612,.683,.754])U(H(K,0,.015),.029,.028,.027,ke,6,3);y("silk");let $=(K,nt,ot=0)=>[(K-.5)*(1.28+.18*nt)+.081*nt,4.878-nt*(1.442-.35*Sn(on*K))-.116*Sn(on*K),-.313-.319*nt-.082*Ne(nt*Kn)-.081*Sn(K*Kn*6)*nt+.098*(K-.5)**2-ot];for(let K=0;K<18;K++){let nt=[0,.21,.5,.773,.821,.91,.931,.976,1];for(let ot=1;ot<nt.length;ot++){let rt=K===0||K===17?ke:[ar,dl,dl,cr,ar,ke,cr,ar][ot-1],mt=(ct,J)=>$((K+ct)/18,nt[ot-1+J]);i.quad(mt(0,0),mt(1,0),mt(1,1),mt(0,1),rt)}}y("metal");let et=(K,nt,ot=.039)=>$(.5+K/1.37,.454-nt/1.61,ot);k((K,nt)=>et((.36+.019*nt)*Ne(K*on),(.36+.019*nt)*Sn(K*on)),32,ke),B(et,.463),U(et(0,0,.059),.079,.076,.051,Md),y("silk","chest");let X=P([[4.659,.372,.372,.039,"#721837",0,.019,-.093],[4.719,.633,.466,.035,No,0,.019,-.081],[4.793,.689,.522,.03,"#a40f33",0,.012,-.102],[4.857,.637,.457,.015,No,0,.024,-.075],[4.944,.582,.411,.009,"#ff4851",0,.017,-.059],[4.995,.492,.357,-.024,"#bd1633",0,.021,-.025],[5.066,.388,.327,-.031,No,0,.026,-.034],[5.142,.258,.231,-.008,"#9d183c",0,.012,-.01],[5.137,.156,.156,-.013]],E,6);for(let K of[4.819,4.978])k((nt,ot)=>X(on*nt,K+.029*ot+.052*Ne(on*nt),.017),E,"#fa5251");U([-.424,4.937,-.343],.213,.183,.235,"#bd1833",12,6),y("metal"),U([.314,4.837,.451],.163,.16,.08,ke,12,5),U([.314,4.837,.5],.129,.127,.063,ar,12,5),B((K,nt)=>[.314+K,4.837+nt,.569],.104),y("silk","scarf");for(let K=0;K<2;K++){let nt=(ot,rt)=>[-.366-ot*(K?.773:1.364)+.127*Ne(ot*8)+rt*Ne(3*ot)*.063,4.929-ot*(K?1.15:.63)+Ne(ot*8+K*.51)*.169+rt*(.114+.068*ot)-.087*ot**8*(1-ul(rt)),-.339-ot*(K?1.543:1.92)+.041*rt*rt];for(let ot=-3;ot<3;ot++)k((rt,mt)=>nt(rt,(ot+mt)/3),26,rt=>rt>.88&&rt<.921?ke:ot===2?"#ff5961":K?"#9d1733":No)}}else{y("silk");let H=g?w:d?M:v;P([[4.787,.311,.272,.018,H,0,.003,-.059],[4.84,.376,.459,.029,H,0,.009,-.039],[4.918,.425,.402,0,w,0,.007,-.022],[4.972,.39,.343,0,H,0,.005,-.029],[5.065,.284,.267,0,M],[5.084,.146,.138,0]],I,5)}for(let H of[-1,1]){let $=H>0?"+":"-",et="leg"+$,X="arm"+$,K="hand"+$;y("cloth",et);let nt=d&&!e||f||s==="porter",ot=e?"#282549":d?M:se(M,1.34),rt=x?.318:nt?.261:.211,mt=x?.34:nt?.289:.236,ct=P([[.908,.153,.144,.004,Mh,.36*H],[1.117,.162,.181,.009,ot,.36*H,.014],[1.301,.171,.185,.03,se(ot,.61),.351*H,.006],[1.363,.198,.242,.051,ot,.354*H,.021,.021],[1.436,.181,.202,.065,se(ot,.76),.351*H,.013,-.013],[1.53,rt*.95,mt,.057,ot,.35*H,.019],[1.637,rt,mt,.07,se(ot,1.2),.35*H,.018,.022],[1.812,rt,mt,.055,ot,.35*H,.009],[2.096,rt+.027,mt+.051,.027,se(ot,1.17),.354*H,.013],[2.356,rt+.046,mt+.068,-.009,ot,.35*H,.017],[2.71,nt?.316:.282,nt?.339:.295,-.012,se(ot,.78),.334*H,.021],[2.917,.264,.307,-.012,se(ot,.62),.299*H,.013],[3.055,.23,.283,-.011,ot,.293*H,.007],[3.184,.234,.296,-.009,ot,.265*H],[3.259,.13,.179,0,null,.225*H]],I,7,nt);if(x&&V)for(let bt=0;bt<4;bt++){let Rt=H*(.43+bt*.591);k((at,Lt)=>ct(Rt+H*(.047*Lt+.052*at),1.56+at*1.18,.011),7,se(v,.64))}y(e?"suede":"cloth",et);let J=e?.093:-.899,j=e?2.47:m?1.946:x?2.26:u?2.43:h?2.22:2.74,lt=(bt,Rt,at=0)=>{let Lt=Ni(J+(e?.39:.11)*Rt**2,3.988-.147*Rt,bt),Q=Ni(3.291,j+.109*Sn(3.63*bt+.64*H)-(e?.438:.098)*bt,Rt),st=ct(H*Lt,Q,.067+at+.036*Gr(1,Pa(0,(Q-2.45)/.25))),ht=Gr(1,Pa(0,(Q-3.136)/.155)),pt=H*(.005+(.624-.094*ht)*Ne(bt*Kn)),Et=(.421-.089*ht)*Sn(bt*Kn),Ot=Pa(0,Gr(1,(Q-2.825)*2.22)),Xt=Gr(1,ul(.5-bt)*2)**3,kt=Ot+(1-Ot)*Xt*Pa(0,Gr(1,(Q-2.641)*3.01));return[Ni(st[0],pt,kt),Q,Ni(st[2],Et+Math.sign(Et)*at,kt)]},xt=e?19:c?9:14,vt=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let bt=0;bt<xt;bt++)for(let Rt=1;Rt<vt.length;Rt++){let at=(Q,st)=>lt((bt+Q)/xt,vt[Rt-1+st]),Lt=e?bt===0||Rt===7?ke:Rt===8?cr:ar:u&&bt<xt*.36?Rt===7?b:S:Rt===7?v:Rt===8?M:b;i.quad(at(0,0),at(0,1),at(1,1),at(1,0),[se(Lt,.78),Lt,Lt,se(Lt,.809)])}if(x&&V)for(let bt=0;bt<4;bt++){let Rt=.086+.097*bt,at=.59-.207*Ne(bt*1.955);z((Lt,Q)=>lt(Rt+Lt*.062,at-Q*.113,.027),bt===0?1.06:.72,S)}if(e)for(let bt=0;bt<6;bt++){let Rt=(2+bt*2)/xt;i.tri(lt(Rt-.04,.854,.028),lt(Rt,.681,.028),lt(Rt+.04,.854,.028),bt%2?cr:ke)}y("leather",et);let gt=e?"#6a3026":p?"#402635":d?"#3c2530":"#63372c",Dt=e?ko:d?se(S,.69):v,wt=H*.36,Nt=P([[.005,.162,.318,.134,Mh,wt+H*.011],[.051,.177,.343,.143,Mh,wt+H*.012],[.088,.179,.349,.15,se(gt,1.35),wt+H*.011],[.117,.175,.345,.146,gt,wt+H*.011],[.173,.17,.332,.138,gt,wt+H*.017],[.225,.161,.28,.097,gt,wt+H*.013],[.252,.16,.241,.062,se(gt,.81),wt+H*.006],[.339,.151,.181,.002,gt,wt,.007,.015],[.411,.176,.194,.006,se(gt,.68),wt,.016,.018],[.487,.154,.166,-.013,gt,wt,.008,.008],[.622,.16,.162,-.026,gt,wt],[.907,.199,.207,-.021,gt,wt],[1.08,.212,.219,-.009,se(gt,.82),wt],[1.182,.218,.228,.007,gt,wt],[1.239,.148,.157,.019,null,wt]],I,5);if(e||h||x){let bt=P([[1.041,.213,.225,-.008,hs,wt,.003,.044],[1.076,.243,.259,-.014,ke,wt,.002,.043],[1.107,.247,.26,-.013,gt,wt,.004,.046],[1.25,.232,.249,.009,ko,wt,.004,.042],[1.282,.223,.232,.022,hs,wt,.004,.038],[1.28,.148,.147,.018,null,wt]],I,5);k((Rt,at)=>bt(on*Rt,1.184+.026*at,.009),I,ko)}if(u||e||p||f)for(let bt of[-1,1])k((Rt,at)=>Nt(on*Rt*2,.53+Rt*.49+.052*at+bt*.072*Ne(4*Kn*Rt),bt<0?.012:.024),I*2,Dt);e&&(y("metal",et),U(Nt(H*1.29,.413,.016),.026,.067,.065,ke),U(Nt(H*1.29,.413,.041),.018,.035,.036,ar),B((bt,Rt)=>Nt(H*(1.52+bt/.185),.885+Rt,.038),.093)),y("cloth",X);let yt=e?S:d?b:M,ft=x?.296:u?.188:.213,St=P(u?[[3.798,.176,.176,-.052,l,H*.966],[3.94,.175,.18,-.053,l,H*.942],[4.029,.18,.188,-.042,se(l,.75),H*.93],[4.067,.191,.196,-.041,M,H*.918,.003],[4.085,.23,.213,-.039,se(S,.86),H*.918,.007,.012],[4.14,.235,.222,-.039,S,H*.912,.012,.022],[4.204,.218,.214,-.039,se(v,.81),H*.902,.009,.013],[4.239,.222,.219,-.037,v,H*.891,.011,-.006],[4.275,.216,.214,-.03,se(b,.71),H*.884,.008],[4.372,.225,.229,-.024,b,H*.857,.012],[4.571,.222,.221,-.021,b,H*.817,.009],[4.709,.237,.253,-.017,b,H*.766,.008],[4.804,.202,.21,-.017,b,H*.71,.007],[4.864,.112,.149,-.019,b,H*.652],[4.895,0,0,-.014,null,H*.611]]:[[3.798,.176,.176,-.052,M,H*.966],[3.83,.192,.194,-.061,M,H*.956],[3.886,ft,.211,-.071,d?v:M,H*.95,.012,.035],[3.955,ft+.015,.231,-.068,se(yt,.66),H*.943,.021,.049],[4.036,ft+.062,.261,-.057,yt,H*.934,.026,.058],[4.122,ft+.028,.243,-.05,se(yt,.87),H*.909,.022,.061],[4.269,ft+.049,.247,-.041,yt,H*.881,.02,.027],[4.499,.261,.253,-.028,yt,H*.832,.018,.013],[4.683,.271,.274,-.019,se(yt,.86),H*.782,.011],[4.812,.222,.202,-.019,yt,H*.755,.006],[4.89,.135,.12,-.019,yt,H*.649],[4.91,0,0,-.019,null,H*.583]],I,6);if(!u)for(let bt of[4.535,4.606])k((Rt,at)=>St(on*Rt,bt+.047*at+.053*Ne(on*Rt*H),.009),I,e?ke:v);if(e||p){y("leather",X);let bt=e?ar:"#344362",Rt=P([[4.521,.265,.256,-.016,bt,H*.835,.001,.023],[4.618,.326,.316,-.018,ke,H*.805,.002,.031],[4.652,.342,.329,-.019,bt,H*.803,.003,.042],[4.744,.332,.298,-.023,cr,H*.783,.003,.052],[4.834,.307,.262,-.031,bt,H*.726,.002,.043],[4.936,.217,.151,-.023,bt,H*.623,.001,.035],[4.963,.023,.043,-.004,null,H*.547]],I,3);y("metal",X),k((at,Lt)=>Rt(at*on,4.775+.029*Lt,.011),I,ke);for(let at=0;at<9;at++){let Lt=H*(.152+.355*at);k((st,ht)=>{let pt=Lt+H*(.3*ht+.028*Ne(st*8)),Et=.324+(at%2?.026:.044)*Ne(Kn*st*.8);return[H*(.8+.032*st)+Ne(pt)*Et,4.652-st*(.082+.155*Ne(at*.366))-.046*Ne(Kn*ht)*st,-.019+Et*Sn(pt)]},3,at%2?ke:Uo)}}if(x&&V){y("silk",X);for(let bt=0;bt<4;bt++)z((Rt,at)=>St(H*(.146+.395*bt+Rt*.295),4.251+.096*Sn(bt*1.83)+at*.079,.028),bt===1?1.23:.79,S)}let Ct=u||f?l:e?cr:M;y(u||f?"skin":e?"leather":"cloth",X);let Ut=P([[2.991,.111,.136,.124,M,H*1.039],[3.051,.129,.149,.119,e?ke:v,H*1.035],[3.112,.129,.147,.106,Ct,H*1.034],[3.346,.141,.16,.069,Ct,H*1.018],[3.56,.173,.184,.003,se(Ct,.88),H*.997],[3.642,.181,.191,-.027,se(Ct,.93),H*.982],[3.71,.171,.183,-.04,se(Ct,.97),H*.972],[3.798,.176,.176,-.052,null,H*.966]],I);if((e||h)&&(y("metal",X),k((bt,Rt)=>Ut(on*bt,3.597+.067*Rt,.01),I,ke),k((bt,Rt)=>Ut(on*bt,3.523+.023*Rt,.01),I,ke),k((bt,Rt)=>Ut(H*(.96+.135*Rt),3.117+.481*bt,.012),6,ke),e))for(let bt=0;bt<3;bt++)U(Ut(H*1.55,3.223+bt*.113,.006),.022,.039,.039,Uo,6,3);let Pt=e||p,It=Pt?hs:l;y(Pt?"leather":"skin",K),P([[2.704,.071,.127,.16,It,H*1.035],[2.779,.096,.17,.158,It,H*1.055],[2.904,.099,.167,.147,It,H*1.055],[2.999,.1,.133,.13,It,H*1.041],[3.073,.099,.123,.121,null,H*1.035]],e?10:7),e&&U([H*1.138,2.869,.134],.022,.066,.073,ke,8,3),p||y("skin",K);for(let bt=0;bt<4;bt++){let Rt=.274-.079*bt,at=2.473+.029*ul(bt-1)+.023*(bt===3),Lt=p?hs:l;P([[at,.007,.008,Rt+.014,Lt,H*.928],[at+.031,.029,.03,Rt+.014,Lt,H*.946],[at+.101,.032,.034,Rt+.014,se(Lt,.87),H*1.009],[2.717,.04,.04,Rt,Pt?hs:Lt,H*1.048],[2.812,.037,.038,Rt-.005,null,H*1.049]],e?7:5)}P([[2.636,.01,.012,.309,It,H*.922],[2.729,.045,.043,.322,It,H*.935],[2.824,.057,.051,.302,It,H*.973],[2.936,.051,.065,.231,null,H*1.033]],e?8:6)}}var{sin:Ia,cos:Fo,PI:pl,exp:v6,abs:wh,min:Nx,max:y6,sqrt:Fx}=Math;function lr(i,t,e){return new Tt(i).lerp(new Tt(t),e)}function _6(i){let{hero:t,skin:e,hair:n,female:s,elder:r,youth:a,iris:o,seed:l}=i,c=s&&!t&&(i.job==="trader"||l%3===0),h=document.createElement("canvas"),u=t?768:i.plain?160:320;h.width=u,h.height=u*2;let f=h.getContext("2d"),d=(M,R,w)=>"#"+lr(M,R,w).getHexString(),p=d(e,"#280f20",.72),g=d(e,"#b32239",s?.64:.38),x=d(n,"#210f1e",r?.58:.68),m=(M,R)=>"#"+new Tt(M).multiplyScalar(R).getHexString(),_=(M,R)=>{f.fillStyle=M,f.fill(new Path2D(R))};function T(M,R,w,E,I,V=1){f.save(),f.translate(R,w),f.scale(E,I);let y=f.createRadialGradient(0,0,0,0,0,1);y.addColorStop(0,M),y.addColorStop(1,M+"00"),f.globalAlpha=V,f.fillStyle=y,f.fillRect(-1,-1,2,2),f.restore()}let v=(M,R,...w)=>{let E=f.createLinearGradient(0,M,0,R);return w.forEach((I,V)=>E.addColorStop(V/(w.length-1),I)),E};function S(M,R,w,E,I){f.beginPath(),f.ellipse(R,w,E,I,0,0,pl*2),f.fillStyle=M,f.fill()}for(let M=0;M<2;M++){f.setTransform(u/1e3,0,0,u/1080,u/2,M*u),f.fillStyle=v(220,1055,m(e,.58),e,e,m(e,.79)),f.fillRect(-500,0,1e3,1080),T(m(e,1.35),0,665,370,440,.69),T(m(e,.66),0,883,186,85,.39);for(let w of[-1,1]){if(f.save(),f.scale(w,1),T("#d0353b",220,682,160,98,c?.39:s?.3:.2),c&&w>0&&S("#623038",249,655,5,5),T("#ffd59a",185,627,112,37,.16),T("#ffbe95",226,640,71,12,.27),t||!c&&l%4===0)for(let I=0;I<19;I++){let V=92+194*wh(Ia(712*I+w*18)),y=655+38*Fo(69*I+w*19)+11*Ia(I*4);S(p+"8a",V,y,1.8+I%3,2.5+I%2)}T("#672036",155,514,182,132,.34),T(p,160,527,113,74,.49),T("#fdb078",175,593,115,25,.44),f.translate((c?175:163)+(l%4-2)*3,558+(r?5:c?19:0)),f.scale(a?1.07:c?1.03:s?1:.91,r?.69:c?.745:a?1.16:s?1.04:.83),f.rotate((t?-.023:c?-.115:(l%7-3)*.033)+(r?.09:0));let E="#291525";if(M)_(E,"M-92 17 Q-15 44 97 2 L116 -5 Q54 55 -92 17"),_(p,"M-76 -5 Q-30 13 56 -7 Q0 18 -76 -5");else{let I="M-93 13 C-57 -64 42 -66 99 -23 C79 36 -8 64 -93 13";f.save(),f.clip(new Path2D(I)),f.fillStyle=v(-44,29,"#9c6c75","#f6e1d3","#fff7da"),f.fillRect(-130,-80,260,160),f.translate(-4,t?-1:c?2:6),S("#211325",0,0,49,53);let V=t?"#177780":o;S(v(-43,46,"#171023","#201629",V,d(V,"#ffdd69",.6)),0,0,43,48);for(let y=0;y<15;y++){let P=.32+y*.17;S("#ffe8a049",35*Fo(P),39*Ia(P),1.6,3)}S("#180f22",0,-4,26,32),T("#fcffe7",-13*w,-15,21,19,.55),S("#fff8e5",-15*w,-15,c?6:9,c?6:9),S("#fff3d4",23*w,17,4,4),f.restore(),_(E,s?"M-96 17 C-57 -74 30 -63 89 -37 Q102 -32 117 -44 L106 -24 L119 -30 L84 -1 L96 -21 C42 -55 -51 -57 -96 17":"M-96 17 C-56 -72 26 -68 110 -35 L87 -7 L95 -22 Q-19 -78 -96 17"),_("#532034","M-52 32 Q38 61 93 -13 Q48 60 -52 32"),_(p+"b5","M-81 -24 Q-31 -86 55 -66 Q-27 -81 -81 -24")}f.restore(),f.save(),f.scale(w,1),f.translate(171,444+(w>0&&t?-14:0)+7*Ia(l+3*w)),f.rotate(c?.18:t?.036:r?.12:.055*Fo(l)),f.scale(c?.842:.99,c?.74:s?.89:1.53),_(x,"M-110 -2 Q-102 -12 -94 -13 C-23 -34 35 -46 113 9 C29 -25 2 -8 -87 6 L-99 3 L-106 5Z"),r&&(_(p+"aa","M84 141 Q119 132 129 112 Q119 139 84 141"),_(p+"99","M-89 168 Q-29 191 6 172 Q-24 196 -89 168")),f.restore()}if(T("#c3342d",0,709,86,49,.35),T("#ffebbe",-8,696,28,15,.63),_(p+"cf","M-49 723 Q-37 715 -15 733 Q-43 728 -49 723 M14 733 Q46 713 49 725 L35 723 Z"),T("#712234",0,749,43,21,.22),f.save(),f.translate(1,838+l%3*5),f.scale(s?.96:1.13,1),f.rotate(t?-.061:l%2?.038:-.022),c&&(f.rotate(-.064),f.scale(.91,1.21)),t||!c&&l%3===1?(_(g,"M-129 -26 Q-79 -15 -8 -13 Q33 -22 121 -28 Q-8 79 -129 -26"),_("#60172a","M-132 -31 Q-63 -3 127 -31 Q4 46 -132 -31"),_("#fff4dc","M-94 -16 Q-39 -4 91 -20 Q4 24 -94 -16")):(_(g,"M-105 -12 Q-31 -19 -2 -13 Q27 -22 110 -18 Q17 6 -105 -12"),_(g,"M-84 0 Q0 48 79 -6 Q6 15 -84 0"),_("#622131","M-112 -18 Q-53 8 0 -1 Q21 4 117 -23 Q26 24 -112 -18")),T("#ffdeab",6,21,43,7,.53),T(p,-114,-20,14,15,.46),T(p,112,-24,14,15,.45),f.restore(),!s&&!a&&(r||i.job==="gardener"||l%3===2)){let w=d(n,"#2a1320",.46);if(_(w+"bb","M-420 534 Q-333 609 -302 709 Q-250 824 -164 843 Q-116 865 -75 916 L-29 927 L-24 909 L25 910 L36 925 Q151 882 166 840 Q301 760 314 669 L434 491 L480 1080 L-500 1080Z"),r||l%2||i.job==="gardener")for(let E of[-1,1])f.save(),f.scale(E,1),_(w,"M2 791 Q79 759 169 862 Q100 817 39 815 Q23 811 2 791"),f.restore()}}let b=new Ei(h);return b.colorSpace=Rn,b.anisotropy=4,b}function Sd(i,t){let{female:e,hero:n,skin:s,elder:r,seed:a}=t,o=!n&&e&&(t.job==="trader"||a%3===0),l=(o?1.025:e?.976:1.052)*(1+.013*(a%5-2)),c=o?.043:e?0:r?.053:.044,h=[[4,.016,.046,-.09],[35,.19,.164,-.219],[103,.302,.27,-.365],[193,.378,.365,-.454],[329,.414,.41,-.483],[453,.407,.42,-.483],[511,.403,.414,-.474],[554,.397,.408,-.46],[601,.39,.408,-.444],[648,.383,.415,-.417],[680,.376,.415,-.382],[705,.37,.413,-.359],[720,.365,.412,-.342],[742,.355,.409,-.303],[768,.349,.406,-.263],[804,.335,.404,-.218],[842,.31+c*.3,.399,-.183],[891,.276+c*.5,.387,-.111],[938,.226+c*.81,.369,-.042],[984,.164+c,.352,.062],[1023,.082+c,.32,.16],[1041,.002,.253,.25]];i.part("face","head");let u=n?72:t.plain?26:40,f=([d,p,g,x],m)=>{let _=2*pl*(m/u-.5),T=Math.sign(_)*pl*(wh(_)/pl)**1.34,v=l*p*Ia(T),S=6.28-.001*d+(o?265e-6*y6(0,d-854):0),b=(R,w,E,I)=>v6(-(((wh(v)-R)/E)**2+((d-w)/I)**2)),M=(g+x)*.5+(g-x)*.5*Fo(T);return Fo(T)>0&&(M+=(o?.04:.02)*b(.205,647,.121,87)-.014*b(.161,551,.09,63)+.012*b(.127,468,.116,50)+.018*b(0,832,.117,55),M+=(o?.049:e?.064:.078)*b(0,696,.061,54)+.047*b(0,604,.043,126)+.018*b(.047,713,.021,25),M-=.008*b(0,903,.088,23)),[v,S,M,.5+(Fo(T)>0?v:v<0?-.472:.472),1-d/1080]};for(let d=1;d<h.length;d++)for(let p=0;p<u;p++){let g=(x,m)=>f(h[x],m);i.quad(g(d-1,p),g(d,p),g(d,p+1),g(d-1,p+1),"#ffffff")}return _6(t)}var{PI:kn,sin:$t,cos:we,abs:ml,sqrt:Vx,max:Td,min:Hx,pow:gl}=Math,He=2*kn,zs="#d88937",fr="#ffe09a";var Wr="#ae1636",Th="#152547",Sh="#0c8289";function ts(i,t){return new Tt(i).multiplyScalar(t)}function Ed(i,t,e,n,s){let r=1-s;return i.map((a,o)=>r**3*a+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function Ad(i,t){let{hero:e,skin:n,hair:s,female:r,elder:a,seed:o,rugged:l,job:c,east:h}=t,u=["plume","grove","gem","moss","reef"].includes(t.kind),f=!e&&r&&(c==="trader"||o%3===0),d=(f?1.025:r?.976:1.052)*(1+.013*(o%5-2)),p=lr(s,"#190f22",.31),g=lr(s,a?"#fff4e0":"#f09a63",e?.16:.083),x=!u&&(c==="gardener"||c==="sailor"&&h),m=!x&&!u&&r&&!e&&(h||o%2===1),_=e||o%2?1:-1,T=y=>i.part(y,"head");function v(y,P,U,k){let B;for(let z=0;z<=P;z++){let D=z/P,C=[];for(let F=0;F<=y;F++){let N=F/y;if(C.push([U(N,D),k(N,D)]),B&&F){let L=[B[F-1],B[F],C[F],C[F-1]];i.quad(...L.map(A=>A[0]),L.map(A=>A[1]))}}B=C}}let S=(y,P,U,k,B,z,D,C=12,F=7)=>v(C,F,(N,L)=>[y+k*$t(kn*L)*$t(He*N),P-B*we(kn*L),U+z*$t(kn*L)*we(He*N)],(N,L)=>ts(D,.55+.65*L));function b(y,P,U,k=10,B=5){let z,D;for(let C=0;C<=k;C++){let F=C/k,N=new it(...y(F)),L=typeof P=="function"?P(F):P,A=new it(...y(F+1e-4)).sub(new it(...y(F-1e-4))).normalize();D||(D=ml(A.y)<.93?new it(0,1,0):new it(1,0,0));let O=A.clone().cross(D).normalize();D=O.clone().cross(A).normalize();let W=Array.from({length:B},(q,Y)=>N.clone().addScaledVector(O,L*we(Y*He/B)).addScaledVector(D,L*$t(Y*He/B)).toArray());if(z)for(let q=0;q<B;q++){let Y=(q+1)%B;i.quad(z[q],W[q],W[Y],z[Y],U)}z=W}}function M(y,P,U,k,B,z,D=p,C=.54,F=0){let N=W=>Ed(y,P,U,k,W),L=e?10:6,A=e?12:t.plain?5:7,O=[];for(let W=0;W<=A;W++){let q=W/A,Y=new it(...N(q+1e-4)).sub(new it(...N(q-1e-4))).normalize(),Z=new it(...z).cross(Y).normalize().applyAxisAngle(Y,F*(q-.3)),G=Y.clone().cross(Z).normalize(),H=B*(.71+.33*$t(kn*q))*gl(1-q**2,.87);O.push([new it(...N(q)),Z,G,H])}v(L,A,(W,q)=>{let[Y,Z,G,H]=O[Math.round(q*A)];return Y.clone().addScaledVector(Z,H*$t(He*W)).addScaledVector(G,H*C*we(He*W)).toArray()},(W,q)=>{let Y=Td(0,we(He*(W-.033))),Z=gl(Td(0,we((q-.414-.095*$t(He*W))*7)),12);return ts(lr(D,g,Y*(.088+.44*Z+.17*gl($t(3*kn*W),6))),(.72+.46*Y)*(.66+.4*$t(q*kn)))})}for(let y of[-1,1]){T("skin");let P=y*.392*d;if(S(P,5.61,.012,.077,.126,.091,n,9,6),S(P+y*.036,5.614,.058,.037,.087,.053,lr(n,"#9c3938",.41),8,5),e||r||c==="sailor"){T("metal");let U=P+y*.048;S(U,5.518,.076,.037,.039,.043,fr,8,4),b(k=>[U+.053*we(k*He),5.445+.082*$t(k*He),.085+.025*we(k*He)],.01,zs,12,4),S(U,5.345,.082,.032,.058,.032,e?Sh:Wr,7,4)}}T("hair"),v(e?40:24,10,(y,P)=>{let U=y*He,k=we(U),B=1.77-.79*k+.14*$t(3*U),z=.015+P*B;return[.477*d*$t(U)*$t(z),5.756+.581*we(z),-.044+.55*we(U)*$t(z)]},(y,P)=>ts(p,.7+.46*$t(P*kn)+.15*$t(28*He*y+4*P)));let w=e||r&&!m&&!x&&!u,E=e?17:t.plain?7:11;for(let y=0;y<E;y++){let P=1.266+(He-2.532)*y/(E-1),U=$t(P),k=we(P),B=$t(4.24*y+o),z=w?.46+.113*B+.055*we(P*3):m?.033:r?.094:-.176+.076*B,D=[.269*U,6.127,.263*k-.056],C=(r?.533:.48)*d;M(D,[C*U,5.765,.61*k-.036],[C*U+.042*B,5.47-z*.63,.556*k-.113],[(.371+z*.24*B)*U+.19*B*z,5.442-z,.53*k-.14-.216*z+.053*B],(e?.135:.154)*d,[U,0,k],y%4===1?s:p,.61,.41*B)}for(let y of[-1,1]){let P=w?.173+y*.093:r?.12:0;M([y*.293,6.117,.209],[y*.47,5.91,.225],[y*.344,5.63,.238],[y*(.342+.034*_),5.567-P,.298],r?.096:.074,[y*.75,0,.68],s,.59,y*.59),r&&M([y*.398,5.937,.209],[y*.451,5.767,.143],[y*.394,5.59,.168],[y*.493,5.51-P,.265],.037,[y*.8,0,.6],p,.58,y*.7)}if(e){for(let y of[-1,1])for(let P=0;P<5;P++){let U=y*(.365+.014*P),k=.056-.083*P;M([U,5.983,k],[U+y*.101,5.718,k-.031],[U+y*.025,5.263,k-.032],[U+y*(.13+.051*P),5.195+.053*$t(P*2.51),k-.171],.067,[y,.06,.46],P===2?g:s,.67,y*.964)}for(let y=0;y<8;y++){T(y===6?"metal":"hair");let P=5.741-y*.082,U=-.41-.028*$t(y*.8);S(U,P,.247,.043,.065,.043,y===6?fr:y%2?p:s,8,5)}T("metal"),S(-.394,5.084,.254,.035,.083,.031,Sh,9,5),T("hair")}let I=y=>[y[0]*_,y[1],y[2]];function V(y,P,U,k,B,z=p){M(...[y,P,U,k].map(I),B,[0,.18,1],z,.52,-.33*_)}if(f)for(let y=-5;y<=5;y++){let P=y*.207,U=$t(P),k=we(P),B=$t(y*1.63);y===-3||y===2||M([.126*U,6.232,.127*k],[.43*U-.065,6.183,.522*k],[.482*U+.023,5.992,.48*k],[.449*U-.041,5.927-.09*U*U+.045*B,.435*k],y===3||y===-2?.135:.098,[U,.119,k],y%3?p:s,.618,.267*B)}else{let y=e?.005:x?.03:0;V([.136,6.18,.219],[.086,6.035,.482],[-.228,6.09,.55],[-.377,5.72+y,.259],.136,s),V([.11,6.153,.26],[.164,5.945,.484],[-.063,5.952,.524],[-.292,5.85+y,.336],.098),V([.172,6.137,.247],[.123,5.966,.427],[.31,5.992,.403],[.407,5.783+y,.18],.121,s),x||(V([.098,6.205,.126],[-.031,6.186,.423],[-.356,6.135,.421],[-.464,5.76,.085],.13),V([.084,6.146,.28],[.19,6.032,.477],[.155,5.975,.473],[.053,5.855,.434],.046,s))}if(m){S(-.044,6.348,-.309,.301,.286,.292,p,18,10);for(let y=0;y<7;y++){let P=y*He/7,U=$t(P),k=we(P);M([0,6.19,-.32],[.45*U,6.26,.45*k-.32],[.383*U,6.688,.383*k-.32],[0,6.592,-.29],.159,[U,0,k],y%2?s:p,.53,1.35)}T("silk"),S(-.006,6.204,-.314,.351,.086,.355,Wr,18,6),T("metal"),b(y=>[-.61+y*1.16,6.37-y*.244,-.29],.018,zs,2);for(let y=0;y<3;y++){let P=-.445+y*.06,U=6.143;b(k=>[P,U-k*(.284+.1*$t(y*4)),.101],.006,fr,2,4),S(P,U-.29-.1*$t(y*4),.101,.023,.048,.023,zs,6,4)}for(let y=0;y<3;y++){let P=-.355-.126*y,U=6.084+.142*y,k=.156-.123*y;T("silk");for(let B=0;B<5;B++){let z=B*He/5+y;S(P+.074*we(z),U+.084*$t(z),k,.069,.071,.042,y===1?"#ffcfb8":"#e13745",7,4)}T("metal"),S(P,U,k+.039,.046,.044,.045,fr,8,4)}}if(!r&&!t.youth&&(a||c==="gardener"||o%3===2)){T("hair");let y=lr(s,"#361926",.62);for(let P=-4;P<=4;P++){let U=P*.21,k=$t(U),B=we(U);M([.295*k,5.39,.355*B],[.31*k,5.34,.383*B],[.195*k,5.24,.347*B],[.21*k,5.181+.111*k*k+.012*we(P*2),.218*B],.061,[k,0,B],y,.59,.21*P)}for(let P of[-1,1])M([P*.012,5.491,.407],[P*.051,5.505,.449],[P*.131,5.468,.413],[P*.165,5.427,.379],.034,[0,0,1],y,.56,.119*P)}if(x){T("suede");let y=(P,U)=>{let k=He*P,B=.012+.96*U;return[B*$t(k),6.646-.68*U+.081*we(k)*U+.012*we(k*11)*U,B*we(k)]};v(44,9,y,(P,U)=>ts(U<.16?zs:"#e6b358",.891+.135*$t(18*kn*P)+.21*we(9*kn*U)));for(let[P,U,k]of[[1,"#74351f",.023],[.953,"#ffe096",.012],[.57,"#843028",.036],[.52,Wr,.024]])b(B=>y(B,P),k,U,38,5)}if(!e&&!u&&!x&&!m&&(t.draped||l||c==="watch"||c==="sailor")){T("silk");let y=c==="watch"?Th:l?"#803941":c==="sailor"?Wr:"#c3965c";v(24,9,(P,U)=>{let k=He*P,B=.513+.049*$t(U*kn)+.018*we(22*U+k*2)-.479*U**5;return[$t(k)*B,5.946+.524*U+.046*$t(k*2)*(1-U),we(k)*B*1.094-.036]},(P,U)=>ts(y,.765+.375*$t(22*He*P/12+22*U)+.26*U)),T("metal"),S(0,6.031,.516,.094,.102,.036,zs,9,5),S(0,6.034,.543,.056,.076,.021,c==="watch"?Wr:Sh,8,4)}e&&b6(i,T,v,b,S)}function b6(i,t,e,n,s){let r=(h,u,f)=>[h,u-.104*h+.036*f,f],a=(h,u)=>{let f=He*h,d=.546+.029*$t(u*kn)-.074*u-.442*u**11;return r(d*$t(f),6.008+.535*u,d*1.082*we(f)-.046)};t("suede"),e(54,11,a,(h,u)=>ts(Th,.57+.63*u+.135*$t(6*He*h))),t("silk"),e(54,5,(h,u)=>{let f=h*He,d=.558+.027*$t(u*kn);return r(d*$t(f),5.983+.216*u+.02*$t(f*3+2*u),1.109*d*we(f)-.038)},(h,u)=>ts(Wr,.55+.39*u+.24*$t(10*u+$t(h*He*3))));let o=(h,u,f=0)=>{let d=h*He,p=.5+.5*we(3*d),g=we(d),x=(1-p)**1.22,m=.23+.54*x,_=.135+.375*x,T=.507+m*$t(u*1.72)+.091*$t(kn*u),v=.541+_*$t(u*1.76)+.088*$t(kn*u),S=.48+.201*g+.07*$t(3*d);return r((T+f)*$t(d),6.036-.164*$t(u*kn)+u*u*(p*S-.044)+f*.4,(v+f)*g-.048)};t("leather"),e(84,10,o,(h,u)=>ts(u<.24?"#481e2d":Th,.58+.54*u+.24*we(3*He*h))),t("metal");for(let[h,u,f]of[[1,.029,fr],[.945,.012,zs],[.91,.008,zs]])n(d=>o(d,h,.009),u,f,100,6);for(let h=0;h<68;h++){let u=h/68;if(we(He*3*u)<-.45||ml($t(He*u))<.19)continue;let f=o(u,.864,.012);s(...f,.012,.016,.012,fr,5,3)}function l(h,u,f,d){t("metal"),s(h,u,f,.203*d,.212*d,.058*d,zs,22,8),s(h,u,f+.016*d,.187*d,.193*d,.056*d,"#0b4656",22,8);for(let p=0;p<8;p++){let g=p*kn/4-.086,x=p%2?.131:.239,m=[h+d*x*$t(g),u+d*x*we(g),f+.083*d],_=[h,u,f+.124*d];for(let T of[-1,1]){let v=g+T*.671;i.tri(m,_,[h+d*.063*$t(v),u+d*.063*we(v),f+.078*d],T>0?fr:zs)}}s(h,u,f+.132*d,.049*d,.049*d,.031*d,Wr,10,7)}l(0,6.343,.67,.936);function c(h,u,f,d,p,g,x,m){let _=v=>Ed(h,u,f,d,v),T=(v,S)=>{let[b,M,R]=_(v),w=p*(.025+ml($t(kn*v))**.62)*S;return[b+w*we(m),M+w*$t(m)+.04*S*S,R-.062*S*S+.027*$t(8*v)]};t("silk");for(let v of[-1,1])for(let S=0;S<31;S++){let b=S/31,M=(S+1)/31,R=.998-.54*gl(ml(we(S*2.1+v)),9),w=(I,V)=>T(I*(1-.106*V),v*V),E=lr(g,x,b**1.3);i.quad(w(b,0),w(M,0),w(M,1),w(b,R),[ts(E,1.25),E,ts(E,.74),ts(E,S%3?.89:.58)])}t("metal"),n(v=>{let S=T(v,0);return S[2]+=.01,S},v=>.018*(1-v)+.002,fr,24,5)}c([-.66,6.233,.245],[-.825,6.846,.28],[-1.125,6.98,.36],[-1.631,6.802,.064],.116,"#7b1343","#f64b3e",-.65),c([-.663,6.187,.238],[-.578,7.09,.081],[-1.02,7.43,.164],[-1.566,7.08,-.09],.188,"#074564","#3cdccc",-.86),l(-.66,6.248,.348,.63)}var{PI:M6,sin:ti,cos:Os,abs:yl,max:Eh,min:Pd,acos:Cd,atan2:_l,hypot:La,floor:w6}=Math,S6=M6*2,zo=i=>Eh(0,Pd(1,i));function ei(i,t,e){let n=zo((e-i)/(t-i));return n*n*(3-2*n)}var Id=.754,Rd=Id*(3.08-.296),Ld=1.341,Dd=(i,t,e,n)=>t==="stride"?i+(n?Rd*zo((i-.296)/2.784):Rd):t==="reach"&&e?i-Ld*zo((4.52-i)/1.47):i;function T6(i,t){if(t!=="reach"&&t!=="stride")return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let a=e.getY(r),o=s[r],l=o.startsWith("arm")||o.startsWith("hand"),c=o.startsWith("leg");e.setY(r,Dd(a,t,l,c));let h=t==="stride"&&c&&a>.296&&a<3.08?1+Id:t==="reach"&&l&&a>3.05&&a<4.52?1+Ld/1.47:1;if(h!==1){let u=n.getX(r),f=n.getY(r)/h,d=n.getZ(r),p=1/(La(u,f,d)||1);n.setXYZ(r,u*p,f*p,d*p)}}}function E6(i,t){let e={},n=[];function s(c,h,u,f,d){let p=e[c]=new Lr;p.name=c;let g=c.startsWith("forearm")||c.startsWith("hand"),x=c.startsWith("shin")||c.startsWith("foot");return p.userData.anchor=new it(u,Dd(f,t,g,x),d),p.position.copy(p.userData.anchor),h&&p.position.sub(h.userData.anchor),(h||i).add(p),p.userData.index=n.length,n.push(p),p}let r=s("hips",null,0,3.08,0),a=s("chest",r,0,3.48,0);s("head",a,0,5.21,0);let o=s("scarf",a,-.36,4.99,-.28);s("tip",o,-.95,4.62,-1.27);for(let c of[-1,1]){let h=c<0?"-":"+",u=s("thigh"+h,r,c*.335,3.08,0),f=s("shin"+h,u,c*.35,1.668,.07);s("foot"+h,f,c*.36,.296,0);let d=s("upper"+h,a,c*.755,4.765,0),p=s("forearm"+h,d,c*.951,3.853,-.06);s("hand"+h,p,c*1.035,3.05,.122)}i.updateMatrixWorld(!0);let l=new wo(n);return i.bind(l),i.geometry.addEventListener("dispose",()=>l.dispose()),e}function A6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,a=new Uint16Array(4*r),o=new Float32Array(4*r),l=0;function c(h,u,f){a[l]=t[h].userData.index,o[l++]=1-f,f>0&&(a[l]=t[u].userData.index,o[l++]=f)}for(let h=0;h<r;h++){l=h*4;let u=s.getX(h),f=s.getY(h),d=s.getZ(h),p=u<0?"-":"+",g=n[h]||(f>5.19?"head":yl(u)>.761&&f>2.43?"arm"+p:f<2.96?"leg"+p:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",ei(4.96,5.39,f));break;case"torso":c("hips","chest",ei(3.19,4.01,f));break;case"scarf":d>-.93?c("chest","scarf",ei(-.29,-.93,d)):c("scarf","tip",ei(-.95,-1.97,d));break;case"arm-":case"arm+":{let x=g[3];if(f>4.35){let m=ei(.492,.81,yl(u))*ei(5.1,4.58,f);c("chest","upper"+x,Eh(m,ei(4.78,4.4,f)))}else f>3.45?c("upper"+x,"forearm"+x,ei(4.12,3.59,f)):c("forearm"+x,"hand"+x,ei(3.19,2.945,f));break}case"leg-":case"leg+":{let x=g[3];f>2.19?c("hips","thigh"+x,ei(3.25,2.72,f)):f>.82?c("thigh"+x,"shin"+x,ei(1.95,1.386,f)):c("shin"+x,"foot"+x,ei(.52,.214,f));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||p),ei(3.17,2.55,f));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new er(a,4)),i.setAttribute("skinWeight",new te(o,4)),T6(i,e),delete i.userData.bones}var C6=[[0,1.265,0,-.212,-4.96],[.119,.675,0,0,-4.96],[.424,-.838,0,0,-4.96],[.553,-1.478,0,.586,-4.96],[.626,-1.587,.138,.735,1.28],[.748,-.634,.251,.506,12],[.86,.673,.155,-.029,8.9],[.968,1.323,.078,-.248,0],[1,1.265,0,-.212,-4.96]],R6=[[0,1.126,0,-.126,-19.3],[.054,.084,0,0,-19.3],[.104,-.881,0,.158,-19.3],[.14,-1.576,0,.57,-19.3],[.206,-2.315,.657,.937,0],[.31,-2.254,.976,1.26,5.85],[.46,-.912,.82,.88,9.62],[.62,.675,.579,.326,6.18],[.764,1.371,.462,-.181,2.8],[.927,1.616,.181,-.254,0],[.972,1.501,.098,-.235,-7.83],[1,1.126,0,-.126,-19.3]];function P6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],a=r[0]-s[0],o=(i-s[0])/a,l=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*l+o*(1-o)*a*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var I6=new it(1,0,0),L6=new it(0,0,1),xl=new it,D6=new ye,vl=new ye;function U6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:La(t.y,t.z),lowLen:La(e.y,e.z),highAngle:_l(t.z,-t.y),lowAngle:_l(-e.z,-e.y)}}function k6(i,t,e,n,s,r,a){let{upLen:o,lowLen:l,highAngle:c,lowAngle:h}=a,u=i["thigh"+t],f=i["shin"+t],d=i["foot"+t],p=n.pitch*s,g=.292*Os(p)+(p>0?.452:-.184)*ti(p)+n.lift*s;xl.copy(u.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let x=e*(.36-r*s)-xl.x-.025*e,m=p>0?.452:-.184,_=xl.y-g,T=n.z*s-xl.z+.292*ti(p)+m*(1-Os(p)),v=Pd(o+l-2e-4,La(x,_,T)),S=_l(x,_),b=_l(-T,La(x,_)),M=b-Cd((o*o+v*v-l*l)/(2*o*v))+c,R=b+Cd((l*l+v*v-o*o)/(2*l*v))-h;vl.setFromAxisAngle(L6,S).multiply(D6.setFromAxisAngle(I6,M)),u.quaternion.copy(i.hips.quaternion).invert().multiply(vl),f.rotation.x=R-M,vl.multiply(f.quaternion),d.rotation.set(p,e*(.119-.065*s),0,"YXZ"),d.quaternion.premultiply(vl.invert())}function Ud(i,t,e){let{hero:n,seed:s=0,elder:r}=e,a=n?.087:e.job==="trader"?.012:.067,o=new ne,l=new Mo(i,t);o.add(l);let c=E6(l,e.kind),h=U6(c),u=e.kind==="reach",f=e.kind==="stride";A6(i,c,e.kind),i.computeBoundingSphere(),l.boundingSphere=i.boundingSphere.clone(),l.boundingSphere.radius+=1.42;let{hips:d,chest:p,head:g,scarf:x,tip:m}=c,_={},T=o.userData;T.bones=c,T.stepScale=f?1.42:1,T.ground=0,T.trade=e.job,T.stride={value:0},T.gesture={value:0};let v=0;T.blink={get value(){return v},set value(R){v=zo(R),t.userData.lids&&(t.userData.lids.value=v),l.morphTargetInfluences&&(l.morphTargetInfluences[0]=v)}};let S=s%2?1:-1,b=n?0:s*1.413;function M(R,w,E){let I=w/S6,V=I-w6(I),y=1-E,P=ti(R*2.43+b),U=ti(R*.97+b),k=Os(w+(n?1.354:-.068)),B=ti(w),z=E*ti(w+(n?1.14:.055)),D=n?.275+.125*Os(w*2-.926):.171+.091*Os(w*2-.511);d.position.set(.054*z+.037*y*S,d.userData.anchor.y-.024*y-D*E*(f?1.24:1),0),d.rotation.set(0,(n?.15:.115)*E*k,.038*z+.019*y*S,"YXZ"),p.rotation.set((n?.158:.032)*E+(r?.07:0)+.012*P,-(n?.393:.318)*E*k+y*(.092*S+.031*U),-.072*z-.024*y*S,"YXZ"),g.rotation.set(-(n?.126:.03)*E-.014*P+.023*Os(R*1.27+b),(n?.174:.156)*E*k+y*(.121*U-.052*S),.032*z+.025*y*ti(R*1.6+b),"YXZ");let C=(n?w:R*6)+b;x.rotation.set(.047*ti(R*2.2+b)+E*(.224+.068*ti(C)),.066*Os(R*2.81)+E*.14*B,-.072*ti(R*2.52)),m.rotation.set(.119*ti(R*2.6-.82)+E*.226*ti(C-.93),.077*ti(R*2.33-.83)+E*.15*Os(C),.061*U);for(let F of[-1,1]){let N=F<0?"-":"+";P6(F<0?V:(V+.5)%1,n?R6:C6,_),f&&(_.z*=T.stepScale,_.lift*=1.32),k6(c,N,F,_,E,a,h);let L=-F*E*Os(w+(n?1.476:-.153))*(u?.672:1),A=F<0?zo(T.gesture.value/2.5):0,O=A*(2-A)*(u?.836:1),W=n?.955:.278,q=(n?.817:.518)*L+(n?.346:.119)*E+.049*y,Y=n?.156*ei(.19,.84,L):0,Z=u?Eh(e.job==="trader"?.061:.014,.021+.015*P+.03*E):.042+.031*P+.061*E;c["upper"+N].rotation.set(q*(1-O)-1.13*O,-F*(.06+.134*E),F*(Z+.146*O+Y),"ZXY"),c["forearm"+N].rotation.set(-.047*y-W*E+.182*L-1.018*O,F*.04*y,F*(.016+.04*O),"XYZ"),c["hand"+N].rotation.set(.084+.052*L+.121*A,-F*.138,F*(.046*y+.139*A*ti(5.34*R+b)))}}return T.move=(R,w,E)=>{l.position.y=0,M(R,w,zo(E/.48))},T.tick=(R,w,E=0)=>{l.position.y=w?-.19*yl(ti(E)):0,T.blink.value=ei(.101,.009,yl((R+b)%4.117-3.672)),M(R,E,w?1:0)},M(0,0,0),{group:o,legs:[new ne,new ne],arms:[new ne,new ne]}}function kd(){return Ah({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#f1a574",hair:"#492035",iris:"#1b9182",female:!0,rich:!0,look:3,quality:"ultra"})}function Ah(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:a,job:o,female:l}=i,c=_d();wd(c,i),yd(c,i);let h=Sd(c,i);Ad(c,i),vd(c,i);let u=c.finish(),f=Ud(u,bd(h),i),d=f.group;if(d.userData.trade=o,!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),g=a==="broad"?1.47:a==="slender"?.83:a==="dwarf"?1.29:l?.928:o==="gardener"?1.14:o==="watch"?1.17:1+.036*(r%5),x=a==="giant"?2.11:a==="dwarf"?.72:1;d.scale.set(g,1,Math.sqrt(g)).multiplyScalar(p*x),d.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:1)}return f}var Nd=[[214,147,84,214,145,91,257,134,76,258,138,64,168,149,87,168,147,94,123,147,84,123,145,91,129,167,72,79,138,64,80,134,76,92,163,53,89,193,53,127,194,75,168,169,76,168,195,79,208,167,72,210,194,75,245,163,52,248,193,53,265,160,23,271,192,22,267,158,-10,272,190,-12,265,156,-43,272,189,-46,244,155,-74,247,188,-79,210,154,-95,212,188,-101,168,154,-102,168,188,-109,127,154,-95,125,188,-101,93,155,-74,90,188,-79,72,156,-43,65,189,-47,69,158,-10,65,190,-12,72,160,23,66,192,22,61,129,31,62,119,49,63,114,63,58,92,31,59,87,49,61,128,-9,63,127,-48,58,90,-11,72,66,23,72,61,42,79,46,40,82,54,22,73,57,-11,63,68,-11,69,58,-47,58,90,-49,85,127,-84,123,127,-106,168,127,-112,214,127,-106,252,127,-84,274,127,-48,276,128,-9,276,129,31,275,119,48,274,114,63,278,87,49,279,92,31,279,90,-11,279,90,-49,258,90,-92,215,90,-118,168,90,-123,215,73,-121,257,72,-92,277,70,-48,273,68,-11,265,66,23,265,61,42,255,54,22,258,46,40,264,57,-11,268,58,-47,251,60,-89,212,62,-116,168,73,-125,168,62,-120,122,73,-121,124,62,-116,79,72,-92,86,60,-89,60,70,-48,79,90,-92,122,90,-118,270,98,119,270,95,132,277,70,123,277,73,106,253,119,132,253,116,142,212,129,147,212,127,154,210,125,183,250,115,177,268,95,174,246,118,212,208,125,210,168,127,210,168,127,184,168,129,156,168,131,149,129,125,210,127,125,183,125,127,154,125,129,147,84,119,132,84,116,142,67,98,119,87,115,177,91,118,212,107,120,236,135,124,235,101,111,245,75,102,215,69,95,174,67,95,132,60,73,106,60,70,123,68,46,98,59,72,170,65,82,218,96,94,254,134,117,253,168,125,235,202,124,235,168,118,254,132,103,268,95,65,261,64,49,221,60,41,168,65,41,118,71,28,118,72,32,96,67,27,168,72,36,221,101,47,255,131,72,278,132,52,268,168,104,270,168,73,281,168,53,270,206,72,278,205,52,268,205,103,268,203,117,253,230,120,236,236,111,245,241,94,254,242,65,261,236,47,255,265,36,221,273,49,221,270,27,168,272,82,218,262,102,215,278,72,170,277,41,168,266,28,118,272,41,118,269,46,98,265,32,96,124,24,22,81,24,21,85,1,15,129,1,16,168,24,22,168,1,16,213,24,22,208,1,16,255,24,21,252,1,15,82,24,-93,121,24,-122,125,1,-116,89,1,-89,168,1,-121,168,24,-127,212,1,-116,216,24,-122,248,1,-89,255,24,-93,264,1,-49,272,24,-50,261,1,-13,267,24,-10,271,50,-12,274,52,-51,256,55,-92,216,56,-121,168,57,-128,121,56,-121,81,55,-92,62,52,-51,65,24,-50,72,1,-49,70,24,-10,76,1,-13,66,50,-12,77,47,23,82,19,39,259,47,23,254,19,39,275,305,5,276,302,-35,260,301,-40,267,305,-2,275,309,45,260,308,36,251,312,79,238,310,68,212,314,102,206,312,89,168,315,107,168,313,96,125,314,102,131,312,89,86,312,79,99,310,68,62,309,45,77,308,36,62,305,5,70,305,-2,61,302,-35,77,301,-40,86,298,-71,99,299,-71,123,296,-94,131,297,-93,168,294,-107,169,296,-100,214,296,-94,206,297,-93,251,298,-71,238,299,-71,291,194,-3,291,193,-46,289,284,-43,289,287,1,261,281,-83,262,193,-88,220,279,-108,220,193,-116,168,192,-126,168,278,-122,117,193,-116,117,279,-108,75,193,-88,76,281,-83,46,193,-47,48,284,-43,46,194,-3,48,287,1,49,290,45,47,195,41,74,196,81,76,293,84,119,295,110,120,197,108,168,295,115,168,197,114,217,197,108,218,295,110,261,293,84,263,196,81,290,195,41,288,290,45,51,187,-43,51,187,-4,79,186,-80,119,187,-105,168,186,-114,218,187,-104,258,186,-80,286,187,-42,286,187,-4,285,188,35,259,189,71,215,189,95,168,190,100,122,189,95,78,188,71,52,188,35,131,1,-78,126,1,-44,168,1,-77,205,1,-78,211,1,-44,168,1,-44,126,1,-11,168,1,-10,211,1,-11,279,22,169,274,24,118,272,30,222,244,39,261,208,44,277,168,44,279,129,44,277,93,39,261,65,30,222,58,22,169,62,24,118,168,5,97,218,5,97,219,0,122,265,0,123,259,6,96,268,2,173,220,2,172,262,8,223,168,0,122,119,5,97,118,0,122,77,6,96,71,0,123,117,2,172,69,2,173,168,2,172,218,8,221,239,16,257,210,18,264,168,18,267,168,8,221,119,8,221,75,8,223,97,16,257,127,18,264,214,18,41,168,18,41,123,18,41,49,74,100,58,46,91,62,34,89,56,102,114,78,127,128,123,138,143,168,141,145,61,57,47,49,85,56,68,45,46,121,151,99,168,154,102,216,151,99,263,138,84,120,-2,88,73,2,87,168,-2,89,217,-2,88,264,2,87,54,114,70,74,138,84,215,8,45,168,8,45,122,8,45,76,13,44,284,114,70,288,85,56,281,102,114,287,74,100,259,127,128,215,138,143,269,45,46,260,13,44,276,57,47,275,34,89,279,46,91,250,417,81,273,417,44,273,461,44,250,373,81,275,461,0,274,417,0,273,373,44,242,329,73,208,329,96,213,373,104,213,417,104,250,461,81,250,507,42,252,507,0,214,529,45,240,497,71,211,507,81,213,461,104,168,417,104,168,373,104,168,329,104,265,329,39,274,373,0,273,329,-1,265,329,-41,273,373,-44,273,417,-44,273,461,-44,250,507,-42,215,529,0,168,529,0,168,529,45,168,507,81,168,461,104,124,417,104,124,373,104,128,329,96,94,329,73,88,373,81,72,329,39,64,329,-1,65,373,44,88,417,81,124,461,104,127,507,81,124,529,45,123,529,0,124,529,-45,168,529,-45,214,529,-45,211,507,-81,240,497,-71,250,461,-81,250,417,-81,213,461,-104,168,507,-81,127,507,-81,168,461,-104,214,417,-106,250,373,-81,243,329,-75,209,329,-97,215,373,-107,168,417,-108,124,461,-104,98,497,-71,88,507,-42,88,461,-81,123,417,-106,168,373,-108,169,329,-106,129,329,-98,95,329,-75,72,329,-41,63,373,0,65,373,-44,88,373,-81,122,373,-107,88,417,-81,65,417,-44,63,417,0,65,417,44,88,461,81,64,461,44,63,461,0,64,461,-44,86,507,0,88,507,42,98,497,71],[0,1,2,0,2,3,1,0,4,1,4,5,5,4,6,5,6,7,6,4,8,6,8,9,6,9,7,7,9,10,9,8,11,11,8,12,12,8,13,13,8,14,14,8,4,13,14,15,14,4,16,14,16,15,16,4,0,15,16,17,16,0,18,16,18,17,17,18,19,19,18,20,19,20,21,21,20,22,21,22,23,23,22,24,23,24,25,25,24,26,25,26,27,27,26,28,27,28,29,29,28,30,29,30,31,31,30,32,31,32,33,33,32,34,33,34,35,35,34,36,35,36,37,37,36,38,37,38,39,39,38,40,39,40,41,41,40,11,41,11,12,11,40,42,42,40,38,11,42,9,9,42,43,9,43,10,10,43,44,44,43,45,45,43,42,44,45,46,45,42,47,47,42,38,47,38,36,47,36,48,48,36,34,47,48,49,47,49,45,45,49,50,45,50,46,46,50,51,51,50,52,52,50,53,53,50,54,54,50,55,55,50,49,54,55,56,55,49,57,57,49,48,57,48,58,58,48,34,58,34,59,59,34,32,59,32,30,59,30,60,60,30,28,60,28,61,61,28,62,62,28,26,62,26,24,62,24,63,63,24,22,63,22,64,64,22,20,64,20,65,65,20,3,3,20,18,3,18,0,65,3,66,66,3,67,67,3,2,66,67,68,66,68,69,66,69,65,65,69,70,65,70,64,64,70,71,64,71,63,63,71,72,63,72,62,62,72,73,62,73,61,61,73,60,60,73,74,74,73,75,75,73,72,75,72,76,76,72,71,76,71,77,77,71,78,78,71,70,78,70,79,79,70,69,79,69,80,80,69,68,79,80,81,79,81,78,81,80,82,78,81,83,78,83,77,77,83,84,77,84,76,76,84,85,76,85,75,75,85,86,75,86,87,87,86,88,75,87,74,87,88,89,89,88,90,89,90,91,91,90,92,91,92,93,93,92,56,93,56,55,93,55,57,93,57,94,93,94,91,94,57,58,94,58,59,94,59,95,94,95,91,91,95,89,89,95,87,87,95,74,74,95,60,60,95,59,96,97,98,96,98,99,97,96,100,97,100,101,101,100,102,101,102,103,101,103,104,101,104,105,101,105,97,97,105,106,97,106,98,106,105,107,107,105,108,108,105,104,108,104,109,109,104,110,110,104,103,110,103,111,111,103,112,112,103,102,109,110,113,113,110,114,114,110,111,114,111,115,115,111,116,116,111,112,115,116,117,115,117,118,118,117,119,115,118,120,115,120,114,114,120,121,114,121,113,113,121,122,113,122,123,113,123,109,123,122,124,124,122,121,124,121,125,125,121,120,125,120,126,126,120,118,126,118,127,127,118,119,127,119,128,127,128,129,129,128,130,127,129,131,127,131,126,126,131,132,126,132,125,125,132,133,125,133,124,124,133,134,124,134,123,123,134,135,123,135,109,109,135,108,108,135,136,108,136,107,136,135,137,137,135,134,137,134,138,138,134,133,138,133,139,139,133,132,139,132,140,140,132,131,140,131,141,141,131,129,141,129,142,142,129,130,142,130,143,143,130,144,142,143,145,142,145,141,141,145,146,141,146,140,140,146,147,140,147,139,139,147,148,139,148,138,148,147,149,138,148,150,138,150,137,150,148,151,151,148,149,151,149,152,151,152,153,153,152,154,151,153,155,151,155,150,150,155,156,150,156,137,137,156,136,136,156,157,136,157,107,157,156,158,158,156,155,158,155,159,159,155,153,159,153,160,160,153,154,160,154,161,160,161,162,160,162,163,160,163,159,163,162,164,159,163,165,159,165,158,158,165,166,158,166,157,157,166,107,107,166,106,106,166,167,167,166,165,106,167,98,167,165,168,168,165,163,168,163,164,168,164,169,168,169,170,168,170,167,167,170,98,98,170,99,99,170,171,171,170,172,172,170,169,173,174,175,173,175,176,173,176,177,177,176,178,177,178,179,179,178,180,179,180,181,181,180,182,183,184,185,183,185,186,185,184,187,187,184,188,187,188,189,189,188,190,189,190,191,191,190,192,191,192,193,193,192,194,193,194,195,195,194,196,195,196,182,182,196,181,181,196,197,197,196,198,198,196,194,198,194,199,199,194,192,199,192,200,200,192,190,200,190,201,201,190,188,201,188,202,202,188,184,202,184,203,203,184,183,203,183,204,204,183,205,205,183,186,205,186,206,205,206,207,207,206,208,205,207,209,205,209,204,209,207,210,210,207,174,174,207,208,174,208,175,210,174,211,210,211,52,53,210,52,210,53,209,209,53,54,209,54,204,204,54,56,204,56,203,203,56,92,203,92,202,202,92,90,202,90,201,201,90,88,201,88,200,200,88,86,200,86,199,199,86,85,199,85,198,198,85,84,198,84,197,197,84,83,197,83,212,212,83,81,212,81,82,181,197,212,181,212,82,181,82,213,214,215,216,214,216,217,214,217,218,218,217,219,218,219,220,220,219,221,220,221,222,222,221,223,222,223,224,224,223,225,224,225,226,226,225,227,226,227,228,228,227,229,228,229,230,230,229,231,230,231,232,232,231,233,232,233,234,234,233,235,234,235,236,236,235,237,236,237,238,238,237,239,238,239,240,240,239,241,240,241,242,242,241,243,242,243,244,244,243,245,244,245,215,215,245,216,246,247,248,246,248,249,248,247,250,250,247,251,250,251,252,252,251,253,252,253,254,252,254,255,255,254,256,255,256,257,257,256,258,257,258,259,259,258,260,259,260,261,261,260,262,261,262,263,263,262,264,264,262,265,264,265,266,264,266,267,267,266,268,268,266,269,268,269,270,270,269,271,270,271,272,270,272,273,273,272,274,274,272,275,274,275,276,274,276,277,277,276,249,249,276,246,242,252,255,242,255,240,252,242,244,252,244,250,250,244,248,248,244,215,248,215,249,249,215,214,249,214,277,277,214,218,277,218,220,277,220,274,274,220,273,273,220,222,273,222,224,273,224,270,270,224,268,268,224,226,268,226,267,267,226,228,267,228,230,267,230,264,264,230,263,263,230,232,263,232,234,263,234,261,261,234,236,261,236,259,259,236,257,257,236,238,257,238,240,257,240,255,278,260,258,260,278,279,278,258,280,280,258,256,280,256,281,281,256,254,281,254,282,282,254,253,282,253,283,283,253,251,283,251,284,284,251,247,284,247,285,285,247,246,285,246,286,286,246,276,286,276,287,287,276,275,287,275,288,288,275,272,288,272,289,289,272,271,289,271,290,290,271,269,290,269,291,291,269,266,291,266,292,292,266,265,292,265,293,293,265,262,293,262,279,279,262,260,290,291,15,15,291,13,13,291,292,13,292,12,12,292,293,12,293,41,41,293,279,41,279,39,39,279,278,39,278,37,37,278,280,37,280,35,35,280,281,35,281,33,33,281,282,33,282,31,31,282,283,31,283,29,29,283,284,29,284,27,27,284,285,27,285,25,25,285,286,25,286,23,23,286,287,23,287,21,21,287,288,21,288,19,19,288,289,19,289,17,17,289,290,17,290,15,294,186,185,294,185,187,186,294,295,186,295,206,295,294,296,296,294,187,296,187,189,296,189,297,297,189,191,297,191,193,297,193,298,298,193,195,297,298,299,297,299,296,296,299,295,295,299,300,295,300,206,206,300,208,208,300,176,208,176,175,176,300,301,301,300,299,301,299,298,301,298,302,302,298,195,302,195,182,302,182,180,302,180,178,302,178,301,301,178,176,169,164,303,169,303,304,169,304,172,303,164,305,305,164,162,305,162,306,306,162,161,306,161,307,307,161,154,307,154,308,308,154,152,308,152,309,309,152,149,309,149,310,310,149,147,310,147,311,311,147,146,311,146,312,312,146,145,312,145,313,313,145,143,313,143,144,314,315,316,316,315,317,317,315,318,316,317,319,316,319,320,320,319,321,316,320,322,316,322,314,314,322,323,323,322,324,323,324,325,325,324,326,326,324,327,326,327,328,327,324,329,329,324,322,329,322,320,329,320,330,330,320,321,330,321,331,330,331,332,330,332,333,330,333,334,330,334,329,329,334,327,327,334,335,327,335,328,328,335,336,336,335,337,337,335,338,338,335,334,338,334,333,179,181,213,179,213,339,177,179,339,177,339,340,173,177,340,173,340,341,173,341,174,174,341,211,144,325,326,144,326,313,313,326,328,313,328,312,312,328,336,312,336,311,311,336,337,311,337,310,310,337,309,309,337,338,309,338,308,308,338,333,308,333,307,307,333,332,307,332,306,306,332,331,306,331,321,306,321,305,305,321,319,305,319,303,303,319,317,303,317,304,304,317,318,304,318,172,130,128,342,130,342,343,130,343,144,144,343,344,342,128,345,345,128,119,345,119,346,346,119,117,346,117,347,347,117,116,347,116,348,348,116,112,46,51,349,46,349,350,349,51,351,351,51,52,5,7,352,5,352,353,5,353,1,1,353,354,1,354,2,2,354,355,314,323,356,356,323,357,357,323,325,314,356,358,314,358,315,315,358,359,315,359,318,318,359,360,10,44,361,10,361,362,361,44,350,350,44,46,340,339,363,340,363,364,341,340,364,341,364,365,341,365,211,211,365,366,68,67,367,68,367,368,367,67,355,355,67,2,100,96,369,369,96,370,370,96,99,100,369,371,100,371,102,102,371,372,112,372,348,372,112,102,213,82,373,213,373,374,360,359,363,360,363,374,364,363,359,364,359,358,364,358,365,365,358,356,365,356,366,366,356,357,339,213,374,339,374,363,357,344,351,357,351,366,82,80,375,82,375,373,375,80,368,368,80,68,376,360,374,376,374,373,377,376,373,377,373,375,377,375,370,370,375,368,172,318,360,172,360,376,371,369,367,371,367,355,367,369,368,368,369,370,372,371,355,372,355,354,372,354,348,348,354,353,347,348,353,347,353,352,346,347,352,346,352,362,345,346,362,345,362,361,345,361,342,342,361,350,343,342,350,343,350,349,343,349,344,344,349,351,325,144,344,325,344,357,52,211,366,52,366,351,7,10,362,7,362,352,171,172,376,171,376,377,171,377,99,99,377,370,378,379,380,379,378,381,380,379,382,382,379,383,383,379,384,384,379,381,384,381,385,385,381,386,386,381,387,387,381,378,387,378,388,388,378,389,389,378,380,389,380,390,390,380,391,391,380,382,390,391,392,390,392,393,390,393,389,393,392,394,393,394,389,389,394,395,389,395,388,388,395,396,388,396,397,388,397,387,387,397,398,387,398,386,386,398,225,386,225,223,386,223,385,385,223,221,385,221,399,385,399,384,399,221,219,384,399,400,384,400,383,400,399,401,401,399,219,401,219,217,401,217,402,402,217,216,401,402,403,401,403,400,400,403,404,400,404,383,383,404,405,383,405,382,382,405,406,382,406,391,391,406,407,391,407,392,392,407,408,392,408,409,392,409,394,394,409,410,394,410,411,394,411,395,395,411,396,396,411,412,396,412,413,396,413,397,397,413,414,397,414,398,398,414,227,398,227,225,227,414,229,229,414,415,415,414,413,229,415,231,415,413,416,416,413,412,415,416,417,415,417,231,231,417,233,233,417,418,233,418,235,418,417,419,419,417,416,419,416,420,420,416,412,420,412,421,421,412,411,421,411,410,421,410,422,422,410,423,423,410,409,423,409,424,424,409,408,424,408,425,425,408,426,426,408,407,426,407,427,427,407,406,426,427,428,428,427,406,428,406,429,429,406,405,429,405,430,429,430,428,430,405,404,430,404,431,431,404,403,430,431,432,430,432,428,428,432,433,428,433,426,426,433,425,425,433,434,434,433,435,435,433,432,435,432,436,436,432,431,436,431,437,437,431,403,437,403,402,437,402,438,438,402,216,438,216,245,438,245,439,439,245,243,438,439,440,438,440,437,437,440,436,436,440,441,436,441,435,435,441,442,435,442,434,434,442,443,434,443,425,425,443,444,425,444,424,444,443,445,445,443,442,445,442,446,446,442,441,446,441,447,447,441,440,447,440,448,448,440,439,448,439,243,448,243,241,448,241,239,448,239,449,449,239,450,450,239,237,450,237,451,451,237,235,451,235,418,451,418,452,452,418,419,451,452,453,451,453,450,450,453,454,450,454,449,449,454,455,449,455,448,448,455,447,447,455,446,446,455,456,456,455,454,446,456,445,456,454,457,457,454,453,457,453,458,458,453,452,458,452,459,459,452,419,459,419,420,459,420,460,460,420,421,459,460,461,459,461,458,458,461,462,458,462,457,457,462,463,457,463,456,456,463,445,445,463,444,444,463,464,464,463,462,444,464,424,424,464,423,423,464,465,465,464,462,465,462,461,465,461,460,465,460,466,466,460,421,466,421,422,466,422,465,465,422,423]],Fd=[[-1209,4796,451,-1215,4848,423,-1190,4811,447,-1237,4859,409,-1246,4844,426,-1232,4793,465,-1166,4724,517,-1192,4713,544,-1147,4757,501,-1233,4504,1648,-1264,4618,1678,-1200,4535,1647,-1232,4638,1676,-1248,4700,1694,-1274,4714,1700,-1285,4676,1708,-1284,4597,1696,-1252,4473,1667,-1171,4544,1671,-1201,4635,1721,-1159,4532,1701,-1208,4643,1695,-1236,4725,1710,-1226,4698,1725,-1241,4463,1696,-1277,4590,1721,-1285,4698,1729,-1252,4595,1740,-1264,4674,1739,-1212,4473,1719,-1247,4710,1739,-1266,4743,1723,-1111,4475,1630,-1022,4408,1614,-1046,4426,1580,-1094,4460,1663,-1145,4462,1601,-1082,4409,1546,-1194,4376,1615,-1095,4286,1585,-1176,4362,1648,-1118,4303,1550,-1143,4376,1677,-1059,4304,1619,-1031,4356,1628,-1110,4418,1680,-1179,4502,1719,-1221,4615,1738,-975,4256,1552,-878,4292,1553,-958,4313,1568,-875,4228,1509,-961,4368,1561,-885,4353,1530,-937,4363,1471,-990,4385,1527,-1023,4365,1490,-981,4358,1405,-1040,4307,1473,-1002,4303,1384,-1110,4357,1537,-1036,4251,1481,-968,4231,1381,-1178,4420,1598,-677,4308,1750,-777,4298,1636,-662,4263,1727,-762,4251,1613,-772,4357,1631,-673,4365,1746,-646,4397,1702,-740,4389,1588,-828,4377,1480,-706,4387,1541,-788,4375,1435,-615,4396,1655,-602,4355,1640,-692,4345,1527,-772,4332,1421,-699,4291,1540,-781,4276,1433,-607,4303,1653,-729,4254,1575,-633,4267,1688,-815,4237,1466,-1105,5212,742,-1104,5114,765,-1068,5129,767,-1140,5198,739,-1136,5266,713,-1154,5242,717,-1109,5265,707,-1077,5229,729,-1039,5146,753,-1042,5154,721,-1080,5239,698,-1117,5286,680,-1103,5239,673,-1126,5272,668,-1065,5153,695,-1095,5138,701,-1131,5224,678,-1156,5275,665,-1166,5248,685,-1154,5206,699,-1118,5121,723,-1174,5255,698,-1155,5288,682,-1037,4905,718,-1058,5020,713,-1001,4922,710,-1026,5036,705,-1084,5004,738,-1067,4889,747,-1088,4999,766,-1072,4885,778,-1121,5112,747,-1070,5004,785,-1053,4892,799,-1009,4910,801,-1031,5020,786,-999,5037,770,-972,4927,782,-1156,5197,722,-1106,4727,778,-1087,4799,784,-1119,4744,733,-1081,4807,752,-1066,4803,809,-1092,4711,835,-1034,4743,853,-1017,4821,813,-976,4840,794,-981,4757,825,-1048,4827,721,-1033,4793,692,-1084,4787,701,-1007,4845,714,-975,4930,741,-1001,5042,733,-992,4720,738,-1029,4738,669,-990,4784,751,-1035,4684,656,-1e3,4664,721,-971,4691,814,-981,4635,796,-1240,4875,436,-1217,4864,425,-1246,4882,406,-1218,4863,442,-1260,4869,420,-1253,4864,447,-1225,4845,488,-1248,4836,495,-1199,4843,472,-1163,4812,527,-1194,4810,557,-1219,4787,577,-1248,4812,484,-1214,4744,568,-1187,4829,455,-1147,4790,506,-1063,4642,658,-1112,4674,589,-1089,4715,577,-1142,4662,614,-1097,4632,675,-1104,4791,607,-1087,4760,584,-1140,4786,637,-1169,4753,656,-1165,4700,642,-1121,4674,704,-978,4849,750,-1062,4587,791,-1098,4658,751,-1072,4615,724,-1091,4630,816,-1018,4594,787,-1033,4623,715,-973,4577,903,-1002,4448,1037,-1015,4535,898,-958,4492,1032,-1062,4526,907,-1051,4438,1054,-962,4634,919,-984,4674,938,-968,4590,1063,-947,4550,1043,-1023,4583,1089,-1088,4628,958,-1072,4542,1102,-1039,4668,955,-1091,4569,934,-1078,4482,1084,-908,4440,1174,-928,4483,1192,-879,4394,1302,-861,4350,1288,-919,4382,1174,-871,4292,1296,-925,4394,1344,-1025,4439,1253,-979,4478,1227,-1007,4331,1217,-1031,4377,1243,-909,4251,1324,-961,4339,1191,-868,4226,1399,-831,4266,1367,-928,4212,1449,-839,4368,1369,-822,4324,1356,-883,4369,1413,-1008,4235,1515,-647,4233,2630,-594,4210,2557,-631,4268,2626,-614,4172,2559,-681,4349,2693,-700,4320,2697,-632,4301,2602,-674,4372,2668,-592,4249,2533,-456,4263,2406,-543,4258,2449,-455,4233,2444,-532,4235,2486,-613,4263,2499,-568,4252,2415,-643,4252,2472,-478,4264,2368,-615,4169,2423,-541,4150,2406,-599,4147,2462,-547,4179,2367,-646,4162,2528,-669,4178,2491,-570,4152,2499,-514,4149,2445,-517,4227,2355,-598,4214,2407,-665,4216,2470,-544,4191,2505,-480,4186,2457,-405,4802,1719,-405,4670,1724,-370,4671,1736,-437,4804,1711,-461,4892,1703,-447,4916,1706,-417,4896,1701,-374,4810,1712,-331,4673,1731,-449,4813,1686,-390,4669,1665,-410,4668,1692,-440,4827,1662,-469,4919,1670,-484,4936,1687,-312,4679,1713,-364,4828,1694,-428,4942,1684,-376,4842,1674,-425,4927,1673,-317,4682,1690,-472,4979,1684,-464,4963,1665,-310,4425,1785,-324,4542,1765,-337,4440,1813,-299,4537,1739,-300,4538,1707,-310,4423,1748,-349,4437,1723,-337,4543,1685,-351,4676,1669,-382,4551,1685,-396,4459,1720,-382,4465,1812,-368,4554,1770,-419,4483,1789,-404,4563,1754,-408,4839,1661,-376,4363,1968,-329,4363,1866,-355,4392,1878,-344,4322,1963,-329,4346,1833,-347,4274,1947,-390,4289,1867,-366,4354,1794,-411,4379,1769,-446,4307,1803,-462,4366,1782,-435,4410,1780,-422,4477,1750,-432,4429,1812,-465,4398,1816,-407,4560,1717,-418,4191,2002,-486,4254,1958,-456,4220,1934,-451,4224,2025,-536,4278,1895,-511,4240,1870,-494,4309,1964,-540,4333,1898,-462,4280,2033,-431,4329,2012,-463,4354,1936,-510,4373,1863,-421,4390,1892,-397,4419,1852,-422,4238,1908,-382,4211,1980,-479,4253,1839,-525,4303,1740,-550,4264,1771,-580,4257,1807,-522,4355,1730,-537,4393,1745,-598,4355,1830,-570,4389,1790,-598,4299,1831,-403,4262,2177,-447,4246,2111,-438,4216,2185,-415,4294,2098,-370,4310,2075,-355,4272,2161,-326,4231,2143,-342,4271,2056,-337,4212,2048,-311,4147,2134,-362,4162,2059,-348,4098,2128,-400,4145,2079,-390,4081,2168,-768,4432,2735,-803,4415,2743,-845,4489,2749,-856,4463,2750,-793,4474,2722,-737,4440,2708,-812,4381,2680,-722,4300,2668,-818,4393,2717,-736,4299,2631,-890,4467,2740,-856,4437,2706,-787,4395,2658,-757,4418,2655,-713,4359,2611,-731,4326,2611,-841,4454,2694,-799,4453,2683,-865,4491,2730,-796,4477,2703,-386,4256,2325,-383,4228,2280,-436,4228,2316,-326,4246,2280,-478,4185,2328,-429,4190,2293,-277,4173,2326,-297,4226,2296,-361,4246,2356,-365,4213,2388,-384,4106,2345,-401,4169,2401,-445,4139,2393,-330,4132,2363,-737,4434,2676,-690,4375,2636,-699,4260,2543,-683,4295,2543,-699,4226,2564,-655,4310,2569,-675,4218,2601,-476,4150,2361,-426,4148,2315,-274,4157,2232,-298,4218,2224,-328,4251,2227,-417,4144,2252,-391,4082,2264,-427,4153,2179,-424,4199,2245,-382,4240,2236,-376,4015,2290,-350,3941,2251,-365,3946,2323,-366,4009,2215,-352,4038,2356,-340,3965,2386,-271,3993,2401,-293,4069,2371,-241,4090,2337,-210,4011,2367,-325,4028,2174,-237,3978,2212,-297,3955,2208,-275,4058,2182,-203,4002,2285,-241,4082,2255,-435,4185,2101],[0,1,2,1,0,3,4,0,5,0,4,3,5,6,7,6,5,0,6,0,8,8,0,2,9,10,11,11,10,12,10,13,12,13,10,14,15,10,16,10,15,14,9,16,10,16,9,17,18,19,20,19,18,21,21,22,23,21,23,19,13,21,12,21,13,22,21,18,11,21,11,12,24,25,17,17,25,16,25,26,15,25,15,16,25,27,28,25,28,26,24,27,25,27,24,29,26,30,31,30,26,28,14,26,31,26,14,15,14,22,13,22,14,31,30,22,31,22,30,23,32,33,34,33,32,35,18,35,32,35,18,20,36,18,32,18,36,11,32,34,37,32,37,36,38,39,40,39,38,41,40,17,38,17,40,24,24,40,29,29,40,42,42,39,43,39,42,40,42,44,45,44,42,43,29,45,46,45,29,42,46,35,20,35,46,45,45,33,35,33,45,44,46,27,29,27,46,47,47,30,28,47,28,27,30,47,23,23,47,19,47,20,19,20,47,46,48,49,50,49,48,51,50,44,43,50,43,48,44,52,33,52,44,50,53,50,49,50,53,52,54,52,53,52,54,55,34,52,55,52,34,33,55,56,37,55,37,34,56,54,57,54,56,55,58,57,59,57,58,56,56,60,37,60,56,58,58,41,60,41,58,61,61,59,62,59,61,58,63,36,37,63,37,60,36,9,11,9,36,63,63,17,9,17,63,38,60,38,63,38,60,41,64,65,66,66,65,67,65,49,51,65,51,67,49,68,53,68,49,65,69,65,64,65,69,68,68,70,71,70,68,69,71,72,53,71,53,68,72,73,74,73,72,71,71,75,73,75,71,70,73,76,77,76,73,75,77,78,74,77,74,73,77,79,80,77,80,78,79,76,81,76,79,77,82,81,83,81,82,79,84,79,82,79,84,80,67,84,82,84,67,51,67,83,66,83,67,82,85,86,87,86,85,88,85,89,90,85,90,88,89,85,91,91,85,92,85,93,92,93,85,87,94,92,93,92,94,95,95,96,91,95,91,92,97,96,95,96,97,98,95,94,99,95,99,97,100,101,99,99,101,97,101,98,97,98,101,102,101,103,102,103,101,104,100,104,101,104,100,105,106,89,107,89,106,90,107,103,106,103,107,102,107,96,98,107,98,102,96,89,91,89,96,107,108,109,110,110,109,111,111,100,99,100,111,109,105,109,112,109,105,100,108,112,109,112,108,113,114,113,115,113,114,112,116,112,114,112,116,105,116,114,86,86,114,117,114,115,118,114,118,117,119,117,118,117,119,120,86,120,87,120,86,117,87,121,93,121,87,120,120,119,122,120,122,121,116,123,105,105,123,104,106,104,123,104,106,103,123,88,90,123,90,106,88,116,86,116,88,123,124,125,126,126,125,127,127,115,113,115,127,125,128,115,125,115,128,118,124,128,125,128,124,129,130,128,129,128,130,131,131,118,128,118,131,119,132,119,131,119,132,122,131,130,133,131,133,132,134,135,136,135,134,137,108,137,134,137,108,110,113,134,127,134,113,108,136,127,134,127,136,126,138,121,122,121,138,139,139,93,121,93,139,94,99,139,111,139,99,94,138,111,139,111,138,110,140,141,135,140,135,142,140,143,141,143,140,144,144,145,146,145,144,140,133,140,142,140,133,145,147,148,149,148,147,150,151,147,149,147,151,152,3,151,149,151,3,4,148,3,149,3,148,1,153,147,152,153,152,154,153,155,150,153,150,147,153,156,155,156,153,157,157,154,158,154,157,153,159,151,4,159,4,5,151,159,152,152,159,154,159,158,154,158,159,160,5,160,159,160,5,7,161,150,155,150,161,148,161,1,148,1,161,2,162,2,161,2,162,8,155,162,161,162,155,156,143,163,164,143,164,165,165,6,8,6,165,164,164,166,7,164,7,6,164,163,167,164,167,166,168,141,169,141,168,135,169,162,156,169,156,168,169,8,162,8,169,165,165,141,143,141,165,169,170,126,136,126,170,171,158,170,157,170,158,171,157,168,156,168,157,170,168,136,135,136,168,170,167,172,166,172,167,173,160,166,172,166,160,7,160,171,158,171,160,172,171,173,126,173,171,172,142,132,133,132,142,174,174,122,132,122,174,138,110,174,137,174,110,138,137,142,135,142,137,174,175,176,177,176,175,178,173,177,176,177,173,167,176,126,173,126,176,124,176,129,124,129,176,178,146,179,180,146,180,144,163,144,180,144,163,143,177,163,180,163,177,167,180,175,177,175,180,179,181,182,183,182,181,184,179,181,183,181,179,146,183,175,179,175,183,185,185,182,186,182,185,183,187,188,189,187,189,190,145,188,187,188,145,133,187,146,145,146,187,181,190,181,187,181,190,184,191,192,193,192,191,194,192,130,129,130,192,194,188,130,194,130,188,133,194,189,188,189,194,191,186,195,185,195,186,196,178,185,195,185,178,175,178,192,129,192,178,195,195,193,192,193,195,196,197,198,199,197,199,200,190,198,197,198,190,189,197,184,190,184,197,201,200,201,197,201,200,202,203,204,57,204,203,205,193,205,191,205,193,204,198,191,205,191,198,189,205,203,199,205,199,198,206,59,207,59,206,62,207,196,186,207,186,206,196,204,193,204,196,207,207,57,204,57,207,59,208,209,202,202,209,201,201,182,184,182,201,209,182,209,186,186,209,206,206,208,62,208,206,209,210,80,84,80,210,211,208,211,210,211,208,202,210,212,62,210,62,208,210,51,212,51,210,84,213,78,214,78,213,74,200,213,214,213,200,199,200,214,202,202,214,211,211,78,80,78,211,214,54,72,215,72,54,53,215,203,57,215,57,54,203,213,199,213,203,215,215,74,213,74,215,72,61,212,216,212,61,62,216,39,41,216,41,61,216,43,39,43,216,48,48,212,51,212,48,216,217,218,219,218,217,220,219,221,222,219,222,217,221,223,224,223,221,219,219,225,223,225,219,218,226,227,228,228,227,229,230,229,227,229,230,225,231,230,227,230,231,232,227,226,233,227,233,231,234,235,236,235,234,237,236,238,239,236,239,234,238,240,220,240,238,236,236,241,240,241,236,235,231,242,243,242,231,233,243,244,232,243,232,231,244,234,239,234,244,243,243,237,234,237,243,242,245,225,218,225,245,229,246,229,245,229,246,228,245,241,246,241,245,240,245,218,220,245,220,240,247,248,249,248,247,250,247,251,250,251,247,252,252,247,253,253,247,254,249,254,247,254,249,255,256,257,258,257,256,259,256,260,259,260,256,261,251,256,250,256,251,261,258,250,256,250,258,248,254,262,263,262,254,255,263,264,253,263,253,254,263,265,266,263,266,264,263,262,267,263,267,265,264,252,253,252,264,268,261,252,268,252,261,251,261,269,260,269,261,268,264,269,268,269,264,266,270,271,272,271,270,273,273,255,271,255,273,262,274,262,273,262,274,267,273,270,275,273,275,274,276,274,275,274,276,277,277,267,274,267,277,278,279,278,277,278,279,257,277,280,279,280,277,276,281,282,283,283,282,284,284,249,248,249,284,282,255,282,271,282,255,249,281,271,282,271,281,272,278,265,267,265,278,285,285,269,266,285,266,265,285,260,269,260,285,259,285,278,257,285,257,259,286,287,288,287,286,289,287,270,272,287,272,288,270,290,275,290,270,287,291,287,289,287,291,290,292,290,291,290,292,293,293,276,275,293,275,290,294,276,293,276,294,280,293,295,294,295,293,292,294,296,297,296,294,295,280,294,297,280,297,298,297,299,283,297,283,298,297,300,299,300,297,296,298,279,280,279,298,301,258,279,301,279,258,257,301,284,248,301,248,258,284,298,283,298,284,301,302,303,304,303,302,305,306,304,303,304,306,307,306,308,309,308,306,303,303,310,308,310,303,305,308,311,312,311,308,310,312,313,309,312,309,308,313,314,300,314,313,312,312,286,314,286,312,311,299,314,315,314,299,300,299,281,283,281,299,315,315,272,281,272,315,288,314,288,315,288,314,286,316,291,317,291,316,292,318,292,316,292,318,295,304,318,316,318,304,307,304,317,302,317,304,316,318,319,295,319,318,320,83,319,320,319,83,81,320,321,66,320,66,83,320,318,307,320,307,321,322,300,296,300,322,323,322,76,75,322,75,323,76,319,81,319,76,322,319,296,295,296,319,322,324,313,325,313,324,309,325,70,69,325,69,324,70,323,75,323,70,325,325,300,323,300,325,313,326,321,307,326,307,306,321,64,66,64,321,326,64,324,69,324,64,326,309,326,306,326,309,324,327,328,329,328,327,330,330,311,310,330,310,328,311,331,286,331,311,330,330,327,332,330,332,331,331,333,334,333,331,332,289,331,334,331,289,286,334,291,289,291,334,335,335,333,336,333,335,334,337,335,336,337,336,338,317,335,337,335,317,291,317,337,302,302,337,339,339,338,340,338,339,337,341,222,221,222,341,342,343,342,341,342,343,344,343,341,345,345,341,346,346,221,224,221,346,341,347,348,349,348,347,350,349,351,352,349,352,347,351,349,344,344,349,342,342,348,222,348,342,349,353,354,355,353,355,356,353,357,358,353,358,354,353,352,357,352,353,347,356,347,353,347,356,350,359,351,344,359,344,343,357,351,359,351,357,352,357,360,358,360,357,359,360,343,345,343,360,359,361,362,363,362,361,364,363,242,233,363,233,361,242,365,237,365,242,363,363,366,365,366,363,362,367,368,369,367,369,370,369,226,228,369,228,370,361,226,369,226,361,233,369,368,364,369,364,361,371,372,373,372,371,374,246,373,372,373,246,241,372,228,246,228,372,370,370,374,367,374,370,372,375,224,376,224,375,346,346,360,345,360,346,375,375,354,358,375,358,360,354,376,355,376,354,375,244,377,232,232,377,378,356,378,377,378,356,355,377,350,356,350,377,379,379,244,239,244,379,377,380,225,230,225,380,223,376,223,380,223,376,224,376,380,355,355,380,378,378,230,232,230,378,380,379,238,381,238,379,239,381,348,350,381,350,379,348,217,222,217,348,381,381,238,220,381,220,217,382,366,383,366,382,365,382,235,237,382,237,365,382,241,235,241,382,373,373,383,371,383,373,382,384,368,367,368,384,385,368,385,364,364,385,386,385,333,332,385,332,386,385,384,336,385,336,333,387,340,388,340,387,389,389,390,329,390,389,387,387,383,366,387,366,390,383,388,371,388,383,387,391,362,364,391,364,386,362,390,366,390,362,391,327,390,391,390,327,329,391,386,332,391,332,327,392,393,394,393,392,395,388,395,392,395,388,340,396,388,392,388,396,371,396,394,397,394,396,392,398,396,397,396,398,399,374,396,399,396,374,371,374,400,367,400,374,399,399,398,401,399,401,400,402,403,404,403,402,405,405,338,336,338,405,402,402,340,338,340,402,395,404,395,402,395,404,393,406,400,401,400,406,407,407,367,400,367,407,384,405,384,407,384,405,336,407,406,403,407,403,405,339,389,408,389,339,340,305,339,408,339,305,302,305,328,310,328,305,408,408,329,328,329,408,389]],zd=[[-1071,4177,4204,-956,4141,4199,-1035,4179,4254,-991,4135,4142,-1098,4210,4167,-1017,4170,4096,-908,4130,4084,-927,4163,4026,-880,4142,4149,-1009,4230,4280,-924,4267,4224,-1004,4291,4280,-930,4200,4227,-856,4209,4179,-849,4282,4168,-953,4300,4186,-992,4292,4137,-1075,4316,4217,-1035,4321,4255,-868,4315,4111,-897,4302,4049,-1097,4268,4179,-1015,4235,4100,-920,4236,4017,-1240,4459,4310,-1182,4365,4251,-1227,4403,4295,-1184,4319,4243,-1208,4457,4314,-1161,4402,4279,-1128,4404,4310,-1206,4480,4345,-1174,4439,4352,-1104,4377,4332,-1200,4434,4364,-1110,4329,4333,-1195,4383,4340,-1134,4291,4313,-1233,4413,4329,-1245,4479,4352,-790,4149,4108,-804,4125,4031,-809,4156,3956,-682,4116,3982,-672,4144,3890,-682,4150,4073,-772,4229,4137,-761,4311,4115,-670,4244,4101,-656,4337,4068,-796,4238,3933,-779,4318,3962,-657,4236,3857,-645,4330,3886,-1163,4291,4274,-646,4364,3976,-514,4368,3927,-507,4328,3828,-527,4341,4030,-375,4363,3886,-388,4334,3996,-366,4319,3779,-549,4136,4040,-542,4097,3940,-528,4125,3837,-394,4072,3902,-381,4101,3791,-402,4114,4009,-765,4341,4040,-515,4224,3799,-370,4208,3748,-398,4227,4039,-541,4240,4069],[0,1,2,1,0,3,3,0,4,3,4,5,5,6,3,6,5,7,3,8,1,8,3,6,9,10,11,10,9,12,9,1,12,1,9,2,12,1,8,12,8,13,13,10,12,10,13,14,15,16,17,15,17,18,11,15,18,15,11,10,15,14,19,14,15,10,16,19,20,19,16,15,21,22,4,4,22,5,21,16,22,16,21,17,22,20,23,20,22,16,22,7,5,7,22,23,24,25,26,26,25,27,25,28,29,28,25,24,25,29,17,25,17,21,21,27,25,27,21,4,30,29,28,30,28,31,30,31,32,30,32,33,33,18,30,18,33,11,30,17,29,17,30,18,34,33,32,33,34,35,35,34,36,35,36,37,37,9,35,9,37,2,11,33,35,11,35,9,38,34,39,34,38,36,31,34,32,34,31,39,31,24,39,24,31,28,38,24,26,24,38,39,6,40,8,40,6,41,41,6,7,41,7,42,42,43,41,43,42,44,41,45,40,45,41,43,46,14,13,14,46,47,40,13,8,13,40,46,46,40,45,46,45,48,48,47,46,47,48,49,42,23,50,23,42,7,50,23,20,50,20,51,51,52,50,52,51,53,50,44,42,44,50,52,36,54,37,54,36,38,54,38,26,54,26,27,0,54,4,4,54,27,54,2,37,2,54,0,53,55,56,53,56,57,58,55,49,55,58,56,59,56,60,60,56,58,59,57,56,57,59,61,43,62,45,62,43,63,63,43,44,63,44,64,64,65,63,65,64,66,67,62,63,67,63,65,68,51,20,68,20,19,19,47,68,47,19,14,55,68,49,49,68,47,55,51,68,51,55,53,52,64,44,64,52,69,53,57,69,53,69,52,70,57,61,57,70,69,64,70,66,70,64,69,62,71,72,71,62,67,71,58,72,58,71,60,72,49,48,49,72,58,62,48,45,48,62,72]];function Ch(i,[t,e],n,s){let r=[];for(let a=0;a<t.length;a+=3)r.push(n(t[a]/1e3,t[a+1]/1e3,t[a+2]/1e3));for(let a=0;a<e.length;a+=3){let o=r[e[a]],l=r[e[a+1]],c=r[e[a+2]];i.tri(o,l,c,s(o,l,c))}}function Od(i,t,e,n,s,r){Ch(i,Nd,(a,o,l)=>[t*(a-.169)*1.99,-1.76+o*3.08,l*2.25],(a,o,l)=>{let c=(a[1]+o[1]+l[1])/3+1.76;return c<.14?e:c<.19||c>.89&&c<.96?r:c<.42||c>.64&&c<.87?s:n}),i.part("cylinder",s,0,-.743,0,.27,.19,.274),i.part("cylinder",r,0,-.837,0,.271,.036,.275)}function Bd(i,t,e,n,s,r){let a;for(let[o,l,c,h,u]of[[.012,.265,-.27,.51,n],[.097,.32,-.28,.63,n],[.135,.316,-.28,.63,r],[.245,.31,-.265,.61,s],[.345,.275,-.245,.48,s],[.428,.23,-.233,.254,s]]){let f=[];for(let d=0;d<8;d++){let p=Math.PI*d/4;f.push([t+l*Math.cos(p),o,e+(h+c+(h-c)*Math.sin(p))*.5])}for(let d=0;d<8;d++){let p=(d+1)%8;a?(i.tri(a[d],f[d],f[p],u),i.tri(a[d],f[p],a[p],u)):i.tri(f[d],f[p],[t,o,e],n)}a=f}}function bl(i,t,e,n,s,r,a){Ch(i,Fd,(o,l,c)=>[e+(c-2.25)*s*.78,n+(l-3.94)*s,t*(.035-o)*s],(o,l,c)=>o[1]+l[1]+c[1]>3*n+2.45*s?a:r)}function Ml(i,t,e,n,s,r,a){Ch(i,zd,(o,l,c)=>{let h=-o-.39;return s?[t*(.63+h*1.68),3.62+(l-4.07)*3.2+h,2.64+(c-3.91)*1.49-h*3.46]:[e+(c-3.91)*.91-h*.62,n+(l-4.07)*1.84+h*h*.54,t*(.39+h*1.54)]},o=>Math.abs(o[s?0:2])>1.48?a:r)}var{sin:Ge,cos:tn,PI:Rh}=Math,Fi=2*Rh,us="#161431",Oo="#334563",es="#fff1c1",zi="#edac39",ds="#ffe890",ni="#4feafe",wl="#fe4654";var Oi=[-1,1];function Vd(i,t,e,n="balanced"){let s=new i,r=new ne,a=e.alien,o=n==="lite",l=n==="ultra",c=o?4:l?8:5,h=t*2.4,u=[];function f(y=0,P=0,U=0){for(;u.length<s.p.length;)u.push(y,P,U)}let d=(y,P,U,k,B,z=B,D=B)=>s.part("ball",y,P,U,k,B,z,D),p=(y,P,U,k,B,z=B,D=B)=>s.part(o?"ball":"round",y,P,U,k,B,z,D);function g(y,P,U,k,B=k,z=c){let D=new it(...P),C=new it(...U).sub(D).normalize(),F=new it().crossVectors(C,Math.abs(C.y)>.88?new it(1,0,0):new it(0,1,0)).normalize(),N=new it().crossVectors(C,F),L=(W,q,Y)=>W.map((Z,G)=>Z+Y*(F.getComponent(G)*tn(q)+N.getComponent(G)*Ge(q))),A=L(P,0,k),O=L(U,0,B);for(let W=1;W<=z;W++){let q=L(P,W*Fi/z,k),Y=L(U,W*Fi/z,B);s.tri(A,O,q,y),s.tri(O,Y,q,y),A=q,O=Y}}function x(y,P,U,k=U,B=4){for(let z=1;z<P.length;z++){let D=(k-U)/(P.length-1);g(y,P[z-1],P[z],U+(z-1)*D,U+z*D,B)}}function m(y,P,U=.04,k=o?14:24){for(let B=0;B<k;B++){let z=B*Fi/k,D=(B+1)*Fi/k;s.tri(P(z,-U),P(z,U),P(D,U),y),s.tri(P(z,-U),P(D,U),P(D,-U),y)}}function _(y,P,U,k){d(us,y,P,U,k,k*1.26,k),d("#ffb243",y*1.055,P,U+k*.36,k*.82,k*.94,k*.84),d(us,y*1.09,P,U+k,.38*k,.81*k,.36*k),d(es,y*1.11,P+.39*k,U+1.19*k,.24*k),f(3,P,.18)}let T=[];function v(y,P,U=c+2,k=!1){let B,z=new it(1,0,0),D=P.map(([C,F,N])=>new it(C,F,N));for(let C=0;C<P.length;C++){let[F,N,L,A,O=A,W=y]=P[C],q=k?new it(0,1,0):D[Math.min(P.length-1,C+1)].clone().sub(D[Math.max(0,C-1)]).normalize();z.addScaledVector(q,-z.dot(q)),z.lengthSq()<.001&&z.set(0,0,1).cross(q),z.normalize();let Y=new it().crossVectors(q,z),Z=P[Math.max(0,C-1)],G=P[Math.min(P.length-1,C+1)],H=D[Math.max(0,C-1)].distanceTo(D[Math.min(P.length-1,C+1)])||1,$=(G[3]-Z[3])/H,et=[];for(let X=0;X<U;X++){let K=Fi*X/U,nt=tn(K),ot=Ge(K),rt=D[C].clone().addScaledVector(z,nt*A).addScaledVector(Y,ot*O),mt=z.clone().multiplyScalar(nt).addScaledVector(Y,ot*A/Math.max(O,.001)).addScaledVector(q,-$).normalize();et.push({p:rt.toArray(),normal:mt})}if(B){let nt=function(ot,rt,mt){s.tri(ot.p,rt.p,mt.p,W);for(let{normal:ct}of[ot,rt,mt])K.push(ct.x,ct.y,ct.z)},X=s.p.length,K=[];for(let ot=0;ot<U;ot++){let rt=(ot+1)%U;P[C-1][3]&&nt(B[ot],B[rt],et[ot]),A&&nt(B[rt],et[rt],et[ot])}T.push([X,K])}B=et}}function S(y,P,U,k,B,z=0,D=zi){let C=(A,O)=>P.map((W,q)=>W+(U[q]-W)*A+(q===1?B*4*A*(1-A):0)+(q===z?O*k:0)),F=P,N=P,L=P;for(let A=1;A<=4;A++){let O=A/4,W=Ge(O*Rh),q=C(O,W),Y=C(O,0),Z=C(O,-W);Y[2]+=.042*W,A>1&&(s.tri(F,N,Y,y),s.tri(N,L,Y,D)),A<4&&(s.tri(F,Y,q,y),s.tri(Y,L,Z,D)),F=q,N=Y,L=Z}}let b=0;if(a==="velshari"||a==="skaari"){let y=a==="velshari",P=y?["#4b348d","#584698","#403887"][t%3]:["#283858","#34435c","#253053"][t%3],U=y?"#301559":"#151222",k=y?"#b495fc":"#c68644",B=["#f4432f","#fc5b1a","#b92443"][t%3],z=o?7:l?14:10;v(P,[[0,2.89,-1.96,0],[0,2.93,-1.62,.49,.41],[0,2.99,-.97,.68,.57],[0,3,0,.75,.64],[0,3,.88,.65,.52],[0,3.04,1.41,.43,.38],[0,3.08,1.63,0]],z);let D=y?2.08:2.29;v(y?P:"#b84c24",[[0,2.99,.81,.59],[0,3.43,1.44,.433],[0,3.75,1.664,.346],[0,4.06,1.671,.308],[0,4.52,1.426,.271],[0,4.92,1.341,.262],[0,5.316,1.529,.26],[0,5.56,D-.21,.292],[0,5.7,D,.34]],z);for(let C=0;C<7;C++){let F=3.55+C*.286,N=[1.94,2.014,1.937,1.778,1.633,1.632,1.77][C];v(y?zi:k,[[0,F+.01,N-.18,.213,.14],[0,F,N,.187,.081],[0,F+.076,N+.045,.133,.046],[0,F+.14,N+.037,0]],5)}v(P,[[0,5.65,D-.58,0],[0,5.73,D-.34,.37,.34],[0,5.76,D,.473,.44],[0,5.72,D+.36,.38,.34],[0,5.61,D+.63,.18,.21],[0,5.58,D+.72,0]],z),v("#b58253",[[0,5.71,D+.29,.36,.23],[0,5.64,D+.63,.31,.212],[0,5.54,D+1.02,.221,.153],[0,5.45,D+1.34,.112,.103],[0,5.35,D+1.41,.068,.096,U],[0,5.14,D+1.45,0,0,U]],8),v(y?U:"#502526",[[0,5.51,D+.28,.32,.16],[0,5.42,D+.65,.3,.105],[0,5.365,D+1.08,.218,.085],[0,5.39,D+1.39,0]],6);for(let C=0;C<6;C++){let F=(y?-.52:.09)+C*(y?.255:.184),N=[(C%2-.5)*.54,5.82+1.73*Ge(F),D-.24-1.92*tn(F)];S(B,[0,5.81,D-.23],N,.125,.066,1,y?zi:"#8c2617"),S(zi,[0,5.91,D-.23],N,.095,.04,0,B)}if(y)d(zi,0,3.08,1.6,.3,.41,.17),f(),d(ni,0,3.08,1.69,.23,.321,.16),f(0,0,1.25);else{v(P,[[0,2.98,-1,.59],[0,3.09,-2.03,.43],[0,3.18,-3.61,.235],[0,3.24,-4.47,.088]],8);for(let C=0;C<13;C++){let F=1.01-C*.39,N=1.15-C*.053;S(k,[0,3.28,F],[0,3.41+N,F-.45],.128,.09,1,U),C>3&&g(U,[0,3.02+C*.018,F],[0,3.03+C*.018,F-.084],.585-(C-4)*.051)}}f();for(let C of Oi){_(C*.414,5.86,D+.12,.142);for(let N=0;N<4;N++)S(y?"#3264aa":U,[C*.48,5.85,D],[C*.54,5.9-N*.214,D-.87+.097*N],.066,.02,1,y?ni:k);for(let N=0;N<(y?7:17);N++){let L=N/(y?7:17),A=1.34-L*(y?1.6:4.3),O=y?4.37-.85*L:5.73-3.4*L;S(y?"#9e2642":N%2?"#5b3b37":"#cc9063",[C*(.19+.29*L),3.28,A],[C*(.41+.27*L),O,A-1.26],.161,.23,1,N%2?U:k),y||(S(Oo,[C*.45,3.43,A],[C*(.98-.46*L),O-.8,A-1.68],.214,.213,1,N%3?U:"#b88057"),S("#4279a7",[C*.65,3.32,A],[C*(1.16-.51*L),O-1.42,A-2.11],.198,.12,1,N%2?U:"#75423a"))}if(y&&p("#5f317b",C*.58,3.46,1.14,.281,.283,.324),x(U,[[C*.44,5.99,D-.08],[C*.51,6.04,D+.23],[C*.46,5.98,D+.42]],.056,.025),!y){for(let N=0;N<4;N++)g(es,[C*(.32-.023*N),5.49,D+.45+.126*N],[C*(.31-.023*N),5.32,D+.5+.126*N],.061,0,3);p(Oo,C*.67,3.37,.67,.34,.46,.46),d("#778bb4",C*.81,3.48,.64,.25,.37,.38),x(U,[[C*.14,3.51,-.51],[C*.77,3.22,-.51],[C*.7,2.73,-.51],[C*.23,2.39,-.51]],.09);for(let N=0;N<3;N++)m(zi,(L,A)=>[C*.784,3.13+(.094+A)*Ge(L),-.74-N*.245+(.094+A)*tn(L)],.033,10)}if(x(y?zi:U,[[0,3,1.58],[C*.58,3.55,1],[C*.68,3.35,.55],[C*.77,3.01,.44],[C*.6,2.61,.6],[0,2.41,.84]],y?.046:.093),f(),y)for(let N=0;N<(o?8:19);N++)d([ni,"#f682ce",ds][N%3],C*(.764-.016*(N%7-2)**2),3+.24*Ge(N*7),.54-N%7*.286,.051+.025*Ge(N+1));f(0,0,.73);for(let N of y?[-1,1]:[-1]){let L=y?N*1.12:-.27,A=[C*.66,.148,L-.14];v(P,[[C*.48,2.96,L,y?.292:.428],[C*.58,2.63,L+.064,y?.339:.485],[C*.62,2.24,L+.29,y?.22:.364],[C*.67,1.81,L+.36,y?.158:.216],[C*.69,1.39,L+.11,.142,.14,U],[C*.7,1.02,L-.21,.1],[C*.69,.79,L-.29,.108],[...A,.095]],c+1);for(let O=0;O<5;O++){let W=O*.139;S(y?"#50357d":"#275983",[C*(y?.819:.93),2.948-W,L+W*.4],[C*(y?.85:1.04),2.681-W,L-.722+W*.557],.119,.082,1,O%2?U:k)}d(U,...A,.131,.135,.218);for(let O=-1;O<=1;O++)v(y?U:es,[[...A,.094],[A[0]+O*.16,.133,L+.105,.068],[A[0]+O*.293,.051,L+.39,0]],4);y||v(us,[[...A,.083],[C*.49,.32,L-.04,.131],[C*.48,.49,L+.124,.09],[C*.5,.41,L+.31,0]],5),f(C*N,2.66)}let F=[C*1.09,2.62+C*(y?.1:.266),2.53];v(P,[[C*.45,3.38,1.31,.251],[C*.72,3.11,1.61,.169],[C*1.04,2.98,1.78,.19],[...F,.082]],6);for(let N=0;N<5;N++){let L=N*.185;S(y?"#345594":"#30638c",[C*1.166,2.96-.236*L,1.79+L],[C*1.309,2.79-.323*L,.946+L*1.64],.146,.069,1,N%2?U:k)}for(let N=-1;N<=1;N++){let L=F[0]+N*.164,A=F[1]+N*.128;v("#29172a",[[...F,.084],[L,A-.15,2.69,.081],[L,A-.43,2.76,.06],[L,A-.6,2.66,.046],[L,A-.54,2.42,0]],5)}f(y?C*2:0,3.6)}for(let C=-2;C<=2;C++){let F=[0,2.97,y?-1.54:-4.21],N=[C*.472,y?1.38+.48*C:1.81+C*.234,(y?-4.73:-5.85)+C*C*.194],L=y?["#382746","#a03959","#504688","#447dbc","#214b72"][C+2]:U;if(S(L,F,N,y?.158:.074,y?.469:.06,1,y?U:"#ab7252"),S(L,F,N,y?.19:.113,y?.469:.06,0,y?U:"#ab7252"),y){d(zi,...N,.071,.098,.064);for(let A of Oi)d("#16b7b4",N[0]+A*.074,N[1],N[2],.063,.071,.067)}}f(7)}else if(a==="lumen"||a==="myco"){let y=a==="lumen",P=y?5:5.8,U=y?2.01:2.86,k=y?1.55:1.05,B=y?"#ffab2d":"#ff84b2",z=y?"#508ee1":"#7245ee",D=y?"#142e64":"#481267",C=y?"#6dbaff":"#ef72f8",F=(A,O,W)=>[O*tn(A),W,O*Ge(A)],N=o?12:l?24:18;b=y?.22:0;let L=[[0,P+k,C],[.31,P+.96*k,z],[.59,P+.81*k,z],[.83,P+.56*k,D],[.97,P+.27*k,D],[1,P,D],[.99,P-.064,C],[.76,P-.19,z],[.44,P-.45,B],[.21,P-.55,es],[0,P-.63,B]];v(D,L.reverse().map(([A,O,W])=>[0,O,0,A*U,A*U,W]),N,!0),f(0,0,.28),m(C,(A,O)=>F(A,U+.018,P+O),.038,32),p(B,0,P-.51,0,.577,.36,.577),f(0,0,.92),y&&(v(B,[[0,P-.97,0,0],[0,P-.799,0,.565,.565,es],[0,P-.599,0,1.083],[0,P-.326,0,1.552],[0,P-.14,0,1.764]],N,!0),f(0,0,1.04));for(let A=0;A<N;A++){let O=Fi*A/N,W=Fi/N;if(y){let Y=(Z,G)=>F(O+G*W,1.037*U*Ge(.265+Z*.412),P+1.036*k*tn(.265+Z*.412));for(let Z=0;Z<3;Z++){let G=.5*(Z%2);x("#c38b60",[Y(Z,G),Y(Z+.34,G),Y(Z+1,G+.5)],.018,.017,3),g("#c38b60",Y(Z+.34,G),Y(Z+1,G-.5),.017,.017,3)}f(0,0,.31)}let q=F(O,U*.59,P-(y?.61:.44));if(x(y?"#704023":"#271032",[[0,P-(y?.96:.71),0],F(O,.49,P-(y?.846:.68)),q,F(O-.134,U,P-.04)],.092,.022,4),g(D,q,F(O+.134,U,P-.04),.041,.026,4),f(),d(y?ds:ni,...F(O,U*.85,P-.26),.069),d(es,...q,.061),f(0,0,1.12),y){let Y=A%2===0,Z=o?8:14,G=H=>F(O+(Y?1:-1)*H*.39,1.45-H/Z*.98+.22*Ge(H*.79),P-.22-H/Z*(3.5+.65*tn(4*O)));if(o&&!Y)continue;for(let H=0;H<Z;H++)g(Y?zi:ds,G(H),G(H+1),.022,.018,3),H%4===1&&d(ds,...G(H),.047);d(es,...G(Z),.074),f(6,O,.63)}else{let Y=[F(O,1.69,.045),F(O,.81,.59),F(O+.31,.42,1.26),F(O+.7,.37,2.49),F(O+.71,.55,3.89),q];v(A%3?D:"#752b72",Y.map((Z,G)=>[...Z,[.04,.24,.19,.15,.114,.064][G]]),4),x("#391548",[Y[4],F(O+.53,1.15,4.41),F(O+.44,2.29,5.63)],.085,.023,3),f();for(let Z=0;Z<4;Z++)d(Z%2?ni:C,...F(O+.37,.45+.26*tn(Z*2),1.91+Z*.92+Ge(O*3)),.058);f(0,0,.87)}}if(y){for(let A=0;A<3;A++)m(A===0?ds:zi,(O,W)=>F(O,1.14-A*.24+W,4.54-A*.24),.044);g(ds,[0,4.52,0],[0,1.35,0],.046,.013);for(let A=0;A<5;A++)d(es,0,4.19-A*.66,0,.126,.174,.126);f(0,0,.74)}else{v(D,[[0,0,0,1],[0,.81,0,.52],[0,2.76,0,.37],[0,4.34,0,.54],[0,5.4,0,1.13]],10);for(let A=0;A<6;A++){let O=A*Fi/6,W=1.11*tn(O),q=1.11*Ge(O),Y=.53+.7*(A%2);v(D,[[W,.03,q,.134],[W,Y,q,.058],[W,Y+.12,q,.54,.54,z],[W,Y+.25,q,.396],[W,Y+.354,q,0]],7)}f(),m(C,(A,O)=>F(A,3.09+O,6.13+.39*tn(A)),.022,36),f(5,6.13,.69)}}else if(a==="stone"||a==="rem"){let D=function(N,L,A,O,W,q,Y){let Z=(et,X,K)=>[N+et*W*tn(O)+X*q*Ge(O),L-et*W*Ge(O)+X*q*tn(O),A+K*Y],G=Z(0,.48,-1.1),H=Z(0,.63,-.18),$=Z(0,0,1);for(let et of Oi){let X=Z(et,.09,.33),K=Z(et*.92,.28,-.42),nt=Z(et*.9,-.11,-.43);s.tri($,X,H,et===1?U:P),s.tri(X,K,H,et===1?U:k),s.tri(H,K,G,U),s.tri(X,K,nt,P),s.tri(K,nt,G,us)}},y=a==="stone",P=y?"#403736":"#171529",U=y?"#846957":"#464456",k=y?"#c69866":"#838999",B=y?ni:wl,z=y?2.08:3.92,C=y?1.51:1.14,F=y?1.04:.65;v(P,[[0,z,-2.15,0],[0,z,-1.39,C*.81,F*.68],[0,z,0,C,F],[0,z,1.04,C*.88,F*.85],[0,z,1.66,C*.48,F*.61],[0,z,1.82,0]],10);for(let N=-3;N<=3;N++){let L=N*.52,A=1-.047*N*N;for(let O=-4;O<=4;O++){if(!y&&O%2)continue;let W=O*.35+.106*(N%2);D(Ge(W)*C*A,z+tn(W)*A*F,N*.52,W,.36,.37,.54)}if(y){let O=z+F*A;g(U,[0,O,L],[0,O+.91-N*N*.053,L-.62],.26,0,5);for(let W of Oi)g(B,[W*.33,O,L],[W*.42,O+.41,L-.32],.096,0,4)}}f();for(let N of Oi)for(let L=-1;L<=1;L++){let A=[N*(y?1.59:2.84-.64*L*L),.075,L*(y?1.94:2.66)],O=[N*(y?1.44:1.98-.42*L*L),y?1.14:3.02,L*(y?1.45:1.96)],W=[N*.71,z-.27,L*.74],q=[N*(y?1.37:1.49-.46*L*L),y?1.77:2.22,L*(y?1.32:1.58)],Y=[N*(y?1.53:2.44-.55*L*L),y?.47:1.78,L*(y?1.64:2.31)];if(y){v(P,[[...W,.43],[...q,.51],[...O,.352],[...Y,.284],[...A,.338]],7);for(let[Z,G,H]of[q,O,Y])D(Z+N*.29,G,H,N*1.22,.464,.346,.454);for(let Z=-1;Z<=1;Z++)g(U,[A[0]+Z*.178,.19,A[2]],[A[0]+Z*.25,.046,A[2]+.53],.148,0,5)}else{g(P,W,q,.233,.141),g(U,q,O,.172,.119),v(Oo,[[...O,.1],[...O.map((Z,G)=>Z*.75+Y[G]*.25),.224],[...Y,.12],[...A,0]],6);for(let Z of[q,O,Y])d(P,...Z,.18);for(let Z of[q,O])d(wl,Z[0]+N*.156,Z[1],Z[2],.058,.08,.08)}f(N*(L?1:-1),y?1.98:2.28)}if(y){v(P,[[0,2.38,1.1,.81,.58],[0,2.17,1.94,.662,.562],[0,1.94,2.51,.47,.33],[0,1.73,2.95,.25,.18],[0,1.37,3.19,.095],[0,1.06,3.16,0]],8);for(let N=0;N<4;N++)D(0,2.84-N*.24,1.46+N*.437,0,.49-N*.074,.39,.44),g(U,[0,2.84-N*.24,1.46+N*.437],[0,3.56-N*.37,1.05+N*.43],.184,0);for(let N of Oi){v(P,[[N*.29,2,1.86,.319],[N*.41,1.67,2.42,.201],[N*.36,1.19,2.75,.114],[N*.31,.89,2.74,0]],6);for(let L=0;L<3;L++)D(N*(.69-.087*L),2.43-L*.137,1.54+L*.309,N,.26,.31,.343);d(us,N*.486,2.07,2.39,.141,.126,.243),f(),d(ni,N*.564,2.117,2.47,.081,.068,.124),f(0,0,.87)}}else{x(Oo,[[0,z+.43,0],[0,5.15,0],[.48,5.39,-.14]],.043);for(let N of Oi)for(let L=0;L<3;L++){let A=N*(.784+L*.125),O=1.08-.51*L;d(Oo,A,z,O,.294),d(wl,A+N*.16,z,O+.138,.131)}g(Oo,[0,z,1.18],[0,z,1.87],.634,.53,12),g(us,[0,z,1.85],[0,z,1.89],.48,.48,12),m(k,(N,L)=>[(.486+L)*tn(N),z+(.486+L)*Ge(N),1.89],.03),p("#680620",0,z,1.79,.491,.491,.261),f(),p(wl,0,z,1.98,.31,.31,.169),d(es,0,z,2.13,.109),f(0,0,1.3)}}else if(a==="thal"){b=.16;let y=["#26285b","#343269","#263969"][t%3],P="#6c8ac9";v(y,[[0,4.44,-2.21,0],[0,4.52,-1.89,.84,.719],[0,4.48,-.81,1.26,1.124],[0,4.18,0,1.13,.99],[0,3.93,.92,.691,.623],[0,3.54,1.43,.42,.369],[0,3.34,1.79,0]],o?9:14);for(let U of Oi){for(let k=0;k<4;k++){let B=.179+k*.182;x(P,[[U*B,4.63-.378*B,1.13],[U*(B+.13),5.21-.543*B,.068],[U*(B+.24),5.58-.565*B,-.916],[U*(B+.059),5.22-.47*B,-1.84]],.041,.023,3),d(k%2?ni:"#f26eff",U*(B+.24),5.58-.565*B,-.916,.068)}f(0,0,.34),_(U*.549,4.03,1.207,.184),x(P,[[U*.18,3.95,1.539],[U*.664,4.19,1.23],[U*.945,4.26,.736]],.084,.044),f()}for(let U=0;U<8;U++){let k=U*Fi/8+.34,B=1.83-1.41*Ge(k),z=2.76+.54*tn(k*2),D=(L,A,O=0)=>[L*tn(k+O),A,L*Ge(k+O)],C=[[0,3.69,0],D(.86,3.44),D(1.63,3.05,.132),D(z,2.01+.71*B,.21),D(z+.69,B+.62,.33),D(z+.77,B+.22,.47),D(z+.48,B,.59),D(z+.05,B+.21,.71),D(z-.16,B+.52,.74)],F=C.map((L,A)=>[...L,[.46,.42,.349,.248,.172,.125,.096,.058,0][A]]),N=[F[0],F[1]];for(let L=1;L<F.length-1;L++)for(let A of[.23,.77])N.push(F[L].map((O,W)=>O*(1-A)+F[L+1][W]*A));N.push(F.at(-1)),v(y,N,c+1);for(let L=1;L<7;L++){let[A,O,W]=C[L],q=.387-.048*L;d("#d58668",A,O-q,W,q*.54,q*.27,q*.56),d(L%2?ds:ni,A+q*.78*tn(k+.75),O+q*.61,W+q*.78*Ge(k+.75),.081-.007*L)}f(6,k,.23)}}else if(a==="arb"||a==="arch"){let y=a==="arb",P=y?"#878696":"#437abb",U=y?"#191933":"#275193",k=y?"#cb9754":"#8cefff",B=y?"#505775":"#508dd8";b=y?0:.147;let z=o?8:12;if(v(U,[[0,2.39,0,.481,.384],[0,2.73,0,.56,.417],[0,3.28,0,.441,.357],[0,4.06,0,.817,.53],[0,4.39,0,.93,.43],[0,4.66,0,.427,.28],[0,4.78,0,.201,.177]],z,!0),v(y?us:P,[[0,4.49,0,.317],[0,5.21,.084,.177],[0,5.66,.16,.24]],8),v(P,[[0,5.29,.402,.043,.072],[0,5.41,.34,.207,.233],[0,5.7,.17,.397,.51],[0,5.91,.126,.459,.569],[0,6.18,.068,.476,.535],[0,6.42,.04,.392,.408],[0,6.584,.014,.226,.239],[0,6.638,0,0]],z,!0),v(y?B:k,[[0,5.66,.68,0],[0,5.84,.679,.071],[0,6.198,.606,.056],[0,6.47,.4,.065],[0,6.67,0,.043],[0,6.46,-.34,0]],5),y){v(U,[[0,.07,0,1.04,.77],[0,1.73,0,.73,.49],[0,2.83,0,.54,.42]],z,!0);for(let D=0;D<12;D++){let C=D*Fi/12;g(D%3===0?k:B,[1.049*tn(C),.124,.774*Ge(C)],[.553*tn(C),2.76,.425*Ge(C)],.034,.02,4)}}f(0,0,y?0:.33);for(let D of Oi){for(let N=0;N<5;N++){let L=4.35-.294*N;x(k,[[0,L-.24,.568-N*.036],[D*(.469-.056*N),L,.459-N*.032],[D*(.812-.09*N),L+.064,.104]],.029,.018,3)}if(x(y?zi:ni,[[D*.627,4.47,.36],[D*.174,4.239,.563],[0,3.762,.509],[0,2.46,.415]],.036),y){for(let N=0;N<3;N++){let L=4.55-N*.306;v(N%2?us:B,[[D*.392,L-.093,0,.26,.35],[D*.773,L,0,.274,.51],[D*1.052,L+.06,0,.178,.374],[D*1.31,L+.41,.06,0]],7),x(k,[[D*.391,L-.118,.26],[D*.76,L+.053,.51],[D*1.31,L+.41,.06]],.047,.012)}v(us,[[D*.29,4.47,-.072,.332,.37],[D*.443,4.996,-.172,.151,.373],[D*.55,5.36,-.327,0]],6),x(k,[[D*.185,4.31,.471],[D*.405,4.88,.221],[D*.55,5.36,-.327]],.043,.024),x(k,[[D*.129,5.51,.53],[D*.398,5.77,.432],[D*.617,6.04,-.237]],.02,.063,4),d(B,D*.444,6.019,.058,.114,.262,.304),d("#131322",D*.236,5.892,.568,.207,.163,.121)}f(0,0,y?0:.71),d(y?ds:es,D*.241,5.911,.671,y?.061:.101,.054,.041),f(3,5.911,1.23);let C=y?[D*1.546,2.798+.31*D,.751]:[D*1.996,2.671,.56],F=[D*1.224,3.269,.123];v(U,[[D*.738,4.31,0,.229],[D*.976,4.166,0,.298],[...F,.169],[...C.map((N,L)=>.58*N+.42*F[L]),y?.297:.207],[...C,.142]],7),y&&v(U,[[C[0],1.338,.619,.302,.155],[C[0],C[1],.734,.225]],7),x(k,[[D*.966,4.274,.237],[D*1.28,3.26,.303],[C[0],C[1],.93]],.028,.016),d(P,...C,.173,.234,.16);for(let N=-1;N<=2;N++){let[L,A,O]=C;v(P,[[L+.066*N,A-.061,O+.081,.045],[L+.093*N,A-.249,O+.15,.039],[L+.117*N,A-.33,O+.201,.021]],4)}if(f(0,0,y?0:.531),y){if(D===1){g(us,[1.55,.07,.77],[1.55,5.39,.77],.069);for(let N of Oi)v(k,[[1.55,4.666,.77,.061],[1.55+N*.319,5.066,.77,.083],[1.55+N*.217,5.466,.77,.067],[1.55+N*.386,5.917,.77,0]],5);f(),d(ni,1.55,5.218,.77,.136,.286,.136)}}else{v(U,[[D*.246,2.62,0,.271],[D*.334,2.18,0,.28],[D*.398,1.541,.12,.17],[D*.444,1.139,0,.204],[D*.516,.318,0,.111]],7),d(P,D*.514,.28,.114,.137,.127,.29),x(ni,[[D*.124,2.479,.221],[D*.51,1.51,.186],[D*.507,.379,.113]],.029,.016,3),f(D,2.59,.69);let N=(L,A)=>[(3.2+A)*tn(L),4.08+D*.946*tn(L)+.43*Ge(L),(2.95+A)*Ge(L)];m(zi,N,.107,40),m("#74523e",(L,A)=>{let O=N(L,.104);return O[1]+=A,O},.096,40);for(let L=0;L<24;L++){let A=L*Fi/24;d(ni,...N(A,.134),.052),L%2===0&&g(k,N(A,.106),N(A,-.274),.028,.018,3)}f(D*5,4.08,.29)}}for(let D=0;D<4;D++)d(ni,0,4.143-D*.458,.556-.032*D,.087,.172,.067);f(0,0,.92)}else if(a==="choir"){b=.224;for(let y of Oi){let P=(U,k)=>{let B=4.98*U+(y<0?Rh:0);return[(3.48*U+k)*tn(B),3.79+(3.48*U+k)*Ge(B)*.79,.51*Ge(B*2)+.33]};for(let U=0;U<54;U++){let k=U/54,B=(U+1)/54,z=.225*(1-k*.83);s.tri(P(k,z),P(k,-z),P(B,z),"#ff8d2c"),s.tri(P(k,-z),P(B,-z),P(B,z),"#ffdf67")}}f(4,3.79,1.4),p(ds,0,3.79,0,.48),p(es,0,3.79,.242,.313),f(0,0,1.73);for(let y of Oi){let P=o?8:l?18:14,U=o?30:48;for(let k=0;k<P;k++){let B=k%4===0?ds:y===1?ni:k%3===0?"#bc59fe":"#387cdf",z=(D,C)=>{let F=Fi*k/P+D*(y===1?4.03:-2.94),N=.141+D*3.38+C;return[N*tn(F),3.79+N*Ge(F)*.864,N*.37*Ge(2*F+D*4)]};for(let D=0;D<U;D++){let C=D/U,F=(D+1)/U,N=(k%4===0?.072:.034)*(1-.68*C);s.tri(z(C,N),z(C,-N),z(F,N),B),s.tri(z(F,N),z(C,-N),z(F,-N),B),D%9===0&&d(B,...z(C,.04),.044)}}f(y*4,3.79,1.16)}}else throw Error("Unknown visitor "+a);f();let M=s.finish(),R=M.material.clone();R.flatShading=!1;for(let[y,P]of T)M.geometry.attributes.normal.array.set(P,y);let w={value:0},E={value:0},I={value:0},V={value:0};return M.geometry.setAttribute("motion",new te(u,3)),R.onBeforeCompile=y=>{Object.assign(y.uniforms,{stride:w,blink:E,gesture:I,clock:V,drift:{value:b},offset:{value:h}}),y.vertexShader=`attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;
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
  `)},M.material=R,M.castShadow=!1,r.add(M),r.userData={stride:w,gesture:I,clock:V,blink:E,trade:["watch","courier","neighbor","neighbor","artisan","scholar"][t%6]},r.scale.setScalar((a==="choir"?.79:a==="arch"?.89:1)*(.91+.047*(t%4))),r}var Bo=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,a,o,l,c,h])=>({name:i,stone:new Tt(t),fog:new Tt(e),sky:new Tt(n),glow:new Tt(s),dark:r,magic:a,play:o,red:l,mist:c,speed:h,power:Math.min(1,r+a)})),Da=Bo[0],Hd=["104","405","210","540","012","074","620","746","081","502","018","041"],N6={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857",132:"047",133:"458",134:"310",135:"164",136:"285",137:"018",138:"548",139:"320",140:"685",141:"458"},Ph=new Map;function F6(i,t,e){if(e===0||i===t)return Bo[i];if(e===512)return Bo[t];let n=(i*10+t)*513+e;if(Ph.has(n))return Ph.get(n);let s=e/512,r=s*s*(3-2*s),a=Bo[i],o=Bo[t],l={name:r<.5?a.name:o.name};for(let c of["stone","fog","sky","glow"])l[c]=a[c].clone().lerp(o[c],r);for(let c of["dark","magic","play","red","mist","speed","power"])l[c]=a[c]+(o[c]-a[c])*r;return Ph.set(n,l),l}function Gd(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=N6[i.id]||Hd[(i.id*7+Math.floor(i.id/5))%Hd.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function Bi(i,t,e){if(!i?.culture)return Da;let{u:n,v:s,order:r}=i.zones??=Gd(i),a=t/i.w,o=e/i.h,l=o*n-a*s,c=a*n+o*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*a*o),h=Math.min(512,Math.round(Math.abs(c)*1100));return F6(r[1],r[c>0?0:2],h)}function Wd(i){if(!i.culture)return"";let{order:t}=i.zones??=Gd(i);return t.map(e=>Bo[e].name).join(" \xB7 ")}var ae=(()=>{try{let i=new URLSearchParams(location.search).get("look");return i?i==="real":localStorage.getItem("pirate-next.look")==="real"}catch{return!1}})(),Ih={value:1},vi={grass:0,sand:1,rock:2,block:3,leaf:4,wood:5,tile:6,brick:7,sea:8,bark:9},Sl=10,hr=512;function qd(i,t){if(!ae)return{value:null};let e=new Uint8Array(hr*hr*4*Sl);for(let r=0;r<e.length;r+=4)e.set(t,r);let n=new yo(e,hr,hr,Sl);n.wrapS=n.wrapT=ki,n.magFilter=di,n.minFilter=wi,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let s=new Image;return s.onload=()=>{let r=document.createElement("canvas");r.width=hr,r.height=hr*Sl;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0),e.set(a.getImageData(0,0,hr,hr*Sl).data),n.needsUpdate=!0},s.src=i,{value:n}}var Lh=qd("textures/surface.jpg",[128,128,128,255]),Dh=qd("textures/normal.jpg",[128,128,255,255]),Vo=`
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
`,Ua=i=>{i.uniforms.surfaces=Lh,i.uniforms.reliefs=Dh},Xd={};function jd(i){if(i.mat!==void 0)return i.mat;i.getHSL(Xd);let{h:t,s:e,l:n}=Xd,s=-1;return i.r>1||i.g>1||t>.07&&t<.17&&e>.85&&n>.55?s=-1:(t<.11||t>.95)&&n<.47&&e>.12&&!(t>.88&&n>.33)||t>.88&&n<.33?s=vi.wood:t>.19&&t<.47&&e>.25&&n<.62?s=vi.leaf:e<.22&&n<.6?s=vi.rock:s=vi.sand,i.mat=s}var Yd=i=>["loft","guild"].includes(i)?vi.brick:["stone","roma","hellas","khmer","nile","andean","babel","sumer","wind"].includes(i)?vi.block:["longhouse","fjord","hale","rus","ranch","oar","malay","shelter"].includes(i)?vi.wood:vi.sand;function z6(){let i=ui.lambert;i.fragmentShader.includes("filmic(")||(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`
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
 `))}var O6=`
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
}`;function Zd(i,t,e,n,s,r){z6(),i.info.autoReset=!1;let a=new ir(1,1,Zi),o=new Ti(1,1,{depthTexture:a}),l=new sr,c=new nr,h=new ie,u=new Ie(new fs(2,2),new In({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:h},dusk:n,night:s,other:r,cost:Ih},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:O6,depthWrite:!1,depthTest:!1}));return u.frustumCulled=!1,l.add(u),()=>{let{width:f,height:d}=i.domElement;!f||!d||((o.width!==f||o.height!==d)&&(o.setSize(f,d),h.set(1/f,1/d)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(l,c))}}var B6={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function ns(i){if(i.alien)return Ma(i.alien);if(!i.paint){let t=B6[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function ii(i,t,e,n,s,r,a,o,l=!1,c="house"){if(t.alien)return rh(i,t,e,n,s,r,a,o,l,c);let h=t.culture,u=Bi(t,e,s),[f,d,p,g,x]=ns(t).map((G,H)=>{let $=new Tt(G);return H===4?$.lerp(u.glow,u.power*.88):$.lerp(u.stone,u.power*(H===1?.14:.42)).multiplyScalar(1-u.dark*.68)});ae&&(f.mat=Yd(h),d.mat=vi.wood,p.mat=vi.tile);let m="#28253a",_=new Tt("#ffb752").lerp(u.glow,u.power).multiplyScalar(1+u.power*.65),T=(...G)=>G.includes(h),{sin:v,cos:S,PI:b}=Math,M=S(r),R=v(r),w=t.wet||T("malay"),E=T("arctic","ger"),I=w?2.35:t.cold?.75:.28,V=(G,H,$)=>[e+a*(G*M+$*R),n+a*(H+I),s+a*($*M-G*R)],y=(G,H,$,et,X,K,nt,ot)=>i.part(G,H,...V($,et,X),a*K,a*nt,a*ot,r),P=(...G)=>y("box",...G),U=(G,H,$,et,X,K)=>y("cylinder",G,H,$,et,X,K,X),k=(G,H,$,et)=>i.bar(G,V(...H),V(...$),a*et),B=(G,H,$,et)=>i.tri(V(...H),V(...$),V(...et),G),z=(G,H,$,et,X)=>{B(G,H,$,et),B(G,$,et,X)},D=c==="shed"?1:h==="loft"?l?6:3+t.id%2:T("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||T("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,C=D*8+1,F=(G,H,$)=>y("roof",$,0,G+H*.32,0,H*1.38,H*.64,H*1.32),N=(G,H,$,et=9,X=9)=>{for(let K of[-1,1])B(f,[-7,G,7*K],[7,G,7*K],[0,G+H,7*K]),z($,[et*K,G,-X],[et*K,G,X],[0,G+H,-X],[0,G+H,X]),o&&k(d,[et*K,G,X],[0,G+H,X],.39);P(d,0,G+H,0,.75,.75,X*2+.4)},L=u.dark,A=u.magic,O=u.play,W=.5+.5*v(e*31+s*.37);if(o&&L>.08)for(let G of[-1,1]){let H=6.6*G,$=Math.min(13,C),et=T("longhouse","arctic","hale")?10.2:8.1,X=L*(4+W*7);k(d,[H,0,et],[H+G*L,$*.64,et+.35],.36),k(d,[H+G*L,$*.64,et+.35],[H-.9*G,$,et],.32),k(d,[H-.9*G,$,et],[H+2*G*L,$+X,et+.6],.26),B(d,[H,$+X*.4,et],[H+G*L,$+X*.62,et],[H-G*3*L,$+X*1.13,et]),L>.35&&(k(d,[H,$,et],[H-G*1.8,$-2,et+.43],.12),y("ball",_,H-G*1.8,$-2.5,et+.43,.52*L,1.14*L,.52*L))}if(o&&A>.07){let G=T("longhouse","arctic","hale")?10.45:8.35;for(let H of[-1,1]){let $=6.4+A*(2+W*4);k(x,[H*3.5,.2,G],[H*3.5,6.4,G],.18),k(x,[H*3.5,6.4,G],[0,$,G],.19),O>.18&&y("ball",H===1?_:g,H*3.5,7,G,1.16*O,1.48*O,1.16*O)}y("ball",_,0,6.4+A*(2+W*4),G,.85*A,1.65*A,.85*A)}if(w){P(d,0,-.32,0,16,.72,15);for(let G of[-6,0,6])for(let H of[-6,6])P(d,G,-3,H,1,6,1);if(o)for(let G=0;G<4;G++)P(d,0,-.55*G-.32,7.7+G*.78,4.6,.62,.95)}else P(t.cold?"#798da2":d,0,-1.6,0,15.2,3.35,14.2);if(h==="shelter"){for(let G of[-1,1])y("ball",f,5*G,3,0,4,7,8);y("ball",p,0,9,-1,11,5,10),P(m,0,4,-4,11,8,4),o&&(B(g,[-6,0,7],[0,9,4],[1,0,8]),k(d,[6,0,8],[0,10,4],.43),k(d,[-6,0,8],[0,10,4],.43),y("cone",_,3,1.1,6,1.2,2.6,1.2));return}if(E){if(h==="ger"){U(f,0,3.6,0,8,7.2),y("cone",p,0,10,0,8.6,6.5,8.6),U(d,0,13,0,1.9,1.1);for(let G of[1,6.4,7.1])U(G===6.4?g:d,0,G,0,8.15,.45);if(o)for(let G=0;G<12;G++)k(d,[7.9*v(G*b/6),7,7.9*S(G*b/6)],[0,13,0],.1)}else{if(y("round",p,0,.25,0,9.3,10,9.3),o)for(let G=1;G<5;G++)U(f,0,G*1.75,0,9.15*Math.sqrt(1-(G*.17)**2),.31);P(f,0,2.3,7,6.4,4.6,6),y("round",p,0,4,7,3.35,2.1,3.6)}P(d,0,2.8,h==="ger"?8:10,4.6,5.8,.6),P(h==="ger"?x:m,0,2.4,h==="ger"?8.4:10.4,3.4,4.9,.4);return}if(h==="longhouse"){P(f,0,3,0,12,6,20);for(let G=0;G<8;G++){let H=($,et)=>[6.3*S($*b/8),6+6*v($*b/8),et];z(G%2?f:p,H(G,-10),H(G,10),H(G+1,-10),H(G+1,10));for(let $ of[-1,1])B(f,H(G,$*10),H(G+1,$*10),[0,6,$*10]);if(o)for(let $=-10;$<=10;$+=5)k(d,H(G,$),H(G+1,$),.18)}P(m,0,3,10,4,6,.5);return}if(h==="hale"){P("#494944",0,-.25,0,16,.84,15);for(let G of[-1,1])for(let H of[-6,0,6])U(d,6*G,4,H,.45,8);if(P(f,0,3,-6,13,6,1),N(6,10,p,10,10),o)for(let G=-9;G<=9;G+=2)for(let H of[-1,1])k(x,[0,16,G],[H*10,5.4,G],.16);return}P(f,0,C/2,0,15,C,14);let q=t.wet?10.3:9;if(o){P(d,0,.72,0,15.45,1.44,14.44),P(t.cold?"#dee9f5":x,0,1.46,0,15.66,.22,14.67),P(d,0,C-.33,0,15.93,.49,14.83);for(let G=0;G<D;G++){let H=G*8+4;G&&P(d,0,H-4,0,15.4,.55,14.4);for(let $ of[-1,1]){let et=T("loft","white")?4.35:T("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;P(d,$*4.65,H,7.11,et+.6,4.45,.33),P(u.power>.35?_:t.dry?m:(G+t.id)%2?_:"#6fb5cf",$*4.65,H,7.34,et,3.9,.19);let X=(rt,mt,ct)=>[$*rt,H+mt,ct],K=(rt,mt,ct,J,j,lt)=>z(lt,X(rt,J,mt),X(rt,j,mt),X(rt,J,ct),X(rt,j,ct)),nt=et*.56;P(d,$*7.6,H,0,.4,4.5,et+.5);let ot=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(K(7.83,-nt,nt,-1.94,1.94,m),K(7.85,-nt+.15,nt-.15,-1.45,1.81,ot),B(t.dry?"#825943":"#b4d9e2",X(7.88,1.8,-nt+.16),X(7.88,.16,-nt+.16),X(7.88,1.8,nt-.16)),K(7.91,-.093,.093,-1.93,1.92,d),K(7.91,-nt,nt,.45,.66,d),et>2&&(P(t.cold?"#f2f4ff":x,$*7.84,H-2.15,0,1.21,.28,et+1.31),P(d,$*7.81,H+2.28,0,.96,.43,et+1.1)),G===0&&!t.cold&&!t.dry&&T("edo","han","guild","tudor","paraty","salon","colonial","roma")){P(d,$*8,H-2.51,0,1.26,.76,et+.53);for(let rt=0;rt<6;rt++){let mt=(rt-2.5)*.56,ct=-1.97+v(e+rt)*.24;B(rt%2?"#418457":"#65ad42",X(8.2,-2.12,mt-.42),X(8.2,-2.15,mt+.41),X(8.65,ct+.59,mt)),B(rt%3?"#ff6277":"#ffc358",X(8.73,ct,mt-.29),X(8.73,ct+.37,mt+.24),X(8.73,ct-.24,mt+.17))}}P(d,$*4,H,-7.15,et,4,.45),et>2&&P(d,$*4.65,H,7.5,.25,4,.2),T("tudor","guild","edo","han","loft","rus","colonial","salon")&&P(d,$*7.2,H,7.12,.55,9,.62)}}P(d,0,3.1,7.12,4.7,6.4,.64),P(h==="swahili"?d:g,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&P(p,0,7.35,8.4,13,.45,3.3),t.cold&&(P(x,0,3,8.2,5,6.5,2.4),P(d,0,2.7,9.53,3.6,5.7,.3))}let Y=(G,H=p,$=16)=>P(H,0,G,0,$,.91,$-.5),Z=(G,H,$)=>{for(let et=0;et<H;et++){let X=16-et*12/H;P(et%2?$:f,0,G+2+et*4,0,X,4,X),Y(G+4+et*4,et%2?x:d,X+.7)}};switch(h){case"nile":Y(C,g),Y(C+1,x,17);for(let G of[-1,1]){let H=G*6;P(f,H,C*.52,7.7,4,C+3,3),P(d,H,C+2,7.7,4.5,.7,3.5),l&&(U(x,H,C+6,7.7,.76,9),y("cone",x,H,C+11,7.7,1,2,1))}P(g,0,7,8,9,1,1),y("ball",x,0,8,8,.95,.95,.5);break;case"sumer":if(Z(C,l?5:2,p),o)for(let G=-2;G<=2;G++)P(d,G*3,C-1,7.6,1,.9,1.45);break;case"babel":Y(C,x),Y(C-2,g),Y(1,x);for(let G=-3;G<=3;G++)P(G%2?p:g,G*2,C+1,6,1.3,2,2);for(let G of[-1,1]){P(p,G*6,C/2+2,7.7,3,C+5,3);for(let H=3;H<C+4;H+=4)y("ball",x,G*6,H,9.24,1,.72,.24)}l&&Z(C+2,3,g);break;case"hellas":case"roma":case"salon":Y(C,x,18);for(let G of[-7,-3,3,7])U(x,G,C/2,9,.53,C),P(x,G,C-.65,9,1.65,1,1.65),U(x,G,.5,9,.89,.85);if(P(x,0,C,8,18,1.4,5),h==="hellas")N(C+1,4.2,p,9.6,10.4),B(x,[-9,C+1,10.3],[9,C+1,10.3],[0,C+5,10.3]),B(g,[-6,C+1.55,10.4],[6,C+1.55,10.4],[0,C+4.3,10.4]);else if(h==="roma"){if(F(C+1,10,p),o)for(let G of[-5,0,5])y("round",d,G,C-2.6,7.8,2,2.35,.52),y("round",x,G,C-2.9,8,1.53,2,.55);l&&y("round","#28857e",0,C+5,0,6,8,6)}else{P(p,0,C+2,0,14,4,13),F(C+4,8,p);for(let G of[-4,0,4])P(x,G,C+2,6.7,2.3,3,1);l&&y("round",g,0,C+8,0,4,5,4)}break;case"pueblo":Y(C,f),P(f,-2,C+3,-2,10,7,10),P(d,-2,C+3,3.2,2.2,3.4,.3);for(let G=-3;G<=3;G++)U(p,G*2,C,7,.38,1.5);if(o){for(let G of[3,5])k(d,[G,0,10],[G,C+3,6.5],.23);for(let G=1;G<10;G++)P(d,4,G,10-G*.29,2.4,.25,.4)}break;case"sahel":Y(C,f);for(let G of[-6,-2.5,2.5,6]){P(p,G,C/2,7.3,1.2,C+3,1.8),y("cone",f,G,C+2,7.3,1.15,3,1.15);for(let H=2;H<C;H+=3)P(d,G,H,8.5,.48,.46,2.4)}l&&y("cliff",p,0,C+6,0,4,13,4);break;case"swahili":case"stone":case"wind":Y(C,f);for(let G of[-1,1])P(d,G*2.4,3.6,7.7,.7,7.3,.82);if(P(d,0,7.4,7.7,5.8,.8,.8),h==="swahili"){if(o)for(let G of[-1,1])for(let H=1;H<=5;H++)y("ball",x,G*1.25,H,7.88,.14,.14,.17);P(d,0,C,8,16,.8,4);for(let G=-7;G<=7;G++)P(d,G,C+1,9.8,.28,2,.31)}else if(h==="wind"){P(f,3,C+6,0,6,13,5);for(let G=-1;G<=1;G++)P(m,3+1.6*G,C+8,2.6,.98,6,.32);P(d,3,C+12,0,7,1,6),y("round",p,-3,C,0,4,4,4)}else if(y("round",p,0,C,0,7,4.3,6),o)for(let G=1;G<C;G+=1.4)P("#c5ab87",0,G,0,15.08,.14,14.05);break;case"white":for(let G=0;G<=D;G++)P(f,0,G*8+.3,1,16,1,18),y("cylinder",f,5,G*8+.3,7,3.1,1,3.1),G<D&&P("#274b61",0,G*8+5,7.6,14,1.9,.3);P(f,-3,C+1,0,6,3,9);break;case"loft":if(Y(C,d),Y(C+.8,p,17),o)for(let G=0;G<D;G++){P(d,0,G*8+1,8.4,6,.36,2);for(let H of[-2.6,2.6])k(d,[H,G*8+1,9],[H,(G+1)*8+1,9],.17);k(d,[-2.6,G*8+1,9],[2.6,(G+1)*8+1,9],.25)}if(l||e%3>1){for(let G of[-1,1])for(let H of[-1,1])P(d,2.5*G,C+3,2.5*H,.6,6,.6);U("#995136",0,C+8,0,4,7);for(let G of[5,10])U(d,0,C+G,0,4.2,.44);y("cone",p,0,C+13,0,4.5,3,4.5)}else U(f,4,C+7,-4,1.4,16);break;case"han":case"edo":for(let G=0;G<(h==="han"?2:1)+(l?1:0);G++){let H=C+G*5,$=q-G*1.4;G&&P(f,0,H-2,0,1.46*$,5,1.4*$),P(d,0,H,0,2*$,1,2*$),F(H+.4,$,p);for(let et of[-1,1])for(let X of[-1,1])B(p,[et*$,H,X*4],[et*4,H,X*$],[et*($+1),H+(h==="han"?4:2),X*($+1)]),o&&P(g,et*.8*$,H-.65,X*.8*$,2,1.3,2)}if(o){for(let G of[-1,1])if(y("round",g,G*3,6.5,8.2,.72,1.23,.72),h==="edo")for(let H=0;H<5;H++)P(d,G*(3.2+H*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":Z(C,l?5:2,h==="khmer"?p:g);for(let G=-2;G<=2;G++)G&&P(d,G*3.2,C/2,7.6,1,C,1.3),o&&y("ball",x,G*2,C+2,7.3,.95,1.21,.82);y("round",x,0,C+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":N(C,h==="ranch"?4:6,p,9.5,q),P(p,0,7.5,8.7,17,.68,4.7);for(let G of[-7,-3,3,7])P(h==="paraty"?d:x,G,3.65,10.5,.54,7.4,.54);if(h==="ranch"){if(P(d,5,C+3,-3,2.2,9,2.2),o)for(let G=1;G<9;G++)P(x,0,G,-7.05,15,.12,.14)}else if(h==="paraty"){for(let G of[-1,1])for(let H of[-1,1])P(g,4.65*G+H*1.98,4,7.54,1.1,4.2,.48);Y(C,d)}else P(x,-5,C+3,-3,2.4,11,2.4);break;case"andean":N(C,9,p,9.3,q);for(let G=1;G<9;G+=1.8)P(d,0,G,0,15.2,.14,14.15);for(let G of[-1,1])k(d,[2.35*G,0,8.15],[1.58*G,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":N(C,h==="oar"?5:10,p,10,10);for(let G of[-1,1])k(d,[G*9,C,10],[-G*2,C+(h==="oar"?7:13),10],.44),h==="fjord"&&y("cylinder",g,G*4,5,8,1.8,.6,1.8),h==="oar"&&k(x,[G*7,1,8],[G*4,C+4,9],.32),h==="malay"&&B(g,[G*8,C,10],[0,C+10,10],[G*5,C+9,10]);break;case"rus":if(N(C,10,p),o)for(let G=1;G<C;G+=1.3)P(d,0,G,0,15.5,.38,14.2);l&&(U(x,0,C+10,0,3.4,8),y("round",g,0,C+15,0,5,5,5),y("cone",g,0,C+20,0,4,8,4),U(x,0,C+24,0,.26,5));break;case"tudor":case"guild":N(C,11,p);for(let G of[-1,1])k(d,[7*G,C,7.5],[0,C+9,7.5],.35);if(h==="tudor"){for(let G=-2;G<=2;G++)P(d,2.1*G,C+2,7.4,.55,5,.61);for(let G of[-1,1])k(d,[7*G,8,7.8],[2*G,C,7.8],.34)}else l&&(U(d,0,C+10,0,3,9),y("cone",p,0,C+21,0,4,14,4));break}}var{cos:Oe,sin:be,PI:en,hypot:bv}=Math,Bs="#67412e",dn="#fff0bd",Nn="#efb64d",is="#292336",Tl=["#f04b31","#ffba25","#92bf43","#9e5585"],El=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function Ci(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function $d(i,t,e,n,s,r){let[,a,o,l]=ns(t),h=Bi(t,e,n).glow.clone().multiplyScalar(1.55);for(let u of[-1,1])for(let f of[-1,1]){let d=e+u*10.7,p=n+f*13.6,g=s(d,p);if(roadDistance(t,d,p)<6||coastDistance(t,d,p)<18)continue;let x=(S,b,M)=>[d+u*S,g+b,p+M],m=(S,b,M,R,w,...E)=>i.part(S,b,...x(M,R,w),...E),_=(S,...b)=>m("box",S,...b);if(t.alien){m("cylinder",a,0,1,0,2.2,2.8,2.2),m("cylinder",l,0,2.45,0,2.45,.32,2.45);for(let S=-1;S<=1;S++){let b=S?3.4:4.25;m(t.alien==="rem"?"box":t.alien==="myco"?"round":"ball",S?o:h,0,b,S*1.45,.78,S?.7:1.44,.78)}i.blocks.push([d,p,2.45]);continue}let T=(t.id+3*u+f+8)%5,v=u===f?l:El[T];if(r&&u!==f){for(let S of[-1,1]){m("cliff",a,0,1,S*1.34,1,2.5,1);for(let b of[.35,1.73])m("cylinder",is,0,b,S*1.34,1.02,.19,1.02)}i.blocks.push([d,p,2.45]);continue}for(let S of[-1,1])i.bar(a,x(-2,0,S*3.6),x(-2,5.8,S*3.6),.15),i.bar(a,x(2,0,S*3.6),x(2,7.3,S*3.6),.17),i.bar(Bs,x(-2,5.8,S*3.6),x(2,7.3,S*3.6),.15);for(let S=0;S<8;S++){let b=S-4,M=S%2?dn:v;Ci(i,x(-2.4,5.7,b),x(2.45,7.51,b),x(2.45,7.51,b+1),x(-2.4,5.7,b+1),M),i.tri(x(-2.4,5.7,b),x(-2.4,5.7,b+1),x(-2.4,5,b+.5),M)}_(a,-.9,.92,0,2.3,2,7);for(let S of[.32,1.91])_(Nn,-2.11,S,0,.15,.12,7.1);for(let S=-1;S<=1;S++){_("#b07642",-1,2.1,S*2.23,2,.42,2.11);let b=Tl[(T+S+1)%4];for(let M=0;M<5;M++)m("ball",b,-1+.49*Oe(M*1.57),M===4?2.99:2.53,S*2.23+.5*be(M*1.57),.41,.39,.4)}m("ball",h,-2.15,4.68,3.61,.52,.77,.52),m("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([d,p,3.97])}for(let u of[-1,1])for(let f of[-1,1]){let d=e+u*11.5,p=n+f*47,g=s(d,p);if(!(roadDistance(t,d,p)<7||coastDistance(t,d,p)<15)){i.part("cliff",a,d,g+1,p,1.8,2.4,1.8),i.part("cylinder",Nn,d,g+2,p,1.61,.15,1.61),r||(i.bar(a,[d,g+1,p],[d,g+9,p],.21),i.part("round",h,d,g+9,p,.81,1.3,.81),i.part("roof",o,d,g+10.4,p,1.41,1,1.41));for(let x=0;x<9;x++){let m=x*2.4,_=d+Oe(m)*1.38,T=p+be(m)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",_,g+2.4,T,.89,.78,.89),i.part("ball",x%2?dn:Tl[t.id%4],_,g+3.15,T,.47,.5,.46)}i.blocks.push([d,p,2.06])}}}function Qd(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let c of[-5,0,5])for(let h of[-11,0,11])if(coastDistance(t,s+c,r+h)>-4)return!1;let a=El[(t.id+n+1)%5],o=(c,h,u)=>[c+s,h,u+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let c=1;c<l.length;c++){let h=(u,f,d)=>{let[p,g,x]=l[u];return o(g*f*(.73+.27*d),-1.3+d*(x+1.3),p)};for(let u of[-1,1]){for(let f=0;f<4;f++)Ci(i,h(c,u,f/4),h(c-1,u,f/4),h(c-1,u,(f+1)/4),h(c,u,(f+1)/4),[Bs,a,dn,a][f]);i.bar(Nn,h(c,u,1),h(c-1,u,1),.14)}Ci(i,h(c,1,1),h(c,-1,1),h(c-1,-1,1),h(c-1,1,1),"#bf8749")}i.bar(Bs,o(0,1,0),o(0,19,0),.26),i.bar(Bs,o(0,4,-8),o(0,4,7),.17);for(let c of[-1,1]){i.bar(is,o(0,17,0),o(0,3.3,c*9),.069);for(let h=0;h<6;h++){let u=(f,d)=>o(n*be(f*en/6)*1.14,4+f*2.08,c*(.3+d*(6-f)));Ci(i,u(h,0),u(h,1),u(h+1,1),u(h+1,0),h===3||c<0&&h===1?a:dn)}i.bar(Bs,o(0,2.8,c*7),o(-n*7.2,2.5,c*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var Jd={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},V6={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function Ho(i){return i.alien?i.culture:Object.keys(Jd).find(t=>Jd[t].includes(i.id))||"human"}function Kd(i){return i.alien?i.tradition:V6[Ho(i)]||""}var H6=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],Uh={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function kh(i,t,e,n,s,r,a="balanced"){let o=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+e.id*199+t*313)%991,l=Uh[r?.kind]||Uh.town,c=s?"traveler":t===2||t===3?"neighbor":l[(t+e.id)%l.length],h=!s&&t>0&&(t+e.id)%6===2,u=!s&&t>1&&(t+e.id)%7===4&&!h&&c!=="watch",f=s?2:c==="envoy"?3:c==="scholar"||c==="watch"?2:c==="trader"?1:0,d=["han","edo","chola","khmer","malay"].includes(e.culture),p=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(e.culture),g=["loft","salon","tudor","colonial","guild","white","stone"].includes(e.culture),x=e.wet||["rain","squall"].includes(e.weather),m=e.cold||["arctic","fjord","rus","ger"].includes(e.culture),[_,T,v,S,b]=ns(e),M=a==="ultra",R=a==="lite",w=n==="centaur",E=n==="reef",I=n==="dwarf",V=n==="giant",y=E?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,P=H6[y][(t+e.id)%6],U=s?.hair||(h?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][o%6]),k=El[(t+e.id)%5],B=["#713321","#b36b32","#e4c5a7"][t%3];if((i.paintedPeople||i.realPeople)&&!w){let Q=i.paintedPeople?Ah:xh,st=s?!!(s.style%2):(t+e.id)%2===0,ht=h?"#9590a1":s?.hair||["#301e31","#3e2330","#8f4233","#b96b35","#22182c","#301a20"][o%6];return Q({hero:!1,i:t,seed:o,job:c,elder:h,youth:u,kind:n,guest:s,rank:f,east:d,draped:p,tailored:g,rain:x,rugged:m,rich:M,plain:R,b:e,base:_,leather:T,tile:v,local:S,edge:b,skin:P,hair:ht,coat:k,iris:e.cold?"#3178a3":t%2?"#33857a":"#9b5437",look:(o+3*t)%7,female:st,quality:a}).group}let z=new ne,D=new i,C=n==="broad"?1.62:n==="slender"?.68:I?1.25:w||s?1:c==="porter"?1.26:c==="watch"?1.17:[.89,1,1.13,.96,1.24][o%5],F=n==="stride"?4.9:I?1.29:w?2.65:1.8,N=F-1.8+(w?.65:0),L=n==="reach"?2.98:1.4,A=(Q,st,ht,pt,Et,Ot,Xt,kt)=>{if(Q==="ball"&&Et>.5&&Ot<.34&&kt<.17){let Gt=Wt=>[ht+Ot*Oe(Wt),pt+N+Xt*be(Wt),Et];for(let Wt=0;Wt<6;Wt++)D.tri([ht,pt+N,Et+kt],Gt(Wt*en/3),Gt((Wt+1)*en/3),st)}else D.part(Q,st,ht,pt+N,Et,Ot,Xt,kt)},O=(Q,st,ht,pt,Et=pt)=>{let Ot=[st[0]+pt,st[1],st[2]],Xt=[ht[0]+Et,ht[1],ht[2]];for(let kt=1;kt<=6;kt++){let Gt=pt*Oe(kt*en/3),Wt=pt*be(kt*en/3),le=[st[0]+Gt,st[1],st[2]+Wt],fe=[ht[0]+Gt*Et/pt,ht[1],ht[2]+Wt*Et/pt];D.tri(Ot,le,Xt,Q),D.tri(Xt,le,fe,Q),Ot=le,Xt=fe}},W=s?.coat||(c==="watch"?v:c==="envoy"?S:[S,El[o%5],v,_,"#287780","#754875","#ca4149"][(o+3*t)%7]),q=c==="porter"?T:p||d?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],Y=E?"#205167":U,Z=f>=2?b:c==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],G=E?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",H=(Q,st=8)=>{for(let ht=1;ht<Q.length;ht++){let pt=([Gt,Wt,le,,fe=0],Me)=>[Wt*be(Me),Gt+N,fe+le*Oe(Me)],Et=Q[ht-1],Ot=Q[ht],Xt=pt(Et,0),kt=pt(Ot,0);for(let Gt=1;Gt<=st;Gt++){let Wt=2*en*Gt/st,le=pt(Et,Wt),fe=pt(Ot,Wt);D.tri(Xt,le,kt,Et[3]),D.tri(le,fe,kt,Et[3]),Xt=le,kt=fe}}},$=(Q,st,ht,pt)=>D.tri([st[0],st[1]+N,st[2]],[ht[0],ht[1]+N,ht[2]],[pt[0],pt[1]+N,pt[2]],Q),et=!I&&!w&&!V&&n!=="moss",X=u?.715:et?.596:w?.69:I?.87:.74,K=n==="stride"?1.11:et?1.55:w?1:I?1.08:1.32,nt=et?u?.75:.81:w?.92:.96,ot=Q=>Q<F?Q*K:F*K+(Q-F),rt=s?s.style%7:(o+3*t)%7,mt=!I&&!w&&!u&&(p||f===3||rt===1||rt===5||m&&t%2),ct=w?2.1:I?1.65:mt?.66:e.cold?1.29:1.5,J=C*(mt?1.21:t%3===1?1.09:.94);H([[ct,J,.79*C,q],[ct+.11,J,.8*C,Z],[ct+.19,.98*J,.79*C,W],[2.05,.85*C,.67*C,W],[2.22,.75*C,.59*C,q],[2.5,.71*C,.57*C,W],[2.74,.7*C,.56*C,W],[3.23,.93*C,.71*C,W],[3.58,.74*C,.5*C,dn],[3.84,.26,.27]]),n==="broad"&&A("round",W,0,2.88,0,1.54,.91,1.2),A("ball",Nn,0,2.36,.69*C,.21,.17,.12);for(let Q=0;Q<8;Q++){let st=(ht,pt,Et)=>[J*Et*be(en*ht/4),ct+pt,.83*C*Et*Oe(en*ht/4)];$(Q%2?Z:dn,st(Q,.18,1.01),st(Q+1,.18,1.01),st(Q+.5,mt?.51:.31,.946))}if(rt===3||mt||d)for(let Q of[-1,1])$(q,[Q*.62*C,3.57,.57*C],[Q*.26*C,3.44,.75*C],[-Q*.48*C,2.29,.66*C]),$(Z,[Q*.77*C,2.51,.09*C],[Q*.73*C,2.21,.31*C],[0,2.35,.81*C]);A("ball",e.cold?dn:q,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let Q of[-1,1])$(Z,[Q*.87*C,3.58,.4],[Q*.44*C,3.67,.72],[0,3.13,.78*C]),$(dn,[Q*.44*C,3.67,.72],[0,3.55,.79],[0,3.13,.78*C]),$(Z,[0,3.22,.79*C],[Q*.25,2.77,.77*C],[Q*.07,2.87,.8*C]);if(A("ball",Nn,0,3.2,.84*C,.17,.17,.12),s||x||f>=2||rt===4)for(let Q of[-1,1]){let st=(ht,pt)=>[Q*(.045+ht*(.86+pt*.44))*C,3.52+N-pt*(s?2.28:1.81)+ht*pt*.32,(-.69-.55*pt+.44*ht*ht+.08*Oe(ht*12))*C];for(let ht=0;ht<6;ht++){let pt=ht/6,Et=(ht+1)/6;Ci(D,st(pt,0),st(Et,0),st(Et,.9),st(pt,.9),ht%3?W:q),Ci(D,st(pt,.9),st(Et,.9),st(Et,1),st(pt,1),Z),D.tri(st(pt,.91),st(Et,.91),st((pt+Et)/2,.74),Nn)}}if(c==="artisan"||c==="gardener"){let Q=c==="gardener"?"#fff1bd":T;for(let st of[-1,1]){let ht=(pt,Et,Ot)=>[st*pt*C,Et+N,Ot*C];Ci(D,ht(0,2.29,.81),ht(.51,2.29,.64),ht(.73,ct+.08,.71),ht(0,ct+.08,.95),Q),Ci(D,ht(0,2.96,.81),ht(.3,3.06,.78),ht(.45,2.45,.64),ht(0,2.45,.82),Q),D.tri(ht(0,2.09,.89),ht(.5,2.08,.79),ht(.25,1.79,.88),q)}}else if(f>=2)for(let Q of[-1,1]){A("ball",c==="watch"?"#465677":Z,Q*.89*C,3.48,0,.56,.34,.57);for(let st=-2;st<=2;st++){let ht=(pt,Et)=>[Q*(.88*C+.58*Oe(pt)),Et,.62*be(pt)];$(Nn,ht(st*.49-.26,3.53),ht(st*.49+.26,3.53),ht(st*.49,3.05+.08*Oe(st*3)))}}else if(!s){let Q=c==="porter",st=C*(x?1.21:.92);A("box",T,0,2.76,-st,Q?1.47:1.16,Q?1.56:.83,.67),A("box",Z,0,2.96,-st-.34,Q?1.48:1.19,.19,.065),A("ball",Nn,0,2.93,-st-.41,.14,.16,.072),Q&&D.bar(dn,[-.89,3.61+N,-st],[.89,3.61+N,-st],.22)}if(d||p||f===3){let Q=.84*C;for(let st of[-1,1]){let ht=(pt,Et)=>[st*Q*(.24+.24*pt+.29*Et),2.48+N-Et*(mt?1.65:1.12),C*(.76+.19*Et-.11*pt)];Ci(D,ht(0,0),ht(1,0),ht(1,.87),ht(0,.97),q),Ci(D,ht(0,.97),ht(1,.87),ht(1,.91),ht(0,1),Z)}}if(M||f===3)for(let Q=0;Q<7;Q++){let st=(Q-3)*.34;A("ball",Q%2?b:Nn,.91*C*be(st),3.26-.17*Oe(st),.83*C*Oe(st),.068,.097,.068)}H([[3.55,.33,.31,P],[4.04,.29,.29,P]]);let j=D.p.length,lt=h?"#fff3e3":E?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];H([[3.77,.08,.21,P,.43],[3.94,.49,.54,P,.27],[4.18,.76,.78,P,.126],[4.4,.91,.86,P,.096],[4.74,1,.94,P,.045],[5.16,.94,.88,P],[5.6,.28,.22]],16),H([[3.92,.55,.28,Y,-.52],[4.71,1.08,.84,Y,-.32],[5.32,1.15,1.07,Y,-.13],[5.81,.82,.76,Y,-.13],[6.03,0,0,Y,-.13]],10);let xt=(Q,st,ht,pt,Et,Ot,Xt)=>{let kt=[Q-Xt,st,ht],Gt=[Q+Xt,st,ht],Wt=[Q+.31*pt,st+Et*.34,ht+Ot*.34+(ht>0?.15:-.15)],le=[Q+pt,st+Et,ht+Ot];$(Y,kt,Wt,le),$(Y,Gt,le,Wt),$(Y,kt,Gt,Wt),$(lt,kt,[Wt[0],Wt[1]+.09,Wt[2]],Wt)};for(let Q=-3;Q<=3;Q++){let st=.295*Q,ht=-1.22+st*st*.6;xt(st,5.29,ht,rt===2?.43:.2*be(Q),rt===2?-1.94+.6*Math.abs(st):-1.03+.18*be(t+Q),-.16,.26)}if(rt===1||rt===4)for(let Q of rt===1?[1,-1]:[1]){A("ball",Y,Q*.93,5.26,-.66,.51,.56,.52),A("ball",Z,Q*.96,4.99,-.76,.46,.19,.45);for(let st=-1;st<=1;st++)xt(Q*.99+st*.19,4.99,-.82,Q*(.38+st*.16),-1.71+.35*st,-.38,.33)}let vt=u?.125:c==="watch"?-.052:[.012,.083,.057,.101][o%4],gt=u||o%3===1,Dt=D.p.length;for(let Q of[-1,1]){let st=(pt,Et,Ot=0)=>[Q*pt,4.53+(Et-4.53)*(gt?1.18:h?.68:.91)+N,1.004-.5*pt*pt+Ot],ht=c==="watch"?.088:(rt%3-1)*.065;for(let pt=0;pt<6;pt++){let Et=(Xt,kt)=>st(.115+Xt*.092,4.53+ht*Xt/6+kt*.159*be(en*Xt/6),.019);Ci(D,Et(pt,-1),Et(pt+1,-1),Et(pt+1,1),Et(pt,1),"#fff9ed");let Ot=Xt=>st(.115+Xt*.092,4.558+ht*Xt/6+.19*be(en*Xt/6),.049);Ci(D,Ot(pt),Ot(pt+1),Et(pt+1,1),Et(pt,1),is)}D.tri(st(.54,4.66,.06),st(.75,4.639+ht,.04),st(.65,4.52+ht,.04),is);for(let[pt,Et,Ot,Xt,kt]of[[is,4.53,.148,.178,.059],[G,4.51,.122,.139,.083],[is,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let Gt=pt==="#ffffff"?.36-Q*.052:.36,Wt=le=>st(Gt+Ot*Oe(le*en/4),Et+Xt*be(le*en/4),kt);for(let le=0;le<8;le++)D.tri(st(Gt,Et,kt+.008),Wt(le),Wt(le+1),pt)}}let wt=D.p.length;$(P,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),$("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let Q of[-1,1])if($("#762e46",[Q*.216,4.105+vt,.928],[0,4.11,.945],[0,4.092-.33*vt,.947]),h){$("#824545",[Q*.6,4.38,.827],[Q*.81,4.42,.659],[Q*.57,4.347,.842]);for(let st=0;st<3;st++)xt(Q*(.19+.152*st),4.098,.924-st*.085,Q*.12,-.64+st*.14,-.16,.201)}else if(gt)for(let st=0;st<3;st++)A("ball","#ba604b",Q*(.32+st*.083),4.31+.027*be(st*2),.934-.037*st,.029,.024,.018);if(rt===5||rt===6||rt===3)for(let Q=-4;Q<=4;Q++){let st=Q*.348,ht=Q%2?.3:-.28,pt=(Et,Ot)=>[be(st+Et)*(1.13+.19*Ot)+.31*be(Ot*4+ht)*Ot,5.41-Ot*(rt===3?2.47:3.37)+Ot*ht,-Oe(st+Et)*(1.17+.87*Ot)-.3*Ot];for(let Et=0;Et<4;Et++){let Ot=Et*.25,Xt=Ot+.25;for(let kt of[-1,1])Ci(D,pt(0,Ot),pt(kt*.24*(1-Ot*Ot),Ot),pt(kt*.24*(1-Xt*Xt),Xt),pt(0,Xt),kt===1&&Et===1?lt:Y)}}for(let Q of[-1,1]){if(A("ball",P,Q*.96,4.44,0,.17,.26,.16),rt%2===0&&A("ball",Nn,Q*.995,4.24,.12,.083,.16,.092),$(Y,[Q*.14,4.87,.994],[Q*.6,4.98-.055*(rt%3),.835],[Q*.32,4.955,.967]),A("ball",y===1?"#9d5257":"#e98c82",Q*.61,4.275,.73,.132,.064,.053),$(Y,[Q*.66,5.36,.65],[Q*1.063,5.12,.27],[Q*.865,4.24,.59]),$(Y,[Q*.66,5.36,.65],[Q*.865,4.24,.59],[Q*.73,4.81,.76]),E){for(let st=0;st<3;st++){let ht=4.23+N+st*.26;D.tri([Q*.69,ht,.17],[Q*1.64,ht+.29+st*.21,-.36],[Q*.71,ht+.39,0],"#ff945b"),A("ball",dn,Q*.57,4.36+st*.12,.64,.057,.042,.047)}A("ball",Nn,Q*.84,4.09,0,.13,.23,.13),D.tri([0,2+N,-2.1],[Q*1.05,2.4+N,-3.18],[0,2.06+N,-2.93],P)}(V||I||w)&&A("ball",Nn,Q*.89,3.55,0,.42,.29,.51)}if(!I&&!V){vt>.08&&$("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let Q=-2;Q<=2;Q++){let st=Q*.345;xt(st,5.46,1.017-st*st*.57,rt===2?.255:-.16+.04*Q,-.53+.14*Oe(Q+rt),.066,.29)}}if(n==="plume"){for(let Q of[-1,1])for(let st=0;st<5;st++){let ht=Q*(1.4+st*.35),pt=4.6-st*.44;D.bar(st%2?dn:"#8acce9",[Q*.44,3.21,-.63],[ht,pt,-1.73],.26),D.tri([Q*.44,3.21,-.63],[ht,pt,-1.73],[ht+Q*.23,pt+.79,-1.98],dn)}A("cylinder",Nn,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let Q of[-1,1]){D.bar(Bs,[Q*.49,5,0],[Q*.91,6.92,-.14],.14),D.bar(Bs,[Q*.75,6.09,0],[Q*1.54,6.45,0],.11);for(let[st,ht]of[[.91,6.92],[1.54,6.45],[.48,5.93]])A("round",e.cold?dn:"#80bf53",Q*st,ht,0,.43,.34,.41);A("ball","#fec451",Q*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let Q=-2;Q<=2;Q++)A("cone",Q%2?"#55f1ed":"#c38bff",Q*.38,5.86-.17*Math.abs(Q),0,.34,2.1-.3*Math.abs(Q),.34);for(let Q of[-1,1])A("cliff","#6386b6",Q*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){A("round",dn,0,5.38,0,1.77,.31,1.61),A("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let Q=0;Q<8;Q++)A("ball",dn,1.37*be(Q*.785),6.16,1.22*Oe(Q*.785),.24,.17,.24)}else if(E)A("cone","#ed6345",0,5.65,0,.43,1.37,.65),A("ball",P,0,2.16,-1.38,.49,.51,1.37);else if(V||I)if(A("round",U,0,3.99,.66,.79,.62,.47),A("ball",P,0,4.26,.97,.23,.17,.19),A("cliff",I?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),A("cylinder",Nn,0,5.17,0,1.12,.15,1.08),V)for(let Q of[-1,1])A("cone",dn,Q*.85,5.83,0,.24,1.26,.24);else A("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(m)A("round",W,0,5.56,-.13,1.14,.72,1.05),A("ball",dn,0,6.22,-.13,.32,.35,.31),A("cylinder",dn,0,5.23,0,1.17,.24,1.15);else if(!s&&(d&&(x||t%2)||c==="gardener")){H([[5.14,1.02,1.01,q],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let Q=0;Q<12;Q++){let st=Q*en/6;$(T,[0,6.24,0],[2.03*be(st),5.08,2.03*Oe(st)],[2.03*be(st+.055),5.08,2.03*Oe(st+.055)])}}else if(!s&&(p||e.dry)){H([[5.08,1.11,1.09,S],[5.26,1.31,1.26,dn],[5.61,1.36,1.29,_],[6.01,1.04,1.05,dn],[6.31,0,0]],10),A("ball",b,0,5.41,1.29,.24,.27,.097);for(let Q of[-1,1])$(_,[Q*.71,5.52,-.94],[Q*1.27,5.6,-.36],[Q*1.41,3.34,-1.64])}else!s&&g?H([[5.19,1.57,1.53,q],[5.34,1.58,1.56,is],[5.36,1.18,1.16,Z],[5.62,1.17,1.16,q],[f>1?6.99:6.22,1.19,1.18,q],[f>1?7:6.23,0,0]],10):!s&&d?(A("round",Y,.03,6.22,-.41,.61,.69,.66),A("cliff",Z,0,5.94,-.41,.56,.26,.6),D.bar(Nn,[-1.25,5.73+N,-.49],[1.36,6.26+N,-.43],.066),A("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(t%2||e.dry)&&(A("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),A("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),A("cylinder",W,0,5.41,0,1.18,.16,1.18));if(!s&&(f>=2||M)&&!V&&!I){let Q=o%2?1:-1;for(let st=0;st<3;st++){let ht=Q*(.96+st*.18),pt=5.36-st*.25;A("ball",st===1?Nn:Z,ht,pt,.77,.21,.21,.19),$(Z,[ht-.2,pt,.83],[ht+.19,pt,.82],[ht+Q*(.79+.26*st),pt+1.69-st*.27,.1])}}if(s){let Q=s.style%4;for(let st=-Q-1;st<=Q+1;st++){let ht=st*.33,pt=.21,Et=(Xt,kt)=>[be(ht+Xt)*(1.15+kt*.18),5.33+N+kt,Oe(ht+Xt)*(1.14+kt*.24)],Ot=Et(.18,.68+.28*Oe(st*2)+.14*Q);D.tri(Et(-pt,0),Ot,Et(0,.23),Nn),D.tri(Et(0,.23),Ot,Et(pt,0),W)}A("round",Z,0,5.48,1.25,.14,.21,.085)}let Nt=D.p.length,yt=Nt;w&&(D.part("round",B,0,2.78,-1.46,1.06,1.08,2.43),D.part("ball",B,0,2.79,-3,1.04,1.14,1.2),D.part("cliff",k,0,3.25,-1.58,1.16,1,1.18),D.part("cylinder",Nn,0,3.49,-1.58,1.17,.12,1.18),D.bar(U,[0,3.06,-3.66],[0,1.23,-4.78],.38));let ft=Array(D.p.length).fill(0);for(let Q=Dt;Q<wt;Q+=3)ft[Q]=3,ft[Q+1]=4.54+N;function St(Q,st,ht){for(;ft.length<D.p.length;)ft.push(Q,st,ht)}for(let Q of[-1,1]){for(let kt of w?[0,-3]:[0]){let Gt=Q*(w?.64:.4*C),Wt=w?B:is,le=[Gt,F*.53,kt+.074];O(Wt,[Gt,F,kt],le,w?.35:.323,w?.24:.216),O(Wt,le,[Gt,.31,kt],w?.24:.218,.18),w||(O(Bs,[Gt,.2,kt],[Gt,.79,kt],.21,.266),D.part("ball",Z,Gt,.79,kt,.283,.082,.286)),w?D.part("ball",is,Gt,.24,kt+.1,.36,.28,.52):Bd(D,Gt,kt,is,Bs,Z),w&&D.part("ball",dn,Gt,.68,kt,.3,.32,.32),St(kt?-Q:Q,F,kt)}let st=-Q*C,ht=3.57+N,pt=L*(et?1.34:1.14),Et=[st*1.16,ht-pt*.55,-.075],Ot=[st*1.21,ht-pt,.19];D.part("ball",W,st*.84,ht-.24,0,.36,.39,.345),O(W,[st*.82,ht-.16,0],Et,.336,.224),O(q,Et,[st*1.17,ht-pt*.65,.012],.266,.267),O(Z,[st*1.17,ht-pt*.65,.012],[st*1.177,ht-pt*.7,.04],.27,.274),O(e.cold?W:P,[st*1.17,ht-pt*.68,.02],Ot,.206,.128);let Xt=e.cold?q:P;if(D.part("round",Xt,...Ot,.165,.209,.19),!R){let[kt,Gt,Wt]=Ot;O(Z,[kt,Gt+.19,Wt-.036],[kt,Gt+.26,Wt-.061],.17,.18);for(let le=0;le<4;le++){let fe=Wt-.111+.075*le;O(Xt,[kt,Gt-.09,fe],[kt+Q*.068,Gt-.288+.027*Math.abs(le-1),fe+.027],.056,.04)}}if(D.part("ball",Xt,Ot[0]+Q*.112,Ot[1]-.024,.31,.088,.123,.105),!R&&Q===1&&!s){let[kt,Gt,Wt]=Ot;if(c==="neighbor")D.part("ball",Tl[(t+e.id)%4],kt,Gt-.18,Wt+.16,.22,.23,.22),D.tri([kt,Gt-.32,Wt+.19],[kt+.32,Gt-.34,Wt+.21],[kt+.21,Gt-.51,Wt+.18],"#8bb649");else if(c==="watch"||c==="scholar")D.bar(T,[kt,Gt-.94,Wt],[kt,Gt+1.42,Wt],.057),D.part("ball",c==="watch"?"#ffcd62":S,kt,Gt+1.54,Wt,.24,.42,.24),D.part("cone",q,kt,Gt+1.98,Wt,.31,.33,.31);else if(c==="gardener"||c==="trader"){D.part("cliff","#b4703d",kt,Gt-.42,Wt+.38,.47,.58,.44);for(let le=0;le<3;le++)D.part("ball",Tl[(le+t)%4],kt+Oe(le*2)*.24,Gt-.12,Wt+.38+be(le*2)*.24,.18,.19,.18)}else c==="artisan"&&D.part("box",is,kt,Gt-.21,Wt+.27,.26,.26,.63)}St(2*Q,ht,0)}let Ct=3.77+N;for(let Q=0;Q<D.p.length;Q+=3){let st=Q>=j&&Q<Nt;if(w&&Q>=yt&&!ft[Q])continue;let ht=st?X:nt;D.p[Q]*=ht,D.p[Q+2]*=ht,D.p[Q+1]=st?ot(Ct)+.09+(D.p[Q+1]-Ct)*X:ot(D.p[Q+1]),ft[Q]&&(ft[Q+1]=st?ot(Ct)+.09+(ft[Q+1]-Ct)*X:ot(ft[Q+1]),ft[Q+2]*=ht)}let Ut=D.finish(),Pt=Ut.material.clone(),It={value:0},bt={value:0},Rt={value:0};Ut.geometry.setAttribute("hinge",new te(ft,3));let at=Pt.onBeforeCompile;Pt.onBeforeCompile=Q=>{at?.call(Pt,Q),Q.uniforms.stride=It,Q.uniforms.blink=bt,Q.uniforms.wave=Rt,Q.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
`+Q.vertexShader.replace("#include <begin_vertex>",`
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
  `)},Ut.material=Pt,Ut.castShadow=!1,z.add(Ut),z.userData.stride=It,z.userData.blink=bt,z.userData.trade=c,z.userData.gesture=Rt;let Lt=s?.88+.048*(t%4):u?.754:h?.89:.927+.038*(o%5);return z.scale.setScalar(Lt*(V?2.13:I?.69:w?1.18:1)),z}function G6(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(Ho(i)==="giant"?.5:1)))}function t2(i,t,e,n="balanced"){let s=[],r,a,o;return(l,c,h,u,f=n,d)=>{let p,g=1/0;if(c)for(let b of c.districts){if(!Uh[b.kind])continue;let M=h-c.x-b.x,R=u-c.y-b.z,w=b.kind==="capital"?255:174,E=(M*M+R*R)/(w*w);if(E>=1)continue;let I=E*(b===r?.81:1);I<g&&(g=I,p=b)}if(!p){for(let b of s)b.visible=!1;return}if(r!==p||o!==f){for(let b of s)i.remove(b),b.children[0].geometry.dispose(),b.children[0].material.dispose();r=p,o=f,a=Ho(c)==="giant",s=[]}let x=p.kind==="ward",m=p.kind==="farm",_=p.kind==="capital",T=G6(c,p),v=Oe(l*en/180),S=f==="lite"?Math.max(3,Math.ceil(T*.64)):T;for(;s.length<S;){let b=c.alien?Vd(t,s.length,c,f):kh(t,s.length,c,Ho(c),null,p,f);c.alien&&j0(b.children[0],c.alien),s.push(b),i.add(b)}for(let b=0;b<S;b++){let M=s[b],R=M.userData,w=R.trade;if(M.visible=b<2||w==="watch"||v>-.12-.085*((b+c.id)%7),!M.visible)continue;let E=w==="neighbor",I=p.kind==="town"&&b>=2&&(w==="trader"||w==="gardener"||w==="artisan"),V=x?p.end/2-3:E?28:m?44:_?94:I?9+Math.floor(b/2)*1.92:b<2?45:b<6?49:p.kind==="port"?48+b*.72:51+Math.floor(b/2)*1.67,y=!E&&(_?b%3!==0:!m&&!x&&!I&&b%2),P=V*en/4.1,U=E?8:I?7.5:w==="watch"?1.8:3.7,k=((E?2:b)*2.4+1.02+en/2)/en,B=l+k*P+Math.floor(k)*U,z=Math.floor(B/(P+U)),D=B-z*(P+U),C=z*en-en/2+Math.min(1,D/P)*en,F=Math.max(0,Math.min(1,(D-P)*3,(P+U-D)*3)),N=E?(b===2?-1:1)*(a?3.15:2.46):I?(b%2?1:-1)*(5.33+.42*F):(a?3:4)*Oe(C),L=V*be(C);if(p.kind==="town"&&b>0)for(let H=0;H<b;H++){if(!s[H].visible)continue;let $=s[H].position,et=$.x-c.x-p.x,X=$.z-c.y-p.z,K=L-(y?et:X),nt=N-(y?X:et);if(K*K+nt*nt<3.24){let ot=Math.abs(N)>4.5?-Math.sign(N):nt>=0?1:-1;N=Math.max(-5.8,Math.min(5.8,N+ot*(1.8-Math.sqrt(K*K+nt*nt))))}}let A=p.x+(y?L:N),O=p.z+(y?N:L);x&&([A,O]=p.point(V+6+L,N)),_&&(y?O+=b%3===1?-24:104:O+=43),m&&(O+=21);let W=c.alien&&b===0&&p.kind==="town";W&&(A=p.x,O=p.z+45);let q=W?0:be(5.2*l/M.scale.x+b)*(.11+.37*Math.abs(Oe(C)))*(1-F),Y=y?Math.atan2(V*Oe(C),-4*be(C)):Math.atan2(-4*be(C),V*Oe(C))+(x?Math.atan2(p.dx,p.dz):0),Z=E?-Math.sign(N)*en/2+(x?Math.atan2(p.dx,p.dz):0):I?Math.sign(N)*en/2:Y+.83;M.position.set(c.x+A,e(c,A,O)+.14,c.y+O),M.rotation.y=Y+F*Math.atan2(be(Z-Y),Oe(Z-Y)),W&&d&&d.copy(M.position),W&&(M.rotation.y=({velshari:1.13,skaari:-1.14,stone:1.04,rem:.39,thal:.23,arb:.22}[c.alien]||0)+.105*be(.68*l)),M.children[0].position.y=.075*Math.abs(q),R.stride.value=q,R.clock&&(R.clock.value=l);let G=E&&f!=="lite"&&Math.abs(be((l+3)*en/180))<.43;R.gesture.value=F*(G?.65+1.98*Math.max(0,be(2*l+b)):E?.66+.49*be(4*l+b*3):w==="artisan"?.85+.47*be(l*7):I?1.04+.26*be(l*3):.44+.16*be(l*4)),R.blink.value=Math.max(0,.95-Math.abs((l+b*1.37)%(3.36+.31*(b%5))-2.24)*11),R.move?R.move(l,5.2*l/(M.scale.z*(R.stepScale||1))+b,D>=P?0:.48*Math.hypot(Oe(C),(E||I?0:(a?3:4)/V)*be(C))):M.scale.y=M.scale.x*(1+.012*Oe(4*l+b))}}}var{sin:Vi,cos:ur,PI:Al,hypot:ka,atan2:Nh}=Math,W6=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],X6=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],q6=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),e2=i=>{let t=i.sites.find(e=>e.kind==="town");return{id:i.id,x:i.x+t.x,z:i.y+t.z}},n2=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function i2(i,t,e,n){let s=W6.map(([S,b,M,R,w,E],I)=>{let V=n[S],y=n[q6.get(S)];return{...e2(V),name:b,role:M,coat:"#"+R,hair:"#"+w,kind:E,style:I,line:X6[I],trip:y&&{away:e2(y),a:n2(V),b:n2(y)}}}),r=n[7],a={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(a);let o=new Map,l=[a];for(let S of s)S.boat||(o.set(S.id,S),S.trip&&(o.set(S.trip.away.id,S),l.push(S)));function c(S,b){if(S.boat){let U=b*.084;return{x:S.x+66*ur(U),z:S.z+36*Vi(U),yaw:Nh(-66*Vi(U),36*ur(U)),sailing:!0,to:7}}let M=S,R=(b+S.style*37)%360;if(S.trip){let{away:U,a:k,b:B}=S.trip;if(R>=90&&R<180||R>=270){let z=R<180,D=R%90/90,C=z?D:1-D;return{x:k.x+(B.x-k.x)*C,z:k.z+(B.z-k.z)*C,yaw:Nh(B.x-k.x,B.z-k.z)+(z?0:Al),sailing:!0,to:z?U.id:S.id}}R>=180&&(M=U)}let w=34+S.style%7*4,E=(b+S.style*7)%w,I=E<5,V=Math.max(0,E-5)/(w-5)*Al*2+S.style,y=1.1+S.style%4*.4,P=16+S.style%6*2;return{x:M.x+y*ur(V),z:M.z+P*Vi(V),yaw:Nh(-y*Vi(V),P*ur(V)),id:M.id,rest:I}}function h(S,b){let M=c(S,_(S,b));return(M.sailing?S.boat?"Off ":"Sailing to ":"")+n[M.to??M.id].name}let u,f,d,p,g,x,m;function _(S,b){if(S!==g||b<x||b>=x+21)return b;let M=b-x;if(M<7)return x;let R=(M-7)/14;return b-7*(1-R)*(1-R)*(1+2*R)}function T(S,b,M=!1){let R=c(S,b),{x:w,z:E,yaw:I,sailing:V}=R,y=V?56:S.kind==="giant"?18:10;return M&&(g=S,x=b),{x:w+(V?33:0),y:E+(V?y:Math.sign(ur(I)||1)*y),yaw:V?-.53:ur(I)>=0?0:Al,pitch:V?.29:S.kind==="dwarf"?.59:S.kind==="giant"?.2:.47}}function v(S,b,M,R,w){u&&(u.visible=!1);let E,I;if(b){if(E=o.get(b.id),!E||(I=c(E,_(E,S)),I.id!==b.id||ka(M-I.x,R-I.z)>173))return""}else{let y=520;for(let P of l){let U=c(P,_(P,S));if(!U.sailing)continue;let k=ka(M-U.x,R-U.z);k<y&&(y=k,I=U,E=P)}if(!E)return""}let V=!!I.sailing;if((f!==E||V!==d||m!==w)&&(u&&(i.remove(u),u.traverse(y=>{y.isMesh&&y.geometry.dispose()}),p&&p.children[0].material.dispose()),p=E.boat?null:kh(t,12+E.style,n[E.id],E.kind,E,null,w),u=V?j6(t,E.coat):p,V&&p&&(p.position.set(0,4.1,7),u.add(p)),i.add(u),f=E,d=V,m=w),u.visible=!0,u.rotation.y=I.yaw,V?(u.position.set(I.x,.35*Vi(1.55*S),I.z),u.rotation.z=.045*Vi(S*1.2)):u.position.set(I.x,e(b,I.x-b.x,I.z-b.y)+.12,I.z),p){let y=E===g&&S>=x&&S<x+7;p.userData.gesture.value=y?1.6+.46*Vi(S*6):I.rest?.47+.27*Vi(S*3+E.style):0,p.userData.stride.value=V||I.rest||y?0:.36*Vi(4.4*S)*ka(.14*Vi(I.yaw),ur(I.yaw)),p.userData.blink.value=Math.max(0,1-Math.abs((S+E.style)%4.4-1.21)*13),p.userData.move?.(S,4.4*S,V||I.rest||y?0:.36*ka(.14*Vi(I.yaw),ur(I.yaw)))}return ka(M-I.x,R-I.z)<(V?115:32)?E.name+" \xB7 "+E.role:""}return{list:s,update:v,meet:T,route:c,where:h,get current(){return f}}}function j6(i,t="#eb5943"){let e=new ne,n=new i,s="#ffc64c",r="#182843";for(let a of[-1,1]){n.part("round",r,a*4,1,0,2.2,3,15),n.part("round",s,a*4,2.5,0,2.35,1.4,15.4),n.bar(s,[a*4,3,10],[a*3,7,16],.47);for(let o=0;o<5;o++)n.part("ball","#66ddea",a*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let l=(f,d)=>[a*(.32+d*(10-7*f)),6+18*f,3-7*f+4*Vi(f*Al)*d],c=o/8,h=c+.125,u=o===0||o===7?s:o===4?r:t;n.tri(l(c,0),l(c,1),l(h,1),u),n.tri(l(h,1),l(h,0),l(c,0),u)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),e.add(n.finish()),e}function s2(){let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=rand(52433);t.fillStyle="#fff",t.fillRect(0,1008,16,16);let n=(a,o=0)=>"rgb("+a+","+(a-o)+","+(a-o*.75)+")";function s(a,o,l,c,h,u,f=!1){t.save(),t.translate(a,o),t.rotate(l);let d=(e()-.5)*h*.47;t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-h*.73,-c*.36,-h*(f?.68:.36),-c*.86,d,-c),t.bezierCurveTo(h*.57,-c*.83,h*.62,-c*.36,0,0),t.fillStyle=n(u-27),t.fill(),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(d*.32,-c*.51,d,-c),t.bezierCurveTo(h*.57,-c*.83,h*.62,-c*.36,0,0),t.fillStyle=n(u+22,f?5:0),t.fill(),t.restore()}function r(a,o,l,c,h){t.strokeStyle=n(78,14),t.lineWidth=h,t.beginPath(),t.moveTo(a,o),t.lineTo(l,c),t.stroke()}for(let a=0;a<4;a++){if(t.save(),t.translate(a%2*512,Math.floor(a/2)*512),t.beginPath(),t.rect(7,7,498,498),t.clip(),a===3){r(256,512,256,10,7);for(let h of[-1,1])for(let u=0;u<38;u++){let f=(u+e()*.48)/39,d=256,p=494-f*455,g=(46+166*Math.sin(f*3.14)**.7)*(1-.19*e()),x=(1.05-f)*-43-50*f-e()*39,m=d+g*h;t.beginPath(),t.moveTo(d,p+7),t.quadraticCurveTo(d+g*.57*h,p+x*.43,m,p+x),t.quadraticCurveTo(d+g*.56*h,p+x*.45-16,d,p-8),t.fillStyle=n(132+e()*121),t.fill()}t.restore();continue}let o=[],l=a===2,c=a===1;if(l){let h=256,u=510;for(let f=0;f<12;f++){let d=f/12,p=258+13*Math.sin(d*5),g=466-36*f;r(h,u,p,g,10-7*d),h=p,u=g;for(let x of[-1,1]){let m=194*(.7+.29*e())*(1-d**2.3),_=62*(.62+.58*e()),T=p,v=g;for(let S=1;S<=6;S++){let b=S/6,M=p+x*m*b,R=g-_*(b*.63+b*b*.37)+9*Math.sin(b*3+f);r(T,v,M,R,5-b*3);let w=Math.atan2(M-T,v-R);for(let E=0;E<12;E++){let I=e();o.push([T+(M-T)*I,v+(R-v)*I,w+(E%2?1:-1)*(.24+e()*.94),22+36*e(),5+8*e()])}T=M,v=R}}}}else{let h=[[256,511],[242,408],[267,317],[244,235],[260,149],[233,60]];for(let u=1;u<h.length;u++)r(...h[u-1],...h[u],7-u);for(let u=0;u<10;u++){let[f,d]=h[1+Math.floor(u/2)],p=(u%2?1:-1)*(1.34-.085*u+.27*(e()-.5)),g=(125+e()*91)*(u>=8?.32:1);u>7&&(d+=60);for(let x=0;x<4;x++){let m=f+Math.sin(p+x*.12)*g/4,_=d-Math.cos(p+x*.12)*g/4;r(f,d,m,_,4-x*.8);let T=p+(x%2?1:-1)*(.35+.73*e()),v=27+53*e(),S=m+Math.sin(T)*v,b=_-Math.cos(T)*v;r(m,_,S,b,2.3);for(let M=0;M<5;M++){let R=.15+M*.21;o.push([m+(S-m)*R,_+(b-_)*R,T+(M%2?1:-1)*(M===4?.07:.53+e()*.88),31+25*e(),21+15*e()])}f=m,d=_}}}o.sort((h,u)=>u[1]-h[1]);for(let[h,u,f,d,p]of o){let g=139+82*e()+26*(1-u/512);if(c&&e()<.59){let x=13+12*e();for(let m=0;m<5;m++)s(h,u,f+m*1.257,x,x*.91,g+14,!0);t.fillStyle="#ffc585",t.beginPath(),t.arc(h,u,3,0,6.29),t.fill()}else s(h,u,f,d,p,c?g-41:g)}t.restore()}return i}function Go(i,t,e,n,s,r=[0,0,0],a=1,o=0,l=null,c=!1){let{sin:h,cos:u,PI:f}=Math,d=rand(5384+n*751+o*173),p=e==="sakura"||e==="candy",g=e==="pine"||e==="snow",x=e==="cypress",m=e==="marsh",_=e==="savanna",T=e==="forest"||e==="cloudwood",v=e==="palm"||e==="canal"||e==="desert",S=e==="thorn",b=t(p?"#542c38":v?"#996344":S?"#402f4d":"#593b34"),R=(l||(v?["#134139","#25743e","#7bbf35","#d3e44d"]:p?["#9f3f62","#eb789c","#ffc8d3","#fff4de"]:e==="snow"?["#20435a","#528396","#d3edf4","#fffaff"]:g||x?["#103941","#175c50","#3c9167","#94c968"]:_?["#6d4725","#9c7d22","#deac39","#ffde76"]:e==="sky"||e==="gem"?["#243558","#267794","#46c9bf","#b6ffda"]:e==="bamboo"?["#154637","#488340","#8fbd3c","#d6ec71"]:[["#113a42","#226944","#70af38","#c8df62"],["#123d48","#257755","#52b864","#b7e36e"],["#712f29","#c25922","#ff9c28","#ffdf67"],["#123b44","#357048","#71a83b","#c7dd66"],["#193e53","#116655","#54af79","#bcdf86"]][n%5])).map(t),w=A=>(A=Math.min(2.999,Math.max(0,A)),R[A|0].clone().lerp(R[(A|0)+1],A%1)),E=(A,O,W,q)=>[A[0]+u(O)*W,A[1]+q,A[2]+h(O)*W],I=(A,O,W)=>A.map((q,Y)=>q+(O[Y]-q)*W);function V(A,O){i.push(r[0]+a*A[0],r[1]+a*A[1],r[2]+a*A[2],O)}function y(A,O,W=5){let q=H=>{let $=Math.hypot(...H)||1;return H.map(et=>et/$)},Y=([H,$,et],[X,K,nt])=>[$*nt-et*K,et*X-H*nt,H*K-$*X];if(s&&W>=5&&A.length>=5){let H=[],$=[];for(let et=1;et<A.length;et++){let X=A[et-1],K=A[et],nt=A[Math.max(0,et-2)],ot=A[Math.min(A.length-1,et+1)];H.push(X,X.map((rt,mt)=>(9*(rt+K[mt])-nt[mt]-ot[mt])/16)),$.push(O[et-1],.47*O[et-1]+.53*O[et])}A=H.concat([A.at(-1)]),O=$.concat(O.at(-1))}let Z,G=[0,0,1];for(let H=0;H<A.length;H++){let $=A[H],et=A[Math.max(0,H-1)],X=A[Math.min(H+1,A.length-1)],K=q(X.map((rt,mt)=>rt-et[mt]));Math.abs(K[2])>.94&&!H&&(G=[1,0,0]);let nt=q(Y(K,G));G=q(Y(nt,K));let ot=[];for(let rt=0;rt<W;rt++){let mt=rt*2*f/W+.039*H,ct=O[H]*(1+.103*h(rt*13.1+H*.31)),J=$.map((lt,xt)=>lt+ct*(nt[xt]*u(mt)+G[xt]*h(mt))),j=b.clone().multiplyScalar(.95+.37*u(mt+.5)+.32*h(15*rt)+.18*H/A.length);ot.push([J,j])}if(Z)for(let rt=0;rt<W;rt++){let mt=(rt+1)%W;for(let ct of[Z[rt],ot[rt],ot[mt],Z[rt],ot[mt],Z[mt]])V(...ct)}Z=ot}}function P(A,O,W,q,Y,Z,G,H,$=0,et=s?2:1){let X=$%2*.5,K=$>1?0:.5,nt;for(let ot=0;ot<=et;ot++){let rt=ot/et,mt=q*rt+G*4*rt*(1-rt),ct=E(A,O,W*rt,mt),J=[-1,1].map(j=>{let lt=Z+(rt-.4)*.83*h(O*7),xt=Y*($<2?.68+.43*h(f*rt):1);return[E(ct,O+f/2,j*xt*.5*u(lt),j*xt*.5*h(lt)),w(H+.96*rt+.13*j+.18*h(rt*f)),X+(j>0?.5:$===2?.019:0),K+rt*.5]});if(nt){let j=i.p.length/3,lt=[];for(let[xt,vt,gt,Dt]of[nt[0],J[0],nt[1],nt[1],J[0],J[1]])V(xt,vt),lt.push(gt,Dt);(i.sprays??=[]).push([j,null,lt])}nt=J}}if(c){for(let A=0;A<9;A++){let O=o+A*2.4,W=7+2*h(A*13+o),q=3+4*u(O*5),Y=E([0,0,0],O+.31,W*.52,q*.42),Z=E([0,0,0],O,W,q);y([[0,0,0],Y,Z],[.92,.51,.065],4);for(let G=0;G<7;G++)P(G%2?Y:Z,O+2.4*G,5.7,2.2+3*h(G+A),6.6,.7*u(G+A),.88,.8+.59*h(O*6+G),p?1:0)}return}let U=[0,-2,0],k=[0,.25,0];function B(A){if(s)for(let O=0;O<5;O++){let W=O*2.4+n+.52*d(),q=A*(1.48+d()*1.25);y([[0,A*(1.88+d()),0],E(k,W,A*.79,.45*A),E(k,W+.17,q*.73,-.34*A),E(k,W+.29,q,-1.3*A)],[A*.52,A*.59,A*.41,.19],5)}}if(v){let A=[2.8,15,.36];y([U,k,[-.61,3,0],[-.69,6,.32],[0,10,.68],[1.46,13,.56],A],[1.2,.97,.74,.58,.54,.45,.38],s?9:4);for(let O=0;O<15;O++){let W=O*2.4,q=10.8-3.6*(O/15)**2+h(O)*1.3;P(A,W,q,-6.4+O*.96,4.7+d(),h(O)*.42,3.1+d()*1.35,.58+O*.087,3,s?6:3)}for(let O=0;O<3;O++)i.part("ball","#986329",r[0]+(2.8+u(O*2)*.57)*a,r[1]+14.5*a,r[2]+(.36+h(O*2)*.57)*a,.54*a,.75*a,.54*a);return}if(e==="bamboo"){for(let A=0;A<5;A++){let O=A*2.4,W=E(U,O,2.1,0),q=17+h(A*7)*5,Y=E(W,O,2,q+2),Z=[W,I(W,Y,.42),I(W,Y,.76),Y];if(s)for(let G=1;G<4;G++)i.bar("#609348",...Z.slice(G-1,G+1),.26);else i.bar("#609348",W,Y,.26);for(let G=0;G<(s?10:4);G++)P(I(W,Y,.61+.37*G/(s?10:4)),O+G*2.4,4.3,1,2.7,h(G),.66,1.2,2)}return}if(g||x){let A=x?26:28;y([U,k,[.24,5,.1],[-.23,14,0],[.13,21,.2],[0,A,0]],[1.45,1.08,.86,.58,.31,.05],s?8:4),B(.93);let O=x?36:42;for(let W=0;W<O;W++){let q=(W+.4*h(W*17))/O,Y=W*2.4+n+.38*h(W*15),Z=[h(q*5)*.15,(x?3.3:6.1)+q*(A-(x?4.3:7.1)),.08],G=(x?2.85*(.8+.22*h(q*4)):7.44)*(1-.88*q**(x?4:1))*(.91+.13*h(W*17)),H=x?6.5*(1-q**4):-.41*G+2.13+.66*h(W*9),$=(e==="snow"?1.12:.37)+.85*q+.22*h(Y),et=x?.84:1;s&&W<33&&y([Z,E(Z,Y,G*.51,H*.52-.45),E(Z,Y,G*.91,H*.88)],[.23*(1-q),.13*(1-q),.035],3);for(let X of[-1,1])P(Z,Y+X*.19,G*1.19,H,G*(x?1.13:.77)+1,X*et*.59,-.38,$,2);if(s)for(let X of[-1,1])P(E(Z,Y,G*.43,H*.42-.39),Y+X*.65,G*.57,1+H*.58,G*.46+.63,X*.41,.33,$+.42,2)}return}let z=T?24:m?13:_?15:p?13:16,D=_?1.32:m?.87:1,C=n*1.34+o*.816,F=T?1.78:1.23,N=[U,k,E(k,C,.57,z*.19),E(k,C+.26,1.32,z*.37),E(k,C+1.04,1.24,z*.51),E(k,C+2.06,1.64,z*.68),E(k,C+2.35,2.25,z*.86),E(k,C+2,2.8,z)];y(N,[1.53,1.28,.94,.76,.58,.43,.26,.05].map(A=>A*F),s?13:4),B(F);let L=9;for(let A=0;A<L;A++){let O=A*2.4+C+.44*h(A*81+o),W=A/L,q=2.32+W*4.66,Y=I(N[q|0],N[(q|0)+1],q%1),Z=D*(7.8-4*W*W+2.53*h(A*3.7+C)),G=z*(_?.97:.67+.47*W)+1.29*h(A*5.4+C),H=E(Y,O-.36*u(A),Z*.14,(G-Y[1])*.33),$=E(Y,O-.28*h(A*4+1),Z*.39,(G-Y[1])*(.51+.11*h(A*4+1))),et=E(Y,O+.118*u(A*7),Z*.71,(G-Y[1])*.78),X=E(Y,O,Z,G-Y[1]),K=F*(.47-.28*W);if(y(s?[Y,H,$,et,X]:[Y,et,X],s?[K*1.07,K*.78,K*.51,K*.31,.045]:[K,K*.5,.08],s?5:3),m&&A<4){let nt=I(N[2],N[3],.17+.21*A),ot=E(k,O+.35,3.4+.84*u(A*3),-1.45),rt=E(nt,O-.21,2.9+.44*h(A*3),.26),mt=ct=>I(I(nt,rt,ct),I(rt,ot,ct),ct);y([nt,mt(.28),mt(.54),mt(.79),ot],[.64,.47,.35,.27,.15],s?5:3)}for(let nt=-1;nt<=1;nt++){if(S&&!s&&nt!==0)continue;let ot=nt===0?X:nt<0?$:et,rt=O+nt*(.84+.37*h(A*4.1))+.18*h(A),mt=(nt===0?1.57:3.31)+.69*u(10*A+nt),ct=E(ot,rt,mt,(nt===0?1.22:G-ot[1])+.75*h(O+nt)),J=E(I(ot,ct,.52),rt+1.57,.26,.22);if((s||S)&&y([ot,J,ct],[K*.33,K*.16,.012],3),S){for(let vt of[-1,1])y([J,E(ct,rt+vt,1.45,2.25)],[.14,.02],3);s&&A%2===0&&i.part("ball","#ff994f",...ct,.36,.75,.36);continue}let j=.46+.81*W+.26*u(rt)+.13*h(A*5)+ +p*.23,lt=(_?1.23:T?1.19:1)*(.95+.16*h(A*9+nt)),xt=s?6:2;for(let vt=0;vt<xt;vt++){let gt=rt+vt*2.4,Dt=h(A*1.72+nt*2.36+vt*6.91),wt=vt%3===1,Nt=lt*(wt?2.67:3.65)*(s?1:1.38),yt=(wt?2.78:.98)+Dt*1.39;P(s?vt%2?ct:J:I(ot,ct,.44),gt,Nt,yt*(_?.48:1),lt*(s?4.35:7.2),.78*u(gt*3+A),.76+.26*Dt,j+(wt?.34:0),p?1:0)}if(s&&!_){let vt=E(ct,rt+.87,1.82,1.83+h(O));y([J,vt],[.118,.012],3),P(vt,rt+.93,2.56,.37+h(A),3.02,.81,.31,j+.5,p?1:0)}if(s&&(m||p||e==="cloudwood")&&nt!==0){let vt=m?3.3:2.2,gt=E(ct,rt,1.44,-.34),Dt=E(gt,rt+.26,.75,-vt*.63);y([ct,gt,Dt],[.067,.036,.01],3);for(let wt=0;wt<2;wt++){let Nt=I(gt,Dt,wt*.88),yt=rt+(wt-.5)*1.6;P(Nt,yt,1.36,-vt*(.53+.29*u(A+wt)),1.84,.5*h(wt),.19,j-.07,p?1:0)}}}}}var Fh=new WeakMap,Y6;function Z6(){if(!ae)return new Ei(s2());let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=rand(6451);t.fillStyle="white",t.fillRect(0,448,64,64);function n(r,a,o,l,c,h){t.save(),t.translate(r,a),t.rotate(o),t.fillStyle="rgb("+h+","+h+","+h+")",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(c,-l*.32,1,-l),t.quadraticCurveTo(-c*.82,-l*.64,0,0),t.fill(),t.fillStyle="rgba(255,255,246,.45)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(c,-l*.32,1,-l),t.fill(),t.restore()}function s(){for(let r=0;r<2;r++){t.save(),t.translate(r===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip(),t.strokeStyle="rgb(70,60,52)";let a=[];for(let o=0;o<13;o++){let l=(e()-.5)*2.9,c=52+e()*52,h=128+Math.sin(l)*c,u=160-Math.cos(l)*c;t.lineWidth=2,t.beginPath(),t.moveTo(128,170),t.quadraticCurveTo(128+Math.sin(l)*c*.3,160-c*.6,h,u),t.stroke();for(let f=0;f<44;f++){let d=.25+e()*.85,p=(e()-.5)*34;a.push([128+Math.sin(l)*c*d+p*Math.cos(l),165-Math.cos(l)*c*d+p*Math.sin(l)+(e()-.5)*16,l])}}a.forEach(([o,l,c],h)=>{let u=95+Math.floor(150*h/a.length*(.55+.45*e()));if(r===1){for(let f=0;f<5;f++)n(o,l,h+f*1.257,7+e()*2,6,u+20);t.fillStyle="rgb("+u+","+(u-40)+","+(u-40)+")",t.beginPath(),t.arc(o,l,1.4,0,6.29),t.fill()}else n(o,l,c+(e()-.5)*2.6,10+e()*8,5+e()*3,u)}),t.restore()}}return s(),new Ei(i)}function zh(i){if(!Fh.has(i)){let t=i.clone();t.onBeforeCompile=e=>{i.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.x+vMapUv.y>.001)totalEmissiveRadiance+=diffuseColor.rgb*`+(ae?".05":".31")+";")},t.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",t.map=Y6??=Z6(),t.alphaTest=.39,Fh.set(i,t)}return Fh.get(i)}function r2(i){let t=new Float32Array(2*i.p.length/3);for(let[e,n,s]of i.sprays)t.set(s||[n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*e);return t}function J6(){let i=ui.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=oe.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var $6=`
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
}`;function o2(i,t,e,n,s,r){J6(),i.info.autoReset=!1;let a=new ir(1,1,Zi),o=new Ti(1,1,{depthTexture:a}),l=new sr,c=new nr,h=new ie,u=new In({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:h},dusk:n,night:s,other:r},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:$6,depthWrite:!1,depthTest:!1}),f=new Ie(new fs(2,2),u);return f.frustumCulled=!1,l.add(f),()=>{let{width:d,height:p}=i.domElement;!d||!p||((o.width!==d||o.height!==p)&&(o.setSize(d,p),h.set(1/d,1/p)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(l,c))}}function a2(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let l=0;l<12;l++){let c=(l+.36*i())*e/12,h=l%3===0?72+i()*54:19+i()*27,u=68+i()*98;for(let f=0;f<18;f++){let d=i()*2-1,p=(1-d*d)*h*(.5+.54*i()),g=14+i()*25+h*.12;r.push([c+u*d,213-p,g*1.21,g]);for(let x=0;x<3;x++)r.push([c+u*d+i()*g*1.6-g*.8,213-p-g*.74,g*.51,g*(.22+i()*.3)])}}function a(l,c,h,u,f){s.fillStyle=f;for(let d of[0,-e,e])l+d+h<0||l+d-h>e||(s.beginPath(),s.ellipse(l+d,c,h,u,-.1,0,Math.PI*2),s.fill())}for(let[l,c,h,u]of r)a(l+1,c-2,h+1,u+1,"#ffff00");for(let[l,c,h,u]of r)a(l,c,h,u,"#ff0000");for(let[l,c,h,u]of r)a(l-4,c+6,h*.96,u*.91,"#db0000");for(let[l,c,h,u]of r)a(l-8,c+15,h*.94,u*.86,"#9b0000");for(let[l,c,h,u]of r)a(l-9,c+21,h*.88,u*.83,"#400000");for(let l=0;l<170;l++)a(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new Ei(t);return o.wrapS=ki,{value:o}}function c2({watch:i,focus:t,wind:e,grain:n,blankRoad:s}){return{built:(c=!1)=>h=>{h.uniforms.guard=i,h.uniforms.focus=t,h.uniforms.brushMap=n,h.uniforms.clock=e,Ua(h),h.vertexShader=`attribute float mat; varying float stuff; varying vec3 surface,own;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;own=position;stuff=mat;`),h.fragmentShader="const bool SOLID="+c+`;
`+Vo+`uniform sampler2D brushMap; uniform float clock; uniform vec3 guard,focus; varying float stuff; varying vec3 surface,own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},cliffs:c=>{Ua(c),c.uniforms.grain=n,c.vertexShader=`varying vec3 own;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 own=position;`),c.fragmentShader=Vo+`uniform sampler2D grain; varying vec3 own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump*1.2);")},land:function(c){Ua(c),c.uniforms.grain=n,c.uniforms.routes={value:this.userData.routes||s},c.uniforms.cell={value:this.userData.cell||new ie},c.uniforms.clock=e,c.vertexShader=`varying vec3 localPos,lie; varying vec2 shore;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localPos=position; lie=normal; shore=uv;`),c.fragmentShader=Vo+`uniform sampler2D grain,routes; uniform vec2 cell; uniform float clock; varying vec3 localPos,lie; varying vec2 shore;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},greens:(c=!1)=>h=>{Ua(h),h.uniforms.breeze=e,h.uniforms.washMap=n,h.uniforms.guard=i,h.uniforms.focus=t,h.vertexShader=`attribute float mat; varying float stuff; varying vec3 foliage,own,heart,lay,trunk; varying vec3 bend; uniform float breeze;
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
 `),c&&(h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>","if(stuff>9.5&&stuff<12.5){vec4 shotTexel=texture2D(map,vMapUv);diffuseColor*=shotTexel;}")),h.fragmentShader=Vo+`uniform sampler2D washMap; varying float stuff; varying vec3 foliage,own,heart,bend,lay,trunk; uniform vec3 guard,focus;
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
  #include <opaque_fragment>`)}}}var l2=i=>i+`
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
}`,f2=i=>i+Vo+`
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
}`;var{sin:pn,cos:h2,PI:Vs}=Math,Re=(i,t,e,n=0)=>[i[0]+e*h2(t),i[1]+n,i[2]+e*pn(t)],u2=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Wo=(i,t=1)=>new Tt(i).multiplyScalar(t);function Cl(i,t,e,n,s){function r(c,h,u,f,d=13,p=null){let g=new it().subVectors(new it(...h),new it(...c)).cross(new it(...u).sub(new it(...c))).normalize(),x=0;for(let m of[c,h,u])i.push(...m),t.push(g.x,g.y,g.z),p?n.push(...p[x++]):n.push(0,0),e.push(f.r,f.g,f.b),s.push(d)}function a(c,h,u,f=9,d=0){let p;c.forEach(([g,x,m,_,T=1],v)=>{let S=Array.from({length:h},(b,M)=>Re([g,x,m],M*2*Vs/h,_*(1+(M%2?d:0))));if(v)for(let b=0;b<h;b++){let M=(b+1)%h,R=Wo(u,T*(.91+.09*h2(b*2.4)));r(p[b],S[b],p[M],R,f),r(p[M],S[b],S[M],R,f)}p=S})}function o(c,h,u,f,d,p){let g=u2(c,h,.44);g[1]+=d;let x=Re(g,u,f),m=Re(g,u,-f),_=c[1]>4?13.1:13;r(c,x,h,p,_,[[0,0],[-1,.44],[0,1]]),r(c,h,m,p.clone().multiplyScalar(.78),_,[[0,0],[0,1],[1,.44]])}function l(c,h,u,f,d,p){let g=(x,m)=>Re(Re(c,h,x*u,f*x+.54*pn(Vs*x)),h+Vs/2,d*m*pn(Vs*x),-.14*Math.abs(m)*pn(Vs*x));for(let x of[-1,1]){let m=g(.38,x),_=g(.76,x),T=g(.62,0),v=g(1,0),S=[x,.38],b=[x,.76],M=[0,.62];r(c,m,T,p,13.25,[[0,0],S,M]),r(T,m,_,p,13.25,[M,S,b]),r(T,_,v,p,13.25,[M,b,[0,1]])}}return{tri:r,stem:a,blade:o,rosette:l}}function Rl(i,t,e,n){let s=[],r=[],a=[],o=[],l=[],{tri:c,stem:h,blade:u}=Cl(s,r,a,o,l),f=t*.37;if(i==="palm"){let p=2.8+1.6*pn(f),g=[0,-2,0],x=[p,19,1],m=v=>[p*v*v-.72*pn(Vs*v),19*v,v],_=[[...g,1.68]],T=e?16:4;for(let v=0;v<=T;v++){let S=v/T,b=.99-.45*S+.66*Math.exp(-14*S);e&&v&&_.push([...m(S-.012),b*1.13,.76]),_.push([...m(S),b,1+.16*pn(23*S)])}h(_,e?8:5,"#937252");for(let v=0;v<14;v++){let S=f+v*2.4,b=13.7-v*.52+pn(v*19),M=3+v*.65,R=Wo(v<3?"#887338":v<9?"#517732":"#89ab42",.85+.15*pn(v)),w=I=>Re(x,S+I*.14,b*I,M*I+14*I*(1-I)-9*I*I),E=e?10:4;for(let I=0;I<E;I++){let V=I/E,y=w(V),P=w((I+1)/E);for(let U of[-1,1]){let k=U*(.35+1.7*pn((V+.07)*Vs))*(1-.25*V),B=(C,F)=>Re(w(C),S+Vs/2,F,-Math.abs(F)*.29),z=B(V,k*.64),D=B((I+1)/E,I===E-1?0:k*.64);if(c(y,z,P,R),c(z,D,P,R),e){let C=B(Math.min(1,V+.16),k*1.38);C[1]-=.6+.42*pn(v*7+I),c(y,P,C,R.clone().multiplyScalar(.83+.22*pn(I*17+v)))}}}}if(e)for(let v=0;v<6;v++){let[S,b,M]=Re(x,v*2.4,.84,-1.5+.39*pn(v));h([[S,b-.72,M,.12],[S,b,M,.61],[S,b+.82,M,.23]],6,"#8a7034",13)}}else if(i==="bamboo")for(let p=0;p<(e?6:4);p++){let g=f+p*2.4,x=19+5*pn(p*7+f),m=T=>Re([0,T*x,0],g,2.2+T*T*(1.6+pn(p))),_=[[...m(-.1),.38]];for(let T=1;T<=10;T++){let v=T*.1,S=.36-.2*v;e&&_.push([...m(v-.009),S*1.28,1.58]),(e||T===5||T===10)&&_.push([...m(v),S,.82])}h(_,e?6:4,p%2?"#83924a":"#566e34",13);for(let T=0;T<(e?9:6);T++){let v=1-T*.067,S=g+2.4*T,b=m(v),M=Re(b,S,3.7+pn(T),1.72);c(Re(b,S+1.57,.14),b,M,Wo("#606b30"));for(let R=0;R<(e?10:4);R++){let w=S+(R%2?1:-1)*(.53+pn(R)*.33),E=u2(b,M,.21+.077*R);u(E,Re(E,w,2.4+pn(R+T),.35+pn(R*5)),w+1.57,e?.22:.41,.53,Wo(R%3?"#678935":"#95ad4b"))}}}else if(i==="cactus"){let p="#487953";for(let g=0;g<4;g++){let x=f+g*2.4,m=g?7+g*1.9:16,_=g?.83:1.38,[T,,v]=Re([0,0,0],x,g?3.8:0),S=g?[[0,m-6,0,.48],[T*.85,m-5,v*.85,_]]:[[0,-2,0,_]];if(S.push([T,m-3.6,v,_],[T,m,v,_*.91],[T,m+.74*_,v,.56*_],[T,m+_,v,.01]),h(S,e?20:8,p,13,.18),e)for(let b=0;b<6;b++)u([T,m+_,v],Re([T,m+_,v],b,.55,.4),b+1.57,.23,.12,Wo("#ee8667"))}}else if(i==="spore"){let p=["#ad4536","#754579","#d68841","#b64d65","#557193"][n];for(let g=0;g<(e?4:1);g++){let x=g?.19+.08*pn(g):1,[m,,_]=Re([0,0,0],f+g*2.4,g?5:0),T=([v,S,b])=>[m+x*.92*pn(v*.16),x*v,_,x*S,b];if(h([[-3,2.6],[1,2.1],[7,1.24],[11,2.22],[13,1.63]].map(T),e?10:6,"#dbc49c",13),h([[11.4,1.4,.6],[12,6.4],[12.8,8.1]].map(T),e?20:9,"#e5c79e",13),h([[12.8,8.1,.63],[14,7.8],[16.3,6.3],[17.8,3.3],[18.1,.01]].map(T),e?20:9,p,13),e)for(let v=0;v<36;v++){let S=v*Vs/18;c(Re(T([12.77]),S,8*x),Re(T([11.4]),S,1.6*x),Re(T([12.77]),S+.06,8*x),Wo("#936043"))}}}else return null;for(let p=0;p<l.length;p++)l[p]===13&&(l[p]=12.75);let d=new ze;for(let[p,g,x]of[["position",s,3],["normal",r,3],["color",a,3],["uv",o,2],["mat",l,1]])d.setAttribute(p,new te(g,x));return d.userData.solidPlant=!0,d}var Na=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(t){this.m_w=123456789+t&this.mask,this.m_z=987654321-t&this.mask}random(t=1,e=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(t-e)*n+e}};var Xo=class{constructor(t=new it,e=new rn,n=0,s=0,r=0,a=0,o=0){this.origin=t.clone(),this.orientation=e.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=a,this.segmentCount=o}};var Fa={Single:"single",Double:"double"},qo={Deciduous:"deciduous",Evergreen:"evergreen"};var za=class{constructor(){this.seed=0,this.type=qo.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:Fa.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(t,e=this){for(let n in t)if(t.hasOwnProperty(n)&&e.hasOwnProperty(n)){let s=t[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,e[n]):e[n]=s}}};var Pl=class extends ne{constructor(t){super(),this.name="Trellis",this.options=t,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let t=this.options;this.dispose(),this.material=new kr({color:t.color,roughness:.8}),this.hCylinderGeo=new Rs(t.cylinderRadius,t.cylinderRadius,t.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new Rs(t.cylinderRadius,t.cylinderRadius,t.height,8);let e=Math.floor(t.height/t.spacing)+1;for(let s=0;s<e;s++){let r=s*t.spacing,a=new Ie(this.hCylinderGeo,this.material);a.position.set(t.position.x,t.position.y+r,t.position.z),this.add(a)}let n=Math.floor(t.width/t.spacing)+1;for(let s=0;s<n;s++){let r=-t.width/2+s*t.spacing,a=new Ie(this.vCylinderGeo,this.material);a.position.set(t.position.x+r,t.position.y+t.height/2,t.position.z),this.add(a)}}getNearestPoint(t){let e=this.options,n=e.position.x,s=e.position.y,r=e.position.z,a=n-e.width/2,o=n+e.width/2,l=s,c=s+e.height,h=Math.max(a,Math.min(o,t.x)),u=Math.max(l,Math.min(c,t.y)),f=Math.round((u-l)/e.spacing)*e.spacing+l,d=Math.max(l,Math.min(c,f)),p=Math.round((h-a)/e.spacing)*e.spacing+a,g=Math.max(a,Math.min(o,p)),x=new it(h,d,r),m=new it(g,u,r),_=t.distanceTo(x),T=t.distanceTo(m);return _<T?x:m}dispose(){this.children.forEach(t=>{t.geometry&&(t.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var Il=class i extends ne{rng;options;branchQueue=[];constructor(t=new za){super(),this.name="Tree",this.branchesMesh=new Ie,this.leavesMesh=new Ie,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=t}update(t){let e=this.leavesMesh.material.userData.shader;e&&(e.uniforms.uTime.value=t)}loadPreset(t){throw Error("Presets are not bundled")}loadFromJson(t){this.options.copy(t),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:Fa.Single}}];generate(){this.#i(),this.#e();let t=this.#n();this.branches=t.branches,this.leaves=t.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(t=i.defaultLODLevels){this.#i(),this.#e();let e=this.#r(),n=this.#o();this.lod=new zc,this.lod.name="TreeLOD",[...t].sort((r,a)=>(r.distance??0)-(a.distance??0)).forEach((r,a)=>{let o=this.#n(r.detail??{}),l,c;a===0?(this.branches=o.branches,this.leaves=o.leaves,l=this.branchesMesh,c=this.leavesMesh,l.geometry.dispose(),l.material.dispose(),c.geometry.dispose(),c.material.dispose()):(l=new Ie,c=new Ie),l.geometry=this.#t(o.branches),l.material=e,c.geometry=this.#t(o.leaves),c.material=n;for(let u of[l,c])u.castShadow=!0,u.receiveShadow=!0;let h=new ne;h.add(l,c),this.lod.addLevel(h,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(t={}){this.skeleton||this.#e();let e=this.#n(t);return{branches:this.#t(e.branches),leaves:this.#t(e.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(t=>{for(let e of t.object.children)e===this.branchesMesh||e===this.leavesMesh||e.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#e(){for(this.skeleton={branches:[],leaves:[]},this.rng=new Na(this.options.seed),this.branchQueue.push(new Xo(new it,new rn,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let t=this.branchQueue.shift();this.#a(t)}}#n(t={}){let e=Math.max(1,Math.floor(t.sectionStride??1)),n=t.segmentFactor??1,s=Math.max(1,Math.floor(t.leafStride??1)),r=t.leafScale??1,a=t.billboard??this.options.leaves.billboard,o={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},l={verts:[],normals:[],indices:[],uvs:[]};for(let c of this.skeleton.branches)this.#l(o,c,e,n);for(let c=0;c<this.skeleton.leaves.length;c+=s)this.#c(l,this.skeleton.leaves[c],r,a);return{branches:o,leaves:l}}#a(t){let e=t.orientation.clone(),n=t.origin.clone(),s=t.length/t.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let a=0;a<=t.sectionCount;a++){let o=t.radius;a===t.sectionCount&&t.level===this.options.branch.levels?o=.001:this.options.type===qo.Deciduous?o*=1-this.options.branch.taper[t.level]*(a/t.sectionCount):this.options.type===qo.Evergreen&&(o*=1-a/t.sectionCount),r.push({origin:n.clone(),orientation:e.clone(),radius:o}),n.add(new it(0,s,0).applyEuler(e));let l=Math.max(1,1/Math.sqrt(o))*this.options.branch.gnarliness[t.level];e.x+=this.rng.random(l,-l),e.z+=this.rng.random(l,-l);let c=new ye().setFromEuler(e),h=new ye().setFromAxisAngle(new it(0,1,0),this.options.branch.twist[t.level]);c.multiply(h);let u=new it(0,1,0).applyQuaternion(c),f=new it().copy(this.options.branch.force.direction).normalize(),d=new it().crossVectors(u,f),p=d.length();if(p>1e-6){d.divideScalar(p);let g=Math.atan2(p,u.dot(f)),x=this.options.branch.force.strength/o,m=Math.max(-g,Math.min(g,x));c.premultiply(new ye().setFromAxisAngle(d,m))}if(this.options.trellis.enabled){let g=this.calculateTrellisForce(n,o);if(g){let x=new ye().setFromUnitVectors(new it(0,1,0),g.direction);c.rotateTowards(x,g.strength)}}e.setFromQuaternion(c)}if(this.skeleton.branches.push({sections:r,segmentCount:t.segmentCount,baseRadius:t.radius}),this.options.type==="deciduous"){let a=r[r.length-1];t.level<this.options.branch.levels?this.branchQueue.push(new Xo(a.origin,a.orientation,this.options.branch.length[t.level+1],a.radius,t.level+1,t.sectionCount,t.segmentCount)):this.#s(a.origin,a.orientation)}t.level===this.options.branch.levels?this.generateLeaves(r):t.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[t.level],t.level+1,r)}generateChildBranches(t,e,n){let s=this.rng.random(),r=this.options.branch.start[e],a=(1-r)/t,o=this.shuffledIndices(t);for(let l=0;l<t;l++){let c=r+(l+this.rng.random())*a,h=Math.floor(c*(n.length-1)),u,f;u=n[h],h===n.length-1?f=u:f=n[h+1];let d=(c-h/(n.length-1))/(1/(n.length-1)),p=new it().lerpVectors(u.origin,f.origin,d),g=this.options.branch.radius[e]*((1-d)*u.radius+d*f.radius),x=new ye().setFromEuler(u.orientation),m=new ye().setFromEuler(f.orientation),_=new rn().setFromQuaternion(m.slerp(x,d)),T=this.rng.random(.5,-.5),v=2*Math.PI*(s+(o[l]+T)/t),S=new ye().setFromAxisAngle(new it(1,0,0),this.options.branch.angle[e]/(180/Math.PI)),b=new ye().setFromAxisAngle(new it(0,1,0),v),M=new ye().setFromEuler(_),R=new rn().setFromQuaternion(M.multiply(b.multiply(S))),w=this.options.branch.length[e]*(this.options.type===qo.Evergreen?1-c:1);this.branchQueue.push(new Xo(p,R,w,g,e,this.options.branch.sections[e],this.options.branch.segments[e]))}}generateLeaves(t){let e=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,a=this.shuffledIndices(n);for(let o=0;o<n;o++){let l=s+(o+this.rng.random())*r,c=Math.floor(l*(t.length-1)),h,u;h=t[c],c===t.length-1?u=h:u=t[c+1];let f=(l-c/(t.length-1))/(1/(t.length-1)),d=new it().lerpVectors(h.origin,u.origin,f),p=new ye().setFromEuler(h.orientation),g=new ye().setFromEuler(u.orientation),x=new rn().setFromQuaternion(g.slerp(p,f)),m=this.rng.random(.5,-.5),_=2*Math.PI*(e+(a[o]+m)/n),T=new ye().setFromAxisAngle(new it(1,0,0),this.options.leaves.angle/(180/Math.PI)),v=new ye().setFromAxisAngle(new it(0,1,0),_),S=new ye().setFromEuler(x),b=new rn().setFromQuaternion(S.multiply(v.multiply(T)));this.#s(d,b)}}#s(t,e){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:t.clone(),orientation:e.clone(),size:n})}#c(t,e,n,s){let r=t.verts.length/3,{origin:a,orientation:o}=e,l=e.size*n,c=l,h=l,u=f=>{let d=[new it(-c/2,h,0),new it(-c/2,0,0),new it(c/2,0,0),new it(c/2,h,0)].map(v=>v.applyEuler(new rn(0,f,0)).applyEuler(o).add(a));t.verts.push(d[0].x,d[0].y,d[0].z,d[1].x,d[1].y,d[1].z,d[2].x,d[2].y,d[2].z,d[3].x,d[3].y,d[3].z);let p=new it(0,0,1).applyEuler(o),g=this.options.leaves.roundedNormals,x=g?new it().copy(p).add(d[0]).sub(a).normalize():p,m=g?new it().copy(p).add(d[1]).sub(a).normalize():p,_=g?new it().copy(p).add(d[2]).sub(a).normalize():p,T=g?new it().copy(p).add(d[3]).sub(a).normalize():p;t.normals.push(x.x,x.y,x.z,m.x,m.y,m.z,_.x,_.y,_.z,T.x,T.y,T.z),t.uvs.push(0,1,0,0,1,0,1,1),t.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};u(0),s===Fa.Double&&u(Math.PI/2)}shuffledIndices(t){let e=Array.from({length:t},(n,s)=>s);for(let n=t-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}#l(t,e,n,s){let{sections:r,segmentCount:a,baseRadius:o}=e,l=Math.max(3,Math.round(a*s)),c=Math.max(1,Math.round(o*this.options.bark.textureScale.x)),h=[];for(let m=0;m<r.length;m+=n)h.push(r[m]);(r.length-1)%n!==0&&h.push(r[r.length-1]);let u=t.verts.length/3;for(let m=0;m<h.length;m++){let _=h[m],T;for(let v=0;v<l;v++){let S=2*Math.PI*v/l,b=new it(Math.cos(S),0,Math.sin(S)).multiplyScalar(_.radius).applyEuler(_.orientation).add(_.origin),M=new it(Math.cos(S),0,Math.sin(S)).applyEuler(_.orientation).normalize(),R=new ie(v/l*c,m%2===0?0:1);t.verts.push(...Object.values(b)),t.normals.push(...Object.values(M)),t.uvs.push(...Object.values(R)),v===0&&(T={vertex:b,normal:M,uv:R})}t.verts.push(...Object.values(T.vertex)),t.normals.push(...Object.values(T.normal)),t.uvs.push(c,T.uv.y)}let f,d,p,g,x=l+1;for(let m=0;m<h.length-1;m++)for(let _=0;_<l;_++)f=u+m*x+_,d=u+m*x+(_+1),p=f+x,g=d+x,t.indices.push(f,p,d,d,p,g)}#t(t){let e=new ze;return e.setAttribute("position",new cn(new Float32Array(t.verts),3)),e.setAttribute("normal",new cn(new Float32Array(t.normals),3)),e.setAttribute("uv",new cn(new Float32Array(t.uvs),2)),e.setIndex(new cn(new Uint16Array(t.indices),1)),e.computeBoundingSphere(),e}#r(){let t=new kr({name:"branches",flatShading:this.options.bark.flatShading,color:new Tt(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let e=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=ki,r.wrapT=ki,r.repeat.x=1,r.repeat.y=1/e.y,r):null;n.color&&(t.map=s(n.color)),n.ao&&(t.aoMap=s(n.ao)),n.normal&&(t.normalMap=s(n.normal)),n.roughness&&(t.roughnessMap=s(n.roughness),t.metalnessMap=t.roughnessMap)}return t}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#t(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#o(){let t=new kr({name:"leaves",map:this.options.leaves.map??null,color:new Tt(this.options.leaves.tint),side:Pn,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return t.onBeforeCompile=e=>{e.uniforms.uTime={value:0},e.uniforms.uWindStrength={value:new it(.5,0,.5)},e.uniforms.uWindFrequency={value:.5},e.uniforms.uWindScale={value:70},e.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},e.vertexShader=`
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
`+e.fragmentShader.replace("#include <normal_fragment_begin>",oe.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(t.userData,"shader",{value:e,configurable:!0,enumerable:!1})},t}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#t(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#o(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new Pl(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(t){let e=this.options.trellis,n=e.position.x,s=e.position.y,r=e.position.z,a=n-e.width/2,o=n+e.width/2,l=s,c=s+e.height,h=Math.max(a,Math.min(o,t.x)),u=Math.max(l,Math.min(c,t.y)),f=Math.round((u-l)/e.spacing)*e.spacing+l,d=Math.max(l,Math.min(c,f)),p=Math.round((h-a)/e.spacing)*e.spacing+a,g=Math.max(a,Math.min(o,p)),x=new it(h,d,r),m=new it(g,u,r),_=t.distanceTo(x),T=t.distanceTo(m);return _<T?x:m}calculateTrellisForce(t,e){let n=this.options.trellis,s=this.getNearestTrellisPoint(t),r=t.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let a=new it().subVectors(s,t).normalize(),o=1-Math.pow(r/n.force.maxDistance,n.force.falloff),l=n.force.strength*o/e;return{direction:a,strength:l}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};var{sin:Ul,cos:jo,PI:Dl}=Math,d2=(()=>{if(!ae)return null;let i=new Xn;i.colorSpace=Rn,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=wi;{let e=new Image;e.onload=()=>{i.dispose(),i.image=e,i.needsUpdate=!0},e.src="textures/foliage.webp"}let t=document.createElement("canvas");return t.width=t.height=2,i.image=t,i.needsUpdate=!0,i})(),Q6={ash:[0,1],aspen:[1,1],oak:[2,1],pine:[0,0],blossom:[1,0],grass:[2,0]},Ll=.004,Oh=(i,t,e)=>{let[n,s]=Q6[i];return[(n+Ll+t*(1-2*Ll))/3,(s+Ll+e*(1-2*Ll))/2]},K6={oak:{cell:"oak",h:20,r:1.5,kids:[7,5],ang:[58,52],len:[15,9],start:[.34,.12],gnarl:[.03,.12,.16],leaf:7.4,n:6,up:.012},ash:{cell:"ash",h:25,r:1.2,kids:[8,5],ang:[46,48],len:[13,8],start:[.3,.15],gnarl:[.02,.09,.12],leaf:7.6,n:6,up:.018},aspen:{cell:"aspen",h:24,r:1.05,kids:[8,5],ang:[50,48],len:[11,7.4],start:[.26,.12],gnarl:[.02,.08,.1],leaf:6.6,n:6,up:.016},blossom:{cell:"blossom",h:13.5,r:1.35,kids:[7,6],ang:[62,50],len:[14.5,8.6],start:[.3,.14],gnarl:[.07,.17,.2],leaf:7,n:6,up:.008},spread:{cell:"ash",h:19,r:1.4,kids:[9,6],ang:[70,46],len:[14,7.5],start:[.62,.4],gnarl:[.05,.12,.12],leaf:5.6,n:8,up:.004},column:{cell:"ash",h:30,r:.95,kids:[24,3],ang:[24,30],len:[7,3.6],start:[.1,.1],gnarl:[.01,.05,.08],leaf:5,n:4,up:.05},pine:{cell:"pine",h:34,r:1.05,kids:[46],ang:[104],len:[13.5],start:[.16],gnarl:[.015,.04],leaf:5.2,n:7,up:-.006,evergreen:!0},bare:{cell:null,h:19,r:1.7,kids:[8,5],ang:[58,54],len:[14,9],start:[.3,.1],gnarl:[.12,.28,.3],leaf:0,n:0,up:.004}};function t8(i,t){let e=K6[i],n=new Il,s=n.options,r=e.kids.length,a=(o,l)=>Object.fromEntries([0,1,2,3].map(c=>[c,o[c]??l]));return s.seed=t,s.type=e.evergreen?"evergreen":"deciduous",Object.assign(s.branch,{levels:r,angle:a([0,...e.ang],30),children:a(e.kids,0),gnarliness:a(e.gnarl,.1),length:a([e.h*(e.evergreen?1:r>1?r-1:1),...e.len],2),radius:a(e.evergreen?[e.r,.34]:[e.r,.62,.6],.6),sections:a(e.evergreen?[9,4]:[7,5,3],2),segments:a(e.evergreen?[7,3]:[8,5,3],3),start:a([0,...e.start],.1),taper:a([.62,.6,.7],.7),twist:a([],0)}),s.branch.force.direction={x:0,y:1,z:0},s.branch.force.strength=e.up,Object.assign(s.leaves,{count:e.n,start:e.evergreen?.12:.2,size:e.leaf||1,sizeVariance:.35,angle:e.evergreen?34:46,billboard:"double"}),n.createGeometry({leafStride:1e6}),[n,e]}function si(i,t,e,{tint:n="#ffffff",size:s=1,snow:r=!1,dye:a=!1,flat:o=0,marsh:l=!1}={}){let[c,h]=t8(i,t),u=c.skeleton.branches,f=u.slice();e?c.skeleton.branches=u.filter(E=>E.baseRadius>.09):c.skeleton.branches=u.filter((E,I)=>I===0||!h.cell&&E.baseRadius>.42);let{branches:d,leaves:p}=c.createGeometry(e?{leafStride:1}:{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:1.91,billboard:"single"});c.skeleton.branches=f;let g=[],x=[],m=[],_=[],T=[],v=Array.isArray(n)?new Tt().setRGB(...n):new Tt(n),S=h.h*.5,b=E=>o&&E>S?S+(E-S)*o:E,M=E=>o&&E>S?.86:1,R=new Tt(i==="bare"?"#4b4038":i==="aspen"?"#a59c8d":"#6d5a4b"),w=(E,I)=>{let V=E.attributes.position,y=E.attributes.normal,P=E.attributes.uv,U=E.index;for(let k=0;k<U.count;k++){let B=U.getX(k),z=V.getY(B);if(g.push(V.getX(B)*s*M(z),b(z)*s-1.2,V.getZ(B)*s*M(z)),T.push(y.getX(B),y.getY(B),y.getZ(B)),I){let D=(Math.imul(B>>2,2654435761)>>>0)/4294967296,C=(.81+.36*D)*(.78+.27*Math.min(1,z/h.h))*(.9+.2*P.getY(B));x.push(v.r*C,v.g*C*(r?1:.96+.08*D),v.b*C),m.push(...Oh(h.cell,P.getX(B),P.getY(B))),_.push((r?11:10)+(a?.3:0))}else x.push(R.r,R.g,R.b),m.push(0,0),_.push(vi.bark)}};if(w(d,!1),h.cell&&w(p,!0),e){let{stem:E}=Cl(g,T,x,m,_);for(let I=0;I<7;I++){let V=t+I*2.4,y=h.r*s,P=l?[[4.6,-1,.18],[3.4,2.5,.38],[1.4,4.3,.52],[0,6,.6]]:[[3.1*y,-1,.07],[1.67*y,.22,.34*y],[.62*y,1.06*y,.51*y],[.12*y,2.7*y,.33*y]];E(P.map(([U,k,B])=>[...Re([0,k,0],V,U),B]),5,R)}}return Bh(g,T,x,m,_)}function Bh(i,t,e,n,s){let r=new ze;for(let[a,o,l]of[["position",i,3],["normal",t,3],["color",e,3],["uv",n,2],["mat",s,1]])r.setAttribute(a,new te(o,l));return r.userData.photo=!0,r}function kl(i,{tint:t="#ffffff",tall:e=1,flower:n=null,dye:s=!1,habitat:r=""}={}){let a=[],o=[],l=[],c=[],h=[],u=Array.isArray(t)?new Tt().setRGB(...t):new Tt(t),f=(_,T,v,S,b,M,R,w=0,E=0)=>{let I=jo(v)*S/2,V=Ul(v)*S/2,y=[_-I,E,T-V],P=[_+I,E,T+V],U=[_-I+w,E+b,T-V],k=[_+I+w,E+b,T+V];for(let[B,z,D]of[[y,0,0],[P,1,0],[U,0,1],[U,0,1],[P,1,0],[k,1,1]])a.push(...B),o.push(0,1,0),l.push(R.r,R.g,R.b),c.push(...Oh(M,z,D)),h.push(s?12.3:12)};for(let _=0;_<6;_++){let T=(i()-.5)*7,v=(i()-.5)*7,S=(1.16+i()*1.14)*e,b=i()*Dl,M=.8+i()*.4,R=u.clone().multiplyScalar(M);f(T,v,b,2.5*e+i(),S,"grass",R,(i()-.5)*.4,-.39),f(T,v,b+1.3,2.3*e+i(),S*.92,"grass",R,(i()-.5)*.4,-.39)}let{tri:d,blade:p,rosette:g}=Cl(a,o,l,c,h),x=new Tt("#658442"),m=new Tt("#c29e5b");if(r==="bog"||r==="meadow"||r==="frost"){let _=r==="frost",T=r==="bog";for(let v=0;v<5;v++){let S=v*2.4,b=Re([0,-.25,0],S,i()*1.8),M=(1.8+i()*1.68)*(_?.38:1),R=Re(b,S,.36,M),w=T?.095:.055,E=T?x:m;p(b,R,S+1.57,.055,.12,E),p(b,Re(b,S,1.04,M*.55),S+1.57,.13,.4,E);let I=Re(R,S,-.09,-M*.24);p(I,R,S+1.57,w,.01,T?new Tt("#814726"):new Tt("#edd397"))}}else if(r==="scrub"||r==="palm"){let _=r==="scrub";for(let T=0;T<9;T++){let v=T*2.4,S=[0,-.17,0],b=.54+1.2*(T/9);g(S,v,1.76-.11*T,b,_?.17:.32,new Tt(_?"#9da772":"#69964c").multiplyScalar(.72+.5*i()))}}else if(r==="fern")for(let _=0;_<4;_++){let T=_*2.4,v=1.13+i()*1.15,S=b=>Re([0,-.18+v*b*(2.76-2.03*b),0],T,b*v);for(let b=0;b<7;b++){let M=b/7,R=S(M),w=S(M+1/7);d(R,w,Re(R,T+1.57,.035),x);for(let E of[-1,1]){let I=Re(S(M+.115),T+E*1.13,.39-.046*b,-.09);d(R,S(M+.081),I,new Tt(E<0?"#57823b":"#87a74c"),13.25,[[-1,0],[1,0],[0,1]])}}}else if(r==="bush")for(let _=0;_<9;_++){let T=_*2.4;f(1.12*jo(T),1.12*Ul(T),T+1.57,2.8,1.84+i()*1.12,_%2?"oak":"ash",new Tt("#b7cb97"),.4*jo(T),-.32)}if(n)for(let _=0;_<2;_++){let T=(i()-.5)*4,v=(i()-.5)*4,S=1.42+i()*.76,b=.16+i()*.107,M=new Tt(n),R=new Tt("#e2ae32"),w=[T,S,v];p([T-.21,-.14,v],w,_,.044,0,x),p([T-.13,S*.48,v],Re(w,_,.54,-.4),_+1.57,.15,.18,x);for(let E=0;E<6;E++){let I=E*Dl/3+_,V=Re(w,I,b*.24,.05);d(w,V,Re(w,I+Dl/3,b*.24,.05),R);let y=(z,D)=>Re(Re(w,I,b*z,b*z*(.4+.52*jo(I+_))),I+1.57,b*D),P=y(.72,-.31),U=y(.72,.31),k=y(1,.15),B=y(1,-.15);d(V,P,U,M.clone().multiplyScalar(.8)),d(P,B,k,M),d(P,k,U,M)}}return Bh(a,o,l,c,h)}function p2(i,t,e){let n=[],s=[],r=[],a=[],o=[],l=new Tt(e),c=t?210:70,h=new ye,u=new rn;for(let f=0;f<c;f++){let d=(f+.5)/c,p=1-1.72*d,g=Math.sqrt(Math.max(0,1-p*p)),x=f*2.39996,m=.62+.38*(f*7%10)/10,_=[jo(x)*g*21*m,p*19*m,Ul(x)*g*21*m],T=(t?9.5:16)*(.8+.4*(f*13%7)/7),v=new it(jo(x)*(g+.35),p*.8+.35,Ul(x)*(g+.35)).normalize();h.setFromUnitVectors(new it(0,1,0),v);let S=.7+.5*(f*11%9)/9;for(let b=0;b<2;b++){u.set(0,x+b*Dl/2,0);let M=new it(1,0,0).applyEuler(u).applyQuaternion(h).multiplyScalar(T/2),R=v.clone().multiplyScalar(T),w=(E,I)=>[_[0]+M.x*E+R.x*I,_[1]+M.y*E+R.y*I,_[2]+M.z*E+R.z*I];for(let[E,I]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])n.push(...w(E,I)),s.push(v.x,v.y,v.z),r.push(l.r*S,l.g*S,l.b*S),a.push(...Oh(i,E*.5+.5,I)),o.push(10)}}return Bh(n,s,r,a,o)}var{sin:nn,cos:ri,PI:e8,hypot:n8}=Math,i8={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function m2(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*e8/n;switch(i){case"rise":return[s*19+nn(r)*6,25+14*nn(r),7*ri(r)];case"pair":return[26*nn(r),21+5*ri(r),12*ri(r)];case"glide":return[22*nn(r*.56),23+4*nn(r),9*ri(r*.56)];case"chase":return[36*nn(t*.7-e*.53),23+8*nn(t*1.4-e*1.06),13*ri(t*.7-e*.53)];case"ring":return[25*ri(r),30+17*nn(r),5*nn(2*r)];case"spiral":return[24*ri(r),29+6*s+5*nn(r),11*nn(r)];case"sweep":return[32*nn(t*.53)+s*11,14+15*ri(t*.53)**2+3*s,s*8+8*ri(t*.53)];case"sway":return[14*nn(r),20+7*ri(2*r),8*ri(r)];case"coil":return[21*ri(r),25+13*nn(2*r),12*nn(r)];case"march":return[s*15+14*nn(t*.4),18+2*nn(r*2),s*4+6*ri(t*.4)]}}function s8(i,t){let e=new ne,n=new i,s=(...v)=>v.includes(t),r="#fff2c2",a="#ffb638",o="#193459",l="#19cfc4",c="#ff6152",h={carp:c,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],u=s("lion","wolf","stag"),f=s("finch","heron"),d=s("beetle","dragonfly","bee","moth"),p=(v,...S)=>n.part("round",v,...S),g=(v,...S)=>n.bar(v,...S),x=v=>{let S=v.finish();S.castShadow=!1,e.add(S)},m=u?1.6:f?.85:0,_=u?3:f?2.8:1.8;if(p(h,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(u||f)&&g(h,[1,0,0],[_,m,0],.68),p(h,_,m,0,f?.92:1.27,f?.93:1.23,f?.91:1.33),t==="lion"&&p("#ff792d",2,1.53,0,1.51,2,1.92),u&&p(r,_+1,m-.34,0,.77,.51,.66),f&&g(a,[_+.46,m,0],[t==="heron"?6.5:4.47,m-.14,0],.19),t==="whale"&&p(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){p("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let v=-3;v<=3;v++){let S=[v*.67,-.68,0],b=[v*.75-1,-3-nn(v),nn(v)],M=[v*.86,-6-1.6*ri(v),nn(v)];g(r,S,b,.1),g(a,b,M,.09),p(a,...M,.19,.26,.19)}}if(t==="bee")for(let v of[-1.6,-.45])p(o,v,0,0,.47,1.48,1.52);if(t==="beetle"&&g(a,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let v=0;v<11;v++){let S=(11-v)*.09;p(v%3?h:a,-2-v*.84,nn(v*.68),0,.86,S,S)}for(let v of[-1,1]){let S=v*(f?.74:1.09);if(p(o,_+.51,m+.23,S,.28,.31,.21),p(r,_+.62,m+.32,S*1.11,.085,.09,.09),u){n.part("cone",h,_,m+1,v*.8,.46,1.75,.5);for(let b of[-1,1])g(T(),[b*1.45,-.53,v*.65],[b*2.92,-1.94,v*.68],.32);t==="stag"&&bl(n,v,_,m+.73,2.61,a,r)}t==="frog"&&p(h,-1.42,.08,1.71*v,1.2,.95,1.05),d&&g(a,[_,.75,v*.54],[_+1.73,2.33,v*1.55],.09),(s("carp","whale")||f)&&(n.tri([-2,0,0],[-5.9,t==="carp"?v*2:0,t==="carp"?0:3*v],[-4,.2,v*.25],t==="carp"?c:h),g(r,[-2,0,0],[-4,.2,v*.25],.28))}function T(){return t==="wolf"?o:h}x(n);for(let v of[-1,1]){let S=new i,b=s("ray","bat","moth")?8:d||f?6.7:4;for(let M=0;M<4;M++){let R=1.85-M*1.18,w=b*(1-M*.12),E=t==="bat"?o:d?r:h,I=[R,.33,.47*v],V=[R-1.65,.2,.43*v],y=[R-(t==="dragonfly"?M:1.7),.53,w*v],P=[R-2.9,.12,(w-1.46)*v];S.tri(I,V,y,E),S.tri(V,P,y,M%2?a:r),S.bar(M%2?r:a,I,y,.075)}x(S)}return e}function g2(i,t,e){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,l,c)=>{let h=discovery(o),u=h?.site;if(!u||n8(l-o.x-u.x,c-o.y-u.z)>385){n&&r();return}let f=i8[h.formation];if(n!==h){r(),n=h;let d=s8(t,h.animal);for(let p=0;p<f;p++){let g=p?d.clone():d;g.scale.setScalar(1.38*(f===1?1.85:f===2?1.24:.93)*(h.animal==="whale"?1.37:1)),i.add(g),s.push(g)}}for(let[d,p]of s.entries()){let[g,x,m]=m2(h.formation,a,d,f),[_,,T]=m2(h.formation,a+.08,d,f),v=u.x+g,S=u.z+(o.name==="Heron Ring"?-76:76)+m;p.position.set(o.x+v,e(o,v,S)+x,o.y+S),p.rotation.set(.15*nn(a+d),Math.atan2(m-T,_-g),.09*ri(a+d),"YXZ");let b=.23+.44*nn(a*(h.animal==="whale"?1.21:3.67)+d);p.children[1].rotation.x=b,p.children[2].rotation.x=-b}}}var r8={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},Je="#201d32",sn="#fff1cb",dr="#ffb436",{sin:Te,cos:Tn,hypot:Oa,PI:ss}=Math;function Fn(i,t,e,n,s,r){let a;for(let[o,l,c,h,u,f]of e){let d=[];for(let p=0;p<n;p++){let g=2*ss*p/n,x=h*Tn(g),m=u*Te(g);d.push(t==="x"?[o,l+m,c+x]:t==="y"?[o+x,l,c+m]:[o+x,l+m,c])}if(a)for(let p=0;p<n;p++){let g=(p+1)%n,x=r&&Te((p+.5)*2*ss/n)<-.66?r:f||s;i.tri(a[p],d[p],d[g],x),i.tri(a[p],d[g],a[g],x)}a=d}}function Vh(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var o8={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function a8(i,t,e){let n=new ne,s=new i,r=[new i,new i],a=n.name=Vh(t),[o,l,c]=o8[a],h=a==="Frost owl",u=a==="Petal fox",f=a==="Dusk wyvern",d=a==="Cloud ray",p=a==="Lantern koi",g=a==="Sun scarab",x=e==="ultra",m=e==="lite",_=(R,w,E,I,V,y,P)=>s.part("ball",R,w,E,I,V,y,P),T=(R,w,E,I)=>{for(let V=1;V<w.length;V++){let[y,P]=w[V-1],[U,k]=w[V];R.tri(y,P,U,E),R.tri(P,U,k,I)}},v=h||g?.78:1,S=d?.46:g?.73:1;Fn(s,"x",[[-1.63*v,0,0,.016,.016],[-1.19*v,.02,0,.29,.34*S],[-.45*v,.09,0,.66,.63*S],[.36,.09,0,.69,.71*S],[.97,.07,0,.49,.54*S],[1.28,.03,0,.06,.08]],m?6:10,o,c);let b=h?.69:1,M=d?.09:h?.62:.4;if((h||u||f)&&(_(o,b,M,0,.76,.71,.74),_(h?dr:c,b+.61,M-.18,0,.36,.22,.32),h||_(Je,b+.93,M-.11,0,.09,.08,.13)),g){_(dr,.03,1.25,0,.57,.57,.57),_(c,.04,1.25,0,.49,.46,.59);for(let R=0;R<10;R++){let w=(I,V)=>[.03+V*Tn(I),1.25+V*Te(I),0],E=R*.2*ss;s.tri(w(E-.17,.49),w(E+.17,.49),w(E,.84),dr)}}(d||f)&&T(s,Array.from({length:7},(R,w)=>{let E=-1-w*.61,I=.48*Te(w*.84),V=.21-.028*w;return[[E,I-V,0],[E,I+V,0]]}),o,l);for(let R of[-1,1]){let w=r[+(R>0)],E=R*(h||u||f?.48:.43),I=b+(h?.42:u||f?.38:-.12),V=h?.27:g?.13:.2;if(_(c,I,M,E,V*1.4,V*1.42,V),_(Je,I+.06,M,E+R*.081,V,V*1.16,V*.81),_("#ffffff",I+.12,M+.073,E+R*(V*.66+.083),.062,.068,.059),u||h||f){let B=[b-(f?.93:.38),M+(u?1.24:.86),R*.76],z=[b+.32,M+.39,R*.18],D=[b+.24,M+.22,R*.69];s.tri(z,D,B,o),s.tri(D,B,[b-.61,M+.19,R*.16],l),s.tri([b+.32,M+.42,R*.29],[b+.27,M+.33,R*.59],[B[0]+.19,B[1]-.33,R*.63],c)}if(p||u){let B=Array.from({length:7},(z,D)=>{let C=Te(D*.61)*.74+D*.09,F=-.93-D*.38,N=R*(.16+D*.23),L=.07+Te(D*ss/6)*(u?.47:.68);return[[F,C+L,N],[F,C-L,N]]});T(s,B.slice(0,5),o,l),T(s,B.slice(4),c,l)}if(p||f||d)for(let B=0;B<(m?2:5);B++)_(B%2?dr:c,.45-B*.29,.24,R*(.66-B*.04),.083,.113,.091);if(u)for(let B of[-.67,.51])_(o,B,-.41,R*.29,.22,.31,.21),_(sn,B+.19,-.57,R*.29,.27,.16,.2);if(g)for(let B=0;B<3;B++){let z=.54-B*.46;s.tri([z,.1,R*.31],[z-.16,-.28,R*1.01],[z-.33,-.68,R*.68],dr)}let y=d?3.65:p?1.89:u?1.92:2.78,P=g?.6:h?.88:p?.59:.78,U=m?5:x?13:8,k=(B,z)=>{let D=P*(.55+.68*Te(B*ss))*(1-B*B);return[(f?.84*Te(B*ss)-B:d?.55*Te(B*ss)-B*.49:u?-.74*B:-.41*B*B)+z*D,.13+.48*Te(B*ss)+.12*z+B*B*(d?.72:.16),R*(.29+y*B)]};for(let B=0;B<U;B++){let z=B/U,D=(B+1)/U,C=k(z,1),F=k(D,1),N=k(z,-1),L=k(D,-1),A=f?o:d||u||g?l:c;w.tri(C,F,N,A),w.tri(F,N,L,l);let O=k((D+z)/2,-1);O[0]-=(h?.78:d?.19:.58)*(.58+Te(ss*z)),O[2]+=R*(h?.57:.21),w.tri(N,L,O,f?o:B%2?c:l),m||w.tri(C,F,k(D,.78),c),(x||B===3)&&w.tri(k(z,.32),k(D,.09),k(z,-.41),dr)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:d?1.14:u?1.07:.96,beat:g?11:u?6:d?1.9:f?2.7:4},n}function x2(i,t,e,n){let[s,r]=t.split(":"),a="#"+r,o=(...m)=>m.includes(s),l=new ne,c=new i,h=[new i,new i],u=(m,..._)=>c.part("ball",m,..._),f=(m,..._)=>c.part(n==="lite"?"ball":"round",m,..._),d=(...m)=>c.bar(...m);if(l.name=s,e){let m=o("ibis","crane","heron"),_=o("hornbill","macaw","puffin"),T=m?1.8:.69,v=o("glowmoth"),S=v?"#6fffe0":o("macaw","jay","roller")?"#1648a0":o("eagle","owl","pigeon")?sn:Je;Fn(c,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[T,.31,0,.17,.17]],10,a,sn),f(a,T,.31,0,.39,.36,.35),v||u(_?dr:m?"#e34928":Je,T+.44,.26,0,m||_?.57:.27,_?.29:.11,.15),u(o("macaw")?"#277fe6":a,-.96,0,0,.65,.13,.39);for(let b of[-1,1]){v&&d(Je,[T,.48,0],[1.17,.97,.42*b],.027),u(sn,T+.12,.39,.28*b,.21,.17,.09),u(Je,T+.14,.39,.34*b,.106,.124,.083),u("#ffffff",T+.18,.43,.41*b,.039,.039,.03),m&&d(Je,[-.44,0,.12*b],[-2.1,-.13,.13*b],.045);let M=h[+(b>0)],R=[.46,0,0],w=[-.75,0,0],E=[.25,.25,1.45*b],I=[-.94,.18,1.52*b],V=[-.5,.04,2.65*b];if(v){for(let y of[-1,1])M.part("round",S,y*.67,.05,b*1.16,.89,.13,y>0?1.39:1.07),M.part("ball","#155c80",y*.77,.07,b*1.58,.57,.16,.62),M.part("ball",sn,y*.75,.08,b*1.55,.34,.18,.38);continue}M.tri(R,w,E,a),M.tri(w,I,E,o("macaw")?dr:a),M.tri(E,I,V,S);for(let y=0;y<6;y++){let P=[-.16-y*.13,.21,b*1.38],U=[-.48-y*.24,.02,b*(2.84-y*.23)],k=[U[0]+.08,.12,U[2]-b*.32];M.tri(P,[P[0]+.29,.24,b*1.53],k,S),M.tri(P,k,U,y%2?S:a),M.tri(P,U,[k[0]-.31,.09,k[2]],S)}}l.scale.setScalar(o("condor","eagle","vulture")?1.33:o("robin","swallow","honeycreeper")?.64:.93)}else{let m=o("elephant","mammoth"),_=o("shellback","pangolin","monitor","tortoise","gecko"),T=o("sheep","alpaca","poodle"),v=o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),S=_?.42:v?1.93:1.29,b=S+(v?1.33:_?.14:.56),M=v?1.38:1.14,R=o("sunhare","snowhare","redpanda")?.63:m?1.52:o("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:o("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;l.scale.setScalar(R);let w=o("panda","fox","raccoon","horse","yak")?Je:a,E=o("deer","gazelle","elk","fox","cat","coyote"),I=v||o("goat","ibex","longhorn","sheep","bison","yak","muskox"),V=_?.76:1,y=_?.45:m||T?1.03:E?.66:.83,P=E||o("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),U=E?.635:.79;Fn(c,"x",[[-1.48,S,0,.01,.02],[-1.32,S+.02,0,U*.64,y*.68],[-.99,S+.05,0,U*.94,y],[-.61,S+.05,0,U*.98,y*.9],[-.28,S+.06,0,U*.91,y*.82],[.26,S-.02,0,U,y*.98],[.73,S,0,U,y*1.05],[1.13,S,0,U*.76,y*.78],[1.37,S,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,a,P?sn:null),_||Fn(c,"y",[[.69,S-y*.38,0,.58,U*.79],[.77,S+.22,0,.66,U*.91],[M-.39,S+(b-S)*.49,0,v?.51:.52,.43],[M-.22,b-.12,0,.4,.4],[M,b+.21,0,.29,.3]],10,a);let k=o("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),B=I?.34:o("cat","hare","snowhare","sunhare")?.19:.24;Fn(c,"x",[[M-.63,b,0,.025,.025],[M-.48,b+.03,0,.44,.47*V],[M-.22,b+.04,0,.62,.63*V],[M+.13,b+.02,0,.67,.68*V],[M+.37,b-.01,0,.61,.58*V],[M+.54,b-.11,0,.5,.43*V],[M+.72,b-B+.015,0,.35,.27],[M+.92,b-B,0,.26,.19,P?sn:a],[M+1,b-B,0,.02,.02,P?sn:a]],n==="lite"?8:n==="ultra"?16:12,a,P?sn:null),m||f(Je,M+.94,b-B+.085,0,.095,.103,.19);for(let z of[-1,1]){for(let F of[-1,1]){let N=h[+(z*F>0)],L=F*(_?1.02:.82),A=z*(_?.66:.39),O=_?.15:m?.32:v?.13:.2,W=m||_?.22:1,q=(Z,G,H,$)=>[L+Z*W,S*G,A,H*O,H*O*.87,$],Y=I&&!_?sn:w;Fn(N,"y",[q(0,1.19,1.06),q(F<0?-.06:0,.98,v?2.6:1.65),q(F<0?.08:-.08,.74,v?2.08:1.48),q(F<0?.12:-.06,.62,1.5),q(F<0?-.18:.03,.44,1.02),q(F<0?-.16:.02,.37,1.14,w),q(-.06,.21,.77,Y),q(-.06,.14,.9,Y),[L+.04,.16,A,m?.34:.19,m?.34:.15,Je],[L+.06,.02,A,m?.35:.22,m?.34:.17,Je],[L+.06,.015,A,.01,.01,Je]],7,a)}o("raccoon","panda","badger")&&u(Je,M+.27,b+.09,z*.49,.31,.26,.18);let D=o("fox","cat","lion","monitor","gecko")?"#ee9d2e":o("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",C=k?1.31:I?.82:1;if(f(Je,M+.43,b+.11,z*.52,.181*C,.223*C,.148),c.tri([M+.57,b+.23,z*.56],[M+.39,b+.31,z*.601],[M+.13,b+.39,z*.665],Je),c.tri([M+.31,b+.16,z*.651],[M+.41,b+.32,z*.598],[M+.13,b+.39,z*.665],Je),f(D,M+.49,b+.08,z*.599,.143*C,.168*C,.094),u(Je,M+.51,b+.12,z*.633,.095*C,.12*C,.083),u("#ffffff",M+.568,b+.183,z*.698,.062,.062,.046),u("#fff4bd",M+.45,b-.003,z*.688,.037,.035,.024),k&&(u("#ed9e83",M+.21,b-.132,z*.639,.13,.068,.049),c.tri([M+.64,b-.25,z*.46],[M+.85,b-.25,z*.33],[M+.6,b-.186,z*.48],Je)),I&&!_){let F=[M-.37,b-.01,z*.54];for(let N=0;N<(n==="ultra"?7:4);N++){let L=F[0]-.15*N,A=b-N*(b-S)*.19;c.tri([L,A+.21,z*.22],[L+.12,A-.26,z*.27],[L-.46,A-.36,z*.22],o("horse","donkey")?Je:a)}}if(!_&&!m&&(u(sn,M+.39,b-.112,z*.504,.224,.115,.122),c.tri([M+.65,b-.095,z*.525],[M+.12,b-.01,z*.627],[M+.26,b-.21,z*.638],sn)),m)u(a,.78,b,z*.62,.52,.75,.34),d(sn,[1.48,b-.28,z*.41],[2.38,b-.64,z*.52],.12),d(sn,[2.38,b-.64,z*.52],[2.67,b-.36,z*.56],.08);else if(!_)if(o("panda","redpanda","bear"))f(w,M-.17,b+.55,z*.48,.243,.294,.255),u("#945453",M-.01,b+.59,z*.55,.109,.179,.166);else if(o("deer","gazelle","elk","llama","alpaca")){let F=[M-.49,b+.84,z*1.05],N=[M-.19,b+.36,z*.29],L=[M-.15,b+.38,z*.88],A=[M-.26,b+.77,z*.63],O=[M-.54,b+.54,z*.66];c.tri(N,L,A,a),c.tri(L,A,F,a),c.tri(O,F,L,a),c.tri(O,A,F,a),c.tri([M-.14,b+.44,z*.53],[M-.15,b+.45,z*.79],[M-.38,b+.762,z*.959],"#e99583")}else if(o("fox","cat","dog","coyote","horse","donkey","hare")){let F=o("hare")?1.25:o("donkey")?.86:.62,N=[M-.19,b+.38+F*.89,z*.56],L=[M+.1,b+.46,z*.18],A=[M+.05,b+.37,z*.61],O=[M-.38,b+.36,z*.37];c.tri(L,A,N,a),c.tri(A,O,N,w),c.tri(O,L,N,a),c.tri([M+.11,b+.52,z*.27],[M+.09,b+.47,z*.54],[M-.098,b+.38+F*.69,z*.515],"#ee927e")}else u(w,M-.23,b+.48,z*.42,.24,.25,.23);if(o("deer","elk")?bl(c,z,M,b+.4,o("elk")?1.3:1,"#92613b",sn):o("longhorn","yak","muskox","bison")?Ml(c,z,M,b+.28,!1,sn,Je):o("goat","ibex","gazelle")&&d(sn,[M,b+.26,z*.36],[M-.38,b+1.38,z*.67],.12),o("gazelle","deer","longhorn","gecko","monitor","boar"))for(let F=0;F<9;F++){let N=F%2?.43:.19;u(sn,F*.205-1.02,S+y*N,z*U*(.966-.43*N*N),.115,.079,.05)}}if(m&&(d(a,[1.7,b,0],[2,.36,0],.25),d(a,[2,.36,0],[2.49,.47,0],.19)),o("deer","elk","gazelle")&&Fn(c,"x",[[-1.08,S+.34,0,.19,.22],[-1.49,S+.16,0,.24,.18],[-1.66,S-.21,0,.01,.01]],8,a,sn),o("sunhare","snowhare")){for(let z of[-1,1])u(a,M-.13,b+.97,z*.38,.25,.86,.24),u("#fba083",M+.02,b+1,z*.38,.14,.69,.15);u(sn,-1.39,S+.27,0,.49,.51,.49)}if(o("pangolin")){for(let z=-3;z<=3;z++)for(let D of[-1,0,1])c.part("cone",z%2?"#945939":"#d89349",z*.38,S+.77-D*D*.28,D*.51,.42,.82,.46);d(a,[-1,S,0],[-2.8,.38,0],.39)}if(o("glowmoth"))for(let z of[-1,1])u("#30cfbe",.22,.39,z*.87,.93,.19,.89),u("#fff68c",.28,.53,z*1.09,.34,.1,.35),d(Je,[.83,.53,0],[1.44,1.13,.45*z],.05);if(o("redpanda")){for(let z of[-1,1])u(sn,M+.21,b+.28,z*.54,.27,.18,.16);for(let z=0;z<7;z++)u(z%2?sn:a,-1.34-z*.27,S+.13*z,0,.39,.37,.37)}if(o("shellback")){u("#008377",-.15,S+.39,0,1.29,.91,.89);for(let z=-1;z<=1;z++)c.part("cone","#ffb47d",z*.5,S+1.29,0,.23,.81,.27)}if(T)for(let z=-1;z<=1;z++)u(a,z*.69,S+.43,0,.74,.76,.91);if(o("panda")){for(let z of[-1,1])for(let D of[-1,1])u(Je,.78*D,S*.73,z*.47,.39,.51,.36);Fn(c,"x",[[.34,S,0,.823,.86],[.63,S,0,.84,.93],[.94,S,0,.8,.85]],10,Je)}if(o("camel","bison","yak","muskox")&&u(a,o("camel")?-.2:.58,S+.59,0,.82,.83,.74),o("lion")){f("#84391f",.72,b,0,.51,.99,.99);for(let z=0;z<12;z++){let D=z*ss/6;c.tri([1,b+.61*Tn(D-.42),.61*Te(D-.42)],[1,b+.61*Tn(D+.42),.61*Te(D+.42)],[.48,b+1.28*Tn(D),1.28*Te(D)],z%2?"#c25a24":"#89341e")}}if(o("tortoise")){f("#754123",-.17,S+.18,0,1.28,.73,.99);for(let z of[-1,1])for(let D=-1;D<=1;D++)u("#cc943d",D*.61-.19,S+.67-.15*D*D,z*.46,.36,.18,.32)}if(o("horse","donkey")&&d(Je,[.24,S+.55,0],[1,b+.36,0],.28),o("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let z=_?.22:o("horse","donkey")?.54:S+1.02,D=[];for(let C=0;C<8;C++){let F=o("raccoon")&&C%2?Je:o("fox")&&C>3?sn:o("horse","donkey")?w:a,N=o("fox","raccoon")?.21+.21*Te(C*.6):.19,L=C===7?.012:C===6?.12:N;D.push([-1.18-C*.23,S+(z-S)*C/7-.31*Te(C*.5),.17*Te(C*.7),L,L,F])}Fn(c,"x",D,8,a)}}l.add(c.finish(),h[0].finish(),h[1].finish());let p=l.children[0].material.clone();for(let m of l.children)m.material=p;let g=new i;if(e)for(let m of[-1,1])g.tri([0,0,0],[m*.5,.13,-1.2],[m*.32,0,-3.2],"#a9ffff");else for(let m=-1;m<=1;m++){let _=m*.41;g.tri([_-.13,.12,0],[_+.13,.12,0],[_-.35,.48+.17*Tn(m*3),0],"#ffe39c"),g.part("ball","#fff3c3",_-.35,.5+.17*Tn(m*3),0,.09,.09,.09)}let x=g.finish();return x.material=x.material.clone(),x.position.y=e?0:o("monitor","tortoise","gecko")?.81:o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,l.add(x),l.userData.base=l.scale.x,l}function v2(i,t,e,n){let s,r=[],a,o=[],l,c,h;function u(g){for(let x of r){t.remove(x),x.children[3]&&(x.children[0].material.dispose(),x.children[3].material.dispose());for(let m of x.children)m.geometry.dispose()}if(s=g,a=null,o=[],r=g?r8[g.fauna||g.culture].split(" ").map((x,m)=>x2(i,x,m===2,h)):[],g){let x=g.cold?"snowhare:fff7ea":g.dry?"sunhare:f6c777":["coral","palm","canal"].includes(g.type)?"shellback:57b7af":["forest","sakura","pine"].includes(g.type)?"redpanda:de5626":["spore","crystal","sky"].includes(g.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let m of[1,.61]){let _=x2(i,x,x.startsWith("glowmoth"),h);_.userData.base*=m,r.push(_)}}g&&r.push(a8(i,g,h));for(let x of r)x.visible=!1,t.add(x)}function f(g,x,m){l=x,c=m;let _=Math.round(x/384)*384,T=Math.round(m/384)*384,v=155,S=!1;for(let w of g.districts){let E=Oa(x-w.x,m-w.z);E<v&&(_=w.x,T=w.z,v=E,S=w.kind==="town")}if(!S&&v===155&&(Oa(_-x,T-m)>155||g.sites.some(w=>Oa(_-w.x,T-w.z)<305))){a="empty",o=[];return}let b=_+","+T;if(b===a)return;a=b,o=[];let M=n.get(g)?.blocks||[];for(let w of[-1,1])for(let[E,I]of[[8,w<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let V=_+E*w,y=T+I;if(coastDistance(g,V,y)<10||M.some(([U,k,B])=>(U-V)**2+(k-y)**2<(B+5.5)**2))continue;let P=e(g,V,y);if(!(Math.abs(P-e(g,V+3,y+3))>1.7||Math.abs(P-e(g,V-3,y-3))>1.7)){o[+(w>0)]=[V,y];break}}o[2]=[_,T,S];let R=g.name.endsWith(" Ring");o[5]=R?[4,g.name==="Heron Ring"?-112:112]:[_,T+(S?31:0)];for(let[w,E]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let I=_+w,V=T+E;if(!(coastDistance(g,I,V)<17||M.some(([y,P,U])=>Oa(y-I,P-V)<U+10))&&!(Math.abs(e(g,I+5,V)-e(g,I-5,V))>3)){o[3]=[I,V],o[4]=[I+4,V+2];break}}}let d=0,p;return(g,x,m,_,T=Da,v="balanced")=>{d+=Math.min(.25,Math.max(0,g-(p??g)))*T.speed,p=g;let S=d,b=x?.culture?x:null;if((b!==s||v!==h)&&(h=v,u(b)),!b)return;let M=m-b.x,R=_-b.y;(!a||Oa(l-M,c-R)>12)&&f(b,M,R);for(let w=0;w<r.length;w++){let E=r[w],I=o[w];if(E.visible=!!I,!I)continue;let[V,y]=I,[P,U,k,B]=E.children;if(w===5){let A=S*.55,O=V+2.6*Tn(A),W=y+8*Te(A),q=Te(E.userData.beat*S),Y=e(b,O,W)+7.65+1.09*Te(2*A)+.16*q;E.position.set(b.x+O,Y,b.y+W),E.rotation.set(.19*Tn(A),Math.atan2(-8*Tn(A),-2.6*Te(A)),-.095*Te(2*A),"YXZ");let Z=q*(.31+.24*Tn(1.6*S))-.18;U.rotation.x=Z,k.rotation.x=-Z,E.scale.setScalar(E.userData.base*(1+.1*T.play));continue}let{dark:z,magic:D,play:C,power:F}=T,N=.5+.5*Te(2*S+w),L=P.material;if(L.color.setRGB(1,1,1).lerp(T.stone,F*.61),L.emissive&&L.emissive.copy(T.glow).multiplyScalar((.018+.058*N)*F),B.visible=F>.07,B.scale.setScalar(F*(.86+.17*N)),B.material.emissive&&B.material.emissive.copy(T.glow).multiplyScalar(.46+.54*N),E.scale.set(1+C*.21,1+z*.41+C*.12*Te(S*6),1+C*.21).multiplyScalar(E.userData.base),w===2||E.name==="glowmoth"){let A=S*.38+b.id+w,O=w>2?4:I[2]?6:22,W=V+O*Te(A),q=y+(w>2?4:22)*Tn(A);E.position.set(b.x+W,e(b,W,q)+(w>2?4:I[2]?10:32)+2*Te(2*A),b.y+q),E.rotation.set(.16,Math.atan2(22*Te(A),O*Tn(A)),.04*Tn(A),"YXZ"),U.rotation.x=Te(7*S)*(.44+.29*Tn(A*3)),k.rotation.x=-U.rotation.x}else{let A=S*(w?.53:.42)+(w>2?w*.3:w*ss)+b.id*.5,O=V+1.84*Te(A),W=y+2.53*Tn(A),q=Te(S*(w?6:5)+w);E.position.set(b.x+O,e(b,O,W),b.y+W),E.rotation.y=Math.atan2(2.53*Te(A),1.84*Tn(A)),E.position.y+=D*(.46+.42*Te(S*3+w))+C*Math.abs(q)*.74,P.position.y=.056*q*q,P.rotation.z=.047*Te(2*A),U.position.x=.18*q,k.position.x=-U.position.x,U.position.y=.13*Math.max(0,Tn(S*(w?6:5)+w)),k.position.y=.13*Math.max(0,-Tn(S*(w?6:5)+w))}}}}var{sin:xe,cos:ps,PI:_2,hypot:Yo,atan2:Hh}=Math,Qe="#ffbd35",Zn="#fff5cb",oi="#132039",Xr="#83ffed",y2="#a52e46",Gh={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function Nl(i){return Object.keys(Gh).find(t=>Gh[t].includes(i.id))}var c8={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function l8(i,t){let e=[];for(let[n,s]of Object.entries(c8))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let l=(25+o*37)%100,[c,h]=a.points[l],u=Yo(c,h),f=n==="mermaid"?195:390,d=a.x+c*(1+f/u),p=a.y+h*(1+f/u);if(!(t(d,p).offshore<f*.81||e.some(g=>Yo(g.x-d,g.z-p)<900))){e.push({id:r,x:d,z:p,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function rs(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function f8(i,t,e){let n=new ne,s=new i,r=(o,...l)=>s.part("round",o,...l),a=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",l=e===22?"#ecab85":"#88472e",c=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let f=0;f<5;f++)r(o,1.12+f*.33,5.28-f*.66,-.53,.66,.94,.69);s.part("cliff",c,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",Qe,0,6.63,0,1.28,.22,1.2);for(let f of[-1,1])r(oi,f*.44,5.97,1.21,.16,.232,.093),r(Zn,f*.42,6.07,1.28,.061,.061,.05),s.part("cone",Qe,f*.73,7.2,.57,.21,1.13,.23),s.bar(c,[f*.78,4.7,0],[f*1.43,3.42,.21],.31),s.bar(l,[f*1.43,3.42,.21],[f*1.56,2,.74],.24),r(Xr,f*.99,5.54,.9,.13,.3,.13);for(let f=-2;f<=2;f++)r(Qe,f*.35,4.21+.11*Math.abs(f),.84,.14,.14,.14);s.part("ball",Xr,0,7.34,.84,.35,.79,.26);for(let f=0;f<7;f++)r(f%2?c:"#36bfc7",-.32*f,2.26-.22*f,.64+f*.68,1.21-f*.12,.81-f*.06,1.04);let h=new i;for(let f of[-1,1])h.tri([-.46,0,0],[f*2.21,1,2.25],[.53,0,.33],Xr);let u=rs(n,h);u.position.set(-1.94,1,4.6),a.push(f=>u.rotation.x=xe(f*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(Qe,o*4,7.7,8.64,2.35,2.57,1.33),r(oi,o*4,7.7,9.81,.83,1.93,.61),r(Zn,o*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",o*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",y2,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let l=new i,c=o*_2/4,h=[0,-4,0];for(let f=1;f<=10;f++){let d=[0,-4+f*2.6,10*xe(f*.33)];l.bar(f%2?y2:"#882957",h,d,3.4-.3*f),l.part("ball","#fa926c",0,d[1],d[2]-3.4+.3*f,1.45-.103*f,1.3-.08*f,.55),h=d}let u=rs(n,l);u.position.set(xe(c)*12,-2,ps(c)*12),a.push(f=>u.rotation.set(.23*xe(.71*f+o),c,.32*ps(.88*f+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let l=new i,c=5.2-o*.19;l.part("round","#186875",0,0,0,c,c,4.2),l.part("ball",Xr,0,.45,0,c*1.03,c*.8,1.13),l.part("cone",Qe,0,c+.9,0,c*.4,4,c*.35);let h=rs(n,l);a.push(u=>h.position.set(4*xe(u+o*.5),13*Math.exp(-o*.3)+4.5*xe(u*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(Zn,[o*3,3,-1],[o*6,11,-7],1.12),r(Qe,o*4.1,2.24,4.48,1.7,1.4,1.2),r(oi,o*4.2,2.2,5.47,.56,1,.53),r(Zn,o*4.23,2.56,5.96,.26,.32,.19),s.bar(Qe,[o*3,-1,9],[o*12,-3,14],.39),s.bar(Qe,[o*12,-3,14],[o*16,0,11],.24);for(let l=0;l<5;l++)s.tri([o*4,2-l,3],[o*4,4-l,-3],[o*(11-l*.4),6-l*2,-5],l%2?Xr:"#0897a5");for(let l=0;l<4;l++)s.part("cone",Zn,o*4,-3,l*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(Qe,6*o,4,34,1.55,1.68,1.25),r(oi,6.5*o,4,34.4,1.03,1.39,1.12),r(Zn,7*o,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",o*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",o*23,0,16-34*l,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let l=xe(o*3)*11,c=ps(o*1.4)*11,h=22+xe(o)*4;s.bar("#815034",[l,12,c],[l+2,h,c],.83);for(let u=0;u<8;u++)s.tri([l+2,h,c],[l+2+7*ps(u*.79),h-1,c+7*xe(u*.79)],[l+2+3*ps(u*.79+.5),h+2,c+3*xe(u*.79+.5)],u%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",l=o?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],l);let c=new i,h=new i;for(let f of[-1,1]){if(s.tri([f*2,0,3],[f*(o?9:6),-.95,-4],[f*2,-1,-3],l),r(o?Xr:Qe,2.27*f,.23,6.39,.49,.55,.55),r(oi,2.4*f,.26,6.47,.41,.45,.46),r(Zn,2.66*f,.43,6.73,.115,.14,.13),o)for(let d=0;d<7;d++){let p=4-d*1.48,g=1.22+.42*xe(d*1.35),x=3.3*Math.sqrt(1-(p/9.75)**2-(g/3)**2);s.part("ball","#9fdcde",f*x,g,p,.14,.24,.46)}if(c.tri([0,0,1],o?[f*6,0,-3]:[0,f*5,-3],[0,0,-2],l),!o)for(let d=0;d<3;d++)s.bar(oi,[f*3.09,.77,d*.6+1],[f*3,-.76,d*.6+1.3],.095);if(o)for(let d=0;d<11;d++)h.part("ball","#c1faff",f*.025*d*d,1.3*d-.087*d*d,xe(d)*.49,.19+d*.026,.53,.22+d*.04)}let u=rs(n,c);if(u.position.z=-12,a.push(f=>{o?u.rotation.x=.5*xe(f):u.rotation.y=.74*xe(f*2.53)}),o){let f=rs(n,h);f.position.set(0,2.55,3),a.push(d=>f.scale.setScalar(Math.max(.001,1.74*xe(d*.79)-.72))),n.scale.setScalar(2.17)}}return rs(n,s),n.userData.tick=o=>{for(let l of a)l(o)},n}function h8(i,t){let e=new ne,n=new i,s=t==="dragon",r=t==="griffin",a=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",l=a?"#ab76e1":s?Qe:Zn,c=(p,...g)=>n.part("round",p,...g),h=s?"#f89943":r?"#ffd078":"#ffe0da";if(Fn(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,h),Fn(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),Fn(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,a?"#f7d5cc":o],[0,2.25,5.31,.62,.5,a?"#efb7bd":o],[0,2.25,5.47,.05,.03,a?"#efb7bd":o]],14,r?Zn:o),r&&(n.part("ball",Qe,0,2.57,4.61,.89,.7,1.17),n.part("cone",Qe,0,2.19,5.21,.38,1.22,.43)),a){let p=[];for(let g=0;g<=24;g++){let x=.36*(1-g/24)*(g%4===1?.79:1);p.push([0,3.84+g*.12,3.74+g*.031,x,x,g%4===1?Zn:g%4===2?"#e68532":Qe])}Fn(n,"y",p,8,Qe);for(let g of[-1,1])for(let x=0;x<6;x++){let m=3.88-x*.44,_=2.5-x*.364,T=g*(.66-.035*x);Fn(n,"z",[[0,m-.23,_+.43,.45,.38],[T,m,_,.54,.51],[T*1.36,m-.15,_-.55,.51,.45],[T*1.25,m-.57,_-1.05,.42,.34],[T*.91,m-1.06,_-1.33,.26,.26],[T*.89,m-1.4,_-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][x%3],"#6451b1")}}if(!a)for(let p=0;p<6;p++){let g=3.88-p*.58,x=2.56-p*.39,m=a?["#9f6eff","#44b9ed","#f692bb"][p%3]:s?Qe:Zn;for(let _ of[-1,1]){let T=[0,g,x],v=[_*.9,g-.42,x-.12],S=[_*(s?.15:.83),g+(s?.95:-.78),x-(s?1.37:1.83)];n.tri(T,v,S,m),n.tri(v,S,[_*.57,g-1,x+.13],a?"#7249bd":s?"#d84a2b":"#efa951")}}let u=[];for(let p of[-1,1]){if(c(oi,p*.95,3.1,3.83,.26,.37,.29),c(a?"#2094be":Qe,p*1.03,3.04,3.93,.194,.272,.211),c(oi,p*1.07,3.12,3.98,.141,.213,.17),c("#ffffff",p*1.137,3.22,4.103,.079,.093,.073),n.tri([p*.67,3.39,4.28],[p*1.21,3.41,3.61],[p*1.36,s?3.88:3.59,3.4],oi),!r){c(oi,p*.43,2.49,5.34,.092,.089,.115);for(let g=0;g<3;g++)n.part("ball",s?Qe:Xr,p*1.097,2.66+.096*g,3.38-.24*g,.073,.087,.105)}if(s){Ml(n,p,0,0,!0,Zn,Qe);for(let g=0;g<4;g++)n.tri([p*.93,3-g*.36,2.94],[p*.83,3.56-g*.36,2.16],[p*2.43,3.94-g*.69,1.48],g%2?Qe:"#e55736")}Fn(n,"y",[[p*.67,3.49,2.64,.4,.45],[p*.72,4,2.68,.39,.29],[p*.88,4.64,2.61,.22,.21],[p*.99,4.98,2.58,.01,.01]],8,s?Zn:o),n.tri([p*.56,3.94,2.98],[p*.94,3.93,2.97],[p*.942,4.78,2.75],s?oi:"#ef9a90");for(let g=0;g<2;g++){let x=new i,m=s?oi:Qe;Fn(x,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,g?-.13:.21,.51,.68],[0,-1.16,g?-.11:.33,.396,.44],[0,-1.7,g?.09:-.24,.289,.36],[0,-1.91,g?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,l],[0,-2.94,.048,.33,.33,h],[0,-3.1,.16,.392,.43,m],[0,-3.37,.24,.44,.57,m],[0,-3.38,.23,.02,.02,m]],9,o);let _=rs(e,x);_.position.set(p*.84,-.4,g?1.94:-1.96),u.push(T=>_.rotation.x=a?p*(g?1:-1)*.36*xe(T*3):.91+.12*xe(T*2+g))}if(!a){let g=new i;for(let m=0;m<9;m++){let _=M=>[p*(4+7*xe(M*.26)),1.52*xe(M*.48),3-M*.95],T=M=>[0,0,1.6-.42*M],v=_(m),S=_(m+1);g.tri(T(m),v,T(m+1),o),g.tri(T(m+1),v,S,s?"#da5242":"#90432c"),g.tri(v,[v[0]+p*1.22,v[1]-.15,v[2]-1.17],S,r?Zn:Qe);let b=[p*3.96,.49,1.17];if(r){let M=[v[0]+p*.91,v[1]-.02,v[2]-.74];g.tri(b,v,M,"#e59a46"),g.tri(b,M,S,m%2?Zn:"#ffd99a")}else g.tri(T(m),[v[0]*.72,v[1]*.72+.04,v[2]*.72],T(m+1),"#ee6d35");m%2===0&&g.bar(s?oi:Qe,T(m),v,.094)}let x=rs(e,g);x.position.y=.84,u.push(m=>x.rotation.z=p*(.22+.6*xe(m*(s?1.8:2.7))))}}let f=new i;if(a)for(let p=-1;p<=1;p++){let g=.41*p;Fn(f,"y",[[0,.78,0,.36,.43],[g,.57,-.63,.44,.49],[1.4*g,.15,-1.04,.46,.56],[1.56*g,-.74,-1.37,.46,.6],[1.45*g,-1.6,-1.41,.43,.56],[g,-2.18,-1.71,.36,.514],[g,-2.55,-2.22,.26,.33],[1.5*g,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][p+1])}else for(let p=0;p<(s?12:6);p++){let g=.85-p*(s?.052:.09);f.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][p%3]:o,0,a?-p*.51:.19*p,-p*(a?.27:.78),g,g,.98),s&&f.part("cone",Qe,0,.19*p+g,-p*.78,.47,1.42,.47)}let d=rs(e,f);return d.position.z=-2.46,rs(e,n),e.userData.tick=p=>{d.rotation.y=.36*xe(p*1.86);for(let g of u)g(p)},e}function u8(i,t){let e=[];for(let s=0;s<14;s++){let r=new ne;for(let a of[-1,1]){let o=new t;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?oi:Zn),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],oi),rs(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let l=(s+n)/34,c=Math.floor(l),h=l-c,u=xe(c*517+n)*_2,f=ps(u),d=xe(u),p=7+Math.floor(8*(.5+.499*xe(c*183+n)));for(let[g,x]of e.entries()){if(x.visible=g<p&&h<.39,!x.visible)continue;let m=(h-.19)*1570-6*g,_=(g%2?1:-1)*(3+g*3)+xe(c+n)*60;x.position.set(r+f*m-d*_,a+36+xe(g*4.2)*6+1.37*xe(s+g),o+d*m+f*_),x.rotation.y=Hh(f,d),x.children[0].rotation.z=.66*xe(s*10+g),x.children[1].rotation.z=-x.children[0].rotation.z}}}function b2(i,t,e,n,s){let r=l8(n,s),a=u8(i,t),o=new Map;function l(d,p=0){let g=d==="mermaid"?d+p:d;if(!o.has(g)){let m=d in Gh?h8(t,d):f8(t,d,p);i.add(m),o.set(g,m)}let x=o.get(g);return x.visible=!0,x}let c,h;function u(d,p){let g=Math.floor(d/1500),x=Math.floor(p/1500),m=Math.imul(g,73856093)^Math.imul(x,19349663);if(m!==c){c=m,h=null;let _=Math.abs(Math.sin(m*1e-4)*12345)%1,T=g*1500+750,v=x*1500+750;_<.36&&s(T,v).offshore>480&&!r.some(S=>Yo(T-S.x,v-S.z)<1100)&&(h={kind:_<.16?"shark":_<.26?"whale":_<.3?"kraken":_<.34?"serpent":"isleback",x:T,z:v,size:.72+Math.abs(m)%10*.074})}return r.find(_=>Yo(_.x-d,_.z-p)<580)||h}function f(d,p,g,x,m){a(d,g,x,m);for(let R of o.values())R.visible=!1;if(p?.culture){let R=Nl(p);if(!R)return;let w=p.sites.find(D=>D.kind==="town"&&Yo(D.x+p.x-g,D.z+p.y-m)<252);if(!w)return;let E=l(R),I=R==="unicorn",V=R==="dragon",y=d*(I?.39:V?.18:.26)+(I?-.71:p.id*.07),P=I?3.2:V?64:52,U=I?9:38,k=w.x+P*xe(y),B=w.z+(I?20:-22)+U*ps(y),z=I?1.04:V?2.37:1.74;E.scale.setScalar(z),E.position.set(p.x+k,e(p,k,B)+(I?3.87:V?58+6*xe(y*2):49+4*xe(y*2)),p.y+B),E.rotation.set(0,Hh(P*ps(y),-U*xe(y)),I?0:-.2,"YXZ"),E.userData.tick(d);return}if(p)return;let _=u(g,m);if(!_)return;let T=Yo(_.x-g,_.z-m);if(T>560)return;let{kind:v,size:S}=_,b=l(v,_.id),M=d*(v==="shark"?.34:.13);if(v==="mermaid")b.position.set(_.x,.19*xe(d*1.72),_.z),b.rotation.y=.25*xe(d*.71);else{let R=v==="shark"||v==="whale"||v==="serpent";b.scale.setScalar(S*(v==="whale"?2.17:1));let w=R?31*xe(M):0,E=R?12*ps(M):0;b.position.set(_.x+w,(v==="shark"?-1.45:0)+S*.92*xe(d*1.14)-Math.max(0,T-410)*.35,_.z+E),b.rotation.y=R?Hh(31*ps(M),-12*xe(M)):.29*xe(d*.44)}b.userData.tick(d)}return f.sites=r,f}var{sin:Ri,cos:os,hypot:d8,PI:M2}=Math;function w2(i,t,e){function n(_){let T=new t,v=_?"#172238":"#407599",S="#e1fdff";T.part("round",v,0,0,0,1.12,1,3),T.part("round",S,0,-.41,.55,.92,.67,2.43),_||T.part("ball",v,0,-.17,2.99,.49,.29,.86),T.part("ball",v,0,0,-2.47,.59,.48,1.85),T.tri([0,.9,.55],[0,_?3:1.87,-1.14],[0,.71,-1.28],v);for(let b of[-1,1])T.tri([0,0,-3],[b*1.74,0,-4.3],[0,0,-4.14],v),T.tri([b*.8,0,1.1],[b*2,-.65,-.67],[b*.9,-.47,-.47],v),T.part("ball",_?S:"#142336",b*.87,.16,1.77,.105,_?.27:.09,_?.53:.13);return T.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let _ of[-1,1])r.tri([0,0,.45],[_*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,_*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),l=new t;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let _ of[-1,1]){for(let T=-1;T<=1;T++)l.bar("#cd361c",[_*.42,.34,T*.24],[_*1.22,0,T*.53],.094);l.part("ball","#ff7431",_*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",_*.25,.74,.31,.11,.15,.11)}let c=l.finish();function h(_){let T=new ne,v=["#ff9930","#66edf7","#36253c"][_];for(let S of[-1,1]){let b=new t,M=[.66,.98,1.67][_];b.tri([0,0,.34],[S*M,0,.64],[S*M*.7,0,-.22],v),b.tri([0,0,.36],[S*M*.71,0,-.22],[0,0,-.62],v),b.tri([0,0,.34],[S*M,0,.64],[S*M*.92,0,.83],_===1?"#dafefe":"#372036"),b.part("ball","#272535",0,0,0,.08,.09,_===1?.81:.44),T.add(b.finish())}return T}let u=[h(0),h(1),h(2)],f=[...s,...o,c,...u];for(let _ of f)i.add(_),_.visible=!1;let d,p,g,x,m;return(_,T,v,S,b,M,R)=>{for(let z of f)z.visible=!1;if(T?.type==="ridge")return;let w=d8(v-d,S-p);if((T!==g||d===void 0||w>(T?48:168))&&(m=_,d=v,p=S,g=T,x=M),!T){if(R<220)return;let z=7*Math.max(0,1-(_-m)*2,((w||0)-96)/60),D=os(d*8e-4+p*4e-4)>.32;for(let[C,F]of o.entries()){let N=(_+d*.003+p*.005+100)%8.3-C*.107;if(N>1.28||N<0)continue;let L=23+9*N+C*.8,A=9+6*Ri(C*2.3),O=9.6*N*(1.28-N)-.37-z;F.visible=O>-.64,F.position.set(d+L*os(x)-A*Ri(x),O,p+L*Ri(x)+A*os(x)),F.rotation.set(-Math.atan2(9.6*(1.28-2*N),9),M2/2-x,0,"YXZ")}for(let C=0;C<3;C++){if(C===2?!D:C<2&&D)continue;let F=s[C],N=_*(C===2?.64:1.34)+C*.49,L=34+25*Ri(N*.51)+C*5,A=18*os(N*.51)-C*7,O=Ri(N)*(C===2?2.7:3.64)-z;O<-.95||(F.position.set(d+L*os(x)-A*Ri(x),O,p+L*Ri(x)+A*os(x)),F.rotation.set(-.55*os(N),M2/2-x+Math.atan2(18*Ri(N*.51),25*os(N*.51)),0,"YXZ"),F.visible=!0)}return}let E=d-T.x,I=p-T.y;if(coastDistance(T,E,I)<36){let z=E+5*os(_*.81),D=I+5*Ri(_*.63);coastDistance(T,z,D)>2&&!quay(T,z,D)&&!T.cold&&(c.visible=!0,c.position.set(T.x+z,e(T,z,D),T.y+D));return}if(T.cold)return;let y=b>.47?2:T.wet?1:0,P=_*(y===2?1.28:.71),U=u[y],k=E+10*Ri(P),B=I+7*os(P*.71);U.position.set(T.x+k,e(T,k,B)+(y===2?11:2.5)+Ri(P*2),T.y+B),U.visible=!0,U.rotation.y=Math.atan2(10*os(P),-4.97*Ri(P*.71)),U.children[0].rotation.z=.83*Ri(_*(y===1?36:13)),U.children[1].rotation.z=-U.children[0].rotation.z}}function S2(i,t,e,n,s,r,a,o){let{x:l,z:c}=e,h=e.kind==="capital",u=["forest","pine","snow","crystal"].includes(t.type),f=["han","edo"].includes(t.culture),d=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[p,g,x,m,_]=ns(t),T="#ffbd40",v="#774434",S="#384157",b=(U,k)=>n(l+U,c+k),M=(U,k,B,z,D,C,F)=>i.part("box",U,l+k,B,c+z,D,C,F),R=(U,k,B)=>i.blocks.push([l+U,c+k,B]),w=(U,k,B,z,D,C)=>i.part("cylinder",U,l+k,B,c+z,D,C,D);function E(U,k,B){w(v,U,k+5,B,.28,12),i.tri([l+U,k+11,c+B],[l+U+11,k+9,c+B+2],[l+U,k+5,c+B],"#e43528")}if(e.kind==="port"){a(i,t,l,c,n,s,r),r&&o(i,l,c,n,t);let U=e.shore-c,k=e.sign;M(v,0,1.85,U+26*k,14,1,100);for(let B=-24;B<76;B+=2){let z=U+k*B;if(r&&M(B%4?"#ba814c":"#cf9359",0,2.39,z+1*k,14,.12,1.92),B%12===0)for(let D of[-1,1])w(v,6.8*D,0,z,.73,8),r&&w("#f7d392",6.8*D,3.4,z,.81,.72)}for(let B of[-1,1]){let z=B*24,D=k*86,C=b(z,D);ii(i,t,l+z,C,c+D,-B*Math.PI/2,1.08,r,!1,"shed"),R(z,D,12);for(let F=0;F<4;F++){let N=B*(12+5*(F%2)),L=(101+5*Math.floor(F/2))*k;M("#ce8842",N,b(N,L)+1.8,L,4,4,4),M(v,N,b(N,L)+2,L,4.2,.5,4.2)}E(B*6,4,U+k*72)}return}if(e.kind==="farm"){let U=b(0,-45);if(ii(i,t,l,U,c-45,0,1.36,r,!1,"shed"),R(0,-45,17),t.alien){for(let k of[-39,39])for(let B of[-9,26])ii(i,t,l+k,b(k,B),c+B,-Math.sign(k)*Math.PI/2,.92,r,!1,"shed"),R(k,B,11);return}for(let k of[-1,1]){for(let B=0;B<5;B++){let z=k*(17+B*13);M(u?"#935933":"#ae733f",z,b(z,23)+.08,23,11,.3,96);for(let D=0;D<7;D++){let C=D*14-20,F=b(z,C);if(w(v,z,F+3,C,.85,8),i.part(u?"cone":"ball",u?"#235b49":t.dry?"#71973a":"#5f9c31",l+z,F+8,c+C,5,u?17:5,5),r&&!u)for(let N=-1;N<=1;N++)i.part("ball","#ff7531",l+z+N*2,F+7,c+C+4,.88,.88,.88)}}for(let B of[1,3])M(v,k*44,b(0,75)+B,75,68,.5,.7);for(let B=0;B<=6;B++)M(v,k*(10+B*11),b(0,75)+1.9,75,1,4,1)}return}let I=b(0,0);function V(U,k,B,z){let D=b(U,k);if(w(p,U,D+B/2-2,k,z,B+5),R(U,k,z+.7),w(g,U,D+B,k,z*1.1,3),i.part(d?"round":f?"roof":"cone",x,l+U,D+B+(d?2:z),c+k,z*1.29,z*(d?1.22:2.3),z*1.29),r)for(let C=0;C<8;C++){let F=C*Math.PI/4;i.part("box",S,l+U+Math.sin(F)*z,D+B-7,c+k+Math.cos(F)*z,1.7,6,.75,F)}E(U,D+B+z*(d?1.18:1.88),k)}let y=h?-104:-30,P=h?2.5:1.82;if(ii(i,t,l,b(0,y),c+y,0,P,r,!0),R(0,y,P*10.5),h){for(let U of[-1,1])V(U*43,y,46,11);for(let U of[-1,1]){for(let k of[-24,104]){let B=U*98;a(i,t,l+B,c+k,n,s,r),r&&o(i,l+B,c+k,n,t)}M(p,U*187,I+12,0,8,25,374),M(p,U*100,I+12,187,174,25,8),M(p,U*94,I+12,-187,188,25,8);for(let k=-180;k<=180;k+=8)if(R(U*187,k,6),R(k,-187,6),Math.abs(k)>13&&R(k,187,6),M(g,U*187,I+26,k,9,5,4),U>0)for(let B of[-187,187])M(g,k,I+26,B,4,5,9);for(let k of[-187,187])V(U*187,k,42,13);V(U*22,187,39,12)}if(r)for(let U of[-1,1]){for(let k of[4,21,23])M(g,U*105,I+k,191.1,153,k===21?.64:1.31,.94),M(g,U*191.1,I+k,0,.94,k===21?.64:1.31,362);for(let k=0;k<4;k++){let B=U*(48+k*36);M(g,B,I+10,191,4.7,26,3.5),M(x,B,I+22,191,6,1.38,4.52),M(m,B,I+16,192.95,2.76,9,.46),i.tri([l+B-1.38,I+11.5,c+193.2],[l+B,I+8.44,c+193.2],[l+B+1.38,I+11.5,c+193.2],m);for(let z of[-1,1])i.tri([l+B,I+18,c+193.4],[l+B+z,I+15,c+193.4],[l+B,I+12,c+193.4],z>0?T:_)}}M(m,0,I+24,187,33,14,10),M(T,0,I+25,192,6,7,1)}else for(let U of[-1,1])for(let k=0;k<6;k++){let B=U*26,z=k*12+6;M("#316538",B,b(B,z)+1.6,z,6,3.5,12),i.part("ball","#639642",l+B,b(B,z)+4,c+z,3,4,3)}}var{PI:mn,sin:_e,cos:zn}=Math,ms=2*mn,de="#ffbe3f",Hi="#fff2a3",On="#121733",yi="#1d4265",Wh="#f32c23",Jn="#6a3026",pr="#a1502e",Zo="#197d85",p8="#fff1c7";function vn(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function Fl(i,t,e){for(let n=0;n<8;n++){let s=n*mn/4,r=(a,o)=>t(_e(a)*e*o,zn(a)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),Hi),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),de)}}function T2(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let l=a*(o?8:4);for(let c=0;c<s.count;c++){let h=r[c*3],u=r[c*3+1],f=r[c*3+2],d=e?-h/6:(-.58-f)/3,p=_e(l-6*d)*d;e?s.setXYZ(c,h,u+.24*p,f+.73*p):s.setXYZ(c,h+.38*p,u+.23*p+(o?.7:0)*d,f)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function E2(i,t){if(i.paintedPeople)return kd();if(i.realPeople)return pd();let e=new t.Group,n=new t.Group,s=[],r=[],a=[],o=[];e.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let l=new i,c=new i,h=new i,u=new i,f="#ffb888",d="#d36b55",p="#221b38",g="#493254",x="#956080",m="#15244a",_="#147a8c",T="#40dfd3",v="#d51a40",S="#8d183e",b="#ffefd4";function M(D,C,F=10){let N=([L,A,O,W],q)=>[A*_e(q*ms/F),L,W+O*zn(q*ms/F)];for(let L=1;L<C.length;L++)for(let A=0;A<F;A++){let O=C[L-1],W=C[L];vn(D,N(O,A),N(O,A+1),N(W,A+1),N(W,A),O[4])}}function R(D,C,F,N,L){let A=D.finish();return A.position.set(F,N,L),C.add(A),A}M(l,[[2.43,0,0,0,m],[2.64,.61,.43,0,m],[3,.56,.39,0,yi],[3.27,.51,.38,0,m],[4.13,.72,.46,0,yi],[4.48,.79,.39,0,m],[4.6,.31,.27,0,f],[5,.26,.26,0]],12);for(let D of[-1,1]){l.tri([0,3.38,.45],[D*.44,4.49,.4],[0,4.5,.5],b),l.tri([0,3.38,.45],[D*.66,4.11,.3],[D*.44,4.49,.4],_),l.bar(de,[0,3.38,.46],[D*.44,4.49,.41],.034),l.part("round",_,D*.74,4.35,0,.36,.23,.38),l.part("ball",de,D*.74,4.45,.02,.35,.15,.39);for(let W=0;W<3;W++)l.part("ball",de,D*(.18+.09*W),3.49+.2*W,.425,.059,.064,.052);for(let W=-3;W<=3;W++){let q=W*.46,Y=(Z,G)=>[D*(.74+.356*zn(Z)),4.4-G,.38*_e(Z)];l.tri(Y(q-.23,0),Y(q+.23,0),Y(q,.34+.04*zn(W*mn)),W%2?de:Hi)}let C=new i,F=new i,N=new i,L=new i;M(C,[[-1.72,.168,.16,.08,On],[-1.55,.197,.19,.065,m],[-1.26,.19,.202,.034,yi],[-1.13,.207,.204,.017,m],[-.64,.263,.294,0,m],[-.23,.288,.336,0,On],[.12,.217,.22,0]]),Od(F,D,On,pr,Jn,de),M(F,[[-.64,.218,.22,0,Jn],[-.5,.256,.29,-.028,de],[-.455,.27,.3,-.029,Jn],[-.322,.286,.29,-.015,On],[-.29,.199,.185,0,m],[.084,.185,.175,0]]),F.part("box",de,D*.196,-1.251,0,.046,.122,.18);for(let W=0;W<4;W++){let q=-.62-.139*W;F.bar(pr,[D*.103,q,.19],[-D*.103,q-.117,.196],.026)}let A=R(C,e,D*.285,3.38,0);A.rotation.z=D*.034,s.push(A),a.push(R(F,A,0,-1.61,.065)),M(N,[[-1.14,.16,.181,0,yi],[-1.025,.193,.194,0,On],[-.94,.196,.208,0,yi],[-.89,.23,.23,0,m],[-.54,.211,.216,0,yi],[-.28,.279,.285,0,m],[0,.25,.25,0,m],[.16,.1,.13,0]]),M(L,[[-1.063,.127,.16,0,Jn],[-.824,.123,.153,0,de],[-.793,.14,.165,0,Zo],[-.439,.211,.203,0,de],[-.398,.22,.209,0,Jn],[-.293,.227,.224,0,m],[-.244,.174,.17,0,yi],[.097,.183,.172,0]]);for(let W=0;W<3;W++)L.part("ball",Hi,D*.18,-.467-.11*W,.042,.04,.046,.045);L.part("round",Jn,0,-1.01,0,.146,.203,.194),L.part("ball",de,D*.138,-.989,0,.042,.103,.104);for(let W=0;W<4;W++){let q=.13-.083*W;L.bar(f,[0,-1.102,q],[-D*.056,-1.303+.024*Math.abs(W-1),q+.024],.044)}L.bar(f,[-D*.076,-.953,.126],[-D*.123,-1.114,.191],.069);let O=R(N,n,D*.763,4.332,0);O.rotation.z=D*.113,r.push(O),o.push(R(L,O,0,-1.012,0))}M(l,[[2.79,.65,.48,0,S],[2.96,.662,.5,0,v],[3.15,.6,.48,0,Jn],[3.38,.6,.46,0,de],[3.42,.56,.44,0]]),l.part("box",de,.05,3.265,.5,.48,.27,.084),l.part("box",Jn,.05,3.265,.56,.31,.132,.06),l.bar(Jn,[-.57,4.41,-.39],[.52,3.15,-.41],.105),l.part("box",Jn,.55,2.99,-.39,.53,.54,.35,-.36),l.part("box",pr,.55,3.12,-.41,.56,.29,.4,-.36),l.part("ball",de,.61,3.06,-.61,.076,.08,.053),M(l,[[4.27,.49,.51,0,S],[4.47,.74,.62,0,v],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,S],[4.71,.25,.24,0]]),l.part("ball",v,.46,4.57,-.49,.3,.28,.27),l.part("ball",m,-.26,4.48,.59,.26,.245,.13),Fl(l,(D,C)=>[D-.26,C+4.48,.74],.225);let w=D=>[-.87+.96*D,2.68+1.096*D,-.565-.057*D];for(let[D,C,F,N]of[[0,1,.169,Jn],[0,.1,.192,de],[.8,.85,.19,de],[.92,1,.192,de],[1,1.11,.131,b],[1.11,1.16,.132,Hi]])l.bar(N,w(D),w(C),F);l.part("ball",v,-.435,3.16,-.725,.111,.109,.05);for(let D=0;D<16;D++){let C=D/15;l.part("ball",D%2?de:Hi,.16+.51*C,3.211-.142*_e(mn*C)+.322*C,.51-.263*C*C,.043,.038,.05)}l.part("round",T,.396,3.106,.48,.061,.116,.065);let E=R(l,n,0,0,0);M(c,[[.03,.08,.1,.36,d],[.17,.36,.36,.29,f],[.41,.638,.568,.16,f],[.8,.765,.702,.07,f],[1.19,.739,.72,.02,f],[1.5,.55,.5,0,p],[1.66,0,0,0]],16),c.part("round",p,0,.964,-.191,.84,.911,.78);let I=(D,C,F=0)=>[D,C,.783-.58*D*D+F];for(let D of[-1,1]){let L=function(A,O,W,q,Y,Z){let G=H=>F(A+zn(H)*W,O+_e(H)*q,Y);for(let H=0;H<14;H++)h.tri(F(A,O,Y+.012),G(H*ms/14),G((H+1)*ms/14),Z)};c.part("ball",f,D*.716,.61,.047,.15,.215,.15),c.part("ball",de,D*.79,.437,.12,.088,.096,.086),c.part("cliff",T,D*.79,.28,.12,.065,.21,.072);let C=(A,O,W=0)=>I(D*A,O,W),F=(A,O,W=0)=>C(A,O,W+.021),N=(A,O,W=0)=>F(.108+.417*A,.066*A-.035+(O?.145:-.117)*_e(mn*A)**.68,W);for(let A=0;A<10;A++){let O=A/10,W=(A+1)/10;vn(h,N(O,0),N(W,0),N(W,1),N(O,1),"#fff9eb");let q=Y=>{let Z=N(Y,1,.083);return Z[1]+=.022+.038*Y,Z};vn(h,N(O,1,.082),N(W,1,.082),q(W),q(O),On)}L(.301,.005,.131,.15,.016,On),L(.301,-.009,.111,.117,.032,"#007483"),L(.301,-.051,.097,.067,.048,T),L(.301,.034,.062,.094,.061,On),L(.3-D*.061,.07,.041,.045,.097,"#fffff5"),L(.348,-.063,.021,.02,.087,Hi),h.tri(F(.399,.13,.082),F(.472,.067,.08),F(.599,.142,.051),On),h.tri(F(.429,.119,.083),F(.508,.059,.081),F(.557,.179,.049),On),c.tri(C(.101,.969,.014),C(.432,1.065,.013),C(.285,.969,.025),p),c.tri(C(.285,.969,.025),C(.432,1.065,.013),C(.592,1.02,.003),p);for(let A=0;A<3;A++){let O=.38+A*.056;c.tri(C(O,.569,.01),C(O+.029,.616,.011),C(O+.045,.614,.016),"#ec917e")}}c.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],d),c.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let D=0;D<8;D++){let C=(A,O)=>I(.357*A-.174,.365+.063*(2*A-1)**2+.023*A-(1-A)*A*O,-.024),F=D/8,N=(D+1)/8;vn(c,C(F,0),C(N,0),C(N,.302),C(F,.302),"#7f283d");let L=A=>{let O=C(A,.138);return O[2]+=.014,O};c.tri(C(F,0),C(N,0),L((F+N)/2),b)}function V(D,C,F,N,L,A){let[O,W,q]=D,Y=[O+(C[0]-O)*.39+N,W+(C[1]-W)*.42,q+(C[2]-q)*.39+L],Z=X=>[Y[0]+X*F*L/.22,Y[1],Y[2]-X*F*N/.22],G=Z(-1),H=Z(1),$=[Y[0]+N*.43,Y[1],Y[2]+L*.43];c.tri(D,G,$,A),c.tri(D,$,H,p),c.tri(G,C,$,p),c.tri($,C,H,A),c.tri(G,D,H,p),c.tri(G,H,C,p);let et=X=>$.map((K,nt)=>K+(C[nt]-K)*X+(nt===0?N:nt===2?L:0)*.046);c.tri(G,et(.06),et(.19),x)}for(let D=-5;D<=5;D++){let C=mn+D*.324;V([.68*_e(C),1.42,.67*zn(C)-.13],[1.02*_e(C+.19),.13+.23*zn(D*2),1.05*zn(C+.19)-.09],.251,.213*_e(C),.213*zn(C),D%3?g:x)}for(let[D,C,F]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])V([D,1.61,.51],[C,F,.86-.88*C*C],.191,.05,.226,g);M(c,[[1.37,.92,.85,0,S],[1.64,.918,.86,0,v],[1.75,.89,.847,0,m],[2.05,.808,.741,0,On],[2.16,.04,.04,0]],14);let y=(D,C,F=0)=>{let N=.5+.5*zn(3*D),L=.73+C*(.94-.47*N);return[L*_e(D),1.371+F+.585*C*C*N+.117*_e(D),L*zn(D)]};for(let D=0;D<30;D++){let C=ms*D/30,F=ms*(D+1)/30;for(let N of[.5,1])vn(c,y(C,N-.5),y(F,N-.5),y(F,N),y(C,N),N<1?yi:On);vn(c,y(C,1),y(F,1),y(F,1,.08),y(C,1,.08),de)}for(let D of[-1,1]){let C=D<0?-1.018:1.209;c.part("round",_,0,1.864,C,.369,.345,.112),Fl(c,(F,N)=>[F,1.864+N,C+D*.128],.348)}for(let D=0;D<30;D++){let C=D*ms/30,F=(D+1)*ms/30;vn(c,y(C,.851,.028),y(F,.851,.028),y(F,.906,.028),y(C,.906,.028),v),D%2===0&&c.tri(y(C,.85,.031),y(F,.85,.031),y((C+F)/2,.72,.031),de)}let P=(D,C)=>[-.69-1.89*D+.206*_e(D*mn)+C,1.626+3.19*D-1.97*D*D+C*.887,-.476+.273*_e(D*mn)];for(let D=0;D<16;D++){let C=D/16,F=(D+1)/16;c.bar(Hi,P(C,0),P(F,0),.025);for(let N of[-1,1]){let L=.393*N*_e(C*mn),A=.393*N*_e(F*mn);vn(c,P(C,0),P(F,0),P(F,A),P(C,D%3?L:L*.39),D>12?b:N<0?_:T),c.tri(P(C,.16*L),P(F,A),P(F,.71*A),N<0?T:b)}}for(let D=0;D<10;D++){let C=(L,A)=>[-.89-1.47*L+.28*_e(mn*L)+A*.4,1.72+.52*L+.44*_e(mn*L)+A,-.66-.39*L],F=D/10,N=(D+1)/10;vn(c,C(F,0),C(N,0),C(N,.22*_e(mn*N)),C(F,.22*_e(mn*F)),D>7?Hi:v),c.tri(C(F,0),C(N,0),C(N,-.14*_e(mn*N)),de)}for(let D of[-1,1])for(let C=0;C<4;C++){let F=C*.091;V([D*(.578+F),1.369,.463-F],[D*(.622+F),.496-C*.136,.521-F],.136,D*.064,.12,g)}let U=R(c,E,0,4.718,0),k=R(h,U,0,.768,0);U.scale.set(.717,.722,.721);for(let D of[-1,1]){let C=(N,L)=>[D*(.057+N*(.581+.58*L)+L*.17),2.965-L*(1.59-.36*N),-.59-.54*L+N*N*.616];for(let N=0;N<6;N++){let L=N/6,A=(N+1)/6;for(let[O,W,q]of[[0,.69,m],[.69,.889,_],[.889,.942,de],[.942,1,On]])vn(u,C(L,O),C(A,O),C(A,W),C(L,W),q);u.tri(C(L,.69),C(A,.69),C((L+A)/2,.852),T)}let F=(N,L)=>[.46+N*(D===1?2.44:.85),4.558-.82*N+.16*_e(N*7)+L*(1-N*.36)-(D<0?.47*N:0),-.59-N*(D===1?2.4:2.93)];for(let N=0;N<14;N++){let L=N/14,A=(N+1)/14;vn(u,F(L,-.26),F(L,.26),F(A,.26),F(A,-.26),N===12?de:D===1?v:S),vn(u,F(L,.26),F(L,.31),F(A,.31),F(A,.26),N===12?b:"#ff7151")}}let B=(D,C,F=0)=>[-.655+D*.934-C*(1.32-.61*D)+.13*_e(C*mn),4.547-C*(2.77-.63*D+.162*zn(D*6*mn))-.145*D,-.633-C*(1.61+.22*_e(D*mn))+.094*zn(D*6*mn)*C-F];for(let D=0;D<18;D++){let C=D/18,F=(D+1)/18,N=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let L=1;L<N.length;L++){let A=N[L-1],O=N[L],W=[m,yi,_][D%3];vn(u,B(C,A),B(F,A),B(F,O),B(C,O),D===0||D===17?de:L<5?W:L===5?Zo:L===6?T:L===7?de:On)}D%3===0&&u.tri(B(C,.865,.018),B(F,.865,.018),B((C+F)/2,.574,.018),Hi)}Fl(u,(D,C)=>B(.49+.71*D,.424-.37*C,.088),.44),T2(n,u,!1);let z=n.userData.tick;return e.userData.tick=(D,C,F)=>{if(!e.visible)return;z(D,C),k.scale.y=1-.972*Math.max(0,1-Math.abs(D%4.38-3.91)*12),U.rotation.y=(C?.036:.164)*_e(D*1.42),U.rotation.z=.039*_e(D*1.32)+(C?.045*s[0].rotation.x:0),U.rotation.x=C?.038*_e(D*9):.047*_e(D*1.84),E.position.y=.029*_e(D*2.55);let N=C?F===void 0?s[0].rotation.x/.69:_e(F):0,L=.69*Math.abs(N),A=Math.min(1,Math.max(0,(L-.28)/.22)),O=1.61*(1-zn(L))+1.67*(1-zn(.31*L))+.046*L+.19*Math.abs(N)*A;n.position.y=.54-O;for(let W=0;W<2;W++){let q=.69*(W?-N:N);s[W].position.y=3.38-O,a[W].rotation.x=q<0?-q*.69:q*.36,o[W].rotation.x=-.186-(C?.31*Math.max(0,-r[W].rotation.x):.032*_e(D*1.93+W))}},{group:e,legs:s,arms:r}}function A2(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(h,u,f)=>{let[d,p,g]=s[h];return[u*p*(.62+f*.38),-1.3+f*(g+1.3),d]},a=[Jn,pr,Jn,pr,de,yi,yi,de];for(let h=0;h<s.length;h++){for(let u of[-1,1])if(h){for(let d=0;d<8;d++)vn(n,r(h-1,u,d/8),r(h,u,d/8),r(h,u,(d+1)/8),r(h-1,u,(d+1)/8),a[d]);let f=(d,p)=>{let g=r(d,u,1);return g[1]+=p,g};n.bar(yi,f(h-1,0),f(h-1,1.02),.127),n.bar(pr,f(h-1,1),f(h,1),.145),n.bar(de,f(h-1,.5),f(h,.5),.053)}if(h)vn(n,r(h-1,-1,1),r(h-1,1,1),r(h,1,1),r(h,-1,1),h%2?"#ce8044":"#b96935");else for(let u=0;u<8;u++)vn(n,r(0,-1,u/8),r(0,1,u/8),r(0,1,(u+1)/8),r(0,-1,(u+1)/8),a[u])}n.part("box",yi,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",de,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",Zo,0,5.93,-6.58,4.02,1.36,3.47);for(let h of[-1,1]){for(let u of[.88,1.71])n.part("box",Hi,h*u,4.04,-8.59,.67,1.21,.12),n.part("box",de,h*u,4.03,-8.68,.78,.093,.08),n.part("box",Hi,h*2.36,4.05,-7+1.57*(u-1.3),.09,1.14,.84);n.part("box",de,h*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",Jn,h*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",h*2.75,6,-7.88,.5,.63,.5),n.part("cone",On,h*2.75,6.57,-7.88,.58,.54,.58),n.bar(de,[0,1.31,-8.75],[h*2.1,2.37,-8.75],.12);for(let u=1;u<6;u++){let[f,d,p]=r(u,h,.75);n.part("round",de,f,d,p,.16,.29,.29),n.part("round",On,f+h*.09,d,p,.14,.2,.2)}}n.part("round",Zo,0,2.36,-8.77,.96,.98,.15),Fl(n,(h,u)=>[h,2.36+u,-8.97],.95),n.bar(pr,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",de,0,5.31,10.76,.83,.94,1.6);for(let h of[-1,1]){n.part("ball",On,h*.67,5.56,11.32,.18,.24,.25);for(let u=0;u<3;u++)n.tri([h*.41,5.5,10.31],[h*(2.94-u*.54),7.3-.47*u,8.56-u*.44],[h*.48,4.79,10.45-u*.4],u%2?de:Hi)}n.part("cylinder",Jn,0,9.62,0,.25,16.8,.25),n.bar(pr,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let h of[-1,1]){n.bar(Jn,[h*5.02,14.41,0],[h*3.28,2.17,-4.56],.068),n.bar(de,[h*5,14.41,0],[0,16.57,0],.071);for(let u=0;u<8;u++){let f=u/8,d=(u+1)/8,p=m=>[h*3.37*m,15.75-m*13.35,4.86*m],g=p(f),x=p(d);n.bar(On,g,x,.061),n.tri(g,x,[g[0]+h*.44,g[1]-.9,g[2]-.99],u%2?de:Wh)}}let o=(h,u,f=0)=>[h,u,.36+2.34*_e((u-5.44)*mn/9)-f];for(let h=0;h<18;h++){let u=5.44+.5*h;for(let[f,d]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let p=h===1||h===16?de:h===0||h===17||f!==-4.21?Zo:p8;vn(n,o(f,u),o(d,u),o(d,u+.5),o(f,u+.5),p)}}let l=(h,u)=>o(u*_e(h),9.95+zn(h)*u,.112);for(let h=0;h<32;h++){let u=ms*h/32,f=ms*(h+1)/32;vn(n,l(u,2.09),l(f,2.09),l(f,2.44),l(u,2.44),Wh)}for(let h=0;h<8;h++){let u=h*mn/4;for(let f of[-1,1]){let d=(x,m)=>o(x*_e(u)+m*zn(u),9.95+x*zn(u)-m*_e(u),.26),p=h%2?1.99:3.31,g=f<0?yi:Zo;n.tri(d(0,0),d(.79,f*.49),d(.79,0),g),vn(n,d(.79,0),d(.79,f*.49),d(.5*p+.395,f*.245),d(.5*p+.395,0),g),n.tri(d(.5*p+.395,f*.245),d(.5*p+.395,0),d(p,0),g)}}n.part("ball",de,0,17.98,0,.34,.34,.34),e.add(n.finish());let c=new i;for(let h=0;h<10;h++){let u=h/10,f=u+.1,d=(p,g)=>[-6*p,16.63+g*(.95-.32*p)+.16*_e(5*p),0];vn(c,d(u,-1),d(f,-1),d(f,1),d(u,1),h===2?de:Wh)}return T2(e,c,!0),e}function zl(i,t,e,n,s,r,a){let[o,l,c,h,u]=ns(t),f=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),d=[];for(let _ of[-1,1])for(let T of[-1,1])d.push([_*24,T*24,T>0?Math.PI:0]),(!f||_===T)&&d.push([_*51,T*(22+4*r()),T>0?Math.PI:0]),!f&&r()>.28&&d.push([_*(22+4*r()),T*51,-_*Math.PI/2]);let p=t.sites.find(_=>_.x===e&&_.z===n&&["port","town"].includes(_.kind)),g=C2(t);if(p)m8(i,t,e,n,s,a,p);else if(g>.42)for(let _ of[-1,1])for(let T of[-1,1]){let v=e+_*50,S=n+T*49;(g>.79||_===T)&&roadDistance(t,v,S)>16&&coastDistance(t,v,S)>30&&d.push([_*50,T*49,T>0?Math.PI:0])}let x=(t.style+Math.floor(r()*d.length))%d.length;for(let[_,[T,v,S]]of d.entries()){let b=e+T,M=n+v,R=_===x?1.05:.87+.13*r();ii(i,t,b,s(b,M),M,S,R,a,_===x),i.blocks.push([b,M,R*10.6+.6])}if(!a)return;let m=Ho(t)==="giant"?6:0;p?.kind==="town"&&t.alien&&Y0(i,t,e,n+45,s),p&&$d(i,t,e,n,s,f);for(let _ of[-1,1]){let T=n+_*35,v=s(e,T);for(let b of[-1,1]){let M=e+13*b,R=s(M,T);i.part("cylinder",l,M,R+7+m/2,T,.45,16+m,.45),i.part("ball",u,M,R+15+m,T,.9,1.41,.9),i.part("roof",c,M,R+16.5+m,T,1.72,1.5,1.72),i.blocks.push([M,T,1.25])}if(f||t.alien)continue;let S=(b,M=0)=>[e-13+b*26,v+14+m-7*b*(1-b)-M,T+.18*M];for(let b=0;b<10;b++)i.bar(l,S(b/10),S((b+1)/10),.1),i.tri(S((b+.1)/10),S((b+.9)/10),S((b+.5)/10,2.7),[h,o,u][b%3])}}function C2(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function m8(i,t,e,n,s,r,a){let o=a.kind==="town",l=C2(t),c=Math.round((o?32:17)*l),h=[];for(let p of[1,-1])for(let g of[-1,1])h.push([51*p,51*g,g>0?Math.PI:0]);for(let p=0;p<(o?3:2);p++){let g=78+p*26;for(let x of[0,1])for(let m of[-1,1])for(let _ of[-1,1])!o&&x===1||h.push(x?[_*24,m*g,_*-Math.PI/2]:[m*g,_*24,_>0?Math.PI:0])}if(o)for(let p of[78,104,130])for(let g of[-1,1])for(let x of[-1,1])h.push([g*p,x*51,x>0?Math.PI:0],[x*51,g*p,-x*Math.PI/2]);let u=0,f=[0,0,0,0],d=new Map;for(let[p,g,x]of h){if(u>=c)break;let m=e+p,_=n+g;if(coastDistance(t,m,_)<32||roadDistance(t,m,_)<17||t.sites.some(M=>M!==a&&Math.hypot(m-M.x,_-M.z)<(M.kind==="capital"?294:180)))continue;let T=s(m,_);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([M,R])=>Math.abs(T-s(m+M,_+R))>2.7))continue;let v=.81+.12*Math.abs(Math.sin(m*71+_));ii(i,t,m,T,_,x,v,r),i.blocks.push([m,_,10.6*v+.6]),u++;let S=Math.abs(p)>Math.abs(g)?p:g,b=(S===p?0:2)+(S>0?1:0);if(f[b]=Math.max(f[b],Math.abs(S)),r&&Math.min(Math.abs(p),Math.abs(g))===51){let M=Math.abs(p)>=Math.abs(g)?0:1,R=M+","+Math.sign(p)+","+Math.sign(g),w=M?g:p;d.set(R,{axis:M,along:w,side:Math.sign(M?p:g)})}}for(let{axis:p,along:g,side:x}of d.values()){let m=(_,T)=>{let v=Math.sign(g)*_,S=x*37.5+T,b=e+(p?S:v),M=n+(p?v:S);return[b,s(b,M)+.17,M]};for(let _=5;_<Math.abs(g);_+=4){let T=m(_,-1.8),v=m(_,1.8),S=m(_+4,1.8),b=m(_+4,-1.8);i.tri(T,v,S,"#ab885f"),i.tri(T,S,b,"#ab885f")}}r&&f.forEach((p,g)=>{let x=(m,_)=>{let T=g%2?m:-m,v=e+(g<2?T:_),S=n+(g<2?_:T);return[v,s(v,S)+.14,S]};for(let m=65;m<p;m+=4){let _=x(m,-5),T=x(m,5),v=x(m+4,5),S=x(m+4,-5),b=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(_,T,v,b),i.tri(v,S,_,b)}})}function R2(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[a,o,l,c,h]=ns(t);for(let u=0;u<e.n;u++)for(let f of[-1,1]){let[d,p]=e.point(36+u*e.step,f*22),g=.78+.12*Math.abs(Math.sin(d+p));if(ii(i,t,d,n(d,p),p,r-f*Math.PI/2,g,s,u===e.n-1&&f===1),i.blocks.push([d,p,10.6*g+.6]),!s)continue;let x=36+u*e.step,m=(b,M)=>{let[R,w]=e.point(x+b,f*M);return[R,n(R,w)+.13,w]},_=m(-2,4),T=m(2,4),v=m(2,16),S=m(-2,16);if(i.tri(_,T,v,"#b79064"),i.tri(_,v,S,"#b79064"),u===0||u===e.n-1){let[b,M,R]=m(-7,8);i.part("cylinder",o,b,M+3,R,.22,6,.22),i.part("ball",h,b,M+6,R,.81,1,.81),i.part("roof",l,b,M+7,R,1,.7,1)}}}function P2(i,t,e,n,s,r,a,o){let{sin:l,cos:c,PI:h,max:u,min:f}=Math,d=2*h,p=s(e,n),g="#f4b23c",x="#ffe985",m="#a05b33",_="#ffeecc",T="#233856",v="#1e8a97",[S,b,M]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[T,v,"#f97889"],R=(C,F,N)=>[e+C,p+F,n+N],w=(C,F,N,L,A,O,W,q,Y=0)=>i.part(C,F,...R(N,L,A),O,W,q,Y),E=(C,F,N)=>i.blocks.push([e+C,n+F,N]),I=(C,F)=>s(e+C,n+F)-p,V=(C,F,N,L,A,O=A,W=A)=>w(a?"round":"ball",C,F,N,L,A,O,W),y=(C,F,N,L=3)=>w("cylinder",C,0,F,0,N,L,N),P=(C,F,N,L,A,O,W,q=0)=>w("box",C,F,N,L,A,O,W,q),U=(C,F,N,L)=>i.bar(C,R(...F),R(...N),L),k=(C,F,N,L)=>i.tri(R(...F),R(...N),R(...L),C);function B(C,F,N,L,A){let O=f(I(F,N)-6,L-3);w("cliff",C,F,(L+O)/2,N,A,L-O,A),E(F,N,A+.9)}function z(C,F,N,L,A=0,O=0,W=0,q=d){let Y=a?32:12,Z=a?6:3;function G(H,$){let et=W+(q-W)*H/Y,X=d*$/Z,K=N+L*c(X),nt=c(et)*K,ot=l(et)*K,rt=l(X)*L,mt=ot*c(O)-rt*l(O),ct=ot*l(O)+rt*c(O);return[nt*c(A)-ct*l(A),F+mt,nt*l(A)+ct*c(A)]}for(let H=0;H<Y;H++)for(let $=0;$<Z;$++){let et=G(H,$),X=G(H+1,$+1);k(C,et,G(H,$+1),X),k(C,et,X,G(H+1,$))}}function D(C,F,N,L,A,O,W){k(O,C,F,A),k(O,F,L,A),k(W,C,A,N),k(W,A,L,N)}switch(o){case"orrery":{B(S,0,0,25,19),y(g,24,20),y(v,29,14,7),V(x,0,82,0,18);for(let C=0;C<3;C++){let F=30+11*C,N=.5*C+.07*t.style,L=C===1?-.8:.39+C*.42;if(z(C===1?b:g,82,F,1.8,N,L),V(C===2?M:b,F*c(N),82,F*l(N),5+C),a){V(_,-F*c(N),82,-F*l(N),3);for(let A=0;A<12;A++){let O=A*d/12;w("ball",C===0?x:g,c(O)*F*c(N)-l(O)*F*l(L)*l(N),82+l(O)*F*c(L),c(O)*F*l(N)+l(O)*F*l(L)*c(N),2,2,2)}}}if(a)for(let C=0;C<8;C++){let F=c(C*h/4)*46,N=l(C*h/4)*46;B(S,F,N,18,4),w("cone",g,F,24,N,5,14,5),V(x,F,32,N,1.8)}break}case"fossil":{for(let C=0;C<8;C++){let F=-49+13*C,N=l(C*.65)*7,L=.68+.44*l(C*.45),A=I(N,F);V(_,N,A+36*L,F,5*L,5*L,10);for(let O of[-1,1]){let W=N+22*O*L,q=I(W,F);E(W,F,3.1);let Y=[W,q-3,F],Z=[N+O*28*L,A+21*L,F],G=[N,A+36*L,F];a?(U("#e9cd9d",Y,Z,2.65*L),U(_,Z,G,3.3*L),w("ball",_,...Z,4*L,4*L,4*L),w("cone",_,N+4*O,A+42*L,F,3,15*L,3)):(k(_,Y,Z,[W-5*O,A+19*L,F+3]),k(_,Z,G,[W-5*O,A+19*L,F+3]))}}V(_,-5,25,52,20,19,17),V("#dbb980",-5,16,64,11,9,13),E(-5,55,17);for(let C of[-1,1])if(V(T,-5+C*10,26,64,6,7,6),U(_,[-5+11*C,35,49],[-5+19*C,62,29],4.5),a)for(let F=0;F<5;F++)w("cone",_,-5+9*C,10,52+F*4,2,9,2);break}case"falls":{let C=["#445c74","#617f83","#526573"];for(let F=-3;F<=3;F++){let N=F*17,L=-30+F*F*3,A=108-F*F*8+l(F*4)*10;if(B(C[(F+3)%3],N,L,A,19),w("cliff","#69af47",N,A,L,16,5,15),a)for(let O=0;O<7;O++){let W=O*d/7,q=N+12*c(W),Y=L+12*l(W);w("ball",O%2?"#408146":"#91c940",q,A+3,Y,6,6,6),F&&U("#377c4a",[q,A,Y],[q+2,A-23*r(),Y+5],1)}}for(let[F,N,L]of[[109,-14,8],[69,-1,15],[34,10,20]]){let A=F>90?68:F>40?33:2;if(A>2&&(P("#416273",0,A/2,N-4,L*2+11,A,28),E(0,N,15)),P("#4bbad8",0,(F+A)/2,N,L*2,F-A,6),a)for(let O=-5;O<=5;O++){let W=O*L*.2;P(O%2?"#85ecfa":"#b9fbff",W,(F+A)/2,N+3.2,.5+r(),F-A,.8),w("ball","#e4ffff",W,A+1,N+5,4,r()*6+1,5)}}w("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let C of[-1,1])if(B(S,18*C,0,28,11),U(g,[C*18,21,0],[C*48,81,0],6),U(x,[C*48,81,0],[C*30,108,0],5),V(b,C*30,108,0,8),a)for(let F=1;F<7;F++){let N=35+F*7,L=C*(25+F*3.5);D([L,N,0],[L+10*C,N+14,1],[L+7*C,N,0],[L+18*C,N+20,0],[L+9*C,N+6,3],_,M)}if(P(m,0,86,0,88,5,6),P(g,0,22,0,47,10,11),a)for(let C=-8;C<=8;C++){let F=C*4;U(x,[F,22+u(0,Math.abs(F)-17)*2,0],[F,89,0],.44),w("ball",b,F,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let C=o==="icegate",F=C?"#70bfdc":"#cea279",N=C?"#d5ffff":"#f9dca1";z(F,40,39,7,0,0,0,h),z(N,40,45,2,0,0,0,h);for(let L of[-1,1])if(B(F,39*L,0,43,10),P(N,39*L,40,0,22,5,23),B(F,58*L,-14,60,8),w("cone",N,58*L,77,-14,9,35,9),a)for(let A=0;A<7;A++){let O=L*(24+A*5),W=15+A*3,q=I(O,W)+8+r()*37;B(F,O,W,q,4),w(C?"cone":"box",N,O,q+2,W,7,C?25:5,7),C||w("ball","#699755",O,q+6,W,5,2,5)}if(C){z("#affaff",49,16,1.6);for(let L=0;L<6;L++)U(_,[0,49,0],[c(L*h/3)*19,49+l(L*h/3)*19,0],1.4)}else if(V(x,0,80,0,10),z(g,80,15,2),a)for(let L=0;L<11;L++){let A=L*h/10;U(g,[c(A)*16,80+l(A)*16,0],[c(A)*28,80+l(A)*28,0],1.6)}break}case"orchid":case"lotus":{let C=o==="orchid",F=C?88:24;B("#317953",0,0,F,C?7:13);for(let N=0;N<18;N++){let L=N*2.4,A=N%3,O=63-A*15,W=F-16+A*9,q=(Y,Z,G)=>[Y*c(L+G),Z,Y*l(L+G)];if(D([0,W,0],q(O*.66,W+10,-.48),q(O*.66,W+10,.48),q(O,W+18+A*11,0),q(O*.64,W+3,0),A===0?"#429b69":M,A===0?"#207052":A===1?"#d24b86":_),a&&A!==0){let Y=q(12+r()*9,F+20+r()*14,0);U(g,[0,F,0],Y,.82),V(x,...Y,2.6)}if(C&&A===0){let Y=q(45,W+10,0),Z=q(45,W-23,0);U("#68a558",Y,Z,.9),V(b,...Z,4,8,4)}}V(g,0,F+5,0,15,12,15),V(x,0,F+23,0,9,14,9);break}case"windmill":{B(_,0,0,72,21),y(S,71,21),w("cone",b,0,84,0,22,28,22),y(g,46,23,4),V(g,0,99,0,3),V(m,0,62,22,6);let C=i.rotor=new i.constructor;for(let F=0;F<4;F++){let N=F*h/2+.4+t.style*.22,L=(A,O)=>[A*c(N)-O*l(N),A*l(N)+O*c(N),0];C.bar(m,L(1,0),L(52,0),1.6);for(let A=0;A<6;A++){let O=10+7*A,W=A===4?M:_;C.tri(L(O,0),L(O+7,0),L(O,12),W),C.tri(L(O+7,0),L(O+7,12),L(O,12),W),a&&C.bar(g,L(O,0),L(O,12),.4)}}if(a)for(let F=0;F<16;F++){let N=F*h/8;P(S,l(N)*18,56,c(N)*18,4,7,1,N),P(x,l(N)*18.6,56,c(N)*18.6,2,5,1,N),w("cylinder",m,l(N)*22,49,c(N)*22,.52,6,.52)}break}case"forge":{B("#582c3a",0,0,32,28),y("#fa5825",32,29),P(T,0,42,0,61,18,29),P("#713944",0,51,0,65,3,32);for(let C of[-1,1])k(T,[30*C,35,15],[30*C,52,15],[54*C,52,0]),k(T,[30*C,35,-15],[30*C,52,-15],[54*C,52,0]),k("#fb8447",[30*C,52,15],[30*C,52,-15],[54*C,52,0]),B("#532b3e",C*43,-22,68,11),w("cone","#ff6c24",43*C,83,-22,8,38,8);if(P("#441c36",0,71,0,26,28,27),P(g,0,72,0,28,9,29),U(m,[0,77,0],[45,119,0],5),V(g,45,119,0,7),a)for(let C=0;C<42;C++){let F=r()*d,N=23+r()*32;w("ball",C%2?x:"#ff6827",c(F)*N,30+r()*47,l(F)*N,1.5,2.4,1.5)}break}case"nautilus":{B("#ed8564",0,0,27,21);let C=a?56:19;for(let F=0;F<C;F++){let N=F/C,L=-N*2.22*d,A=6+42*N*N,O=6+19*N,W=c(L)*A,q=54+l(L)*A;V(F%2?_:M,W,q,0,O,O,O*1.19),a&&F%4===0&&U(g,[W,q,0],[W+c(L)*O*1.4,q+l(L)*O*1.4,0],2)}if(V("#dcffff",0,54,14,10),a)for(let F=0;F<14;F++){let N=F*d/14,L=c(N)*43,A=l(N)*31;V(F%2?b:"#ffa080",L,I(L,A)+1,A,6,6+r()*11,5)}break}case"kites":{for(let C=-1;C<=1;C++){let F=C*19,N=C*33,L=115-C*C*37+C*7,A=C===0?M:C===1?b:v;B(m,F-21,N,L,2.6),V(g,F-21,L,N,4),V(A,F+9,L-8,N,24,11,10);for(let O of[-1,1])if(k(A,[F+20,L-8,N],[F+49,L-8+O*18,N],[F+39,L-8,N+3]),k(g,[F+6,L-8,N+O*7],[F+18,L-11,N+O*6],[F+24,L-16,N+O*18]),V(_,F-4,L-6,N+O*8,4),V(T,F-5,L-6,N+O*10,2.5),a)for(let W=0;W<5;W++)U(W%2?_:g,[F+7+W*4,L-2,N+O*6],[F+4+W*4,L-9,N+O*9],1);a&&U(g,[F-21,L,N],[F-14,L-8,N],.7)}break}case"hourglass":{B(S,0,0,12,33),y(g,13,36),y(S,100,36,7),y(g,96,36);let C=a?30:10;for(let F=0;F<C;F++){let N=F*d/C,L=(F+1)*d/C;k(F%2?"#ffbe53":x,[0,51,0],[c(N)*26,94,l(N)*26],[c(L)*26,94,l(L)*26]),a&&w("ball",g,c(N)*32,104,l(N)*32,2,4,2)}w("cone",g,0,27,0,27,30,27),U(x,[0,37,0],[0,56,0],1.5);for(let F=0;F<6;F++){let N=F*d/6;U(m,[c(N)*31,12,l(N)*31],[c(N)*31,102,l(N)*31],3.5),V(b,c(N)*31,108,l(N)*31,5)}w("cone",S,0,110,0,25,15,25),V(x,0,120,0,5);break}case"moth":{B(S,0,0,44,9),V(T,0,62,0,7,29,7),V(g,0,87,0,9);for(let C of[-1,1]){U(g,[0,85,0],[C*16,109,0],1.3),V(x,C*16,109,0,3);for(let F of[-1,1]){let N=(A,O,W)=>[C*A,66+F*O,W],L=51+17*F;if(D(N(0,0,0),N(25,55,-5),N(L,6,-7),N(L,49,-15),N(L*.66,20,9),S,b),D(N(8,5,2),N(27,43,1),N(L-8,10,0),N(L-3,41,-10),N(L*.66,20,11),M,g),V(S,...N(L*.66,20,12),9,10,4),V(b,...N(L*.66,20,15),6,7,3),a)for(let A=0;A<6;A++)w("ball",x,...N(L*A/8,7*A,-1),2,2,2)}}break}}}var{sin:At,cos:Ht,sqrt:$h,hypot:xs,atan2:q7,pow:I2,abs:Kt,max:an,min:Ii,PI:ai}=Math,Bn=2*ai,vr=(...i)=>new it(...i),gs=i=>new Tt(i),g8={box:new Ir,ball:new ya(1,0),round:new ya(1,1),cylinder:new Rs(1,1,1,10),cone:new va(1,1,9),roof:new va(1,1,4,1,!1,ai/4),cliff:new Rs(.79,1,1,8)},Qo=new Ps({vertexColors:!0,flatShading:!0,side:Pn}),Jo=Qo.clone();Jo.flatShading=!1;var Ga={value:0},Ha={value:vr(0,-1e4,0)},xr=Qo.clone(),Gl={value:vr()};xr.onBeforeCompile=i=>{i.uniforms.guard=Ha,i.uniforms.focus=Gl,i.uniforms.brushMap=Ko,i.uniforms.clock=Ga,i.vertexShader=`varying vec3 surface;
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
 `)};function x8(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let l=0;l<4;l++){let c=8<<l,h=a*c/256,u=r*c/256,f=Math.floor(h),d=Math.floor(u),p=(T,v)=>n[(T+c)%c+(v+c)%c*256+l*64],g=h-f,x=u-d,m=g*g*(3-2*g),_=x*x*(3-2*x);t[o+l]=255*((1-_)*((1-m)*p(f,d)+m*p(f+1,d))+_*((1-m)*p(f,d+1)+m*p(f+1,d+1)))}}let s=new Dr(t,256,256);return s.magFilter=di,s.minFilter=wi,s.wrapS=s.wrapT=ki,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var Ko=x8(),Qh=Qo.clone();Qh.onBeforeCompile=i=>{xr.onBeforeCompile(i),i.uniforms.grain=Ko,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var Kh=new Dr(new Uint8Array(4),1,1);Kh.needsUpdate=!0;Jo.onBeforeCompile=function(i){i.uniforms.grain=Ko,i.uniforms.routes={value:this.userData.routes||Kh},i.uniforms.cell={value:this.userData.cell||new ie},i.uniforms.clock=Ga,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var $o=ae?c2({watch:Ha,focus:Gl,wind:Ga,grain:Ko,blankRoad:Kh}):null;ae&&(xr.onBeforeCompile=$o.built(),Qh.onBeforeCompile=$o.cliffs,Jo.onBeforeCompile=$o.land);var En=new ln,v8=vr(0,1,0),Ol=vr(),Xh=new Map;function yn(i){return i.isColor?i:(Xh.has(i)||Xh.set(i,gs(i)),Xh.get(i))}var ci=class{constructor(){this.p=[],this.c=[],this.m=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b),ae&&this.m.push(s.mat??jd(s))}tri(t,e,n,s){let r=yn(s);for(let a of[t,e,n])this.push(...a,r)}part(t,e,n,s,r,a,o,l,c=0){let h=g8[t],u=h.index,f=h.attributes.position,d=yn(e);En.position.set(n,s,r),En.scale.set(a,o,l),typeof c=="number"?En.rotation.set(0,c,0):En.quaternion.copy(c),En.updateMatrix();let p=u?u.count:f.count;for(let g=0;g<p;g++)Ol.fromBufferAttribute(f,u?u.getX(g):g).applyMatrix4(En.matrix),this.push(Ol.x,Ol.y,Ol.z,d)}bar(t,e,n,s){let r=vr(...n).sub(vr(...e)),a=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new ye().setFromUnitVectors(v8,r.normalize()))}finish(t=Qo){let e=new ze;e.setAttribute("position",new te(this.p,3)),e.setAttribute("color",new te(this.c,3)),ae&&e.setAttribute("mat",new te(this.m,1)),this.sprays&&(e.setAttribute("uv",new cn(r2(this),2)),t=zh(t)),e.computeVertexNormals();let n=new Ie(e,t);return n.castShadow=n.receiveShadow=!0,n}},Zh=class extends Ps{onBeforeCompile(t){t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eyeDir=normalize(vViewPosition);
   float grazing=1.-abs(dot(normal,eyeDir));
   float upLight=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
   vec3 sheen=mix(vec3(.54,.77,1.),vec3(1.,.87,.59),upLight);
   outgoingLight+=sheen*grazing*grazing*(.08+.32*upLight)*(reflectedLight.indirectDiffuse+.35*reflectedLight.directDiffuse);
   #include <opaque_fragment>`)}},k2=new Zh({vertexColors:!0,side:Pn}),Pi=class extends ci{static paintedPeople=!ae;static realPeople=ae;finish(t=k2){let e=super.finish(t),n=e.geometry,s=n.attributes.position.array,r=n.attributes.normal.array,a=h=>Math.imul(Math.round(s[h]*5e3),73856093)^Math.imul(Math.round(s[h+1]*5e3),19349663)^Math.imul(Math.round(s[h+2]*5e3),83492791),o=new Int32Array(s.length/3),l=new Map,c=r.slice();for(let h=0;h<s.length;h+=3){let u=a(h);o[h/3]=l.get(u)??-1,l.set(u,h)}for(let h=0;h<r.length;h+=3){let u=0,f=0,d=0;for(let g=l.get(a(h));g>=0;g=o[g/3])Kt(s[h]-s[g])+Kt(s[h+1]-s[g+1])+Kt(s[h+2]-s[g+2])>5e-4||c[h]*c[g]+c[h+1]*c[g+1]+c[h+2]*c[g+2]<.54||(u+=c[g],f+=c[g+1],d+=c[g+2]);let p=1/($h(u*u+f*f+d*d)||1);r[h]=u*p,r[h+1]=f*p,r[h+2]=d*p}return e}},ce=i=>(i=an(0,Ii(1,i)),i*i*(3-2*i)),Vl=384,Gi=12;function qh(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,a=At(1.4*s+At(r*1.7))*Ht(r-.7*At(s)),o=At(s*.47+r*.51)+Ht(r*.68-s*.22)+a*.7,l=At(.014*t+n)*Ht(e*.012)+.5*Ht(t*.022-e*.018),c=At(.008*t+.003*e+n)+At(e*.009+n),h=ce((o+.3)*.49),u=ce((xs(t,e)-120)/410),f;switch(i.relief){case"grassland":f=27+20*At(s*.69)+14*Ht(r*.98)+9*a;break;case"estuary":f=8+11*h+4*c;break;case"badlands":f=164*ce((o-.3)*2.2)+57*ce((o-1.1)*3)+34*a;break;case"glacier":f=64*h+93*ce((Kt(At(s*.54+r*.26))-.5)*3);break;case"ravine":f=142*ce(Kt(At(.55*s+.25*At(r)))*1.5)+26*a;break;case"kopjes":f=21*h+144*ce((o-1.32)*2.7);break;case"cordillera":f=64*h+45*(ce(o+1.2)+ce(o+.2)+ce(o-.8))+86*Kt(c);break;case"limestone":f=90*h+40*ce((c-.4)*1.7);break;case"alpine":f=(i.type==="ridge"?640:360)*h*h+68*Kt(c);break;case"karst":f=240*ce((o-.94)*1.9)+60*h+46*a;break;case"table":f=125*ce((o+.58)*2.1)+98*ce((o-1.12)*1.6);break;case"crater":f=260*I2(an(0,1-Kt(xs(t/i.w,e/i.h)-.36+.045*a)*5.7),2)+52*h;break;case"terrace":f=43*(ce(o*2+2.3)+ce(o*2+.3)+ce(o*2-1.7))+21*a;break;case"lagoon":f=30*h+80*ce(o-1.12);break;case"dunes":f=31*(1+At(r*2.8+At(2*s)))+86*h;break;default:f=130*h+42*a}let d=Bi(i,t,e),p=Kt(At(s*1.63+a+.4*c));return f+=d.dark*(58*p*p-17+14*l)+d.red*92*I2(p,6)+d.magic*(32+29*a+18*c),i.alien&&(f*=i.alien==="stone"||i.alien==="skaari"?.54:.77),21+an(0,f+12)*u+5*l+(i.type==="sky"?i.alien?190:305:0)}function tu(i,t,e,n){if(n<0)return an(-6,n*.16);let s=Ii(i.type==="sky"?535:305,Ii(i.w,i.h)*.59),r=qh(i,t,e),a=0,o=0;for(let c of i.districts){if(Kt(c.x-t)>324||Kt(c.z-e)>324)continue;if(c.kind==="ward"){let f=t-c.x,d=e-c.z,p=Math.max(Math.abs(f*c.dz-d*c.dx),Math.abs(f*c.dx+d*c.dz)-c.end/2);if(p<145){c.level??=qh(i,c.x,c.z);let g=ce((145-p)/86);a*=ce((p-59)/50),r+=(c.level-r)*g}continue}let h=c.kind==="capital"?an(Kt(c.x-t),Kt(c.z-e)):xs(c.x-t,c.z-e);if(c.kind==="port"){if(h<145)return Ii(5,n*.1)+r*ce((h-130)/194)*ce((n-42)/305);r*=ce((h-130)/194);continue}if(h>=324)continue;c.level===void 0&&(c.level=qh(i,c.x,c.z));let u=c.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(ce((e-c.z-32)/10)-ce((c.z-e-32)/10)):0;if(c.kind==="town"||c.kind==="farm"||c.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let f=Kt(t-c.x),d=Kt(e-c.z),p=c.kind==="center",g=Ii(i.w,i.h)<900,x=p?an(f-(i.type==="canal"?185:160),d-191):c.kind==="farm"?an(f,d)-96:an(an(f,d)-(g?76:150),Ii(f,d)-73),m=ce(1-x/(g?44:87))*ce((n-8)/62);m>a&&(c.bench??=c.level*ce((coastDistance(i,c.x,c.z)-42)/s),a=m,o=c.bench+u)}if(i.type==="sky"&&["harp","kites","falls"].includes(c.kind)){let f=an(Kt(t-c.x)-73,Kt(e-c.z-54)-127),d=ce(1-f/92)*ce((n-8)/94);d>a&&(c.bench??=c.level*ce((coastDistance(i,c.x,c.z)-42)/s),a=d,o=c.bench)}r+=(c.level+u-r)*ce((324-h)/(c.kind==="capital"?110:155))}let l=r*ce((n-42)/s);return Ii(5,n*.126)+l+(o-l)*a}function An(i,t,e,n){let s=Math.floor(t/Gi)*Gi,r=Math.floor(e/Gi)*Gi,a=(t-s)/Gi,o=(e-r)/Gi,l=(f,d)=>tu(i,f,d,coastDistance(i,f,d)),c=l(s,r),h=l(s+Gi,r+Gi),u=a>o?l(s+Gi,r):l(s,r+Gi);return n&&(n[0]=(a>o?u-c:h-u)/Gi,n[1]=(a>o?h-u:u-c)/Gi),an(.08,c*(1-an(a,o))+h*Ii(a,o)+Kt(a-o)*u)}function Bl(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=An(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of y8)s!==i&&Kt(t-s.x)<1.25*s.w&&Kt(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=an(n,An(s,t-s.x,e-s.y)));return n}var y8=worlds.filter(i=>i.type==="ridge"),_8={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function b8(i,t,e,n){let s=n?32:8,r=s+1,a=Vl/s,o=t*Vl,l=e*Vl,c=[],h=[],u=[],f=[],[d,p,g]=_8[i.biome].map(yn),x=yn(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),m=new Tt,_=-10;for(let b=0;b<=s;b++)for(let M=0;M<=s;M++){let R=o+M*a,w=l+b*a,E=coastDistance(i,R,w),I=tu(i,R,w,E);_=an(_,I);let V=.5+.27*At(R*.013+i.id)*Ht(w*.011)+.19*At(R*.024-w*.018);m.copy(d).lerp(p,V).lerp(g,ce((I-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&m.lerp(yn("#e8faff"),ce((I-322)/84));let y=Bi(i,R,w);if(m.lerp(y.stone,y.power*(.24+.23*V)).multiplyScalar(1-.67*y.dark),y.red>.01&&m.lerp(y.glow,.3*y.red*ce((At(R*.031+At(.019*w)+w*.023)-.88)*9)),m.lerp(x,1-ce((E-32)/41)),c.push(R,I,w),h.push(m.r,m.g,m.b),u.push(E,i.paving+(ae?Wl(i)?8:eu(i)?16:0:0)),M&&b){let P=M+b*r;f.push(P-r-1,P-1,P,P,P-r,P-r-1)}}if(_<=0)return null;for(let b=0;b<s;b++)for(let[M,R]of[[b,1],[b*r,r],[s*r+b,1],[b*r+s,r]]){let w=c.length/3;for(let E of[M,M+R])c.push(c[3*E],c[3*E+1]-110,c[3*E+2]),h.push(...h.slice(E*3,E*3+3)),u.push(u[E*2],u[E*2+1]);f.push(M,M+R,w,w,w+1,M+R)}let T=new ze;for(let[b,M,R]of[["position",c,3],["color",h,3],["uv",u,2]])T.setAttribute(b,new te(M,R));T.setIndex(f),T.computeVertexNormals();let v=Jo;if(i.roads.length&&roadDistance(i,o+192,l+192)<281){let b=document.createElement("canvas");b.width=b.height=n?384:96;let M=b.getContext("2d");M.scale(b.width/384,b.width/384),M.translate(-o,-l),M.lineWidth=11,M.strokeStyle="white",drawRoutes(M,i),v=Jo.clone(),v.onBeforeCompile=Jo.onBeforeCompile;let R=new Ei(b);R.flipY=!1,v.userData={routes:R,cell:new ie(o,l)}}let S=new Ie(T,v);return S.receiveShadow=n,S}function M8(i,t,e,n,s,r){let a=t+2*s,o=e+14*s;if(ae)i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[a,o,n],.61*s);else{Go(i,yn,"palm",0,!0,[t,e,n],s,Math.floor(t+n));for(let l=0;l<10;l++)r();return}for(let l=0;l<10;l++){let c=l*2.4,h=(7+r()*5)*s,u=(l%2?1:3.6)*s,f=[a+Ht(c)*h*.54,o+u,n+At(c)*h*.54],d=[a+Ht(c)*h,o+u-3.8*s,n+At(c)*h];for(let p of[-1,1]){let g=[f[0]-At(c)*p*1.7*s,f[1]-1.3*s,f[2]+Ht(c)*p*1.7*s],x=p>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([a,o,n],f,g,x),i.tri(g,f,d,x);for(let m=1;m<8;m++){let _=m/8,T=p*s*(1.2+1.45*At(_*ai)),v=(S,b,M)=>[a+Ht(c)*S*h-At(c)*b,o+u*At(S*ai)-M*s+S*(u-3.8*s),n+At(c)*S*h+Ht(c)*b];i.tri(v(_-.09,0,0),v(_+.09,0,0),v(_+.16,T,2+At(m)*.5),x)}}}for(let l=0;l<3;l++)i.part("ball","#904027",a+Ht(l*2)*s,o-s,n+At(l*2)*s,s,s,s)}function jh(i,t,e,n,s,r){let[a,,o,l]=ns(t);i.blocks.push([e,s,7*r+1]);let c=(h,u,f,d,p,g,x,m)=>i.part(h,u,e+f*r,n+d*r,s+p*r,g*r,x*r,m*r);for(let h=0;h<5;h++)c("cylinder",h%2?l:a,0,3+h*7,0,7-h*.6,7.1,7-h*.6);c("cylinder","#253847",0,35,0,7,2,7),c("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let h=0;h<Bn;h+=ai/4)c("cylinder","#283549",4*Ht(h),39,4*At(h),.28,7,.28);c("cone",o,0,46,0,6.7,7,6.7),c("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let h=0;h<3;h++)c("box","#244055",0,3+h*14,6.9-h*1.18,2,4,1)}function w8(i,t,e,n,s,r){switch(t.type){case"town":case"palm":jh(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let a=0;a<4;a++){let o=48-a*10,l=n+a*12;i.part("cylinder","#e6b572",e,l+4,s,o,13,o),i.part("cylinder","#fff2cd",e,l+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,l+11,s,o,.6,o);for(let c=0;c<Bn;c+=ai/4)i.bar("#51cfee",[e+Ht(c)*o,l+11,s+At(c)*o],[e+Ht(c)*(o+6),l-2,s+At(c)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let l=0;l<Bn;l+=ai/16){let c=e+At(l+.1)*o,h=s+Ht(l+.1)*o;i.part("cylinder","#d08a55",c,n+a*12+4,h,1.15,10,1.15),i.part("ball","#ffeea3",c,n+a*12+10,h,1.6,1.5,1.6)}}for(let a=ai/8;a<Bn;a+=ai/4){let o=e+At(a)*51,l=s+Ht(a)*51;i.part("cylinder","#ffdfad",o,n+5,l,5,21,5),i.part("cylinder","#7a4b36",o,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,l,6,10,6),i.part("ball","#ffcd49",o,n+25,l,1,1,1)}jh(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let a=[];for(let o=0;o<7;o++){let l=[];for(let c=0;c<36;c++){let h=c*Bn/36+.039*At(c+o),u=[76,58,41,31,24,15,0][o]*(1+.083*Ht(h*7)+.076*At(h*5+o*.61));l.push([e+At(h)*u,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+Ht(h)*u])}a.push(l)}for(let o=1;o<7;o++)for(let l=0;l<36;l++){let c=(l+1)%36,h=a[o-1][l],u=a[o-1][c],f=a[o][c],d=a[o][l],p=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(h,u,d,p),o<6&&i.tri(u,f,d,p),o<5&&l%9===3){let g=(x,m,_)=>[x[0]+(m[0]-x[0])*_,x[1]+.85,x[2]+(m[2]-x[2])*_];i.bar("#fc531f",g(h,u,.5),g(d,f,.5),.92),i.bar("#ffb938",g(h,u,.5),g(d,f,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+At(o)*7,8+o,10+o,9+o);break}case"pine":jh(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let a=t.type==="snow";for(let o=0;o<6;o++){let l=e+(o?Ht(o*2)*48:0),c=s+(o?At(o*2)*42:0),h=o?32+r()*61:117;i.blocks.push([l,c,24]),i.part("cliff",a?"#7694ae":"#954438",l,n+h*.42-12,c,23,h+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",l,n+h*.92,c,19,9,19,o),!o&&a&&ii(i,t,l,n+h*.92+5,c,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let a=t.name==="Tanglewood",o=t.name==="Giantfoot",l=t.name==="Lost Orchard",c=a?"#372238":o?"#683929":"#654032",h=a?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],u=["clump:"+(a?"aspen":l?"blossom":o?"pine":"oak"),a?"#e8a58a":l?"#ffd9d2":o?"#c6dcd4":"#d3e2bd"],f=(m,_,T,v,S)=>ae?(i.photo??=[]).push([u[0],...m,[_/25,T/19,v/25],S,u[1]]):L8(i,h,...m,_,T,v,S,!0,l),d=[e,n-5,s],p=[e-3,n+34,s+1],g=[e+5,n+54,s-2];i.bar(c,d,p,9),i.bar(c,p,g,6);for(let m=0;m<10;m++){let _=m*2.4+t.id,T=Ht(_),v=At(_),S=o?35-m*2:32+6*At(m*7),b=a?48+At(m)*15:o?44+m*6:55+m*3,M=[e+T*13,n+6,s+v*13],R=[e+T*S*.64,n+b-15,s+v*S*.64],w=[e+T*S,n+b,s+v*S];if(i.bar(c,[e,n+19,s],M,4),i.bar(c,M,[e+T*30,n-6,s+v*30],2.5),i.bar(c,m<4?p:g,R,3.7),i.bar(c,R,w,2.4),f(w,25,o?10:16,23,_),a||!o&&m%2===0){let E=[w[0]+v*9,w[1]-22-m,w[2]-T*9];i.bar(c,w,E,.44),i.part("round",a?"#ff6d39":"#fff490",...E,1.3,3,1.3)}}let x=[e-6,n+(o?109:a?71:91),s];i.bar(c,g,x,4),f(x,o?15:32,19,28,t.id);break}default:ii(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function S8(i,t,e,n,s,r,a){if(ae){for(let o=0;o<253;o++)r();(i.photo??=[]).push(["blossom",t,e,n,s*(.6+.12*Math.abs(At(t*3.1+n))),t*1.7+n]);return}Go(i,yn,"sakura",0,a,[t,e,n],s*.88,Math.floor(100*r()));for(let o=1;o<253;o++)r()}function T8(i,t,e,n,s){for(let r of[-1,1]){let a=t+r*9*s;i.part("cylinder","#c83224",a,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function E8(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),l=e+a*s*11;i.part("box","#ffdfaa",t,l+4*s,n,o*1.45,s*10,o*1.45);for(let c of[-1,1])for(let h=-2;h<=2;h++)i.part("box","#8d2323",t+h*o*.34,l+4*s,n+c*o*.73,s,10*s,s),i.part("box","#772536",t+c*o*.73,l+4*s,n+h*o*.34,s,10*s,s),h<2&&i.part("box","#ffa53a",t+(h+.5)*o*.34,l+4*s,n+c*o*.74,o*.21,s*4,s);for(let c of[-1,1]){i.part("box","#aa2c23",t,l+8*s,n+c*o*.84,2*o,1.3*s,s);for(let h of[-1,1])i.bar("#205169",[t+c*o*.72,l+10*s,n+h*o*.72],[t+c*o*1.05,l+13*s,n+h*o*1.05],s*.95)}i.part("roof","#193951",t,l+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,l+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function Jh(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function N2(i,t,e,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let l=o*2.4,c=t+Ht(l)*4*s,h=n+At(l)*4*s;i.bar(a,[t,e+(o+1)*s,n],[c,e+(o+3)*s,h],s*.68),i.bar(a,[c,e+(o+3)*s,h],[c,e+(o+7)*s,h],s*.65),i.part("ball","#ffdf98",c,e+(o+7)*s,h,s,s,s)}}function L2(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",t+5*s*Ht(a),e+16.6*s,n+5*s*At(a),1.2*s,s,1.2*s)}function A8(i,t,e,n,s,r,a){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(ii(i,t,e,n,s,0,2.45,a,!0),i.blocks.push([e,s,26])):E8(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[l,c]of[[8,31],[-6,-6],[0,-41]])T8(i,l,An(t,l,c),c,1);if(a)for(let l of[-1,1])for(let c=0;c<8;c++){let h=49-c*12,u=8*At(.04*h)+l*(10+r()*3),f=An(t,u,h);i.part("box","#654353",u,f+2,h,.75,6,.75),i.part("box","#ffad46",u,f+5,h,1.7,2,1.7),i.part("roof","#224055",u,f+6.6,h,2.1,1.4,2.1),c%3===0&&S8(i,u+17*l,f,h,1.12,r,!0)}}else if(o==="sky"){ii(i,t,e,n,s,0,1.55,a,!0),i.blocks.push([e,s,17]);for(let l=0;l<16;l++){let c=l*Bn/16,h=e+Ht(c)*29,u=s+At(c)*29,f=l%4?24:37;i.part("cylinder","#fff1cb",h,n+f/2-4,u,2.6,f+8,2.6),i.part("cylinder","#d79842",h,n+f,u,3.4,3,3.4),i.part("cone","#158b9b",h,n+f+8,u,4,15,4)}for(let l=0;l<50;l++){let[c,h]=t.points[l*2];i.part("round","#fff7ed",c*.74,279,h*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){L2(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let l=0;l<6;l++)L2(i,e+Ht(l)*40,n,s+At(l)*40,1.7+r(),r)}else if(o==="coral"){for(let l=0;l<8;l++){let c=l*Bn/8,h=e+Ht(c)*32,u=s+At(c)*32;N2(i,h,n,u,2.1,r),i.part("cylinder","#e6c087",h,n+8,u,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let l=0;l<13;l++){let c=e+At(l*2.4)*l*4,h=s+Ht(l*2.4)*l*4,u=100-l*6;Jh(i,c,n-3,h,u,l%2?"#69bbda":"#9473da"),i.blocks.push([c,h,u*.18])}else return!1;return!0}var yr=Qo.clone();yr.onBeforeCompile=i=>{i.uniforms.breeze=Ga,i.uniforms.washMap=Ko,i.uniforms.guard=Ha,i.uniforms.focus=Gl,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};ae&&(yr.onBeforeCompile=$o.greens());var gr=yr.clone();ae&&(gr.onBeforeCompile=$o.greens(!0),gr.customProgramCacheKey=()=>"photo-sprigs",gr.map=d2,gr.alphaTest=.42);var Wl=i=>i.cold||["snow","crystal"].includes(i.type)||i.biome==="snow"||i.biome==="crystal",eu=i=>!Wl(i)&&(i.dry||["cactus","desert","ridge","volcano"].includes(i.type)||["cactus","desert","mesa","savanna"].includes(i.biome)),Va=ae?gr.clone():null;ae&&(Va.alphaTest=0,Va.onBeforeCompile=gr.onBeforeCompile,Va.customProgramCacheKey=()=>"solid-plant");var C8=[.62,.58,.2],R8=[.36,.6,.56];function P8(i,t,e,n=!1){let s=t*77+i.length*13+5;if(["palm","desert","canal"].includes(i))return Rl("palm",s,e,t);if(["bamboo","spore","cactus"].includes(i))return Rl(i,s,e,t);if(i==="sakura")return si("blossom",s,e,{size:.86,tint:["#ffffff","#fff4f6","#ffd9e0"][t%3]});if(i==="pine"||i==="snow"||i==="tundra")return si("pine",s,e,{size:i==="snow"?.8:.9,snow:i==="snow"||n,tint:["#d8e4d0","#e6efdc","#c9dcd6","#f0e2c4","#cfe0d2"][t]});if(i==="cypress")return si("column",s,e,{size:.86,tint:"#a9bb9a"});if(i==="savanna")return si("spread",s,e,{size:.92,tint:C8,dye:!0,flat:.36});if(i==="marsh")return si("spread",s,e,{size:.72,marsh:!0,tint:"#b9cbb0"});if(i==="cloudwood")return si("oak",s,e,{size:1.28,tint:"#b4cdb0"});if(i==="sky")return si("ash",s,e,{size:.9,tint:"#d5f0dc"});if(["town","forest"].includes(i)){let r=i==="forest"?1.32:.88;return si(t===2?"aspen":t%2?"ash":"oak",s,e,{size:r,tint:["#dfe9cf","#e2efd2","#ffffff","#f2f5d6","#cfe3d4"][t]})}return null}function F2(i,t,e){let n=new Map;for(let s of t.photo||[])n.has(s[0])||n.set(s[0],[]),n.get(s[0]).push(s);for(let[s,r]of n){let a="planted:"+s+e;mr.has(a)||mr.set(a,s==="coconut"?Rl("palm",34,e):s==="rush"?kl(rand(552),{habitat:"bog",tall:1.08}):s==="dune"?kl(rand(231),{habitat:"meadow",dye:!0,tint:[.78,.66,.32],tall:.82}):s.startsWith("clump:")?p2(s.slice(6),e,r[0][6]):si(s,21,e,{tint:"#fff2f5"}));let o=new ga(mr.get(a),s==="coconut"?Va:gr,r.length);r.forEach(([,l,c,h,u,f],d)=>{En.position.set(l,c,h),En.rotation.set(0,f,0),Array.isArray(u)?En.scale.set(...u):En.scale.setScalar(u),En.updateMatrix(),o.setMatrixAt(d,En.matrix)}),o.instanceColor=new Ur(new Float32Array(r.length*3),3),o.castShadow=o.receiveShadow=e,i.add(o)}}function I8(i,t){let e=Wl(i),n=eu(i),s=i.biome==="prairie",r=i.biome==="marsh",a=e?"frost":n?"scrub":s?"meadow":r?"bog":["palm","coral","canal"].includes(i.biome)?"palm":t===1?"fern":"bush",o=n||e||t===2?null:i.type==="sakura"?"#ffd4da":["#f0c65c","#fff6da","#e78560","#b68ce4","#eed382"][i.style];return kl(rand(571+i.style+t*701),{habitat:t?a:"",flower:o,dye:e||n||s,tint:e?[.66,.62,.52]:n||s?[.8,.58,.24]:r?"#c5d3a0":"#e9f2c4",tall:s?1.34:e?.68:n?.88:.96})}var mr=new Map;function L8(i,t,e,n,s,r,a,o,l,c,h=!1){Go(i,yn,h?"sakura":"forest",0,!0,[e,n,s],r/12,Math.floor(l*51),t,!0)}function D8(i,t,e,n,s=0){let r=new ci,a=i==="spore",o=i==="volcano"||i==="ridge";if(i==="tundra"||i==="mesa"){let l=i==="tundra";for(let c=0;c<4;c++){let h=(l?4:18)*(1-c*.19);r.part("cliff",l?"#71b4db":"#b74629",c*2,h*.39,At(c)*3,3,h,3,c),r.part("cliff",l?"#effbff":"#f78d51",c*2,h*.89,At(c)*3,2.56,h*.18,2.6,c)}}else if(i==="prairie")for(let l=0;l<9;l++){let c=Ht(l*2.4)*2,h=At(l*2.4)*2,u=1+e()*3;r.tri([c-.25,-1,h],[c+.25,-1,h+.3],[c+1,u,h],"#bb8c29"),r.part("ball","#ffda78",c+1,u,h,.25,.96,.29)}else if(o){let l=i==="volcano"?"#47324b":"#9c392d";if(r.part("cliff",l,0,3,0,6,14,5,.6),r.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let c=0;c<6;c++)r.part("ball","#562738",Ht(c)*5,1,At(c)*5,2,4*e(),3)}else if(i==="crystal"){if(Jh(r,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let l=0;l<5;l++)Jh(r,Ht(l)*4,-2,At(l)*4,7+e()*9,l%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(r.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let l of[-1,1])r.bar("#379851",[0,4+l,0],[4*l,6+l,0],1),r.bar("#61b356",[4*l,6+l,0],[4*l,11+l,0],1),r.part("round","#fd5866",4*l,11+l,0,1.1,.92,1.25)}else if(i==="coral"&&n)N2(r,0,0,0,1.5,e);else if(a){let l=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(r.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),r.part(n?"round":"ball",l,0,14,0,8,4.9,8),n){r.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let c=0;c<16;c++){let h=c*2.4,u=2+e()*5;r.part("ball","#ffedc3",Ht(h)*u,14+4.85*$h(1-u*u/64),At(h)*u,1,.45,1)}}}else Go(r,yn,i,t,n,[0,0,0],1,s);return r.finish(yr).geometry}function U8(i,t){let e=new ci,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let c=t()*6-3,h=t()*6-3,u=.32+t()*.84;e.tri([c-.17,-.4,h],[c+.21,-.32,h+.08],[c+.42,u,h+.24],l%4?a:o)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let c=0;c<3;c++){let h=c*.66,u=1.32-t()*.64,f=At(c);for(let d=0;d<5;d++){let p=d*Bn/5;e.tri([h,u,f],[h+Ht(p)*.48,u+.35,f+At(p)*.48],[h+Ht(p+1)*.5,u+.22,f+At(p+1)*.5],c===0?"#fffbe1":l)}e.tri([h-.12,u+.12,f],[h+.17,u+.12,f+.08],[h,u+.37,f+.14],"#ffd749")}}for(let l=0;l<5;l++){let c=t()*6-3,h=t()*6-3,u=t()*Bn,f=.13+t()*.32;if(l<2||r||s)e.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",c,.04,h,f,f*.61,f*.81,u);else{let d=Ht(u)*f,p=At(u)*f,g=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([c-d,.06,h-p],[c+p*.5,.12,h-d*.5],[c+d,.06,h+p],g),e.tri([c-d,.06,h-p],[c-p*.5,.07,h+d*.5],[c+d,.06,h+p],g)}}return e.finish(yr).geometry}function k8(i,t){let e=new ci;return Go(e,yn,i,0,t),e.finish(yr).geometry}function D2(i,t,e,n){let s=n===3,r=s?48:144,a=ae&&s?[]:null,o=a?Math.floor(rand(1441+t*47131+e*7919+i.id*941)()*3):0,l=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),c=[],h=[],u=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),f=s?u||i.type==="snow"?33:115:u?7:i.type==="forest"?30:16;for(let b=0;b<f;b++){let M=(t+l())*r,R=(e+l())*r,w=.65+l()*.86,E=l()*Bn,I=At(M*.015+i.id)*Ht(R*.012)+.41*At(R*.027+M*.023);if(I<-.53||coastDistance(i,M,R)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&Kt(M)>26&&Kt(M)<171&&Kt(R)<181||roadDistance(i,M,R)<(s?5.5:15)||i.districts.some(k=>{let B=M-k.x,z=R-k.z;if(k.kind==="ward")return Kt(B*k.dz-z*k.dx)<40&&Kt(B*k.dx+z*k.dz)<k.end/2+23;if(!s&&k.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&Kt(M)<183&&Kt(R)<189)return!0;if(k.kind==="capital")return Kt(B)<212&&Kt(z)<212||Kt(B)<46&&z>0&&z<320;if(k.kind==="town"||k.kind==="port"){let D=k.kind==="town"?148:122;if(Kt(B)<D&&Kt(z)<70||Kt(z)<D&&Kt(B)<70)return!0}return["port","manor","farm"].includes(k.kind)?Kt(B)<94&&Kt(z)<106:s?k.kind==="town"&&Kt(B)<69&&Kt(z)<69:B*B+z*z<(k.kind==="town"?100:120)**2||Kt(B)<34&&z>0&&z<211}))continue;let y=n===0?tu(i,M,R,coastDistance(i,M,R)):An(i,M,R,a);En.position.set(M,y,R),En.rotation.set(0,E,0);let P=w*(s?.91:1.02+.42*I);En.scale.set(P,P*(s?1:1.1+.25*At(M)),P);let U=Bi(i,M,R);if(h.push(U.dark,U.magic,U.play),En.scale.y*=1+.32*U.magic+.29*U.dark,En.updateMatrix(),a){let k=En.matrix.elements;k[1]=k[0]*a[0]+k[2]*a[1],k[9]=k[8]*a[0]+k[10]*a[1]}c.push(...En.matrix.elements)}if(!c.length)return null;let d=Bi(i,(t+.5)*r,(e+.5)*r),p=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<d.power*.78,g=d.play>.48?"candy":d.dark>.39?"thorn":"gem",x=ae&&Wl(i),m=ae&&eu(i),_=ae||s||p||!["forest","town","sakura","sky","savanna","marsh","cloudwood"].includes(i.biome)?0:Math.abs(t*7+e*11+i.id)%3,T=a?i.biome+":"+i.style+":under"+o+":"+x+":"+m:p?g+n+(x?"ice":m?"dry":""):i.biome+":"+i.style+":"+n+":"+_+(x?"ice":m?"dry":"");if(ae&&!mr.has(T)){let b=n===2,M=p&&x&&g!=="thorn"?si("pine",61,b,{size:.86,snow:!0,tint:"#c9dcd8"}):p?g==="thorn"?si("bare",91,b,{size:.95}):g==="candy"?si("blossom",37,b,{size:1.05}):m?si("spread",53,b,{size:.8,tint:[.5,.56,.36],dye:!0,flat:.42}):si("ash",53,b,{size:.95,tint:R8,dye:!0}):s?I8(i,o):P8(i.biome,i.style,b,x);M&&mr.set(T,M)}mr.has(T)||mr.set(T,p?k8(g,n===2):s?U8(i,rand(571)):D8(i.biome,i.style,rand(159+i.style),n===2,_));let v=mr.get(T),S=new ga(v,v.userData.solidPlant?Va:v.userData.photo?gr:v.attributes.uv?zh(yr):yr,c.length/16);return S.instanceMatrix.array.set(c),S.instanceColor=new Ur(new Float32Array(h),3),S.castShadow=n===2,S.receiveShadow=n>=2,S}function N8(i){let t=[],e=new ci,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let h=0;h<l;h++){let u=h*2.4+i.id*.37,f=.21+n()*.61,d=Ht(u)*i.w*f,p=At(u)*i.h*f;h||(d=-Ii(451,i.w*.23),p=-Ii(874,i.h*.31));let g=coastDistance(i,d,p);if(g<270||i.sites.some(I=>xs(d-I.x,p-I.z)<450)||roadDistance(i,d,p)<360)continue;let x=Ii(g*.95,(h?185+n()*416:526)*(i.relief==="dunes"?.48:1)),m=i.type==="volcano"&&h%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(h+i.id)%5],_=s||i.biome==="tundra"||m==="horn"&&x>470&&i.relief==="cordillera",T=Ii(roadDistance(i,d,p)*.74,g*.72,...i.sites.map(I=>(xs(d-I.x,p-I.z)-(I.kind==="capital"?275:165))*.72),x*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[m]),v=n()*Bn,S=n()*.44-.22,b=n()*Bn,M=An(i,d,p)+x*.9,R={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[m],w=[],E=18;t.push([d,p,T*(m==="spine"?.36:.68)+2]);for(let I=0;I<R.length;I++){let V=[],y=[0,.15,.36,.56,.75,.9,.97,1][I];for(let P=0;P<E;P++){let U=P*Bn/E,k=.14*At(5*U+v+y)+.095*Ht(8*U-2*y)+.11*At(3*U+v),B=R[I]*(.94+k+.05*n()),z=T*(B*Ht(U)+y*S),D=T*B*At(U)*(m==="spine"?.5:.87),C=d+z*Ht(b)-D*At(b),F=p+D*Ht(b)+z*At(b),N=M-x*(1-y)*.93;I?I<7&&(N+=x*((n()-.5)*.072+.09*k+.038*At(4*U+v))):N=Math.min(N,An(i,C,F))-32,m==="caldera"&&I>5&&(N-=x*(I===6?.17:.26)),V.push([C,N,F])}if(I===1)for(let[P,,U]of V)t.push([d+.89*(P-d),p+.89*(U-p),T*.25+2]);w.push(V)}for(let I=1;I<w.length;I++)for(let V=0;V<E;V++){let y=(V+1)%E,P=w[I-1][V],U=w[I-1][y],k=w[I][y],B=w[I][V],z=I/7,D=.5+.5*Ht(5*V+v),C=yn(r).clone().lerp(yn(a),.24+.46*z+.25*D);m==="mesa"&&C.multiplyScalar(I%2?.97:.71),_?C.lerp(yn("#f1f9ff"),ce((z-.53+.23*Ht(3*V+v))*3.8)):m==="caldera"&&I>5?C.lerp(yn("#ff6225"),I===7?.94:.35):m!=="horn"&&m!=="spine"&&C.lerp(yn(o),ce((z-.72)*3.9)*.84),e.tri(P,B,U,C),I<7&&e.tri(U,B,k,C)}}if(!e.p.length)return null;let c=e.finish(Qh);return c.userData.blocks=t,c.castShadow=!1,c}function Yh(i,t,e,n,s){let[r,a,o]=s.alien?["#323349","#424659","#93724b"]:[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,c=l?52:26,h=130/c,u=l?2:s.paving===0?1:6,f=12/u;for(let d=0;d<2;d++){let p=(g,x)=>{let m=t+(d?g:x),_=e+(d?x:g);return[m,n(m,_)+.105,_]};for(let g=-c/2;g<c/2;g++){let x=g*h;if(!(d&&Kt(x+h/2)<5))for(let m=0;m<u;m++){let _=m*f-6,T=u>2&&(m===0||m===u-1)?o:(m+g)%3?r:a,v=x+h-(l?.15:.04),S=p(x,_),b=p(v,_),M=p(v,_+f-.04),R=p(x,_+f-.04);i.tri(S,b,M,T),i.tri(M,R,S,T)}}}}function F8(i,t,e,n){let s=new ci,r=rand(i.id*7919+e*3517+6931),a=(l,c)=>An(i,l,c);if(s.blocks=[],t.kind==="center"){let l=i.id?0:-24,c=i.id?0:-74,h=a(l,c);if(i.alien?J0(s,i,l,h,c):A8(s,i,l,h,c,r,n)||w8(s,i,l,h,c,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(ii(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let u=i.type==="sakura"?2:3;for(let f of[-1,1])for(let d=0;d<u;d++){let p=f*(87+(i.type==="canal"?24:0)),g=(d-1)*119;coastDistance(i,p,g)<134||(zl(s,i,p,g,a,rand(32191+i.id*179+d*691+f),n),n&&Yh(s,p,g,a,i))}}if(i.type==="sakura"&&n)for(let u=0;u<2;u++){let f=37-36*u;for(let d=-10;d<10;d++){let p=d*2,g=h+22+.032*p*p;if(s.bar("#623944",[p,g,f],[p+2,h+22+.032*(p+2)**2,f],.083),d%2===0){s.part("round",d%4?"#f73929":"#ff9d30",p,g-1.3,f,.8,1.17,.8);for(let x of[-1,1])s.part("cylinder","#722934",p,g-1.3+x,f,.45,.33,.45);s.part("cone","#ffc960",p,g-2.86,f,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?S2(s,i,t,a,r,n,zl,Yh):t.kind==="ward"?R2(s,i,t,a,n):t.kind==="town"?(zl(s,i,t.x,t.z,a,r,n),n&&Yh(s,t.x,t.z,a,i)):P2(s,i,t.x,t.z,a,r,n,t.kind);let o=s.finish(xr);if(o.userData.blocks=s.blocks,ae&&F2(o,s,n),t.kind==="port"){o.userData.fleet=[];for(let l of[-1,1]){let c=new ci;if(!Qd(c,i,t,l))continue;let h=c.finish(xr);h.castShadow=n,o.add(h),o.userData.fleet.push(h)}}if(s.rotor){let l=s.rotor.finish(xr);l.position.set(t.x,a(t.x,t.z)+62,t.z+24),l.castShadow=n,o.add(l),o.userData.rotor=l}return o.castShadow=o.receiveShadow=n,o}function z8(i,t,e){let n=new ci,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let c=0;c<96;c++){let h=(t+s())*144,u=(e+s())*144,f=coastDistance(i,h,u);if(f<1||f>68||i.port&&Kt(h-i.port.x)<26&&Kt(u-i.port.shore)<130||roadDistance(i,h,u)<14)continue;let d=An(i,h,u),p=Bi(i,h,u),g=At(h*.044+i.id)+Ht(u*.059);if(g>.73||r&&s()<.37){let x=.45+s()*1.34;for(let m=0;m<5;m++){let _=h+At(m*2.4)*m*x,T=u+Ht(m*2.4)*m*x,v=An(i,_,T),S=(2.1-.39*m)*x;n.part("ball",m%2?"#807976":o,_,v-.16,T,S,.58*S,.74*S,m),r&&n.part("ball","#e5faff",_,v+.19*S,T,S*.95,.46*S,.72*S,m)}}else if(f>27&&!r&&!a){if(f>42&&s()<.15&&["palm","coral"].includes(i.biome))if(ae){(n.photo??=[]).push(["coconut",h,d,u,.56,g*4]);for(let m=0;m<10;m++)s()}else M8(n,h,d,u,.72,s);ae&&(n.photo??=[]).push([i.wet?"rush":"dune",h,d,u,.82+g*.09,h+u]);let x=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let m=0;m<22;m++){let _=m*2.4,T=h+2.8*At(_)*s(),v=u+2.8*Ht(_)*s(),S=d+1+s()*2.2;ae||n.tri([T-.26,d-.52,v],[T+.21,d-.5,v+.15],[T+2*At(_),S,v+Ht(_)],m%4?x:"#ead88b")}if(p.magic>.38)for(let m=0;m<3;m++)n.part("ball",p.glow,h+At(m*3)*2,d+2.16,u+Ht(m*3)*2,.46,.44,.42)}else if(f>10&&!r&&s()<.16)n.bar("#9a7550",[h-3,d+.04,u-1],[h+3,d+.19,u+1],.43),n.bar("#bb9465",[h,d+.21,u],[h-1,d+.54,u+2],.25);else if(f<26&&!r){let x=s()<.5?"#ff8958":"#ffd8bd";for(let m=0;m<5;m++){let _=m*Bn/5;n.tri([h-.19*Ht(_),d+.1,u+.19*At(_)],[h+.19*Ht(_),d+.12,u-.19*At(_)],[h+At(_)*.85,d+.11,u+Ht(_)*.85],x)}n.part("ball",x,h,d+.09,u,.33,.18,.33)}}if(!n.p.length&&!n.photo)return null;let l=n.finish(xr);return ae&&F2(l,n,!1),l.castShadow=!1,l}function O8(i,t){let e=new Map,n=-1e6,s=0;function r(o){o&&(i.remove(o),o.isInstancedMesh?o.dispose():o.traverse(l=>{l.material.userData.routes&&(l.material.userData.routes.dispose(),l.material.dispose()),l.isInstancedMesh?l.dispose():l.geometry.dispose()}))}function a(o,l,c=!1){if(!(!c&&xs(n-o,s-l)<20)){n=o,s=l;for(let h of worlds){let m=function(b,M){if(!g.has(b)){let R=M();g.set(b,R),R&&(R.position.set(h.x,0,h.y),i.add(R))}return x.add(b),g.get(b)},T=function(b,M,R){let w=Math.floor((u-M)/b),E=Math.floor((u+M)/b),I=Math.floor((f-M)/b),V=Math.floor((f+M)/b);for(let y=w;y<=E;y++)for(let P=I;P<=V;P++){let U=(y+.5)*b,k=(P+.5)*b,B=xs(U-u,k-f);B>M||Kt(U)>1.25*h.w+b||Kt(k)>1.25*h.h+b||R(y,P,B)}},u=o-h.x,f=l-h.y,d=e.get(h);if(Kt(u)>1.25*h.w+2900||Kt(f)>1.25*h.h+2900){if(d){for(let b of d.parts.values())r(b);e.delete(h)}continue}planRoads(h);let p=d||{parts:new Map,blocks:[]},g=p.parts,x=new Set;p.rotors=[],p.fleet=[],p.blocks=[],e.set(h,p);let _=m("p",()=>N8(h));if(_)for(let b of _.userData.blocks)Kt(u-b[0])<510&&Kt(f-b[1])<510&&p.blocks.push(b);for(let b=0;b<h.districts.length;b++){let M=h.districts[b],R=xs(u-M.x,f-M.z);if(R>(M.kind==="ward"?1320:2300))continue;let w=R<(M.kind==="capital"?525:390),E=m("s"+b+":"+w,()=>F8(h,M,b,w));w&&p.blocks.push(...E.userData.blocks),E.userData.fleet&&p.fleet.push(...E.userData.fleet),E.userData.rotor&&p.rotors.push(E.userData.rotor)}T(Vl,2620,(b,M,R)=>{let w=R<645;m("g"+b+":"+M+":"+w,()=>b8(h,b,M,w))});let v=t.mode==="lite",S=t.mode==="ultra";T(144,v?650:S?1030:870,(b,M,R)=>{let w=R<(v?105:S?225:160)?2:0;m("t"+b+":"+M+":"+w,()=>D2(h,b,M,w))}),Kt(coastDistance(h,u,f))<510&&T(144,335,(b,M)=>m("beach"+b+":"+M,()=>z8(h,b,M))),T(48,v?74:S?142:113,(b,M)=>m("f"+b+":"+M,()=>D2(h,b,M,3)));for(let[b,M]of g)x.has(b)||(r(M),g.delete(b))}}}return{nearby:e,stream:a}}var B8=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function V8(i){let t=new ne,e=[],n=new Pi;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let v of[-1,1]){n.part("round","#10263d",v*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",v*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[v*2,0,-5],[v*4,2,-10],.57);let S=new Pi;S.tri([0,0,-6],[17*v,.4,1],[0,0,6],"#25a8b7"),S.tri([0,0,-6],[17*v,.4,1],[13*v,.5,-3],"#ffb23e"),S.tri([0,0,6],[17*v,.4,1],[7*v,.2,6],"#154771");for(let M=0;M<5;M++)S.part("ball","#ffe69e",(3+2*M)*v,.11*M,-2+.5*M,.63,.26,1.2);let b=S.finish();b.position.x=1.4*v,t.add(b),e.push(b)}t.add(n.finish()),i.add(t);let s=new ne,r=new Pi,a=new Pi;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let v of[-1,1])for(let S of[-1,1])r.part("cliff","#318579",4*v,3,2.35*S,1.63,8,1.54);for(let v=0;v<8;v++)r.part("ball","#47a085",6+v*1.85,7-v*.45,0,3,3-v*.32,3-v*.32),r.part("cone","#ff945f",v*2,12-v*.85,0,1.6-v*.14,4-v*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let v of[-1,1])a.part("round","#173345",-6.7,15.7,v*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,v*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,v],[-3,20,3*v],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let l=k2.clone();for(let v of[s,t])v.traverse(S=>{S.isMesh&&(S.material=l)});let c=rand(4841),h=430,u=new ze,f=new cn(new Float32Array(3*h),3),d=Array.from({length:h},()=>[c()*86,c()*48,c()*86]);u.setAttribute("position",f);let p=new xa(u,new So({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));p.material.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},p.frustumCulled=!1,i.add(p);let g={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},x=(v,S)=>v-S*Math.floor(v/S)-S*.5,m=-9999,_=0,T=!1;return(v,S,b,M,R,w,E)=>{let I=w.power*E;l.color.setRGB(1,1,1).lerp(w.stone,.73*I),l.emissive.copy(w.glow).multiplyScalar(.057*I);let V=S?.type;if(s.visible=["pine","forest","spore","cactus"].includes(V),s.visible){let C=v*.21,F=22+4*Ht(C),N=103+4*At(C);s.position.set(S.x+F,An(S,F,N),S.y+N),s.rotation.y=.28+.15*At(C),o.rotation.z=.24+.36*At(v*.8),o.rotation.x=.17*Ht(C)}xs(b-m,R-_)>330&&(m=b,_=R,T=!S);let y=v*.19,P=m+At(y)*84,U=_-(T?142:34)-Ht(y)*56,k=islandAt(P,U),B=1-ce((xs(P-b,U-R)-58)/48),z=T?4+8*At(2*y)+B*(M+52):M+55+13*At(y);if(t.position.set(P,an(z,k?An(k,P-k.x,U-k.y)+35:0),U),t.rotation.set(.09*Ht(2*y),-ai/2-y,.17*At(y),"YXZ"),e[0].rotation.z=At(v*2)*.39,e[1].rotation.z=-e[0].rotation.z,p.visible=!!g[V]||I>.015,!p.visible)return;p.material.opacity=g[V]?.84:I*.83,p.material.size=.33+.24*w.magic*E,p.material.color.setHex(g[V]||16772524).lerp(w.glow,I);let D=["snow","sakura","sky","crystal"].includes(V);for(let C=0;C<h;C++){let[F,N,L]=d[C],A=1.2+I*3.4;f.setXYZ(C,b+x(F-b+At(v+C)*A+v*2,86),M+14+x(N-M+v*(D?-3:2)+I*At(v*.81+C)*3,48),R+x(L-R+Ht(v+C)*A,86))}f.needsUpdate=!0}}var Hl=`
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
`,H8=Hl+`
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
}`,U2=ae?{sky:l2(Hl),sea:f2(Hl)}:null,G8=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,W8=Hl+`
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
}`,Ba={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function X8(i){let t=new ze,e=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,l=n()*75,c=n()*120;e.push(o,l,c,o,l,c)}t.setAttribute("position",new te(e,3));let s={clock:{value:0},force:{value:0}},r=new Vc(t,new In({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let t=new Nc({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=ae?Xf:Yc;let e=new sr,n=new Gn(61,1,.34,6500);e.fog=new Fc(13494772,57e-5);let s=new jc(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new Wc(16776703,10205642,1.85),a=new qc(16762497,0,47,1.5);e.add(s,s.target,r,a);let o={value:0},l={value:0},c=V8(e),h={value:0},u=(ae?Zd:o2)(t,e,n,o,l,h),f=gs(ae?12833757:13494772),d=gs(ae?14722434:16755322),p=gs(ae?2503247:3690377),g=new Tt,x=gs(16772816),m=gs(9555967),_=gs(16750417),T=X8(e),v={grain:Ko,surfaces:Lh,reliefs:Dh,cloudRoll:a2(rand(819)),solar:{value:vr()},luna:{value:vr()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:gs(16777215)},t:{value:0},dusk:o,night:l,horizonTint:{value:gs(16777215)},zenith:{value:gs(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:Ba.clear[4]}},S=new Ie(new Hc(5260,42,24),new In({side:Wn,vertexShader:B8,fragmentShader:ae?U2.sky:H8,uniforms:v,depthWrite:!1})),b=new Ie(new fs(2,2,96,96),new In({vertexShader:G8,fragmentShader:ae?U2.sea:W8,uniforms:v}));b.frustumCulled=!1,b.rotation.x=-ai/2,e.add(S,b);let M=rand(905),R=new ze,w=[];for(let K=0;K<120;K++)w.push((M()<.5?1:-1)*(1+M()*2),M(),M());R.setAttribute("position",new te(w,3));let E=new xa(R,new So({size:.56,color:15466495,transparent:!0,opacity:.82}));E.frustumCulled=!1,e.add(E);let I=E2(Pi,{Group:ne}),V=A2(ci,{Group:ne});e.add(I.group,V),ae&&V.traverse(K=>{K.isMesh&&K.geometry.attributes.mat&&(K.material=Qo.clone(),K.material.onBeforeCompile=$o.built(!0),K.material.customProgramCacheKey=()=>"real-boat")});let y=new ci;for(let K=0;K<4;K++){let nt=K*1.53+.32,ot=At(nt)*781,rt=Ht(nt)*781,mt=125+K*20;y.part("ball","#776355",ot,mt,rt,58,32,49),y.part("cylinder","#88bd4a",ot,mt+20,rt,44,7,44);for(let ct=0;ct<7;ct++)y.part("round","#fffdfa",ot+Ht(ct)*31,mt-9,rt+At(ct)*31,26,12,24),y.part("cone","#317b4c",ot+Ht(ct)*26,mt+33,rt+At(ct)*26,8,26,8);y.part("cylinder","#ffdf9d",ot,mt+38,rt,10,31,10),y.part("cone","#198287",ot,mt+66,rt,13,29,13)}let P=y.finish();e.add(P);let U=new ci;for(let K=0;K<45;K++){let nt=K*2.4,ot=69+M()*270,rt=38+M()*117,mt=At(nt)*ot,ct=Ht(nt)*ot;U.part("round",K%3?"#ff6b32":"#ffb44e",mt,rt,ct,1.65,2.7,1.65),U.part("cylinder","#77333d",mt,rt-2,ct,1.27,.42,1.27),U.part("ball","#fff3ad",mt,rt-2.3,ct,.74,.85,.74),U.part("box","#e34530",mt,rt-3.61,ct,.25,2,.13)}let k=U.finish(xr);k.castShadow=!1,e.add(k);let B=[];for(let K=0;K<9;K++){let nt=new ne;for(let ot of[-1,1]){let rt=new ci;rt.tri([0,0,0],[ot*2,.5,0],[0,0,1.1],"#fffefa"),rt.tri([ot*2,.5,0],[ot*3.4,.22,.6],[0,0,1.1],"#fffbec"),nt.add(rt.finish())}B.push(nt),e.add(nt)}let z={mode:"balanced"},{nearby:D,stream:C}=O8(e,z),F=$0(e,ci,An),N=g2(e,Pi,An),L=b2(e,Pi,An,worlds,climateAt),A=i2(e,Pi,An,worlds),O=t2(e,Pi,An),W=w2(e,Pi,An),q=v2(Pi,e,An,D),Y=ai,Z=1,G=0,H=0,$=0;function et(){let K=z.mode==="lite",nt=z.mode==="ultra",ot=K?82e4:nt?4e6:185e4;Z=Math.min(nt?an(1.35,devicePixelRatio||1):devicePixelRatio||1,K?.87:nt?2.35:1.55,$h(ot/(innerWidth*innerHeight))),t.setPixelRatio(Z),t.setSize(globalThis.pirateViewport?.width||innerWidth,globalThis.pirateViewport?.height||innerHeight,!1),n.aspect=(globalThis.pirateViewport?.width||innerWidth)/(globalThis.pirateViewport?.height||innerHeight),n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}et(),addEventListener("resize",et);function X(K,nt,ot,rt,mt){let ct=player.x,J=player.y,j=K/1e3,lt=Bl(nt,ct,J),{weather:xt,strength:vt,offshore:gt,coast:Dt}=nt?{weather:nt.weather,strength:1}:climateAt(ct,J),[wt,Nt,yt,ft,St]=Ba[xt]||Ba.clear,Ct=ft*vt,Ut=xt==="aurora"?vt:0,Pt=Ht(j*Bn/360),It=l.value=ce((.08-Pt)*2.3),bt=o.value=ce(1-Kt(Pt-.08)*2.1),Rt=j*Bn/360,at=v.solar.value.set(.47-.38*At(Rt),.41*Pt+.044,-.88).normalize(),Lt=v.luna.value.set(-.36+.4*At(Rt),-.42*Pt+.03,-.9).normalize();s.intensity=(2.32-It*1.16)*(1-Ct*.61),s.color.copy(x).lerp(_,bt).lerp(m,It),r.intensity=1.91-.97*It-.31*bt,r.color.setHex(16776703).lerp(m,It).lerp(yn(wt),vt*.25),e.fog.color.copy(f).lerp(yn(wt),vt).lerp(d,bt*.91).lerp(p,It*.94),e.fog.density=Ba.clear[4]+(St-Ba.clear[4])*vt;let Q=nt||Dt,st=Q?Bi(Q,ct-Q.x,J-Q.y):Da,ht=nt?1:1-ce(gt/650),pt=st.dark*ht,Et=st.magic*ht,Ot=st.power*ht;a.position.set(ct,lt+6,J),a.intensity=(3+41*It)*pt,c(j,nt,ct,lt,J,st,ht),v.gloom.value=pt,v.spell.value=Et,v.joy.value=st.play*ht,v.ember.value=st.red*ht,v.realmSky.value.copy(st.sky).lerp(yn(9413557),ae?.45:0).multiplyScalar(1-.83*It).convertLinearToSRGB(),(ae?e.fog.color.lerp(g.copy(st.fog).lerp(yn(11451590),.5),Ot*.72):e.fog.color.lerp(st.fog,Ot*.89)).multiplyScalar(1-Ot*.66*It),e.fog.density+=st.mist*ht,s.intensity*=1-.63*pt+.17*Et,s.color.lerp(st.glow,Ot*.31),r.color.lerp(st.fog,Ot*.48),r.intensity*=1-.41*pt+.15*Et,v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.zenith.value.copy(yn(Nt)).multiplyScalar(1-It*.92).convertLinearToSRGB(),v.fogfall.value=e.fog.density,v.veil.value=vt*yt,v.storm.value=Ct,v.t.value=j,v.curtain.value=Ut*(.56+.44*It),v.bow.value=(1-pt)*(xt==="bloom"||xt==="rain"?vt:0)*(1-It),h.value=Q?.alien?ht:0,h.value&&(q0(Q.alien,ht,e,r,s,v,It),v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.fogfall.value=e.fog.density),T(j,Ct),C(ct,J),Ha.value.y=-1e4,O(j,nt,ct,J,z.mode,Ha.value),X.visitor=A.update(j,nt,ct,J,z.mode),L(j,nt,ct,lt,J),N(j,nt,ct,J),X.action=F(j,nt,ct,J);for(let fe of D.values())fe.fleet.forEach((Me,$n)=>Me.position.y=.26*At(j*1.6+$n*2));q(j,nt,ct,J,st,z.mode),W(j,nt,ct,J,It,dir,gt);for(let fe of D.values())for(let Me of fe.rotors)Me.rotation.z=j*.44;b.position.set(ct,0,J),S.position.set(ct,lt,J),P.position.set(ct,an(lt+40,nt?.type==="sky"?525:154)+At(j*.3)*6,J),k.visible=!!nt&&["spore","sakura","town"].includes(nt.type),k.visible&&k.position.set(nt.x+At(j*.13)*21,23+At(j*.31)*7,nt.y+Ht(j*.11)*19),P.visible=nt?.type==="sky"||xt==="bloom"&&vt>.45,s.target.position.set(ct,lt,J),s.position.copy(at).lerp(Lt,It),s.position.y=an(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let fe=0;fe<B.length;fe++){let Me=B[fe],$n=j*.11+fe*.74;Me.position.set(ct+At($n)*(90+12*fe),38+lt+At(fe*5)*12,J+Ht($n)*131),Me.rotation.y=$n,Me.children[0].rotation.z=At(j*4+fe)*.4,Me.children[1].rotation.z=-Me.children[0].rotation.z}if(Ga.value=j,I.group.userData.tick(j,walking,gait),V.userData.tick(j,walking),(walking||dir===-ai/2)&&(Y=ai/2-dir),!walking&&I.group.userData.bones){let fe=an(0,Ht(Y+ot));I.group.userData.bones.head.rotation.x-=fe*Ii(.21,an(0,rt-.11)*.54)}I.group.visible=!!nt&&!mt,V.visible=!nt&&!mt;let Xt=nt&&typeof jumpHeight=="function"?jumpHeight():0;I.group.position.set(ct,lt+Xt+(walking?.19*Kt(At(gait)):0),J),I.group.rotation.y=Y;for(let fe=0;fe<2;fe++){let Me=walking?At(gait+fe*ai):0;I.legs[fe].rotation.x=Me*.69+Xt*(fe?.15:-.2),I.arms[fe].rotation.x=-Me*.52-Xt*.26}let kt=At(ct*.086+J*.044+j*1.45)+.57*Ht(ct*.14-J*.094-j*1.93);V.position.set(ct,.16+kt*(.26+.23*Ct),J),V.rotation.set(.03*At(j),Y,.055*At(1.5*j),"YXZ");let Gt=(nt?25:42)/zoom,Wt=nt?5.5+Xt*(mt?1:.32):9;if(E.visible=walking&&!nt,E.visible){E.position.set(ct,0,J),E.rotation.y=Y;let fe=R.attributes.position;for(let Me=0;Me<120;Me++){let $n=(w[Me*3+2]+j*1.3)%1;fe.setXYZ(Me,w[Me*3]*(1+$n*1.9),.15+w[Me*3+1]*(1-$n),-3-23*$n)}fe.needsUpdate=!0}if(mt)n.position.set(ct,lt+Wt,J),n.lookAt(ct+At(ot),lt+Wt+Math.tan(.28-rt),J-Ht(ot));else{let fe=ct-At(ot)*Gt*Ht(rt),Me=J+Ht(ot)*Gt*Ht(rt),$n=islandAt(fe,Me);n.position.set(fe,an(lt+Wt+At(rt)*Gt,2+Bl($n,fe,Me)),Me),n.lookAt(ct,lt+Wt+Gt*.173,J)}Gl.value.set(ct,lt+3,J),u();let le=K-G;G=K,le>0&&le<2e3&&($+=le,++H===25&&(z.mode!=="ultra"&&$/25>32&&Z>.77&&(Z*=.83,t.setPixelRatio(Z)),$=H=0))}return X.grade=(K,nt,ot,rt,mt)=>Math.abs(Bl(K,nt+rt*10,ot+mt*10)-Bl(K,nt,ot))*.1,X.landAt=K=>{let nt=islandAt(K.x,K.y);if(!nt)return;C(K.x,K.y,!0);let ot=D.get(nt).blocks.slice();if(nt.type==="ridge"){for(let[mt,ct]of D)if(mt!==nt&&mt.type==="ridge")for(let[J,j,lt]of ct.blocks)ot.push([J+mt.x-nt.x,j+mt.y-nt.y,lt])}let rt=(mt,ct)=>!ot.some(([J,j,lt])=>(mt-nt.x-J)**2+(ct-nt.y-j)**2<lt*lt);if(!rt(K.x,K.y))for(let mt=3;mt<an(nt.w,nt.h);mt+=3)for(let ct=0;ct<36;ct++){let J=K.x+At(ct*Bn/36)*mt,j=K.y+Ht(ct*Bn/36)*mt;if(rt(J,j)&&islandAt(J,j)===nt){K.x=J,K.y=j;return}}},X.blocked=(K,nt)=>{let ot=islandAt(K,nt),rt=D.get(ot);if(!rt)return!1;function mt(ct,J){return J.blocks.some(([j,lt,xt])=>{let vt=ct.x+j,gt=ct.y+lt,Dt=(K-vt)**2+(nt-gt)**2;return Dt<xt*xt&&Dt<(player.x-vt)**2+(player.y-gt)**2})}if(mt(ot,rt))return!0;if(ot.type==="ridge"){for(let[ct,J]of D)if(ct!==ot&&ct.type==="ridge"&&mt(ct,J))return!0}return!1},X.legend=Nl,X.sightings=L.sites,X.quality=K=>{if(!["lite","balanced","ultra"].includes(K)||K===z.mode)return;z.mode=K,$=H=0,Ih.value=K==="lite"?0:1;let nt=K==="ultra"?2048:K==="lite"?512:1024;s.shadow.mapSize.set(nt,nt),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),t.shadowMap.enabled=K!=="lite",et(),C(player.x,player.y,!0)},X.operate=F.activate,X.skySpecies=Vh,X.visitors=A,X.population=K=>[Kd(K),Nl(K)].filter(Boolean).join(" \xB7 "),X.realm=Bi,X.routeNames=Wd,X};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
