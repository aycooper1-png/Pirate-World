/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var W2=0,fu=1,X2=2;var Zc=1,j1=2,Ts=3,tr=0,Xn=1,Pn=2,Qs=0,fo=1,hu=2,uu=3,du=4,q2=5,Cr=100,j2=101,Y2=102,Z2=103,J2=104,$2=200,Q2=201,K2=202,tp=203,Rf=204,Pf=205,ep=206,np=207,ip=208,sp=209,rp=210,op=211,ap=212,cp=213,lp=214,If=0,Lf=1,Df=2,mo=3,Uf=4,Nf=5,kf=6,Ff=7,Y1=0,fp=1,hp=2,Ks=0,up=1,dp=2,pp=3,mp=4,gp=5,xp=6,vp=7,pu="attached",yp="detached",R0=300,go=301,xo=302,zf=303,Of=304,Jc=306,Ui=1e3,Ir=1001,Bf=1002,Ti=1003,_p=1004;var ja=1005;var di=1006,jl=1007;var Si=1008;var Rs=1009,P0=1010,I0=1011,pa=1012,Z1=1013,$i=1014,Ji=1015,ba=1016,J1=1017,$1=1018,vo=1020,L0=35902,D0=1021,U0=1022,Di=1023,N0=1024,k0=1025,ho=1026,yo=1027,Q1=1028,K1=1029,F0=1030,th=1031;var eh=1033,Mc=33776,wc=33777,Sc=33778,Tc=33779,Vf=35840,Hf=35841,Gf=35842,Wf=35843,Xf=36196,qf=37492,jf=37496,Yf=37808,Zf=37809,Jf=37810,$f=37811,Qf=37812,Kf=37813,t1=37814,e1=37815,n1=37816,i1=37817,s1=37818,r1=37819,o1=37820,a1=37821,Ec=36492,c1=36494,l1=36495,z0=36283,f1=36284,h1=36285,u1=36286;var Ac=2300,d1=2301,Yl=2302,mu=2400,gu=2401,xu=2402;var bp=3200,Mp=3201;var nh=0,wp=1,$s="",Rn="srgb",Ao="srgb-linear",$c="linear",ke="srgb";var Yr=7680;var vu=519,Sp=512,Tp=513,Ep=514,O0=515,Ap=516,Cp=517,Rp=518,Pp=519,yu=35044;var _u="300 es",As=2e3,Cc=2001,er=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Zl=Math.PI/180,p1=180/Math.PI;function Co(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function hi(i,t,e){return Math.max(t,Math.min(e,i))}function Ip(i,t){return(i%t+t)%t}function Jl(i,t,e){return(1-e)*i+e*t}function na(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function fi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var se=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},he=class i{constructor(t,e,n,s,r,a,o,h,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,c)}set(t,e,n,s,r,a,o,h,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=h,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],h=n[6],c=n[1],f=n[4],u=n[7],l=n[2],d=n[5],p=n[8],g=s[0],x=s[3],m=s[6],y=s[1],S=s[4],v=s[7],w=s[2],b=s[5],T=s[8];return r[0]=a*g+o*y+h*w,r[3]=a*x+o*S+h*b,r[6]=a*m+o*v+h*T,r[1]=c*g+f*y+u*w,r[4]=c*x+f*S+u*b,r[7]=c*m+f*v+u*T,r[2]=l*g+d*y+p*w,r[5]=l*x+d*S+p*b,r[8]=l*m+d*v+p*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*h+s*r*c-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],f=t[8],u=f*a-o*c,l=o*h-f*r,d=c*r-a*h,p=e*u+n*l+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=u*g,t[1]=(s*c-f*n)*g,t[2]=(o*n-s*a)*g,t[3]=l*g,t[4]=(f*e-s*h)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*h-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let h=Math.cos(r),c=Math.sin(r);return this.set(n*h,n*c,-n*(h*a+c*o)+a+t,-s*c,s*h,-s*(-c*a+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply($l.makeScale(t,e)),this}rotate(t){return this.premultiply($l.makeRotation(-t)),this}translate(t,e){return this.premultiply($l.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},$l=new he;function B0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lp(){let i=Rc("canvas");return i.style.display="block",i}var bu={};function ha(i){i in bu||(bu[i]=!0,console.warn(i))}function Dp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Up(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Np(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var we={enabled:!0,workingColorSpace:Ao,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ke&&(i.r=Cs(i.r),i.g=Cs(i.g),i.b=Cs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ke&&(i.r=uo(i.r),i.g=uo(i.g),i.b=uo(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$s?$c:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Cs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function uo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mu=[.64,.33,.3,.6,.15,.06],wu=[.2126,.7152,.0722],Su=[.3127,.329],Tu=new he().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eu=new he().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);we.define({[Ao]:{primaries:Mu,whitePoint:Su,transfer:$c,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:wu,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:Mu,whitePoint:Su,transfer:ke,toXYZ:Tu,fromXYZ:Eu,luminanceCoefficients:wu,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}});var Zr,m1=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zr===void 0&&(Zr=Rc("canvas")),Zr.width=t.width,Zr.height=t.height;let n=Zr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rc("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Cs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cs(e[n]/255)*255):e[n]=Cs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kp=0,Pc=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=Co(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ql(s[a].image)):r.push(Ql(s[a]))}else r=Ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?m1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Fp=0,qn=class i extends er{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ir,s=Ir,r=di,a=Si,o=Di,h=Rs,c=i.DEFAULT_ANISOTROPY,f=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=Co(),this.name="",this.source=new Pc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new he,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==R0)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ui:t.x=t.x-Math.floor(t.x);break;case Ir:t.x=t.x<0?0:1;break;case Bf:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ui:t.y=t.y-Math.floor(t.y);break;case Ir:t.y=t.y<0?0:1;break;case Bf:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=R0;qn.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,c=h[0],f=h[4],u=h[8],l=h[1],d=h[5],p=h[9],g=h[2],x=h[6],m=h[10];if(Math.abs(f-l)<.01&&Math.abs(u-g)<.01&&Math.abs(p-x)<.01){if(Math.abs(f+l)<.1&&Math.abs(u+g)<.1&&Math.abs(p+x)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(d+1)/2,w=(m+1)/2,b=(f+l)/4,T=(u+g)/4,C=(p+x)/4;return S>v&&S>w?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=b/n,r=T/n):v>w?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=b/s,r=C/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=T/r,s=C/r),this.set(n,s,r,e),this}let y=Math.sqrt((x-p)*(x-p)+(u-g)*(u-g)+(l-f)*(l-f));return Math.abs(y)<.001&&(y=1),this.x=(x-p)/y,this.y=(u-g)/y,this.z=(l-f)/y,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},g1=class extends er{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:di,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new qn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Pc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends g1{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_o=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var x1=class extends qn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ti,this.minFilter=Ti,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let h=n[s+0],c=n[s+1],f=n[s+2],u=n[s+3],l=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(o===0){t[e+0]=h,t[e+1]=c,t[e+2]=f,t[e+3]=u;return}if(o===1){t[e+0]=l,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(u!==g||h!==l||c!==d||f!==p){let x=1-o,m=h*l+c*d+f*p+u*g,y=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){let w=Math.sqrt(S),b=Math.atan2(w,m*y);x=Math.sin(x*b)/w,o=Math.sin(o*b)/w}let v=o*y;if(h=h*x+l*v,c=c*x+d*v,f=f*x+p*v,u=u*x+g*v,x===1-o){let w=1/Math.sqrt(h*h+c*c+f*f+u*u);h*=w,c*=w,f*=w,u*=w}}t[e]=h,t[e+1]=c,t[e+2]=f,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],h=n[s+1],c=n[s+2],f=n[s+3],u=r[a],l=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+f*u+h*d-c*l,t[e+1]=h*p+f*l+c*u-o*d,t[e+2]=c*p+f*d+o*l-h*u,t[e+3]=f*p-o*u-h*l-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,c=o(n/2),f=o(s/2),u=o(r/2),l=h(n/2),d=h(s/2),p=h(r/2);switch(a){case"XYZ":this._x=l*f*u+c*d*p,this._y=c*d*u-l*f*p,this._z=c*f*p+l*d*u,this._w=c*f*u-l*d*p;break;case"YXZ":this._x=l*f*u+c*d*p,this._y=c*d*u-l*f*p,this._z=c*f*p-l*d*u,this._w=c*f*u+l*d*p;break;case"ZXY":this._x=l*f*u-c*d*p,this._y=c*d*u+l*f*p,this._z=c*f*p+l*d*u,this._w=c*f*u-l*d*p;break;case"ZYX":this._x=l*f*u-c*d*p,this._y=c*d*u+l*f*p,this._z=c*f*p-l*d*u,this._w=c*f*u+l*d*p;break;case"YZX":this._x=l*f*u+c*d*p,this._y=c*d*u+l*f*p,this._z=c*f*p-l*d*u,this._w=c*f*u-l*d*p;break;case"XZY":this._x=l*f*u-c*d*p,this._y=c*d*u-l*f*p,this._z=c*f*p+l*d*u,this._w=c*f*u+l*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],h=e[9],c=e[2],f=e[6],u=e[10],l=n+o+u;if(l>0){let d=.5/Math.sqrt(l+1);this._w=.25/d,this._x=(f-h)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-h)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(h+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(h+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(hi(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,h=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*h,this._y=s*f+a*h+r*o-n*c,this._z=r*f+a*c+n*h-s*o,this._w=a*f-n*o-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(h),f=Math.atan2(c,o),u=Math.sin((1-e)*f)/c,l=Math.sin(e*f)/c;return this._w=a*u+this._w*l,this._x=n*u+this._x*l,this._y=s*u+this._y*l,this._z=r*u+this._z*l,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Au.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Au.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,h=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+h*c+a*u-o*f,this.y=n+h*f+o*c-r*u,this.z=s+h*u+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kl.copy(this).projectOnVector(t),this.sub(Kl)}reflect(t){return this.sub(Kl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(hi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Kl=new nt,Au=new ye,fs=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ji.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ji.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ji.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ji):ji.fromBufferAttribute(r,a),ji.applyMatrix4(t.matrixWorld),this.expandByPoint(ji);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ya.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ya.copy(n.boundingBox)),Ya.applyMatrix4(t.matrixWorld),this.union(Ya)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ji),ji.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ia),Za.subVectors(this.max,ia),Jr.subVectors(t.a,ia),$r.subVectors(t.b,ia),Qr.subVectors(t.c,ia),Xs.subVectors($r,Jr),qs.subVectors(Qr,$r),br.subVectors(Jr,Qr);let e=[0,-Xs.z,Xs.y,0,-qs.z,qs.y,0,-br.z,br.y,Xs.z,0,-Xs.x,qs.z,0,-qs.x,br.z,0,-br.x,-Xs.y,Xs.x,0,-qs.y,qs.x,0,-br.y,br.x,0];return!tf(e,Jr,$r,Qr,Za)||(e=[1,0,0,0,1,0,0,0,1],!tf(e,Jr,$r,Qr,Za))?!1:(Ja.crossVectors(Xs,qs),e=[Ja.x,Ja.y,Ja.z],tf(e,Jr,$r,Qr,Za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ji).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ji).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_s[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_s[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_s[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_s[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_s[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_s[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_s[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_s[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_s),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},_s=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],ji=new nt,Ya=new fs,Jr=new nt,$r=new nt,Qr=new nt,Xs=new nt,qs=new nt,br=new nt,ia=new nt,Za=new nt,Ja=new nt,Mr=new nt;function tf(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Mr.fromArray(i,r);let o=s.x*Math.abs(Mr.x)+s.y*Math.abs(Mr.y)+s.z*Math.abs(Mr.z),h=t.dot(Mr),c=e.dot(Mr),f=n.dot(Mr);if(Math.max(-Math.max(h,c,f),Math.min(h,c,f))>o)return!1}return!0}var zp=new fs,sa=new nt,ef=new nt,Qi=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):zp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sa.subVectors(t,this.center);let e=sa.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sa,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ef.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sa.copy(t.center).add(ef)),this.expandByPoint(sa.copy(t.center).sub(ef))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bs=new nt,nf=new nt,$a=new nt,js=new nt,sf=new nt,Qa=new nt,rf=new nt,bo=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bs.copy(this.origin).addScaledVector(this.direction,e),bs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nf.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),js.copy(this.origin).sub(nf);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=js.dot(this.direction),h=-js.dot($a),c=js.lengthSq(),f=Math.abs(1-a*a),u,l,d,p;if(f>0)if(u=a*h-o,l=a*o-h,p=r*f,u>=0)if(l>=-p)if(l<=p){let g=1/f;u*=g,l*=g,d=u*(u+a*l+2*o)+l*(a*u+l+2*h)+c}else l=r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*h)+c;else l=-r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*h)+c;else l<=-p?(u=Math.max(0,-(-a*r+o)),l=u>0?-r:Math.min(Math.max(-r,-h),r),d=-u*u+l*(l+2*h)+c):l<=p?(u=0,l=Math.min(Math.max(-r,-h),r),d=l*(l+2*h)+c):(u=Math.max(0,-(a*r+o)),l=u>0?r:Math.min(Math.max(-r,-h),r),d=-u*u+l*(l+2*h)+c);else l=a>0?-r:r,u=Math.max(0,-(a*l+o)),d=-u*u+l*(l+2*h)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nf).addScaledVector($a,l),d}intersectSphere(t,e){bs.subVectors(t.center,this.origin);let n=bs.dot(this.direction),s=bs.dot(bs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,h,c=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,l=this.origin;return c>=0?(n=(t.min.x-l.x)*c,s=(t.max.x-l.x)*c):(n=(t.max.x-l.x)*c,s=(t.min.x-l.x)*c),f>=0?(r=(t.min.y-l.y)*f,a=(t.max.y-l.y)*f):(r=(t.max.y-l.y)*f,a=(t.min.y-l.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-l.z)*u,h=(t.max.z-l.z)*u):(o=(t.max.z-l.z)*u,h=(t.min.z-l.z)*u),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,bs)!==null}intersectTriangle(t,e,n,s,r){sf.subVectors(e,t),Qa.subVectors(n,t),rf.crossVectors(sf,Qa);let a=this.direction.dot(rf),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;js.subVectors(this.origin,t);let h=o*this.direction.dot(Qa.crossVectors(js,Qa));if(h<0)return null;let c=o*this.direction.dot(sf.cross(js));if(c<0||h+c>a)return null;let f=-o*js.dot(rf);return f<0?null:this.at(f/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,s,r,a,o,h,c,f,u,l,d,p,g,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,c,f,u,l,d,p,g,x)}set(t,e,n,s,r,a,o,h,c,f,u,l,d,p,g,x){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=h,m[2]=c,m[6]=f,m[10]=u,m[14]=l,m[3]=d,m[7]=p,m[11]=g,m[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Kr.setFromMatrixColumn(t,0).length(),r=1/Kr.setFromMatrixColumn(t,1).length(),a=1/Kr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),c=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let l=a*f,d=a*u,p=o*f,g=o*u;e[0]=h*f,e[4]=-h*u,e[8]=c,e[1]=d+p*c,e[5]=l-g*c,e[9]=-o*h,e[2]=g-l*c,e[6]=p+d*c,e[10]=a*h}else if(t.order==="YXZ"){let l=h*f,d=h*u,p=c*f,g=c*u;e[0]=l+g*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*f,e[9]=-o,e[2]=d*o-p,e[6]=g+l*o,e[10]=a*h}else if(t.order==="ZXY"){let l=h*f,d=h*u,p=c*f,g=c*u;e[0]=l-g*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*f,e[9]=g-l*o,e[2]=-a*c,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let l=a*f,d=a*u,p=o*f,g=o*u;e[0]=h*f,e[4]=p*c-d,e[8]=l*c+g,e[1]=h*u,e[5]=g*c+l,e[9]=d*c-p,e[2]=-c,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let l=a*h,d=a*c,p=o*h,g=o*c;e[0]=h*f,e[4]=g-l*u,e[8]=p*u+d,e[1]=u,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*u+p,e[10]=l-g*u}else if(t.order==="XZY"){let l=a*h,d=a*c,p=o*h,g=o*c;e[0]=h*f,e[4]=-u,e[8]=c*f,e[1]=l*u+g,e[5]=a*f,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*f,e[10]=g*u+l}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,Bp)}lookAt(t,e,n){let s=this.elements;return Mi.subVectors(t,e),Mi.lengthSq()===0&&(Mi.z=1),Mi.normalize(),Ys.crossVectors(n,Mi),Ys.lengthSq()===0&&(Math.abs(n.z)===1?Mi.x+=1e-4:Mi.z+=1e-4,Mi.normalize(),Ys.crossVectors(n,Mi)),Ys.normalize(),Ka.crossVectors(Mi,Ys),s[0]=Ys.x,s[4]=Ka.x,s[8]=Mi.x,s[1]=Ys.y,s[5]=Ka.y,s[9]=Mi.y,s[2]=Ys.z,s[6]=Ka.z,s[10]=Mi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],h=n[8],c=n[12],f=n[1],u=n[5],l=n[9],d=n[13],p=n[2],g=n[6],x=n[10],m=n[14],y=n[3],S=n[7],v=n[11],w=n[15],b=s[0],T=s[4],C=s[8],M=s[12],E=s[1],L=s[5],B=s[9],_=s[13],P=s[2],D=s[6],k=s[10],O=s[14],z=s[3],U=s[7],A=s[11],F=s[15];return r[0]=a*b+o*E+h*P+c*z,r[4]=a*T+o*L+h*D+c*U,r[8]=a*C+o*B+h*k+c*A,r[12]=a*M+o*_+h*O+c*F,r[1]=f*b+u*E+l*P+d*z,r[5]=f*T+u*L+l*D+d*U,r[9]=f*C+u*B+l*k+d*A,r[13]=f*M+u*_+l*O+d*F,r[2]=p*b+g*E+x*P+m*z,r[6]=p*T+g*L+x*D+m*U,r[10]=p*C+g*B+x*k+m*A,r[14]=p*M+g*_+x*O+m*F,r[3]=y*b+S*E+v*P+w*z,r[7]=y*T+S*L+v*D+w*U,r[11]=y*C+S*B+v*k+w*A,r[15]=y*M+S*_+v*O+w*F,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],h=t[9],c=t[13],f=t[2],u=t[6],l=t[10],d=t[14],p=t[3],g=t[7],x=t[11],m=t[15];return p*(+r*h*u-s*c*u-r*o*l+n*c*l+s*o*d-n*h*d)+g*(+e*h*d-e*c*l+r*a*l-s*a*d+s*c*f-r*h*f)+x*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*f-n*c*f)+m*(-s*o*f-e*h*u+e*o*l+s*a*u-n*a*l+n*h*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],f=t[8],u=t[9],l=t[10],d=t[11],p=t[12],g=t[13],x=t[14],m=t[15],y=u*x*c-g*l*c+g*h*d-o*x*d-u*h*m+o*l*m,S=p*l*c-f*x*c-p*h*d+a*x*d+f*h*m-a*l*m,v=f*g*c-p*u*c+p*o*d-a*g*d-f*o*m+a*u*m,w=p*u*h-f*g*h-p*o*l+a*g*l+f*o*x-a*u*x,b=e*y+n*S+s*v+r*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/b;return t[0]=y*T,t[1]=(g*l*r-u*x*r-g*s*d+n*x*d+u*s*m-n*l*m)*T,t[2]=(o*x*r-g*h*r+g*s*c-n*x*c-o*s*m+n*h*m)*T,t[3]=(u*h*r-o*l*r-u*s*c+n*l*c+o*s*d-n*h*d)*T,t[4]=S*T,t[5]=(f*x*r-p*l*r+p*s*d-e*x*d-f*s*m+e*l*m)*T,t[6]=(p*h*r-a*x*r-p*s*c+e*x*c+a*s*m-e*h*m)*T,t[7]=(a*l*r-f*h*r+f*s*c-e*l*c-a*s*d+e*h*d)*T,t[8]=v*T,t[9]=(p*u*r-f*g*r-p*n*d+e*g*d+f*n*m-e*u*m)*T,t[10]=(a*g*r-p*o*r+p*n*c-e*g*c-a*n*m+e*o*m)*T,t[11]=(f*o*r-a*u*r-f*n*c+e*u*c+a*n*d-e*o*d)*T,t[12]=w*T,t[13]=(f*g*s-p*u*s+p*n*l-e*g*l-f*n*x+e*u*x)*T,t[14]=(p*o*s-a*g*s-p*n*h+e*g*h+a*n*x-e*o*x)*T,t[15]=(a*u*s-f*o*s+f*n*h-e*u*h-a*n*l+e*o*l)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,h=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*h,c*h+s*o,0,c*o+s*h,f*o+n,f*h-s*a,0,c*h-s*o,f*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,c=r+r,f=a+a,u=o+o,l=r*c,d=r*f,p=r*u,g=a*f,x=a*u,m=o*u,y=h*c,S=h*f,v=h*u,w=n.x,b=n.y,T=n.z;return s[0]=(1-(g+m))*w,s[1]=(d+v)*w,s[2]=(p-S)*w,s[3]=0,s[4]=(d-v)*b,s[5]=(1-(l+m))*b,s[6]=(x+y)*b,s[7]=0,s[8]=(p+S)*T,s[9]=(x-y)*T,s[10]=(1-(l+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Kr.set(s[0],s[1],s[2]).length(),a=Kr.set(s[4],s[5],s[6]).length(),o=Kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Yi.copy(this);let c=1/r,f=1/a,u=1/o;return Yi.elements[0]*=c,Yi.elements[1]*=c,Yi.elements[2]*=c,Yi.elements[4]*=f,Yi.elements[5]*=f,Yi.elements[6]*=f,Yi.elements[8]*=u,Yi.elements[9]*=u,Yi.elements[10]*=u,e.setFromRotationMatrix(Yi),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=As){let h=this.elements,c=2*r/(e-t),f=2*r/(n-s),u=(e+t)/(e-t),l=(n+s)/(n-s),d,p;if(o===As)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===Cc)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=u,h[12]=0,h[1]=0,h[5]=f,h[9]=l,h[13]=0,h[2]=0,h[6]=0,h[10]=d,h[14]=p,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=As){let h=this.elements,c=1/(e-t),f=1/(n-s),u=1/(a-r),l=(e+t)*c,d=(n+s)*f,p,g;if(o===As)p=(a+r)*u,g=-2*u;else if(o===Cc)p=r*u,g=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=2*c,h[4]=0,h[8]=0,h[12]=-l,h[1]=0,h[5]=2*f,h[9]=0,h[13]=-d,h[2]=0,h[6]=0,h[10]=g,h[14]=-p,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Kr=new nt,Yi=new ve,Op=new nt(0,0,0),Bp=new nt(1,1,1),Ys=new nt,Ka=new nt,Mi=new nt,Cu=new ve,Ru=new ye,an=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],h=s[1],c=s[5],f=s[9],u=s[2],l=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(hi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(l,c),this._z=0);break;case"YXZ":this._x=Math.asin(-hi(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(hi(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-hi(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(l,d),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(hi(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-hi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(l,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Cu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Cu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ru.setFromEuler(this),this.setFromQuaternion(Ru,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Ic=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Vp=0,Pu=new nt,to=new ye,Ms=new ve,tc=new nt,ra=new nt,Hp=new nt,Gp=new ye,Iu=new nt(1,0,0),Lu=new nt(0,1,0),Du=new nt(0,0,1),Uu={type:"added"},Wp={type:"removed"},eo={type:"childadded",child:null},of={type:"childremoved",child:null},ln=class i extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=Co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new an,n=new ye,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new he}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ic,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return to.setFromAxisAngle(t,e),this.quaternion.multiply(to),this}rotateOnWorldAxis(t,e){return to.setFromAxisAngle(t,e),this.quaternion.premultiply(to),this}rotateX(t){return this.rotateOnAxis(Iu,t)}rotateY(t){return this.rotateOnAxis(Lu,t)}rotateZ(t){return this.rotateOnAxis(Du,t)}translateOnAxis(t,e){return Pu.copy(t).applyQuaternion(this.quaternion),this.position.add(Pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Iu,t)}translateY(t){return this.translateOnAxis(Lu,t)}translateZ(t){return this.translateOnAxis(Du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ms.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tc.copy(t):tc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ms.lookAt(ra,tc,this.up):Ms.lookAt(tc,ra,this.up),this.quaternion.setFromRotationMatrix(Ms),s&&(Ms.extractRotation(s.matrixWorld),to.setFromRotationMatrix(Ms),this.quaternion.premultiply(to.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Uu),eo.child=t,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Wp),of.child=t,this.dispatchEvent(of),of.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ms.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ms.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ms),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Uu),eo.child=t,this.dispatchEvent(eo),eo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,t,Hp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,Gp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,f=h.length;c<f;c++){let u=h[c];r(t.shapes,u)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(r(t.materials,this.material[h]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),c=a(t.textures),f=a(t.images),u=a(t.shapes),l=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),l.length>0&&(n.skeletons=l),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let h=[];for(let c in o){let f=o[c];delete f.metadata,h.push(f)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ln.DEFAULT_UP=new nt(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Zi=new nt,ws=new nt,af=new nt,Ss=new nt,no=new nt,io=new nt,Nu=new nt,cf=new nt,lf=new nt,ff=new nt,hf=new Re,uf=new Re,df=new Re,Rr=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Zi.subVectors(t,e),s.cross(Zi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Zi.subVectors(s,e),ws.subVectors(n,e),af.subVectors(t,e);let a=Zi.dot(Zi),o=Zi.dot(ws),h=Zi.dot(af),c=ws.dot(ws),f=ws.dot(af),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let l=1/u,d=(c*h-o*f)*l,p=(a*f-o*h)*l;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ss)===null?!1:Ss.x>=0&&Ss.y>=0&&Ss.x+Ss.y<=1}static getInterpolation(t,e,n,s,r,a,o,h){return this.getBarycoord(t,e,n,s,Ss)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Ss.x),h.addScaledVector(a,Ss.y),h.addScaledVector(o,Ss.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return hf.setScalar(0),uf.setScalar(0),df.setScalar(0),hf.fromBufferAttribute(t,e),uf.fromBufferAttribute(t,n),df.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hf,r.x),a.addScaledVector(uf,r.y),a.addScaledVector(df,r.z),a}static isFrontFacing(t,e,n,s){return Zi.subVectors(n,e),ws.subVectors(t,e),Zi.cross(ws).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Zi.subVectors(this.c,this.b),ws.subVectors(this.a,this.b),Zi.cross(ws).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;no.subVectors(s,n),io.subVectors(r,n),cf.subVectors(t,n);let h=no.dot(cf),c=io.dot(cf);if(h<=0&&c<=0)return e.copy(n);lf.subVectors(t,s);let f=no.dot(lf),u=io.dot(lf);if(f>=0&&u<=f)return e.copy(s);let l=h*u-f*c;if(l<=0&&h>=0&&f<=0)return a=h/(h-f),e.copy(n).addScaledVector(no,a);ff.subVectors(t,r);let d=no.dot(ff),p=io.dot(ff);if(p>=0&&d<=p)return e.copy(r);let g=d*c-h*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(io,o);let x=f*p-d*u;if(x<=0&&u-f>=0&&d-p>=0)return Nu.subVectors(r,s),o=(u-f)/(u-f+(d-p)),e.copy(s).addScaledVector(Nu,o);let m=1/(x+g+l);return a=g*m,o=l*m,e.copy(n).addScaledVector(no,a).addScaledVector(io,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},V0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zs={h:0,s:0,l:0},ec={h:0,s:0,l:0};function pf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Tt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Rn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,we.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=we.workingColorSpace){return this.r=t,this.g=e,this.b=n,we.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=we.workingColorSpace){if(t=Ip(t,1),e=hi(e,0,1),n=hi(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=pf(a,r,t+1/3),this.g=pf(a,r,t),this.b=pf(a,r,t-1/3)}return we.toWorkingColorSpace(this,s),this}setStyle(t,e=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Rn){let n=V0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cs(t.r),this.g=Cs(t.g),this.b=Cs(t.b),this}copyLinearToSRGB(t){return this.r=uo(t.r),this.g=uo(t.g),this.b=uo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Rn){return we.fromWorkingColorSpace(Gn.copy(this),t),Math.round(hi(Gn.r*255,0,255))*65536+Math.round(hi(Gn.g*255,0,255))*256+Math.round(hi(Gn.b*255,0,255))}getHexString(t=Rn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=we.workingColorSpace){we.fromWorkingColorSpace(Gn.copy(this),e);let n=Gn.r,s=Gn.g,r=Gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,c,f=(o+a)/2;if(o===a)h=0,c=0;else{let u=a-o;switch(c=f<=.5?u/(a+o):u/(2-a-o),a){case n:h=(s-r)/u+(s<r?6:0);break;case s:h=(r-n)/u+2;break;case r:h=(n-s)/u+4;break}h/=6}return t.h=h,t.s=c,t.l=f,t}getRGB(t,e=we.workingColorSpace){return we.fromWorkingColorSpace(Gn.copy(this),e),t.r=Gn.r,t.g=Gn.g,t.b=Gn.b,t}getStyle(t=Rn){we.fromWorkingColorSpace(Gn.copy(this),t);let e=Gn.r,n=Gn.g,s=Gn.b;return t!==Rn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Zs),this.setHSL(Zs.h+t,Zs.s+e,Zs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Zs),t.getHSL(ec);let n=Jl(Zs.h,ec.h,e),s=Jl(Zs.s,ec.s,e),r=Jl(Zs.l,ec.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gn=new Tt;Tt.NAMES=V0;var Xp=0,hs=class extends er{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=Co(),this.name="",this.blending=fo,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rf,this.blendDst=Pf,this.blendEquation=Cr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Tt(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yr,this.stencilZFail=Yr,this.stencilZPass=Yr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fo&&(n.blending=this.blending),this.side!==tr&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Rf&&(n.blendSrc=this.blendSrc),this.blendDst!==Pf&&(n.blendDst=this.blendDst),this.blendEquation!==Cr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yr&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yr&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yr&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Lc=class extends hs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Y1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var xn=new nt,nc=new se,on=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=yu,this.updateRanges=[],this.gpuType=Ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nc.fromBufferAttribute(this,e),nc.applyMatrix3(t),this.setXY(e,nc.x,nc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix3(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyMatrix4(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.applyNormalMatrix(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)xn.fromBufferAttribute(this,e),xn.transformDirection(t),this.setXYZ(e,xn.x,xn.y,xn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=na(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=fi(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=na(e,this.array)),e}setX(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=na(e,this.array)),e}setY(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=na(e,this.array)),e}setZ(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=na(e,this.array)),e}setW(t,e){return this.normalized&&(e=fi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=fi(e,this.array),n=fi(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=fi(e,this.array),n=fi(n,this.array),s=fi(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=fi(e,this.array),n=fi(n,this.array),s=fi(s,this.array),r=fi(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==yu&&(t.usage=this.usage),t}};var nr=class extends on{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dc=class extends on{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ee=class extends on{constructor(t,e,n){super(new Float32Array(t),e,n)}},qp=0,Li=new ve,mf=new ln,so=new nt,wi=new fs,oa=new fs,Cn=new nt,Fe=class i extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(B0(t)?Dc:nr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new he().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,n){return Li.makeTranslation(t,e,n),this.applyMatrix4(Li),this}scale(t,e,n){return Li.makeScale(t,e,n),this.applyMatrix4(Li),this}lookAt(t){return mf.lookAt(t),mf.updateMatrix(),this.applyMatrix4(mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(so).negate(),this.translate(so.x,so.y,so.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ee(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wi.setFromBufferAttribute(r),this.morphTargetsRelative?(Cn.addVectors(this.boundingBox.min,wi.min),this.boundingBox.expandByPoint(Cn),Cn.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(Cn)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];oa.setFromBufferAttribute(o),this.morphTargetsRelative?(Cn.addVectors(wi.min,oa.min),wi.expandByPoint(Cn),Cn.addVectors(wi.max,oa.max),wi.expandByPoint(Cn)):(wi.expandByPoint(oa.min),wi.expandByPoint(oa.max))}wi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Cn.fromBufferAttribute(o,c),h&&(so.fromBufferAttribute(t,c),Cn.add(so)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new on(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let C=0;C<n.count;C++)o[C]=new nt,h[C]=new nt;let c=new nt,f=new nt,u=new nt,l=new se,d=new se,p=new se,g=new nt,x=new nt;function m(C,M,E){c.fromBufferAttribute(n,C),f.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),l.fromBufferAttribute(r,C),d.fromBufferAttribute(r,M),p.fromBufferAttribute(r,E),f.sub(c),u.sub(c),d.sub(l),p.sub(l);let L=1/(d.x*p.y-p.x*d.y);isFinite(L)&&(g.copy(f).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(L),x.copy(u).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(L),o[C].add(g),o[M].add(g),o[E].add(g),h[C].add(x),h[M].add(x),h[E].add(x))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,M=y.length;C<M;++C){let E=y[C],L=E.start,B=E.count;for(let _=L,P=L+B;_<P;_+=3)m(t.getX(_+0),t.getX(_+1),t.getX(_+2))}let S=new nt,v=new nt,w=new nt,b=new nt;function T(C){w.fromBufferAttribute(s,C),b.copy(w);let M=o[C];S.copy(M),S.sub(w.multiplyScalar(w.dot(M))).normalize(),v.crossVectors(b,M);let L=v.dot(h[C])<0?-1:1;a.setXYZW(C,S.x,S.y,S.z,L)}for(let C=0,M=y.length;C<M;++C){let E=y[C],L=E.start,B=E.count;for(let _=L,P=L+B;_<P;_+=3)T(t.getX(_+0)),T(t.getX(_+1)),T(t.getX(_+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new on(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let l=0,d=n.count;l<d;l++)n.setXYZ(l,0,0,0);let s=new nt,r=new nt,a=new nt,o=new nt,h=new nt,c=new nt,f=new nt,u=new nt;if(t)for(let l=0,d=t.count;l<d;l+=3){let p=t.getX(l+0),g=t.getX(l+1),x=t.getX(l+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,x),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,p),h.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),o.add(f),h.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,h.x,h.y,h.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let l=0,d=e.count;l<d;l+=3)s.fromBufferAttribute(e,l+0),r.fromBufferAttribute(e,l+1),a.fromBufferAttribute(e,l+2),f.subVectors(a,r),u.subVectors(s,r),f.cross(u),n.setXYZ(l+0,f.x,f.y,f.z),n.setXYZ(l+1,f.x,f.y,f.z),n.setXYZ(l+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Cn.fromBufferAttribute(t,e),Cn.normalize(),t.setXYZ(e,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function t(o,h){let c=o.array,f=o.itemSize,u=o.normalized,l=new c.constructor(h.length*f),d=0,p=0;for(let g=0,x=h.length;g<x;g++){o.isInterleavedBufferAttribute?d=h[g]*o.data.stride+o.offset:d=h[g]*f;for(let m=0;m<f;m++)l[p++]=c[d++]}return new on(l,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],c=t(h,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let h=[],c=r[o];for(let f=0,u=c.length;f<u;f++){let l=c[f],d=t(l,n);h.push(d)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let c=n[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],f=[];for(let u=0,l=c.length;u<l;u++){let d=c[u];f.push(d.toJSON(t.data))}f.length>0&&(s[h]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],u=r[c];for(let l=0,d=u.length;l<d;l++)f.push(u[l].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},ku=new ve,wr=new bo,ic=new Qi,Fu=new nt,sc=new nt,rc=new nt,oc=new nt,gf=new nt,ac=new nt,zu=new nt,cc=new nt,Pe=class extends ln{constructor(t=new Fe,e=new Lc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ac.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let f=o[h],u=r[h];f!==0&&(gf.fromBufferAttribute(u,t),a?ac.addScaledVector(gf,f):ac.addScaledVector(gf.sub(e),f))}e.add(ac)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(r),wr.copy(t.ray).recast(t.near),!(ic.containsPoint(wr.origin)===!1&&(wr.intersectSphere(ic,Fu)===null||wr.origin.distanceToSquared(Fu)>(t.far-t.near)**2))&&(ku.copy(r).invert(),wr.copy(t.ray).applyMatrix4(ku),!(n.boundingBox!==null&&wr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,l=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=l.length;p<g;p++){let x=l[p],m=a[x.materialIndex],y=Math.max(x.start,d.start),S=Math.min(o.count,Math.min(x.start+x.count,d.start+d.count));for(let v=y,w=S;v<w;v+=3){let b=o.getX(v),T=o.getX(v+1),C=o.getX(v+2);s=lc(this,m,t,n,c,f,u,b,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let y=o.getX(x),S=o.getX(x+1),v=o.getX(x+2);s=lc(this,a,t,n,c,f,u,y,S,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let p=0,g=l.length;p<g;p++){let x=l[p],m=a[x.materialIndex],y=Math.max(x.start,d.start),S=Math.min(h.count,Math.min(x.start+x.count,d.start+d.count));for(let v=y,w=S;v<w;v+=3){let b=v,T=v+1,C=v+2;s=lc(this,m,t,n,c,f,u,b,T,C),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=x.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(h.count,d.start+d.count);for(let x=p,m=g;x<m;x+=3){let y=x,S=x+1,v=x+2;s=lc(this,a,t,n,c,f,u,y,S,v),s&&(s.faceIndex=Math.floor(x/3),e.push(s))}}}};function jp(i,t,e,n,s,r,a,o){let h;if(t.side===Xn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,t.side===tr,o),h===null)return null;cc.copy(o),cc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(cc);return c<e.near||c>e.far?null:{distance:c,point:cc.clone(),object:i}}function lc(i,t,e,n,s,r,a,o,h,c){i.getVertexPosition(o,sc),i.getVertexPosition(h,rc),i.getVertexPosition(c,oc);let f=jp(i,t,e,n,sc,rc,oc,zu);if(f){let u=new nt;Rr.getBarycoord(zu,sc,rc,oc,u),s&&(f.uv=Rr.getInterpolatedAttribute(s,o,h,c,u,new se)),r&&(f.uv1=Rr.getInterpolatedAttribute(r,o,h,c,u,new se)),a&&(f.normal=Rr.getInterpolatedAttribute(a,o,h,c,u,new nt),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let l={a:o,b:h,c,normal:new nt,materialIndex:0};Rr.getNormal(sc,rc,oc,l.normal),f.face=l,f.barycoord=u}return f}var Lr=class i extends Fe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],c=[],f=[],u=[],l=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new ee(c,3)),this.setAttribute("normal",new ee(f,3)),this.setAttribute("uv",new ee(u,2));function p(g,x,m,y,S,v,w,b,T,C,M){let E=v/T,L=w/C,B=v/2,_=w/2,P=b/2,D=T+1,k=C+1,O=0,z=0,U=new nt;for(let A=0;A<k;A++){let F=A*L-_;for(let N=0;N<D;N++){let I=N*E-B;U[g]=I*y,U[x]=F*S,U[m]=P,c.push(U.x,U.y,U.z),U[g]=0,U[x]=0,U[m]=b>0?1:-1,f.push(U.x,U.y,U.z),u.push(N/T),u.push(1-A/C),O+=1}}for(let A=0;A<C;A++)for(let F=0;F<T;F++){let N=l+F+D*A,I=l+F+D*(A+1),R=l+(F+1)+D*(A+1),V=l+(F+1)+D*A;h.push(N,I,V),h.push(I,R,V),z+=6}o.addGroup(d,z,M),d+=z,l+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Mo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qn(i){let t={};for(let e=0;e<i.length;e++){let n=Mo(i[e]);for(let s in n)t[s]=n[s]}return t}function Yp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function H0(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:we.workingColorSpace}var Zp={clone:Mo,merge:Qn},Jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends hs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Mo(t.uniforms),this.uniformsGroups=Yp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ir=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=As}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Js=new nt,Ou=new se,Bu=new se,Wn=class extends ir{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=p1*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Zl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return p1*2*Math.atan(Math.tan(Zl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Js.x,Js.y).multiplyScalar(-t/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Js.x,Js.y).multiplyScalar(-t/Js.z)}getViewSize(t,e){return this.getViewBounds(t,Ou,Bu),e.subVectors(Bu,Ou)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Zl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/c,s*=a.width/h,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ro=-90,oo=1,v1=class extends ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wn(ro,oo,t,e);s.layers=this.layers,this.add(s);let r=new Wn(ro,oo,t,e);r.layers=this.layers,this.add(r);let a=new Wn(ro,oo,t,e);a.layers=this.layers,this.add(a);let o=new Wn(ro,oo,t,e);o.layers=this.layers,this.add(o);let h=new Wn(ro,oo,t,e);h.layers=this.layers,this.add(h);let c=new Wn(ro,oo,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,h]=e;for(let c of e)this.remove(c);if(t===As)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Cc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,c,f]=this.children,u=t.getRenderTarget(),l=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(u,l,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Uc=class extends qn{constructor(t,e,n,s,r,a,o,h,c,f){t=t!==void 0?t:[],e=e!==void 0?e:go,super(t,e,n,s,r,a,o,h,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},y1=class extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Uc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:di}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Lr(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:Mo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Qs});r.uniforms.tEquirect.value=e;let a=new Pe(s,r),o=e.minFilter;return e.minFilter===Si&&(e.minFilter=di),new v1(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},xf=new nt,Qp=new nt,Kp=new he,Es=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xf.subVectors(n,e).cross(Qp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xf),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Kp.getNormalMatrix(t),s=this.coplanarPoint(xf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Sr=new Qi,fc=new nt,ma=class{constructor(t=new Es,e=new Es,n=new Es,s=new Es,r=new Es,a=new Es){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=As){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],h=s[3],c=s[4],f=s[5],u=s[6],l=s[7],d=s[8],p=s[9],g=s[10],x=s[11],m=s[12],y=s[13],S=s[14],v=s[15];if(n[0].setComponents(h-r,l-c,x-d,v-m).normalize(),n[1].setComponents(h+r,l+c,x+d,v+m).normalize(),n[2].setComponents(h+a,l+f,x+p,v+y).normalize(),n[3].setComponents(h-a,l-f,x-p,v-y).normalize(),n[4].setComponents(h-o,l-u,x-g,v-S).normalize(),e===As)n[5].setComponents(h+o,l+u,x+g,v+S).normalize();else if(e===Cc)n[5].setComponents(o,u,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Sr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Sr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Sr)}intersectsSprite(t){return Sr.center.set(0,0,0),Sr.radius=.7071067811865476,Sr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Sr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fc.x=s.normal.x>0?t.max.x:t.min.x,fc.y=s.normal.y>0?t.max.y:t.min.y,fc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function G0(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function t3(i){let t=new WeakMap;function e(o,h){let c=o.array,f=o.usage,u=c.byteLength,l=i.createBuffer();i.bindBuffer(h,l),i.bufferData(h,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:l,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,h,c){let f=h.array,u=h.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,f);else{u.sort((d,p)=>d.start-p.start);let l=0;for(let d=1;d<u.length;d++){let p=u[l],g=u[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++l,u[l]=g)}u.length=l+1;for(let d=0,p=u.length;d<p;d++){let g=u[d];i.bufferSubData(c,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(i.deleteBuffer(h.buffer),t.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,h));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,h),c.version=o.version}}return{get:s,remove:r,update:a}}var us=class i extends Fe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),h=Math.floor(s),c=o+1,f=h+1,u=t/o,l=e/h,d=[],p=[],g=[],x=[];for(let m=0;m<f;m++){let y=m*l-a;for(let S=0;S<c;S++){let v=S*u-r;p.push(v,-y,0),g.push(0,0,1),x.push(S/o),x.push(1-m/h)}}for(let m=0;m<h;m++)for(let y=0;y<o;y++){let S=y+c*m,v=y+c*(m+1),w=y+1+c*(m+1),b=y+1+c*m;d.push(S,v,b),d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},e3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,n3=`#ifdef USE_ALPHAHASH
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
#endif`,i3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,s3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,r3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,o3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a3=`#ifdef USE_AOMAP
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
#endif`,c3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l3=`#ifdef USE_BATCHING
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
#endif`,f3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,h3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,d3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p3=`#ifdef USE_IRIDESCENCE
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
#endif`,m3=`#ifdef USE_BUMPMAP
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
#endif`,g3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,x3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,b3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,M3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,w3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,S3=`#define PI 3.141592653589793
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
} // validated`,T3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,E3=`vec3 transformedNormal = objectNormal;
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
#endif`,A3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,R3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,P3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,I3="gl_FragColor = linearToOutputTexel( gl_FragColor );",L3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,D3=`#ifdef USE_ENVMAP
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
#endif`,U3=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,N3=`#ifdef USE_ENVMAP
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
#endif`,k3=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,F3=`#ifdef USE_ENVMAP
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
#endif`,z3=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O3=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B3=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,V3=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H3=`#ifdef USE_GRADIENTMAP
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
}`,G3=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W3=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,X3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,q3=`uniform bool receiveShadow;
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
#endif`,j3=`#ifdef USE_ENVMAP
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
#endif`,Y3=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Z3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,J3=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$3=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q3=`PhysicalMaterial material;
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
#endif`,K3=`struct PhysicalMaterial {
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
}`,tm=`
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
#endif`,em=`#if defined( RE_IndirectDiffuse )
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
#endif`,nm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,im=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,sm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,om=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,am=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,hm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,um=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gm=`#ifdef USE_MORPHTARGETS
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
#endif`,xm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ym=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wm=`#ifdef USE_NORMALMAP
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
#endif`,Sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Em=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Am=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Im=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Om=`float getShadowMask() {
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
}`,Bm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vm=`#ifdef USE_SKINNING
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
#endif`,Hm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gm=`#ifdef USE_SKINNING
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
#endif`,Wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ym=`#ifdef USE_TRANSMISSION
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
#endif`,Zm=`#ifdef USE_TRANSMISSION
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
#endif`,Jm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$m=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Km=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,t4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,e4=`uniform sampler2D t2D;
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
}`,n4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,s4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o4=`#include <common>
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
}`,a4=`#if DEPTH_PACKING == 3200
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
}`,c4=`#define DISTANCE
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
}`,l4=`#define DISTANCE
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
}`,f4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,h4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u4=`uniform float scale;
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
}`,d4=`uniform vec3 diffuse;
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
}`,p4=`#include <common>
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
}`,m4=`uniform vec3 diffuse;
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
}`,g4=`#define LAMBERT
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
}`,x4=`#define LAMBERT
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
}`,v4=`#define MATCAP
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
}`,y4=`#define MATCAP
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
}`,_4=`#define NORMAL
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
}`,b4=`#define NORMAL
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
}`,M4=`#define PHONG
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
}`,w4=`#define PHONG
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
}`,S4=`#define STANDARD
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
}`,T4=`#define STANDARD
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
}`,E4=`#define TOON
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
}`,A4=`#define TOON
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
}`,C4=`uniform float size;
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
}`,R4=`uniform vec3 diffuse;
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
}`,P4=`#include <common>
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
}`,I4=`uniform vec3 color;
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
}`,L4=`uniform float rotation;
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
}`,D4=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:e3,alphahash_pars_fragment:n3,alphamap_fragment:i3,alphamap_pars_fragment:s3,alphatest_fragment:r3,alphatest_pars_fragment:o3,aomap_fragment:a3,aomap_pars_fragment:c3,batching_pars_vertex:l3,batching_vertex:f3,begin_vertex:h3,beginnormal_vertex:u3,bsdfs:d3,iridescence_fragment:p3,bumpmap_pars_fragment:m3,clipping_planes_fragment:g3,clipping_planes_pars_fragment:x3,clipping_planes_pars_vertex:v3,clipping_planes_vertex:y3,color_fragment:_3,color_pars_fragment:b3,color_pars_vertex:M3,color_vertex:w3,common:S3,cube_uv_reflection_fragment:T3,defaultnormal_vertex:E3,displacementmap_pars_vertex:A3,displacementmap_vertex:C3,emissivemap_fragment:R3,emissivemap_pars_fragment:P3,colorspace_fragment:I3,colorspace_pars_fragment:L3,envmap_fragment:D3,envmap_common_pars_fragment:U3,envmap_pars_fragment:N3,envmap_pars_vertex:k3,envmap_physical_pars_fragment:j3,envmap_vertex:F3,fog_vertex:z3,fog_pars_vertex:O3,fog_fragment:B3,fog_pars_fragment:V3,gradientmap_pars_fragment:H3,lightmap_pars_fragment:G3,lights_lambert_fragment:W3,lights_lambert_pars_fragment:X3,lights_pars_begin:q3,lights_toon_fragment:Y3,lights_toon_pars_fragment:Z3,lights_phong_fragment:J3,lights_phong_pars_fragment:$3,lights_physical_fragment:Q3,lights_physical_pars_fragment:K3,lights_fragment_begin:tm,lights_fragment_maps:em,lights_fragment_end:nm,logdepthbuf_fragment:im,logdepthbuf_pars_fragment:sm,logdepthbuf_pars_vertex:rm,logdepthbuf_vertex:om,map_fragment:am,map_pars_fragment:cm,map_particle_fragment:lm,map_particle_pars_fragment:fm,metalnessmap_fragment:hm,metalnessmap_pars_fragment:um,morphinstance_vertex:dm,morphcolor_vertex:pm,morphnormal_vertex:mm,morphtarget_pars_vertex:gm,morphtarget_vertex:xm,normal_fragment_begin:vm,normal_fragment_maps:ym,normal_pars_fragment:_m,normal_pars_vertex:bm,normal_vertex:Mm,normalmap_pars_fragment:wm,clearcoat_normal_fragment_begin:Sm,clearcoat_normal_fragment_maps:Tm,clearcoat_pars_fragment:Em,iridescence_pars_fragment:Am,opaque_fragment:Cm,packing:Rm,premultiplied_alpha_fragment:Pm,project_vertex:Im,dithering_fragment:Lm,dithering_pars_fragment:Dm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Nm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Fm,shadowmap_vertex:zm,shadowmask_pars_fragment:Om,skinbase_vertex:Bm,skinning_pars_vertex:Vm,skinning_vertex:Hm,skinnormal_vertex:Gm,specularmap_fragment:Wm,specularmap_pars_fragment:Xm,tonemapping_fragment:qm,tonemapping_pars_fragment:jm,transmission_fragment:Ym,transmission_pars_fragment:Zm,uv_pars_fragment:Jm,uv_pars_vertex:$m,uv_vertex:Qm,worldpos_vertex:Km,background_vert:t4,background_frag:e4,backgroundCube_vert:n4,backgroundCube_frag:i4,cube_vert:s4,cube_frag:r4,depth_vert:o4,depth_frag:a4,distanceRGBA_vert:c4,distanceRGBA_frag:l4,equirect_vert:f4,equirect_frag:h4,linedashed_vert:u4,linedashed_frag:d4,meshbasic_vert:p4,meshbasic_frag:m4,meshlambert_vert:g4,meshlambert_frag:x4,meshmatcap_vert:v4,meshmatcap_frag:y4,meshnormal_vert:_4,meshnormal_frag:b4,meshphong_vert:M4,meshphong_frag:w4,meshphysical_vert:S4,meshphysical_frag:T4,meshtoon_vert:E4,meshtoon_frag:A4,points_vert:C4,points_frag:R4,shadow_vert:P4,shadow_frag:I4,sprite_vert:L4,sprite_frag:D4},Vt={common:{diffuse:{value:new Tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new he}},envmap:{envMap:{value:null},envMapRotation:{value:new he},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new he}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new he}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new he},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new he},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new he},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new he}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new he}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new he}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0},uvTransform:{value:new he}},sprite:{diffuse:{value:new Tt(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new he},alphaMap:{value:null},alphaMapTransform:{value:new he},alphaTest:{value:0}}},ui={basic:{uniforms:Qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:Qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:Qn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new Tt(0)},specular:{value:new Tt(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:Qn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new Tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:Qn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new Tt(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:Qn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:Qn([Vt.points,Vt.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:Qn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:Qn([Vt.common,Vt.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:Qn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:Qn([Vt.sprite,Vt.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new he},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new he}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:Qn([Vt.common,Vt.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:Qn([Vt.lights,Vt.fog,{color:{value:new Tt(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};ui.physical={uniforms:Qn([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new he},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new he},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new he},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new he},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new he},sheen:{value:0},sheenColor:{value:new Tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new he},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new he},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new he},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new he},attenuationDistance:{value:0},attenuationColor:{value:new Tt(0)},specularColor:{value:new Tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new he},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new he},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new he}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var hc={r:0,b:0,g:0},Tr=new an,U4=new ve;function N4(i,t,e,n,s,r,a){let o=new Tt(0),h=r===!0?0:1,c,f,u=null,l=0,d=null;function p(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function g(y){let S=!1,v=p(y);v===null?m(o,h):v&&v.isColor&&(m(v,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(y,S){let v=p(S);v&&(v.isCubeTexture||v.mapping===Jc)?(f===void 0&&(f=new Pe(new Lr(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:Mo(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(w,b,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Tr.copy(S.backgroundRotation),Tr.x*=-1,Tr.y*=-1,Tr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Tr.y*=-1,Tr.z*=-1),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(U4.makeRotationFromEuler(Tr)),f.material.toneMapped=we.getTransfer(v.colorSpace)!==ke,(u!==v||l!==v.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=v,l=v.version,d=i.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Pe(new us(2,2),new In({name:"BackgroundMaterial",uniforms:Mo(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=we.getTransfer(v.colorSpace)!==ke,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||l!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,l=v.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function m(y,S){y.getRGB(hc,H0(i)),n.buffers.color.setClear(hc.r,hc.g,hc.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),h=S,m(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,m(o,h)},render:g,addToRenderList:x}}function k4(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=l(null),r=s,a=!1;function o(E,L,B,_,P){let D=!1,k=u(_,B,L);r!==k&&(r=k,c(r.object)),D=d(E,_,B,P),D&&p(E,_,B,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(D||a)&&(a=!1,v(E,L,B,_),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function h(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function f(E){return i.deleteVertexArray(E)}function u(E,L,B){let _=B.wireframe===!0,P=n[E.id];P===void 0&&(P={},n[E.id]=P);let D=P[L.id];D===void 0&&(D={},P[L.id]=D);let k=D[_];return k===void 0&&(k=l(h()),D[_]=k),k}function l(E){let L=[],B=[],_=[];for(let P=0;P<e;P++)L[P]=0,B[P]=0,_[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:B,attributeDivisors:_,object:E,attributes:{},index:null}}function d(E,L,B,_){let P=r.attributes,D=L.attributes,k=0,O=B.getAttributes();for(let z in O)if(O[z].location>=0){let A=P[z],F=D[z];if(F===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(F=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(F=E.instanceColor)),A===void 0||A.attribute!==F||F&&A.data!==F.data)return!0;k++}return r.attributesNum!==k||r.index!==_}function p(E,L,B,_){let P={},D=L.attributes,k=0,O=B.getAttributes();for(let z in O)if(O[z].location>=0){let A=D[z];A===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(A=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(A=E.instanceColor));let F={};F.attribute=A,A&&A.data&&(F.data=A.data),P[z]=F,k++}r.attributes=P,r.attributesNum=k,r.index=_}function g(){let E=r.newAttributes;for(let L=0,B=E.length;L<B;L++)E[L]=0}function x(E){m(E,0)}function m(E,L){let B=r.newAttributes,_=r.enabledAttributes,P=r.attributeDivisors;B[E]=1,_[E]===0&&(i.enableVertexAttribArray(E),_[E]=1),P[E]!==L&&(i.vertexAttribDivisor(E,L),P[E]=L)}function y(){let E=r.newAttributes,L=r.enabledAttributes;for(let B=0,_=L.length;B<_;B++)L[B]!==E[B]&&(i.disableVertexAttribArray(B),L[B]=0)}function S(E,L,B,_,P,D,k){k===!0?i.vertexAttribIPointer(E,L,B,P,D):i.vertexAttribPointer(E,L,B,_,P,D)}function v(E,L,B,_){g();let P=_.attributes,D=B.getAttributes(),k=L.defaultAttributeValues;for(let O in D){let z=D[O];if(z.location>=0){let U=P[O];if(U===void 0&&(O==="instanceMatrix"&&E.instanceMatrix&&(U=E.instanceMatrix),O==="instanceColor"&&E.instanceColor&&(U=E.instanceColor)),U!==void 0){let A=U.normalized,F=U.itemSize,N=t.get(U);if(N===void 0)continue;let I=N.buffer,R=N.type,V=N.bytesPerElement,W=R===i.INT||R===i.UNSIGNED_INT||U.gpuType===Z1;if(U.isInterleavedBufferAttribute){let j=U.data,Z=j.stride,J=U.offset;if(j.isInstancedInterleavedBuffer){for(let G=0;G<z.locationSize;G++)m(z.location+G,j.meshPerAttribute);E.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let G=0;G<z.locationSize;G++)x(z.location+G);i.bindBuffer(i.ARRAY_BUFFER,I);for(let G=0;G<z.locationSize;G++)S(z.location+G,F/z.locationSize,R,A,Z*V,(J+F/z.locationSize*G)*V,W)}else{if(U.isInstancedBufferAttribute){for(let j=0;j<z.locationSize;j++)m(z.location+j,U.meshPerAttribute);E.isInstancedMesh!==!0&&_._maxInstanceCount===void 0&&(_._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let j=0;j<z.locationSize;j++)x(z.location+j);i.bindBuffer(i.ARRAY_BUFFER,I);for(let j=0;j<z.locationSize;j++)S(z.location+j,F/z.locationSize,R,A,F*V,F/z.locationSize*j*V,W)}}else if(k!==void 0){let A=k[O];if(A!==void 0)switch(A.length){case 2:i.vertexAttrib2fv(z.location,A);break;case 3:i.vertexAttrib3fv(z.location,A);break;case 4:i.vertexAttrib4fv(z.location,A);break;default:i.vertexAttrib1fv(z.location,A)}}}}y()}function w(){C();for(let E in n){let L=n[E];for(let B in L){let _=L[B];for(let P in _)f(_[P].object),delete _[P];delete L[B]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let L=n[E.id];for(let B in L){let _=L[B];for(let P in _)f(_[P].object),delete _[P];delete L[B]}delete n[E.id]}function T(E){for(let L in n){let B=n[L];if(B[E.id]===void 0)continue;let _=B[E.id];for(let P in _)f(_[P].object),delete _[P];delete B[E.id]}}function C(){M(),a=!0,r!==s&&(r=s,c(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:g,enableAttribute:x,disableUnusedAttributes:y}}function F4(i,t,e){let n;function s(c){n=c}function r(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function a(c,f,u){u!==0&&(i.drawArraysInstanced(n,c,f,u),e.update(f,n,u))}function o(c,f,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,u);let d=0;for(let p=0;p<u;p++)d+=f[p];e.update(d,n,1)}function h(c,f,u,l){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],f[p],l[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,f,0,l,0,u);let p=0;for(let g=0;g<u;g++)p+=f[g]*l[g];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function z4(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Di&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let C=T===ba&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Rs&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Ji&&!C)}function h(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=h(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let u=e.logarithmicDepthBuffer===!0,l=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:l,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:x,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:v,vertexTextures:w,maxSamples:b}}function O4(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Es,o=new he,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(u,l){let d=u.length!==0||l||n!==0||s;return s=l,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,l){e=f(u,l,0)},this.setState=function(u,l,d){let p=u.clippingPlanes,g=u.clipIntersection,x=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!x)r?f(null):c();else{let y=r?0:n,S=y*4,v=m.clippingState||null;h.value=v,v=f(p,l,S,d);for(let w=0;w!==S;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(u,l,d,p){let g=u!==null?u.length:0,x=null;if(g!==0){if(x=h.value,p!==!0||x===null){let m=d+g*4,y=l.matrixWorldInverse;o.getNormalMatrix(y),(x===null||x.length<m)&&(x=new Float32Array(m));for(let S=0,v=d;S!==g;++S,v+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(x,v),x[v+3]=a.constant}h.value=x,h.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,x}}function B4(i){let t=new WeakMap;function e(a,o){return o===zf?a.mapping=go:o===Of&&(a.mapping=xo),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===zf||o===Of)if(t.has(a)){let h=t.get(a).texture;return e(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new y1(h.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Nc=class extends ir{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,h=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},lo=4,Vu=[.125,.215,.35,.446,.526,.582],Pr=20,vf=new Nc,Hu=new Tt,yf=null,_f=0,bf=0,Mf=!1,Ar=(1+Math.sqrt(5))/2,ao=1/Ar,Gu=[new nt(-Ar,ao,0),new nt(Ar,ao,0),new nt(-ao,0,Ar),new nt(ao,0,Ar),new nt(0,Ar,-ao),new nt(0,Ar,ao),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)],kc=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){yf=this._renderer.getRenderTarget(),_f=this._renderer.getActiveCubeFace(),bf=this._renderer.getActiveMipmapLevel(),Mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yf,_f,bf),this._renderer.xr.enabled=Mf,t.scissorTest=!1,uc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===go||t.mapping===xo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yf=this._renderer.getRenderTarget(),_f=this._renderer.getActiveCubeFace(),bf=this._renderer.getActiveMipmapLevel(),Mf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:di,minFilter:di,generateMipmaps:!1,type:ba,format:Di,colorSpace:Ao,depthBuffer:!1},s=Wu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V4(r)),this._blurMaterial=H4(r,t,e)}return s}_compileMaterial(t){let e=new Pe(this._lodPlanes[0],t);this._renderer.compile(e,vf)}_sceneToCubeUV(t,e,n,s){let o=new Wn(90,1,e,n),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,l=f.toneMapping;f.getClearColor(Hu),f.toneMapping=Ks,f.autoClear=!1;let d=new Lc({name:"PMREM.Background",side:Xn,depthWrite:!1,depthTest:!1}),p=new Pe(new Lr,d),g=!1,x=t.background;x?x.isColor&&(d.color.copy(x),t.background=null,g=!0):(d.color.copy(Hu),g=!0);for(let m=0;m<6;m++){let y=m%3;y===0?(o.up.set(0,h[m],0),o.lookAt(c[m],0,0)):y===1?(o.up.set(0,0,h[m]),o.lookAt(0,c[m],0)):(o.up.set(0,h[m],0),o.lookAt(0,0,c[m]));let S=this._cubeSize;uc(s,y*S,m>2?S:0,S,S),f.setRenderTarget(s),g&&f.render(p,o),f.render(t,o)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=l,f.autoClear=u,t.background=x}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===go||t.mapping===xo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=qu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Pe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let h=this._cubeSize;uc(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(a,vf)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gu[(s-r-1)%Gu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Pe(this._lodPlanes[s],c),l=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Pr-1),g=r/p,x=isFinite(r)?1+Math.floor(f*g):Pr;x>Pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Pr}`);let m=[],y=0;for(let T=0;T<Pr;++T){let C=T/g,M=Math.exp(-C*C/2);m.push(M),T===0?y+=M:T<x&&(y+=2*M)}for(let T=0;T<m.length;T++)m[T]=m[T]/y;l.envMap.value=t.texture,l.samples.value=x,l.weights.value=m,l.latitudinal.value=a==="latitudinal",o&&(l.poleAxis.value=o);let{_lodMax:S}=this;l.dTheta.value=p,l.mipInt.value=S-n;let v=this._sizeLods[s],w=3*v*(s>S-lo?s-S+lo:0),b=4*(this._cubeSize-v);uc(e,w,b,3*v,2*v),h.setRenderTarget(e),h.render(u,vf)}};function V4(i){let t=[],e=[],n=[],s=i,r=i-lo+1+Vu.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let h=1/o;a>i-lo?h=Vu[a-i+lo-1]:a===0&&(h=0),n.push(h);let c=1/(o-2),f=-c,u=1+c,l=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,p=6,g=3,x=2,m=1,y=new Float32Array(g*p*d),S=new Float32Array(x*p*d),v=new Float32Array(m*p*d);for(let b=0;b<d;b++){let T=b%3*2/3-1,C=b>2?0:-1,M=[T,C,0,T+2/3,C,0,T+2/3,C+1,0,T,C,0,T+2/3,C+1,0,T,C+1,0];y.set(M,g*p*b),S.set(l,x*p*b);let E=[b,b,b,b,b,b];v.set(E,m*p*b)}let w=new Fe;w.setAttribute("position",new on(y,g)),w.setAttribute("uv",new on(S,x)),w.setAttribute("faceIndex",new on(v,m)),t.push(w),s>lo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Wu(i,t,e){let n=new Ei(i,t,e);return n.texture.mapping=Jc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function H4(i,t,e){let n=new Float32Array(Pr),s=new nt(0,1,0);return new In({name:"SphericalGaussianBlur",defines:{n:Pr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function Xu(){return new In({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ih(),fragmentShader:`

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
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function qu(){return new In({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ih(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qs,depthTest:!1,depthWrite:!1})}function ih(){return`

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
	`}function G4(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let h=o.mapping,c=h===zf||h===Of,f=h===go||h===xo;if(c||f){let u=t.get(o),l=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==l)return e===null&&(e=new kc(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||f&&d&&s(d)?(e===null&&(e=new kc(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let h=0,c=6;for(let f=0;f<c;f++)o[f]!==void 0&&h++;return h===c}function r(o){let h=o.target;h.removeEventListener("dispose",r);let c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function W4(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ha("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function X4(i,t,e,n){let s={},r=new WeakMap;function a(u){let l=u.target;l.index!==null&&t.remove(l.index);for(let p in l.attributes)t.remove(l.attributes[p]);for(let p in l.morphAttributes){let g=l.morphAttributes[p];for(let x=0,m=g.length;x<m;x++)t.remove(g[x])}l.removeEventListener("dispose",a),delete s[l.id];let d=r.get(l);d&&(t.remove(d),r.delete(l)),n.releaseStatesOfGeometry(l),l.isInstancedBufferGeometry===!0&&delete l._maxInstanceCount,e.memory.geometries--}function o(u,l){return s[l.id]===!0||(l.addEventListener("dispose",a),s[l.id]=!0,e.memory.geometries++),l}function h(u){let l=u.attributes;for(let p in l)t.update(l[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let g=d[p];for(let x=0,m=g.length;x<m;x++)t.update(g[x],i.ARRAY_BUFFER)}}function c(u){let l=[],d=u.index,p=u.attributes.position,g=0;if(d!==null){let y=d.array;g=d.version;for(let S=0,v=y.length;S<v;S+=3){let w=y[S+0],b=y[S+1],T=y[S+2];l.push(w,b,b,T,T,w)}}else if(p!==void 0){let y=p.array;g=p.version;for(let S=0,v=y.length/3-1;S<v;S+=3){let w=S+0,b=S+1,T=S+2;l.push(w,b,b,T,T,w)}}else return;let x=new(B0(l)?Dc:nr)(l,1);x.version=g;let m=r.get(u);m&&t.remove(m),r.set(u,x)}function f(u){let l=r.get(u);if(l){let d=u.index;d!==null&&l.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:h,getWireframeAttribute:f}}function q4(i,t,e){let n;function s(l){n=l}let r,a;function o(l){r=l.type,a=l.bytesPerElement}function h(l,d){i.drawElements(n,d,r,l*a),e.update(d,n,1)}function c(l,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,l*a,p),e.update(d,n,p))}function f(l,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,l,0,p);let x=0;for(let m=0;m<p;m++)x+=d[m];e.update(x,n,1)}function u(l,d,p,g){if(p===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let m=0;m<l.length;m++)c(l[m]/a,d[m],g[m]);else{x.multiDrawElementsInstancedWEBGL(n,d,0,r,l,0,g,0,p);let m=0;for(let y=0;y<p;y++)m+=d[y]*g[y];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function j4(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Y4(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,h){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,l=n.get(o);if(l===void 0||l.count!==u){let M=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",M)};l!==void 0&&l.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,x=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],S=0;d===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let v=o.attributes.position.count*S,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*w*4*u),T=new _o(b,v,w,u);T.type=Ji,T.needsUpdate=!0;let C=S*4;for(let E=0;E<u;E++){let L=x[E],B=m[E],_=y[E],P=v*w*4*E;for(let D=0;D<L.count;D++){let k=D*C;d===!0&&(s.fromBufferAttribute(L,D),b[P+k+0]=s.x,b[P+k+1]=s.y,b[P+k+2]=s.z,b[P+k+3]=0),p===!0&&(s.fromBufferAttribute(B,D),b[P+k+4]=s.x,b[P+k+5]=s.y,b[P+k+6]=s.z,b[P+k+7]=0),g===!0&&(s.fromBufferAttribute(_,D),b[P+k+8]=s.x,b[P+k+9]=s.y,b[P+k+10]=s.z,b[P+k+11]=_.itemSize===4?s.w:1)}}l={count:u,texture:T,size:new se(v,w)},n.set(o,l),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;h.getUniforms().setValue(i,"morphTargetBaseInfluence",p),h.getUniforms().setValue(i,"morphTargetInfluences",c)}h.getUniforms().setValue(i,"morphTargetsTexture",l.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",l.size)}return{update:r}}function Z4(i,t,e,n){let s=new WeakMap;function r(h){let c=n.render.frame,f=h.geometry,u=t.get(h,f);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let l=h.skeleton;s.get(l)!==c&&(l.update(),s.set(l,c))}return u}function a(){s=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var sr=class extends qn{constructor(t,e,n,s,r,a,o,h,c,f=ho){if(f!==ho&&f!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===ho&&(n=$i),n===void 0&&f===yo&&(n=vo),super(null,s,r,a,o,h,f,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ti,this.minFilter=h!==void 0?h:Ti,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},W0=new qn,ju=new sr(1,1),X0=new _o,q0=new x1,j0=new Uc,Yu=[],Zu=[],Ju=new Float32Array(16),$u=new Float32Array(9),Qu=new Float32Array(4);function Ro(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yu[s];if(r===void 0&&(r=new Float32Array(s),Yu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Qc(i,t){let e=Zu[t];e===void 0&&(e=new Int32Array(t),Zu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function J4(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function Q4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function K4(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function t5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(_n(e,n))return;Qu.set(n),i.uniformMatrix2fv(this.addr,!1,Qu),bn(e,n)}}function e5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(_n(e,n))return;$u.set(n),i.uniformMatrix3fv(this.addr,!1,$u),bn(e,n)}}function n5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(_n(e,n))return;Ju.set(n),i.uniformMatrix4fv(this.addr,!1,Ju),bn(e,n)}}function i5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function s5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function r5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function o5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function a5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function c5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function l5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function f5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function h5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ju.compareFunction=O0,r=ju):r=W0,e.setTexture2D(t||r,s)}function u5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||q0,s)}function d5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||j0,s)}function p5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||X0,s)}function m5(i){switch(i){case 5126:return J4;case 35664:return $4;case 35665:return Q4;case 35666:return K4;case 35674:return t5;case 35675:return e5;case 35676:return n5;case 5124:case 35670:return i5;case 35667:case 35671:return s5;case 35668:case 35672:return r5;case 35669:case 35673:return o5;case 5125:return a5;case 36294:return c5;case 36295:return l5;case 36296:return f5;case 35678:case 36198:case 36298:case 36306:case 35682:return h5;case 35679:case 36299:case 36307:return u5;case 35680:case 36300:case 36308:case 36293:return d5;case 36289:case 36303:case 36311:case 36292:return p5}}function g5(i,t){i.uniform1fv(this.addr,t)}function x5(i,t){let e=Ro(t,this.size,2);i.uniform2fv(this.addr,e)}function v5(i,t){let e=Ro(t,this.size,3);i.uniform3fv(this.addr,e)}function y5(i,t){let e=Ro(t,this.size,4);i.uniform4fv(this.addr,e)}function _5(i,t){let e=Ro(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function b5(i,t){let e=Ro(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function M5(i,t){let e=Ro(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function w5(i,t){i.uniform1iv(this.addr,t)}function S5(i,t){i.uniform2iv(this.addr,t)}function T5(i,t){i.uniform3iv(this.addr,t)}function E5(i,t){i.uniform4iv(this.addr,t)}function A5(i,t){i.uniform1uiv(this.addr,t)}function C5(i,t){i.uniform2uiv(this.addr,t)}function R5(i,t){i.uniform3uiv(this.addr,t)}function P5(i,t){i.uniform4uiv(this.addr,t)}function I5(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||W0,r[a])}function L5(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||q0,r[a])}function D5(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||j0,r[a])}function U5(i,t,e){let n=this.cache,s=t.length,r=Qc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),bn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||X0,r[a])}function N5(i){switch(i){case 5126:return g5;case 35664:return x5;case 35665:return v5;case 35666:return y5;case 35674:return _5;case 35675:return b5;case 35676:return M5;case 5124:case 35670:return w5;case 35667:case 35671:return S5;case 35668:case 35672:return T5;case 35669:case 35673:return E5;case 5125:return A5;case 36294:return C5;case 36295:return R5;case 36296:return P5;case 35678:case 36198:case 36298:case 36306:case 35682:return I5;case 35679:case 36299:case 36307:return L5;case 35680:case 36300:case 36308:case 36293:return D5;case 36289:case 36303:case 36311:case 36292:return U5}}var _1=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=m5(e.type)}},b1=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=N5(e.type)}},M1=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},wf=/(\w+)(\])?(\[|\.)?/g;function Ku(i,t){i.seq.push(t),i.map[t.id]=t}function k5(i,t,e){let n=i.name,s=n.length;for(wf.lastIndex=0;;){let r=wf.exec(n),a=wf.lastIndex,o=r[1],h=r[2]==="]",c=r[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===s){Ku(e,c===void 0?new _1(o,i,t):new b1(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new M1(o),Ku(e,u)),e=u}}}var po=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);k5(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function t0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var F5=37297,z5=0;function O5(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var e0=new he;function B5(i){we._getMatrix(e0,we.workingColorSpace,i);let t=`mat3( ${e0.elements.map(e=>e.toFixed(4))} )`;switch(we.getTransfer(i)){case $c:return[t,"LinearTransferOETF"];case ke:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function n0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+O5(i.getShaderSource(t),a)}else return s}function V5(i,t){let e=B5(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function H5(i,t){let e;switch(t){case up:e="Linear";break;case dp:e="Reinhard";break;case pp:e="Cineon";break;case mp:e="ACESFilmic";break;case xp:e="AgX";break;case vp:e="Neutral";break;case gp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new nt;function G5(){we.getLuminanceCoefficients(dc);let i=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function W5(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function X5(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function q5(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ua(i){return i!==""}function i0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function s0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var j5=/^[ \t]*#include +<([\w\d./]+)>/gm;function w1(i){return i.replace(j5,Z5)}var Y5=new Map;function Z5(i,t){let e=ce[t];if(e===void 0){let n=Y5.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return w1(e)}var J5=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r0(i){return i.replace(J5,$5)}function $5(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function o0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Q5(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Zc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===j1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ts&&(t="SHADOWMAP_TYPE_VSM"),t}function K5(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case go:case xo:t="ENVMAP_TYPE_CUBE";break;case Jc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function tg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case xo:t="ENVMAP_MODE_REFRACTION";break}return t}function eg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Y1:t="ENVMAP_BLENDING_MULTIPLY";break;case fp:t="ENVMAP_BLENDING_MIX";break;case hp:t="ENVMAP_BLENDING_ADD";break}return t}function ng(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function ig(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=Q5(e),c=K5(e),f=tg(e),u=eg(e),l=ng(e),d=W5(e),p=X5(r),g=s.createProgram(),x,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ua).join(`
`),x.length>0&&(x+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ua).join(`
`),m.length>0&&(m+=`
`)):(x=[o0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),m=[o0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+u:"",l?"#define CUBEUV_TEXEL_WIDTH "+l.texelWidth:"",l?"#define CUBEUV_TEXEL_HEIGHT "+l.texelHeight:"",l?"#define CUBEUV_MAX_MIP "+l.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ks?"#define TONE_MAPPING":"",e.toneMapping!==Ks?ce.tonemapping_pars_fragment:"",e.toneMapping!==Ks?H5("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,V5("linearToOutputTexel",e.outputColorSpace),G5(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ua).join(`
`)),a=w1(a),a=i0(a,e),a=s0(a,e),o=w1(o),o=i0(o,e),o=s0(o,e),a=r0(a),o=r0(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,x=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,m=["#define varying in",e.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let S=y+x+a,v=y+m+o,w=t0(s,s.VERTEX_SHADER,S),b=t0(s,s.FRAGMENT_SHADER,v);s.attachShader(g,w),s.attachShader(g,b),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function T(L){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(g).trim(),_=s.getShaderInfoLog(w).trim(),P=s.getShaderInfoLog(b).trim(),D=!0,k=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,w,b);else{let O=n0(s,w,"vertex"),z=n0(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+B+`
`+O+`
`+z)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(_===""||P==="")&&(k=!1);k&&(L.diagnostics={runnable:D,programLog:B,vertexShader:{log:_,prefix:x},fragmentShader:{log:P,prefix:m}})}s.deleteShader(w),s.deleteShader(b),C=new po(s,g),M=q5(s,g)}let C;this.getUniforms=function(){return C===void 0&&T(this),C};let M;this.getAttributes=function(){return M===void 0&&T(this),M};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,F5)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z5++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=b,this}var sg=0,S1=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new T1(t),e.set(t,n)),n}},T1=class{constructor(t){this.id=sg++,this.code=t,this.usedTimes=0}};function rg(i,t,e,n,s,r,a){let o=new Ic,h=new S1,c=new Set,f=[],u=s.logarithmicDepthBuffer,l=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(M){return c.add(M),M===0?"uv":`uv${M}`}function x(M,E,L,B,_){let P=B.fog,D=_.geometry,k=M.isMeshStandardMaterial?B.environment:null,O=(M.isMeshStandardMaterial?e:t).get(M.envMap||k),z=O&&O.mapping===Jc?O.image.height:null,U=p[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let A=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,F=A!==void 0?A.length:0,N=0;D.morphAttributes.position!==void 0&&(N=1),D.morphAttributes.normal!==void 0&&(N=2),D.morphAttributes.color!==void 0&&(N=3);let I,R,V,W;if(U){let Dt=ui[U];I=Dt.vertexShader,R=Dt.fragmentShader}else I=M.vertexShader,R=M.fragmentShader,h.update(M),V=h.getVertexShaderID(M),W=h.getFragmentShaderID(M);let j=i.getRenderTarget(),Z=i.state.buffers.depth.getReversed(),J=_.isInstancedMesh===!0,G=_.isBatchedMesh===!0,H=!!M.map,$=!!M.matcap,et=!!O,X=!!M.aoMap,tt=!!M.lightMap,st=!!M.bumpMap,rt=!!M.normalMap,at=!!M.displacementMap,bt=!!M.emissiveMap,lt=!!M.metalnessMap,Y=!!M.roughnessMap,q=M.anisotropy>0,ft=M.clearcoat>0,gt=M.dispersion>0,Mt=M.iridescence>0,mt=M.sheen>0,Nt=M.transmission>0,At=q&&!!M.anisotropyMap,zt=ft&&!!M.clearcoatMap,xt=ft&&!!M.clearcoatNormalMap,ct=ft&&!!M.clearcoatRoughnessMap,St=Mt&&!!M.iridescenceMap,Ct=Mt&&!!M.iridescenceThicknessMap,Ut=mt&&!!M.sheenColorMap,Pt=mt&&!!M.sheenRoughnessMap,It=!!M.specularMap,yt=!!M.specularColorMap,Rt=!!M.specularIntensityMap,ot=Nt&&!!M.transmissionMap,Lt=Nt&&!!M.thicknessMap,Q=!!M.gradientMap,it=!!M.alphaMap,ht=M.alphaTest>0,pt=!!M.alphaHash,Et=!!M.extensions,Bt=Ks;M.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let Jt={shaderID:U,shaderType:M.type,shaderName:M.name,vertexShader:I,fragmentShader:R,defines:M.defines,customVertexShaderID:V,customFragmentShaderID:W,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:G,batchingColor:G&&_._colorsTexture!==null,instancing:J,instancingColor:J&&_.instanceColor!==null,instancingMorph:J&&_.morphTexture!==null,supportsVertexTextures:l,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Ao,alphaToCoverage:!!M.alphaToCoverage,map:H,matcap:$,envMap:et,envMapMode:et&&O.mapping,envMapCubeUVHeight:z,aoMap:X,lightMap:tt,bumpMap:st,normalMap:rt,displacementMap:l&&at,emissiveMap:bt,normalMapObjectSpace:rt&&M.normalMapType===wp,normalMapTangentSpace:rt&&M.normalMapType===nh,metalnessMap:lt,roughnessMap:Y,anisotropy:q,anisotropyMap:At,clearcoat:ft,clearcoatMap:zt,clearcoatNormalMap:xt,clearcoatRoughnessMap:ct,dispersion:gt,iridescence:Mt,iridescenceMap:St,iridescenceThicknessMap:Ct,sheen:mt,sheenColorMap:Ut,sheenRoughnessMap:Pt,specularMap:It,specularColorMap:yt,specularIntensityMap:Rt,transmission:Nt,transmissionMap:ot,thicknessMap:Lt,gradientMap:Q,opaque:M.transparent===!1&&M.blending===fo&&M.alphaToCoverage===!1,alphaMap:it,alphaTest:ht,alphaHash:pt,combine:M.combine,mapUv:H&&g(M.map.channel),aoMapUv:X&&g(M.aoMap.channel),lightMapUv:tt&&g(M.lightMap.channel),bumpMapUv:st&&g(M.bumpMap.channel),normalMapUv:rt&&g(M.normalMap.channel),displacementMapUv:at&&g(M.displacementMap.channel),emissiveMapUv:bt&&g(M.emissiveMap.channel),metalnessMapUv:lt&&g(M.metalnessMap.channel),roughnessMapUv:Y&&g(M.roughnessMap.channel),anisotropyMapUv:At&&g(M.anisotropyMap.channel),clearcoatMapUv:zt&&g(M.clearcoatMap.channel),clearcoatNormalMapUv:xt&&g(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&g(M.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&g(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&g(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&g(M.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(M.sheenRoughnessMap.channel),specularMapUv:It&&g(M.specularMap.channel),specularColorMapUv:yt&&g(M.specularColorMap.channel),specularIntensityMapUv:Rt&&g(M.specularIntensityMap.channel),transmissionMapUv:ot&&g(M.transmissionMap.channel),thicknessMapUv:Lt&&g(M.thicknessMap.channel),alphaMapUv:it&&g(M.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(rt||q),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!D.attributes.uv&&(H||it),fog:!!P,useFog:M.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Z,skinning:_.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:N,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:H&&M.map.isVideoTexture===!0&&we.getTransfer(M.map.colorSpace)===ke,decodeVideoTextureEmissive:bt&&M.emissiveMap.isVideoTexture===!0&&we.getTransfer(M.emissiveMap.colorSpace)===ke,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pn,flipSided:M.side===Xn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Et&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&M.extensions.multiDraw===!0||G)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Jt.vertexUv1s=c.has(1),Jt.vertexUv2s=c.has(2),Jt.vertexUv3s=c.has(3),c.clear(),Jt}function m(M){let E=[];if(M.shaderID?E.push(M.shaderID):(E.push(M.customVertexShaderID),E.push(M.customFragmentShaderID)),M.defines!==void 0)for(let L in M.defines)E.push(L),E.push(M.defines[L]);return M.isRawShaderMaterial===!1&&(y(E,M),S(E,M),E.push(i.outputColorSpace)),E.push(M.customProgramCacheKey),E.join()}function y(M,E){M.push(E.precision),M.push(E.outputColorSpace),M.push(E.envMapMode),M.push(E.envMapCubeUVHeight),M.push(E.mapUv),M.push(E.alphaMapUv),M.push(E.lightMapUv),M.push(E.aoMapUv),M.push(E.bumpMapUv),M.push(E.normalMapUv),M.push(E.displacementMapUv),M.push(E.emissiveMapUv),M.push(E.metalnessMapUv),M.push(E.roughnessMapUv),M.push(E.anisotropyMapUv),M.push(E.clearcoatMapUv),M.push(E.clearcoatNormalMapUv),M.push(E.clearcoatRoughnessMapUv),M.push(E.iridescenceMapUv),M.push(E.iridescenceThicknessMapUv),M.push(E.sheenColorMapUv),M.push(E.sheenRoughnessMapUv),M.push(E.specularMapUv),M.push(E.specularColorMapUv),M.push(E.specularIntensityMapUv),M.push(E.transmissionMapUv),M.push(E.thicknessMapUv),M.push(E.combine),M.push(E.fogExp2),M.push(E.sizeAttenuation),M.push(E.morphTargetsCount),M.push(E.morphAttributeCount),M.push(E.numDirLights),M.push(E.numPointLights),M.push(E.numSpotLights),M.push(E.numSpotLightMaps),M.push(E.numHemiLights),M.push(E.numRectAreaLights),M.push(E.numDirLightShadows),M.push(E.numPointLightShadows),M.push(E.numSpotLightShadows),M.push(E.numSpotLightShadowsWithMaps),M.push(E.numLightProbes),M.push(E.shadowMapType),M.push(E.toneMapping),M.push(E.numClippingPlanes),M.push(E.numClipIntersection),M.push(E.depthPacking)}function S(M,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let E=p[M.type],L;if(E){let B=ui[E];L=Zp.clone(B.uniforms)}else L=M.uniforms;return L}function w(M,E){let L;for(let B=0,_=f.length;B<_;B++){let P=f[B];if(P.cacheKey===E){L=P,++L.usedTimes;break}}return L===void 0&&(L=new ig(i,E,M,r),f.push(L)),L}function b(M){if(--M.usedTimes===0){let E=f.indexOf(M);f[E]=f[f.length-1],f.pop(),M.destroy()}}function T(M){h.remove(M)}function C(){h.dispose()}return{getParameters:x,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:b,releaseShaderCache:T,programs:f,dispose:C}}function og(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ag(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function a0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function c0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,l,d,p,g,x){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:l,material:d,groupOrder:p,renderOrder:u.renderOrder,z:g,group:x},i[t]=m):(m.id=u.id,m.object=u,m.geometry=l,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=g,m.group=x),t++,m}function o(u,l,d,p,g,x){let m=a(u,l,d,p,g,x);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function h(u,l,d,p,g,x){let m=a(u,l,d,p,g,x);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,l){e.length>1&&e.sort(u||ag),n.length>1&&n.sort(l||a0),s.length>1&&s.sort(l||a0)}function f(){for(let u=t,l=i.length;u<l;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:f,sort:c}}function cg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new c0,i.set(n,[a])):s>=r.length?(a=new c0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function lg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new nt,color:new Tt};break;case"SpotLight":e={position:new nt,direction:new nt,color:new Tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new Tt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new Tt,groundColor:new Tt};break;case"RectAreaLight":e={color:new Tt,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hg=0;function ug(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dg(i){let t=new lg,e=fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new nt);let s=new nt,r=new ve,a=new ve;function o(c){let f=0,u=0,l=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,p=0,g=0,x=0,m=0,y=0,S=0,v=0,w=0,b=0,T=0;c.sort(ug);for(let M=0,E=c.length;M<E;M++){let L=c[M],B=L.color,_=L.intensity,P=L.distance,D=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)f+=B.r*_,u+=B.g*_,l+=B.b*_;else if(L.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(L.sh.coefficients[k],_);T++}else if(L.isDirectionalLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let O=L.shadow,z=e.get(L);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.directionalShadow[d]=z,n.directionalShadowMap[d]=D,n.directionalShadowMatrix[d]=L.shadow.matrix,y++}n.directional[d]=k,d++}else if(L.isSpotLight){let k=t.get(L);k.position.setFromMatrixPosition(L.matrixWorld),k.color.copy(B).multiplyScalar(_),k.distance=P,k.coneCos=Math.cos(L.angle),k.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),k.decay=L.decay,n.spot[g]=k;let O=L.shadow;if(L.map&&(n.spotLightMap[w]=L.map,w++,O.updateMatrices(L),L.castShadow&&b++),n.spotLightMatrix[g]=O.matrix,L.castShadow){let z=e.get(L);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,n.spotShadow[g]=z,n.spotShadowMap[g]=D,v++}g++}else if(L.isRectAreaLight){let k=t.get(L);k.color.copy(B).multiplyScalar(_),k.halfWidth.set(L.width*.5,0,0),k.halfHeight.set(0,L.height*.5,0),n.rectArea[x]=k,x++}else if(L.isPointLight){let k=t.get(L);if(k.color.copy(L.color).multiplyScalar(L.intensity),k.distance=L.distance,k.decay=L.decay,L.castShadow){let O=L.shadow,z=e.get(L);z.shadowIntensity=O.intensity,z.shadowBias=O.bias,z.shadowNormalBias=O.normalBias,z.shadowRadius=O.radius,z.shadowMapSize=O.mapSize,z.shadowCameraNear=O.camera.near,z.shadowCameraFar=O.camera.far,n.pointShadow[p]=z,n.pointShadowMap[p]=D,n.pointShadowMatrix[p]=L.shadow.matrix,S++}n.point[p]=k,p++}else if(L.isHemisphereLight){let k=t.get(L);k.skyColor.copy(L.color).multiplyScalar(_),k.groundColor.copy(L.groundColor).multiplyScalar(_),n.hemi[m]=k,m++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=l;let C=n.hash;(C.directionalLength!==d||C.pointLength!==p||C.spotLength!==g||C.rectAreaLength!==x||C.hemiLength!==m||C.numDirectionalShadows!==y||C.numPointShadows!==S||C.numSpotShadows!==v||C.numSpotMaps!==w||C.numLightProbes!==T)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=x,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=v+w-b,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=T,C.directionalLength=d,C.pointLength=p,C.spotLength=g,C.rectAreaLength=x,C.hemiLength=m,C.numDirectionalShadows=y,C.numPointShadows=S,C.numSpotShadows=v,C.numSpotMaps=w,C.numLightProbes=T,n.version=hg++)}function h(c,f){let u=0,l=0,d=0,p=0,g=0,x=f.matrixWorldInverse;for(let m=0,y=c.length;m<y;m++){let S=c[m];if(S.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),u++}else if(S.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(x),v.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(x),d++}else if(S.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(x),a.identity(),r.copy(S.matrixWorld),r.premultiply(x),a.extractRotation(r),v.halfWidth.set(S.width*.5,0,0),v.halfHeight.set(0,S.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),p++}else if(S.isPointLight){let v=n.point[l];v.position.setFromMatrixPosition(S.matrixWorld),v.position.applyMatrix4(x),l++}else if(S.isHemisphereLight){let v=n.hemi[g];v.direction.setFromMatrixPosition(S.matrixWorld),v.direction.transformDirection(x),g++}}}return{setup:o,setupView:h,state:n}}function l0(i){let t=new dg(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function r(f){e.push(f)}function a(f){n.push(f)}function o(){t.setup(e)}function h(f){t.setupView(e,f)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:a}}function pg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new l0(i),t.set(s,[o])):r>=a.length?(o=new l0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var E1=class extends hs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},A1=class extends hs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},mg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gg=`uniform sampler2D shadow_pass;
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
}`;function xg(i,t,e){let n=new ma,s=new se,r=new se,a=new Re,o=new E1({depthPacking:Mp}),h=new A1,c={},f=e.maxTextureSize,u={[tr]:Xn,[Xn]:tr,[Pn]:Pn},l=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:mg,fragmentShader:gg}),d=l.clone();d.defines.HORIZONTAL_PASS=1;let p=new Fe;p.setAttribute("position",new on(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Pe(p,l),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zc;let m=this.type;this.render=function(b,T,C){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||b.length===0)return;let M=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Qs),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let _=m!==Ts&&this.type===Ts,P=m===Ts&&this.type!==Ts;for(let D=0,k=b.length;D<k;D++){let O=b[D],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let U=z.getFrameExtents();if(s.multiply(U),r.copy(z.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/U.x),s.x=r.x*U.x,z.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/U.y),s.y=r.y*U.y,z.mapSize.y=r.y)),z.map===null||_===!0||P===!0){let F=this.type!==Ts?{minFilter:Ti,magFilter:Ti}:{};z.map!==null&&z.map.dispose(),z.map=new Ei(s.x,s.y,F),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let A=z.getViewportCount();for(let F=0;F<A;F++){let N=z.getViewport(F);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),B.viewport(a),z.updateMatrices(O,F),n=z.getFrustum(),v(T,C,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===Ts&&y(z,C),z.needsUpdate=!1}m=this.type,x.needsUpdate=!1,i.setRenderTarget(M,E,L)};function y(b,T){let C=t.update(g);l.defines.VSM_SAMPLES!==b.blurSamples&&(l.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,l.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Ei(s.x,s.y)),l.uniforms.shadow_pass.value=b.map.texture,l.uniforms.resolution.value=b.mapSize,l.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(T,null,C,l,g,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(T,null,C,d,g,null)}function S(b,T,C,M){let E=null,L=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=C.isPointLight===!0?h:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let B=E.uuid,_=T.uuid,P=c[B];P===void 0&&(P={},c[B]=P);let D=P[_];D===void 0&&(D=E.clone(),P[_]=D,T.addEventListener("dispose",w)),E=D}if(E.visible=T.visible,E.wireframe=T.wireframe,M===Ts?E.side=T.shadowSide!==null?T.shadowSide:T.side:E.side=T.shadowSide!==null?T.shadowSide:u[T.side],E.alphaMap=T.alphaMap,E.alphaTest=T.alphaTest,E.map=T.map,E.clipShadows=T.clipShadows,E.clippingPlanes=T.clippingPlanes,E.clipIntersection=T.clipIntersection,E.displacementMap=T.displacementMap,E.displacementScale=T.displacementScale,E.displacementBias=T.displacementBias,E.wireframeLinewidth=T.wireframeLinewidth,E.linewidth=T.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=i.properties.get(E);B.light=C}return E}function v(b,T,C,M,E){if(b.visible===!1)return;if(b.layers.test(T.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===Ts)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let _=t.update(b),P=b.material;if(Array.isArray(P)){let D=_.groups;for(let k=0,O=D.length;k<O;k++){let z=D[k],U=P[z.materialIndex];if(U&&U.visible){let A=S(b,U,M,E);b.onBeforeShadow(i,b,T,C,_,A,z),i.renderBufferDirect(C,null,_,A,b,z),b.onAfterShadow(i,b,T,C,_,A,z)}}}else if(P.visible){let D=S(b,P,M,E);b.onBeforeShadow(i,b,T,C,_,D,null),i.renderBufferDirect(C,null,_,D,b,null),b.onAfterShadow(i,b,T,C,_,D,null)}}let B=b.children;for(let _=0,P=B.length;_<P;_++)v(B[_],T,C,M,E)}function w(b){b.target.removeEventListener("dispose",w);for(let C in c){let M=c[C],E=b.target.uuid;E in M&&(M[E].dispose(),delete M[E])}}}var vg={[If]:Lf,[Df]:kf,[Uf]:Ff,[mo]:Nf,[Lf]:If,[kf]:Df,[Ff]:Uf,[Nf]:mo};function yg(i,t){function e(){let ot=!1,Lt=new Re,Q=null,it=new Re(0,0,0,0);return{setMask:function(ht){Q!==ht&&!ot&&(i.colorMask(ht,ht,ht,ht),Q=ht)},setLocked:function(ht){ot=ht},setClear:function(ht,pt,Et,Bt,Jt){Jt===!0&&(ht*=Bt,pt*=Bt,Et*=Bt),Lt.set(ht,pt,Et,Bt),it.equals(Lt)===!1&&(i.clearColor(ht,pt,Et,Bt),it.copy(Lt))},reset:function(){ot=!1,Q=null,it.set(-1,0,0,0)}}}function n(){let ot=!1,Lt=!1,Q=null,it=null,ht=null;return{setReversed:function(pt){if(Lt!==pt){let Et=t.get("EXT_clip_control");Lt?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT);let Bt=ht;ht=null,this.setClear(Bt)}Lt=pt},getReversed:function(){return Lt},setTest:function(pt){pt?j(i.DEPTH_TEST):Z(i.DEPTH_TEST)},setMask:function(pt){Q!==pt&&!ot&&(i.depthMask(pt),Q=pt)},setFunc:function(pt){if(Lt&&(pt=vg[pt]),it!==pt){switch(pt){case If:i.depthFunc(i.NEVER);break;case Lf:i.depthFunc(i.ALWAYS);break;case Df:i.depthFunc(i.LESS);break;case mo:i.depthFunc(i.LEQUAL);break;case Uf:i.depthFunc(i.EQUAL);break;case Nf:i.depthFunc(i.GEQUAL);break;case kf:i.depthFunc(i.GREATER);break;case Ff:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=pt}},setLocked:function(pt){ot=pt},setClear:function(pt){ht!==pt&&(Lt&&(pt=1-pt),i.clearDepth(pt),ht=pt)},reset:function(){ot=!1,Q=null,it=null,ht=null,Lt=!1}}}function s(){let ot=!1,Lt=null,Q=null,it=null,ht=null,pt=null,Et=null,Bt=null,Jt=null;return{setTest:function(Dt){ot||(Dt?j(i.STENCIL_TEST):Z(i.STENCIL_TEST))},setMask:function(Dt){Lt!==Dt&&!ot&&(i.stencilMask(Dt),Lt=Dt)},setFunc:function(Dt,Wt,Xt){(Q!==Dt||it!==Wt||ht!==Xt)&&(i.stencilFunc(Dt,Wt,Xt),Q=Dt,it=Wt,ht=Xt)},setOp:function(Dt,Wt,Xt){(pt!==Dt||Et!==Wt||Bt!==Xt)&&(i.stencilOp(Dt,Wt,Xt),pt=Dt,Et=Wt,Bt=Xt)},setLocked:function(Dt){ot=Dt},setClear:function(Dt){Jt!==Dt&&(i.clearStencil(Dt),Jt=Dt)},reset:function(){ot=!1,Lt=null,Q=null,it=null,ht=null,pt=null,Et=null,Bt=null,Jt=null}}}let r=new e,a=new n,o=new s,h=new WeakMap,c=new WeakMap,f={},u={},l=new WeakMap,d=[],p=null,g=!1,x=null,m=null,y=null,S=null,v=null,w=null,b=null,T=new Tt(0,0,0),C=0,M=!1,E=null,L=null,B=null,_=null,P=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,O=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(z)[1]),k=O>=1):z.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),k=O>=2);let U=null,A={},F=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),I=new Re().fromArray(F),R=new Re().fromArray(N);function V(ot,Lt,Q,it){let ht=new Uint8Array(4),pt=i.createTexture();i.bindTexture(ot,pt),i.texParameteri(ot,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ot,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Et=0;Et<Q;Et++)ot===i.TEXTURE_3D||ot===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(Lt+Et,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return pt}let W={};W[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),j(i.DEPTH_TEST),a.setFunc(mo),st(!1),rt(fu),j(i.CULL_FACE),X(Qs);function j(ot){f[ot]!==!0&&(i.enable(ot),f[ot]=!0)}function Z(ot){f[ot]!==!1&&(i.disable(ot),f[ot]=!1)}function J(ot,Lt){return u[ot]!==Lt?(i.bindFramebuffer(ot,Lt),u[ot]=Lt,ot===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Lt),ot===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function G(ot,Lt){let Q=d,it=!1;if(ot){Q=l.get(Lt),Q===void 0&&(Q=[],l.set(Lt,Q));let ht=ot.textures;if(Q.length!==ht.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Et=ht.length;pt<Et;pt++)Q[pt]=i.COLOR_ATTACHMENT0+pt;Q.length=ht.length,it=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,it=!0);it&&i.drawBuffers(Q)}function H(ot){return p!==ot?(i.useProgram(ot),p=ot,!0):!1}let $={[Cr]:i.FUNC_ADD,[j2]:i.FUNC_SUBTRACT,[Y2]:i.FUNC_REVERSE_SUBTRACT};$[Z2]=i.MIN,$[J2]=i.MAX;let et={[$2]:i.ZERO,[Q2]:i.ONE,[K2]:i.SRC_COLOR,[Rf]:i.SRC_ALPHA,[rp]:i.SRC_ALPHA_SATURATE,[ip]:i.DST_COLOR,[ep]:i.DST_ALPHA,[tp]:i.ONE_MINUS_SRC_COLOR,[Pf]:i.ONE_MINUS_SRC_ALPHA,[sp]:i.ONE_MINUS_DST_COLOR,[np]:i.ONE_MINUS_DST_ALPHA,[op]:i.CONSTANT_COLOR,[ap]:i.ONE_MINUS_CONSTANT_COLOR,[cp]:i.CONSTANT_ALPHA,[lp]:i.ONE_MINUS_CONSTANT_ALPHA};function X(ot,Lt,Q,it,ht,pt,Et,Bt,Jt,Dt){if(ot===Qs){g===!0&&(Z(i.BLEND),g=!1);return}if(g===!1&&(j(i.BLEND),g=!0),ot!==q2){if(ot!==x||Dt!==M){if((m!==Cr||v!==Cr)&&(i.blendEquation(i.FUNC_ADD),m=Cr,v=Cr),Dt)switch(ot){case fo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hu:i.blendFunc(i.ONE,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}else switch(ot){case fo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hu:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case uu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case du:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ot);break}y=null,S=null,w=null,b=null,T.set(0,0,0),C=0,x=ot,M=Dt}return}ht=ht||Lt,pt=pt||Q,Et=Et||it,(Lt!==m||ht!==v)&&(i.blendEquationSeparate($[Lt],$[ht]),m=Lt,v=ht),(Q!==y||it!==S||pt!==w||Et!==b)&&(i.blendFuncSeparate(et[Q],et[it],et[pt],et[Et]),y=Q,S=it,w=pt,b=Et),(Bt.equals(T)===!1||Jt!==C)&&(i.blendColor(Bt.r,Bt.g,Bt.b,Jt),T.copy(Bt),C=Jt),x=ot,M=!1}function tt(ot,Lt){ot.side===Pn?Z(i.CULL_FACE):j(i.CULL_FACE);let Q=ot.side===Xn;Lt&&(Q=!Q),st(Q),ot.blending===fo&&ot.transparent===!1?X(Qs):X(ot.blending,ot.blendEquation,ot.blendSrc,ot.blendDst,ot.blendEquationAlpha,ot.blendSrcAlpha,ot.blendDstAlpha,ot.blendColor,ot.blendAlpha,ot.premultipliedAlpha),a.setFunc(ot.depthFunc),a.setTest(ot.depthTest),a.setMask(ot.depthWrite),r.setMask(ot.colorWrite);let it=ot.stencilWrite;o.setTest(it),it&&(o.setMask(ot.stencilWriteMask),o.setFunc(ot.stencilFunc,ot.stencilRef,ot.stencilFuncMask),o.setOp(ot.stencilFail,ot.stencilZFail,ot.stencilZPass)),bt(ot.polygonOffset,ot.polygonOffsetFactor,ot.polygonOffsetUnits),ot.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):Z(i.SAMPLE_ALPHA_TO_COVERAGE)}function st(ot){E!==ot&&(ot?i.frontFace(i.CW):i.frontFace(i.CCW),E=ot)}function rt(ot){ot!==W2?(j(i.CULL_FACE),ot!==L&&(ot===fu?i.cullFace(i.BACK):ot===X2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Z(i.CULL_FACE),L=ot}function at(ot){ot!==B&&(k&&i.lineWidth(ot),B=ot)}function bt(ot,Lt,Q){ot?(j(i.POLYGON_OFFSET_FILL),(_!==Lt||P!==Q)&&(i.polygonOffset(Lt,Q),_=Lt,P=Q)):Z(i.POLYGON_OFFSET_FILL)}function lt(ot){ot?j(i.SCISSOR_TEST):Z(i.SCISSOR_TEST)}function Y(ot){ot===void 0&&(ot=i.TEXTURE0+D-1),U!==ot&&(i.activeTexture(ot),U=ot)}function q(ot,Lt,Q){Q===void 0&&(U===null?Q=i.TEXTURE0+D-1:Q=U);let it=A[Q];it===void 0&&(it={type:void 0,texture:void 0},A[Q]=it),(it.type!==ot||it.texture!==Lt)&&(U!==Q&&(i.activeTexture(Q),U=Q),i.bindTexture(ot,Lt||W[ot]),it.type=ot,it.texture=Lt)}function ft(){let ot=A[U];ot!==void 0&&ot.type!==void 0&&(i.bindTexture(ot.type,null),ot.type=void 0,ot.texture=void 0)}function gt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function mt(){try{i.texSubImage2D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Nt(){try{i.texSubImage3D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function At(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function zt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function xt(){try{i.texStorage2D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch(ot){console.error("THREE.WebGLState:",ot)}}function Ut(ot){I.equals(ot)===!1&&(i.scissor(ot.x,ot.y,ot.z,ot.w),I.copy(ot))}function Pt(ot){R.equals(ot)===!1&&(i.viewport(ot.x,ot.y,ot.z,ot.w),R.copy(ot))}function It(ot,Lt){let Q=c.get(Lt);Q===void 0&&(Q=new WeakMap,c.set(Lt,Q));let it=Q.get(ot);it===void 0&&(it=i.getUniformBlockIndex(Lt,ot.name),Q.set(ot,it))}function yt(ot,Lt){let it=c.get(Lt).get(ot);h.get(Lt)!==it&&(i.uniformBlockBinding(Lt,it,ot.__bindingPointIndex),h.set(Lt,it))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},U=null,A={},u={},l=new WeakMap,d=[],p=null,g=!1,x=null,m=null,y=null,S=null,v=null,w=null,b=null,T=new Tt(0,0,0),C=0,M=!1,E=null,L=null,B=null,_=null,P=null,I.set(0,0,i.canvas.width,i.canvas.height),R.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:j,disable:Z,bindFramebuffer:J,drawBuffers:G,useProgram:H,setBlending:X,setMaterial:tt,setFlipSided:st,setCullFace:rt,setLineWidth:at,setPolygonOffset:bt,setScissorTest:lt,activeTexture:Y,bindTexture:q,unbindTexture:ft,compressedTexImage2D:gt,compressedTexImage3D:Mt,texImage2D:St,texImage3D:Ct,updateUBOMapping:It,uniformBlockBinding:yt,texStorage2D:xt,texStorage3D:ct,texSubImage2D:mt,texSubImage3D:Nt,compressedTexSubImage2D:At,compressedTexSubImage3D:zt,scissor:Ut,viewport:Pt,reset:Rt}}function f0(i,t,e,n){let s=_g(n);switch(e){case D0:return i*t;case N0:return i*t;case k0:return i*t*2;case Q1:return i*t/s.components*s.byteLength;case K1:return i*t/s.components*s.byteLength;case F0:return i*t*2/s.components*s.byteLength;case th:return i*t*2/s.components*s.byteLength;case U0:return i*t*3/s.components*s.byteLength;case Di:return i*t*4/s.components*s.byteLength;case eh:return i*t*4/s.components*s.byteLength;case Mc:case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sc:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hf:case Wf:return Math.max(i,16)*Math.max(t,8)/4;case Vf:case Gf:return Math.max(i,8)*Math.max(t,8)/2;case Xf:case qf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case jf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Yf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zf:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Jf:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case $f:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Qf:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Kf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case t1:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case e1:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case n1:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case i1:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case s1:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case r1:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case o1:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case a1:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ec:case c1:case l1:return Math.ceil(i/4)*Math.ceil(t/4)*16;case z0:case f1:return Math.ceil(i/4)*Math.ceil(t/4)*8;case h1:case u1:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _g(i){switch(i){case Rs:case P0:return{byteLength:1,components:1};case pa:case I0:case ba:return{byteLength:2,components:1};case J1:case $1:return{byteLength:2,components:4};case $i:case Z1:case Ji:return{byteLength:4,components:1};case L0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function bg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new se,f=new WeakMap,u,l=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(Y,q){return d?new OffscreenCanvas(Y,q):Rc("canvas")}function g(Y,q,ft){let gt=1,Mt=lt(Y);if((Mt.width>ft||Mt.height>ft)&&(gt=ft/Math.max(Mt.width,Mt.height)),gt<1)if(typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Y instanceof ImageBitmap||typeof VideoFrame<"u"&&Y instanceof VideoFrame){let mt=Math.floor(gt*Mt.width),Nt=Math.floor(gt*Mt.height);u===void 0&&(u=p(mt,Nt));let At=q?p(mt,Nt):u;return At.width=mt,At.height=Nt,At.getContext("2d").drawImage(Y,0,0,mt,Nt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+mt+"x"+Nt+")."),At}else return"data"in Y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),Y;return Y}function x(Y){return Y.generateMipmaps}function m(Y){i.generateMipmap(Y)}function y(Y){return Y.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Y.isWebGL3DRenderTarget?i.TEXTURE_3D:Y.isWebGLArrayRenderTarget||Y.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(Y,q,ft,gt,Mt=!1){if(Y!==null){if(i[Y]!==void 0)return i[Y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Y+"'")}let mt=q;if(q===i.RED&&(ft===i.FLOAT&&(mt=i.R32F),ft===i.HALF_FLOAT&&(mt=i.R16F),ft===i.UNSIGNED_BYTE&&(mt=i.R8)),q===i.RED_INTEGER&&(ft===i.UNSIGNED_BYTE&&(mt=i.R8UI),ft===i.UNSIGNED_SHORT&&(mt=i.R16UI),ft===i.UNSIGNED_INT&&(mt=i.R32UI),ft===i.BYTE&&(mt=i.R8I),ft===i.SHORT&&(mt=i.R16I),ft===i.INT&&(mt=i.R32I)),q===i.RG&&(ft===i.FLOAT&&(mt=i.RG32F),ft===i.HALF_FLOAT&&(mt=i.RG16F),ft===i.UNSIGNED_BYTE&&(mt=i.RG8)),q===i.RG_INTEGER&&(ft===i.UNSIGNED_BYTE&&(mt=i.RG8UI),ft===i.UNSIGNED_SHORT&&(mt=i.RG16UI),ft===i.UNSIGNED_INT&&(mt=i.RG32UI),ft===i.BYTE&&(mt=i.RG8I),ft===i.SHORT&&(mt=i.RG16I),ft===i.INT&&(mt=i.RG32I)),q===i.RGB_INTEGER&&(ft===i.UNSIGNED_BYTE&&(mt=i.RGB8UI),ft===i.UNSIGNED_SHORT&&(mt=i.RGB16UI),ft===i.UNSIGNED_INT&&(mt=i.RGB32UI),ft===i.BYTE&&(mt=i.RGB8I),ft===i.SHORT&&(mt=i.RGB16I),ft===i.INT&&(mt=i.RGB32I)),q===i.RGBA_INTEGER&&(ft===i.UNSIGNED_BYTE&&(mt=i.RGBA8UI),ft===i.UNSIGNED_SHORT&&(mt=i.RGBA16UI),ft===i.UNSIGNED_INT&&(mt=i.RGBA32UI),ft===i.BYTE&&(mt=i.RGBA8I),ft===i.SHORT&&(mt=i.RGBA16I),ft===i.INT&&(mt=i.RGBA32I)),q===i.RGB&&ft===i.UNSIGNED_INT_5_9_9_9_REV&&(mt=i.RGB9_E5),q===i.RGBA){let Nt=Mt?$c:we.getTransfer(gt);ft===i.FLOAT&&(mt=i.RGBA32F),ft===i.HALF_FLOAT&&(mt=i.RGBA16F),ft===i.UNSIGNED_BYTE&&(mt=Nt===ke?i.SRGB8_ALPHA8:i.RGBA8),ft===i.UNSIGNED_SHORT_4_4_4_4&&(mt=i.RGBA4),ft===i.UNSIGNED_SHORT_5_5_5_1&&(mt=i.RGB5_A1)}return(mt===i.R16F||mt===i.R32F||mt===i.RG16F||mt===i.RG32F||mt===i.RGBA16F||mt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),mt}function v(Y,q){let ft;return Y?q===null||q===$i||q===vo?ft=i.DEPTH24_STENCIL8:q===Ji?ft=i.DEPTH32F_STENCIL8:q===pa&&(ft=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):q===null||q===$i||q===vo?ft=i.DEPTH_COMPONENT24:q===Ji?ft=i.DEPTH_COMPONENT32F:q===pa&&(ft=i.DEPTH_COMPONENT16),ft}function w(Y,q){return x(Y)===!0||Y.isFramebufferTexture&&Y.minFilter!==Ti&&Y.minFilter!==di?Math.log2(Math.max(q.width,q.height))+1:Y.mipmaps!==void 0&&Y.mipmaps.length>0?Y.mipmaps.length:Y.isCompressedTexture&&Array.isArray(Y.image)?q.mipmaps.length:1}function b(Y){let q=Y.target;q.removeEventListener("dispose",b),C(q),q.isVideoTexture&&f.delete(q)}function T(Y){let q=Y.target;q.removeEventListener("dispose",T),E(q)}function C(Y){let q=n.get(Y);if(q.__webglInit===void 0)return;let ft=Y.source,gt=l.get(ft);if(gt){let Mt=gt[q.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&M(Y),Object.keys(gt).length===0&&l.delete(ft)}n.remove(Y)}function M(Y){let q=n.get(Y);i.deleteTexture(q.__webglTexture);let ft=Y.source,gt=l.get(ft);delete gt[q.__cacheKey],a.memory.textures--}function E(Y){let q=n.get(Y);if(Y.depthTexture&&(Y.depthTexture.dispose(),n.remove(Y.depthTexture)),Y.isWebGLCubeRenderTarget)for(let gt=0;gt<6;gt++){if(Array.isArray(q.__webglFramebuffer[gt]))for(let Mt=0;Mt<q.__webglFramebuffer[gt].length;Mt++)i.deleteFramebuffer(q.__webglFramebuffer[gt][Mt]);else i.deleteFramebuffer(q.__webglFramebuffer[gt]);q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer[gt])}else{if(Array.isArray(q.__webglFramebuffer))for(let gt=0;gt<q.__webglFramebuffer.length;gt++)i.deleteFramebuffer(q.__webglFramebuffer[gt]);else i.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let gt=0;gt<q.__webglColorRenderbuffer.length;gt++)q.__webglColorRenderbuffer[gt]&&i.deleteRenderbuffer(q.__webglColorRenderbuffer[gt]);q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(q.__webglDepthRenderbuffer)}let ft=Y.textures;for(let gt=0,Mt=ft.length;gt<Mt;gt++){let mt=n.get(ft[gt]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(ft[gt])}n.remove(Y)}let L=0;function B(){L=0}function _(){let Y=L;return Y>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+Y+" texture units while this GPU supports only "+s.maxTextures),L+=1,Y}function P(Y){let q=[];return q.push(Y.wrapS),q.push(Y.wrapT),q.push(Y.wrapR||0),q.push(Y.magFilter),q.push(Y.minFilter),q.push(Y.anisotropy),q.push(Y.internalFormat),q.push(Y.format),q.push(Y.type),q.push(Y.generateMipmaps),q.push(Y.premultiplyAlpha),q.push(Y.flipY),q.push(Y.unpackAlignment),q.push(Y.colorSpace),q.join()}function D(Y,q){let ft=n.get(Y);if(Y.isVideoTexture&&at(Y),Y.isRenderTargetTexture===!1&&Y.version>0&&ft.__version!==Y.version){let gt=Y.image;if(gt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(gt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(ft,Y,q);return}}e.bindTexture(i.TEXTURE_2D,ft.__webglTexture,i.TEXTURE0+q)}function k(Y,q){let ft=n.get(Y);if(Y.version>0&&ft.__version!==Y.version){R(ft,Y,q);return}e.bindTexture(i.TEXTURE_2D_ARRAY,ft.__webglTexture,i.TEXTURE0+q)}function O(Y,q){let ft=n.get(Y);if(Y.version>0&&ft.__version!==Y.version){R(ft,Y,q);return}e.bindTexture(i.TEXTURE_3D,ft.__webglTexture,i.TEXTURE0+q)}function z(Y,q){let ft=n.get(Y);if(Y.version>0&&ft.__version!==Y.version){V(ft,Y,q);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ft.__webglTexture,i.TEXTURE0+q)}let U={[Ui]:i.REPEAT,[Ir]:i.CLAMP_TO_EDGE,[Bf]:i.MIRRORED_REPEAT},A={[Ti]:i.NEAREST,[_p]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[di]:i.LINEAR,[jl]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},F={[Sp]:i.NEVER,[Pp]:i.ALWAYS,[Tp]:i.LESS,[O0]:i.LEQUAL,[Ep]:i.EQUAL,[Rp]:i.GEQUAL,[Ap]:i.GREATER,[Cp]:i.NOTEQUAL};function N(Y,q){if(q.type===Ji&&t.has("OES_texture_float_linear")===!1&&(q.magFilter===di||q.magFilter===jl||q.magFilter===ja||q.magFilter===Si||q.minFilter===di||q.minFilter===jl||q.minFilter===ja||q.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Y,i.TEXTURE_WRAP_S,U[q.wrapS]),i.texParameteri(Y,i.TEXTURE_WRAP_T,U[q.wrapT]),(Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Y,i.TEXTURE_WRAP_R,U[q.wrapR]),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,A[q.magFilter]),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,A[q.minFilter]),q.compareFunction&&(i.texParameteri(Y,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Y,i.TEXTURE_COMPARE_FUNC,F[q.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(q.magFilter===Ti||q.minFilter!==ja&&q.minFilter!==Si||q.type===Ji&&t.has("OES_texture_float_linear")===!1)return;if(q.anisotropy>1||n.get(q).__currentAnisotropy){let ft=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Y,ft.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(q.anisotropy,s.getMaxAnisotropy())),n.get(q).__currentAnisotropy=q.anisotropy}}}function I(Y,q){let ft=!1;Y.__webglInit===void 0&&(Y.__webglInit=!0,q.addEventListener("dispose",b));let gt=q.source,Mt=l.get(gt);Mt===void 0&&(Mt={},l.set(gt,Mt));let mt=P(q);if(mt!==Y.__cacheKey){Mt[mt]===void 0&&(Mt[mt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ft=!0),Mt[mt].usedTimes++;let Nt=Mt[Y.__cacheKey];Nt!==void 0&&(Mt[Y.__cacheKey].usedTimes--,Nt.usedTimes===0&&M(q)),Y.__cacheKey=mt,Y.__webglTexture=Mt[mt].texture}return ft}function R(Y,q,ft){let gt=i.TEXTURE_2D;(q.isDataArrayTexture||q.isCompressedArrayTexture)&&(gt=i.TEXTURE_2D_ARRAY),q.isData3DTexture&&(gt=i.TEXTURE_3D);let Mt=I(Y,q),mt=q.source;e.bindTexture(gt,Y.__webglTexture,i.TEXTURE0+ft);let Nt=n.get(mt);if(mt.version!==Nt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+ft);let At=we.getPrimaries(we.workingColorSpace),zt=q.colorSpace===$s?null:we.getPrimaries(q.colorSpace),xt=q.colorSpace===$s||At===zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,q.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,q.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let ct=g(q.image,!1,s.maxTextureSize);ct=bt(q,ct);let St=r.convert(q.format,q.colorSpace),Ct=r.convert(q.type),Ut=S(q.internalFormat,St,Ct,q.colorSpace,q.isVideoTexture);N(gt,q);let Pt,It=q.mipmaps,yt=q.isVideoTexture!==!0,Rt=Nt.__version===void 0||Mt===!0,ot=mt.dataReady,Lt=w(q,ct);if(q.isDepthTexture)Ut=v(q.format===yo,q.type),Rt&&(yt?e.texStorage2D(i.TEXTURE_2D,1,Ut,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Ut,ct.width,ct.height,0,St,Ct,null));else if(q.isDataTexture)if(It.length>0){yt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ut,It[0].width,It[0].height);for(let Q=0,it=It.length;Q<it;Q++)Pt=It[Q],yt?ot&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,St,Ct,Pt.data):e.texImage2D(i.TEXTURE_2D,Q,Ut,Pt.width,Pt.height,0,St,Ct,Pt.data);q.generateMipmaps=!1}else yt?(Rt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ut,ct.width,ct.height),ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,St,Ct,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Ut,ct.width,ct.height,0,St,Ct,ct.data);else if(q.isCompressedTexture)if(q.isCompressedArrayTexture){yt&&Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ut,It[0].width,It[0].height,ct.depth);for(let Q=0,it=It.length;Q<it;Q++)if(Pt=It[Q],q.format!==Di)if(St!==null)if(yt){if(ot)if(q.layerUpdates.size>0){let ht=f0(Pt.width,Pt.height,q.format,q.type);for(let pt of q.layerUpdates){let Et=Pt.data.subarray(pt*ht/Pt.data.BYTES_PER_ELEMENT,(pt+1)*ht/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,pt,Pt.width,Pt.height,1,St,Et)}q.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Pt.width,Pt.height,ct.depth,St,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Ut,Pt.width,Pt.height,ct.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else yt?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,Pt.width,Pt.height,ct.depth,St,Ct,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Ut,Pt.width,Pt.height,ct.depth,0,St,Ct,Pt.data)}else{yt&&Rt&&e.texStorage2D(i.TEXTURE_2D,Lt,Ut,It[0].width,It[0].height);for(let Q=0,it=It.length;Q<it;Q++)Pt=It[Q],q.format!==Di?St!==null?yt?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,St,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Ut,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):yt?ot&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,Pt.width,Pt.height,St,Ct,Pt.data):e.texImage2D(i.TEXTURE_2D,Q,Ut,Pt.width,Pt.height,0,St,Ct,Pt.data)}else if(q.isDataArrayTexture)if(yt){if(Rt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Lt,Ut,ct.width,ct.height,ct.depth),ot)if(q.layerUpdates.size>0){let Q=f0(ct.width,ct.height,q.format,q.type);for(let it of q.layerUpdates){let ht=ct.data.subarray(it*Q/ct.data.BYTES_PER_ELEMENT,(it+1)*Q/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ct.width,ct.height,1,St,Ct,ht)}q.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,St,Ct,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,ct.width,ct.height,ct.depth,0,St,Ct,ct.data);else if(q.isData3DTexture)yt?(Rt&&e.texStorage3D(i.TEXTURE_3D,Lt,Ut,ct.width,ct.height,ct.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,St,Ct,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,ct.width,ct.height,ct.depth,0,St,Ct,ct.data);else if(q.isFramebufferTexture){if(Rt)if(yt)e.texStorage2D(i.TEXTURE_2D,Lt,Ut,ct.width,ct.height);else{let Q=ct.width,it=ct.height;for(let ht=0;ht<Lt;ht++)e.texImage2D(i.TEXTURE_2D,ht,Ut,Q,it,0,St,Ct,null),Q>>=1,it>>=1}}else if(It.length>0){if(yt&&Rt){let Q=lt(It[0]);e.texStorage2D(i.TEXTURE_2D,Lt,Ut,Q.width,Q.height)}for(let Q=0,it=It.length;Q<it;Q++)Pt=It[Q],yt?ot&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,St,Ct,Pt):e.texImage2D(i.TEXTURE_2D,Q,Ut,St,Ct,Pt);q.generateMipmaps=!1}else if(yt){if(Rt){let Q=lt(ct);e.texStorage2D(i.TEXTURE_2D,Lt,Ut,Q.width,Q.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ct,ct)}else e.texImage2D(i.TEXTURE_2D,0,Ut,St,Ct,ct);x(q)&&m(gt),Nt.__version=mt.version,q.onUpdate&&q.onUpdate(q)}Y.__version=q.version}function V(Y,q,ft){if(q.image.length!==6)return;let gt=I(Y,q),Mt=q.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+ft);let mt=n.get(Mt);if(Mt.version!==mt.__version||gt===!0){e.activeTexture(i.TEXTURE0+ft);let Nt=we.getPrimaries(we.workingColorSpace),At=q.colorSpace===$s?null:we.getPrimaries(q.colorSpace),zt=q.colorSpace===$s||Nt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,q.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,q.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let xt=q.isCompressedTexture||q.image[0].isCompressedTexture,ct=q.image[0]&&q.image[0].isDataTexture,St=[];for(let it=0;it<6;it++)!xt&&!ct?St[it]=g(q.image[it],!0,s.maxCubemapSize):St[it]=ct?q.image[it].image:q.image[it],St[it]=bt(q,St[it]);let Ct=St[0],Ut=r.convert(q.format,q.colorSpace),Pt=r.convert(q.type),It=S(q.internalFormat,Ut,Pt,q.colorSpace),yt=q.isVideoTexture!==!0,Rt=mt.__version===void 0||gt===!0,ot=Mt.dataReady,Lt=w(q,Ct);N(i.TEXTURE_CUBE_MAP,q);let Q;if(xt){yt&&Rt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,It,Ct.width,Ct.height);for(let it=0;it<6;it++){Q=St[it].mipmaps;for(let ht=0;ht<Q.length;ht++){let pt=Q[ht];q.format!==Di?Ut!==null?yt?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht,0,0,pt.width,pt.height,Ut,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht,It,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht,0,0,pt.width,pt.height,Ut,Pt,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht,It,pt.width,pt.height,0,Ut,Pt,pt.data)}}}else{if(Q=q.mipmaps,yt&&Rt){Q.length>0&&Lt++;let it=lt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,It,it.width,it.height)}for(let it=0;it<6;it++)if(ct){yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,St[it].width,St[it].height,Ut,Pt,St[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,It,St[it].width,St[it].height,0,Ut,Pt,St[it].data);for(let ht=0;ht<Q.length;ht++){let Et=Q[ht].image[it].image;yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht+1,0,0,Et.width,Et.height,Ut,Pt,Et.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht+1,It,Et.width,Et.height,0,Ut,Pt,Et.data)}}else{yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ut,Pt,St[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,It,Ut,Pt,St[it]);for(let ht=0;ht<Q.length;ht++){let pt=Q[ht];yt?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht+1,0,0,Ut,Pt,pt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,ht+1,It,Ut,Pt,pt.image[it])}}}x(q)&&m(i.TEXTURE_CUBE_MAP),mt.__version=Mt.version,q.onUpdate&&q.onUpdate(q)}Y.__version=q.version}function W(Y,q,ft,gt,Mt,mt){let Nt=r.convert(ft.format,ft.colorSpace),At=r.convert(ft.type),zt=S(ft.internalFormat,Nt,At,ft.colorSpace),xt=n.get(q),ct=n.get(ft);if(ct.__renderTarget=q,!xt.__hasExternalTextures){let St=Math.max(1,q.width>>mt),Ct=Math.max(1,q.height>>mt);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,mt,zt,St,Ct,q.depth,0,Nt,At,null):e.texImage2D(Mt,mt,zt,St,Ct,0,Nt,At,null)}e.bindFramebuffer(i.FRAMEBUFFER,Y),rt(q)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,Mt,ct.__webglTexture,0,st(q)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,gt,Mt,ct.__webglTexture,mt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(Y,q,ft){if(i.bindRenderbuffer(i.RENDERBUFFER,Y),q.depthBuffer){let gt=q.depthTexture,Mt=gt&&gt.isDepthTexture?gt.type:null,mt=v(q.stencilBuffer,Mt),Nt=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=st(q);rt(q)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,mt,q.width,q.height):ft?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,mt,q.width,q.height):i.renderbufferStorage(i.RENDERBUFFER,mt,q.width,q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Nt,i.RENDERBUFFER,Y)}else{let gt=q.textures;for(let Mt=0;Mt<gt.length;Mt++){let mt=gt[Mt],Nt=r.convert(mt.format,mt.colorSpace),At=r.convert(mt.type),zt=S(mt.internalFormat,Nt,At,mt.colorSpace),xt=st(q);ft&&rt(q)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,zt,q.width,q.height):rt(q)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,zt,q.width,q.height):i.renderbufferStorage(i.RENDERBUFFER,zt,q.width,q.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Z(Y,q){if(q&&q.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,Y),!(q.depthTexture&&q.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let gt=n.get(q.depthTexture);gt.__renderTarget=q,(!gt.__webglTexture||q.depthTexture.image.width!==q.width||q.depthTexture.image.height!==q.height)&&(q.depthTexture.image.width=q.width,q.depthTexture.image.height=q.height,q.depthTexture.needsUpdate=!0),D(q.depthTexture,0);let Mt=gt.__webglTexture,mt=st(q);if(q.depthTexture.format===ho)rt(q)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Mt,0);else if(q.depthTexture.format===yo)rt(q)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Mt,0);else throw new Error("Unknown depthTexture format")}function J(Y){let q=n.get(Y),ft=Y.isWebGLCubeRenderTarget===!0;if(q.__boundDepthTexture!==Y.depthTexture){let gt=Y.depthTexture;if(q.__depthDisposeCallback&&q.__depthDisposeCallback(),gt){let Mt=()=>{delete q.__boundDepthTexture,delete q.__depthDisposeCallback,gt.removeEventListener("dispose",Mt)};gt.addEventListener("dispose",Mt),q.__depthDisposeCallback=Mt}q.__boundDepthTexture=gt}if(Y.depthTexture&&!q.__autoAllocateDepthBuffer){if(ft)throw new Error("target.depthTexture not supported in Cube render targets");Z(q.__webglFramebuffer,Y)}else if(ft){q.__webglDepthbuffer=[];for(let gt=0;gt<6;gt++)if(e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer[gt]),q.__webglDepthbuffer[gt]===void 0)q.__webglDepthbuffer[gt]=i.createRenderbuffer(),j(q.__webglDepthbuffer[gt],Y,!1);else{let Mt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=q.__webglDepthbuffer[gt];i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,mt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),q.__webglDepthbuffer===void 0)q.__webglDepthbuffer=i.createRenderbuffer(),j(q.__webglDepthbuffer,Y,!1);else{let gt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=q.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(Y,q,ft){let gt=n.get(Y);q!==void 0&&W(gt.__webglFramebuffer,Y,Y.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ft!==void 0&&J(Y)}function H(Y){let q=Y.texture,ft=n.get(Y),gt=n.get(q);Y.addEventListener("dispose",T);let Mt=Y.textures,mt=Y.isWebGLCubeRenderTarget===!0,Nt=Mt.length>1;if(Nt||(gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture()),gt.__version=q.version,a.memory.textures++),mt){ft.__webglFramebuffer=[];for(let At=0;At<6;At++)if(q.mipmaps&&q.mipmaps.length>0){ft.__webglFramebuffer[At]=[];for(let zt=0;zt<q.mipmaps.length;zt++)ft.__webglFramebuffer[At][zt]=i.createFramebuffer()}else ft.__webglFramebuffer[At]=i.createFramebuffer()}else{if(q.mipmaps&&q.mipmaps.length>0){ft.__webglFramebuffer=[];for(let At=0;At<q.mipmaps.length;At++)ft.__webglFramebuffer[At]=i.createFramebuffer()}else ft.__webglFramebuffer=i.createFramebuffer();if(Nt)for(let At=0,zt=Mt.length;At<zt;At++){let xt=n.get(Mt[At]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),a.memory.textures++)}if(Y.samples>0&&rt(Y)===!1){ft.__webglMultisampledFramebuffer=i.createFramebuffer(),ft.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ft.__webglMultisampledFramebuffer);for(let At=0;At<Mt.length;At++){let zt=Mt[At];ft.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ft.__webglColorRenderbuffer[At]);let xt=r.convert(zt.format,zt.colorSpace),ct=r.convert(zt.type),St=S(zt.internalFormat,xt,ct,zt.colorSpace,Y.isXRRenderTarget===!0),Ct=st(Y);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,St,Y.width,Y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,ft.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),Y.depthBuffer&&(ft.__webglDepthRenderbuffer=i.createRenderbuffer(),j(ft.__webglDepthRenderbuffer,Y,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(mt){e.bindTexture(i.TEXTURE_CUBE_MAP,gt.__webglTexture),N(i.TEXTURE_CUBE_MAP,q);for(let At=0;At<6;At++)if(q.mipmaps&&q.mipmaps.length>0)for(let zt=0;zt<q.mipmaps.length;zt++)W(ft.__webglFramebuffer[At][zt],Y,q,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,zt);else W(ft.__webglFramebuffer[At],Y,q,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);x(q)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Nt){for(let At=0,zt=Mt.length;At<zt;At++){let xt=Mt[At],ct=n.get(xt);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),N(i.TEXTURE_2D,xt),W(ft.__webglFramebuffer,Y,xt,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,0),x(xt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let At=i.TEXTURE_2D;if((Y.isWebGL3DRenderTarget||Y.isWebGLArrayRenderTarget)&&(At=Y.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(At,gt.__webglTexture),N(At,q),q.mipmaps&&q.mipmaps.length>0)for(let zt=0;zt<q.mipmaps.length;zt++)W(ft.__webglFramebuffer[zt],Y,q,i.COLOR_ATTACHMENT0,At,zt);else W(ft.__webglFramebuffer,Y,q,i.COLOR_ATTACHMENT0,At,0);x(q)&&m(At),e.unbindTexture()}Y.depthBuffer&&J(Y)}function $(Y){let q=Y.textures;for(let ft=0,gt=q.length;ft<gt;ft++){let Mt=q[ft];if(x(Mt)){let mt=y(Y),Nt=n.get(Mt).__webglTexture;e.bindTexture(mt,Nt),m(mt),e.unbindTexture()}}}let et=[],X=[];function tt(Y){if(Y.samples>0){if(rt(Y)===!1){let q=Y.textures,ft=Y.width,gt=Y.height,Mt=i.COLOR_BUFFER_BIT,mt=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=n.get(Y),At=q.length>1;if(At)for(let zt=0;zt<q.length;zt++)e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglFramebuffer);for(let zt=0;zt<q.length;zt++){if(Y.resolveDepthBuffer&&(Y.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),Y.stencilBuffer&&Y.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[zt]);let xt=n.get(q[zt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,xt,0)}i.blitFramebuffer(0,0,ft,gt,0,0,ft,gt,Mt,i.NEAREST),h===!0&&(et.length=0,X.length=0,et.push(i.COLOR_ATTACHMENT0+zt),Y.depthBuffer&&Y.resolveDepthBuffer===!1&&(et.push(mt),X.push(mt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,X)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let zt=0;zt<q.length;zt++){e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.RENDERBUFFER,Nt.__webglColorRenderbuffer[zt]);let xt=n.get(q[zt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Nt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+zt,i.TEXTURE_2D,xt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Nt.__webglMultisampledFramebuffer)}else if(Y.depthBuffer&&Y.resolveDepthBuffer===!1&&h){let q=Y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[q])}}}function st(Y){return Math.min(s.maxSamples,Y.samples)}function rt(Y){let q=n.get(Y);return Y.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&q.__useRenderToTexture!==!1}function at(Y){let q=a.render.frame;f.get(Y)!==q&&(f.set(Y,q),Y.update())}function bt(Y,q){let ft=Y.colorSpace,gt=Y.format,Mt=Y.type;return Y.isCompressedTexture===!0||Y.isVideoTexture===!0||ft!==Ao&&ft!==$s&&(we.getTransfer(ft)===ke?(gt!==Di||Mt!==Rs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ft)),q}function lt(Y){return typeof HTMLImageElement<"u"&&Y instanceof HTMLImageElement?(c.width=Y.naturalWidth||Y.width,c.height=Y.naturalHeight||Y.height):typeof VideoFrame<"u"&&Y instanceof VideoFrame?(c.width=Y.displayWidth,c.height=Y.displayHeight):(c.width=Y.width,c.height=Y.height),c}this.allocateTextureUnit=_,this.resetTextureUnits=B,this.setTexture2D=D,this.setTexture2DArray=k,this.setTexture3D=O,this.setTextureCube=z,this.rebindTextures=G,this.setupRenderTarget=H,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=J,this.setupFrameBufferTexture=W,this.useMultisampledRTT=rt}function Mg(i,t){function e(n,s=$s){let r,a=we.getTransfer(s);if(n===Rs)return i.UNSIGNED_BYTE;if(n===J1)return i.UNSIGNED_SHORT_4_4_4_4;if(n===$1)return i.UNSIGNED_SHORT_5_5_5_1;if(n===L0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===P0)return i.BYTE;if(n===I0)return i.SHORT;if(n===pa)return i.UNSIGNED_SHORT;if(n===Z1)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===Ji)return i.FLOAT;if(n===ba)return i.HALF_FLOAT;if(n===D0)return i.ALPHA;if(n===U0)return i.RGB;if(n===Di)return i.RGBA;if(n===N0)return i.LUMINANCE;if(n===k0)return i.LUMINANCE_ALPHA;if(n===ho)return i.DEPTH_COMPONENT;if(n===yo)return i.DEPTH_STENCIL;if(n===Q1)return i.RED;if(n===K1)return i.RED_INTEGER;if(n===F0)return i.RG;if(n===th)return i.RG_INTEGER;if(n===eh)return i.RGBA_INTEGER;if(n===Mc||n===wc||n===Sc||n===Tc)if(a===ke)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===wc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===wc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vf||n===Hf||n===Gf||n===Wf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Hf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xf||n===qf||n===jf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xf||n===qf)return a===ke?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jf)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yf||n===Zf||n===Jf||n===$f||n===Qf||n===Kf||n===t1||n===e1||n===n1||n===i1||n===s1||n===r1||n===o1||n===a1)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yf)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zf)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jf)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$f)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Qf)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Kf)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===t1)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===e1)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===n1)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===i1)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===s1)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===r1)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===o1)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===a1)return a===ke?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ec||n===c1||n===l1)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ec)return a===ke?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===c1)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===l1)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===z0||n===f1||n===h1||n===u1)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===f1)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===h1)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===u1)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var C1=class extends Wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ie=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},wg={type:"move"},da=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let x=e.getJointPose(g,n),m=this._getHandJoint(c,g);x!==null&&(m.matrix.fromArray(x.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=x.radius),m.visible=x!==null}let f=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],l=f.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&l>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&l<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wg)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ie;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tg=`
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

}`,R1=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new qn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new In({vertexShader:Sg,fragmentShader:Tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new us(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},P1=class extends er{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,c=null,f=null,u=null,l=null,d=null,p=null,g=new R1,x=e.getContextAttributes(),m=null,y=null,S=[],v=[],w=new se,b=null,T=new Wn;T.viewport=new Re;let C=new Wn;C.viewport=new Re;let M=[T,C],E=new C1,L=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let V=S[R];return V===void 0&&(V=new da,S[R]=V),V.getTargetRaySpace()},this.getControllerGrip=function(R){let V=S[R];return V===void 0&&(V=new da,S[R]=V),V.getGripSpace()},this.getHand=function(R){let V=S[R];return V===void 0&&(V=new da,S[R]=V),V.getHandSpace()};function _(R){let V=v.indexOf(R.inputSource);if(V===-1)return;let W=S[V];W!==void 0&&(W.update(R.inputSource,R.frame,c||a),W.dispatchEvent({type:R.type,data:R.inputSource}))}function P(){s.removeEventListener("select",_),s.removeEventListener("selectstart",_),s.removeEventListener("selectend",_),s.removeEventListener("squeeze",_),s.removeEventListener("squeezestart",_),s.removeEventListener("squeezeend",_),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",D);for(let R=0;R<S.length;R++){let V=v[R];V!==null&&(v[R]=null,S[R].disconnect(V))}L=null,B=null,g.reset(),t.setRenderTarget(m),d=null,l=null,u=null,s=null,y=null,I.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){r=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){o=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(R){c=R},this.getBaseLayer=function(){return l!==null?l:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(R){if(s=R,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",_),s.addEventListener("selectstart",_),s.addEventListener("selectend",_),s.addEventListener("squeeze",_),s.addEventListener("squeezestart",_),s.addEventListener("squeezeend",_),s.addEventListener("end",P),s.addEventListener("inputsourceschange",D),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(w),s.renderState.layers===void 0){let V={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ei(d.framebufferWidth,d.framebufferHeight,{format:Di,type:Rs,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let V=null,W=null,j=null;x.depth&&(j=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=x.stencil?yo:ho,W=x.stencil?vo:$i);let Z={colorFormat:e.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(s,e),l=u.createProjectionLayer(Z),s.updateRenderState({layers:[l]}),t.setPixelRatio(1),t.setSize(l.textureWidth,l.textureHeight,!1),y=new Ei(l.textureWidth,l.textureHeight,{format:Di,type:Rs,depthTexture:new sr(l.textureWidth,l.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:l.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(o),I.setContext(s),I.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function D(R){for(let V=0;V<R.removed.length;V++){let W=R.removed[V],j=v.indexOf(W);j>=0&&(v[j]=null,S[j].disconnect(W))}for(let V=0;V<R.added.length;V++){let W=R.added[V],j=v.indexOf(W);if(j===-1){for(let J=0;J<S.length;J++)if(J>=v.length){v.push(W),j=J;break}else if(v[J]===null){v[J]=W,j=J;break}if(j===-1)break}let Z=S[j];Z&&Z.connect(W)}}let k=new nt,O=new nt;function z(R,V,W){k.setFromMatrixPosition(V.matrixWorld),O.setFromMatrixPosition(W.matrixWorld);let j=k.distanceTo(O),Z=V.projectionMatrix.elements,J=W.projectionMatrix.elements,G=Z[14]/(Z[10]-1),H=Z[14]/(Z[10]+1),$=(Z[9]+1)/Z[5],et=(Z[9]-1)/Z[5],X=(Z[8]-1)/Z[0],tt=(J[8]+1)/J[0],st=G*X,rt=G*tt,at=j/(-X+tt),bt=at*-X;if(V.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(bt),R.translateZ(at),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),Z[10]===-1)R.projectionMatrix.copy(V.projectionMatrix),R.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let lt=G+at,Y=H+at,q=st-bt,ft=rt+(j-bt),gt=$*H/Y*lt,Mt=et*H/Y*lt;R.projectionMatrix.makePerspective(q,ft,gt,Mt,lt,Y),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function U(R,V){V===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(V.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(s===null)return;let V=R.near,W=R.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(W=g.depthFar)),E.near=C.near=T.near=V,E.far=C.far=T.far=W,(L!==E.near||B!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,B=E.far),T.layers.mask=R.layers.mask|2,C.layers.mask=R.layers.mask|4,E.layers.mask=T.layers.mask|C.layers.mask;let j=R.parent,Z=E.cameras;U(E,j);for(let J=0;J<Z.length;J++)U(Z[J],j);Z.length===2?z(E,T,C):E.projectionMatrix.copy(T.projectionMatrix),A(R,E,j)};function A(R,V,W){W===null?R.matrix.copy(V.matrixWorld):(R.matrix.copy(W.matrixWorld),R.matrix.invert(),R.matrix.multiply(V.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(V.projectionMatrix),R.projectionMatrixInverse.copy(V.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=p1*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(l===null&&d===null))return h},this.setFoveation=function(R){h=R,l!==null&&(l.fixedFoveation=R),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=R)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)};let F=null;function N(R,V){if(f=V.getViewerPose(c||a),p=V,f!==null){let W=f.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let j=!1;W.length!==E.cameras.length&&(E.cameras.length=0,j=!0);for(let J=0;J<W.length;J++){let G=W[J],H=null;if(d!==null)H=d.getViewport(G);else{let et=u.getViewSubImage(l,G);H=et.viewport,J===0&&(t.setRenderTargetTextures(y,et.colorTexture,l.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(y))}let $=M[J];$===void 0&&($=new Wn,$.layers.enable(J),$.viewport=new Re,M[J]=$),$.matrix.fromArray(G.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(G.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(H.x,H.y,H.width,H.height),J===0&&(E.matrix.copy($.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),j===!0&&E.cameras.push($)}let Z=s.enabledFeatures;if(Z&&Z.includes("depth-sensing")){let J=u.getDepthInformation(W[0]);J&&J.isValid&&J.texture&&g.init(t,J,s.renderState)}}for(let W=0;W<S.length;W++){let j=v[W],Z=S[W];j!==null&&Z!==void 0&&Z.update(j,V,c||a)}F&&F(R,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),p=null}let I=new G0;I.setAnimationLoop(N),this.setAnimationLoop=function(R){F=R},this.dispose=function(){}}},Er=new an,Eg=new ve;function Ag(i,t){function e(x,m){x.matrixAutoUpdate===!0&&x.updateMatrix(),m.value.copy(x.matrix)}function n(x,m){m.color.getRGB(x.fogColor.value,H0(i)),m.isFog?(x.fogNear.value=m.near,x.fogFar.value=m.far):m.isFogExp2&&(x.fogDensity.value=m.density)}function s(x,m,y,S,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(x,m):m.isMeshToonMaterial?(r(x,m),u(x,m)):m.isMeshPhongMaterial?(r(x,m),f(x,m)):m.isMeshStandardMaterial?(r(x,m),l(x,m),m.isMeshPhysicalMaterial&&d(x,m,v)):m.isMeshMatcapMaterial?(r(x,m),p(x,m)):m.isMeshDepthMaterial?r(x,m):m.isMeshDistanceMaterial?(r(x,m),g(x,m)):m.isMeshNormalMaterial?r(x,m):m.isLineBasicMaterial?(a(x,m),m.isLineDashedMaterial&&o(x,m)):m.isPointsMaterial?h(x,m,y,S):m.isSpriteMaterial?c(x,m):m.isShadowMaterial?(x.color.value.copy(m.color),x.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(x,m){x.opacity.value=m.opacity,m.color&&x.diffuse.value.copy(m.color),m.emissive&&x.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.bumpMap&&(x.bumpMap.value=m.bumpMap,e(m.bumpMap,x.bumpMapTransform),x.bumpScale.value=m.bumpScale,m.side===Xn&&(x.bumpScale.value*=-1)),m.normalMap&&(x.normalMap.value=m.normalMap,e(m.normalMap,x.normalMapTransform),x.normalScale.value.copy(m.normalScale),m.side===Xn&&x.normalScale.value.negate()),m.displacementMap&&(x.displacementMap.value=m.displacementMap,e(m.displacementMap,x.displacementMapTransform),x.displacementScale.value=m.displacementScale,x.displacementBias.value=m.displacementBias),m.emissiveMap&&(x.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,x.emissiveMapTransform)),m.specularMap&&(x.specularMap.value=m.specularMap,e(m.specularMap,x.specularMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest);let y=t.get(m),S=y.envMap,v=y.envMapRotation;S&&(x.envMap.value=S,Er.copy(v),Er.x*=-1,Er.y*=-1,Er.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Er.y*=-1,Er.z*=-1),x.envMapRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(Er)),x.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=m.reflectivity,x.ior.value=m.ior,x.refractionRatio.value=m.refractionRatio),m.lightMap&&(x.lightMap.value=m.lightMap,x.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,x.lightMapTransform)),m.aoMap&&(x.aoMap.value=m.aoMap,x.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,x.aoMapTransform))}function a(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform))}function o(x,m){x.dashSize.value=m.dashSize,x.totalSize.value=m.dashSize+m.gapSize,x.scale.value=m.scale}function h(x,m,y,S){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.size.value=m.size*y,x.scale.value=S*.5,m.map&&(x.map.value=m.map,e(m.map,x.uvTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function c(x,m){x.diffuse.value.copy(m.color),x.opacity.value=m.opacity,x.rotation.value=m.rotation,m.map&&(x.map.value=m.map,e(m.map,x.mapTransform)),m.alphaMap&&(x.alphaMap.value=m.alphaMap,e(m.alphaMap,x.alphaMapTransform)),m.alphaTest>0&&(x.alphaTest.value=m.alphaTest)}function f(x,m){x.specular.value.copy(m.specular),x.shininess.value=Math.max(m.shininess,1e-4)}function u(x,m){m.gradientMap&&(x.gradientMap.value=m.gradientMap)}function l(x,m){x.metalness.value=m.metalness,m.metalnessMap&&(x.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,x.metalnessMapTransform)),x.roughness.value=m.roughness,m.roughnessMap&&(x.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,x.roughnessMapTransform)),m.envMap&&(x.envMapIntensity.value=m.envMapIntensity)}function d(x,m,y){x.ior.value=m.ior,m.sheen>0&&(x.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),x.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(x.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,x.sheenColorMapTransform)),m.sheenRoughnessMap&&(x.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,x.sheenRoughnessMapTransform))),m.clearcoat>0&&(x.clearcoat.value=m.clearcoat,x.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(x.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,x.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(x.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Xn&&x.clearcoatNormalScale.value.negate())),m.dispersion>0&&(x.dispersion.value=m.dispersion),m.iridescence>0&&(x.iridescence.value=m.iridescence,x.iridescenceIOR.value=m.iridescenceIOR,x.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(x.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,x.iridescenceMapTransform)),m.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),m.transmission>0&&(x.transmission.value=m.transmission,x.transmissionSamplerMap.value=y.texture,x.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(x.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,x.transmissionMapTransform)),x.thickness.value=m.thickness,m.thicknessMap&&(x.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=m.attenuationDistance,x.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(x.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(x.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=m.specularIntensity,x.specularColor.value.copy(m.specularColor),m.specularColorMap&&(x.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,x.specularColorMapTransform)),m.specularIntensityMap&&(x.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,x.specularIntensityMapTransform))}function p(x,m){m.matcap&&(x.matcap.value=m.matcap)}function g(x,m){let y=t.get(m).light;x.referencePosition.value.setFromMatrixPosition(y.matrixWorld),x.nearDistance.value=y.shadow.camera.near,x.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Cg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(y,S){let v=S.program;n.uniformBlockBinding(y,v)}function c(y,S){let v=s[y.id];v===void 0&&(p(y),v=f(y),s[y.id]=v,y.addEventListener("dispose",x));let w=S.program;n.updateUBOMapping(y,w);let b=t.render.frame;r[y.id]!==b&&(l(y),r[y.id]=b)}function f(y){let S=u();y.__bindingPointIndex=S;let v=i.createBuffer(),w=y.__size,b=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,w,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function l(y){let S=s[y.id],v=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let b=0,T=v.length;b<T;b++){let C=Array.isArray(v[b])?v[b]:[v[b]];for(let M=0,E=C.length;M<E;M++){let L=C[M];if(d(L,b,M,w)===!0){let B=L.__offset,_=Array.isArray(L.value)?L.value:[L.value],P=0;for(let D=0;D<_.length;D++){let k=_[D],O=g(k);typeof k=="number"||typeof k=="boolean"?(L.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,B+P,L.__data)):k.isMatrix3?(L.__data[0]=k.elements[0],L.__data[1]=k.elements[1],L.__data[2]=k.elements[2],L.__data[3]=0,L.__data[4]=k.elements[3],L.__data[5]=k.elements[4],L.__data[6]=k.elements[5],L.__data[7]=0,L.__data[8]=k.elements[6],L.__data[9]=k.elements[7],L.__data[10]=k.elements[8],L.__data[11]=0):(k.toArray(L.__data,P),P+=O.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,S,v,w){let b=y.value,T=S+"_"+v;if(w[T]===void 0)return typeof b=="number"||typeof b=="boolean"?w[T]=b:w[T]=b.clone(),!0;{let C=w[T];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return w[T]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function p(y){let S=y.uniforms,v=0,w=16;for(let T=0,C=S.length;T<C;T++){let M=Array.isArray(S[T])?S[T]:[S[T]];for(let E=0,L=M.length;E<L;E++){let B=M[E],_=Array.isArray(B.value)?B.value:[B.value];for(let P=0,D=_.length;P<D;P++){let k=_[P],O=g(k),z=v%w,U=z%O.boundary,A=z+U;v+=U,A!==0&&w-A<O.storage&&(v+=w-A),B.__data=new Float32Array(O.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=O.storage}}}let b=v%w;return b>0&&(v+=w-b),y.__size=v,y.__cache={},this}function g(y){let S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function x(y){let S=y.target;S.removeEventListener("dispose",x);let v=a.indexOf(S.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:h,update:c,dispose:m}}var Fc=class{constructor(t={}){let{canvas:e=Lp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:l=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,y=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Rn,this.toneMapping=Ks,this.toneMappingExposure=1;let v=this,w=!1,b=0,T=0,C=null,M=-1,E=null,L=new Re,B=new Re,_=null,P=new Tt(0),D=0,k=e.width,O=e.height,z=1,U=null,A=null,F=new Re(0,0,k,O),N=new Re(0,0,k,O),I=!1,R=new ma,V=!1,W=!1,j=new ve,Z=new ve,J=new nt,G=new Re,H={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function et(){return C===null?z:1}let X=n;function tt(K,ut){return e.getContext(K,ut)}try{let K={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",pt,!1),X===null){let ut="webgl2";if(X=tt(ut,K),X===null)throw tt(ut)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(K){throw console.error("THREE.WebGLRenderer: "+K.message),K}let st,rt,at,bt,lt,Y,q,ft,gt,Mt,mt,Nt,At,zt,xt,ct,St,Ct,Ut,Pt,It,yt,Rt,ot;function Lt(){st=new W4(X),st.init(),yt=new Mg(X,st),rt=new z4(X,st,t,yt),at=new yg(X,st),rt.reverseDepthBuffer&&l&&at.buffers.depth.setReversed(!0),bt=new j4(X),lt=new og,Y=new bg(X,st,at,lt,rt,yt,bt),q=new B4(v),ft=new G4(v),gt=new t3(X),Rt=new k4(X,gt),Mt=new X4(X,gt,bt,Rt),mt=new Z4(X,Mt,gt,bt),Ut=new Y4(X,rt,Y),ct=new O4(lt),Nt=new rg(v,q,ft,st,rt,Rt,ct),At=new Ag(v,lt),zt=new cg,xt=new pg(st),Ct=new N4(v,q,ft,at,mt,d,h),St=new xg(v,mt,rt),ot=new Cg(X,bt,rt,at),Pt=new F4(X,st,bt),It=new q4(X,st,bt),bt.programs=Nt.programs,v.capabilities=rt,v.extensions=st,v.properties=lt,v.renderLists=zt,v.shadowMap=St,v.state=at,v.info=bt}Lt();let Q=new P1(v,X);this.xr=Q,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){let K=st.get("WEBGL_lose_context");K&&K.loseContext()},this.forceContextRestore=function(){let K=st.get("WEBGL_lose_context");K&&K.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(K){K!==void 0&&(z=K,this.setSize(k,O,!1))},this.getSize=function(K){return K.set(k,O)},this.setSize=function(K,ut,vt=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=K,O=ut,e.width=Math.floor(K*z),e.height=Math.floor(ut*z),vt===!0&&(e.style.width=K+"px",e.style.height=ut+"px"),this.setViewport(0,0,K,ut)},this.getDrawingBufferSize=function(K){return K.set(k*z,O*z).floor()},this.setDrawingBufferSize=function(K,ut,vt){k=K,O=ut,z=vt,e.width=Math.floor(K*vt),e.height=Math.floor(ut*vt),this.setViewport(0,0,K,ut)},this.getCurrentViewport=function(K){return K.copy(L)},this.getViewport=function(K){return K.copy(F)},this.setViewport=function(K,ut,vt,_t){K.isVector4?F.set(K.x,K.y,K.z,K.w):F.set(K,ut,vt,_t),at.viewport(L.copy(F).multiplyScalar(z).round())},this.getScissor=function(K){return K.copy(N)},this.setScissor=function(K,ut,vt,_t){K.isVector4?N.set(K.x,K.y,K.z,K.w):N.set(K,ut,vt,_t),at.scissor(B.copy(N).multiplyScalar(z).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(K){at.setScissorTest(I=K)},this.setOpaqueSort=function(K){U=K},this.setTransparentSort=function(K){A=K},this.getClearColor=function(K){return K.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(K=!0,ut=!0,vt=!0){let _t=0;if(K){let dt=!1;if(C!==null){let Ot=C.texture.format;dt=Ot===eh||Ot===th||Ot===K1}if(dt){let Ot=C.texture.type,Ht=Ot===Rs||Ot===$i||Ot===pa||Ot===vo||Ot===J1||Ot===$1,qt=Ct.getClearColor(),jt=Ct.getClearAlpha(),ae=qt.r,fe=qt.g,Yt=qt.b;Ht?(p[0]=ae,p[1]=fe,p[2]=Yt,p[3]=jt,X.clearBufferuiv(X.COLOR,0,p)):(g[0]=ae,g[1]=fe,g[2]=Yt,g[3]=jt,X.clearBufferiv(X.COLOR,0,g))}else _t|=X.COLOR_BUFFER_BIT}ut&&(_t|=X.DEPTH_BUFFER_BIT),vt&&(_t|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X.clear(_t)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),zt.dispose(),xt.dispose(),lt.dispose(),q.dispose(),ft.dispose(),mt.dispose(),Rt.dispose(),ot.dispose(),Nt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Gt),Q.removeEventListener("sessionend",xe),rn.stop()};function it(K){K.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let K=bt.autoReset,ut=St.enabled,vt=St.autoUpdate,_t=St.needsUpdate,dt=St.type;Lt(),bt.autoReset=K,St.enabled=ut,St.autoUpdate=vt,St.needsUpdate=_t,St.type=dt}function pt(K){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",K.statusMessage)}function Et(K){let ut=K.target;ut.removeEventListener("dispose",Et),Bt(ut)}function Bt(K){Jt(K),lt.remove(K)}function Jt(K){let ut=lt.get(K).programs;ut!==void 0&&(ut.forEach(function(vt){Nt.releaseProgram(vt)}),K.isShaderMaterial&&Nt.releaseShaderCache(K))}this.renderBufferDirect=function(K,ut,vt,_t,dt,Ot){ut===null&&(ut=H);let Ht=dt.isMesh&&dt.matrixWorld.determinant()<0,qt=V2(K,ut,vt,_t,dt);at.setMaterial(_t,Ht);let jt=vt.index,ae=1;if(_t.wireframe===!0){if(jt=Mt.getWireframeAttribute(vt),jt===void 0)return;ae=2}let fe=vt.drawRange,Yt=vt.attributes.position,Te=fe.start*ae,Ge=(fe.start+fe.count)*ae;Ot!==null&&(Te=Math.max(Te,Ot.start*ae),Ge=Math.min(Ge,(Ot.start+Ot.count)*ae)),jt!==null?(Te=Math.max(Te,0),Ge=Math.min(Ge,jt.count)):Yt!=null&&(Te=Math.max(Te,0),Ge=Math.min(Ge,Yt.count));let je=Ge-Te;if(je<0||je===1/0)return;Rt.setup(dt,_t,qt,vt,jt);let li,Le=Pt;if(jt!==null&&(li=gt.get(jt),Le=It,Le.setIndex(li)),dt.isMesh)_t.wireframe===!0?(at.setLineWidth(_t.wireframeLinewidth*et()),Le.setMode(X.LINES)):Le.setMode(X.TRIANGLES);else if(dt.isLine){let Zt=_t.linewidth;Zt===void 0&&(Zt=1),at.setLineWidth(Zt*et()),dt.isLineSegments?Le.setMode(X.LINES):dt.isLineLoop?Le.setMode(X.LINE_LOOP):Le.setMode(X.LINE_STRIP)}else dt.isPoints?Le.setMode(X.POINTS):dt.isSprite&&Le.setMode(X.TRIANGLES);if(dt.isBatchedMesh)if(dt._multiDrawInstances!==null)Le.renderMultiDrawInstances(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount,dt._multiDrawInstances);else if(st.get("WEBGL_multi_draw"))Le.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{let Zt=dt._multiDrawStarts,ys=dt._multiDrawCounts,De=dt._multiDrawCount,qi=jt?gt.get(jt).bytesPerElement:1,jr=lt.get(_t).currentProgram.getUniforms();for(let bi=0;bi<De;bi++)jr.setValue(X,"_gl_DrawID",bi),Le.render(Zt[bi]/qi,ys[bi])}else if(dt.isInstancedMesh)Le.renderInstances(Te,je,dt.count);else if(vt.isInstancedBufferGeometry){let Zt=vt._maxInstanceCount!==void 0?vt._maxInstanceCount:1/0,ys=Math.min(vt.instanceCount,Zt);Le.renderInstances(Te,je,ys)}else Le.render(Te,je)};function Dt(K,ut,vt){K.transparent===!0&&K.side===Pn&&K.forceSinglePass===!1?(K.side=Xn,K.needsUpdate=!0,qa(K,ut,vt),K.side=tr,K.needsUpdate=!0,qa(K,ut,vt),K.side=Pn):qa(K,ut,vt)}this.compile=function(K,ut,vt=null){vt===null&&(vt=K),m=xt.get(vt),m.init(ut),S.push(m),vt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(ut.layers)&&(m.pushLight(dt),dt.castShadow&&m.pushShadow(dt))}),K!==vt&&K.traverseVisible(function(dt){dt.isLight&&dt.layers.test(ut.layers)&&(m.pushLight(dt),dt.castShadow&&m.pushShadow(dt))}),m.setupLights();let _t=new Set;return K.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;let Ot=dt.material;if(Ot)if(Array.isArray(Ot))for(let Ht=0;Ht<Ot.length;Ht++){let qt=Ot[Ht];Dt(qt,vt,dt),_t.add(qt)}else Dt(Ot,vt,dt),_t.add(Ot)}),S.pop(),m=null,_t},this.compileAsync=function(K,ut,vt=null){let _t=this.compile(K,ut,vt);return new Promise(dt=>{function Ot(){if(_t.forEach(function(Ht){lt.get(Ht).currentProgram.isReady()&&_t.delete(Ht)}),_t.size===0){dt(K);return}setTimeout(Ot,10)}st.get("KHR_parallel_shader_compile")!==null?Ot():setTimeout(Ot,10)})};let Wt=null;function Xt(K){Wt&&Wt(K)}function Gt(){rn.stop()}function xe(){rn.start()}let rn=new G0;rn.setAnimationLoop(Xt),typeof self<"u"&&rn.setContext(self),this.setAnimationLoop=function(K){Wt=K,Q.setAnimationLoop(K),K===null?rn.stop():rn.start()},Q.addEventListener("sessionstart",Gt),Q.addEventListener("sessionend",xe),this.render=function(K,ut){if(ut!==void 0&&ut.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),ut.parent===null&&ut.matrixWorldAutoUpdate===!0&&ut.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(ut),ut=Q.getCamera()),K.isScene===!0&&K.onBeforeRender(v,K,ut,C),m=xt.get(K,S.length),m.init(ut),S.push(m),Z.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),R.setFromProjectionMatrix(Z),W=this.localClippingEnabled,V=ct.init(this.clippingPlanes,W),x=zt.get(K,y.length),x.init(),y.push(x),Q.enabled===!0&&Q.isPresenting===!0){let Ot=v.xr.getDepthSensingMesh();Ot!==null&&ql(Ot,ut,-1/0,v.sortObjects)}ql(K,ut,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(U,A),$=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,$&&Ct.addToRenderList(x,K),this.info.render.frame++,V===!0&&ct.beginShadows();let vt=m.state.shadowsArray;St.render(vt,K,ut),V===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let _t=x.opaque,dt=x.transmissive;if(m.setupLights(),ut.isArrayCamera){let Ot=ut.cameras;if(dt.length>0)for(let Ht=0,qt=Ot.length;Ht<qt;Ht++){let jt=Ot[Ht];ru(_t,dt,K,jt)}$&&Ct.render(K);for(let Ht=0,qt=Ot.length;Ht<qt;Ht++){let jt=Ot[Ht];su(x,K,jt,jt.viewport)}}else dt.length>0&&ru(_t,dt,K,ut),$&&Ct.render(K),su(x,K,ut);C!==null&&(Y.updateMultisampleRenderTarget(C),Y.updateRenderTargetMipmap(C)),K.isScene===!0&&K.onAfterRender(v,K,ut),Rt.resetDefaultState(),M=-1,E=null,S.pop(),S.length>0?(m=S[S.length-1],V===!0&&ct.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,y.pop(),y.length>0?x=y[y.length-1]:x=null};function ql(K,ut,vt,_t){if(K.visible===!1)return;if(K.layers.test(ut.layers)){if(K.isGroup)vt=K.renderOrder;else if(K.isLOD)K.autoUpdate===!0&&K.update(ut);else if(K.isLight)m.pushLight(K),K.castShadow&&m.pushShadow(K);else if(K.isSprite){if(!K.frustumCulled||R.intersectsSprite(K)){_t&&G.setFromMatrixPosition(K.matrixWorld).applyMatrix4(Z);let Ht=mt.update(K),qt=K.material;qt.visible&&x.push(K,Ht,qt,vt,G.z,null)}}else if((K.isMesh||K.isLine||K.isPoints)&&(!K.frustumCulled||R.intersectsObject(K))){let Ht=mt.update(K),qt=K.material;if(_t&&(K.boundingSphere!==void 0?(K.boundingSphere===null&&K.computeBoundingSphere(),G.copy(K.boundingSphere.center)):(Ht.boundingSphere===null&&Ht.computeBoundingSphere(),G.copy(Ht.boundingSphere.center)),G.applyMatrix4(K.matrixWorld).applyMatrix4(Z)),Array.isArray(qt)){let jt=Ht.groups;for(let ae=0,fe=jt.length;ae<fe;ae++){let Yt=jt[ae],Te=qt[Yt.materialIndex];Te&&Te.visible&&x.push(K,Ht,Te,vt,G.z,Yt)}}else qt.visible&&x.push(K,Ht,qt,vt,G.z,null)}}let Ot=K.children;for(let Ht=0,qt=Ot.length;Ht<qt;Ht++)ql(Ot[Ht],ut,vt,_t)}function su(K,ut,vt,_t){let dt=K.opaque,Ot=K.transmissive,Ht=K.transparent;m.setupLightsView(vt),V===!0&&ct.setGlobalState(v.clippingPlanes,vt),_t&&at.viewport(L.copy(_t)),dt.length>0&&Xa(dt,ut,vt),Ot.length>0&&Xa(Ot,ut,vt),Ht.length>0&&Xa(Ht,ut,vt),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function ru(K,ut,vt,_t){if((vt.isScene===!0?vt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[_t.id]===void 0&&(m.state.transmissionRenderTarget[_t.id]=new Ei(1,1,{generateMipmaps:!0,type:st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float")?ba:Rs,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));let Ot=m.state.transmissionRenderTarget[_t.id],Ht=_t.viewport||L;Ot.setSize(Ht.z,Ht.w);let qt=v.getRenderTarget();v.setRenderTarget(Ot),v.getClearColor(P),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),$&&Ct.render(vt);let jt=v.toneMapping;v.toneMapping=Ks;let ae=_t.viewport;if(_t.viewport!==void 0&&(_t.viewport=void 0),m.setupLightsView(_t),V===!0&&ct.setGlobalState(v.clippingPlanes,_t),Xa(K,vt,_t),Y.updateMultisampleRenderTarget(Ot),Y.updateRenderTargetMipmap(Ot),st.has("WEBGL_multisampled_render_to_texture")===!1){let fe=!1;for(let Yt=0,Te=ut.length;Yt<Te;Yt++){let Ge=ut[Yt],je=Ge.object,li=Ge.geometry,Le=Ge.material,Zt=Ge.group;if(Le.side===Pn&&je.layers.test(_t.layers)){let ys=Le.side;Le.side=Xn,Le.needsUpdate=!0,ou(je,vt,_t,li,Le,Zt),Le.side=ys,Le.needsUpdate=!0,fe=!0}}fe===!0&&(Y.updateMultisampleRenderTarget(Ot),Y.updateRenderTargetMipmap(Ot))}v.setRenderTarget(qt),v.setClearColor(P,D),ae!==void 0&&(_t.viewport=ae),v.toneMapping=jt}function Xa(K,ut,vt){let _t=ut.isScene===!0?ut.overrideMaterial:null;for(let dt=0,Ot=K.length;dt<Ot;dt++){let Ht=K[dt],qt=Ht.object,jt=Ht.geometry,ae=_t===null?Ht.material:_t,fe=Ht.group;qt.layers.test(vt.layers)&&ou(qt,ut,vt,jt,ae,fe)}}function ou(K,ut,vt,_t,dt,Ot){K.onBeforeRender(v,ut,vt,_t,dt,Ot),K.modelViewMatrix.multiplyMatrices(vt.matrixWorldInverse,K.matrixWorld),K.normalMatrix.getNormalMatrix(K.modelViewMatrix),dt.onBeforeRender(v,ut,vt,_t,K,Ot),dt.transparent===!0&&dt.side===Pn&&dt.forceSinglePass===!1?(dt.side=Xn,dt.needsUpdate=!0,v.renderBufferDirect(vt,ut,_t,dt,K,Ot),dt.side=tr,dt.needsUpdate=!0,v.renderBufferDirect(vt,ut,_t,dt,K,Ot),dt.side=Pn):v.renderBufferDirect(vt,ut,_t,dt,K,Ot),K.onAfterRender(v,ut,vt,_t,dt,Ot)}function qa(K,ut,vt){ut.isScene!==!0&&(ut=H);let _t=lt.get(K),dt=m.state.lights,Ot=m.state.shadowsArray,Ht=dt.state.version,qt=Nt.getParameters(K,dt.state,Ot,ut,vt),jt=Nt.getProgramCacheKey(qt),ae=_t.programs;_t.environment=K.isMeshStandardMaterial?ut.environment:null,_t.fog=ut.fog,_t.envMap=(K.isMeshStandardMaterial?ft:q).get(K.envMap||_t.environment),_t.envMapRotation=_t.environment!==null&&K.envMap===null?ut.environmentRotation:K.envMapRotation,ae===void 0&&(K.addEventListener("dispose",Et),ae=new Map,_t.programs=ae);let fe=ae.get(jt);if(fe!==void 0){if(_t.currentProgram===fe&&_t.lightsStateVersion===Ht)return cu(K,qt),fe}else qt.uniforms=Nt.getUniforms(K),K.onBeforeCompile(qt,v),fe=Nt.acquireProgram(qt,jt),ae.set(jt,fe),_t.uniforms=qt.uniforms;let Yt=_t.uniforms;return(!K.isShaderMaterial&&!K.isRawShaderMaterial||K.clipping===!0)&&(Yt.clippingPlanes=ct.uniform),cu(K,qt),_t.needsLights=G2(K),_t.lightsStateVersion=Ht,_t.needsLights&&(Yt.ambientLightColor.value=dt.state.ambient,Yt.lightProbe.value=dt.state.probe,Yt.directionalLights.value=dt.state.directional,Yt.directionalLightShadows.value=dt.state.directionalShadow,Yt.spotLights.value=dt.state.spot,Yt.spotLightShadows.value=dt.state.spotShadow,Yt.rectAreaLights.value=dt.state.rectArea,Yt.ltc_1.value=dt.state.rectAreaLTC1,Yt.ltc_2.value=dt.state.rectAreaLTC2,Yt.pointLights.value=dt.state.point,Yt.pointLightShadows.value=dt.state.pointShadow,Yt.hemisphereLights.value=dt.state.hemi,Yt.directionalShadowMap.value=dt.state.directionalShadowMap,Yt.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,Yt.spotShadowMap.value=dt.state.spotShadowMap,Yt.spotLightMatrix.value=dt.state.spotLightMatrix,Yt.spotLightMap.value=dt.state.spotLightMap,Yt.pointShadowMap.value=dt.state.pointShadowMap,Yt.pointShadowMatrix.value=dt.state.pointShadowMatrix),_t.currentProgram=fe,_t.uniformsList=null,fe}function au(K){if(K.uniformsList===null){let ut=K.currentProgram.getUniforms();K.uniformsList=po.seqWithValue(ut.seq,K.uniforms)}return K.uniformsList}function cu(K,ut){let vt=lt.get(K);vt.outputColorSpace=ut.outputColorSpace,vt.batching=ut.batching,vt.batchingColor=ut.batchingColor,vt.instancing=ut.instancing,vt.instancingColor=ut.instancingColor,vt.instancingMorph=ut.instancingMorph,vt.skinning=ut.skinning,vt.morphTargets=ut.morphTargets,vt.morphNormals=ut.morphNormals,vt.morphColors=ut.morphColors,vt.morphTargetsCount=ut.morphTargetsCount,vt.numClippingPlanes=ut.numClippingPlanes,vt.numIntersection=ut.numClipIntersection,vt.vertexAlphas=ut.vertexAlphas,vt.vertexTangents=ut.vertexTangents,vt.toneMapping=ut.toneMapping}function V2(K,ut,vt,_t,dt){ut.isScene!==!0&&(ut=H),Y.resetTextureUnits();let Ot=ut.fog,Ht=_t.isMeshStandardMaterial?ut.environment:null,qt=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:Ao,jt=(_t.isMeshStandardMaterial?ft:q).get(_t.envMap||Ht),ae=_t.vertexColors===!0&&!!vt.attributes.color&&vt.attributes.color.itemSize===4,fe=!!vt.attributes.tangent&&(!!_t.normalMap||_t.anisotropy>0),Yt=!!vt.morphAttributes.position,Te=!!vt.morphAttributes.normal,Ge=!!vt.morphAttributes.color,je=Ks;_t.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(je=v.toneMapping);let li=vt.morphAttributes.position||vt.morphAttributes.normal||vt.morphAttributes.color,Le=li!==void 0?li.length:0,Zt=lt.get(_t),ys=m.state.lights;if(V===!0&&(W===!0||K!==E)){let Ii=K===E&&_t.id===M;ct.setState(_t,K,Ii)}let De=!1;_t.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==ys.state.version||Zt.outputColorSpace!==qt||dt.isBatchedMesh&&Zt.batching===!1||!dt.isBatchedMesh&&Zt.batching===!0||dt.isBatchedMesh&&Zt.batchingColor===!0&&dt.colorTexture===null||dt.isBatchedMesh&&Zt.batchingColor===!1&&dt.colorTexture!==null||dt.isInstancedMesh&&Zt.instancing===!1||!dt.isInstancedMesh&&Zt.instancing===!0||dt.isSkinnedMesh&&Zt.skinning===!1||!dt.isSkinnedMesh&&Zt.skinning===!0||dt.isInstancedMesh&&Zt.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&Zt.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&Zt.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&Zt.instancingMorph===!1&&dt.morphTexture!==null||Zt.envMap!==jt||_t.fog===!0&&Zt.fog!==Ot||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==ct.numPlanes||Zt.numIntersection!==ct.numIntersection)||Zt.vertexAlphas!==ae||Zt.vertexTangents!==fe||Zt.morphTargets!==Yt||Zt.morphNormals!==Te||Zt.morphColors!==Ge||Zt.toneMapping!==je||Zt.morphTargetsCount!==Le)&&(De=!0):(De=!0,Zt.__version=_t.version);let qi=Zt.currentProgram;De===!0&&(qi=qa(_t,ut,dt));let jr=!1,bi=!1,ta=!1,Ye=qi.getUniforms(),ls=Zt.uniforms;if(at.useProgram(qi.program)&&(jr=!0,bi=!0,ta=!0),_t.id!==M&&(M=_t.id,bi=!0),jr||E!==K){at.buffers.depth.getReversed()?(j.copy(K.projectionMatrix),Up(j),Np(j),Ye.setValue(X,"projectionMatrix",j)):Ye.setValue(X,"projectionMatrix",K.projectionMatrix),Ye.setValue(X,"viewMatrix",K.matrixWorldInverse);let Gs=Ye.map.cameraPosition;Gs!==void 0&&Gs.setValue(X,J.setFromMatrixPosition(K.matrixWorld)),rt.logarithmicDepthBuffer&&Ye.setValue(X,"logDepthBufFC",2/(Math.log(K.far+1)/Math.LN2)),(_t.isMeshPhongMaterial||_t.isMeshToonMaterial||_t.isMeshLambertMaterial||_t.isMeshBasicMaterial||_t.isMeshStandardMaterial||_t.isShaderMaterial)&&Ye.setValue(X,"isOrthographic",K.isOrthographicCamera===!0),E!==K&&(E=K,bi=!0,ta=!0)}if(dt.isSkinnedMesh){Ye.setOptional(X,dt,"bindMatrix"),Ye.setOptional(X,dt,"bindMatrixInverse");let Ii=dt.skeleton;Ii&&(Ii.boneTexture===null&&Ii.computeBoneTexture(),Ye.setValue(X,"boneTexture",Ii.boneTexture,Y))}dt.isBatchedMesh&&(Ye.setOptional(X,dt,"batchingTexture"),Ye.setValue(X,"batchingTexture",dt._matricesTexture,Y),Ye.setOptional(X,dt,"batchingIdTexture"),Ye.setValue(X,"batchingIdTexture",dt._indirectTexture,Y),Ye.setOptional(X,dt,"batchingColorTexture"),dt._colorsTexture!==null&&Ye.setValue(X,"batchingColorTexture",dt._colorsTexture,Y));let ea=vt.morphAttributes;if((ea.position!==void 0||ea.normal!==void 0||ea.color!==void 0)&&Ut.update(dt,vt,qi),(bi||Zt.receiveShadow!==dt.receiveShadow)&&(Zt.receiveShadow=dt.receiveShadow,Ye.setValue(X,"receiveShadow",dt.receiveShadow)),_t.isMeshGouraudMaterial&&_t.envMap!==null&&(ls.envMap.value=jt,ls.flipEnvMap.value=jt.isCubeTexture&&jt.isRenderTargetTexture===!1?-1:1),_t.isMeshStandardMaterial&&_t.envMap===null&&ut.environment!==null&&(ls.envMapIntensity.value=ut.environmentIntensity),bi&&(Ye.setValue(X,"toneMappingExposure",v.toneMappingExposure),Zt.needsLights&&H2(ls,ta),Ot&&_t.fog===!0&&At.refreshFogUniforms(ls,Ot),At.refreshMaterialUniforms(ls,_t,z,O,m.state.transmissionRenderTarget[K.id]),po.upload(X,au(Zt),ls,Y)),_t.isShaderMaterial&&_t.uniformsNeedUpdate===!0&&(po.upload(X,au(Zt),ls,Y),_t.uniformsNeedUpdate=!1),_t.isSpriteMaterial&&Ye.setValue(X,"center",dt.center),Ye.setValue(X,"modelViewMatrix",dt.modelViewMatrix),Ye.setValue(X,"normalMatrix",dt.normalMatrix),Ye.setValue(X,"modelMatrix",dt.matrixWorld),_t.isShaderMaterial||_t.isRawShaderMaterial){let Ii=_t.uniformsGroups;for(let Gs=0,Ws=Ii.length;Gs<Ws;Gs++){let lu=Ii[Gs];ot.update(lu,qi),ot.bind(lu,qi)}}return qi}function H2(K,ut){K.ambientLightColor.needsUpdate=ut,K.lightProbe.needsUpdate=ut,K.directionalLights.needsUpdate=ut,K.directionalLightShadows.needsUpdate=ut,K.pointLights.needsUpdate=ut,K.pointLightShadows.needsUpdate=ut,K.spotLights.needsUpdate=ut,K.spotLightShadows.needsUpdate=ut,K.rectAreaLights.needsUpdate=ut,K.hemisphereLights.needsUpdate=ut}function G2(K){return K.isMeshLambertMaterial||K.isMeshToonMaterial||K.isMeshPhongMaterial||K.isMeshStandardMaterial||K.isShadowMaterial||K.isShaderMaterial&&K.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(K,ut,vt){lt.get(K.texture).__webglTexture=ut,lt.get(K.depthTexture).__webglTexture=vt;let _t=lt.get(K);_t.__hasExternalTextures=!0,_t.__autoAllocateDepthBuffer=vt===void 0,_t.__autoAllocateDepthBuffer||st.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),_t.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(K,ut){let vt=lt.get(K);vt.__webglFramebuffer=ut,vt.__useDefaultFramebuffer=ut===void 0},this.setRenderTarget=function(K,ut=0,vt=0){C=K,b=ut,T=vt;let _t=!0,dt=null,Ot=!1,Ht=!1;if(K){let jt=lt.get(K);if(jt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(X.FRAMEBUFFER,null),_t=!1;else if(jt.__webglFramebuffer===void 0)Y.setupRenderTarget(K);else if(jt.__hasExternalTextures)Y.rebindTextures(K,lt.get(K.texture).__webglTexture,lt.get(K.depthTexture).__webglTexture);else if(K.depthBuffer){let Yt=K.depthTexture;if(jt.__boundDepthTexture!==Yt){if(Yt!==null&&lt.has(Yt)&&(K.width!==Yt.image.width||K.height!==Yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Y.setupDepthRenderbuffer(K)}}let ae=K.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Ht=!0);let fe=lt.get(K).__webglFramebuffer;K.isWebGLCubeRenderTarget?(Array.isArray(fe[ut])?dt=fe[ut][vt]:dt=fe[ut],Ot=!0):K.samples>0&&Y.useMultisampledRTT(K)===!1?dt=lt.get(K).__webglMultisampledFramebuffer:Array.isArray(fe)?dt=fe[vt]:dt=fe,L.copy(K.viewport),B.copy(K.scissor),_=K.scissorTest}else L.copy(F).multiplyScalar(z).floor(),B.copy(N).multiplyScalar(z).floor(),_=I;if(at.bindFramebuffer(X.FRAMEBUFFER,dt)&&_t&&at.drawBuffers(K,dt),at.viewport(L),at.scissor(B),at.setScissorTest(_),Ot){let jt=lt.get(K.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+ut,jt.__webglTexture,vt)}else if(Ht){let jt=lt.get(K.texture),ae=ut||0;X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,jt.__webglTexture,vt||0,ae)}M=-1},this.readRenderTargetPixels=function(K,ut,vt,_t,dt,Ot,Ht){if(!(K&&K.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=lt.get(K).__webglFramebuffer;if(K.isWebGLCubeRenderTarget&&Ht!==void 0&&(qt=qt[Ht]),qt){at.bindFramebuffer(X.FRAMEBUFFER,qt);try{let jt=K.texture,ae=jt.format,fe=jt.type;if(!rt.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ut>=0&&ut<=K.width-_t&&vt>=0&&vt<=K.height-dt&&X.readPixels(ut,vt,_t,dt,yt.convert(ae),yt.convert(fe),Ot)}finally{let jt=C!==null?lt.get(C).__webglFramebuffer:null;at.bindFramebuffer(X.FRAMEBUFFER,jt)}}},this.readRenderTargetPixelsAsync=async function(K,ut,vt,_t,dt,Ot,Ht){if(!(K&&K.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=lt.get(K).__webglFramebuffer;if(K.isWebGLCubeRenderTarget&&Ht!==void 0&&(qt=qt[Ht]),qt){let jt=K.texture,ae=jt.format,fe=jt.type;if(!rt.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ut>=0&&ut<=K.width-_t&&vt>=0&&vt<=K.height-dt){at.bindFramebuffer(X.FRAMEBUFFER,qt);let Yt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,Yt),X.bufferData(X.PIXEL_PACK_BUFFER,Ot.byteLength,X.STREAM_READ),X.readPixels(ut,vt,_t,dt,yt.convert(ae),yt.convert(fe),0);let Te=C!==null?lt.get(C).__webglFramebuffer:null;at.bindFramebuffer(X.FRAMEBUFFER,Te);let Ge=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await Dp(X,Ge,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,Yt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ot),X.deleteBuffer(Yt),X.deleteSync(Ge),Ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(K,ut=null,vt=0){K.isTexture!==!0&&(ha("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ut=arguments[0]||null,K=arguments[1]);let _t=Math.pow(2,-vt),dt=Math.floor(K.image.width*_t),Ot=Math.floor(K.image.height*_t),Ht=ut!==null?ut.x:0,qt=ut!==null?ut.y:0;Y.setTexture2D(K,0),X.copyTexSubImage2D(X.TEXTURE_2D,vt,0,0,Ht,qt,dt,Ot),at.unbindTexture()},this.copyTextureToTexture=function(K,ut,vt=null,_t=null,dt=0){K.isTexture!==!0&&(ha("WebGLRenderer: copyTextureToTexture function signature has changed."),_t=arguments[0]||null,K=arguments[1],ut=arguments[2],dt=arguments[3]||0,vt=null);let Ot,Ht,qt,jt,ae,fe,Yt,Te,Ge,je=K.isCompressedTexture?K.mipmaps[dt]:K.image;vt!==null?(Ot=vt.max.x-vt.min.x,Ht=vt.max.y-vt.min.y,qt=vt.isBox3?vt.max.z-vt.min.z:1,jt=vt.min.x,ae=vt.min.y,fe=vt.isBox3?vt.min.z:0):(Ot=je.width,Ht=je.height,qt=je.depth||1,jt=0,ae=0,fe=0),_t!==null?(Yt=_t.x,Te=_t.y,Ge=_t.z):(Yt=0,Te=0,Ge=0);let li=yt.convert(ut.format),Le=yt.convert(ut.type),Zt;ut.isData3DTexture?(Y.setTexture3D(ut,0),Zt=X.TEXTURE_3D):ut.isDataArrayTexture||ut.isCompressedArrayTexture?(Y.setTexture2DArray(ut,0),Zt=X.TEXTURE_2D_ARRAY):(Y.setTexture2D(ut,0),Zt=X.TEXTURE_2D),X.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,ut.flipY),X.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ut.premultiplyAlpha),X.pixelStorei(X.UNPACK_ALIGNMENT,ut.unpackAlignment);let ys=X.getParameter(X.UNPACK_ROW_LENGTH),De=X.getParameter(X.UNPACK_IMAGE_HEIGHT),qi=X.getParameter(X.UNPACK_SKIP_PIXELS),jr=X.getParameter(X.UNPACK_SKIP_ROWS),bi=X.getParameter(X.UNPACK_SKIP_IMAGES);X.pixelStorei(X.UNPACK_ROW_LENGTH,je.width),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,je.height),X.pixelStorei(X.UNPACK_SKIP_PIXELS,jt),X.pixelStorei(X.UNPACK_SKIP_ROWS,ae),X.pixelStorei(X.UNPACK_SKIP_IMAGES,fe);let ta=K.isDataArrayTexture||K.isData3DTexture,Ye=ut.isDataArrayTexture||ut.isData3DTexture;if(K.isRenderTargetTexture||K.isDepthTexture){let ls=lt.get(K),ea=lt.get(ut),Ii=lt.get(ls.__renderTarget),Gs=lt.get(ea.__renderTarget);at.bindFramebuffer(X.READ_FRAMEBUFFER,Ii.__webglFramebuffer),at.bindFramebuffer(X.DRAW_FRAMEBUFFER,Gs.__webglFramebuffer);for(let Ws=0;Ws<qt;Ws++)ta&&X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,lt.get(K).__webglTexture,dt,fe+Ws),K.isDepthTexture?(Ye&&X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,lt.get(ut).__webglTexture,dt,Ge+Ws),X.blitFramebuffer(jt,ae,Ot,Ht,Yt,Te,Ot,Ht,X.DEPTH_BUFFER_BIT,X.NEAREST)):Ye?X.copyTexSubImage3D(Zt,dt,Yt,Te,Ge+Ws,jt,ae,Ot,Ht):X.copyTexSubImage2D(Zt,dt,Yt,Te,Ge+Ws,jt,ae,Ot,Ht);at.bindFramebuffer(X.READ_FRAMEBUFFER,null),at.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Ye?K.isDataTexture||K.isData3DTexture?X.texSubImage3D(Zt,dt,Yt,Te,Ge,Ot,Ht,qt,li,Le,je.data):ut.isCompressedArrayTexture?X.compressedTexSubImage3D(Zt,dt,Yt,Te,Ge,Ot,Ht,qt,li,je.data):X.texSubImage3D(Zt,dt,Yt,Te,Ge,Ot,Ht,qt,li,Le,je):K.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,dt,Yt,Te,Ot,Ht,li,Le,je.data):K.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,dt,Yt,Te,je.width,je.height,li,je.data):X.texSubImage2D(X.TEXTURE_2D,dt,Yt,Te,Ot,Ht,li,Le,je);X.pixelStorei(X.UNPACK_ROW_LENGTH,ys),X.pixelStorei(X.UNPACK_IMAGE_HEIGHT,De),X.pixelStorei(X.UNPACK_SKIP_PIXELS,qi),X.pixelStorei(X.UNPACK_SKIP_ROWS,jr),X.pixelStorei(X.UNPACK_SKIP_IMAGES,bi),dt===0&&ut.generateMipmaps&&X.generateMipmap(Zt),at.unbindTexture()},this.copyTextureToTexture3D=function(K,ut,vt=null,_t=null,dt=0){return K.isTexture!==!0&&(ha("WebGLRenderer: copyTextureToTexture3D function signature has changed."),vt=arguments[0]||null,_t=arguments[1]||null,K=arguments[2],ut=arguments[3],dt=arguments[4]||0),ha('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(K,ut,vt,_t,dt)},this.initRenderTarget=function(K){lt.get(K).__webglFramebuffer===void 0&&Y.setupRenderTarget(K)},this.initTexture=function(K){K.isCubeTexture?Y.setTextureCube(K,0):K.isData3DTexture?Y.setTexture3D(K,0):K.isDataArrayTexture||K.isCompressedArrayTexture?Y.setTexture2DArray(K,0):Y.setTexture2D(K,0),at.unbindTexture()},this.resetState=function(){b=0,T=0,C=null,at.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return As}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=we._getDrawingBufferColorSpace(t),e.unpackColorSpace=we._getUnpackColorSpace()}},zc=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Tt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rr=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var pc=new nt,h0=new nt,Oc=class extends ln{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){pc.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(pc);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){pc.setFromMatrixPosition(t.matrixWorld),h0.setFromMatrixPosition(this.matrixWorld);let n=pc.distanceTo(h0)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&(a-=a*e[s].hysteresis),n>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},u0=new nt,d0=new Re,p0=new Re,Rg=new nt,m0=new ve,mc=new nt,Sf=new Qi,g0=new ve,Tf=new bo,wo=class extends Pe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=pu,this.bindMatrix=new ve,this.bindMatrixInverse=new ve,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new fs),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,mc),this.boundingBox.expandByPoint(mc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Qi),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,mc),this.boundingSphere.expandByPoint(mc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sf.copy(this.boundingSphere),Sf.applyMatrix4(s),t.ray.intersectsSphere(Sf)!==!1&&(g0.copy(s).invert(),Tf.copy(t.ray).applyMatrix4(g0),!(this.boundingBox!==null&&Tf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Tf)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Re,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===pu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===yp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;d0.fromBufferAttribute(s.attributes.skinIndex,t),p0.fromBufferAttribute(s.attributes.skinWeight,t),u0.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=p0.getComponent(r);if(a!==0){let o=d0.getComponent(r);m0.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Rg.copy(u0).applyMatrix4(m0),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Dr=class extends ln{constructor(){super(),this.isBone=!0,this.type="Bone"}},Ur=class extends qn{constructor(t=null,e=1,n=1,s,r,a,o,h,c=Ti,f=Ti,u,l){super(null,a,o,h,c,f,s,r,u,l),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},x0=new ve,Pg=new ve,So=class i{constructor(t=[],e=[]){this.uuid=Co(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ve)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ve;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Pg;x0.multiplyMatrices(o,e[r]),x0.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Ur(e,t,t,Di,Ji);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Dr),this.bones.push(a),this.boneInverses.push(new ve().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Nr=class extends on{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},co=new ve,v0=new ve,gc=[],y0=new fs,Ig=new ve,aa=new Pe,ca=new Qi,ga=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Nr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ig)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,co),y0.copy(t.boundingBox).applyMatrix4(co),this.boundingBox.union(y0)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,co),ca.copy(t.boundingSphere).applyMatrix4(co),this.boundingSphere.union(ca)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),t.ray.intersectsSphere(ca)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,co),v0.multiplyMatrices(n,co),aa.matrixWorld=v0,aa.raycast(t,gc);for(let a=0,o=gc.length;a<o;a++){let h=gc[a];h.instanceId=r,h.object=this,e.push(h)}gc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Nr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,Q1,Ji));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,h=s*t;r[h]=o,r.set(n,h+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var I1=class extends hs{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Bc=new nt,Vc=new nt,_0=new ve,la=new bo,xc=new Qi,Ef=new nt,b0=new nt,L1=class extends ln{constructor(t=new Fe,e=new I1){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Bc.fromBufferAttribute(e,s-1),Vc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Bc.distanceTo(Vc);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(s),xc.radius+=r,t.ray.intersectsSphere(xc)===!1)return;_0.copy(s).invert(),la.copy(t.ray).applyMatrix4(_0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=this.isLineSegments?2:1,f=n.index,l=n.attributes.position;if(f!==null){let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let g=d,x=p-1;g<x;g+=c){let m=f.getX(g),y=f.getX(g+1),S=vc(this,t,la,h,m,y);S&&e.push(S)}if(this.isLineLoop){let g=f.getX(p-1),x=f.getX(d),m=vc(this,t,la,h,g,x);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let g=d,x=p-1;g<x;g+=c){let m=vc(this,t,la,h,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=vc(this,t,la,h,p-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function vc(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Bc.fromBufferAttribute(a,s),Vc.fromBufferAttribute(a,r),e.distanceSqToSegment(Bc,Vc,Ef,b0)>n)return;Ef.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(Ef);if(!(h<t.near||h>t.far))return{distance:h,point:b0.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var M0=new nt,w0=new nt,Hc=class extends L1{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)M0.fromBufferAttribute(e,s),w0.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+M0.distanceTo(w0);t.setAttribute("lineDistance",new ee(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var To=class extends hs{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},S0=new ve,D1=new bo,yc=new Qi,_c=new nt,xa=class extends ln{constructor(t=new Fe,e=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yc.copy(n.boundingSphere),yc.applyMatrix4(s),yc.radius+=r,t.ray.intersectsSphere(yc)===!1)return;S0.copy(s).invert(),D1.copy(t.ray).applyMatrix4(S0);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,c=n.index,u=n.attributes.position;if(c!==null){let l=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=l,g=d;p<g;p++){let x=c.getX(p);_c.fromBufferAttribute(u,x),T0(_c,x,h,s,t,e,this)}}else{let l=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let p=l,g=d;p<g;p++)_c.fromBufferAttribute(u,p),T0(_c,p,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function T0(i,t,e,n,s,r,a){let o=D1.distanceSqToPoint(i);if(o<e){let h=new nt;D1.closestPointToPoint(i,h),h.applyMatrix4(n);let c=s.ray.origin.distanceTo(h);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Ni=class extends qn{constructor(t,e,n,s,r,a,o,h,c){super(t,e,n,s,r,a,o,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ps=class i extends Fe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],l=[],d=[],p=0,g=[],x=n/2,m=0;y(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new ee(u,3)),this.setAttribute("normal",new ee(l,3)),this.setAttribute("uv",new ee(d,2));function y(){let v=new nt,w=new nt,b=0,T=(e-t)/n;for(let C=0;C<=r;C++){let M=[],E=C/r,L=E*(e-t)+t;for(let B=0;B<=s;B++){let _=B/s,P=_*h+o,D=Math.sin(P),k=Math.cos(P);w.x=L*D,w.y=-E*n+x,w.z=L*k,u.push(w.x,w.y,w.z),v.set(D,T,k).normalize(),l.push(v.x,v.y,v.z),d.push(_,1-E),M.push(p++)}g.push(M)}for(let C=0;C<s;C++)for(let M=0;M<r;M++){let E=g[M][C],L=g[M+1][C],B=g[M+1][C+1],_=g[M][C+1];(t>0||M!==0)&&(f.push(E,L,_),b+=3),(e>0||M!==r-1)&&(f.push(L,B,_),b+=3)}c.addGroup(m,b,0),m+=b}function S(v){let w=p,b=new se,T=new nt,C=0,M=v===!0?t:e,E=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,x*E,0),l.push(0,E,0),d.push(.5,.5),p++;let L=p;for(let B=0;B<=s;B++){let P=B/s*h+o,D=Math.cos(P),k=Math.sin(P);T.x=M*k,T.y=x*E,T.z=M*D,u.push(T.x,T.y,T.z),l.push(0,E,0),b.x=D*.5+.5,b.y=k*.5*E+.5,d.push(b.x,b.y),p++}for(let B=0;B<s;B++){let _=w+B,P=L+B;v===!0?f.push(P,P+1,_):f.push(P+1,P,_),C+=3}c.addGroup(m,C,v===!0?1:2),m+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},va=class i extends Ps{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},U1=class i extends Fe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),f(),this.setAttribute("position",new ee(r,3)),this.setAttribute("normal",new ee(r.slice(),3)),this.setAttribute("uv",new ee(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let S=new nt,v=new nt,w=new nt;for(let b=0;b<e.length;b+=3)d(e[b+0],S),d(e[b+1],v),d(e[b+2],w),h(S,v,w,y)}function h(y,S,v,w){let b=w+1,T=[];for(let C=0;C<=b;C++){T[C]=[];let M=y.clone().lerp(v,C/b),E=S.clone().lerp(v,C/b),L=b-C;for(let B=0;B<=L;B++)B===0&&C===b?T[C][B]=M:T[C][B]=M.clone().lerp(E,B/L)}for(let C=0;C<b;C++)for(let M=0;M<2*(b-C)-1;M++){let E=Math.floor(M/2);M%2===0?(l(T[C][E+1]),l(T[C+1][E]),l(T[C][E])):(l(T[C][E+1]),l(T[C+1][E+1]),l(T[C+1][E]))}}function c(y){let S=new nt;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(y),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function f(){let y=new nt;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];let v=x(y)/2/Math.PI+.5,w=m(y)/Math.PI+.5;a.push(v,1-w)}p(),u()}function u(){for(let y=0;y<a.length;y+=6){let S=a[y+0],v=a[y+2],w=a[y+4],b=Math.max(S,v,w),T=Math.min(S,v,w);b>.9&&T<.1&&(S<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),w<.2&&(a[y+4]+=1))}}function l(y){r.push(y.x,y.y,y.z)}function d(y,S){let v=y*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function p(){let y=new nt,S=new nt,v=new nt,w=new nt,b=new se,T=new se,C=new se;for(let M=0,E=0;M<r.length;M+=9,E+=6){y.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),v.set(r[M+6],r[M+7],r[M+8]),b.set(a[E+0],a[E+1]),T.set(a[E+2],a[E+3]),C.set(a[E+4],a[E+5]),w.copy(y).add(S).add(v).divideScalar(3);let L=x(w);g(b,E+0,y,L),g(T,E+2,S,L),g(C,E+4,v,L)}}function g(y,S,v,w){w<0&&y.x===1&&(a[S]=y.x-1),v.x===0&&v.z===0&&(a[S]=w/2/Math.PI+.5)}function x(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ya=class i extends U1{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Gc=class i extends Fe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),c=0,f=[],u=new nt,l=new nt,d=[],p=[],g=[],x=[];for(let m=0;m<=n;m++){let y=[],S=m/n,v=0;m===0&&a===0?v=.5/e:m===n&&h===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){let b=w/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+S*o),u.y=t*Math.cos(a+S*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+S*o),p.push(u.x,u.y,u.z),l.copy(u).normalize(),g.push(l.x,l.y,l.z),x.push(b+v,1-S),y.push(c++)}f.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){let S=f[m][y+1],v=f[m][y],w=f[m+1][y],b=f[m+1][y+1];(m!==0||a>0)&&d.push(S,v,b),(m!==n-1||h<Math.PI)&&d.push(v,w,b)}this.setIndex(d),this.setAttribute("position",new ee(p,3)),this.setAttribute("normal",new ee(g,3)),this.setAttribute("uv",new ee(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kr=class extends hs{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Tt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Is=class extends hs{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Tt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Y1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function bc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Eo=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},N1=class extends Eo{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mu,endingEnd:mu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gu:r=t,o=2*e-n;break;case xu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case gu:a=t,h=2*n-e;break;case xu:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(h-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,f=this._offsetPrev,u=this._offsetNext,l=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),g=p*p,x=g*p,m=-l*x+2*l*g-l*p,y=(1+l)*x+(-1.5-2*l)*g+(-.5+l)*p+1,S=(-1-d)*x+(1.5+d)*g+.5*p,v=d*x-d*g;for(let w=0;w!==o;++w)r[w]=m*a[f+w]+y*a[c+w]+S*a[h+w]+v*a[u+w];return r}},k1=class extends Eo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,f=(n-e)/(s-e),u=1-f;for(let l=0;l!==o;++l)r[l]=a[c+l]*u+a[h+l]*f;return r}},F1=class extends Eo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ki=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=bc(e,this.TimeBufferType),this.values=bc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:bc(t.times,Array),values:bc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new F1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new k1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new N1(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ac:e=this.InterpolantFactoryMethodDiscrete;break;case d1:e=this.InterpolantFactoryMethodLinear;break;case Yl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ac;case this.InterpolantFactoryMethodLinear:return d1;case this.InterpolantFactoryMethodSmooth:return Yl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(s!==void 0&&Lg(s))for(let o=0,h=s.length;o!==h;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Yl,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)h=!0;else{let u=o*n,l=u-n,d=u+n;for(let p=0;p!==n;++p){let g=e[u+p];if(g!==e[l+p]||g!==e[d+p]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let u=o*n,l=a*n;for(let d=0;d!==n;++d)e[l+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,h=a*n,c=0;c!==n;++c)e[h+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ki.prototype.TimeBufferType=Float32Array;Ki.prototype.ValueBufferType=Float32Array;Ki.prototype.DefaultInterpolation=d1;var Fr=class extends Ki{constructor(t,e,n){super(t,e,n)}};Fr.prototype.ValueTypeName="bool";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=Ac;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var z1=class extends Ki{};z1.prototype.ValueTypeName="color";var O1=class extends Ki{};O1.prototype.ValueTypeName="number";var B1=class extends Eo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)ye.slerpFlat(r,0,a,c-o,a,c,h);return r}},Wc=class extends Ki{InterpolantFactoryMethodLinear(t){return new B1(this.times,this.values,this.getValueSize(),t)}};Wc.prototype.ValueTypeName="quaternion";Wc.prototype.InterpolantFactoryMethodSmooth=void 0;var zr=class extends Ki{constructor(t,e,n){super(t,e,n)}};zr.prototype.ValueTypeName="string";zr.prototype.ValueBufferType=Array;zr.prototype.DefaultInterpolation=Ac;zr.prototype.InterpolantFactoryMethodLinear=void 0;zr.prototype.InterpolantFactoryMethodSmooth=void 0;var V1=class extends Ki{};V1.prototype.ValueTypeName="vector";var H1=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return h?h(f):f},this.setURLModifier=function(f){return h=f,this},this.addHandler=function(f,u){return c.push(f,u),this},this.removeHandler=function(f){let u=c.indexOf(f);return u!==-1&&c.splice(u,2),this},this.getHandler=function(f){for(let u=0,l=c.length;u<l;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null}}},Dg=new H1,G1=class{constructor(t){this.manager=t!==void 0?t:Dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};G1.DEFAULT_MATERIAL_NAME="__DEFAULT";var _a=class extends ln{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Tt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Xc=class extends _a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Tt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Af=new ve,E0=new nt,A0=new nt,qc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ma,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;E0.setFromMatrixPosition(t.matrixWorld),e.position.copy(E0),A0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(A0),e.updateMatrixWorld(),Af.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Af),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Af)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var C0=new ve,fa=new nt,Cf=new nt,W1=class extends qc{constructor(){super(new Wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new nt(1,0,0),new nt(-1,0,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,1,0),new nt(0,-1,0)],this._cubeUps=[new nt(0,1,0),new nt(0,1,0),new nt(0,1,0),new nt(0,1,0),new nt(0,0,1),new nt(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),fa.setFromMatrixPosition(t.matrixWorld),n.position.copy(fa),Cf.copy(n.position),Cf.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Cf),n.updateMatrixWorld(),s.makeTranslation(-fa.x,-fa.y,-fa.z),C0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(C0)}},jc=class extends _a{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new W1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},X1=class extends qc{constructor(){super(new Nc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yc=class extends _a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new X1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var sh="\\[\\]\\.:\\/",Ug=new RegExp("["+sh+"]","g"),rh="[^"+sh+"]",Ng="[^"+sh.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",rh),Fg=/(WCOD+)?/.source.replace("WCOD",Ng),zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),Bg=new RegExp("^"+kg+Fg+zg+Og+"$"),Vg=["material","materials","bones","map"],q1=class{constructor(t,e,n){let s=n||Je.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Je=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ug,"")}static parseTrackName(t){let e=Bg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=n(o.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Je.Composite=q1;Je.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Je.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Je.prototype.GetterByBindingType=[Je.prototype._getValue_direct,Je.prototype._getValue_array,Je.prototype._getValue_arrayElement,Je.prototype._getValue_toArray];Je.prototype.SetterByBindingTypeAndVersioning=[[Je.prototype._setValue_direct,Je.prototype._setValue_direct_setNeedsUpdate,Je.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_array,Je.prototype._setValue_array_setNeedsUpdate,Je.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_arrayElement,Je.prototype._setValue_arrayElement_setNeedsUpdate,Je.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Je.prototype._setValue_fromArray,Je.prototype._setValue_fromArray_setNeedsUpdate,Je.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Y8=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Or={velshari:[16624754,3619440,16755540,5864703],lumen:[5470655,462391,16759875,5742591],stone:[13140320,3358818,16755283,5677055],myco:[6567824,592422,16734657,1765119],thal:[1204876,202027,4322047,13981167],skaari:[10996198,4608902,16757084,7462911],arb:[12098421,3360360,16762460,7331071],rem:[8541522,1976125,16731673,9684731],choir:[2571392,462124,16749625,3710975],arch:[8938586,1121596,16757049,5950207]};for(let i in Or)Or[i]=Or[i].map(t=>new Tt(t));function Y0(i,t,e,n,s,r,a){let[o,h,c,f]=Or[i];e.fog.color.lerp(o,t*.86).multiplyScalar(1-.56*a*t),e.fog.density+=(.00385-e.fog.density)*t,n.color.lerp(f,.47*t),n.intensity*=1-.52*t,s.color.lerp(c,.51*t),s.intensity*=1-.27*t,r.zenith.value.lerp(h.clone().convertLinearToSRGB(),t),r.veil.value+=(.86-r.veil.value)*t}function Z0(i,t){let e=i.material,n=e.onBeforeCompile;e.flatShading=!1,e.customProgramCacheKey=()=>"emissary-21",e.onBeforeCompile=s=>{n(s),s.uniforms.sunEdge={value:Or[t][2]},s.uniforms.skyEdge={value:Or[t][3]},s.vertexShader=`varying vec3 shellPoint;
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
  `)}}function J0(i,t,e,n,s){let[,,r,a]=Or[t.alien],o=5+t.id%6,h=(c,f)=>{let u=e+f*Math.cos(c),l=n+f*Math.sin(c);return[u,s(u,l)+.16,l]};for(let c=0;c<o*8;c++){let f=Math.PI*2*c/(o*8),u=Math.PI*2*(c+1)/(o*8),l=(d,p,g)=>{i.tri(h(f,d),h(u,d),h(f,d+p),g),i.tri(h(u,d),h(u,d+p),h(f,d+p),g)};l(4.24,.046,r),l(4.55,.033,a),c%4===0&&i.tri(h(f,4.1),h(u,4.1),h((f+u)/2,c%8===0?3.31:3.81),c%8===0?a:r)}}var{PI:pi,sin:de,cos:me,floor:Hg,abs:oh}=Math,jn=pi*2,Gg={velshari:"f3cd83 583561 244baf d68a37 61f7ff",lumen:"ffe3af a75073 fb9993 ffbe56 fff7c0",stone:"715661 302d43 464055 d98546 6ce4ff",myco:"b782bf 513855 643c99 e891c7 f2adff",thal:"276388 172c49 1070cf e85260 60f7fc",skaari:"7e849d 342e43 35476a c32637 ffc860",arb:"f4edd5 134859 307762 e6af4f 6dffb7",rem:"586377 1a2032 383a52 b03333 ff7048",choir:"64c9e2 373073 3353b6 f8c453 bcffff",arch:"89334b 351d3f 62214c e58041 edb0ff"},$0=Object.fromEntries(Object.entries(Gg).map(([i,t])=>[i,t.split(" ").map(e=>"#"+e)])),Wg=Object.fromEntries(Object.entries($0).map(([i,t])=>[i,new Tt(t[4]).multiplyScalar(2.2)])),Ma=i=>$0[i];function Xg(i,t,e,n,s,r){let a=me(s),o=de(s),h=(v,w,b)=>[t+r*(a*v+o*b),e+r*w,n+r*(a*b-o*v)],c=(v,w,b,T,C,M,E,L,B=0)=>i.part(v,w,...h(b,T,C),r*M,r*E,r*L,s+B),f=(...v)=>c("box",...v);function u(v,w,b,T,C,M=C,E=C){if(C>.74)return c("ball",v,w,b,T,C,M,E);let L=[w,b+M,T],B=[w-C,b-M*.51,T+E],_=[w+C,b-M*.51,T+E],P=[w,b-M*.51,T-E];d(v,L,B,_),d(v,L,_,P),d(v,L,P,B),d(v,P,_,B)}let l=(v,w,b,T,C,M)=>c("cylinder",v,w,b,T,C,M,C),d=(v,w,b,T)=>i.tri(h(...w),h(...b),h(...T),v),p=(v,w,b,T,C)=>{d(v,w,b,T),d(v,w,T,C)};function g(v,[w,b,T],[C,M,E],L){let B=Math.abs(b-M)>Math.abs(w-C),_=(P,D,k,O)=>[P+(B?O:0),D+(B?0:O),k];p(v,_(w,b,T,-L),_(w,b,T,L),_(C,M,E,L),_(C,M,E,-L)),Math.abs(E-T)>Math.abs(M-b)+Math.abs(C-w)?p(v,[w-L,b,T],[w+L,b,T],[C+L,M,E],[C-L,M,E]):p(v,[w,b,T-L],[w,b,T+L],[C,M,E+L],[C,M,E-L])}function x(v,w,b,T,C,M,E,L=0,B=0,_=jn,P=20){let D=(k,O)=>{let z=(C+O)*me(k),U=(M+O)*de(k);return[w+z*me(L)+U*de(B)*de(L),b+U*me(B),T-z*de(L)+U*de(B)*me(L)]};for(let k=0;k<P;k++){let O=k*_/P,z=O+_/P;p(v,D(O,E),D(O,-E),D(z,-E),D(z,E))}}function m(v,w,b,T=10,C=0){let M;for(let[E,L,B,_=0,P=0,D=1]of b){let k=[];for(let O=0;O<T;O++){let z=jn*O/T,U=L*(1+C*(de(3*z+E*.13)+.5*me(5*z-E*.1)));k.push([v+_+U*de(z),E,w+P+D*U*me(z)])}if(M)for(let O=0;O<T;O++){let z=(O+1)%T;L?p(B,M[O],M[z],k[z],k[O]):d(B,M[O],M[z],k[O])}M=k}}function y(v,w,b,T,C,M,E,L,B,_,P=0,D=!1){let k=(O,z,U=1)=>{let A=C+(M-C)*z/_,F=E+(L-E)*O/B,N=w*U*me(A)*de(F),I=w*U*de(A);return[N*me(P)-I*de(P),v+N*de(P)+I*me(P),w*U*me(A)*me(F)]};for(let O=0;O<_;O++)for(let z=0;z<B;z++){let U=D?.04:0;p((z+3*O)%5?b:T,k(z,O),k(z+1-U,O),k(z+1-U,O+1-U),k(z,O+1-U)),D&&(z*7+O*3)%4===0&&p(D,k(z+.14,O+.24,1.01),k(z+.33,O+.24,1.01),k(z+.33,O+.35,1.01),k(z+.14,O+.35,1.01))}}function S(v,w,b,T,C,M,E){p(M,[v-T,w,b],[v+T,w,b],[v+T,w+C,b],[v-T,w+C,b]);for(let L=0;L<6;L++){let B=_=>[v+T*me(_),w+C+T*de(_),b];d(M,[v,w+C,b],B(L*pi/6),B((L+1)*pi/6))}E&&x(E,v,w+C,b+.03,T,T,T*.13,0,0,pi,8)}return{part:c,box:f,post:l,orb:u,tri:d,panel:p,spar:g,halo:x,loft:m,shell:y,arch:S}}function ah(i,t,e,n,s,r,a,o,h=!1,c="house"){let f=t.alien,[u,l,d,p,g]=Ma(f),x=Wg[f],{part:m,box:y,post:S,orb:v,tri:w,panel:b,spar:T,halo:C,loft:M,shell:E,arch:L}=Xg(i,e,n,s,r,a),B=c==="heart",_=c==="shed",P=Hg(oh(de(e*.131+s*.817))*4),D=B?17:_?7:h?14:8+P*1.41,k=B?24:o?10:7,O=[-1,1],z="#fffce4",U="#ffbd55",A=new Tt("#ffdb82").multiplyScalar(2.1),F=(R,V,W=0)=>{for(let j=0;j<R;j++){let Z=j*jn/R+W;V(de(Z),me(Z),j,Z)}};if(t.wet||f==="thal"){S(l,0,.12,0,8.3,1.07);for(let R of O)for(let V of O)y(l,5*R,-2,5*V,1.65,5,1.65)}else S(l,0,-1.25,0,8,3.7);function N(R,V=_?3:1.72){if(o){y(l,0,2.05,R-1.78,V*2,3.6,3.51);for(let W=0;W<6;W++){let j=(Z,J)=>[V*me(Z*pi/6),3.86+V*de(Z*pi/6),R-J];b(d,j(W,0),j(W+1,0),j(W+1,3.47),j(W,3.47))}L(0,.42,R,V,3.44,l,p);for(let W of O)T(p,[W*V,.36,R+.08],[W*V,3.94,R+.08],.22),T(x,[W*.31,1.9,R+.07],[W*.31,3,R+.07],.072);y(u,0,.31,R+.47,V*2+.9,.59,1.66)}}function I(R=5.65){M(0,0,[[.4,R+1.4],[1,R+.5,d],[5.2,R*.81,l],[6.12,R+.4,p],[6.51,R+.4,g],[7,0,d]],k),N(R+.5)}switch(f){case"velshari":{let W=function(Z,J,G,H){return[Z*G,R+J*G*.2+H,J*G]};I();let R=B?15:D+1,V=B?9:8.25;M(0,0,[[6,4],[7,2,u],[R,1.24,d]],k),m(o?"round":"ball","#198eaa",0,R,0,4,4,4),F(B?37:o?9:4,(Z,J,G)=>{let H=1.03*de(G*2.46),$=me(H),et=Z*$,X=J*$,tt=4.73+1.64*oh(me(G*1.9));o&&v(G%2?"#64a978":"#acce86",3.65*et,R+3.65*de(H),3.65*X,.88,.82,.89),T(G%3?U:x,[3.54*et,R+3.54*de(H),3.54*X],[tt*et,R+tt*de(H),tt*X],.18)});let j=B?64:o?24:16;F(j,(Z,J,G,H)=>{let $=de(H+jn/j),et=me(H+jn/j),X=(st,rt)=>W(Z,J,st,rt),tt=(st,rt)=>W($,et,st,rt);if(b("#6984a9",X(V,-.65),X(V,.65),tt(V,.65),tt(V,-.65)),b("#c2d4ff",X(V,.65),X(V-1,.65),tt(V-1,.65),tt(V,.65)),b(l,X(V,-.65),X(V-1,-.65),tt(V-1,-.65),tt(V,-.65)),o){let st=rt=>W(de(H+jn/j*.68),me(H+jn/j*.68),V+.07,rt);b(A,X(V+.07,-.4),X(V+.07,.27),st(.27),st(-.4))}G%(j/8)||T("#b4ceff",X(3.7,0),X(V,0),.107)});for(let Z of O)(B||h)&&M(Z*5.37,-3,[[.45,2],[R*.59,1.2,d],[R+.4,.71,p],[R+1,.91,x],[R+5.4,0,p]],6);if(B)for(let Z of O){C("#a2d2ff",Z*8,14+Z*7,2,3.47,3.47,.051,.24,.35),y(p,Z*8,14+Z*7,2,2,.8,.89);for(let J of O)T(u,[Z*8,14+Z*7,2],[Z*8+3.33*J,14+Z*7,2-.8*J],.035)}break}case"lumen":{let R=B?18:D+2,V=B?12:8.78;(B||h)&&(E(R-1,V*.73,"#384796","#c080da",.16,1.56,0,jn,B?28:12,B?6:3,0,x),C(A,0,R+.44,0,V*.75,V*.75,.131,0,1.54,jn,36)),M(0,0,[[.46,4.5],[1.6,3,p],[4,1.85,d],[R-3,1.35,u],[R,4,z]],k),N(4.3),m(o?"round":"ball",A,0,R,0,3.6,2.32,3.6);let W=B?36:o?11:5;F(W,(j,Z,J,G)=>{let H=R-4.7+1.85*me(G*3+P),$=.7+.3*de(G*7),et=[0,R+1,0];for(let tt=1;tt<=4;tt++){let st=G+tt*.135,rt=[V*tt*.25*de(st),R+1+1.9*de(pi*tt*.25)+(H-R-1)*tt*tt/16,V*tt*.25*me(st)];if(T(z,et,rt,.053),o&&tt<4&&(B||tt===2)&&v([u,d,x][(tt+J)%3],...rt,.67*$,.95*$,.67*$),B||tt===4){let at=2*pi/W;T("#ffc3c9",rt,[V*tt*.25*de(st+at),rt[1]+1.85*(me((G+at)*3+P)-me(G*3+P))*tt*tt/16,V*tt*.25*me(st+at)],.031)}et=rt}let X=Math.max(1,H-1.8-oh(me(J*4))*6);T(p,et,[et[0]*.97,X,et[2]*.97],.049),o&&v(A,et[0]*.97,X,et[2]*.97,.22,.31,.22)});break}case"skaari":case"stone":{let R=f==="stone",V=B?4:h?3:D>10?2:1,W=5.25,j=1+V*W,Z=R?8.23:7.9,J=5.79;for(let G=0;G<V;G++){let H=1+W*G,$=Z-G*(R?.14:.71),et=J-G*.47;if(M(0,0,[[H-.6,$,l,0,-1,.68],[H+2.48,$-.24,G%2?l:d,0,-1,.68],[H+2.82,$-.09,u,0,-1,.68],[H+W-.57,$-.6,G%2?d:l,0,-1,.68],[H+W-.55,0,u,0,-1]],8,.042),y(l,0,H+2.17,et-.97,$*1.52,4.97,2.94),y(u,0,H,et+.38,$*1.74,.52,2.96),R)for(let X of O){let tt=X*3.52;if(L(tt,H+.32,et+.58,2.26,1.44,"#ff9639","#6e3823"),o){L(tt,H+.32,et+.65,1.65,1,A);for(let st=-1;st<=1;st++)T(l,[tt+st*1.45,H+.3,et+.71],[tt+st*1.45,H+3.1,et+.71],.107);T(l,[tt-2.22,H+1.71,et+.74],[tt+2.22,H+1.71,et+.74],.109)}}else{for(let X=-2;X<=2;X++){let tt=$*.274*X;L(tt,H+.32,et+.58,$*.105,2.42,X%2?A:"#ff9039")}if(o||h){let X=$*.61;T(l,[X,H,et+1.65],[X,H+6.74,et+1.65],.105),w(p,[X,H+6.73,et+1.65],[X+2.9,H+5.64,et+1],[X,H+4.76,et+1.65])}}}if(R){for(let H of O)T(l,[H*1,1,7.45],[H*1,j+4,5.5],.16),T(p,[H*3,j,1],[-H*.88,j+5,1],.24);y(p,0,j+5,1,3,.67,1.23);let G=j*.69+1.3;y(l,0,G,6.49,1.78,3.22,1.39),y(A,0,G,7.21,1.34,1.26,.14)}else M(0,0,[[j-.69,Z-V*.73],[j+1,4.39,d,-1,-1],[j+3+P,0,u,-2,-2]],7,.1);N(7.41,R?1.22:1.39);break}case"myco":{let V=function(W,j,Z,J,G){let H=G?k:8;M(W,j,[[.32,J*.72],[Z*.27,J*.39,l],[Z*.61,J*.2,d,.4],[Z*.83,J*.43,u],[Z*.92,J*.84,d],[Z,J,l],[Z+.31,J,x],[Z+J*.24,J*.66,"#873ed9"],[Z+J*.34,0,l]],H,.073),G&&o&&F(B?24:9,($,et,X,tt)=>{let st=[$*1.92,Z*.58,et*1.92],rt=[$*4.26,Z*.84,et*4.26],at=[$*8.04,Z+.09,et*8.04];T(X%2?p:l,st,rt,.179),T(l,rt,at,.18);let bt=X%2?x:"#36e6ff";if(T(bt,rt,[de(tt+.28)*7.76,Z,me(tt+.28)*7.76],.064),v(bt,$*5.92,Z*.9,et*5.92,.21,.45,.21),B){let lt=tt+1.43;T(p,[$*2,Z*.32,et*2],[de(lt)*2.58,Z*.73,me(lt)*2.58],.123),T("#8dfdff",[$*6.55,1,et*6.55],[$*2.4,Z*.5,et*2.4],.054)}})},R=1.32*D;V(0,0,R,7.8,!0),F(B?6:o?3:2,(W,j,Z)=>{let J=R*(.3+.13*(Z%3)),G=B?8:5.38;if(V(W*G,j*G,J,B?4:2.85,!1),B){let H=(Z+.5)*pi/3+1,$=[de(H)*7,J*.86,me(H)*7];T(x,[W*G,J,j*G],$,.068),T(x,$,[de(H+.524)*G,R*(.3+.13*((Z+1)%3)),me(H+.524)*G],.068)}},1),N(5.83);break}case"thal":{let V=function(W,j,Z,J,G){if(M(W,j,[[0,J],[1,J,"#fa6232"],[2,J*.95,l],[Z*.47,J*.66,"#173a51"],[Z*.59,J*.57,l],[Z*.61,J*.61,u],[Z*.86,J*.33,l],[Z,J*.22,d],[Z+.5,0,p]],G,.106),o&&G>8)for(let H=1;H<=3;H++)F(B?9:3,($,et,X)=>{let tt=Z*.23*H,st=J*(1-.19*H),rt=X%2?x:A;v("#2181c5",$*st,tt,et*st,st*.56,st*.43,st*.56),v(rt,$*st*1.47,tt+.11,et*st*1.47,.34,.33,.34)},H*1.1)},R=D*1.42;V(0,-1,R,5.43,k);for(let W of O)V(W*5.34,-2,R*(.6+.19*W),2.93,7);if(o&&F(B?30:14,(W,j,Z,J)=>{if(j>.93)return;let G=W*7.26,H=j*7.26,$=2.45+1.84*de(Z*1.74);T("#f2d9bb",[G,0,H],[G+.39,$,H],.08),T("#f2d9bb",[G+.39,$,H],[G+.18,$+.58,H+.2],.08),v("#ff455d",G+.18,$+.57,H+.2,.28,.54,.28)}),N(5.12),B)for(let W=0;W<3;W++)C(x,0,R+W*1.35,0,3+W*1.5,3+W*1.5,.067,0,1.43);break}case"arb":{let R=D+4;M(0,0,[[.32,7.7],[2,6.64,p],[6,5.71,"#33415b"],[R*.8,1.76,l],[R,0,u]],k);let V=B?18:o?9:5;F(V,(W,j,Z)=>{let J=R*(Z%2?.92:1.4),G=[6.92*W,1,6.92*j],H=[4.81*W,J*.63,4.81*j],$=[6.09*W,J,6.09*j],et=[H[0]-j*1.11,H[1],H[2]+W*1.11],X=[H[0]+j*1.11,H[1],H[2]-W*1.11];w("#29334b",G,et,X),w("#596889",et,X,$),T(p,G,H,.104),T(p,H,$,.095),o&&(T("#59cfff",[G[0],2,G[2]],et,.06),v(A,...H,.28,.57,.28))},pi/V),N(7.17),m(o?"round":"ball",x,0,R,0,3.96,3.96,3.96);for(let W of O)E(R,5.11+W*.55,"#15283a",l,-.18,.18,.21,jn-.4,B?30:14,2,.65*W,o?x:!1);B&&F(6,(W,j,Z)=>{M(8.19*W,8.19*j,[[1,1.4],[11,.78,l],[12,1.1,p],[12.4,.93,x],[18,0,"#354466"]],6)},pi/6);break}case"rem":{let R=D*.78;M(0,0,[[.5,6],[R*.49,7.47,"#363645",-.3,0,.86],[R*.78,7.26,u,.55,0,.9],[R*1.19,6.38,d,-.87],[R*1.49,4.58,"#484253",.46],[R*1.62,0,l,2]],k,.143),o&&F(B?18:9,(W,j,Z,J)=>{let G=[W*7.66,1,j*7.66],H=[W*8.2,R*.68,j*8.2],$=[W*5.3+.3,R*1.44,j*5.3];T(p,G,H,.046),T(p,H,$,.054),T(p,H,[de(J+jn/(B?18:9))*8.2,R*.68,me(J+jn/(B?18:9))*8.2],.057),v(x,...H,.176,.19,.176),v(l,6*W,R*(.69+.38*de(Z*5)),6*j,1.23,1.76,1.47)});let V=R*1.05+1.33;if(v(l,0,V,6.31,3.01,3.05,1.42),v("#e71c1b",0,V,7.28,2.26,2.24,.93),v(x,0,V,7.94,1.4,1.33,.53),C(p,0,V,7.42,2.66,2.66,.19),N(7.84),B)for(let W=0;W<9;W++)for(let j=0;j<3;j++){let Z=W*1.26,J=j*1.65,G=22+W*.72+j*1.21;v(l,Z,G,J,.76,.5,.62),v(x,Z,G,J+.52,.19);for(let H of O)T(u,[Z,G,J],[Z-.48,G-.58,J+H*.91],.063)}break}case"choir":{let R=D*.47;M(0,0,[[.5,7.56],[R,7.91,d],[R+2,7.26,u],[R+4.34,5.25,"#639dff"],[R+5.56,0,g]],k),N(8);let V=B?9:o?5:3;for(let W=0;W<V;W++){let j=W*pi/V,Z=D*(.73+.32*me(W*2.44+P)),J=6.93,G=.39*de(W*1.65+P),H=(X,tt)=>[J*me(X)*me(j)+tt*de(j),R+Z*de(X),-J*me(X)*de(j)+tt*me(j)],$=B?32:o?12:8,et;for(let X=0;X<=$;X++){let tt=X*pi/$,st=Z*de(tt)*G,rt=H(tt,st);X&&T(W%2?x:A,et,rt,B?.21:.11),o&&X%3===0&&v(x,...rt,.19),X&&o&&T("#69beff",H(tt-pi/$,st-.45*me(tt*11)),H(tt,st+.45*me(tt*11)),.06),et=rt}}if(B){m("round",A,0,R+6,0,1.84,1.94,1.84);for(let W=0;W<7;W++){let j;for(let Z=0;Z<29;Z++){let J=Z*.39,G=Z*.19+W*jn/7,H=[J*de(G),R+6+J*me(G),2*de(Z*.41)];Z&&T(W%2?x:A,j,H,.081),j=H}}}break}case"arch":{I(5.03);let R=D+2,V=7.51;B&&(C(A,0,8,0,4,4,.21,0,1.54),F(7,(j,Z)=>T("#83b7ff",[j*4,8,Z*4],[j*1.6,R-6,Z*1.6],.067))),m(o?"round":"ball",A,0,R,0,3.78,3.78,3.78);let W=B?36:o?12:8;for(let j=0;j<(o?2:1);j++){let Z=V-1.77*j,J=j?"#ba4327":"#631f23",G=.81-j*.39,H=j?.61:.32;E(R,Z,J,j?"#ea7632":"#461629",-1.52,1.52,G,jn-G,W,B?12:o?7:4,H,o?A:!1);for(let $ of O)E(R,Z,J,p,$*G*.85,$*1.52,-G,G,B?9:4,B?4:2,H)}C(p,0,R,0,8.92,8.92,.18,.18,1.33),o&&C("#80deff",0,R,0,8.47,8.47,.074,.18,1.33),B&&(C(l,0,R+5,0,11,11,.61,0,1.48,jn,48),C(A,0,R+5,0,11,11,.12,0,1.45,jn,48),F(16,(j,Z)=>T(p,[j*7,R+1,Z*7],[j*11,R+5,Z*11],.079)));break}}}function Q0(i,t,e,n,s){i.blocks.push([e,s,23]),ah(i,t,e,n,s,0,2.6,!0,!0,"heart")}var{sin:ne,cos:Ie,PI:Br,hypot:qg,min:jg,max:ex}=Math,mi=Br*2,Yg={velshari:"Unfurl the magsail",lumen:"Flash the light lattice",stone:"Launch an ore capsule",myco:"Awaken the spore pod",thal:"Send a sonar pulse",skaari:"Signal a flyby",arb:"Energize the force cage",rem:"Assemble a probe",choir:"Call a stellar flare",arch:"Run a forecast"};function K0(i,t,e){let n,s,r=-20,a=0,o=(h,c,f,u)=>{let l=c?.alien&&c.sites.find(m=>m.kind==="farm"),d=l?qg(f-c.x-l.x,u-c.y-l.z):1/0;if(s&&(c!==n||d>360)&&(i.remove(s.root),s.root.traverse(m=>{m.geometry&&m.geometry.dispose()}),n=s=null),d>360)return"";s||(n=c,r=-20,s=Zg(t,c.alien),s.root.position.set(c.x+l.x,e(c,l.x,l.z),c.y+l.z),i.add(s.root)),a=h;let p=h-r,g=p>=0&&p<6,x=g?p/6:h%18/18;return s.tick(x,h,g?ne(Br*x):0),d<94?Yg[c.alien]:""};return o.activate=()=>{s&&(r=a)},o}function Zg(i,t){let e=new ie,n=new i,s=new i,r=new i,[a,o,h,c,f]=Ma(t),u=new Tt(f).multiplyScalar(2.8),l=new Tt("#ffbb48").multiplyScalar(2.5),d=new Tt("#48ebff").multiplyScalar(2.6),p=(C,M,E,L,B,_,P=_,D=_)=>C.part("round",M,E,L,B,_,P,D),g=(C,M,E,L,B,_,P,D,k=0)=>C.part("box",M,E,L,B,_,P,D,k);function x(C,M,E,L,B=40){for(let _=0;_<B;_++){let P=mi*_/B,D=mi*(_+1)/B;C.tri(E(P,-L),E(P,L),E(D,L),M),C.tri(E(P,-L),E(D,L),E(D,-L),M)}}let m=(C,M,E,L,B=E)=>x(C,M,(_,P)=>[(E+P)*Ie(_),L+(B+P)*ne(_),0],.31),y=(C,M,E,L)=>x(C,M,(B,_)=>[(E+_)*Ie(B),L,(E+_)*ne(B)],.48),S=C=>{let M=C.finish();return M.castShadow=!1,e.add(M),M},v=(C,M,E,L,B=1)=>{C.position.set(M,E,L),C.scale.setScalar(B)},w;for(let C of[-1,1])for(let M of[-16,18]){let E=C*17;n.part("cylinder",o,E,1,M,3,4,3);for(let L=0;L<6;L++){let B=mi*L/6,_=Ie(B),P=ne(B);n.bar(a,[E+3.2*_,.25,M+3.2*P],[E+1.48*_,4.4,M+1.48*P],.29),n.bar(c,[E+1.48*_,4.4,M+1.48*P],[E+.43*_,6.2,M+.43*P],.11)}n.part("cylinder",c,E,3,M,3.3,.7,3.3),p(n,u,E,4.2,M,1.25,1.8,1.25)}switch(t){case"velshari":for(let C of[18.7,19.4,19.7])x(s,C>19?d:c,(M,E)=>[(C+E)*Ie(M),(C+E)*ne(M)*.68,.38*ne(6*M)],.068,88);m(s,d,19,0,11),m(s,c,18.4,0,10.5);for(let C=0;C<12;C++){let M=C*mi/12;s.bar(c,[0,0,5],[19*Ie(M),11*ne(M),0],.09)}p(s,c,0,0,5,6,1.8,2.8);for(let C=-2;C<=2;C++)g(s,h,2*C,.6,7,1.6,1.7,1.5);r.part("cone",d,0,0,0,2.2,6,2.2),w=(C,M,E,L,B)=>{v(C,6*ne(E*mi),22+3*ne(L),-2,1+.25*B),C.rotation.y=.63*ne(E*mi),v(M,0,9,13,1+.5*B),M.rotation.y=L};break;case"lumen":for(let C=0;C<16;C++){let M=C*mi/16;s.bar(c,[0,0,0],[10*Ie(M),4,10*ne(M)],.059),s.bar(a,[0,7,0],[10*Ie(M),4,10*ne(M)],.079)}for(let C=-5;C<=5;C++){let M=(E,L)=>[E*2,L+E*E*.15,Ie(E*.3)*3];s.tri(M(C,0),M(C+1,0),[0,9,0],C%2?a:"#fffce9"),p(r,C%2?l:u,2*C,1.7*Ie(C),0,1.15),C<5&&r.bar(c,[2*C,1.7*Ie(C),0],[2*C+2,1.7*Ie(C+1),0],.2)}for(let C of[-1,1])p(s,c,4*C,-1,0,1.9,2.6,1.9);w=(C,M,E,L,B)=>{v(C,0,14+23*E*E,-3,1-.64*E**8),C.rotation.z=.16*ne(L),v(M,0,8,3,1+.2*B),M.rotation.y=.22*ne(L)};break;case"stone":for(let C of[-1,1]){for(let M=0;M<10;M++){let E=-15+M*3,L=6+(E+16)*24/29;n.bar(h,[E,0,C*2],[E,L,C*2],.31),n.bar(c,[E,L-1,C*2],[E+3,0,C*2],.13)}n.bar(o,[-16,6,C*2],[13,30,C*2],1);for(let M=0;M<12;M++)p(n,d,-16+2.6*M,6.8+2.15*M,C*2,.57);n.bar(c,[C*13,0,0],[C*13,18+C*10.76,0],1.1)}p(s,l,0,0,0,3.4,1.4,1.4),s.part("cylinder",a,0,0,0,1.6,1,1.6);for(let C=0;C<6;C++)r.part("cone",d,Ie(C)*3,1,ne(C)*3,1.7,6+C%3,1.7);w=(C,M,E,L,B)=>{let _=E*E;v(C,-16+50*_,7+41.38*_,0,1-_**6),C.rotation.z=.692,v(M,12,6,11,1+.23*B),M.rotation.y=L*.4};break;case"myco":for(let C=0;C<12;C++){let M=14*Ie(C*2.4),E=10*ne(C*2.4);for(let L=0;L<5;L++){let B=_=>[M*_/5,.45+.23*ne(_*1.7+C),E*_/5+ne(_*1.6+C)];s.bar(c,B(L),B(L+1),.12),s.bar(u,B(L),[B(L)[0]+ne(L),.4,B(L)[2]+1.1],.049)}s.bar("#ffe1ac",[0,0,0],[M,1,E],.28),s.bar(a,[M,0,E],[M,5+C%4,E],.5),p(s,C%2?h:u,M,5+C%4,E,2.2,1.2,2.2),r.part("ball",u,.6*M,C,.6*E,.42,.6,.42)}for(let C of[-1,1])p(n,c,C*3,4,0,3,4,5);w=(C,M,E,L,B)=>{v(C,0,.4,0,.2+.85*ne(Br*E)),v(M,0,6+E*17,0,1+.3*B),M.rotation.y=L};break;case"thal":for(let C=0;C<3;C++){let M=C*mi/3;n.bar(h,[Ie(M)*7,0,ne(M)*7],[Ie(M)*4,11,ne(M)*4],.9)}for(let C=0;C<8;C++)x(n,C%2?d:c,(M,E)=>[(5.4+E)*Ie(M)*Ie(C*.39),12+(5.4+E)*ne(M),(5.4+E)*Ie(M)*ne(C*.39)],.063);p(n,h,0,12,0,5),m(n,u,5.6,12);for(let C of[s,r])m(C,d,14,0),y(C,u,14,0);w=(C,M,E,L,B)=>{for(let[_,P]of[[C,0],[M,.5]]){let D=(3*E+P)%1;v(_,0,12,3+15*D,.19+D),_.rotation.y=.36*ne(L)}};break;case"skaari":for(let C of[-1,1]){for(let M=-5;M<=5;M++){let E=3.16-.043*M*M;g(s,M===-2?"#be3737":"#8a99ba",M*1.9,0,E*C,1.76,2.52,.52),g(s,d,M*1.9,.55,(E+.3)*C,.72,.21,.16)}for(let M=0;M<4;M++)s.part("cone",M%2?l:"#d05531",-11-M,0,C*2,1-.21*M,1.2,1-.21*M)}p(s,o,0,0,0,13,2.4,3),g(s,c,-2,1,0,13,2,6),g(s,d,1,2,2,26,.56,.7);for(let C of[-1,1])s.tri([7,0,0],[-11,0,10*C],[-6,0,0],a),p(s,l,-11,0,C*2,3,1,1);p(r,d,0,0,0,5,.47,.47),w=(C,M,E,L,B)=>{let _=50*E-25;v(C,_,22+2*ne(L),0),C.rotation.x=.3*ne(L),v(M,_+14+33*E,24+2*ne(L),2,E<.6?1:.04)};break;case"arb":for(let C=0;C<8;C++)x(r,C%2?l:c,(M,E)=>[(5.35+C*.43+E)*Ie(M),.16*ne(4*M+C),(5.35+C*.43+E)*ne(M)],.114,68);m(n,l,5.33,18),p(n,"#09061d",0,18,0,5.1);for(let C=0;C<6;C++){let M=C*mi/6;g(s,o,13*Ie(M),13*ne(M),0,3.6,3.6,3.6),g(s,u,13*Ie(M),13*ne(M),1.9,2,.61,.34)}m(s,u,13,0),y(r,l,8,0),y(r,u,6.2,0),w=(C,M,E,L,B)=>{v(C,0,18,0,1-.27*B),C.rotation.z=E*mi,v(M,0,18,0),M.rotation.set(.32,0,L*.46)};break;case"rem":for(let C=0;C<18;C++){let M=C*mi/18;g(s,o,4*Ie(M),2*ne(M*3),4*ne(M),2,3,2,M),p(r,u,8*Ie(M),3*ne(M*3),8*ne(M),.55)}for(let C of[-1,1])for(let M=-1;M<=1;M++)s.bar(a,[3*C,0,M*2],[C*8,-4,M*6],.48),s.bar(o,[C*8,-4,M*6],[C*9,-9,M*7],.39);for(let C=-4;C<=4;C++)for(let M=-2;M<=2;M++)C*C+M*M<18&&g(s,(C+M)%4?"#576477":u,C*.93,M*.97,4.4-.088*C*C,.81,.86,.62);p(s,u,0,1,5,1.4),w=(C,M,E,L,B)=>{v(C,0,10+E**4*24,0,jg(1,.12+2*E)),v(M,0,12,0,1.7-E),M.rotation.y=L*2,C.rotation.y=.41*ne(L)};break;case"choir":for(let C=0;C<9;C++)x(s,C%3?"#ff721c":l,(M,E)=>[(8+C*.67+E)*Ie(M),(7+.58*C+E)*ne(M)+.5*ne(6*M+C*.41),ne(M*2+C*.53)*5],.12,72);p(n,l,0,16,0,6.8);for(let C=-4;C<=4;C++)g(n,h,4*C,29-C*C*.28,-3,3.1,4,1,.15*C);for(let C of[-1,1])x(s,l,(M,E)=>[12*Ie(M)+E,8*ne(M)+2*ne(6*M+C)+E,2*Ie(6*M+C)],.45,84);p(r,d,0,0,0,1.7),w=(C,M,E,L,B)=>{v(C,0,18,0,1+.41*B),C.rotation.z=L*.34,v(M,12*Ie(E*mi),18+9*ne(E*mi),3)};break;case"arch":for(let C=0;C<6;C++){let M=E=>[Ie(E*Br/3)*4,0,ne(E*Br/3)*4];s.tri(M(C),M(C+1),[0,8,0],C%2?c:l),s.tri(M(C+1),M(C),[0,-8,0],C%2?"#dc8030":l),p(r,C%2?f:d,12*Ie(C*Br/3),12*ne(C*Br/3),0,1.3)}for(let C=0;C<3;C++){let M=C*1.047;x(r,l,(E,L)=>[(13+L)*Ie(E),(13+L)*ne(E)*Ie(M),(13+L)*ne(E)*ne(M)],.097,64)}m(r,u,12,0),y(r,c,15,0),w=(C,M,E,L,B)=>{v(C,0,17+2*ne(L),0,1+.28*B),C.rotation.y=L,v(M,0,17,0),M.rotation.set(.3,E*mi,L*.27)};break}S(n);let b=S(s),T=S(r);return{root:e,tick:(C,M,E)=>w(b,T,C,M,E)}}var{PI:Yn,cos:Mn,sin:Oe,abs:ch,max:sx}=Math,Ln=2*Yn,td="#e69842",Kc="#ffdc89",tl="#ffefd8",ed="#5de8db",Jg="#a4bcff",nd="#fd6040",Vr=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),wa=(i,t)=>new Tt(i).multiplyScalar(t);function id(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",l="head")=>i.part(u,l);function a(u,l,d,p){let g;for(let x=0;x<=l;x++){let m=x/l,y=[];for(let S=0;S<=u;S++){let v=S/u;if(y.push([d(v,m),p(v,m)]),S&&x){let w=g[S-1],b=g[S],T=y[S],C=y[S-1];i.quad(w[0],b[0],T[0],C[0],[w[1],b[1],T[1],C[1]])}}g=y}}function o([u,l,d],p,g,x=p,m=p,y=7){a(y,4,(S,v)=>[u+p*Oe(v*Yn)*Oe(S*Ln),l-x*Mn(v*Yn),d+m*Oe(v*Yn)*Mn(S*Ln)],(S,v)=>wa(g,.45+.77*v))}function h(u,l,d,p,g){let x=new nt(...l).sub(new nt(...u)).normalize(),m=new nt(0,0,1).cross(x).normalize(),y=x.clone().cross(m);a(6,1,(S,v)=>{let w=new nt(...Vr(u,l,v)),b=d+(p-d)*v;return w.addScaledVector(m,b*Mn(S*Ln)).addScaledVector(y,b*Oe(S*Ln)).toArray()},(S,v)=>wa(g,.74+.35*v))}function c(u,l,d,p,g,x=0){let m=Math.atan2(l[1]-u[1],l[0]-u[0]);a(n?2:4,n?5:8,(y,S)=>{let[v,w,b]=Vr(u,l,S),T=y*2-1,C=d*T*(.045+Oe(S*Yn)**.76)+x*Oe(S*Yn);return[v-C*Oe(m),w+C*Mn(m),b+.049*Oe(S*Yn)-.043*ch(T)]},(y,S)=>new Tt(p).lerp(new Tt(g),S*S).multiplyScalar(.72+.37*y+.15*(y===.5)))}let f=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),a(26,2,(l,d)=>{let p=Ln*l,g=.491+.02*d;return[f*g*Oe(p),5.956+.1*Mn(p)+.074*d+.021*Oe(p)**2,(g+.018+.023*Mn(p))*Mn(p)-.019]},(l,d)=>d===.5?Kc:td),o([0,6.039,.531],.079,td,.103,.033),o([0,6.042,.554],.053,e==="gem"?ed:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let l=0;l<3;l++)c([u*.344,5.983,.239],[u*(.809-.095*l),6.287+.171*l,-.029],.071,Jg,tl,u*.033);r("silk","chest");for(let l=0;l<2;l++){let d=l?7:9;for(let p=0;p<d;p++){let g=p/(d-1),x=[u*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*l],m=[u*((l?1.489:1.941)-.826*g+.293*Oe(Yn*g)),(l?3.551:2.96)+2.227*g,-1.66-.228*g-.158*l];c(x,m,l?.163:.217,l?"#447bb4":"#6296d8",l?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),o([u*.403,4.542,-.379],.144,Kc,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let l of[-1,1]){let d=[l*.263,6.137,-.042],p=[l*.523,6.496,-.128],g=[l*.396,6.875,-.168],x=[l*.889,6.593,-.116];r("suede"),h(d,p,.117,.071,"#734236"),h(p,g,.076,.019,"#984c34"),h(p,x,.058,.016,"#995439"),h(p,[l*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,y]of[g,x,p].entries()){r();for(let S=-1;S<2;S++){let v=.918+S*1.013+.17*Oe(2.6*m+s);c(y,[y[0]+l*.261*Mn(v),y[1]+.239*Oe(v),y[2]+S*.099],.093,"#19604c",u,.039*l)}(m===1||m===2)&&(r("metal"),h(y,[y[0],y[1]-.14,y[2]],.009,.008,Kc),o([y[0],y[1]-.168,y[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let l=ch(u),d=.138-.014*l,p=[u*.129,5.994,.107-.063*l],g=[u*.308,6.971-.173*l,.163-.134*l],x=m=>{let y=Vr(p,g,.675);return[y[0]+d*Mn(Ln*m/6),y[1]-u*.021*Mn(Ln*m/6),y[2]+d*Oe(Ln*m/6)]};for(let m=0;m<6;m++){let y=l===1?["#2574a0",ed,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],S=x(m),v=x(m+1),w=b=>Vr(b,p,.968);i.quad(w(S),w(v),v,S,[y[0],y[0],y[m%2+1],y[1]]),i.tri(S,v,g,[y[1],y[(m+1)%3],y[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",l=(g,x,m)=>[x*Oe(g),m+.039*Oe(4*g)*x+.097*x*Oe(g),.929*x*Mn(g)-.054],d=(g,x)=>{let m=Yn*x*.5;return l(Ln*g,.904*Oe(m),6.058+.531*Mn(m)+.088*Oe(Yn*x))},p=n?24:38;a(p,8,d,(g,x)=>wa(u,.789+.32*Mn(x*Yn)+.069*Mn(9*Ln*g))),a(p*2,3,(g,x)=>l(Ln*g,.902-.569*x,6.058+.022*Oe(x*Yn)+.061*x),(g,x)=>wa(tl,.61+.173*Mn(p*Ln*g)-.22*x)),a(p,2,(g,x)=>l(Ln*g,.901+.013*Oe(x*Yn),6.056+.052*x),()=>tl);for(let g=0;g<12;g++){let x=g*.382%1,m=.394+.462*((.62*g+.21)%1),y=.066+.021*Mn(g*5);a(8,1,(S,v)=>{let[w,b,T]=d(x+v*.19*y*Oe(S*Ln),m+v*.888*y*Mn(S*Ln));return[w*1.008,b+.021-.009*v,T*1.008]},()=>tl)}}if(e==="reef"){let u=(l,d,p,g)=>Vr(Vr(l,d,g),Vr(d,p,g),g);for(let l of[-1,1]){let d=(p,g)=>u([l*.361,5.498+.251*p,.024],[l*(.669+.174*p),5.337+.517*p,.057],[l*(.773+.148*p),5.416+.837*p,-.38],g);r(),a(16,5,(p,g)=>d(p,g*(1-.141*ch(Oe(4*Yn*p)))),(p,g)=>new Tt(t.skin).lerp(new Tt(nd),g).multiplyScalar(.88+.18*Mn(8*Yn*p))),r("metal");for(let p=0;p<=4;p++)for(let g=0;g<3;g++)h(d(p/4,g/3),d(p/4,(g+1)/3),.017-.004*g,.013-.004*g,Kc)}r();for(let l=0;l<5;l++)c([0,6.03,.34-l*.161],[0,6.563+.18*Oe(l*.879),.137-l*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),a(12,9,(l,d)=>{let p=.207-.147*d;return[p*Mn(Ln*l),3.144+.19*d+.161*Oe(d*Yn)+p*Oe(Ln*l),-.166-1.164*d]},(l,d)=>wa(t.skin,.8+.21*Oe(Ln*l))),r("silk","hips");for(let l of[-1,1])c([0,3.35,-1.266],[l*.592,3.64,-1.714],.176,t.skin,nd,-.156*l)}}var{sin:Ds,cos:Sa,PI:nl}=Math,el=2*nl;function sd(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",a=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!a&&!o)return;let h="#432621",c="#7d4931",f="#b28b56",u="#8c5b36",l="#244649";i.part("leather","chest");let d=(g,x,m,y,S,v,w)=>[g+y*Ds(w),x+S,m+v*Sa(w)],p=(g,x,m,y)=>{let S=x(0),v=m(0);for(let w=1;w<=g;w++){let b=x(w/g*el),T=m(w/g*el);i.quad(S,v,T,b,typeof y=="function"?y(w):y),S=b,v=T}};if(r){let g=(m,y=0)=>S=>d(0,3.34,-.526-.056*m,.316+.115*m+y,m*.873,.212+.046*m+y,S);i.part("suede","chest");let x=t.plain?7:17;for(let m=0;m<x;m++){let y=(S,v)=>w=>g(S,.005*Ds(w*9+nl*m)+v)(w);p(26,y(m/x,0),y((m+.76)/x,.006),m%2?"#916137":"#8a5e3e"),p(26,y((m+.76)/x,.006),y((m+1)/x,-.001),"#7b563d")}for(let m=0;m<11;m++){let y=m*el/11,S=(v,w)=>g(v,.018)(y+w);i.quad(S(.02,-.035),S(.02,.035),S(.992,.026),S(.992,-.026),"#805032")}for(let m of[0,.07,.88,.955])p(24,g(m,.017),g(m+.052,.021),m===.88?h:f);p(24,g(.995,.023),g(1,-.029),u),p(24,g(.984),()=>[0,4.17,-.59],"#553021"),p(24,g(.006),()=>[0,3.34,-.525],c);for(let m=0;m<16;m++){let y=m*2.4,S=-.647+.176*Ds(y),v=.322*Sa(y),w=(T,C)=>[v*(.74+T*T*.92)+C*.078*Ds(T*nl),4.18+(.355+.151*Ds(7*m))*T,S-.223*T*T+.074*Math.abs(C)*Ds(T*nl)],b=["#3e6437","#6a7936","#80914c"][m%3];for(let T=0;T<4;T++)for(let C of[-1,1])i.quad(w(T/4,C),w(T/4,0),w((T+1)/4,0),w((T+1)/4,C),C>0?b:new Tt(b).multiplyScalar(.66));if(!t.plain&&m%3===1){let[T,C,M]=w(1,0);for(let E=0;E<5;E++){let L=E*el/5,B=(_,P)=>[T+_*.087*Ds(L+P),C+_*.087*Sa(L+P),M-_*.041];i.quad(B(0,0),B(.73,-.71),B(1,0),B(.73,.71),m%2?"#d59743":"#e6d4af")}}}}else{let g=(x,m,y,S,v,w)=>{let b=(T,C,M)=>[T*m,S+C*x,v+M*y];for(let T of[-1,1])i.quad(b(T,-1,-1),b(T,-1,1),b(T,1,1),b(T,1,-1),w),i.quad(b(-1,T,-1),b(-1,T,1),b(1,T,1),b(1,T,-1),w),i.quad(b(-1,-1,T),b(-1,1,T),b(1,1,T),b(1,-1,T),w)};g(.452,.45,.225,3.833,-.592,o?l:c),g(.209,.463,.256,4.085,-.592,o?"#214455":h);for(let x of[3.5,3.86,4.18])g(.028,.461,.262,x,-.59,f);for(let x=0;x<(o?3:1);x++){let m=o?.091:.184,y=S=>v=>[S,4.27+m+(x-1)*m*.65+m*Sa(v),-.547-x*m*1.51+m*Ds(v)];p(12,y(-.531),y(.531),o?"#ffdba0":l);for(let S of[-1,1])p(12,y(S*.531),v=>y(S*.534)(0),f),p(12,y(S*.296),v=>{let[w,b,T]=y(.36*S)(v);return[w,b+.014*Sa(v),T+.014*Ds(v)]},h)}}}var $g=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function rd(){let i=[],t=[],e=[],n=[],s=[],r=[],a=[],o=[],h=new Map,c=new Map,f=0,u="",l=(m,y="")=>{f=Math.max(0,$g.indexOf(m)),u=y};function d(m,y){let S=y;S.isColor||(h.has(S)||h.set(S,new Tt(S)),S=h.get(S));let v=m[0],w=m[1],b=m[2],T=m[3]??0,C=m[4]??0,M=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(w*1e5),19349663)^Math.imul(Math.round(b*1e5),83492791),E=c.get(M)??-1;for(let B=E;B>=0;B=o[B]){let _=B*3;if(r[B]===f&&a[B]===u&&t[_]===S.r&&t[_+1]===S.g&&t[_+2]===S.b&&s[B*2]===T&&s[B*2+1]===C&&Math.abs(v-i[_])+Math.abs(w-i[_+1])+Math.abs(b-i[_+2])<1e-5)return B}let L=i.length/3;return c.set(M,L),o.push(E),i.push(v,w,b),t.push(S.r,S.g,S.b),s.push(T,C),r.push(f),a.push(u),L}let p=(m,y,S,v)=>{let[w,b,T]=Array.isArray(v)?v:[v,v,v];n.push(d(m,w),d(y,b),d(S,T))},g=(m,y,S,v,w)=>{Array.isArray(w)?(p(m,y,S,w),p(m,S,v,[w[0],w[2],w[3]])):(p(m,y,S,w),p(m,S,v,w))};function x(){let m=new Fe;m.setAttribute("position",new ee(i,3)),m.setAttribute("color",new ee(t,3)),m.setAttribute("uv",new ee(s,2)),m.setAttribute("finishId",new ee(r,1)),m.setIndex(n),m.computeVertexNormals();let y=m.attributes.normal.array;for(let S of c.values())for(let v=S;v>=0;v=o[v]){let w=3*v,b=0,T=0,C=0;for(let E=S;E>=0;E=o[E]){let L=3*E;a[v]!==a[E]||Math.abs(i[w]-i[L])+Math.abs(i[w+1]-i[L+1])+Math.abs(i[w+2]-i[L+2])>2e-5||y[w]*y[L]+y[w+1]*y[L+1]+y[w+2]*y[L+2]<.48||(b+=y[L],T+=y[L+1],C+=y[L+2])}let M=1/(Math.hypot(b,T,C)||1);e[w]=b*M,e[w+1]=T*M,e[w+2]=C*M}return y.set(e),m.userData.bones=a,m}return{part:l,tri:p,quad:g,finish:x}}function od(i){let t=new Is({side:Pn,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"oils-2",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:un,cos:pe,sin:Kt,min:or,max:gi,abs:Qe}=Math,fn=2*un,lh=new Map;function kt(i,t=1){return typeof i=="string"&&(lh.has(i)||lh.set(i,new Tt(i)),i=lh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var Ns=(i,t,e)=>i+(t-i)*e,fh=(i,t,e)=>i.map((n,s)=>Ns(n,t[s],e)),il="#211b1b",We="#b48b54",sl="#e0bd83",Qg="#dbc99f",hn="#472920",vn="#694130",Us="#191a27",Hr="#34384f",Po="#596078",hh="#1d5156",ts="#915b34",Io="#291c20",Kg=[["#61343a","#633d2e","#dcb782"],["#27585c","#272e3e","#b09e79"],["#49354b","#214044","#b88049"],["#243658","#302638","#997854"],["#7e4636","#443431","#c9a572"],["#434f36","#523326","#c9a777"]];function ad(i,t){let{hero:e,job:n,female:s,skin:r,seed:a=0,plain:o,kind:h,b:c}=t,f=e||n==="watch",u=n==="trader",l=u&&c.culture==="roma",d=n==="gardener",p=d||n==="artisan"||n==="porter",g=(p||n==="sailor")&&!t.rugged,x=h==="plume"||h==="reef",m=n==="envoy"||n==="scholar",[y,S,v]=e?[Hr,hh,We]:f?["#414757","#592a29",We]:d?["#777640","#50432c","#b3a060"]:l?["#33505b","#412735","#c6a96b"]:u?["#264347","#523650","#c3a679"]:Kg[(a+t.i+c.id)%6],w=t.guest?.coat?new Tt(t.guest.coat).lerp(new Tt(y),.51):y,b=e?36:o?14:26,T=e?20:o?8:14,C=(I="cloth",R="torso")=>i.part(I,R);function M(I,R,V=0,W=!1,j=null,Z=0){let J=(H,$,et=0)=>{let[X,tt,st,rt,,at=0,bt=0,lt=0]=H,Y=et+bt*(.74*pe(V*$+1.7*X)+.32*pe(3*$-4*X)+.18*Kt(5*$+.9*X)),q=W&&X<2.87&&at*Kt($)<0?.88:1;return[at+(tt+Y)*Kt($)*q,X+lt*pe($)+(j?j($,X):0),rt+(st+Y)*pe($)]},G;for(let H=0;H<I.length;H++){let $=I[H],et=I[H-1],X=Array.from({length:R},(tt,st)=>{let rt=fn*st/R,at=pe(V*rt+1.7*$[0]);return{p:J($,rt),v:1+.067*pe(rt-.45)+or(.24,Qe($[6]||0)*7)*at}});if(G&&et[4])for(let tt=0;tt<R;tt++){let st=(tt+1)%R,rt=G[tt],at=G[st],bt=X[st],lt=X[tt],Y=et[4],q=Z&&$[4]?kt(Y).clone().lerp(kt($[4]),Z):Y;i.quad(rt.p,at.p,bt.p,lt.p,[kt(Y,.953*rt.v),kt(Y,.953*at.v),kt(q,bt.v),kt(q,lt.v)])}G=X}return(H,$,et=0)=>{let X=1;for(;X<I.length-1&&I[X][0]<$;)X++;let tt=I[X-1],st=I[X],rt=gi(0,or(1,($-tt[0])/(st[0]-tt[0]||1)));return fh(J(tt,H,et),J(st,H,et),rt)}}function E([I,R,V],W,j,Z,J,G=8,H=4){let $=(et,X)=>[I+W*pe(X)*Kt(et),R+j*Kt(X),V+Z*pe(X)*pe(et)];for(let et=0;et<H;et++){let X=un*(et/H-.5),tt=X+un/H,st=kt(J,.67+.54*et/H);for(let rt=0;rt<G;rt++){let at=fn*rt/G,bt=at+fn/G;et&&i.tri($(at,X),$(bt,X),$(bt,tt),st),et<H-1&&i.tri($(bt,tt),$(at,tt),$(at,X),st)}}}function L(I,R,V){let W=I(0,0),j=I(0,1);for(let Z=1;Z<=R;Z++){let J=I(Z/R,0),G=I(Z/R,1);i.quad(W,J,G,j,typeof V=="function"?V((Z-.5)/R):V),W=J,j=G}}function B(I,R,V=8){let W=(j,Z)=>I(R*Z*Kt(j),R*Z*pe(j));for(let j=0;j<V;j++){let Z=fn*j/V,J=W(Z,j%2?.67:1);i.tri(W(Z-un/V,.298),W(Z,0),J,sl),i.tri(J,W(Z,0),W(Z+un/V,.298),We)}}let _=s?.609:.753,P=s?.451:.477,D=s?.173:.22;C("skin","neck");let k=M([[4.74,_*.589,.231,.013,kt(r,.68),0,.012,-.075],[4.93,_*.602,.284,.014,kt(r,.83),0,.011,-.066],[4.987,_*.638,.304,.004,kt(r,.97),0,.005,-.048],[5.042,_*.519,.284,-.003,kt(r,1.02),0,.007,-.033],[5.119,D*1.378,D*1.144,-.028,r,0,.006,-.021],[5.199,D*1.121,D*1.067,-.031,kt(r,.84),0,.007],[5.324,D*1.065,D*1.046,-.027,kt(r,.77),0,.008],[5.397,D*1.043,D,-.018,kt(r,.67)],[5.58,D*.656,D*.81,0]],b,4,!1,(I,R)=>-.036*pe(I*4)*gi(0,1-Qe(R-4.97)*5));if(g)for(let I of[-1,1]){let R=V=>kt(r,V*.46+.54);for(let[V,W,j]of[[0,.62,.843],[.62,1,1.09]])L((Z,J)=>k(I*(.054+.898*Z),4.962+.061*Ns(V,W,J)-.028*Z*Z,.012*Kt(un*Z)),9,R(j)),L((Z,J)=>k(I*(.146+.947*Z+.208*Ns(V,W,J)),4.991+Z*.341,.01*Kt(un*Z)),9,R(j+.025))}C(f?"suede":"cloth");let O=f?Us:kt(w,.63),z=M([[2.805,.33,.239,-.03,O],[3.09,.5,.301,-.01,O],[3.46,P,.31,-.01,w],[3.651,P+.007,.333,-.02,kt(w,.55),0,.018],[3.743,P+.061,.387,-.017,kt(w,.77),0,.021,.027],[3.815,P+.072,.379,-.004,kt(w,1.15),0,.027,-.013],[3.87,P+.047,.345,.006,kt(w,.73),0,.026,-.019],[3.937,P+.069,.366,.007,w,0,.028,-.017],[4.029,P+.054,.336,.001,kt(w,.85),0,.018,-.026],[4.108,_-.112,.344,.012,w,0,.022,-.041],[4.288,_-.059,.366,.024,kt(w,.877),0,.021,-.002],[4.38,_-.014,.382,.028,w,0,.012,.018],[4.562,_,.406,.031,kt(w,1.134),0,.009],[4.711,_+.015,.386,.011,w,0,.017,.018],[4.86,_-.01,.328,.01,kt(w,.88),0,.007],[4.939,_-.109,.274,-.01,w,0,0,g?-.052:0],[4.972,.477,.279,-.018,w,0,0,g?-.114:0],[4.98,.407,.238,-.018,null,0,0,g?-.114:0]],b,6,!1,(I,R)=>Kt(I*2+R*4.43)*.116*gi(0,1-Qe(R-3.872)*2.3),.849);function U(I,R,V,W,j=.015,Z=b){L((J,G)=>I(fn*J,typeof R=="number"?R+G*V:R(fn*J)+G*V,j),Z,W)}function A(I,R,V){let[W,j,Z]=I;E([W,j,Z-.063],R*.944,R*.947,.095,hn,12,5),E(I,R,R,.045,We,12,5),E([W,j,Z+.024],R*.834,R*.83,.037,Us,12,5),B((J,G)=>[W+J,j+G,Z+.064],R*.815),E([W,j,Z+.066],R*.233,R*.239,.022,V)}if(f||u||m)for(let I of[-1,1]){let R=(V,W,j=.038)=>{let Z=3.667+V*1.069,J=.091*gi(0,(V-.729)/.271)+.107*gi(0,1-9*V);return z(I*(W*(.443+.384*V)+.042+.052*V),Z,j+.026*Kt(un*W)-J)};C(f?"leather":"silk");for(let V=0;V<6;V++)L((W,j)=>R(W,(V+j)/6),17,f?kt(I<0?Hr:y,.81+Kt(V*.61)*.32):kt(w,.782+Kt(V*.61)*.28));for(let V of[.022,.926])L((W,j)=>R(W,V+j*.052,.057),17,f?Po:v);if(!o&&(L((V,W)=>R(.052+V*.857,.087+W*.029,.059),15,V=>kt(f?I>0?We:Po:Qg,.74+.26*Kt(V*un))),f&&I===1)){let V=(W,j)=>R(.591+.11*W,.268+.552*j,.078);for(let W=0;W<2;W++)L((j,Z)=>V(.076*Z+.74*j+.182*W,.031+.321*j),4,kt(Po,.94))}if(f)for(let V=0;V<3;V++){let W=.151+V*.161;L((j,Z)=>R(W-.066*pe(.5*un*j)+Z*.029,j,.061),9,kt(Us,1.14)),L((j,Z)=>R(W-.066*pe(.5*un*j)+.029+Z*.011,j,.062),9,kt(Po,.759)),o||E(R(W+.006,.885,.068),.013,.015,.011,v,5,3)}}if(g){let I=M([[4.903,.506,.351,.009,kt(S,.71),0,0,-.123],[4.954,.503,.358,.013,S,0,0,-.117],[4.973,.484,.347,.014,v,0,0,-.107],[4.994,.472,.332,.009,kt(S,1.12),0,0,-.101],[5.006,.453,.326,.003,kt(S,.57),0,0,-.096],[4.948,.369,.257,-.015,null,0,0,-.092]],b,5,!1,(J,G)=>-.027*pe(J*4)+.013*pe(J*2)-.089*gi(0,-pe(J)));U(I,4.936,.012,vn,.007);let R=(J,G,H=0)=>z(-1.243+2.136*J+.219*G,3.557+1.244*J+.093*(1-G),.049+.017*Kt(un*G)+H);C("leather");for(let[J,G,H]of[[0,.076,ts],[.076,.41,vn],[.41,.924,vn],[.924,1,ts]])L(($,et)=>R($,Ns(J,G,et)),25,H);if(!o)for(let J of[.121,.834])for(let G=0;G<17;G++)L((H,$)=>R(.091+.884/17*(G+H*.593),J+.031*$,.012),1,kt(v,.91));let V=J=>R(1,J),W=J=>[V(J),[.535+.166*J,4.946-.05*J,.183],[.491+.158*J,4.976-.034*J,.117],[.476+.152*J,4.989-.028*J,.01],[.449+.154*J,4.964-.026*J,-.131],[.387+.162*J,4.86,-.291],[.308+.142*J,4.52,-.351],[.265+.13*J,4.151,-.51]],j=W(0),Z=W(1);for(let J=1;J<j.length;J++)for(let[G,H,$]of[[0,.076,ts],[.076,.41,vn],[.41,.924,vn],[.924,1,ts]]){let et=(X,tt)=>X===0?V(tt):fh(j[X],Z[X],tt);i.quad(et(J-1,G),et(J,G),et(J,H),et(J-1,H),$)}C("metal");for(let J of[.25,.32,.745,.792])L((G,H)=>R(J+.016*H,-.092+1.184*G,.011),4,We);if(A(z(-.077,4.556,.019),.089,"#478982"),d){let[J,G,H]=R(.827,.5),$=(et,X,tt,st,rt,at)=>{let bt=(lt,Y)=>[J+X*pe(et)*lt-tt*Kt(et)*Y,G+X*Kt(et)*lt+tt*pe(et)*Y,H+rt-X*.38*pe(et)*lt+st*lt+.012*(1-Qe(Y))];for(let lt of[-1,1]){let Y=kt(at,lt>0?1:.74);i.quad(bt(0,0),bt(.51,lt),bt(.85,.6*lt),bt(.75,0),Y),i.tri(bt(.75,0),bt(.85,.6*lt),bt(1,0),Y)}};C("cloth");for(let et of[.298,1.44,3.76,4.73])$(et,.213,.056,.024,.043,"#80a054");for(let et=0;et<6;et++)$(fn*et/6+.25,.135,.053,.046,.058,"#fff1c3");C("metal"),E([J,G,H+.092],.049,.049,.052,"#e5a52e")}C("leather");for(let J of[-1,1]){let G=(H,$)=>z(-.077+J*(.023+.44*H+.022*$),4.556+.288*H+.037*H*H,.021);L(G,12,Io),o||L((H,$)=>z(-.077+J*(.025+.44*H+.007*$),4.556+.288*H+.037*H*H,.028),12,We),L((H,$)=>fh(G(1,$),I(J*(.697+.033*$),4.953,.009),H),4,Io)}}if(f||u||m||t.rugged){C("silk","chest");let I=f&&!e?"#612f36":S,R=M([[4.49,.448,.396,.043,kt(I,.39),0,.016,-.031],[4.567,.543,.554,.032,kt(I,.651),0,.012,-.066],[4.643,.593,.584,.033,kt(I,1.144),0,.018,-.066],[4.696,.616,.541,.032,kt(I,.719),0,.017,-.059],[4.725,.628,.513,.031,kt(I,.53),0,.016,-.057],[4.794,.684,.564,.024,kt(I,.963),0,.014,-.057],[4.856,.731,.557,.024,kt(I,1.14),0,.025,-.052],[4.895,.699,.507,.019,kt(I,.812),0,.015,-.048],[4.934,.664,.459,.012,kt(I,.492),0,.016,-.044],[5.01,.674,.477,.018,kt(I,1.067),0,.013,-.038],[5.078,.578,.451,0,kt(I,1.28),0,.017,-.034],[5.15,.474,.378,0,kt(I,1.061),0,.014,-.023],[5.192,.326,.318,-.009,kt(I,.638),0,.01,-.017],[5.209,.158,.152,-.027,kt(I,.488)]],b,6,!1,(W,j)=>{let Z=Math.max(0,1-(j-4.49)*1.31);return Kt(W+.156)*.144*Z+.106*Kt(W)**4*Z+.043*Kt(W*2-j*4.068)+.026*pe(W*3-.387)*Z},.89);if(U(R,W=>4.609+.009*Kt(4*W),.019,e?"#437e7e":kt(I,1.49),.011),u){C("leather","chest");for(let W of[4.62,4.827]){let j=(Z,J,G=0)=>R(Z-.5,W+.079*J+.022*Kt(4*Z),.023+G);L(j,14,kt(vn,.86));for(let Z of[.045,.843])L((J,G)=>j(J,Z+.102*G,.006),14,ts);C("metal","chest");for(let Z of[-1,1])E(j(.5+Z*.399,.46,.024),.03,.036,.026,We);if(!o){for(let Z of[1,-1])L((J,G)=>j(.5+Z*(.074+.024*G),-.16+J*1.31,.022),5,We);for(let Z of[-.191,1.08])L((J,G)=>j(.409+.182*J,Z+G*.116,.022),4,We)}C("leather","chest")}}else C("metal","chest"),A(R(-.44,4.669,.031),e?.168:.139,"#6ab5af")}if((e||u)&&!x){C("cloth","cape");let I=(J,G,H=0)=>[(J-.5)*((e?1.286:1.227)+.186*G)-.044*G,4.956-.126*(2*J-1)**2-G*((e?2.093:.992)-.31*Qe(J-.5)+.103*Kt(J*9))+.396*gi(0,1-Qe(J-.5)*9)*G**7,-.325-(e?.923:.456)*G-(u?.05*Qe(J-.5):0)-.023*G*Kt(J*33+1.74*G)-.063*Kt(G*un)-(.024+.085*G)*pe(J*un*6+G)-H],R="#ffdc91",V="#fff1ba",W="#c38b44",j="#126d71",Z=[0,.16,.32,.49,.62,.78,.82,.86,.916,.954,.98,1];for(let J=0;J<22;J++)for(let G=1;G<Z.length;G++){let H=(X,tt)=>I((J+X)/22,Z[G-1+tt]),$=e?G===9?R:G>9||J===0||J===21?Us:G===8?hh:kt(j,.594+.665*(G/10)+.243*pe(.822*J+Z[G])):J===0||J===21?w:G===9?v:G>9?Us:kt(S,.54+.43*(G/10)+.12*pe(.822*J)),et=(X,tt)=>kt($,.953-.127*(G===1)+.185*pe(.863*(X+J)+.6*Z[G-1+tt]));i.quad(H(0,0),H(0,1),H(1,1),H(1,0),[et(0,0),et(0,1),et(1,1),et(1,0)])}if(e){C("silk","cape");let J=(G,H,$=.018)=>I(.5+G*.722,.439-H*.521,$);for(let[G,H,$]of[[.356,.029,R],[.316,.013,W]])L((et,X)=>J(Kt(fn*et)*(G+X*H),pe(fn*et)*(G+X*H)),56,$);for(let G=0;G<8;G++){let H=G*un/4,$=G%2?.313:.508,et=(X,tt)=>J($*X*Kt(H)+pe(H)*tt*.094,$*X*pe(H)-Kt(H)*tt*.094,.028);for(let X of[-1,1])L((tt,st)=>et(tt,X*st*(1-tt)),11,X===1?V:W)}for(let G=0;G<10;G++){let H=G*fn/10,$=H+fn/10,et=X=>J(.082*Kt(X),.082*pe(X),.047);i.tri(J(0,0,.064),et(H),et($),G<4?"#7dc2ac":"#214051")}for(let G of[-1,1]){let H=($,et,X=.016)=>I(.5+G*(.451-$),et,X);L(($,et)=>H(et*.011,.091+.84*$),19,W);for(let[$,et]of[[.083,.797],[.189,.854]]){let X=(tt,st)=>H($+tt,et+st,.024);i.tri(X(0,-.094),X(-.051,0),X(0,.063),R),i.tri(X(0,-.094),X(.051,0),X(0,.063),W)}}}}C("leather");let F=M([[3.077,.638,.452,-.017,Io,0,0,-.026],[3.15,.653,.457,-.011,kt(vn,.81),0,.007,-.018],[3.237,.638,.461,-.009,vn,0,.012,.037],[3.342,.607,.418,-.01,hn,0,.007,.017],[3.471,P+.078,.398,-.004,Io,0,.008,.006],[3.564,P+.086,.391,-.009,vn],[3.663,P+.074,.394,-.018,hn,0,.011,.007],[3.703,P+.062,.381,-.012,hn],[3.761,P-.024,.33,-.021]],b,5,!1,null,.744);U(F,I=>3.224-.05*Kt(I),.014,kt(ts,.923),.017),U(F,I=>3.337+.085*Kt(I),.176,vn,.028);for(let I of[3.352,3.479])U(F,R=>I+.085*Kt(R),.012,ts,.038);C("metal");let N=(I,R)=>F(I,3.431+R+.081*I,.061);for(let I of[-1,1]){C("leather");for(let R of[.354,1.322])L((V,W)=>F(I*(R+W*.093),3.266+.297*V+.063*I,.049),6,R>1?vn:hn);C("metal"),L((R,V)=>N(I*(.237+.056*V),-.134+R*.268),6,We),L((R,V)=>N((R-.5)*.585,I*(.096+.035*V)),7,kt(We,I===1?1.19:.87));for(let R=0;R<3;R++)E(N(I*(.453+.211*R),0),.024,.026,.02,R===1?Io:We,6,4)}if(L((I,R)=>N(-.24+.282*I,R*.037),4,sl),e||u||p){C("leather");let I=u?1:-1,R=(V,W,j=0)=>{let Z=2.944+W*.575+.044*V**4*(1-W),J=I*(.789+.297*V+.039*(1-W)),G=j+.126+.038*Kt(W*un)-.044*V**4-.039*(.5-W)**2;return[(.663+G)*Kt(J),Z+.041*V,(.473+G)*pe(J)+.037]};for(let V of[-1,1])L((W,j)=>R(V,W,-j*.169),7,V<0?hn:vn),L((W,j)=>R(2*W-1,(1+V)*.5,-j*.169),7,vn);for(let V=-4;V<4;V++){let W=(Z,J)=>R((V+J)/4,Z),j=(Z,J,G=0)=>{let H=(V+J)/4;return R(H,.517+.124*H*H+.489*Z*(1-.251*H*H),.037-.031*Z+G)};L(W,7,kt(vn,1-.047*Qe(V+.5))),L(j,5,kt(ts,1-.071*Qe(V+.5))),L((Z,J)=>j(.069*Z,J,.006),2,hn)}L((V,W)=>R(1.007,.118+.69*W,.011-V*.14),6,kt(hn,.91));for(let V of[-.78,.78])L((W,j)=>R(V+j*.034,.055+W*.564,.012),7,hn);if(!o)for(let V=0;V<16;V++)L((W,j)=>{let Z=(V+W*.616)/8-1;return R(Z,.593+.107*Z*Z+.014*j,.043)},1,kt(v,.893));L((V,W)=>R((W-.5)*.473,.263+V*.577,.043),6,hn),L((V,W)=>R((W-.5)*.421,.257+V*.133,.053),3,ts),C("metal"),E(R(0,.43,.056),.044,.049,.033,We)}for(let I of[-1,1]){let R=I>0?"+":"-",V="leg"+R,W="arm"+R,j="hand"+R;C("suede",V);let Z=g||t.rugged,J=g?"#613a2d":t.draped?"#544352":"#292637",G=Z?.246:.206,H=Z?.277:.226,$=M([[.908,.153,.144,.004,il,.36*I],[1.117,.162,.181,.009,J,.36*I,.014],[1.301,.171,.185,.03,kt(J,.61),.351*I,.006],[1.363,.198,.242,.051,J,.354*I,.021,.021],[1.435,.198,.227,.055,kt(J,.76),.351*I,.016,-.021],[1.492,G*.944,H,.056,J,.35*I,.022,.013],[1.54,G*.937,H*.818,.087,kt(J,.81),.353*I,.016,.029],[1.637,G,H,.07,kt(J,1.2),.35*I,.018,.022],[1.812,G,H,.055,kt(J,.87),.35*I,.017,-.042],[1.868,G-.009,H,.045,kt(J,.842),.346*I,.016,-.044],[1.935,G+.023,H+.019,.041,J,.347*I,.021,-.054],[1.979,G+.011,H+.025,.041,kt(J,.89),.352*I,.013,-.063],[2.096,G+.027,H+.051,.027,kt(J,1.17),.354*I,.013],[2.356,G+.046,H+.068,-.009,J,.35*I,.017],[2.71,Z?.316:.282,Z?.339:.295,-.012,kt(J,.78),.334*I,.021],[2.917,.264,.307,-.012,kt(J,.62),.299*I,.013],[3.055,.23,.283,-.011,J,.293*I,.007],[3.184,.234,.296,-.009,J,.265*I],[3.259,.13,.179,0,null,.225*I]],T,5,Z,(xt,ct)=>(f?.049:.114)*Kt(xt*I+ct*5)*gi(0,1-Qe(ct-1.884)*2.46),.855);C(e?"suede":"cloth",V);let et=f?-.693:g?-.884:-.727,X=u?1.577:f?2.278:g?2.529:m?2.108:2.47,tt=(xt,ct,St=0)=>{let Ct=Ns(et+.037*ct**2,4.211-.081*ct,xt),Ut=(e?.466:u?.203:.109)*xt+.055*Kt(7*xt+.795*I),Pt=(f||u?.062:.048)*I*pe(xt*un*1.68),It=Ns(3.291,X-Ut+Pt+.069*Kt(11*xt+.143*I)-.081*Qe(Kt(8*xt-.913)),ct),yt=$(I*Ct,It,St+.076+(g?.082:u?.123:.147)*ct*ct+.022*Kt(xt*32));yt[0]+=I*(.021*ct*ct+.026*Kt(xt*19)*ct),yt[2]+=.031*ct*Kt(xt*28+.3*ct);let Rt=or(1,gi(0,(It-3.077)/.194)),ot=I*(.033+(.619-.107*Rt)*Kt(xt*un)),Lt=(.443-.098*Rt)*pe(xt*un),Q=gi(0,or(1,(It-2.664)*2.4)),it=or(1,Qe(.5-xt)*2)**3,ht=Q+(1-Q)*it*gi(0,or(1,(It-2.476)*3.01));return[Ns(yt[0],ot,ht),It,Ns(yt[2],Lt+Math.sign(Lt)*St,ht)]},st=e?22:o?9:16,rt=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let xt=0;xt<st;xt++)for(let ct=1;ct<rt.length;ct++){let St=(Pt,It)=>tt((xt+Pt)/st,rt[ct-1+It]),Ct=ct===7?f||u?v:kt(w,.71):ct===8?S:xt<st*.26&&f?hh:xt<st*.18&&u?S:w,Ut=(Pt,It)=>{let yt=rt[ct-1+It],Rt=(xt+Pt)/st*31+1.4*yt;return kt(Ct,.591+.413*Kt(1.73*yt)+.162*pe(Rt)+.123*Kt(2.13*Rt))};i.quad(St(0,0),St(0,1),St(1,1),St(1,0),[Ut(0,0),Ut(0,1),Ut(1,1),Ut(1,0)])}if(f||u){for(let xt of[.018,.043,.969])L((ct,St)=>tt(xt+.01*St,ct,.022),14,v);if(!o)for(let xt of[.065,.895]){let ct=(St,Ct,Ut=.024)=>tt(xt+St,.748+Ct,Ut);i.tri(ct(0,-.112),ct(.037,0),ct(0,.078),sl),i.tri(ct(0,-.112),ct(-.037,0),ct(0,.078),v)}for(let xt=1;xt<st;xt++){let ct=xt/st;i.tri(tt(ct-.026,.856,.022),tt(ct,.808,.023),tt(ct+.026,.856,.022),v)}}let at=f?"#3e2827":g?"#66432e":"#473134",bt=g?"#835737":"#704335";C("leather",V);let lt=I*.36,Y=M([[.007,0,0,.129,il,lt],[.005,.162,.318,.134,il,lt+I*.011],[.051,.177,.343,.143,il,lt+I*.012],[.088,.179,.349,.15,kt(at,1.35),lt+I*.011],[.117,.175,.345,.146,at,lt+I*.011],[.173,.17,.332,.138,at,lt+I*.017],[.225,.161,.28,.097,at,lt+I*.013],[.252,.16,.241,.062,kt(at,.81),lt+I*.006],[.339,.151,.181,.002,at,lt,.007,.015],[.411,.176,.194,.006,kt(at,.68),lt,.016,.018],[.487,.154,.166,-.013,at,lt,.008,.008],[.622,.16,.162,-.026,at,lt],[.907,.199,.207,-.021,at,lt],[1.08,.212,.219,-.009,kt(at,.82),lt],[1.182,.218,.228,.007,at,lt],[1.239,.148,.157,.019,null,lt]],T,5),q=g?ts:vn,ft=M([[.862,.194,.196,-.018,hn,lt],[.893,.234,.231,-.015,kt(q,.72),lt,.009,-.044],[1.003,.266,.257,-.011,q,lt,.013,-.029],[1.114,.239,.251,.012,kt(q,.86),lt,.006,.039],[1.233,.269,.282,.023,q,lt,.018,.036],[1.326,.251,.27,.036,hn,lt,.003,.062],[1.343,.146,.139,.019,null,lt]],T,5,!1,(xt,ct)=>.102*Kt(xt*I-.48)*(.721+.167*pe(ct*6.51)));if(U(ft,1.274,.018,g?vn:We,.017,T),!g){L((xt,ct)=>Y(-.288+ct*.576,.298+.565*xt,.012),8,hn),L((xt,ct)=>Y((xt-.5)*2.953,.168+.072*pe((xt-.5)*3.1)+.014*ct,.012),14,kt(ts,.972));for(let xt=0;xt<4;xt++)for(let ct of[-1,1])L((St,Ct)=>Y(ct*(St-.5)*1.19,.448+.112*xt+.093*St+.029*Ct,.036),7,bt),E(Y(ct*.584,.477+.109*xt,.033),.015,.021,.018,We,5,3)}if(U(ft,xt=>1.068+.054*Kt(xt),.067,hn,.022,T),g)for(let xt=0;xt<4;xt++)U(Y,ct=>.498+xt*.091+.059*Kt(ct+un*xt),.051,bt,.019+.009*(xt%2),T);if(U(Y,xt=>.272+.041*pe(xt-I*.741),.046,hn,.019,T),E(Y(I*1.027,.339,.033),.032,.033,.039,We),C("metal",V),E(ft(I*1.19,1.173,.031),.021,.051,.047,We),f){let xt=(ct,St,Ct=0)=>{let Ut=$(1.213*ct,1.324+.524*St-.128*(1-Qe(ct))*(1-St)-.073*Qe(ct)*St,Ct+.038+.046*(1-Qe(ct))-.017*St);return Ut[2]=.057+(.32+.031*Kt(St*un)+Ct)*(1-.619*Qe(ct)),Ut};for(let ct=-4;ct<4;ct++){L((St,Ct)=>xt((ct+Ct)/4,St),9,Qe(ct+.5)>3?Po:Hr);for(let St of[.042,.905])L((Ct,Ut)=>xt((ct+Ut)/4,St+.052*Ct,.013),2,We)}for(let ct of[-1,1])i.tri(xt(ct*.263,.631,.022),xt(0,.881,.022),xt(0,.431,.022),ct<0?v:sl),E(xt(ct*.777,.511,.02),.018,.021,.016,We,6,4)}let gt=g?r:u?w:f?kt(Hr,.76):S,Mt=p&&g?null:gt;C(g?"skin":"cloth",W);let mt=M([[3.612,.143,.153,.012,gt,I*1.003],[3.756,.174,.173,-.024,gt,I*.973],[3.842,.166,.189,-.068,gt,I*.955],[3.946,.169,.159,-.041,gt,I*.947,.009],[4.059,g?.209:.184,g?.223:.21,-.019,gt,I*.917,.009],[4.247,g?.229:.22,g?.254:.242,-.015,gt,I*.889,.009],[4.389,.207,.218,-.033,gt,I*.849,.008],[4.542,.249,.262,-.029,Mt,I*.821],[4.702,.277,.292,-.013,Mt,I*.787],[4.816,.244,.257,-.01,Mt,I*.753],[4.896,.156,.171,-.03,Mt,I*.707],[4.91,.04,.034,-.02,null,I*.674]],T,5);if(p||!g){C("cloth",W);let xt=g?4.344:3.892,ct=u?S:w,St=[[0,.008,S],[.031,.054,v],[.074,.067,ct],[.153,.079,ct],[.173,.026,kt(ct,.61)],[.224,.054,ct],[.316,.036,ct],[.407,.047,ct],[.485,.051,ct],[.536,.045,ct],[.571,.028,ct]];for(let Ct=1;Ct<St.length;Ct++)L((Ut,Pt)=>{let[It,yt]=St[Ct-1+Pt],Rt=gi(0,-Kt(Ut*fn)*I),ot=yt*(.95-.61*Rt)+.01*Kt(18*Ut);return mt(Ut*fn,or(4.902,xt+It*(g?1.018:1)+.036*pe(fn*Ut)+.042*Kt(Ut*fn*I+7*It)),ot)},T,St[Ct-1][2]);if(g){let Ct=Ut=>mt(Ut*fn,or(4.902,xt+.581278+.036*pe(fn*Ut)+.042*Kt(Ut*fn*I+3.997)),.028*(.95-.61*gi(0,-Kt(fn*Ut)*I))+.01*Kt(18*Ut));L((Ut,Pt)=>Pt?[I*.641,4.954,-.019]:Ct(Ut),T,w)}}if(f||u){let xt=u?.342:I===1?.354:.319,ct=u?4.247:I===1?4.351:4.503,St=u?5.019:I===1?5.054:5.012;C(u?"silk":"suede",u?W:"pauldron"+R);let Ct=u?S:Us,Ut=M([[ct-.03,.224,.257,-.022,Us,I*.856,.008,.047],[ct,xt+.051,xt+.054,-.023,Ct,I*.857,.009,.042],[ct+.066,xt+.038,xt+.045,-.02,v,I*.858,.009,.041],[ct+.104,xt+.029,xt+.037,-.02,Ct,I*.833,.009,.032],[St-.249,xt+.056,xt+.051,-.017,kt(Ct,1.19),I*.782,.006,.036],[St-.129,xt,xt+.018,-.022,u?S:Hr,I*.726,.014,.026],[St-.056,xt*.887,xt*.731,-.014,Ct,I*.653,.016,.013],[St,.238,.226,-.01,Ct,I*.588],[St-.032,.008,.006,-.013,null,I*.558]],T,6,!1,(Pt,It)=>((u?.143:.102)*pe(Pt+I*1.02)+.04*pe(Pt*2-I*.35))*gi(0,1-(It-ct)*1.811));if(u){U(Ut,ct+.152,.03,v,.02,T);for(let Pt=0;Pt<T;Pt++){let It=fn*Pt/T,yt=(Rt,ot)=>Ut(It+fn*Rt/T,ct+ot,.03);i.tri(yt(-.357,.167),yt(0,.229),yt(.357,.167),v)}}else{C("suede","pauldron"+R);let Pt=(It,yt,Rt=0)=>{let ot=2*It-1;return Ut(I*(1.143+1.596*ot),Ns(ct+.159+.112*Qe(ot),St-.074-.086*ot*ot,yt),.048+Rt+.048*(1-Qe(ot)))};for(let It of[0,1])L((yt,Rt)=>Pt(yt,It,-.113*Rt),18,It?Us:hn),L((yt,Rt)=>Pt(It,yt,-.061*Rt),4,Us);for(let It=0;It<5;It++)L((yt,Rt)=>Pt(yt,(It+Rt)/5),18,kt(Hr,.743+It*.109));if(L((It,yt)=>Pt(It,.822+.146*yt,.006),18,kt(Po,1.25)),C("metal","pauldron"+R),L((It,yt)=>Pt(It,.09*yt,.013),18,kt(v,.752)),o||L((It,yt)=>Pt(It,.753+.026*yt,.012),18,kt(We,.795)),e&&I===1)for(let It=0;It<3;It++){let yt=.246+.064*It,Rt=(ot,Lt)=>Pt(yt+.029*ot,.37+Lt*.137,.014);i.tri(Rt(-1,0),Rt(0,1),Rt(0,-1),v),i.tri(Rt(1,0),Rt(0,1),Rt(0,-1),We)}for(let It=0;It<3;It++)E(Ut((.181+.766*It)*I,ct+.109,.011),.028,.031,.026,We,6,3)}}let Nt=f?hn:r;C("leather",W);let At=M([[2.996,.117,.148,.126,Io,I*1.035],[3.052,.136,.159,.107,vn,I*1.036],[3.191,.156,.163,.089,at,I*1.033,.012,.011],[3.257,.159,.164,.061,vn,I*1.031,.01,-.013],[3.432,.19,.198,.033,at,I*1.012,.006,.023],[3.569,.21,.209,.013,vn,I*.995,.012,.052],[3.662,.209,.213,-.007,hn,I*.992,.003,.041],[3.713,.148,.136,-.01,null,I*.99]],T,5);if(e||u){C("suede",W);let xt=(ct,St,Ct=0)=>At(ct+I*.56,3.157+.437*St+.064*Qe(ct),.028+.036*(1-Qe(ct))+Ct);for(let ct=-3;ct<3;ct++)L((St,Ct)=>xt((ct+Ct)*.269,St),5,kt(e?Hr:S,1-.15*Qe(ct+.5)));for(let ct of[.051,.873])L((St,Ct)=>xt((St-.5)*1.611,ct+.032*Ct,.019),6,v);for(let ct of[-1,1])i.tri(xt(ct*.376,.463,.019),xt(0,.678,.02),xt(0,.183,.014),ct===1?v:We);C("leather",W)}for(let xt of[3.098,3.503])U(At,ct=>xt+.062*pe(ct),.074,g?vn:hn,.023,T);for(let xt=0;xt<3;xt++)E(At(1.247*I,3.178+xt*.171,.014),.024,.028,.028,We,6,3);let zt=f;C(zt?"leather":"skin",j),M([[2.704,.071,.127,.16,Nt,I*1.035],[2.779,.096,.17,.158,Nt,I*1.055],[2.904,.099,.167,.147,Nt,I*1.055],[2.999,.1,.133,.13,Nt,I*1.041],[3.073,.099,.123,.121,null,I*1.035]],e?10:7),e&&E([I*1.138,2.869,.134],.022,.066,.073,We,8,3),C(!zt||e?"skin":"leather","fingers"+R);for(let xt=0;xt<4;xt++){let ct=.274-.079*xt,St=2.473+.029*Qe(xt-1)+.023*(xt===3),Ct=e?r:zt?hn:r;M([[St,.007,.008,ct+.014,Ct,I*.928],[St+.031,.029,.03,ct+.014,Ct,I*.946],[St+.101,.032,.034,ct+.014,kt(Ct,.87),I*1.009],[2.717,.04,.04,ct,zt?hn:Ct,I*1.048],[2.775,.029,.031,ct-.005,null,I*1.049]],e?7:5)}C(zt?"leather":"skin",j),M([[2.636,.01,.012,.309,Nt,I*.922],[2.729,.045,.043,.322,Nt,I*.935],[2.824,.057,.051,.302,Nt,I*.973],[2.936,.051,.065,.231,null,I*1.033]],e?8:6)}}var{sin:Lo,cos:rl,PI:ol,pow:t6,abs:Ta,exp:cd,sqrt:dx,min:e6,max:ld}=Math,ks=(i,t,e)=>new Tt(i).lerp(new Tt(t),e);function uh(i){let{hero:t,female:e,job:n,seed:s,youth:r,elder:a}=i,o=!e&&!r,h=(e?.961:t?1.005:1.003+.014*(s%6))*(r?1.018:1),c=o&&(t||a||n!=="gardener"&&s%4===2),f=!t&&["human","dwarf","giant","broad","slender","reach","stride"].includes(i.kind)&&(n==="trader"&&e||n==="scholar"||i.rugged&&s%2===0),u=t||s%2===1?1:-1,l=e?157:t?155:152+(s%4-2)*3;return{square:o,width:h,beard:c,hood:f,side:u,eye:l}}function n6(i,t){let{skin:e,hair:n,iris:s,female:r,youth:a,elder:o,hero:h,seed:c}=i,{beard:f,hood:u,eye:l}=t,d=document.createElement("canvas"),p=h?768:i.plain?192:448;d.width=p,d.height=p*2;let g=d.getContext("2d"),x=(D,k,O)=>"#"+ks(D,k,O).getHexString(),m=(D,k)=>"#"+new Tt(D).multiplyScalar(k).getHexString(),y=x(e,"#fff0c9",.26),S=x(e,"#ffe8bd",.17),v=x(e,"#a73d31",.54),w=m(x(e,"#662e39",.51),.59),b=x(e,"#b14b3e",.37),T=m(x(w,"#281824",.57),.59),C=x("#190f19",n,.043),M=m(x("#26161a",n,o?.45:.36),.59),E=(D,k,O=1)=>{g.globalAlpha=O,g.fillStyle=D,g.fill(new Path2D(k)),g.globalAlpha=1},L=(D,k,O,z,U,A=1)=>{g.fillStyle=D,g.globalAlpha=A,g.beginPath(),g.ellipse(k,O,z,U,0,0,2*ol),g.fill(),g.globalAlpha=1};function B(D,k,O,z,U,A=1,F=0){g.save(),g.translate(k,O),g.rotate(F),g.scale(z,U);let N=g.createRadialGradient(0,0,0,0,0,1);N.addColorStop(0,D),N.addColorStop(1,D+"00"),g.fillStyle=N,g.globalAlpha=A,g.fillRect(-1,-1,2,2),g.restore()}function _(D,k,...O){let z=g.createLinearGradient(0,D,0,k);return O.forEach((U,A)=>z.addColorStop(A/(O.length-1),U)),z}for(let D of[0,1]){g.setTransform(p/1e3,0,0,p/1e3,p*.5,D*p),g.fillStyle=_(93,995,w,e,e,b,e,m(e,.66)),g.fillRect(-500,0,1e3,1e3),B(S,-10,380,306,218,.61),B(w,0,269,399,138,u?.76:.25);for(let O of[-1,1]){let U=function(){return _(-24,30,x(M,n,.21),M,C)};if(g.save(),g.scale(O,1),E(w,"M249 355 L420 398 L425 900 L266 980 L206 883 L258 808 L226 719 L303 655 L318 567 L261 481Z",.36),E(y,"M57 584 L212 560 L292 559 L307 624 L216 662 L142 677 Z",.18),E(v,"M166 722 L294 630 L335 612 L312 662 L239 707 L215 833 Z",.142),B(v,226,645,163,106,.32,-.28),B(S,242,605,83,49,.461,-.25),B(w,180,521,147,95,.72,-.19),B(T,119,505,91,72,.57,-.37),E(w,"M42 424 L81 457 L283 408 L319 463 L249 515 L150 529 L74 515 L53 598 L21 610 Z",.24),E(S,"M91 412 L257 385 L268 407 L151 437 L73 449Z",.33),E(w,"M48 540 L73 611 L80 688 L49 714 L20 689Z",.24),E(v,"M77 690 Q131 725 157 798 L131 762Z",r?.083:.22),B(T,124,800,16,9,.31),g.save(),g.translate(l,520+(o?7:0)),g.scale(r?1.02:1,a?1.24:r?1.16:o?.81:1),g.rotate(r?-.112:h?-.084:.037*Lo(c*12)),E(T,"M-93 2 Q-100 -34 -76 -43 Q-30 -58 70 -48 L94 -19 Q39 -48 -34 -36 Z",.51),D)E(C,"M-81 6 Q11 23 87 -10 Q36 43 -81 6"),E(x(b,S,.47),"M-66 -18 Q-31 -38 63 -21 Q21 0 -55 0Z",.68);else{let A="M-81 13 Q-63 -28 -1 -29 Q32 -32 79 -12 Q48 32 -3 31 Q-54 27 -81 13Z";g.save(),g.clip(new Path2D(A)),g.fillStyle=_(-33,31,"#694438","#cead91","#fff1d6","#e0b89c"),g.fillRect(-102,-50,204,100),g.translate(-4,h?-2:3),L("#201724",0,0,35,39),L(_(-32,33,"#120f1e","#15121a",s,x(s,"#f2ca78",.56)),0,0,29,33),L("#120e17",0,-2,16,20);for(let F=0;F<8;F++)L("#ffe8ad",21*rl(.5+F*.31),26*Lo(.5+F*.31),1.1,2.1,.31);L("#fff5d7",-11*O,-7,5.7,5.7),L("#ffe8b3",13*O,9,2,2,.73),g.restore(),E(C,r?"M-88 16 Q-50 -55 57 -29 L97 -30 L73 -10 Q25 -30 -24 -22 Q-65 -17 -88 16":"M-85 15 Q-55 -41 14 -34 L95 -20 L67 -5 Q27 -30 -24 -23 Q-57 -20 -85 15"),E(T,"M-78 13 Q-4 53 79 -12 Q61 18 34 27 Q-39 46 -78 13",.83)}E(w,"M-80 23 Q-33 57 40 38 L9 51 Q-47 55 -80 23",.72),E(y,"M-45 36 L15 39 L50 29 Q22 56 -45 36",.49),(o||!r&&c%3===0)&&E(w,"M51 31 L119 5 L85 24 L121 27 L73 32 L103 44Z",.71),g.restore();let z=r?.045:h?-.112:i.job==="gardener"?.076:.052;g.translate(149,h?r?439:453:r?437:438+(O===1?9:-3)),g.rotate(z+(h?.032*O:.073*O)),g.scale(r?.907:.98,r?.64:h?1:.96),E(U(),"M-113 -6 Q-60 -13 16 -26 L78 -26 L137 17 L64 1 L-76 28 L-102 27 L-98 17Z"),E(M,"M-108 2 L-60 13 L64 -18 L115 12 L63 3 L-92 33Z"),g.restore()}B(S,-7,598,29,101,.67),E(b,"M-52 665 L-14 647 L51 653 L80 690 L41 719 L10 732 L-26 722 L-75 696Z",.69),E(w,"M-81 692 L-32 676 L17 684 L63 677 L77 692 L14 719 L-13 719Z",.82),E(T,"M-69 696 Q-55 678 -22 703 L-51 697 Z M23 704 Q58 681 72 696 L55 695Z"),B("#ffe4b1",-15,659,38,12,.67),E(w,"M-24 714 L15 719 L15 742 L-3 754 L-16 741Z",.41),g.save(),g.translate(0,793),g.scale(r?.8:f?1:.92,1),g.rotate(h?-.039:r?-.016:.018);let k=x(v,"#762838",r?.55:.32);if(E(k,"M-139 1 L-55 -19 L-18 -23 L0 -17 L24 -23 L73 -16 L133 -4 L34 11 L-50 9 Z",.84),E(x(k,e,.4),"M-111 6 L-47 9 L33 8 L106 1 L53 33 L-43 34Z"),r||i.job==="gardener"?(E("#4b1e25","M-143 -7 Q-64 4 -10 -3 Q74 1 148 -17 Q122 3 7 10 Q-97 11 -143 -7"),B(T,132,-12,21,9,.37,-.35),B(T,-128,-5,18,9,.37,.62)):E("#4a2021","M-145 -5 L-108 0 L-43 -3 L-3 1 L33 -4 L103 -3 L148 -13 L115 1 L42 8 L-6 13 L-47 7 L-125 8Z"),B("#ffce9e",-8,21,59,7,.59),g.restore(),B(T,0,850,98,21,.57),B(S,-9,908,126,66,.57),f||!r&&!a){E(M,"M-460 493 L-305 577 L-275 690 L-153 789 L-146 850 L-42 879 L-24 853 L18 853 L44 874 L135 851 L165 784 L274 700 L307 593 L426 535 L485 1010 L-464 1010Z",f?.83:h?.23:.097);for(let z=0;z<475;z++){let U=333*Lo(491.14*z),A=696+292*Ta(rl(38.63*z+c));A>878-.42*Ta(U)&&Ta(U)<288&&L(T,U,A,1.2,3.7,.26)}}if(r){for(let O=0;O<19;O++){let z=(141+92*rl(O*114))*(O%2?1:-1),U=638+Lo(O*24.4)*23;L(w,z,U,3.1,2.8,.33)}h&&L(T,-173,730,6.2,6.1,.73)}h&&(E(w,"M-203 367 L-164 486 L-173 487Z",.84),E(S,"M-212 352 L-193 399 L-172 486 L-187 453Z",.74))}let P=new Ni(d);return P.colorSpace=Rn,P.anisotropy=4,P}function fd(i,t){let e=uh(t),{width:n,square:s,eye:r}=e,a=[[0,1,11,-7,0],[26,141,105,-218,0],[109,273,239,-367,0],[218,338,344,-448,0],[303,364,388,-462,0],[379,362,393,-465,0],[421,366,397,-462,0],[453,364,409,-456,0],[481,362,395,-449,11],[503,356,382,-433,18],[523,354,378,-417,29],[546,353,381,-405,43],[571,357,390,-397,52],[607,362,397,-378,76],[633,359,397,-357,94],[655,354,392,-338,109],[673,349,388,-314,111],[689,348,382,-299,89],[708,345,379,-283,44],[723,339,381,-265,19],[744,333,389,-235,6],[774,325,392,-203,0],[789,322,396,-191,0],[799,320,390,-181,0],[817,317,394,-159,0],[845,304,375,-124,0],[875,288,379,-76,0],[918,242,389,-7,0],[966,168,373,108,0],[990,107,346,182,0],[1e3,1,264,257,0]],o={571:[357,388,-397],607:[361,391,-378],633:[360,390,-357],655:[356,388,-336],673:[352,386,-318],689:[348,384,-301],708:[343,382,-281],723:[339,381,-265],744:[333,380,-241],774:[323,379,-206],789:[317,378,-187],799:[312,377,-174],817:[302,375,-149],845:[281,372,-106],875:[252,369,-54],918:[197,362,23],966:[131,344,116],990:[81,316,193]},h=([u,l,d,p,g],x)=>{let m=ol*(2*x-1),y=Math.sign(m)*ol*t6(Ta(m)/ol,1.38),S=e6(1,ld(0,(u-620)/350));!e.beard&&u>570&&u<1e3&&o[u]&&([l,d,p]=o[u]);let v=l*(1+S*(s?e.beard?.021:.029:t.hero?-.222:-.265))*Lo(y)*n,w=Ta(v),b=6.225-915e-6*u+(s?0:.062*S**1.19),T=rl(y),M=(d+p)*.5+(d-p)*T*.5;if(T>0){let E=(B,_,P,D)=>cd(-(((w-B)/P)**2+((u-_)/D)**2)),L=1-cd(-((T/.47)**2));M+=L*(s?42:26)*Lo(y)**2,M+=g*(s?t.job==="gardener"?.76:1:.684)*ld(0,1-(w/(u<648?58:t.job==="gardener"?91:72))**1.42),M+=(s?34:23)*E(61,685,20,24)-14*E(45,697,16,10),M+=(s?23:11)*E(r,450,104,34)-29*E(r,515,101,53),M+=19*E(r,522,69,26)+14*E(226,586,112,81)-8*E(219,733,69,130),M+=(s?13:9)*E(26,771,92,37)+11*E(28,811,86,18),M-=6*E(36,795,93,9),M+=12*E(0,914,101,53)-8*E(0,851,81,24)}return[v*915e-6,b,M*915e-6,.5+(T>0?v:v<0?-449:449)*.001,1-u*.001]},c=t.hero?80:t.plain?28:52;i.part("face","head");let f;for(let u of a){let l=Array.from({length:c+1},(d,p)=>h(u,p/c));if(f)for(let d=0;d<c;d++)i.quad(f[d],l[d],l[d+1],f[d+1],"#ffffff");f=l}return n6(t,e)}var{PI:Dn,sin:$t,cos:Ee,abs:es,sqrt:i6,max:Fs,min:dh}=Math,Xe=2*Dn,Do="#c08a4a",hd="#f3d594";function xi(i,t){return new Tt(i).multiplyScalar(t)}function ph(i,t,e,n,s){let r=1-s;return i.map((a,o)=>r**3*a+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function ud(i,t){let{hero:e,skin:n,hair:s,female:r,elder:a,seed:o,job:h,east:c}=t,{width:f,side:u,beard:l,hood:d}=uh(t),p=d&&r,g=p?"#c3b7a7":a?"#958c83":e?r?"#54242c":"#753824":ks(s,"#46201b",.26),x=ks(g,"#140f1c",p?.34:.45),m=ks(g,p?"#fff5ea":e?r?"#b36140":"#e89250":"#bb794f",p?.82:e?.389:.224),y=B=>i.part(B,"head");function S(B,_,P,D){let k;for(let O=0;O<=_;O++){let z=O/_,U=[];for(let A=0;A<=B;A++){let F=A/B;if(U.push([P(F,z),D(F,z)]),k&&A){let N=[k[A-1],k[A],U[A],U[A-1]];i.quad(...N.map(I=>I[0]),N.map(I=>I[1]))}}k=U}}let v=(B,_,P,D,k,O,z,U=12,A=7)=>S(U,A,(F,N)=>[B+D*$t(Dn*N)*$t(Xe*F),_-k*Ee(Dn*N),P+O*$t(Dn*N)*Ee(Xe*F)],(F,N)=>xi(z,.55+.65*N));function w(B,_,P,D=10,k=5){let O,z;for(let U=0;U<=D;U++){let A=U/D,F=new nt(...B(A)),N=typeof _=="function"?_(A):_,I=new nt(...B(A+1e-4)).sub(new nt(...B(A-1e-4))).normalize();z||(z=es(I.y)<.93?new nt(0,1,0):new nt(1,0,0));let R=I.clone().cross(z).normalize();z=R.clone().cross(I).normalize();let V=Array.from({length:k},(W,j)=>F.clone().addScaledVector(R,N*Ee(j*Xe/k)).addScaledVector(z,N*$t(j*Xe/k)).toArray());if(O)for(let W=0;W<k;W++){let j=(W+1)%k;i.quad(O[W],V[W],V[j],O[j],P)}O=V}}let b=[[-1,-.06,.48],[-.76,.47,.66],[-.46,.76,.96],[-.35,.83,.82],[-.17,.914,1],[.04,1.02,1.04],[.38,.688,.81],[.84,.27,.61],[1,-.12,.52],[.16,-.73,.37]],T=[[-1,-.06,.53],[-.67,.62,.78],[-.28,.91,1.03],[.038,1,.89],[.52,.6,.7],[1,-.13,.54],[.05,-.77,.41]],C=[[-1,-.05,.55],[-.23,.97,1.02],[.59,.51,.78],[1,-.08,.53],[0,-.75,.44]];function M(B,_,P,D,k,O,z=x,U=.54,A=0,F=0){let N=J=>ph(B,_,P,D,J),I=t.plain||k<.036?C:F&&e?b:T,R=I.length,V=t.plain?4:F?e?11:8:k<.04?5:e?8:6,W=[],j=new nt(...O).normalize(),Z=null;for(let J=0;J<=V;J++){let G=J/V,H=new nt(...N(G+1e-4)).sub(new nt(...N(G-1e-4))).normalize(),$=j.clone().cross(H).normalize();Z&&(Z.dot($)<0&&$.negate(),$.lerp(Z,.58).addScaledVector(H,-.58*Z.dot(H)).normalize()),Z=$;let et=$.clone().applyAxisAngle(H,A*(G-.31)),X=H.clone().cross(et).normalize(),tt=k*(.36+.867*$t(Dn*(.174+.826*G)))*(1-G**2.04)*dh(1,.17+5*G);W.push([new nt(...N(G)),et,X,tt])}S(R,V,(J,G)=>{let[H,$,et,X]=W[Math.round(G*V)],[tt,st]=I[Math.round(J*R)%R];return H.clone().addScaledVector($,X*tt).addScaledVector(et,X*U*st).toArray()},(J,G)=>{let[H,$,et]=I[Math.round(J*R)%R],X=Fs(0,$),tt=Fs(0,1-es((G-.36-.12*H+.046*$t(B[1]*57))*4.1)),st=es(H+.28)<.2?.21:.035,rt=X*(st+tt*tt*.28)*(F?1:.49);return xi(ks(z,m,rt),et*(.58+.644*$t(Dn*(.086+.91*G))))})}for(let B of[-1,1]){y("skin");let _=B*.327*f;if(v(_,5.697,-.012,.062,.114,.068,ks(n,"#993d2c",.19),9,5),v(_+B*.023,5.708,.03,.032,.071,.025,ks(n,"#6f2827",.53),7,5),w(P=>[_+B*(.015+.026*$t(P*Dn)),5.782-.117*P,.042+.013*Ee(P*Dn)],P=>.015*(1-.6*P),n,6,4),e&&B===-1||r&&!d||h==="sailor"){y("metal");let P=_+B*.017;v(P,5.613,.028,.02,.021,.026,hd,7,4),w(D=>[P+.033*Ee(D*Xe),5.565+.052*$t(D*Xe),.028+.023*Ee(D*Xe)],.008,Do,12,4),e&&v(P,5.478,.028,.021,.048,.019,"#4dc3b5",7,4)}}y("hair");let E=(B,_)=>{let P=B*Xe,D=Ee(P),k=1.671-.71*D+.103*Fs(0,1-es(D)*2)+.031*$t(5*P),O=_*k,z=.48+.55*Fs(0,-D),U=.5+.5*Ee(P*17+2.3*_+$t(7*P+_*5)),A=.5+.5*$t(Dn*dh(1,_*1.32)),F=d?0:(.031*U+.022)*A*z*Fs(0,1-es(_-.54)*3.12);return[(.364*f+F)*$t(P)*$t(O),5.771+(.517+F)*Ee(O),-.037+(.471+F)*Ee(P)*$t(O)]};S(e?48:t.plain||d?22:36,10,E,(B,_)=>xi(x,(1.31-.41*_+.143*$t(Xe*17*B+_*3.1))*(.95+.19*Ee(Xe*B))));let L=h==="gardener"||!e&&(c||o%5===0);if(!d&&!(e&&r)){for(let _ of[-1,1]){M([_*.265,6.039,.198],[_*.353,5.957,.146],[_*.347,5.765,.148],[_*.289,5.664,.178],.078,[_,0,.47],x,.45,-_*.49),M([_*.257,5.982,.211],[_*.346,5.892,.203],[_*.316,5.831,.178],[_*.303,5.732,.217],.036,[_,0,.47],g,.58,-_*.38);for(let P=0;P<3;P++){let D=5.94+P*.077;M([_*(.267-P*.038),D+.01,.212],[_*.458,D+.079,.047],[_*.399,D+.021,-.218],[_*(.215-P*.065),D-.182,-.379],.088,[_,.23,0],P===2?g:x,.49,.39*_,P===2)}for(let P=0;P<4;P++){let D=.134+P*.286,k=$t(D),O=Ee(D),z=_*k,U=.037*$t(13*D+_),A=.043*Ee(17*D-_);e?(M([z*.327,5.757,-.396*O],[z*.434,5.604,-.519*O],[z*.264+A,5.481,-.376*O],[z*.266-.039,5.366+.035*P+U,-.286*O],.083,[z,0,-O],x,.328,.525*_),M([z*.244,6.172,-.231*O],[z*.457+A,6.015,-.548*O],[z*.446,5.793+U,-.578*O],[z*.291+.067,5.654+.025*P+U,-.41*O],.117,[z,.248,-O],x,.52,.671*_)):M([z*.259,6.093,-.228*O],[z*.478+A,5.918,-.638*O],[z*.406,5.606,-.518*O],[z*.261+.054,5.391+.039*P+U,-.313*O],.119,[z,.113,-O],x,.478,.596*_,P%2===1)}M([_*.237,6.017,.233],[_*.323,6.027,.251],[_*.406,5.873,.111],[_*.37,5.864,-.12],.069,[_,.153,.619],x,.539,_*.634),e&&M([_*.176,6.067,.216],[_*.221,6.129,.374],[_*.336,5.962,.168],[_*.393,5.936,.05],.089,[_,.153,.613],x,.524,_*.646)}let B=(_,P,D,k,O,z=.55,U=g,A=.21,F=[0,.65,1])=>M(...[_,P,D,k].map(([N,I,R])=>[u*N,I,R]),O,[u*F[0],F[1],F[2]],U,z,u*A,1);if(L){for(let _=-2;_<=2;_++){let P=_*.124,D=.04*_*_-.022*_;M([P,6.018-D*.32,.219-.027*_*_],[P*1.081-.084,6.395-D,.256],[P+.062,6.346-D*.74,-.322],[P*.22,6.072,-.458],.124,[P,1,.16],_===1?x:g,.62,-P*.76,1)}B([-.268,5.896,.147],[-.303,6.162,.329],[-.084,6.144,.415],[.071,6.195,.224],.119,.697,x,-.38),B([-.124,5.987,.279],[-.049,6.206,.356],[.223,6.104,.387],[.357,5.97,.077],.115,.637,g,-.36),B([-.267,5.965,.09],[-.334,6.228,.241],[-.031,6.132,.443],[.183,6.171,.176],.101,.677,g,-.42),B([-.277,5.897,.186],[-.223,6.165,.379],[.013,5.992,.424],[.115,6.025,.335],.079,.581,x,-.57),B([-.162,5.977,.224],[-.153,6.049,.451],[.113,5.977,.394],[.079,5.844,.39],.039,.55,g,.32),t.plain||B([-.183,5.981,.23],[-.045,6.092,.447],[.082,6.053,.399],[.143,6.019,.352],.027,.68,g,-.45)}else{v(0,6.099,-.026,.359,.219,.377,x,14,7);for(let _ of[-1,1]){let P=_*u;for(let D=0;D<3;D++){let k=D/2;M([P*(.288-.156*k),5.983+.143*k,.141],[P*(.437-.172*k),6.175+.153*k,-.039],[P*(.363-.14*k),6.012+.23*k,-.359],[P*(.167-.163*k),5.817+.092*k,-.491],.131,[P*(1-k),.41+k,-.48],D===1?g:x,.619,-P*.55,D===1)}M([P*.253,6.125,-.194],[P*.201,6.082,-.482],[P*.006,5.912,-.549],[-P*.149,5.738,-.492],.126,[P*.59,.21,-1],x,.49,-P*.55,1)}B([.104,6.175,.114],[.078,6.397,.127],[-.206,6.316,-.051],[-.245,6.101,-.377],.142,.65,g,.79,[0,1,-.16]),B([-.164,6.116,.246],[-.395,6.23,.247],[-.367,6.128,-.054],[-.411,6.168,-.221],.099,.53,x,.56,[-1,.682,.216]),B([.2,6.019,.186],[.312,6.358,-.015],[-.084,6.358,-.247],[-.317,6.163,-.33],.167,.59,x,.68,[0,1,.2]),B([.213,6.027,.172],[.21,6.415,.13],[-.177,6.329,-.034],[-.349,6.29,-.067],.144,.688,g,-.32,[0,1,.39]),B([.205,6.049,.221],[.072,6.443,.245],[-.27,6.18,.319],[-.458,6.258,.088],.156,.73,g,-.31),B([.167,6.053,.281],[.019,6.301,.372],[-.311,6.126,.302],[-.432,6.176,.168],.097,.63,x,-.24),B([.19,6.078,.281],[.098,6.236,.462],[-.214,6.012,.43],[-.414,6.116,.191],.099,.656,g,-.37),B([.208,6.064,.286],[.111,6.144,.46],[-.157,5.982,.466],[-.312,6.024,.361],.053,.636,x,-.37),B([.149,6.13,.249],[.195,6.007,.448],[-.079,6.066,.493],[-.123,5.926,.427],.046,.6,g,-.51),B([.171,6.081,.232],[.325,6.256,.272],[.359,6.062,.047],[.372,6.035,-.187],.138,.66,x,-.25,[.823,.84,.44]),B([.189,6.038,.198],[.268,6.15,.359],[.399,5.956,.135],[.374,5.941,-.133],.109,.67,g,-.25,[.54,.421,1]),B([.2,6.014,.237],[.264,6.031,.326],[.333,5.908,.166],[.382,5.919,.114],.057,.68,x,.5),t.plain||(B([.056,6.182,.269],[-.171,6.365,.256],[-.377,6.172,.078],[-.412,6.293,-.081],.039,.51,g,.31),B([-.166,6.073,.291],[-.357,6.202,.203],[-.408,6.071,.031],[-.431,6.135,-.138],.06,.53,g,-.42,[-1,.7,.4]),B([.14,6.128,.311],[.003,6.304,.464],[-.117,6.065,.462],[-.33,6.125,.323],.028,.56,g,.12),B([.239,6.11,.186],[.361,6.109,.125],[.386,5.912,-.079],[.332,5.911,-.31],.044,.54,g,-.23,[1,.52,.4]))}if(L||r){v(0,6.056,-.469,.166,.173,.148,x);for(let _=0;_<4;_++){let P=_*Dn*.5+.219,D=(k,O,z)=>[k*Ee(P)-O*$t(P),6.049+k*$t(P)+O*Ee(P),-.46+z];M(D(-.131,-.086,.073),D(-.22,.196,.024),D(.108,.239,-.186),D(.135,-.065,-.097),.11,[-$t(P),Ee(P),-1],g,.66,.424,1)}y("metal"),w(_=>[.177*Ee(_*Xe),6.029+.149*$t(_*Xe),-.389+.063*$t(_*Xe)],.021,Do,16,5),y("hair")}}if(e&&!r){y("silk");let B=(_,P)=>{let D=Xe*_,k=Ee(D),O=$t(D),z=.382+.015*$t(Dn*P)+.005*$t(2*Xe*P+.9*O);return[z*O,5.796+.134*k+.093*P+.036*O-.018*$t(P*Dn+D*2),-.045+(z+.088)*k]};S(50,7,B,(_,P)=>xi("#992834",.73+.29*$t(P*Xe*1.8+3*$t(8*_))+.19*P)),w(_=>B(_,.13),.004,"#c46d48",56,4),v(.232,5.734,-.426,.11,.081,.068,"#a02934",10,6);for(let _=0;_<2;_++){let P=D=>ph([.216,5.732,-.425],[.38,5.657,-.474],[.328+.301*_,5.41+.416*_,-.61],[.468+.18*_,5.212+.309*_,-.48-.19*_],D);S(5,10,(D,k)=>{let[O,z,U]=P(k),A=D-.5;return[O+.105*A,z+A*.123*(_?-1:.33)+.086*A*A*k,U+A*.096+.019*$t(Xe*D+k)]},(D,k)=>xi(_?"#862331":"#a62b32",.81+.29*Ee(D*Xe+k*5)))}y("metal"),w(_=>[.268+.059*$t(_*Xe),5.692+.047*Ee(_*Xe),-.466+.036*$t(_*Xe)],.013,Do,17,5),y("hair")}if(e&&r){let B="#222435",_="#4b3025",P="#802336";for(let F of[-1,1])M([.197*F,5.978,.226],[.359*F,5.819,.221],[F*.222,5.639,.254],[F*.331,5.367,.319],.07,[F,.21,.65],g,.621,.588*F,1),M([.231*F,5.951,.224],[.37*F,5.819,.196],[F*.251,5.558,.234],[F*.222,5.484,.352],.03,[F,.21,.65],x,.539,.318*F),M([.259*F,5.972,-.117],[.416*F,5.745,-.219],[.304*F,5.446,-.107],[.407*F,5.196,-.201],.141,[F,0,0],g,.55,.73*F,1),M([.221*F,5.95,-.184],[.482*F,5.688,-.312],[.29*F,5.388,-.361],[.474*F,5.256,-.408],.135,[F,0,-.6],x,.54,.554*F,1),M([.243*F,5.928,-.125],[.433*F,5.692,-.124],[.289*F,5.442,-.01],[.366*F,5.241,-.098],.078,[F,.093,.368],g,.58,.627*F,1),M([.294*F,5.815,-.134],[.439*F,5.652,-.241],[.359*F,5.376,-.129],[.471*F,5.277,-.207],.069,[F,0,.077],g,.54,.679*F,1);for(let F=-3;F<=3;F++){let N=.356*F,I=$t(N),R=Ee(N),V=.12*$t(17*N);M([.337*I,5.993,-.351*R],[.389*I+V,5.73,-.617*R],[.419*I+.12-V,5.448,-.536*R],[.356*I+.084-V,5.204+.068*$t(19*N),-.381*R],.131,[I,0,-R],F%2?x:g,.571,.593,1),F%2&&M([I*.325,5.761,-.297*R],[I*.445+.13,5.628,-.627*R],[I*.462+.103,5.431,-.533*R],[I*.412-.065,5.247,-.53*R],.058,[I,0,-R],g,.607,.8,1)}M([-.191,5.997,.236],[-.169,5.872,.461],[.102,6.024,.432],[.183,5.819,.312],.059,[0,0,1],g,.53,-.47,1),M([-.182,5.972,.261],[-.097,5.846,.442],[.073,5.95,.373],[.114,5.818,.379],.024,[0,0,1],x,.66,-.27),y("silk");let D=(F,N,I)=>{let R=Xe*F,V=$t(R),W=Ee(R);return[V*N,5.965+.052*V+.025*W+I,-.044+W*(N+.061)]};S(48,7,(F,N)=>D(F,.371+.018*$t(Dn*N),-.049+.19*N+.014*$t(N*Dn+Xe*F)),(F,N)=>xi(P,.98+.26*$t(F*9.4+N*12))),S(48,10,(F,N)=>{let I=i6(1-N*N),R=F*Xe;return[.393*I*$t(R),6.017+.369*N+I*(.052*$t(R)+.025*Ee(R)),-.044+.454*I*Ee(R)]},(F,N)=>xi(B,.61+.77*N));let k=(F,N)=>{let I=F*Xe,R=.5+.5*Ee(I*3-.19),V=.354+.355*N+.112*N*(1-R)-.23*N*N*R;return D(F,V,.072-.181*N+.151*N*N+.343*N**2.54*R)};y("leather"),S(72,12,k,(F,N)=>xi(B,.64+.52*N+.22*Ee(F*19))),w(F=>k(F,1),.025,_,84,7),y("silk"),w(F=>k(F,.998),.019,"#b98652",84,6),w(F=>k(F,.91),.006,Do,84,5),y("metal");let[O,z,U]=k(.012,.814);v(O,z,U+.012,.089,.098,.026,Do,10,5),v(O,z,U+.035,.067,.071,.018,"#163b48",10,5);for(let F=0;F<8;F++){let N=(R,V,W)=>[O+V*$t(R),z+V*Ee(R),U+W],I=F*Dn/4;i.tri(N(I-.74,.021,.058),N(I+.74,.021,.058),N(I,F%2?.049:.09,.062),F%2?Do:hd)}v(O,z,U+.063,.02,.021,.017,"#34bcba",8,4),y("silk");let A=F=>ph([-.478,6.02,.047],[-.642,6.57,.09],[-.38,6.607,-.327],[-.612,6.651,-.46],F);S(8,23,(F,N)=>{let[I,R,V]=A(N),W=2*F-1,j=W*.117*(1-.17*Ee(53*N))*$t(Dn*N)**.76;return[I+j,R-.085*es(j)*4+.039*$t(23*N)*j,V+.62*j]},(F,N)=>xi(ks("#137e84","#7fc6b1",N*N),F<.5?.62:1.03)),w(A,F=>.01*(1-.92*F),"#deba73",21,5)}if(l){let B=(_,P)=>{let D=es(_),k=1-P,O=(.335*k+.216*P+.028*$t(Dn*P))*$t(_*1.54),U=(5.424+.317*D**1.418+.025*Fs(0,1-es(_)*13))*k+(5.221+.218*D**2)*P,A=.036+.326*Ee(1.515*_)+.042*$t(P*Dn)-.054*P**3-.087*D*P;return[f*O,U,A]};S(e?36:20,7,(_,P)=>B(2*_-1,P),(_,P)=>xi(x,.79-.39*P+.1*$t(68*_))),v(0,5.371,.212,.22,.135,.136,x,14,6);for(let _=-4;_<=4;_++){let P=_*.215,D=B(P,0),k=B(P,.37),O=B(P*.948,.767),z=B(P*.812,1);z[1]+=.017*$t(_*7)+.025*es(P)-.009,O[0]+=.021*$t(_*7),z[0]*=.743,z[2]-=.017,D[2]-=.021,D[1]+=.008,k[2]+=.013*$t(_*3.23),M(D,k,O,z,.064+.014*(1-es(P)),[P*1.45,-.1,1-es(P)],x,.487,.31,_%2===0&&e)}for(let _ of[-1,1])M([.257*_,5.673,.005],[.341*_,5.548,-.064],[.278*_,5.422,.017],[_*.123,5.301,.223],.122,[_,-.436,0],x,.497,.23),M([.326*_,5.749,.106],[.354*_,5.589,.077],[.313*_,5.441,.209],[_*.112,5.321,.298],.077,[_,0,.431],x,.53,.49*_,1),M([.244*_,5.598,.153],[.312*_,5.535,.244],[.228*_,5.407,.329],[.071*_,5.282,.362],.071,[_,0,.58],x,.473,.453*_),M([.276*_,5.666,.125],[.376*_,5.578,.109],[.311*_,5.418,.256],[_*.134,5.274,.339],.073,[_,0,.433],x,.484,.69*_),M([.299*_,5.61,.186],[.291*_,5.53,.219],[.263*_,5.405,.34],[_*.107,5.286,.352],.059,[_,0,.717],x,.56,.63*_,1),M([.298*_,5.619,.155],[.299*_,5.568,.21],[.267*_,5.456,.292],[_*.231,5.439,.333],.041,[_,0,.7],x,.42,.221*_),M([.001*_,5.555,.355],[.053*_,5.558,.422],[.12*_,5.511,.388],[.204*_,5.474,.316],.047,[0,0,1],x,.661,.39*_,1),M([.009*_,5.548,.353],[.036*_,5.553,.407],[.125*_,5.507,.411],[.172*_,5.452,.329],.023,[0,0,1],x,.533,.56*_)}if(d){for(let D of[-1,1])M([D*.008,6.222,.14],[D*.091,6.045,.434],[D*.265,5.964,.34],[D*.275,5.672,.225],.093,[D*.41,.224,1],g,.607,.29*D,1),M([D*.048,6.154,.115],[D*.047,6.023,.432],[D*.236,5.928,.398],[D*.259,5.729,.259],.064,[D*.31,.29,1],x,.55,.59*D,1),M([D*.216,5.988,.196],[D*.299,5.757,.241],[D*.243,5.448,.271],[D*.346,5.214,.358],.088,[.47*D,0,1],x,.61,-.48*D,1),M([D*.251,5.946,.154],[D*.317,5.632,.297],[D*.236,5.451,.296],[D*.274,5.131+.066*D,.359],.062,[.41*D,0,1],g,.654,.48*D,1),M([D*.172,6.021,.178],[D*.264,5.848,.342],[D*.317,5.718,.345],[D*.234,5.443,.32],.038,[D*.327,0,1],g,.611,.481*D,1),M([D*.038,6.119,.21],[D*.079,6.049,.44],[D*.256,5.909,.397],[D*.247,5.823,.326],.024,[D*.4,.23,1],g,.646,.135);i.part("cloth","neck");let B=t.b?.culture==="roma"?"#412735":"#523650",_=[[4.934,.593,.495,.944],[5.118,.55,.495,1.02],[5.28,.545,.506,1.1],[5.37,.528,.567,1.081],[5.581,.474,.53,.986],[5.818,.457,.547,.923],[5.973,.428,.568,.777],[6.112,.388,.531,.58],[6.212,.33,.449,.353],[6.267,.268,.391,.12],[6.29,.226,.335,0],[6.343,.146,.196,0],[6.371,0,0,0]],P=(D,k,O=0)=>{let z=k*(_.length-1),U=Fs(0,dh(_.length-2,Math.floor(z))),A=z-U,[F,N,I,R]=_[U].map((Z,J)=>Z*(1-A)+_[U+1][J]*A),V=R+(Xe-2*R)*D,W=Ee(V),j=(.038*Ee(V*7+k*4)+.021*$t(V*4-k*5))*(1-k);return k>.9999?[0,6.371+O,-.07]:[(N+j+O)*$t(V),F+.024*W-.054*Fs(0,(k-.707)*3.4)*W,-.07+(I+j+O)*W+.121*Fs(0,W)**3]};S(34,12,P,(D,k)=>xi(B,.58+.51*k+.129*$t(D*41+4*k)+.09*Ee(D*17-k*6))),S(34,12,(D,k)=>P(D,k,-.039),()=>xi(B,.245));for(let D of[0,1]){let k=(O,z)=>P(D,O*.83333333,z);S(3,18,(O,z)=>k(z,-.04+.041*O),(O,z)=>xi(B,.22+.42*O)),w(O=>k(O,-.013),.027,xi(B,1.41),20,6),i.part("silk","neck"),w(O=>k(O,.022),.008,"#bb8856",20,4),i.part("cloth","neck")}}}var{PI:ll,sin:Ae,cos:Ai,abs:Uo,max:xh,min:vh,acos:dd,atan2:Aa,hypot:fl,floor:s6}=Math,r6=ll*2,zs=i=>xh(0,vh(1,i));function qe(i,t,e){let n=zs((e-i)/(t-i));return n*n*(3-2*n)}function o6({hero:i,female:t,job:e,kind:n,youth:s,elder:r}){return n==="stride"?{rise:.754*2.784,reach:0}:n==="reach"?{rise:0,reach:1.341}:n!=="human"||s||r?{rise:0,reach:0}:{rise:i?t?.238:.21:t?.185:e==="gardener"?.144:.177,reach:i?.102:t?.071:.095}}function pd(i,t,e,n){let{rise:s,reach:r}=t,a=n?s*zs((i-.296)/2.784):s;return i+a-(e?r*zs((4.52-i)/1.47):0)}function a6(i,t){if(!t.rise&&!t.reach)return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let a=e.getY(r),o=s[r],h=o.startsWith("arm")||o.startsWith("hand")||o.startsWith("fingers"),c=o.startsWith("leg");e.setY(r,pd(a,t,h,c));let f=c&&a>.296&&a<3.08?1+t.rise/2.784:h&&a>3.05&&a<4.52?1+t.reach/1.47:1;if(f!==1){let u=n.getX(r),l=n.getY(r)/f,d=n.getZ(r),p=1/(fl(u,l,d)||1);n.setXYZ(r,u*p,l*p,d*p)}}}function c6(i,t){let e={},n=[];function s(u,l,d,p,g){let x=e[u]=new Dr;x.name=u;let m=u.startsWith("forearm")||u.startsWith("hand")||u.startsWith("fingers"),y=u.startsWith("shin")||u.startsWith("foot");return x.userData.anchor=new nt(d,pd(p,t,m,y),g),x.position.copy(x.userData.anchor),l&&x.position.sub(l.userData.anchor),(l||i).add(x),x.userData.index=n.length,n.push(x),x}let r=s("hips",null,0,3.08,0),a=s("chest",r,0,3.48,0);s("head",a,0,5.21,0);let o=s("cape",a,0,4.87,-.325),h=s("hem",o,0,4.06,-.68);s("cape-",h,-.323,3.74,-.71),s("cape+",h,.323,3.74,-.71);let c=s("scarf",a,-.36,4.99,-.28);s("tip",c,-.95,4.62,-1.27);for(let u of[-1,1]){let l=u<0?"-":"+",d=s("thigh"+l,r,u*.335,3.08,0),p=s("shin"+l,d,u*.35,1.668,.07);s("foot"+l,p,u*.36,.296,0);let g=s("upper"+l,a,u*.755,4.765,0);s("plate"+l,a,u*.66,4.785,-.014);let x=s("forearm"+l,g,u*.951,3.853,-.06),m=s("hand"+l,x,u*1.035,3.05,.122);s("fingers"+l,m,u*1.048,2.717,.154)}i.updateMatrixWorld(!0);let f=new So(n);return i.bind(f),i.geometry.addEventListener("dispose",()=>f.dispose()),e}function l6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,a=new Uint16Array(4*r),o=new Float32Array(4*r),h=0;function c(f,u,l){a[h]=t[f].userData.index,o[h++]=1-l,l>0&&(a[h]=t[u].userData.index,o[h++]=l)}for(let f=0;f<r;f++){h=f*4;let u=s.getX(f),l=s.getY(f),d=s.getZ(f),p=u<0?"-":"+",g=n[f]||(l>5.19?"head":Uo(u)>.761&&l>2.43?"arm"+p:l<2.96?"leg"+p:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",qe(4.96,5.39,l));break;case"torso":c("hips","chest",qe(3.19,4.01,l));break;case"pauldron-":case"pauldron+":c("plate"+g.slice(-1),null,0);break;case"fingers-":case"fingers+":c("hand"+g.slice(-1),g,qe(2.798,2.705,l));break;case"cape":l>4.56?c("chest","cape",qe(4.88,4.56,l)):l>3.88?c("cape","hem",qe(4.38,3.88,l)):c("hem","cape"+p,qe(3.88,3.09,l)*qe(.04,.53,Uo(u)));break;case"scarf":d>-.93?c("chest","scarf",qe(-.29,-.93,d)):c("scarf","tip",qe(-.95,-1.97,d));break;case"arm-":case"arm+":{let x=g[3];if(l>4.35){let m=qe(.492,.81,Uo(u))*qe(5.1,4.58,l);c("chest","upper"+x,xh(m,qe(4.78,4.4,l)))}else l>3.45?c("upper"+x,"forearm"+x,qe(4.12,3.59,l)):c("forearm"+x,"hand"+x,qe(3.19,2.945,l));break}case"leg-":case"leg+":{let x=g[3];l>2.19?c("hips","thigh"+x,qe(3.154,2.72,l)):l>.82?c("thigh"+x,"shin"+x,qe(1.95,1.386,l)):c("shin"+x,"foot"+x,qe(.52,.214,l));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||p),qe(3.17,2.55,l));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new nr(a,4)),i.setAttribute("skinWeight",new ee(o,4)),a6(i,e),delete i.userData.bones}var f6=[[0,1.268,0,-.259,-4.96],[.102,.762,0,-.018,-4.96],[.143,.559,0,0,-4.96],[.404,-.736,0,0,-4.96],[.483,-1.128,0,.246,-4.96],[.555,-1.485,0,.655,-4.96],[.618,-1.638,.131,.827,.14],[.729,-.943,.257,.639,12.51],[.855,.53,.17,.014,9.65],[.944,1.265,.102,-.266,3.62],[.977,1.337,.044,-.286,-.56],[1,1.268,0,-.259,-4.96]],h6=[[0,1.209,0,-.116,-19.3],[.048,.282,0,0,-19.3],[.104,-.798,0,.128,-19.3],[.157,-1.821,0,.823,-19.3],[.211,-2.418,.602,1.05,-.96],[.291,-2.309,1.118,1.343,4.15],[.397,-1.655,1.266,1.418,8.32],[.512,-.478,1.124,1.042,10.13],[.63,.514,.897,.461,6.44],[.747,1.339,.681,-.048,5.49],[.852,1.75,.369,-.251,.73],[.919,1.77,.237,-.29,-.57],[.968,1.634,.127,-.195,-7.34],[1,1.209,0,-.116,-19.3]];function u6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],a=r[0]-s[0],o=(i-s[0])/a,h=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*h+o*(1-o)*a*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*h,e.pitch=s[3]+(r[3]-s[3])*h}var mh=new nt(1,0,0),gh=new nt(0,0,1),al=new nt,Ea=new ye,cl=new ye;function d6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:fl(t.y,t.z),lowLen:fl(e.y,e.z),highAngle:Aa(t.z,-t.y),lowAngle:Aa(-e.z,-e.y)}}function p6(i,t,e,n,s,r){let{upLen:a,lowLen:o,highAngle:h,lowAngle:c}=r,f=i["thigh"+t],u=i["shin"+t],l=i["foot"+t],d=n.pitch*s,p=.291*Ai(d)+(d>0?.452:-.184)*Ae(d)+n.lift*s;al.copy(f.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let g=e*n.lane-al.x,x=d>0?.452:-.184,m=al.y-p,y=n.z-al.z+.291*Ae(d)+x*(1-Ai(d)),S=Math.sqrt(g*g+m*m-.025*.025),v=vh(a+o-2e-4,fl(S,y)),w=Aa(g,m)-Aa(e*.025,S),b=Aa(-y,S),T=b-dd((a*a+v*v-o*o)/(2*a*v))+h,C=b+dd((o*o+v*v-a*a)/(2*o*v))-c;cl.setFromAxisAngle(gh,w).multiply(Ea.setFromAxisAngle(mh,T)),f.quaternion.copy(i.hips.quaternion).invert().multiply(cl),u.rotation.x=C-T,cl.multiply(u.quaternion),l.rotation.set(d,e*n.yaw,0,"YXZ"),l.quaternion.premultiply(cl.invert())}function m6(i,t,e){let n=new ye,s=new ye,r=new ye,a=new nt,o=new nt,h=new nt(0,1,0);return t?(a.set(-.29,-.701,.586),s.setFromAxisAngle(mh,-ll/2).multiply(Ea.setFromAxisAngle(gh,ll/2))):(e?a.set(-.401,-.804,.314):a.set(-.776,-.271,.479),s.setFromAxisAngle(mh,e?-1.583:-2.684).multiply(Ea.setFromAxisAngle(h,e?-1.46:1.27))),n.setFromUnitVectors(o.copy(i["forearm-"].position).normalize(),a.normalize()),t?a.set(.699,.381,.367):e?a.set(.079,.061,.86):a.set(-.041,.824,.184),o.copy(i["hand-"].position).applyQuaternion(s).normalize(),s.premultiply(Ea.setFromUnitVectors(o,a.normalize())),s.premultiply(Ea.copy(n).invert()),r.setFromAxisAngle(gh,t?.206:e?-.105:.087),{upper:n,elbow:s,palm:r}}function md(i,t,e){let{hero:n,seed:s=0,elder:r}=e,a=e.job==="trader",o=e.job==="gardener",h=n?.531:o?.448:a?.332:e.job==="neighbor"?.482:.402,c=n?.343:o?.348:a?.355:.394,f=new ie,u=new wo(i,t);f.add(u);let l=o6(e),d=c6(u,l),p=d6(d),g=e.kind==="reach",x=e.kind==="stride";l6(i,d,l),i.computeBoundingSphere(),u.boundingSphere=i.boundingSphere.clone(),u.boundingSphere.radius+=1.42;let{hips:m,chest:y,head:S,scarf:v,tip:w,cape:b,hem:T}=d,C={},M=m6(d,n,a),E=f.userData;E.bones=d,E.stepScale=x?1.42:1,E.ground=0,E.trade=e.job,E.stride={value:0},E.gesture={value:0};let L=0;E.blink={get value(){return L},set value(O){L=zs(O),t.userData.lids&&(t.userData.lids.value=L),u.morphTargetInfluences&&(u.morphTargetInfluences[0]=L)}};let B=s%2?1:-1,_=n?0:s*1.413;function P(O,z,U,A=0){let F=z/r6,N=F-s6(F),I=1-U,R=O+_,V=Ae(R*(n?1.78:a?1.926:1.521)),W=Ae(.813*R),j=qe(.392,.93,W)-qe(-.25,-.87,W),Z=B*(.61+.21*Ai(R*1.183))+.55*Ae(.734*R-.43),J=Ae(z),G=Ai(z+(n?1.306:-.18)),H=n?-Ai(z-.528):-Ae(z-.127),$=Ai(z*2-(n?.967:.51)),et=n?.228+.146*$:.17+(a?.067:.095)*$,X=H*U,tt=I*Z,st=.052+.008*V+(a?.007:.013)*(1-vh(1,Uo(Z)));m.position.set((n?.054:a?.079:.105)*X+.113*tt,m.userData.anchor.y-st*I-et*U*(x?1.24:1),I*(.015*V-.034)+.028*U*$),m.rotation.set(.011*U*$,(n?.204:a?.157:.133)*U*G+.127*I*B,-(a?.073:.044)*X-.031*tt,"YXZ");let rt=n?.239:o?.086:a?.011:.043,at=(n?.482:a?.297:.367)*U*Ai(z+(n?1.504:-.142)),bt=(n?.206:.166)*I*B;y.rotation.set(rt*U+(r?.086:0)+.022*V+.019*U*Ae(2*z-.21)+.067*A,-at-bt+I*(.057*Ae(R*.83)+(n?.146:a?.092:-.125)*A),(a?.112:.091)*X-.006*tt,"YXZ"),S.rotation.set(-rt*U*.843-.018*V+.027*Ai(R*1.26)+(n?.162:a?.103:.031)*A,at*.594+I*(.192*j+.046*B-(n?.206:a?.142:-.113)*A),-.039*X+.043*I*Ae(R*1.183-.139),"YXZ");let lt=(n?z:O*6)+_;v.rotation.set(.042*Ae(O*2.2+_)+U*(.26+.094*Ae(lt)),.066*Ai(O*2.81)+U*.14*J,-.072*Ae(O*2.52)),w.rotation.set(.119*Ae(O*2.6-.82)+U*.226*Ae(lt-.93),.077*Ae(O*2.33-.83)+U*.15*Ai(lt),.061*W),b.rotation.set(.041+.058*Ae(R*1.9)+U*(.302+.087*Ae(2*z-.61)),.046*Ae(R*1.691)+.102*U*G,.042*X),T.rotation.set(.086+.087*Ae(R*1.9-.86)+U*(.167+.142*Ae(2*z-1.44)),.078*Ae(R*1.67-.58)+.109*U*J,.054*X);for(let Y of[-1,1]){let q=Y<0?"-":"+";d["cape"+q].rotation.set(.117*Ae(R*1.92-1.31+Y*.83)+U*.174*Ae(2*z-1.923+Y),.108*Ae(R*2.04+Y*1.73)+.095*X,Y*.061*Ai(R*1.615));let ft=Y<0?N:(N+.5)%1;u6(ft,n?h6:f6,C);let gt=Ae(ll*zs((ft-(n?.157:.555))/(n?.843:.445)));C.lane=h*I+U*(c+gt*(n?.065:a?.044:.079)),C.yaw=(n?.178:.127)*I+U*((n?.025:.08)+gt*.122),C.z=C.z*U*E.stepScale+I*B*Y*(n?.242:a?.212:.097),x&&(C.lift*=1.32),p6(d,q,Y,C,U,p);let Mt=d["upper"+q],mt=d["forearm"+q],Nt=d["hand"+q],At=-Y*U*Ai(z+(n?1.468:-.215))*(g?.661:1),zt=Y<0?zs(E.gesture.value/2.5):0,xt=zt*(2-zt)*(g?.836:1),ct=I*(.168+.081*Y*B+.032*Ae(R*1.42+Y*.51)),St=(n?.879:a?.383:o?.566:.494)*At,Ct=(n?.054:a?.144:o?.13:.091)*U,Ut=(n?1.207:a?.318:o?.364:.286)*U,Pt=(n?.233:.045)*qe(.14,.83,At),It=g?xh(a?.097:.042,.067+.016*V+.092*U):(n?.089:a?.051:.071)+.024*V+(o?.101:.043)*U;Mt.rotation.set((ct+St+Ct)*(1-xt)-1.08*xt,-Y*(.038+.141*U+.021*W),Y*(It+.148*xt+Pt),"ZXY"),mt.rotation.set(-I*(.238+.075*B*Y)-Ut+.214*At-1.061*xt,Y*(.048*I+.081*U),Y*(.024+.042*xt),"XYZ"),Nt.rotation.set(.069+I*.049+.071*At+.121*zt+.071*I*Ae(R*1.71+Y),-Y*(.108+.143*U+.097*I*Ai(R*1.63+Y)),Y*(.021+.163*zt*Ae(5.34*O+_))),d["fingers"+q].rotation.z=-Y*(.138+I*(a?.064:n?.172:.12)+.054*V+(n?.91:.211)*U-.108*xt),Y<0&&A>0&&(Mt.quaternion.slerp(M.upper,qe(0,.87,A)),mt.quaternion.slerp(M.elbow,qe(.22,1,A)),Nt.quaternion.slerp(M.palm,qe(.31,1,A)),Nt.rotation.x+=(o?.241*Ae(7.22*O):a?.139*Ae(3.223*O):.023)*A,d["fingers-"].rotation.z+=A*(n?1.12:-.223)),d["plate"+q].rotation.set(Mt.rotation.x*.381,Mt.rotation.y*.15,Mt.rotation.z*.55)}}E.move=(O,z,U)=>{u.position.y=0,P(O,z,zs(U/.48))},E.action=(O,z)=>{u.position.y=0,P(O,0,0,zs(z))};let D=-1,k=0;return E.tick=(O,z,U=0)=>{u.position.y=z?-.19*Uo(Ae(U)):0,E.blink.value=qe(.101,.009,Uo((O+_)%4.117-3.672));let A=O-D;D<0||A<0||A>.24?k=z?1:0:k=zs(k+(z?5.48:-6.4)*A),D=O,P(O,U,qe(0,1,k))},P(0,0,0),{group:f,legs:[new ie,new ie],arms:[new ie,new ie]}}function gd(i=!1){return yh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#cc8862",hair:"#663522",iris:"#417b77",female:i,rich:!0,look:3,quality:"ultra"})}function yh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:a,job:o,female:h}=i,c=rd();ad(c,i),sd(c,i);let f=fd(c,i);ud(c,i),id(c,i);let u=c.finish();if(!t&&o==="gardener"){let p=u.userData.bones,g=u.attributes.position;for(let x=0;x<p.length;x++)p[x]==="head"&&g.setY(x,g.getY(x)-.104)}let l=md(u,od(f),i),d=l.group;if(d.userData.trade=o,t){d.scale.set(h?.875:.956,1,h?.961:.99);let p=d.userData.bones.head;p.scale.set((h?.942:.96)/d.scale.x,h?.975:.969,.993),p.position.y-=h?.052:.028}if(!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:h?.949+.019*(r%3):1.012+.021*(r%4),g=a==="broad"?1.47:a==="slender"?.83:a==="dwarf"?1.29:h?.91:o==="gardener"?1.008:o==="watch"?1.17:1+.036*(r%5),x=a==="giant"?2.11:a==="dwarf"?.72:1;d.scale.set(g,1,Math.sqrt(g)).multiplyScalar(p*x),d.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:e||a!=="human"?1:h?.982:.961)}return l}var{PI:Zn,cos:wn,sin:Be,abs:_h,max:Rx}=Math,Un=2*Zn,xd="#e69842",hl="#ffdc89",ul="#ffefd8",vd="#5de8db",g6="#a4bcff",yd="#fd6040",Gr=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ca=(i,t)=>new Tt(i).multiplyScalar(t);function _d(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(u="silk",l="head")=>i.part(u,l);function a(u,l,d,p){let g;for(let x=0;x<=l;x++){let m=x/l,y=[];for(let S=0;S<=u;S++){let v=S/u;if(y.push([d(v,m),p(v,m)]),S&&x){let w=g[S-1],b=g[S],T=y[S],C=y[S-1];i.quad(w[0],b[0],T[0],C[0],[w[1],b[1],T[1],C[1]])}}g=y}}function o([u,l,d],p,g,x=p,m=p,y=7){a(y,4,(S,v)=>[u+p*Be(v*Zn)*Be(S*Un),l-x*wn(v*Zn),d+m*Be(v*Zn)*wn(S*Un)],(S,v)=>Ca(g,.45+.77*v))}function h(u,l,d,p,g){let x=new nt(...l).sub(new nt(...u)).normalize(),m=new nt(0,0,1).cross(x).normalize(),y=x.clone().cross(m);a(6,1,(S,v)=>{let w=new nt(...Gr(u,l,v)),b=d+(p-d)*v;return w.addScaledVector(m,b*wn(S*Un)).addScaledVector(y,b*Be(S*Un)).toArray()},(S,v)=>Ca(g,.74+.35*v))}function c(u,l,d,p,g,x=0){let m=Math.atan2(l[1]-u[1],l[0]-u[0]);a(n?2:4,n?5:8,(y,S)=>{let[v,w,b]=Gr(u,l,S),T=y*2-1,C=d*T*(.045+Be(S*Zn)**.76)+x*Be(S*Zn);return[v-C*Be(m),w+C*wn(m),b+.049*Be(S*Zn)-.043*_h(T)]},(y,S)=>new Tt(p).lerp(new Tt(g),S*S).multiplyScalar(.72+.37*y+.15*(y===.5)))}let f=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),a(26,2,(l,d)=>{let p=Un*l,g=.491+.02*d;return[f*g*Be(p),5.956+.1*wn(p)+.074*d+.021*Be(p)**2,(g+.018+.023*wn(p))*wn(p)-.019]},(l,d)=>d===.5?hl:xd),o([0,6.039,.531],.079,xd,.103,.033),o([0,6.042,.554],.053,e==="gem"?vd:"#368aba",.081,.031)),e==="plume")for(let u of[-1,1]){r();for(let l=0;l<3;l++)c([u*.344,5.983,.239],[u*(.809-.095*l),6.287+.171*l,-.029],.071,g6,ul,u*.033);r("silk","chest");for(let l=0;l<2;l++){let d=l?7:9;for(let p=0;p<d;p++){let g=p/(d-1),x=[u*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*l],m=[u*((l?1.489:1.941)-.826*g+.293*Be(Zn*g)),(l?3.551:2.96)+2.227*g,-1.66-.228*g-.158*l];c(x,m,l?.163:.217,l?"#447bb4":"#6296d8",l?"#fffce7":"#ceffff",u*.169)}}r("metal","chest"),o([u*.403,4.542,-.379],.144,hl,.187,.104)}if(e==="grove"){let u=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let l of[-1,1]){let d=[l*.263,6.137,-.042],p=[l*.523,6.496,-.128],g=[l*.396,6.875,-.168],x=[l*.889,6.593,-.116];r("suede"),h(d,p,.117,.071,"#734236"),h(p,g,.076,.019,"#984c34"),h(p,x,.058,.016,"#995439"),h(p,[l*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,y]of[g,x,p].entries()){r();for(let S=-1;S<2;S++){let v=.918+S*1.013+.17*Be(2.6*m+s);c(y,[y[0]+l*.261*wn(v),y[1]+.239*Be(v),y[2]+S*.099],.093,"#19604c",u,.039*l)}(m===1||m===2)&&(r("metal"),h(y,[y[0],y[1]-.14,y[2]],.009,.008,hl),o([y[0],y[1]-.168,y[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let u=-2;u<=2;u++){let l=_h(u),d=.138-.014*l,p=[u*.129,5.994,.107-.063*l],g=[u*.308,6.971-.173*l,.163-.134*l],x=m=>{let y=Gr(p,g,.675);return[y[0]+d*wn(Un*m/6),y[1]-u*.021*wn(Un*m/6),y[2]+d*Be(Un*m/6)]};for(let m=0;m<6;m++){let y=l===1?["#2574a0",vd,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],S=x(m),v=x(m+1),w=b=>Gr(b,p,.968);i.quad(w(S),w(v),v,S,[y[0],y[0],y[m%2+1],y[1]]),i.tri(S,v,g,[y[1],y[(m+1)%3],y[2]])}}}if(e==="moss"){r("suede");let u=t.b?.id%2?"#df4958":"#6851bf",l=(g,x,m)=>[x*Be(g),m+.039*Be(4*g)*x+.097*x*Be(g),.929*x*wn(g)-.054],d=(g,x)=>{let m=Zn*x*.5;return l(Un*g,.904*Be(m),6.058+.531*wn(m)+.088*Be(Zn*x))},p=n?24:38;a(p,8,d,(g,x)=>Ca(u,.789+.32*wn(x*Zn)+.069*wn(9*Un*g))),a(p*2,3,(g,x)=>l(Un*g,.902-.569*x,6.058+.022*Be(x*Zn)+.061*x),(g,x)=>Ca(ul,.61+.173*wn(p*Un*g)-.22*x)),a(p,2,(g,x)=>l(Un*g,.901+.013*Be(x*Zn),6.056+.052*x),()=>ul);for(let g=0;g<12;g++){let x=g*.382%1,m=.394+.462*((.62*g+.21)%1),y=.066+.021*wn(g*5);a(8,1,(S,v)=>{let[w,b,T]=d(x+v*.19*y*Be(S*Un),m+v*.888*y*wn(S*Un));return[w*1.008,b+.021-.009*v,T*1.008]},()=>ul)}}if(e==="reef"){let u=(l,d,p,g)=>Gr(Gr(l,d,g),Gr(d,p,g),g);for(let l of[-1,1]){let d=(p,g)=>u([l*.361,5.498+.251*p,.024],[l*(.669+.174*p),5.337+.517*p,.057],[l*(.773+.148*p),5.416+.837*p,-.38],g);r(),a(16,5,(p,g)=>d(p,g*(1-.141*_h(Be(4*Zn*p)))),(p,g)=>new Tt(t.skin).lerp(new Tt(yd),g).multiplyScalar(.88+.18*wn(8*Zn*p))),r("metal");for(let p=0;p<=4;p++)for(let g=0;g<3;g++)h(d(p/4,g/3),d(p/4,(g+1)/3),.017-.004*g,.013-.004*g,hl)}r();for(let l=0;l<5;l++)c([0,6.03,.34-l*.161],[0,6.563+.18*Be(l*.879),.137-l*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),a(12,9,(l,d)=>{let p=.207-.147*d;return[p*wn(Un*l),3.144+.19*d+.161*Be(d*Zn)+p*Be(Un*l),-.166-1.164*d]},(l,d)=>Ca(t.skin,.8+.21*Be(Un*l))),r("silk","hips");for(let l of[-1,1])c([0,3.35,-1.266],[l*.592,3.64,-1.714],.176,t.skin,yd,-.156*l)}}var{sin:ar,cos:Ra,PI:Mh}=Math,bh=2*Mh;function bd(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",a=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!a&&!o)return;let h="#49242c",c="#935129",f="#edb75d",u="#cc7837",l="#1a6868";i.part("leather","chest");let d=(g,x,m,y,S,v,w)=>[g+y*ar(w),x+S,m+v*Ra(w)],p=(g,x,m,y)=>{let S=x(0),v=m(0);for(let w=1;w<=g;w++){let b=x(w/g*bh),T=m(w/g*bh);i.quad(S,v,T,b,typeof y=="function"?y(w):y),S=b,v=T}};if(r){let g=(m,y=0)=>S=>d(0,3.32,-.599,.371+.122*m+y,m*.912,.242+.061*m+y,S);i.part("suede","chest");let x=t.plain?6:13;for(let m=0;m<x;m++)p(20,g(m/x),g((m+1)/x),y=>(m+y)%2?u:"#b55b2c");for(let m of[0,.133,.88,.955])p(20,g(m,.012),g(m+.052,.016),m===.88?h:f);p(20,g(.995),g(1,-.029),u),p(20,g(.984),()=>[0,4.211,-.59],"#553021");for(let m=0;m<16;m++){let y=m*2.4,S=-.647+.176*ar(y),v=.346*Ra(y),w=(T,C)=>[v*(.74+T*T*.92)+C*.078*ar(T*Mh),4.18+(.355+.151*ar(7*m))*T,S-.223*T*T+.074*Math.abs(C)*ar(T*Mh)],b=["#3a7b43","#66a13b","#85a04e"][m%3];for(let T=0;T<4;T++)for(let C of[-1,1])i.quad(w(T/4,C),w(T/4,0),w((T+1)/4,0),w((T+1)/4,C),C>0?b:new Tt(b).multiplyScalar(.66));if(!t.plain&&m%3===1){let[T,C,M]=w(1,0);for(let E=0;E<5;E++){let L=E*bh/5,B=(_,P)=>[T+_*.087*ar(L+P),C+_*.087*Ra(L+P),M-_*.041];i.quad(B(0,0),B(.73,-.71),B(1,0),B(.73,.71),m%2?"#ffaf30":"#ffe9cc")}}}}else{let g=(x,m,y,S,v,w)=>{let b=(T,C,M)=>[T*m,S+C*x,v+M*y];for(let T of[-1,1])i.quad(b(T,-1,-1),b(T,-1,1),b(T,1,1),b(T,1,-1),w),i.quad(b(-1,T,-1),b(-1,T,1),b(1,T,1),b(1,T,-1),w),i.quad(b(-1,-1,T),b(-1,1,T),b(1,1,T),b(1,-1,T),w)};g(.452,.45,.225,3.833,-.592,o?l:c),g(.209,.463,.256,4.085,-.592,o?"#214455":h);for(let x of[3.5,3.86,4.18])g(.028,.461,.262,x,-.59,f);for(let x=0;x<(o?3:1);x++){let m=o?.091:.184,y=S=>v=>[S,4.27+m+(x-1)*m*.65+m*Ra(v),-.547-x*m*1.51+m*ar(v)];p(12,y(-.531),y(.531),o?"#ffdba0":l);for(let S of[-1,1])p(12,y(S*.531),v=>y(S*.534)(0),f),p(12,y(S*.296),v=>{let[w,b,T]=y(.36*S)(v);return[w,b+.014*Ra(v),T+.014*ar(v)]},h)}}}var x6=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function Md(){let i=[],t=[],e=[],n=[],s=[],r=[],a=[],o=[],h=new Map,c=new Map,f=0,u="",l=(m,y="")=>{f=Math.max(0,x6.indexOf(m)),u=y};function d(m,y){let S=y;S.isColor||(h.has(S)||h.set(S,new Tt(S)),S=h.get(S));let v=m[0],w=m[1],b=m[2],T=m[3]??0,C=m[4]??0,M=Math.imul(Math.round(v*1e5),73856093)^Math.imul(Math.round(w*1e5),19349663)^Math.imul(Math.round(b*1e5),83492791),E=c.get(M)??-1;for(let B=E;B>=0;B=o[B]){let _=B*3;if(r[B]===f&&a[B]===u&&t[_]===S.r&&t[_+1]===S.g&&t[_+2]===S.b&&s[B*2]===T&&s[B*2+1]===C&&Math.abs(v-i[_])+Math.abs(w-i[_+1])+Math.abs(b-i[_+2])<1e-5)return B}let L=i.length/3;return c.set(M,L),o.push(E),i.push(v,w,b),t.push(S.r,S.g,S.b),s.push(T,C),r.push(f),a.push(u),L}let p=(m,y,S,v)=>{let[w,b,T]=Array.isArray(v)?v:[v,v,v];n.push(d(m,w),d(y,b),d(S,T))},g=(m,y,S,v,w)=>{Array.isArray(w)?(p(m,y,S,w),p(m,S,v,[w[0],w[2],w[3]])):(p(m,y,S,w),p(m,S,v,w))};function x(){let m=new Fe;m.setAttribute("position",new ee(i,3)),m.setAttribute("color",new ee(t,3)),m.setAttribute("uv",new ee(s,2)),m.setAttribute("finishId",new ee(r,1)),m.setIndex(n),m.computeVertexNormals();let y=m.attributes.normal.array;for(let S of c.values())for(let v=S;v>=0;v=o[v]){let w=3*v,b=0,T=0,C=0;for(let E=S;E>=0;E=o[E]){let L=3*E;a[v]!==a[E]||Math.abs(i[w]-i[L])+Math.abs(i[w+1]-i[L+1])+Math.abs(i[w+2]-i[L+2])>2e-5||y[w]*y[L]+y[w+1]*y[L+1]+y[w+2]*y[L+2]<.48||(b+=y[L],T+=y[L+1],C+=y[L+2])}let M=1/(Math.hypot(b,T,C)||1);e[w]=b*M,e[w+1]=T*M,e[w+2]=C*M}return y.set(e),m.userData.bones=a,m}return{part:l,tri:p,quad:g,finish:x}}function wd(i){let t=new Is({side:Pn,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"enamel-1",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:Kn,cos:Sn,sin:Ne,min:Wr,max:Pa,abs:dl}=Math,cn=2*Kn,wh=new Map;function re(i,t=1){return typeof i=="string"&&(wh.has(i)||wh.set(i,new Tt(i)),i=wh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var ki=(i,t,e)=>i+(t-i)*e,v6=(i,t,e)=>i.map((n,s)=>ki(n,t[s],e)),y6="#fff1d5",Ue="#f5ad4d",No="#ffea92",ds="#612d28",ko="#b35a32",Sh="#17152c",Fo="#d3203d",cr="#121a36",pl="#194479",lr="#188691",Sd="#61e2d2",_6=[["#ba332d","#541d3a","#ffa45a","#ffeecb"],["#216e66","#122b45","#6bc7a5","#f4d8a2"],["#663750","#1f2540","#cd7182","#f3d9aa"],["#333e78","#141933","#799cc9","#f5da96"],["#94411f","#492130","#ffba5d","#fcedcc"],["#375466","#25304a","#a3cbc7","#ffd297"]];function Td(i,t){let{hero:e,east:n,job:s,rank:r,female:a,seed:o=0,skin:h,plain:c}=t,f=r>=2,u=s==="gardener"||s==="artisan",l=s==="sailor",d=n||t.draped,p=s==="watch",g=t.rugged,x=d&&s==="trader",m=x&&t.b.culture==="roma",[y,S,v,w]=e?[pl,cr,lr,y6]:m?["#117e8b","#16244f","#ecb551","#fff6d6"]:_6[n&&s==="trader"?0:n&&s==="gardener"?1:(o*5+(t.b?.id||0)*3+t.i)%6],b=t.guest?.coat||y,T=p?"#25314c":S,C=e?ds:d?T:"#4f2c29",M=g?"#e8cab0":f?Ue:w,E=e?32:c?12:20,L=e?18:c?8:12,B=e||!c,_=(H="cloth",$="torso")=>i.part(H,$);function P(H,$,et=0,X=!1){let tt=(rt,at,bt=0)=>{let[lt,Y,q,ft,,gt=0,Mt=0,mt=0]=rt,Nt=bt+Mt*(.74*Sn(et*at+1.7*lt)+.32*Sn(3*at-4*lt)+.18*Ne(5*at+.9*lt)),At=X&&lt<2.87&&gt*Ne(at)<0?.88:1;return[gt+(Y+Nt)*Ne(at)*At,lt+mt*Sn(at),ft+(q+Nt)*Sn(at)]},st;for(let rt=0;rt<H.length;rt++){let at=H[rt],bt=H[rt-1],lt=Array.from({length:$},(Y,q)=>{let ft=cn*q/$,gt=Sn(et*ft+1.7*at[0]);return{p:tt(at,ft),v:1+.067*Sn(ft-.45)+Wr(.24,dl(at[6]||0)*7)*gt}});if(st&&bt[4])for(let Y=0;Y<$;Y++){let q=(Y+1)%$,ft=st[Y],gt=st[q],Mt=lt[q],mt=lt[Y],Nt=bt[4];i.quad(ft.p,gt.p,Mt.p,mt.p,[re(Nt,.978*ft.v),re(Nt,.978*gt.v),re(Nt,Mt.v),re(Nt,mt.v)])}st=lt}return(rt,at,bt=0)=>{let lt=1;for(;lt<H.length-1&&H[lt][0]<at;)lt++;let Y=H[lt-1],q=H[lt],ft=Pa(0,Wr(1,(at-Y[0])/(q[0]-Y[0]||1)));return v6(tt(Y,rt,bt),tt(q,rt,bt),ft)}}function D([H,$,et],X,tt,st,rt,at=8,bt=4){let lt=(Y,q)=>[H+X*Sn(q)*Ne(Y),$+tt*Ne(q),et+st*Sn(q)*Sn(Y)];for(let Y=0;Y<bt;Y++){let q=Kn*(Y/bt-.5),ft=q+Kn/bt,gt=re(rt,.67+.54*Y/bt);for(let Mt=0;Mt<at;Mt++){let mt=cn*Mt/at,Nt=mt+cn/at;Y&&i.tri(lt(mt,q),lt(Nt,q),lt(Nt,ft),gt),Y<bt-1&&i.tri(lt(Nt,ft),lt(mt,ft),lt(mt,q),gt)}}}function k(H,$,et){let X=H(0,0),tt=H(0,1);for(let st=1;st<=$;st++){let rt=H(st/$,0),at=H(st/$,1);i.quad(X,rt,at,tt,typeof et=="function"?et((st-.5)/$):et),X=rt,tt=at}}function O(H,$,et=8){let X=(tt,st)=>H($*st*Ne(tt),$*st*Sn(tt));for(let tt=0;tt<et;tt++){let st=cn*tt/et,rt=X(st,tt%2?.67:1);i.tri(X(st-Kn/et,.298),X(st,0),rt,No),i.tri(rt,X(st,0),X(st+Kn/et,.298),Ue)}}function z(H,$,et){if(m){i.quad(H(-$,0),H(0,$),H($,0),H(0,-$),[Ue,w,Ue,v]);return}for(let X=0;X<5;X++){let tt=cn*X/5,st=(rt,at)=>H($*at*Ne(tt+rt),$*at*Sn(tt+rt));i.quad(st(-.43,.63),st(0,0),st(.43,.63),st(.08,1),[et,v,et,et])}}_("skin","neck");let U=a?1.04:1.27;P([[4.82,.34,.267,0,re(h,.66)],[5.01,.197*U,.188*U,-.012,re(h,.84)],[5.225,.176*U,.17*U,-.017,re(h,.59)],[5.49,.204*U,.182*U,-.018,re(h,.67)],[5.59,.153*U,.148*U,-.013]],L),_();let A=a?.64:.693,F=a?.432:.494,N=p?.732:.697,I=e?pl:b,R=P([[2.864,.263,.167,0,e?"#282549":T],[2.995,.472,.318,-.02,e?"#282549":T],[3.16,.499,.306,-.019,b,0,.008],[3.329,.512,.322,-.016,re(I,.71),0,.011],[3.516,F+.048,.323,-.01,I,0,.009],[3.72,F,.313,-.009,re(I,.8),0,.011],[3.82,F+.038,.342,0,I,0,.016],[3.891,F+.032,.339,.002,re(I,.71),0,.008],[4.085,A-.105,.355,.022,I,0,.014],[4.316,A-.037,.415,.052,I,0,.011],[4.501,A,.44,.05,re(I,1.07),0,.009],[4.708,N,.396,.019,I,0,.008],[4.865,N-.009,.303,-.011,I,0,.003],[4.932,.56,.267,-.01,I],[5.032,.245,.217,-.01,I],[5.066,.16,.15,-.01]],E,7),V=e?3.95:d?4.075:4.253,W=(H,$)=>.053+(H-V)*.56+.026*Ne(5*H)+$,j=(H,$,et=.023)=>R(H,$,et);if(_("silk"),!u){let H=($,et)=>{let X=ki(V,e?4.774:4.889,$);return j((2*et-1)*W(X,0),X)};for(let $=0;$<6;$++)k((et,X)=>H(et,($+X)/6),10,e?w:re(w,.87));for(let $ of[-1,1]){let et=(X,tt)=>{let st=ki(V-.094,e?4.728:4.866,X);return j($*W(st,tt*(.26+.14*Ne(Kn*X))),st,.041+.018*Ne(Kn*tt))};for(let[X,tt,st]of[[0,.18,e?No:M],[.18,.76,e?lr:T],[.76,1,e?Ue:v]])k((rt,at)=>et(rt,ki(X,tt,at)),12,st);if(e||f){_("metal");for(let X=0;X<4;X++){let tt=3.871+X*.196;D(j($*(.455+.145*X),tt,.045),.039,.043,.031,Ue,6,3)}_("silk")}}}_("silk");let Z=e?Fo:d?v:T,J=P([[3.134,.646,.469,-.006,re(Z,.62),0,.004,-.028],[3.245,.649,.451,-.006,Z,0,.015,-.061],[3.346,.599,.422,-.009,re(Z,.72),0,.013,-.027],[3.391,.59,.397,-.013,Z,0,.013,.022],[3.515,F+.087,.381,-.012,re(Z,.73),0,.009,.024],[3.576,F+.078,.372,-.012,Z,0,.016,.017],[3.683,F+.04,.355,-.015,re(Z,.86),0,.009,.008],[3.699,F-.005,.311,-.018]],E,8);_(d&&!e?"silk":"leather"),k((H,$)=>J(cn*H,3.39+.169*$-.082*Ne(cn*H),.016),E,C);for(let H of[3.383,3.548])k(($,et)=>J(cn*$,H+.019*et-.082*Ne(cn*$),.028),E,e?ko:Ue);_("metal");let G=(H,$)=>J(H+.127,3.455+$-.082*Ne(H+.127),.047);for(let H of[-1,1])k(($,et)=>G(-.243+.486*$,H*(.083+.037*et)),4,Ue),k(($,et)=>G(H*(.19+.053*et),-.118+.236*$),3,No);if((d||e)&&D(G(0,0),.067,.078,.04,e?Sd:Fo),d&&!e&&!u){_("silk");let H=($,et)=>j(ki(-.715,.717,$)+.231*et,4.859-1.188*$,.081);for(let[$,et,X]of[[0,.22,w],[.22,.88,T],[.88,1,v]])k((tt,st)=>H(tt,ki($,et,st)),15,X);if(x){for(let $ of[-1,1]){let et=(X,tt)=>[$*(.049+X*.478),3.469+.145*X+tt*(.088+.094*X),-.491-.14*Ne(X*Kn)+.06*tt*tt];for(let X=-3;X<3;X++)k((tt,st)=>et(tt,(X+st)/3),5,X===2?Ue:v);k((X,tt)=>[$*(.235*X+.18*tt),3.45-X*.58,-.525-.11*X+.047*tt],5,v)}D([0,3.455,-.543],.173,.154,.143,b)}}if(u){_("suede");let H=($,et)=>j(et*(.556+.43*$**2),4.523-.846*$,.033);for(let $=-5;$<5;$++)k((et,X)=>H(et,($+X)/5),10,$===-5||$===4?v:w);for(let $ of[-1,1])k((X,tt)=>j($*(.334+.345*X+.178*tt),4.499+.405*X,.029),5,re(w,.8)),D(H(.069,.733*$),.044,.045,.033,ds,6,3);z(($,et)=>j($/.383,4.106+et,.054),.143,b)}if(!["plume","reef"].includes(t.kind)&&["gardener","porter","scholar","traveler","artisan"].includes(s))for(let H of[-1,1]){let $=(rt,at)=>j(H*(.334+.345*at+.178*rt),4.499+.405*at,.029),et=s==="artisan"?.252:.516,X=rt=>[$(rt,1),[H*(.403+.081*rt),4.957,.171-.041*rt],[H*(.405+.081*rt),4.992,.084-.026*rt],[H*(.409+.081*rt),5.006,-.031],[H*(.411+.081*rt),4.973,-.133],[H*(.416+.077*rt),4.904,-.232],[H*(.388+.071*rt),4.709,-.365],[H*(.363+.071*rt),4.482,-(et-.085)],[H*(.349+.071*rt),4.138,-et]],tt=X(0),st=X(1);if(!u){let rt=(at,bt)=>j(H*(.399+.28*at+.178*bt),4.534+.37*at,.044);k(rt,8,ds),D(rt(.02,.5),.049,.048,.028,Ue,6,4)}for(let rt=1;rt<tt.length;rt++)i.quad(tt[rt-1],tt[rt],st[rt],st[rt-1],u?re(w,.8):ds)}if(e){_("leather");let H=(tt,st,rt=0)=>j(ki(-1.204,.916,tt)+.18*st,4.79-1.181*tt+.068*st,.114+rt);for(let[tt,st,rt]of[[-1,-.812,ko],[-.812,.81,ds],[.81,1,ko]])k((at,bt)=>H(at,ki(tt,st,bt)),22,rt);_("metal");for(let tt of[-1,1])k((st,rt)=>H(.397+.149*st,tt*(.93+.272*rt),.022),4,Ue),k((st,rt)=>H(.471+.073*tt+.024*rt,-1.15+2.3*st,.024),6,No);for(let tt of[.285,.612,.683,.754])D(H(tt,0,.015),.029,.028,.027,Ue,6,3);_("silk");let $=(tt,st,rt=0)=>[(tt-.5)*(1.28+.18*st)+.081*st,4.878-st*(1.442-.35*Sn(cn*tt))-.116*Sn(cn*tt),-.313-.319*st-.082*Ne(st*Kn)-.081*Sn(tt*Kn*6)*st+.098*(tt-.5)**2-rt];for(let tt=0;tt<18;tt++){let st=[0,.21,.5,.773,.821,.91,.931,.976,1];for(let rt=1;rt<st.length;rt++){let at=tt===0||tt===17?Ue:[cr,pl,pl,lr,cr,Ue,lr,cr][rt-1],bt=(lt,Y)=>$((tt+lt)/18,st[rt-1+Y]);i.quad(bt(0,0),bt(1,0),bt(1,1),bt(0,1),at)}}_("metal");let et=(tt,st,rt=.039)=>$(.5+tt/1.37,.454-st/1.61,rt);k((tt,st)=>et((.36+.019*st)*Ne(tt*cn),(.36+.019*st)*Sn(tt*cn)),32,Ue),O(et,.463),D(et(0,0,.059),.079,.076,.051,Sd),_("silk","chest");let X=P([[4.659,.372,.372,.039,"#721837",0,.019,-.093],[4.719,.633,.466,.035,Fo,0,.019,-.081],[4.793,.689,.522,.03,"#a40f33",0,.012,-.102],[4.857,.637,.457,.015,Fo,0,.024,-.075],[4.944,.582,.411,.009,"#ff4851",0,.017,-.059],[4.995,.492,.357,-.024,"#bd1633",0,.021,-.025],[5.066,.388,.327,-.031,Fo,0,.026,-.034],[5.142,.258,.231,-.008,"#9d183c",0,.012,-.01],[5.137,.156,.156,-.013]],E,6);for(let tt of[4.819,4.978])k((st,rt)=>X(cn*st,tt+.029*rt+.052*Ne(cn*st),.017),E,"#fa5251");D([-.424,4.937,-.343],.213,.183,.235,"#bd1833",12,6),_("metal"),D([.314,4.837,.451],.163,.16,.08,Ue,12,5),D([.314,4.837,.5],.129,.127,.063,cr,12,5),O((tt,st)=>[.314+tt,4.837+st,.569],.104),_("silk","scarf");for(let tt=0;tt<2;tt++){let st=(rt,at)=>[-.366-rt*(tt?.773:1.364)+.127*Ne(rt*8)+at*Ne(3*rt)*.063,4.929-rt*(tt?1.15:.63)+Ne(rt*8+tt*.51)*.169+at*(.114+.068*rt)-.087*rt**8*(1-dl(at)),-.339-rt*(tt?1.543:1.92)+.041*at*at];for(let rt=-3;rt<3;rt++)k((at,bt)=>st(at,(rt+bt)/3),26,at=>at>.88&&at<.921?Ue:rt===2?"#ff5961":tt?"#9d1733":Fo)}}else{_("silk");let H=g?M:d?T:v;P([[4.787,.311,.272,.018,H,0,.003,-.059],[4.84,.376,.459,.029,H,0,.009,-.039],[4.918,.425,.402,0,M,0,.007,-.022],[4.972,.39,.343,0,H,0,.005,-.029],[5.065,.284,.267,0,T],[5.084,.146,.138,0]],L,5)}for(let H of[-1,1]){let $=H>0?"+":"-",et="leg"+$,X="arm"+$,tt="hand"+$;_("cloth",et);let st=d&&!e||l||s==="porter",rt=e?"#282549":d?T:re(T,1.34),at=x?.318:st?.261:.211,bt=x?.34:st?.289:.236,lt=P([[.908,.153,.144,.004,Sh,.36*H],[1.117,.162,.181,.009,rt,.36*H,.014],[1.301,.171,.185,.03,re(rt,.61),.351*H,.006],[1.363,.198,.242,.051,rt,.354*H,.021,.021],[1.436,.181,.202,.065,re(rt,.76),.351*H,.013,-.013],[1.53,at*.95,bt,.057,rt,.35*H,.019],[1.637,at,bt,.07,re(rt,1.2),.35*H,.018,.022],[1.812,at,bt,.055,rt,.35*H,.009],[2.096,at+.027,bt+.051,.027,re(rt,1.17),.354*H,.013],[2.356,at+.046,bt+.068,-.009,rt,.35*H,.017],[2.71,st?.316:.282,st?.339:.295,-.012,re(rt,.78),.334*H,.021],[2.917,.264,.307,-.012,re(rt,.62),.299*H,.013],[3.055,.23,.283,-.011,rt,.293*H,.007],[3.184,.234,.296,-.009,rt,.265*H],[3.259,.13,.179,0,null,.225*H]],L,7,st);if(x&&B)for(let yt=0;yt<4;yt++){let Rt=H*(.43+yt*.591);k((ot,Lt)=>lt(Rt+H*(.047*Lt+.052*ot),1.56+ot*1.18,.011),7,re(v,.64))}_(e?"suede":"cloth",et);let Y=e?.093:-.899,q=e?2.47:m?1.946:x?2.26:u?2.43:f?2.22:2.74,ft=(yt,Rt,ot=0)=>{let Lt=ki(Y+(e?.39:.11)*Rt**2,3.988-.147*Rt,yt),Q=ki(3.291,q+.109*Sn(3.63*yt+.64*H)-(e?.438:.098)*yt,Rt),it=lt(H*Lt,Q,.067+ot+.036*Wr(1,Pa(0,(Q-2.45)/.25))),ht=Wr(1,Pa(0,(Q-3.136)/.155)),pt=H*(.005+(.624-.094*ht)*Ne(yt*Kn)),Et=(.421-.089*ht)*Sn(yt*Kn),Bt=Pa(0,Wr(1,(Q-2.825)*2.22)),Jt=Wr(1,dl(.5-yt)*2)**3,Dt=Bt+(1-Bt)*Jt*Pa(0,Wr(1,(Q-2.641)*3.01));return[ki(it[0],pt,Dt),Q,ki(it[2],Et+Math.sign(Et)*ot,Dt)]},gt=e?19:c?9:14,Mt=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let yt=0;yt<gt;yt++)for(let Rt=1;Rt<Mt.length;Rt++){let ot=(Q,it)=>ft((yt+Q)/gt,Mt[Rt-1+it]),Lt=e?yt===0||Rt===7?Ue:Rt===8?lr:cr:u&&yt<gt*.36?Rt===7?b:w:Rt===7?v:Rt===8?T:b;i.quad(ot(0,0),ot(0,1),ot(1,1),ot(1,0),[re(Lt,.78),Lt,Lt,re(Lt,.809)])}if(x&&B)for(let yt=0;yt<4;yt++){let Rt=.086+.097*yt,ot=.59-.207*Ne(yt*1.955);z((Lt,Q)=>ft(Rt+Lt*.062,ot-Q*.113,.027),yt===0?1.06:.72,w)}if(e)for(let yt=0;yt<6;yt++){let Rt=(2+yt*2)/gt;i.tri(ft(Rt-.04,.854,.028),ft(Rt,.681,.028),ft(Rt+.04,.854,.028),yt%2?lr:Ue)}_("leather",et);let mt=e?"#6a3026":p?"#402635":d?"#3c2530":"#63372c",Nt=e?ko:d?re(w,.69):v,At=H*.36,zt=P([[.005,.162,.318,.134,Sh,At+H*.011],[.051,.177,.343,.143,Sh,At+H*.012],[.088,.179,.349,.15,re(mt,1.35),At+H*.011],[.117,.175,.345,.146,mt,At+H*.011],[.173,.17,.332,.138,mt,At+H*.017],[.225,.161,.28,.097,mt,At+H*.013],[.252,.16,.241,.062,re(mt,.81),At+H*.006],[.339,.151,.181,.002,mt,At,.007,.015],[.411,.176,.194,.006,re(mt,.68),At,.016,.018],[.487,.154,.166,-.013,mt,At,.008,.008],[.622,.16,.162,-.026,mt,At],[.907,.199,.207,-.021,mt,At],[1.08,.212,.219,-.009,re(mt,.82),At],[1.182,.218,.228,.007,mt,At],[1.239,.148,.157,.019,null,At]],L,5);if(e||f||x){let yt=P([[1.041,.213,.225,-.008,ds,At,.003,.044],[1.076,.243,.259,-.014,Ue,At,.002,.043],[1.107,.247,.26,-.013,mt,At,.004,.046],[1.25,.232,.249,.009,ko,At,.004,.042],[1.282,.223,.232,.022,ds,At,.004,.038],[1.28,.148,.147,.018,null,At]],L,5);k((Rt,ot)=>yt(cn*Rt,1.184+.026*ot,.009),L,ko)}if(u||e||p||l)for(let yt of[-1,1])k((Rt,ot)=>zt(cn*Rt*2,.53+Rt*.49+.052*ot+yt*.072*Ne(4*Kn*Rt),yt<0?.012:.024),L*2,Nt);e&&(_("metal",et),D(zt(H*1.29,.413,.016),.026,.067,.065,Ue),D(zt(H*1.29,.413,.041),.018,.035,.036,cr),O((yt,Rt)=>zt(H*(1.52+yt/.185),.885+Rt,.038),.093)),_("cloth",X);let xt=e?w:d?b:T,ct=x?.296:u?.188:.213,St=P(u?[[3.798,.176,.176,-.052,h,H*.966],[3.94,.175,.18,-.053,h,H*.942],[4.029,.18,.188,-.042,re(h,.75),H*.93],[4.067,.191,.196,-.041,T,H*.918,.003],[4.085,.23,.213,-.039,re(w,.86),H*.918,.007,.012],[4.14,.235,.222,-.039,w,H*.912,.012,.022],[4.204,.218,.214,-.039,re(v,.81),H*.902,.009,.013],[4.239,.222,.219,-.037,v,H*.891,.011,-.006],[4.275,.216,.214,-.03,re(b,.71),H*.884,.008],[4.372,.225,.229,-.024,b,H*.857,.012],[4.571,.222,.221,-.021,b,H*.817,.009],[4.709,.237,.253,-.017,b,H*.766,.008],[4.804,.202,.21,-.017,b,H*.71,.007],[4.864,.112,.149,-.019,b,H*.652],[4.895,0,0,-.014,null,H*.611]]:[[3.798,.176,.176,-.052,T,H*.966],[3.83,.192,.194,-.061,T,H*.956],[3.886,ct,.211,-.071,d?v:T,H*.95,.012,.035],[3.955,ct+.015,.231,-.068,re(xt,.66),H*.943,.021,.049],[4.036,ct+.062,.261,-.057,xt,H*.934,.026,.058],[4.122,ct+.028,.243,-.05,re(xt,.87),H*.909,.022,.061],[4.269,ct+.049,.247,-.041,xt,H*.881,.02,.027],[4.499,.261,.253,-.028,xt,H*.832,.018,.013],[4.683,.271,.274,-.019,re(xt,.86),H*.782,.011],[4.812,.222,.202,-.019,xt,H*.755,.006],[4.89,.135,.12,-.019,xt,H*.649],[4.91,0,0,-.019,null,H*.583]],L,6);if(!u)for(let yt of[4.535,4.606])k((Rt,ot)=>St(cn*Rt,yt+.047*ot+.053*Ne(cn*Rt*H),.009),L,e?Ue:v);if(e||p){_("leather",X);let yt=e?cr:"#344362",Rt=P([[4.521,.265,.256,-.016,yt,H*.835,.001,.023],[4.618,.326,.316,-.018,Ue,H*.805,.002,.031],[4.652,.342,.329,-.019,yt,H*.803,.003,.042],[4.744,.332,.298,-.023,lr,H*.783,.003,.052],[4.834,.307,.262,-.031,yt,H*.726,.002,.043],[4.936,.217,.151,-.023,yt,H*.623,.001,.035],[4.963,.023,.043,-.004,null,H*.547]],L,3);_("metal",X),k((ot,Lt)=>Rt(ot*cn,4.775+.029*Lt,.011),L,Ue);for(let ot=0;ot<9;ot++){let Lt=H*(.152+.355*ot);k((it,ht)=>{let pt=Lt+H*(.3*ht+.028*Ne(it*8)),Et=.324+(ot%2?.026:.044)*Ne(Kn*it*.8);return[H*(.8+.032*it)+Ne(pt)*Et,4.652-it*(.082+.155*Ne(ot*.366))-.046*Ne(Kn*ht)*it,-.019+Et*Sn(pt)]},3,ot%2?Ue:No)}}if(x&&B){_("silk",X);for(let yt=0;yt<4;yt++)z((Rt,ot)=>St(H*(.146+.395*yt+Rt*.295),4.251+.096*Sn(yt*1.83)+ot*.079,.028),yt===1?1.23:.79,w)}let Ct=u||l?h:e?lr:T;_(u||l?"skin":e?"leather":"cloth",X);let Ut=P([[2.991,.111,.136,.124,T,H*1.039],[3.051,.129,.149,.119,e?Ue:v,H*1.035],[3.112,.129,.147,.106,Ct,H*1.034],[3.346,.141,.16,.069,Ct,H*1.018],[3.56,.173,.184,.003,re(Ct,.88),H*.997],[3.642,.181,.191,-.027,re(Ct,.93),H*.982],[3.71,.171,.183,-.04,re(Ct,.97),H*.972],[3.798,.176,.176,-.052,null,H*.966]],L);if((e||f)&&(_("metal",X),k((yt,Rt)=>Ut(cn*yt,3.597+.067*Rt,.01),L,Ue),k((yt,Rt)=>Ut(cn*yt,3.523+.023*Rt,.01),L,Ue),k((yt,Rt)=>Ut(H*(.96+.135*Rt),3.117+.481*yt,.012),6,Ue),e))for(let yt=0;yt<3;yt++)D(Ut(H*1.55,3.223+yt*.113,.006),.022,.039,.039,No,6,3);let Pt=e||p,It=Pt?ds:h;_(Pt?"leather":"skin",tt),P([[2.704,.071,.127,.16,It,H*1.035],[2.779,.096,.17,.158,It,H*1.055],[2.904,.099,.167,.147,It,H*1.055],[2.999,.1,.133,.13,It,H*1.041],[3.073,.099,.123,.121,null,H*1.035]],e?10:7),e&&D([H*1.138,2.869,.134],.022,.066,.073,Ue,8,3),p||_("skin",tt);for(let yt=0;yt<4;yt++){let Rt=.274-.079*yt,ot=2.473+.029*dl(yt-1)+.023*(yt===3),Lt=p?ds:h;P([[ot,.007,.008,Rt+.014,Lt,H*.928],[ot+.031,.029,.03,Rt+.014,Lt,H*.946],[ot+.101,.032,.034,Rt+.014,re(Lt,.87),H*1.009],[2.717,.04,.04,Rt,Pt?ds:Lt,H*1.048],[2.812,.037,.038,Rt-.005,null,H*1.049]],e?7:5)}P([[2.636,.01,.012,.309,It,H*.922],[2.729,.045,.043,.322,It,H*.935],[2.824,.057,.051,.302,It,H*.973],[2.936,.051,.065,.231,null,H*1.033]],e?8:6)}}var{sin:Ia,cos:zo,PI:ml,exp:b6,abs:Th,min:zx,max:M6,sqrt:Ox}=Math;function fr(i,t,e){return new Tt(i).lerp(new Tt(t),e)}function w6(i){let{hero:t,skin:e,hair:n,female:s,elder:r,youth:a,iris:o,seed:h}=i,c=s&&!t&&(i.job==="trader"||h%3===0),f=document.createElement("canvas"),u=t?768:i.plain?160:320;f.width=u,f.height=u*2;let l=f.getContext("2d"),d=(T,C,M)=>"#"+fr(T,C,M).getHexString(),p=d(e,"#280f20",.72),g=d(e,"#b32239",s?.64:.38),x=d(n,"#210f1e",r?.58:.68),m=(T,C)=>"#"+new Tt(T).multiplyScalar(C).getHexString(),y=(T,C)=>{l.fillStyle=T,l.fill(new Path2D(C))};function S(T,C,M,E,L,B=1){l.save(),l.translate(C,M),l.scale(E,L);let _=l.createRadialGradient(0,0,0,0,0,1);_.addColorStop(0,T),_.addColorStop(1,T+"00"),l.globalAlpha=B,l.fillStyle=_,l.fillRect(-1,-1,2,2),l.restore()}let v=(T,C,...M)=>{let E=l.createLinearGradient(0,T,0,C);return M.forEach((L,B)=>E.addColorStop(B/(M.length-1),L)),E};function w(T,C,M,E,L){l.beginPath(),l.ellipse(C,M,E,L,0,0,ml*2),l.fillStyle=T,l.fill()}for(let T=0;T<2;T++){l.setTransform(u/1e3,0,0,u/1080,u/2,T*u),l.fillStyle=v(220,1055,m(e,.58),e,e,m(e,.79)),l.fillRect(-500,0,1e3,1080),S(m(e,1.35),0,665,370,440,.69),S(m(e,.66),0,883,186,85,.39);for(let M of[-1,1]){if(l.save(),l.scale(M,1),S("#d0353b",220,682,160,98,c?.39:s?.3:.2),c&&M>0&&w("#623038",249,655,5,5),S("#ffd59a",185,627,112,37,.16),S("#ffbe95",226,640,71,12,.27),t||!c&&h%4===0)for(let L=0;L<19;L++){let B=92+194*Th(Ia(712*L+M*18)),_=655+38*zo(69*L+M*19)+11*Ia(L*4);w(p+"8a",B,_,1.8+L%3,2.5+L%2)}S("#672036",155,514,182,132,.34),S(p,160,527,113,74,.49),S("#fdb078",175,593,115,25,.44),l.translate((c?175:163)+(h%4-2)*3,558+(r?5:c?19:0)),l.scale(a?1.07:c?1.03:s?1:.91,r?.69:c?.745:a?1.16:s?1.04:.83),l.rotate((t?-.023:c?-.115:(h%7-3)*.033)+(r?.09:0));let E="#291525";if(T)y(E,"M-92 17 Q-15 44 97 2 L116 -5 Q54 55 -92 17"),y(p,"M-76 -5 Q-30 13 56 -7 Q0 18 -76 -5");else{let L="M-93 13 C-57 -64 42 -66 99 -23 C79 36 -8 64 -93 13";l.save(),l.clip(new Path2D(L)),l.fillStyle=v(-44,29,"#9c6c75","#f6e1d3","#fff7da"),l.fillRect(-130,-80,260,160),l.translate(-4,t?-1:c?2:6),w("#211325",0,0,49,53);let B=t?"#177780":o;w(v(-43,46,"#171023","#201629",B,d(B,"#ffdd69",.6)),0,0,43,48);for(let _=0;_<15;_++){let P=.32+_*.17;w("#ffe8a049",35*zo(P),39*Ia(P),1.6,3)}w("#180f22",0,-4,26,32),S("#fcffe7",-13*M,-15,21,19,.55),w("#fff8e5",-15*M,-15,c?6:9,c?6:9),w("#fff3d4",23*M,17,4,4),l.restore(),y(E,s?"M-96 17 C-57 -74 30 -63 89 -37 Q102 -32 117 -44 L106 -24 L119 -30 L84 -1 L96 -21 C42 -55 -51 -57 -96 17":"M-96 17 C-56 -72 26 -68 110 -35 L87 -7 L95 -22 Q-19 -78 -96 17"),y("#532034","M-52 32 Q38 61 93 -13 Q48 60 -52 32"),y(p+"b5","M-81 -24 Q-31 -86 55 -66 Q-27 -81 -81 -24")}l.restore(),l.save(),l.scale(M,1),l.translate(171,444+(M>0&&t?-14:0)+7*Ia(h+3*M)),l.rotate(c?.18:t?.036:r?.12:.055*zo(h)),l.scale(c?.842:.99,c?.74:s?.89:1.53),y(x,"M-110 -2 Q-102 -12 -94 -13 C-23 -34 35 -46 113 9 C29 -25 2 -8 -87 6 L-99 3 L-106 5Z"),r&&(y(p+"aa","M84 141 Q119 132 129 112 Q119 139 84 141"),y(p+"99","M-89 168 Q-29 191 6 172 Q-24 196 -89 168")),l.restore()}if(S("#c3342d",0,709,86,49,.35),S("#ffebbe",-8,696,28,15,.63),y(p+"cf","M-49 723 Q-37 715 -15 733 Q-43 728 -49 723 M14 733 Q46 713 49 725 L35 723 Z"),S("#712234",0,749,43,21,.22),l.save(),l.translate(1,838+h%3*5),l.scale(s?.96:1.13,1),l.rotate(t?-.061:h%2?.038:-.022),c&&(l.rotate(-.064),l.scale(.91,1.21)),t||!c&&h%3===1?(y(g,"M-129 -26 Q-79 -15 -8 -13 Q33 -22 121 -28 Q-8 79 -129 -26"),y("#60172a","M-132 -31 Q-63 -3 127 -31 Q4 46 -132 -31"),y("#fff4dc","M-94 -16 Q-39 -4 91 -20 Q4 24 -94 -16")):(y(g,"M-105 -12 Q-31 -19 -2 -13 Q27 -22 110 -18 Q17 6 -105 -12"),y(g,"M-84 0 Q0 48 79 -6 Q6 15 -84 0"),y("#622131","M-112 -18 Q-53 8 0 -1 Q21 4 117 -23 Q26 24 -112 -18")),S("#ffdeab",6,21,43,7,.53),S(p,-114,-20,14,15,.46),S(p,112,-24,14,15,.45),l.restore(),!s&&!a&&(r||i.job==="gardener"||h%3===2)){let M=d(n,"#2a1320",.46);if(y(M+"bb","M-420 534 Q-333 609 -302 709 Q-250 824 -164 843 Q-116 865 -75 916 L-29 927 L-24 909 L25 910 L36 925 Q151 882 166 840 Q301 760 314 669 L434 491 L480 1080 L-500 1080Z"),r||h%2||i.job==="gardener")for(let E of[-1,1])l.save(),l.scale(E,1),y(M,"M2 791 Q79 759 169 862 Q100 817 39 815 Q23 811 2 791"),l.restore()}}let b=new Ni(f);return b.colorSpace=Rn,b.anisotropy=4,b}function Ed(i,t){let{female:e,hero:n,skin:s,elder:r,seed:a}=t,o=!n&&e&&(t.job==="trader"||a%3===0),h=(o?1.025:e?.976:1.052)*(1+.013*(a%5-2)),c=o?.043:e?0:r?.053:.044,f=[[4,.016,.046,-.09],[35,.19,.164,-.219],[103,.302,.27,-.365],[193,.378,.365,-.454],[329,.414,.41,-.483],[453,.407,.42,-.483],[511,.403,.414,-.474],[554,.397,.408,-.46],[601,.39,.408,-.444],[648,.383,.415,-.417],[680,.376,.415,-.382],[705,.37,.413,-.359],[720,.365,.412,-.342],[742,.355,.409,-.303],[768,.349,.406,-.263],[804,.335,.404,-.218],[842,.31+c*.3,.399,-.183],[891,.276+c*.5,.387,-.111],[938,.226+c*.81,.369,-.042],[984,.164+c,.352,.062],[1023,.082+c,.32,.16],[1041,.002,.253,.25]];i.part("face","head");let u=n?72:t.plain?26:40,l=([d,p,g,x],m)=>{let y=2*ml*(m/u-.5),S=Math.sign(y)*ml*(Th(y)/ml)**1.34,v=h*p*Ia(S),w=6.28-.001*d+(o?265e-6*M6(0,d-854):0),b=(C,M,E,L)=>b6(-(((Th(v)-C)/E)**2+((d-M)/L)**2)),T=(g+x)*.5+(g-x)*.5*zo(S);return zo(S)>0&&(T+=(o?.04:.02)*b(.205,647,.121,87)-.014*b(.161,551,.09,63)+.012*b(.127,468,.116,50)+.018*b(0,832,.117,55),T+=(o?.049:e?.064:.078)*b(0,696,.061,54)+.047*b(0,604,.043,126)+.018*b(.047,713,.021,25),T-=.008*b(0,903,.088,23)),[v,w,T,.5+(zo(S)>0?v:v<0?-.472:.472),1-d/1080]};for(let d=1;d<f.length;d++)for(let p=0;p<u;p++){let g=(x,m)=>l(f[x],m);i.quad(g(d-1,p),g(d,p),g(d,p+1),g(d-1,p+1),"#ffffff")}return w6(t)}var{PI:Nn,sin:Qt,cos:Me,abs:gl,sqrt:Gx,max:Ad,min:Wx,pow:xl}=Math,Ve=2*Nn,Os="#d88937",hr="#ffe09a";var Xr="#ae1636",Ah="#152547",Eh="#0c8289";function ns(i,t){return new Tt(i).multiplyScalar(t)}function Cd(i,t,e,n,s){let r=1-s;return i.map((a,o)=>r**3*a+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function Rd(i,t){let{hero:e,skin:n,hair:s,female:r,elder:a,seed:o,rugged:h,job:c,east:f}=t,u=["plume","grove","gem","moss","reef"].includes(t.kind),l=!e&&r&&(c==="trader"||o%3===0),d=(l?1.025:r?.976:1.052)*(1+.013*(o%5-2)),p=fr(s,"#190f22",.31),g=fr(s,a?"#fff4e0":"#f09a63",e?.16:.083),x=!u&&(c==="gardener"||c==="sailor"&&f),m=!x&&!u&&r&&!e&&(f||o%2===1),y=e||o%2?1:-1,S=_=>i.part(_,"head");function v(_,P,D,k){let O;for(let z=0;z<=P;z++){let U=z/P,A=[];for(let F=0;F<=_;F++){let N=F/_;if(A.push([D(N,U),k(N,U)]),O&&F){let I=[O[F-1],O[F],A[F],A[F-1]];i.quad(...I.map(R=>R[0]),I.map(R=>R[1]))}}O=A}}let w=(_,P,D,k,O,z,U,A=12,F=7)=>v(A,F,(N,I)=>[_+k*Qt(Nn*I)*Qt(Ve*N),P-O*Me(Nn*I),D+z*Qt(Nn*I)*Me(Ve*N)],(N,I)=>ns(U,.55+.65*I));function b(_,P,D,k=10,O=5){let z,U;for(let A=0;A<=k;A++){let F=A/k,N=new nt(..._(F)),I=typeof P=="function"?P(F):P,R=new nt(..._(F+1e-4)).sub(new nt(..._(F-1e-4))).normalize();U||(U=gl(R.y)<.93?new nt(0,1,0):new nt(1,0,0));let V=R.clone().cross(U).normalize();U=V.clone().cross(R).normalize();let W=Array.from({length:O},(j,Z)=>N.clone().addScaledVector(V,I*Me(Z*Ve/O)).addScaledVector(U,I*Qt(Z*Ve/O)).toArray());if(z)for(let j=0;j<O;j++){let Z=(j+1)%O;i.quad(z[j],W[j],W[Z],z[Z],D)}z=W}}function T(_,P,D,k,O,z,U=p,A=.54,F=0){let N=W=>Cd(_,P,D,k,W),I=e?10:6,R=e?12:t.plain?5:7,V=[];for(let W=0;W<=R;W++){let j=W/R,Z=new nt(...N(j+1e-4)).sub(new nt(...N(j-1e-4))).normalize(),J=new nt(...z).cross(Z).normalize().applyAxisAngle(Z,F*(j-.3)),G=Z.clone().cross(J).normalize(),H=O*(.71+.33*Qt(Nn*j))*xl(1-j**2,.87);V.push([new nt(...N(j)),J,G,H])}v(I,R,(W,j)=>{let[Z,J,G,H]=V[Math.round(j*R)];return Z.clone().addScaledVector(J,H*Qt(Ve*W)).addScaledVector(G,H*A*Me(Ve*W)).toArray()},(W,j)=>{let Z=Ad(0,Me(Ve*(W-.033))),J=xl(Ad(0,Me((j-.414-.095*Qt(Ve*W))*7)),12);return ns(fr(U,g,Z*(.088+.44*J+.17*xl(Qt(3*Nn*W),6))),(.72+.46*Z)*(.66+.4*Qt(j*Nn)))})}for(let _ of[-1,1]){S("skin");let P=_*.392*d;if(w(P,5.61,.012,.077,.126,.091,n,9,6),w(P+_*.036,5.614,.058,.037,.087,.053,fr(n,"#9c3938",.41),8,5),e||r||c==="sailor"){S("metal");let D=P+_*.048;w(D,5.518,.076,.037,.039,.043,hr,8,4),b(k=>[D+.053*Me(k*Ve),5.445+.082*Qt(k*Ve),.085+.025*Me(k*Ve)],.01,Os,12,4),w(D,5.345,.082,.032,.058,.032,e?Eh:Xr,7,4)}}S("hair"),v(e?40:24,10,(_,P)=>{let D=_*Ve,k=Me(D),O=1.77-.79*k+.14*Qt(3*D),z=.015+P*O;return[.477*d*Qt(D)*Qt(z),5.756+.581*Me(z),-.044+.55*Me(D)*Qt(z)]},(_,P)=>ns(p,.7+.46*Qt(P*Nn)+.15*Qt(28*Ve*_+4*P)));let M=e||r&&!m&&!x&&!u,E=e?17:t.plain?7:11;for(let _=0;_<E;_++){let P=1.266+(Ve-2.532)*_/(E-1),D=Qt(P),k=Me(P),O=Qt(4.24*_+o),z=M?.46+.113*O+.055*Me(P*3):m?.033:r?.094:-.176+.076*O,U=[.269*D,6.127,.263*k-.056],A=(r?.533:.48)*d;T(U,[A*D,5.765,.61*k-.036],[A*D+.042*O,5.47-z*.63,.556*k-.113],[(.371+z*.24*O)*D+.19*O*z,5.442-z,.53*k-.14-.216*z+.053*O],(e?.135:.154)*d,[D,0,k],_%4===1?s:p,.61,.41*O)}for(let _ of[-1,1]){let P=M?.173+_*.093:r?.12:0;T([_*.293,6.117,.209],[_*.47,5.91,.225],[_*.344,5.63,.238],[_*(.342+.034*y),5.567-P,.298],r?.096:.074,[_*.75,0,.68],s,.59,_*.59),r&&T([_*.398,5.937,.209],[_*.451,5.767,.143],[_*.394,5.59,.168],[_*.493,5.51-P,.265],.037,[_*.8,0,.6],p,.58,_*.7)}if(e){for(let _ of[-1,1])for(let P=0;P<5;P++){let D=_*(.365+.014*P),k=.056-.083*P;T([D,5.983,k],[D+_*.101,5.718,k-.031],[D+_*.025,5.263,k-.032],[D+_*(.13+.051*P),5.195+.053*Qt(P*2.51),k-.171],.067,[_,.06,.46],P===2?g:s,.67,_*.964)}for(let _=0;_<8;_++){S(_===6?"metal":"hair");let P=5.741-_*.082,D=-.41-.028*Qt(_*.8);w(D,P,.247,.043,.065,.043,_===6?hr:_%2?p:s,8,5)}S("metal"),w(-.394,5.084,.254,.035,.083,.031,Eh,9,5),S("hair")}let L=_=>[_[0]*y,_[1],_[2]];function B(_,P,D,k,O,z=p){T(...[_,P,D,k].map(L),O,[0,.18,1],z,.52,-.33*y)}if(l)for(let _=-5;_<=5;_++){let P=_*.207,D=Qt(P),k=Me(P),O=Qt(_*1.63);_===-3||_===2||T([.126*D,6.232,.127*k],[.43*D-.065,6.183,.522*k],[.482*D+.023,5.992,.48*k],[.449*D-.041,5.927-.09*D*D+.045*O,.435*k],_===3||_===-2?.135:.098,[D,.119,k],_%3?p:s,.618,.267*O)}else{let _=e?.005:x?.03:0;B([.136,6.18,.219],[.086,6.035,.482],[-.228,6.09,.55],[-.377,5.72+_,.259],.136,s),B([.11,6.153,.26],[.164,5.945,.484],[-.063,5.952,.524],[-.292,5.85+_,.336],.098),B([.172,6.137,.247],[.123,5.966,.427],[.31,5.992,.403],[.407,5.783+_,.18],.121,s),x||(B([.098,6.205,.126],[-.031,6.186,.423],[-.356,6.135,.421],[-.464,5.76,.085],.13),B([.084,6.146,.28],[.19,6.032,.477],[.155,5.975,.473],[.053,5.855,.434],.046,s))}if(m){w(-.044,6.348,-.309,.301,.286,.292,p,18,10);for(let _=0;_<7;_++){let P=_*Ve/7,D=Qt(P),k=Me(P);T([0,6.19,-.32],[.45*D,6.26,.45*k-.32],[.383*D,6.688,.383*k-.32],[0,6.592,-.29],.159,[D,0,k],_%2?s:p,.53,1.35)}S("silk"),w(-.006,6.204,-.314,.351,.086,.355,Xr,18,6),S("metal"),b(_=>[-.61+_*1.16,6.37-_*.244,-.29],.018,Os,2);for(let _=0;_<3;_++){let P=-.445+_*.06,D=6.143;b(k=>[P,D-k*(.284+.1*Qt(_*4)),.101],.006,hr,2,4),w(P,D-.29-.1*Qt(_*4),.101,.023,.048,.023,Os,6,4)}for(let _=0;_<3;_++){let P=-.355-.126*_,D=6.084+.142*_,k=.156-.123*_;S("silk");for(let O=0;O<5;O++){let z=O*Ve/5+_;w(P+.074*Me(z),D+.084*Qt(z),k,.069,.071,.042,_===1?"#ffcfb8":"#e13745",7,4)}S("metal"),w(P,D,k+.039,.046,.044,.045,hr,8,4)}}if(!r&&!t.youth&&(a||c==="gardener"||o%3===2)){S("hair");let _=fr(s,"#361926",.62);for(let P=-4;P<=4;P++){let D=P*.21,k=Qt(D),O=Me(D);T([.295*k,5.39,.355*O],[.31*k,5.34,.383*O],[.195*k,5.24,.347*O],[.21*k,5.181+.111*k*k+.012*Me(P*2),.218*O],.061,[k,0,O],_,.59,.21*P)}for(let P of[-1,1])T([P*.012,5.491,.407],[P*.051,5.505,.449],[P*.131,5.468,.413],[P*.165,5.427,.379],.034,[0,0,1],_,.56,.119*P)}if(x){S("suede");let _=(P,D)=>{let k=Ve*P,O=.012+.96*D;return[O*Qt(k),6.646-.68*D+.081*Me(k)*D+.012*Me(k*11)*D,O*Me(k)]};v(44,9,_,(P,D)=>ns(D<.16?Os:"#e6b358",.891+.135*Qt(18*Nn*P)+.21*Me(9*Nn*D)));for(let[P,D,k]of[[1,"#74351f",.023],[.953,"#ffe096",.012],[.57,"#843028",.036],[.52,Xr,.024]])b(O=>_(O,P),k,D,38,5)}if(!e&&!u&&!x&&!m&&(t.draped||h||c==="watch"||c==="sailor")){S("silk");let _=c==="watch"?Ah:h?"#803941":c==="sailor"?Xr:"#c3965c";v(24,9,(P,D)=>{let k=Ve*P,O=.513+.049*Qt(D*Nn)+.018*Me(22*D+k*2)-.479*D**5;return[Qt(k)*O,5.946+.524*D+.046*Qt(k*2)*(1-D),Me(k)*O*1.094-.036]},(P,D)=>ns(_,.765+.375*Qt(22*Ve*P/12+22*D)+.26*D)),S("metal"),w(0,6.031,.516,.094,.102,.036,Os,9,5),w(0,6.034,.543,.056,.076,.021,c==="watch"?Xr:Eh,8,4)}e&&S6(i,S,v,b,w)}function S6(i,t,e,n,s){let r=(f,u,l)=>[f,u-.104*f+.036*l,l],a=(f,u)=>{let l=Ve*f,d=.546+.029*Qt(u*Nn)-.074*u-.442*u**11;return r(d*Qt(l),6.008+.535*u,d*1.082*Me(l)-.046)};t("suede"),e(54,11,a,(f,u)=>ns(Ah,.57+.63*u+.135*Qt(6*Ve*f))),t("silk"),e(54,5,(f,u)=>{let l=f*Ve,d=.558+.027*Qt(u*Nn);return r(d*Qt(l),5.983+.216*u+.02*Qt(l*3+2*u),1.109*d*Me(l)-.038)},(f,u)=>ns(Xr,.55+.39*u+.24*Qt(10*u+Qt(f*Ve*3))));let o=(f,u,l=0)=>{let d=f*Ve,p=.5+.5*Me(3*d),g=Me(d),x=(1-p)**1.22,m=.23+.54*x,y=.135+.375*x,S=.507+m*Qt(u*1.72)+.091*Qt(Nn*u),v=.541+y*Qt(u*1.76)+.088*Qt(Nn*u),w=.48+.201*g+.07*Qt(3*d);return r((S+l)*Qt(d),6.036-.164*Qt(u*Nn)+u*u*(p*w-.044)+l*.4,(v+l)*g-.048)};t("leather"),e(84,10,o,(f,u)=>ns(u<.24?"#481e2d":Ah,.58+.54*u+.24*Me(3*Ve*f))),t("metal");for(let[f,u,l]of[[1,.029,hr],[.945,.012,Os],[.91,.008,Os]])n(d=>o(d,f,.009),u,l,100,6);for(let f=0;f<68;f++){let u=f/68;if(Me(Ve*3*u)<-.45||gl(Qt(Ve*u))<.19)continue;let l=o(u,.864,.012);s(...l,.012,.016,.012,hr,5,3)}function h(f,u,l,d){t("metal"),s(f,u,l,.203*d,.212*d,.058*d,Os,22,8),s(f,u,l+.016*d,.187*d,.193*d,.056*d,"#0b4656",22,8);for(let p=0;p<8;p++){let g=p*Nn/4-.086,x=p%2?.131:.239,m=[f+d*x*Qt(g),u+d*x*Me(g),l+.083*d],y=[f,u,l+.124*d];for(let S of[-1,1]){let v=g+S*.671;i.tri(m,y,[f+d*.063*Qt(v),u+d*.063*Me(v),l+.078*d],S>0?hr:Os)}}s(f,u,l+.132*d,.049*d,.049*d,.031*d,Xr,10,7)}h(0,6.343,.67,.936);function c(f,u,l,d,p,g,x,m){let y=v=>Cd(f,u,l,d,v),S=(v,w)=>{let[b,T,C]=y(v),M=p*(.025+gl(Qt(Nn*v))**.62)*w;return[b+M*Me(m),T+M*Qt(m)+.04*w*w,C-.062*w*w+.027*Qt(8*v)]};t("silk");for(let v of[-1,1])for(let w=0;w<31;w++){let b=w/31,T=(w+1)/31,C=.998-.54*xl(gl(Me(w*2.1+v)),9),M=(L,B)=>S(L*(1-.106*B),v*B),E=fr(g,x,b**1.3);i.quad(M(b,0),M(T,0),M(T,1),M(b,C),[ns(E,1.25),E,ns(E,.74),ns(E,w%3?.89:.58)])}t("metal"),n(v=>{let w=S(v,0);return w[2]+=.01,w},v=>.018*(1-v)+.002,hr,24,5)}c([-.66,6.233,.245],[-.825,6.846,.28],[-1.125,6.98,.36],[-1.631,6.802,.064],.116,"#7b1343","#f64b3e",-.65),c([-.663,6.187,.238],[-.578,7.09,.081],[-1.02,7.43,.164],[-1.566,7.08,-.09],.188,"#074564","#3cdccc",-.86),h(-.66,6.248,.348,.63)}var{PI:T6,sin:ti,cos:Bs,abs:_l,max:Ch,min:Ld,acos:Pd,atan2:bl,hypot:La,floor:E6}=Math,A6=T6*2,Oo=i=>Ch(0,Ld(1,i));function ei(i,t,e){let n=Oo((e-i)/(t-i));return n*n*(3-2*n)}var Dd=.754,Id=Dd*(3.08-.296),Ud=1.341,Nd=(i,t,e,n)=>t==="stride"?i+(n?Id*Oo((i-.296)/2.784):Id):t==="reach"&&e?i-Ud*Oo((4.52-i)/1.47):i;function C6(i,t){if(t!=="reach"&&t!=="stride")return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let a=e.getY(r),o=s[r],h=o.startsWith("arm")||o.startsWith("hand"),c=o.startsWith("leg");e.setY(r,Nd(a,t,h,c));let f=t==="stride"&&c&&a>.296&&a<3.08?1+Dd:t==="reach"&&h&&a>3.05&&a<4.52?1+Ud/1.47:1;if(f!==1){let u=n.getX(r),l=n.getY(r)/f,d=n.getZ(r),p=1/(La(u,l,d)||1);n.setXYZ(r,u*p,l*p,d*p)}}}function R6(i,t){let e={},n=[];function s(c,f,u,l,d){let p=e[c]=new Dr;p.name=c;let g=c.startsWith("forearm")||c.startsWith("hand"),x=c.startsWith("shin")||c.startsWith("foot");return p.userData.anchor=new nt(u,Nd(l,t,g,x),d),p.position.copy(p.userData.anchor),f&&p.position.sub(f.userData.anchor),(f||i).add(p),p.userData.index=n.length,n.push(p),p}let r=s("hips",null,0,3.08,0),a=s("chest",r,0,3.48,0);s("head",a,0,5.21,0);let o=s("scarf",a,-.36,4.99,-.28);s("tip",o,-.95,4.62,-1.27);for(let c of[-1,1]){let f=c<0?"-":"+",u=s("thigh"+f,r,c*.335,3.08,0),l=s("shin"+f,u,c*.35,1.668,.07);s("foot"+f,l,c*.36,.296,0);let d=s("upper"+f,a,c*.755,4.765,0),p=s("forearm"+f,d,c*.951,3.853,-.06);s("hand"+f,p,c*1.035,3.05,.122)}i.updateMatrixWorld(!0);let h=new So(n);return i.bind(h),i.geometry.addEventListener("dispose",()=>h.dispose()),e}function P6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,a=new Uint16Array(4*r),o=new Float32Array(4*r),h=0;function c(f,u,l){a[h]=t[f].userData.index,o[h++]=1-l,l>0&&(a[h]=t[u].userData.index,o[h++]=l)}for(let f=0;f<r;f++){h=f*4;let u=s.getX(f),l=s.getY(f),d=s.getZ(f),p=u<0?"-":"+",g=n[f]||(l>5.19?"head":_l(u)>.761&&l>2.43?"arm"+p:l<2.96?"leg"+p:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",ei(4.96,5.39,l));break;case"torso":c("hips","chest",ei(3.19,4.01,l));break;case"scarf":d>-.93?c("chest","scarf",ei(-.29,-.93,d)):c("scarf","tip",ei(-.95,-1.97,d));break;case"arm-":case"arm+":{let x=g[3];if(l>4.35){let m=ei(.492,.81,_l(u))*ei(5.1,4.58,l);c("chest","upper"+x,Ch(m,ei(4.78,4.4,l)))}else l>3.45?c("upper"+x,"forearm"+x,ei(4.12,3.59,l)):c("forearm"+x,"hand"+x,ei(3.19,2.945,l));break}case"leg-":case"leg+":{let x=g[3];l>2.19?c("hips","thigh"+x,ei(3.25,2.72,l)):l>.82?c("thigh"+x,"shin"+x,ei(1.95,1.386,l)):c("shin"+x,"foot"+x,ei(.52,.214,l));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||p),ei(3.17,2.55,l));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new nr(a,4)),i.setAttribute("skinWeight",new ee(o,4)),C6(i,e),delete i.userData.bones}var I6=[[0,1.265,0,-.212,-4.96],[.119,.675,0,0,-4.96],[.424,-.838,0,0,-4.96],[.553,-1.478,0,.586,-4.96],[.626,-1.587,.138,.735,1.28],[.748,-.634,.251,.506,12],[.86,.673,.155,-.029,8.9],[.968,1.323,.078,-.248,0],[1,1.265,0,-.212,-4.96]],L6=[[0,1.126,0,-.126,-19.3],[.054,.084,0,0,-19.3],[.104,-.881,0,.158,-19.3],[.14,-1.576,0,.57,-19.3],[.206,-2.315,.657,.937,0],[.31,-2.254,.976,1.26,5.85],[.46,-.912,.82,.88,9.62],[.62,.675,.579,.326,6.18],[.764,1.371,.462,-.181,2.8],[.927,1.616,.181,-.254,0],[.972,1.501,.098,-.235,-7.83],[1,1.126,0,-.126,-19.3]];function D6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],a=r[0]-s[0],o=(i-s[0])/a,h=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*h+o*(1-o)*a*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*h,e.pitch=s[3]+(r[3]-s[3])*h}var U6=new nt(1,0,0),N6=new nt(0,0,1),vl=new nt,k6=new ye,yl=new ye;function F6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:La(t.y,t.z),lowLen:La(e.y,e.z),highAngle:bl(t.z,-t.y),lowAngle:bl(-e.z,-e.y)}}function z6(i,t,e,n,s,r,a){let{upLen:o,lowLen:h,highAngle:c,lowAngle:f}=a,u=i["thigh"+t],l=i["shin"+t],d=i["foot"+t],p=n.pitch*s,g=.292*Bs(p)+(p>0?.452:-.184)*ti(p)+n.lift*s;vl.copy(u.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let x=e*(.36-r*s)-vl.x-.025*e,m=p>0?.452:-.184,y=vl.y-g,S=n.z*s-vl.z+.292*ti(p)+m*(1-Bs(p)),v=Ld(o+h-2e-4,La(x,y,S)),w=bl(x,y),b=bl(-S,La(x,y)),T=b-Pd((o*o+v*v-h*h)/(2*o*v))+c,C=b+Pd((h*h+v*v-o*o)/(2*h*v))-f;yl.setFromAxisAngle(N6,w).multiply(k6.setFromAxisAngle(U6,T)),u.quaternion.copy(i.hips.quaternion).invert().multiply(yl),l.rotation.x=C-T,yl.multiply(l.quaternion),d.rotation.set(p,e*(.119-.065*s),0,"YXZ"),d.quaternion.premultiply(yl.invert())}function kd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,a=n?.087:e.job==="trader"?.012:.067,o=new ie,h=new wo(i,t);o.add(h);let c=R6(h,e.kind),f=F6(c),u=e.kind==="reach",l=e.kind==="stride";P6(i,c,e.kind),i.computeBoundingSphere(),h.boundingSphere=i.boundingSphere.clone(),h.boundingSphere.radius+=1.42;let{hips:d,chest:p,head:g,scarf:x,tip:m}=c,y={},S=o.userData;S.bones=c,S.stepScale=l?1.42:1,S.ground=0,S.trade=e.job,S.stride={value:0},S.gesture={value:0};let v=0;S.blink={get value(){return v},set value(C){v=Oo(C),t.userData.lids&&(t.userData.lids.value=v),h.morphTargetInfluences&&(h.morphTargetInfluences[0]=v)}};let w=s%2?1:-1,b=n?0:s*1.413;function T(C,M,E){let L=M/A6,B=L-E6(L),_=1-E,P=ti(C*2.43+b),D=ti(C*.97+b),k=Bs(M+(n?1.354:-.068)),O=ti(M),z=E*ti(M+(n?1.14:.055)),U=n?.275+.125*Bs(M*2-.926):.171+.091*Bs(M*2-.511);d.position.set(.054*z+.037*_*w,d.userData.anchor.y-.024*_-U*E*(l?1.24:1),0),d.rotation.set(0,(n?.15:.115)*E*k,.038*z+.019*_*w,"YXZ"),p.rotation.set((n?.158:.032)*E+(r?.07:0)+.012*P,-(n?.393:.318)*E*k+_*(.092*w+.031*D),-.072*z-.024*_*w,"YXZ"),g.rotation.set(-(n?.126:.03)*E-.014*P+.023*Bs(C*1.27+b),(n?.174:.156)*E*k+_*(.121*D-.052*w),.032*z+.025*_*ti(C*1.6+b),"YXZ");let A=(n?M:C*6)+b;x.rotation.set(.047*ti(C*2.2+b)+E*(.224+.068*ti(A)),.066*Bs(C*2.81)+E*.14*O,-.072*ti(C*2.52)),m.rotation.set(.119*ti(C*2.6-.82)+E*.226*ti(A-.93),.077*ti(C*2.33-.83)+E*.15*Bs(A),.061*D);for(let F of[-1,1]){let N=F<0?"-":"+";D6(F<0?B:(B+.5)%1,n?L6:I6,y),l&&(y.z*=S.stepScale,y.lift*=1.32),z6(c,N,F,y,E,a,f);let I=-F*E*Bs(M+(n?1.476:-.153))*(u?.672:1),R=F<0?Oo(S.gesture.value/2.5):0,V=R*(2-R)*(u?.836:1),W=n?.955:.278,j=(n?.817:.518)*I+(n?.346:.119)*E+.049*_,Z=n?.156*ei(.19,.84,I):0,J=u?Ch(e.job==="trader"?.061:.014,.021+.015*P+.03*E):.042+.031*P+.061*E;c["upper"+N].rotation.set(j*(1-V)-1.13*V,-F*(.06+.134*E),F*(J+.146*V+Z),"ZXY"),c["forearm"+N].rotation.set(-.047*_-W*E+.182*I-1.018*V,F*.04*_,F*(.016+.04*V),"XYZ"),c["hand"+N].rotation.set(.084+.052*I+.121*R,-F*.138,F*(.046*_+.139*R*ti(5.34*C+b)))}}return S.move=(C,M,E)=>{h.position.y=0,T(C,M,Oo(E/.48))},S.tick=(C,M,E=0)=>{h.position.y=M?-.19*_l(ti(E)):0,S.blink.value=ei(.101,.009,_l((C+b)%4.117-3.672)),T(C,E,M?1:0)},T(0,0,0),{group:o,legs:[new ie,new ie],arms:[new ie,new ie]}}function Fd(){return Rh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#f1a574",hair:"#492035",iris:"#1b9182",female:!0,rich:!0,look:3,quality:"ultra"})}function Rh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:a,job:o,female:h}=i,c=Md();Td(c,i),bd(c,i);let f=Ed(c,i);Rd(c,i),_d(c,i);let u=c.finish(),l=kd(u,wd(f),i),d=l.group;if(d.userData.trade=o,!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:h?.949+.019*(r%3):1.012+.021*(r%4),g=a==="broad"?1.47:a==="slender"?.83:a==="dwarf"?1.29:h?.928:o==="gardener"?1.14:o==="watch"?1.17:1+.036*(r%5),x=a==="giant"?2.11:a==="dwarf"?.72:1;d.scale.set(g,1,Math.sqrt(g)).multiplyScalar(p*x),d.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:1)}return l}var zd=[[214,147,84,214,145,91,257,134,76,258,138,64,168,149,87,168,147,94,123,147,84,123,145,91,129,167,72,79,138,64,80,134,76,92,163,53,89,193,53,127,194,75,168,169,76,168,195,79,208,167,72,210,194,75,245,163,52,248,193,53,265,160,23,271,192,22,267,158,-10,272,190,-12,265,156,-43,272,189,-46,244,155,-74,247,188,-79,210,154,-95,212,188,-101,168,154,-102,168,188,-109,127,154,-95,125,188,-101,93,155,-74,90,188,-79,72,156,-43,65,189,-47,69,158,-10,65,190,-12,72,160,23,66,192,22,61,129,31,62,119,49,63,114,63,58,92,31,59,87,49,61,128,-9,63,127,-48,58,90,-11,72,66,23,72,61,42,79,46,40,82,54,22,73,57,-11,63,68,-11,69,58,-47,58,90,-49,85,127,-84,123,127,-106,168,127,-112,214,127,-106,252,127,-84,274,127,-48,276,128,-9,276,129,31,275,119,48,274,114,63,278,87,49,279,92,31,279,90,-11,279,90,-49,258,90,-92,215,90,-118,168,90,-123,215,73,-121,257,72,-92,277,70,-48,273,68,-11,265,66,23,265,61,42,255,54,22,258,46,40,264,57,-11,268,58,-47,251,60,-89,212,62,-116,168,73,-125,168,62,-120,122,73,-121,124,62,-116,79,72,-92,86,60,-89,60,70,-48,79,90,-92,122,90,-118,270,98,119,270,95,132,277,70,123,277,73,106,253,119,132,253,116,142,212,129,147,212,127,154,210,125,183,250,115,177,268,95,174,246,118,212,208,125,210,168,127,210,168,127,184,168,129,156,168,131,149,129,125,210,127,125,183,125,127,154,125,129,147,84,119,132,84,116,142,67,98,119,87,115,177,91,118,212,107,120,236,135,124,235,101,111,245,75,102,215,69,95,174,67,95,132,60,73,106,60,70,123,68,46,98,59,72,170,65,82,218,96,94,254,134,117,253,168,125,235,202,124,235,168,118,254,132,103,268,95,65,261,64,49,221,60,41,168,65,41,118,71,28,118,72,32,96,67,27,168,72,36,221,101,47,255,131,72,278,132,52,268,168,104,270,168,73,281,168,53,270,206,72,278,205,52,268,205,103,268,203,117,253,230,120,236,236,111,245,241,94,254,242,65,261,236,47,255,265,36,221,273,49,221,270,27,168,272,82,218,262,102,215,278,72,170,277,41,168,266,28,118,272,41,118,269,46,98,265,32,96,124,24,22,81,24,21,85,1,15,129,1,16,168,24,22,168,1,16,213,24,22,208,1,16,255,24,21,252,1,15,82,24,-93,121,24,-122,125,1,-116,89,1,-89,168,1,-121,168,24,-127,212,1,-116,216,24,-122,248,1,-89,255,24,-93,264,1,-49,272,24,-50,261,1,-13,267,24,-10,271,50,-12,274,52,-51,256,55,-92,216,56,-121,168,57,-128,121,56,-121,81,55,-92,62,52,-51,65,24,-50,72,1,-49,70,24,-10,76,1,-13,66,50,-12,77,47,23,82,19,39,259,47,23,254,19,39,275,305,5,276,302,-35,260,301,-40,267,305,-2,275,309,45,260,308,36,251,312,79,238,310,68,212,314,102,206,312,89,168,315,107,168,313,96,125,314,102,131,312,89,86,312,79,99,310,68,62,309,45,77,308,36,62,305,5,70,305,-2,61,302,-35,77,301,-40,86,298,-71,99,299,-71,123,296,-94,131,297,-93,168,294,-107,169,296,-100,214,296,-94,206,297,-93,251,298,-71,238,299,-71,291,194,-3,291,193,-46,289,284,-43,289,287,1,261,281,-83,262,193,-88,220,279,-108,220,193,-116,168,192,-126,168,278,-122,117,193,-116,117,279,-108,75,193,-88,76,281,-83,46,193,-47,48,284,-43,46,194,-3,48,287,1,49,290,45,47,195,41,74,196,81,76,293,84,119,295,110,120,197,108,168,295,115,168,197,114,217,197,108,218,295,110,261,293,84,263,196,81,290,195,41,288,290,45,51,187,-43,51,187,-4,79,186,-80,119,187,-105,168,186,-114,218,187,-104,258,186,-80,286,187,-42,286,187,-4,285,188,35,259,189,71,215,189,95,168,190,100,122,189,95,78,188,71,52,188,35,131,1,-78,126,1,-44,168,1,-77,205,1,-78,211,1,-44,168,1,-44,126,1,-11,168,1,-10,211,1,-11,279,22,169,274,24,118,272,30,222,244,39,261,208,44,277,168,44,279,129,44,277,93,39,261,65,30,222,58,22,169,62,24,118,168,5,97,218,5,97,219,0,122,265,0,123,259,6,96,268,2,173,220,2,172,262,8,223,168,0,122,119,5,97,118,0,122,77,6,96,71,0,123,117,2,172,69,2,173,168,2,172,218,8,221,239,16,257,210,18,264,168,18,267,168,8,221,119,8,221,75,8,223,97,16,257,127,18,264,214,18,41,168,18,41,123,18,41,49,74,100,58,46,91,62,34,89,56,102,114,78,127,128,123,138,143,168,141,145,61,57,47,49,85,56,68,45,46,121,151,99,168,154,102,216,151,99,263,138,84,120,-2,88,73,2,87,168,-2,89,217,-2,88,264,2,87,54,114,70,74,138,84,215,8,45,168,8,45,122,8,45,76,13,44,284,114,70,288,85,56,281,102,114,287,74,100,259,127,128,215,138,143,269,45,46,260,13,44,276,57,47,275,34,89,279,46,91,250,417,81,273,417,44,273,461,44,250,373,81,275,461,0,274,417,0,273,373,44,242,329,73,208,329,96,213,373,104,213,417,104,250,461,81,250,507,42,252,507,0,214,529,45,240,497,71,211,507,81,213,461,104,168,417,104,168,373,104,168,329,104,265,329,39,274,373,0,273,329,-1,265,329,-41,273,373,-44,273,417,-44,273,461,-44,250,507,-42,215,529,0,168,529,0,168,529,45,168,507,81,168,461,104,124,417,104,124,373,104,128,329,96,94,329,73,88,373,81,72,329,39,64,329,-1,65,373,44,88,417,81,124,461,104,127,507,81,124,529,45,123,529,0,124,529,-45,168,529,-45,214,529,-45,211,507,-81,240,497,-71,250,461,-81,250,417,-81,213,461,-104,168,507,-81,127,507,-81,168,461,-104,214,417,-106,250,373,-81,243,329,-75,209,329,-97,215,373,-107,168,417,-108,124,461,-104,98,497,-71,88,507,-42,88,461,-81,123,417,-106,168,373,-108,169,329,-106,129,329,-98,95,329,-75,72,329,-41,63,373,0,65,373,-44,88,373,-81,122,373,-107,88,417,-81,65,417,-44,63,417,0,65,417,44,88,461,81,64,461,44,63,461,0,64,461,-44,86,507,0,88,507,42,98,497,71],[0,1,2,0,2,3,1,0,4,1,4,5,5,4,6,5,6,7,6,4,8,6,8,9,6,9,7,7,9,10,9,8,11,11,8,12,12,8,13,13,8,14,14,8,4,13,14,15,14,4,16,14,16,15,16,4,0,15,16,17,16,0,18,16,18,17,17,18,19,19,18,20,19,20,21,21,20,22,21,22,23,23,22,24,23,24,25,25,24,26,25,26,27,27,26,28,27,28,29,29,28,30,29,30,31,31,30,32,31,32,33,33,32,34,33,34,35,35,34,36,35,36,37,37,36,38,37,38,39,39,38,40,39,40,41,41,40,11,41,11,12,11,40,42,42,40,38,11,42,9,9,42,43,9,43,10,10,43,44,44,43,45,45,43,42,44,45,46,45,42,47,47,42,38,47,38,36,47,36,48,48,36,34,47,48,49,47,49,45,45,49,50,45,50,46,46,50,51,51,50,52,52,50,53,53,50,54,54,50,55,55,50,49,54,55,56,55,49,57,57,49,48,57,48,58,58,48,34,58,34,59,59,34,32,59,32,30,59,30,60,60,30,28,60,28,61,61,28,62,62,28,26,62,26,24,62,24,63,63,24,22,63,22,64,64,22,20,64,20,65,65,20,3,3,20,18,3,18,0,65,3,66,66,3,67,67,3,2,66,67,68,66,68,69,66,69,65,65,69,70,65,70,64,64,70,71,64,71,63,63,71,72,63,72,62,62,72,73,62,73,61,61,73,60,60,73,74,74,73,75,75,73,72,75,72,76,76,72,71,76,71,77,77,71,78,78,71,70,78,70,79,79,70,69,79,69,80,80,69,68,79,80,81,79,81,78,81,80,82,78,81,83,78,83,77,77,83,84,77,84,76,76,84,85,76,85,75,75,85,86,75,86,87,87,86,88,75,87,74,87,88,89,89,88,90,89,90,91,91,90,92,91,92,93,93,92,56,93,56,55,93,55,57,93,57,94,93,94,91,94,57,58,94,58,59,94,59,95,94,95,91,91,95,89,89,95,87,87,95,74,74,95,60,60,95,59,96,97,98,96,98,99,97,96,100,97,100,101,101,100,102,101,102,103,101,103,104,101,104,105,101,105,97,97,105,106,97,106,98,106,105,107,107,105,108,108,105,104,108,104,109,109,104,110,110,104,103,110,103,111,111,103,112,112,103,102,109,110,113,113,110,114,114,110,111,114,111,115,115,111,116,116,111,112,115,116,117,115,117,118,118,117,119,115,118,120,115,120,114,114,120,121,114,121,113,113,121,122,113,122,123,113,123,109,123,122,124,124,122,121,124,121,125,125,121,120,125,120,126,126,120,118,126,118,127,127,118,119,127,119,128,127,128,129,129,128,130,127,129,131,127,131,126,126,131,132,126,132,125,125,132,133,125,133,124,124,133,134,124,134,123,123,134,135,123,135,109,109,135,108,108,135,136,108,136,107,136,135,137,137,135,134,137,134,138,138,134,133,138,133,139,139,133,132,139,132,140,140,132,131,140,131,141,141,131,129,141,129,142,142,129,130,142,130,143,143,130,144,142,143,145,142,145,141,141,145,146,141,146,140,140,146,147,140,147,139,139,147,148,139,148,138,148,147,149,138,148,150,138,150,137,150,148,151,151,148,149,151,149,152,151,152,153,153,152,154,151,153,155,151,155,150,150,155,156,150,156,137,137,156,136,136,156,157,136,157,107,157,156,158,158,156,155,158,155,159,159,155,153,159,153,160,160,153,154,160,154,161,160,161,162,160,162,163,160,163,159,163,162,164,159,163,165,159,165,158,158,165,166,158,166,157,157,166,107,107,166,106,106,166,167,167,166,165,106,167,98,167,165,168,168,165,163,168,163,164,168,164,169,168,169,170,168,170,167,167,170,98,98,170,99,99,170,171,171,170,172,172,170,169,173,174,175,173,175,176,173,176,177,177,176,178,177,178,179,179,178,180,179,180,181,181,180,182,183,184,185,183,185,186,185,184,187,187,184,188,187,188,189,189,188,190,189,190,191,191,190,192,191,192,193,193,192,194,193,194,195,195,194,196,195,196,182,182,196,181,181,196,197,197,196,198,198,196,194,198,194,199,199,194,192,199,192,200,200,192,190,200,190,201,201,190,188,201,188,202,202,188,184,202,184,203,203,184,183,203,183,204,204,183,205,205,183,186,205,186,206,205,206,207,207,206,208,205,207,209,205,209,204,209,207,210,210,207,174,174,207,208,174,208,175,210,174,211,210,211,52,53,210,52,210,53,209,209,53,54,209,54,204,204,54,56,204,56,203,203,56,92,203,92,202,202,92,90,202,90,201,201,90,88,201,88,200,200,88,86,200,86,199,199,86,85,199,85,198,198,85,84,198,84,197,197,84,83,197,83,212,212,83,81,212,81,82,181,197,212,181,212,82,181,82,213,214,215,216,214,216,217,214,217,218,218,217,219,218,219,220,220,219,221,220,221,222,222,221,223,222,223,224,224,223,225,224,225,226,226,225,227,226,227,228,228,227,229,228,229,230,230,229,231,230,231,232,232,231,233,232,233,234,234,233,235,234,235,236,236,235,237,236,237,238,238,237,239,238,239,240,240,239,241,240,241,242,242,241,243,242,243,244,244,243,245,244,245,215,215,245,216,246,247,248,246,248,249,248,247,250,250,247,251,250,251,252,252,251,253,252,253,254,252,254,255,255,254,256,255,256,257,257,256,258,257,258,259,259,258,260,259,260,261,261,260,262,261,262,263,263,262,264,264,262,265,264,265,266,264,266,267,267,266,268,268,266,269,268,269,270,270,269,271,270,271,272,270,272,273,273,272,274,274,272,275,274,275,276,274,276,277,277,276,249,249,276,246,242,252,255,242,255,240,252,242,244,252,244,250,250,244,248,248,244,215,248,215,249,249,215,214,249,214,277,277,214,218,277,218,220,277,220,274,274,220,273,273,220,222,273,222,224,273,224,270,270,224,268,268,224,226,268,226,267,267,226,228,267,228,230,267,230,264,264,230,263,263,230,232,263,232,234,263,234,261,261,234,236,261,236,259,259,236,257,257,236,238,257,238,240,257,240,255,278,260,258,260,278,279,278,258,280,280,258,256,280,256,281,281,256,254,281,254,282,282,254,253,282,253,283,283,253,251,283,251,284,284,251,247,284,247,285,285,247,246,285,246,286,286,246,276,286,276,287,287,276,275,287,275,288,288,275,272,288,272,289,289,272,271,289,271,290,290,271,269,290,269,291,291,269,266,291,266,292,292,266,265,292,265,293,293,265,262,293,262,279,279,262,260,290,291,15,15,291,13,13,291,292,13,292,12,12,292,293,12,293,41,41,293,279,41,279,39,39,279,278,39,278,37,37,278,280,37,280,35,35,280,281,35,281,33,33,281,282,33,282,31,31,282,283,31,283,29,29,283,284,29,284,27,27,284,285,27,285,25,25,285,286,25,286,23,23,286,287,23,287,21,21,287,288,21,288,19,19,288,289,19,289,17,17,289,290,17,290,15,294,186,185,294,185,187,186,294,295,186,295,206,295,294,296,296,294,187,296,187,189,296,189,297,297,189,191,297,191,193,297,193,298,298,193,195,297,298,299,297,299,296,296,299,295,295,299,300,295,300,206,206,300,208,208,300,176,208,176,175,176,300,301,301,300,299,301,299,298,301,298,302,302,298,195,302,195,182,302,182,180,302,180,178,302,178,301,301,178,176,169,164,303,169,303,304,169,304,172,303,164,305,305,164,162,305,162,306,306,162,161,306,161,307,307,161,154,307,154,308,308,154,152,308,152,309,309,152,149,309,149,310,310,149,147,310,147,311,311,147,146,311,146,312,312,146,145,312,145,313,313,145,143,313,143,144,314,315,316,316,315,317,317,315,318,316,317,319,316,319,320,320,319,321,316,320,322,316,322,314,314,322,323,323,322,324,323,324,325,325,324,326,326,324,327,326,327,328,327,324,329,329,324,322,329,322,320,329,320,330,330,320,321,330,321,331,330,331,332,330,332,333,330,333,334,330,334,329,329,334,327,327,334,335,327,335,328,328,335,336,336,335,337,337,335,338,338,335,334,338,334,333,179,181,213,179,213,339,177,179,339,177,339,340,173,177,340,173,340,341,173,341,174,174,341,211,144,325,326,144,326,313,313,326,328,313,328,312,312,328,336,312,336,311,311,336,337,311,337,310,310,337,309,309,337,338,309,338,308,308,338,333,308,333,307,307,333,332,307,332,306,306,332,331,306,331,321,306,321,305,305,321,319,305,319,303,303,319,317,303,317,304,304,317,318,304,318,172,130,128,342,130,342,343,130,343,144,144,343,344,342,128,345,345,128,119,345,119,346,346,119,117,346,117,347,347,117,116,347,116,348,348,116,112,46,51,349,46,349,350,349,51,351,351,51,52,5,7,352,5,352,353,5,353,1,1,353,354,1,354,2,2,354,355,314,323,356,356,323,357,357,323,325,314,356,358,314,358,315,315,358,359,315,359,318,318,359,360,10,44,361,10,361,362,361,44,350,350,44,46,340,339,363,340,363,364,341,340,364,341,364,365,341,365,211,211,365,366,68,67,367,68,367,368,367,67,355,355,67,2,100,96,369,369,96,370,370,96,99,100,369,371,100,371,102,102,371,372,112,372,348,372,112,102,213,82,373,213,373,374,360,359,363,360,363,374,364,363,359,364,359,358,364,358,365,365,358,356,365,356,366,366,356,357,339,213,374,339,374,363,357,344,351,357,351,366,82,80,375,82,375,373,375,80,368,368,80,68,376,360,374,376,374,373,377,376,373,377,373,375,377,375,370,370,375,368,172,318,360,172,360,376,371,369,367,371,367,355,367,369,368,368,369,370,372,371,355,372,355,354,372,354,348,348,354,353,347,348,353,347,353,352,346,347,352,346,352,362,345,346,362,345,362,361,345,361,342,342,361,350,343,342,350,343,350,349,343,349,344,344,349,351,325,144,344,325,344,357,52,211,366,52,366,351,7,10,362,7,362,352,171,172,376,171,376,377,171,377,99,99,377,370,378,379,380,379,378,381,380,379,382,382,379,383,383,379,384,384,379,381,384,381,385,385,381,386,386,381,387,387,381,378,387,378,388,388,378,389,389,378,380,389,380,390,390,380,391,391,380,382,390,391,392,390,392,393,390,393,389,393,392,394,393,394,389,389,394,395,389,395,388,388,395,396,388,396,397,388,397,387,387,397,398,387,398,386,386,398,225,386,225,223,386,223,385,385,223,221,385,221,399,385,399,384,399,221,219,384,399,400,384,400,383,400,399,401,401,399,219,401,219,217,401,217,402,402,217,216,401,402,403,401,403,400,400,403,404,400,404,383,383,404,405,383,405,382,382,405,406,382,406,391,391,406,407,391,407,392,392,407,408,392,408,409,392,409,394,394,409,410,394,410,411,394,411,395,395,411,396,396,411,412,396,412,413,396,413,397,397,413,414,397,414,398,398,414,227,398,227,225,227,414,229,229,414,415,415,414,413,229,415,231,415,413,416,416,413,412,415,416,417,415,417,231,231,417,233,233,417,418,233,418,235,418,417,419,419,417,416,419,416,420,420,416,412,420,412,421,421,412,411,421,411,410,421,410,422,422,410,423,423,410,409,423,409,424,424,409,408,424,408,425,425,408,426,426,408,407,426,407,427,427,407,406,426,427,428,428,427,406,428,406,429,429,406,405,429,405,430,429,430,428,430,405,404,430,404,431,431,404,403,430,431,432,430,432,428,428,432,433,428,433,426,426,433,425,425,433,434,434,433,435,435,433,432,435,432,436,436,432,431,436,431,437,437,431,403,437,403,402,437,402,438,438,402,216,438,216,245,438,245,439,439,245,243,438,439,440,438,440,437,437,440,436,436,440,441,436,441,435,435,441,442,435,442,434,434,442,443,434,443,425,425,443,444,425,444,424,444,443,445,445,443,442,445,442,446,446,442,441,446,441,447,447,441,440,447,440,448,448,440,439,448,439,243,448,243,241,448,241,239,448,239,449,449,239,450,450,239,237,450,237,451,451,237,235,451,235,418,451,418,452,452,418,419,451,452,453,451,453,450,450,453,454,450,454,449,449,454,455,449,455,448,448,455,447,447,455,446,446,455,456,456,455,454,446,456,445,456,454,457,457,454,453,457,453,458,458,453,452,458,452,459,459,452,419,459,419,420,459,420,460,460,420,421,459,460,461,459,461,458,458,461,462,458,462,457,457,462,463,457,463,456,456,463,445,445,463,444,444,463,464,464,463,462,444,464,424,424,464,423,423,464,465,465,464,462,465,462,461,465,461,460,465,460,466,466,460,421,466,421,422,466,422,465,465,422,423]],Od=[[-1209,4796,451,-1215,4848,423,-1190,4811,447,-1237,4859,409,-1246,4844,426,-1232,4793,465,-1166,4724,517,-1192,4713,544,-1147,4757,501,-1233,4504,1648,-1264,4618,1678,-1200,4535,1647,-1232,4638,1676,-1248,4700,1694,-1274,4714,1700,-1285,4676,1708,-1284,4597,1696,-1252,4473,1667,-1171,4544,1671,-1201,4635,1721,-1159,4532,1701,-1208,4643,1695,-1236,4725,1710,-1226,4698,1725,-1241,4463,1696,-1277,4590,1721,-1285,4698,1729,-1252,4595,1740,-1264,4674,1739,-1212,4473,1719,-1247,4710,1739,-1266,4743,1723,-1111,4475,1630,-1022,4408,1614,-1046,4426,1580,-1094,4460,1663,-1145,4462,1601,-1082,4409,1546,-1194,4376,1615,-1095,4286,1585,-1176,4362,1648,-1118,4303,1550,-1143,4376,1677,-1059,4304,1619,-1031,4356,1628,-1110,4418,1680,-1179,4502,1719,-1221,4615,1738,-975,4256,1552,-878,4292,1553,-958,4313,1568,-875,4228,1509,-961,4368,1561,-885,4353,1530,-937,4363,1471,-990,4385,1527,-1023,4365,1490,-981,4358,1405,-1040,4307,1473,-1002,4303,1384,-1110,4357,1537,-1036,4251,1481,-968,4231,1381,-1178,4420,1598,-677,4308,1750,-777,4298,1636,-662,4263,1727,-762,4251,1613,-772,4357,1631,-673,4365,1746,-646,4397,1702,-740,4389,1588,-828,4377,1480,-706,4387,1541,-788,4375,1435,-615,4396,1655,-602,4355,1640,-692,4345,1527,-772,4332,1421,-699,4291,1540,-781,4276,1433,-607,4303,1653,-729,4254,1575,-633,4267,1688,-815,4237,1466,-1105,5212,742,-1104,5114,765,-1068,5129,767,-1140,5198,739,-1136,5266,713,-1154,5242,717,-1109,5265,707,-1077,5229,729,-1039,5146,753,-1042,5154,721,-1080,5239,698,-1117,5286,680,-1103,5239,673,-1126,5272,668,-1065,5153,695,-1095,5138,701,-1131,5224,678,-1156,5275,665,-1166,5248,685,-1154,5206,699,-1118,5121,723,-1174,5255,698,-1155,5288,682,-1037,4905,718,-1058,5020,713,-1001,4922,710,-1026,5036,705,-1084,5004,738,-1067,4889,747,-1088,4999,766,-1072,4885,778,-1121,5112,747,-1070,5004,785,-1053,4892,799,-1009,4910,801,-1031,5020,786,-999,5037,770,-972,4927,782,-1156,5197,722,-1106,4727,778,-1087,4799,784,-1119,4744,733,-1081,4807,752,-1066,4803,809,-1092,4711,835,-1034,4743,853,-1017,4821,813,-976,4840,794,-981,4757,825,-1048,4827,721,-1033,4793,692,-1084,4787,701,-1007,4845,714,-975,4930,741,-1001,5042,733,-992,4720,738,-1029,4738,669,-990,4784,751,-1035,4684,656,-1e3,4664,721,-971,4691,814,-981,4635,796,-1240,4875,436,-1217,4864,425,-1246,4882,406,-1218,4863,442,-1260,4869,420,-1253,4864,447,-1225,4845,488,-1248,4836,495,-1199,4843,472,-1163,4812,527,-1194,4810,557,-1219,4787,577,-1248,4812,484,-1214,4744,568,-1187,4829,455,-1147,4790,506,-1063,4642,658,-1112,4674,589,-1089,4715,577,-1142,4662,614,-1097,4632,675,-1104,4791,607,-1087,4760,584,-1140,4786,637,-1169,4753,656,-1165,4700,642,-1121,4674,704,-978,4849,750,-1062,4587,791,-1098,4658,751,-1072,4615,724,-1091,4630,816,-1018,4594,787,-1033,4623,715,-973,4577,903,-1002,4448,1037,-1015,4535,898,-958,4492,1032,-1062,4526,907,-1051,4438,1054,-962,4634,919,-984,4674,938,-968,4590,1063,-947,4550,1043,-1023,4583,1089,-1088,4628,958,-1072,4542,1102,-1039,4668,955,-1091,4569,934,-1078,4482,1084,-908,4440,1174,-928,4483,1192,-879,4394,1302,-861,4350,1288,-919,4382,1174,-871,4292,1296,-925,4394,1344,-1025,4439,1253,-979,4478,1227,-1007,4331,1217,-1031,4377,1243,-909,4251,1324,-961,4339,1191,-868,4226,1399,-831,4266,1367,-928,4212,1449,-839,4368,1369,-822,4324,1356,-883,4369,1413,-1008,4235,1515,-647,4233,2630,-594,4210,2557,-631,4268,2626,-614,4172,2559,-681,4349,2693,-700,4320,2697,-632,4301,2602,-674,4372,2668,-592,4249,2533,-456,4263,2406,-543,4258,2449,-455,4233,2444,-532,4235,2486,-613,4263,2499,-568,4252,2415,-643,4252,2472,-478,4264,2368,-615,4169,2423,-541,4150,2406,-599,4147,2462,-547,4179,2367,-646,4162,2528,-669,4178,2491,-570,4152,2499,-514,4149,2445,-517,4227,2355,-598,4214,2407,-665,4216,2470,-544,4191,2505,-480,4186,2457,-405,4802,1719,-405,4670,1724,-370,4671,1736,-437,4804,1711,-461,4892,1703,-447,4916,1706,-417,4896,1701,-374,4810,1712,-331,4673,1731,-449,4813,1686,-390,4669,1665,-410,4668,1692,-440,4827,1662,-469,4919,1670,-484,4936,1687,-312,4679,1713,-364,4828,1694,-428,4942,1684,-376,4842,1674,-425,4927,1673,-317,4682,1690,-472,4979,1684,-464,4963,1665,-310,4425,1785,-324,4542,1765,-337,4440,1813,-299,4537,1739,-300,4538,1707,-310,4423,1748,-349,4437,1723,-337,4543,1685,-351,4676,1669,-382,4551,1685,-396,4459,1720,-382,4465,1812,-368,4554,1770,-419,4483,1789,-404,4563,1754,-408,4839,1661,-376,4363,1968,-329,4363,1866,-355,4392,1878,-344,4322,1963,-329,4346,1833,-347,4274,1947,-390,4289,1867,-366,4354,1794,-411,4379,1769,-446,4307,1803,-462,4366,1782,-435,4410,1780,-422,4477,1750,-432,4429,1812,-465,4398,1816,-407,4560,1717,-418,4191,2002,-486,4254,1958,-456,4220,1934,-451,4224,2025,-536,4278,1895,-511,4240,1870,-494,4309,1964,-540,4333,1898,-462,4280,2033,-431,4329,2012,-463,4354,1936,-510,4373,1863,-421,4390,1892,-397,4419,1852,-422,4238,1908,-382,4211,1980,-479,4253,1839,-525,4303,1740,-550,4264,1771,-580,4257,1807,-522,4355,1730,-537,4393,1745,-598,4355,1830,-570,4389,1790,-598,4299,1831,-403,4262,2177,-447,4246,2111,-438,4216,2185,-415,4294,2098,-370,4310,2075,-355,4272,2161,-326,4231,2143,-342,4271,2056,-337,4212,2048,-311,4147,2134,-362,4162,2059,-348,4098,2128,-400,4145,2079,-390,4081,2168,-768,4432,2735,-803,4415,2743,-845,4489,2749,-856,4463,2750,-793,4474,2722,-737,4440,2708,-812,4381,2680,-722,4300,2668,-818,4393,2717,-736,4299,2631,-890,4467,2740,-856,4437,2706,-787,4395,2658,-757,4418,2655,-713,4359,2611,-731,4326,2611,-841,4454,2694,-799,4453,2683,-865,4491,2730,-796,4477,2703,-386,4256,2325,-383,4228,2280,-436,4228,2316,-326,4246,2280,-478,4185,2328,-429,4190,2293,-277,4173,2326,-297,4226,2296,-361,4246,2356,-365,4213,2388,-384,4106,2345,-401,4169,2401,-445,4139,2393,-330,4132,2363,-737,4434,2676,-690,4375,2636,-699,4260,2543,-683,4295,2543,-699,4226,2564,-655,4310,2569,-675,4218,2601,-476,4150,2361,-426,4148,2315,-274,4157,2232,-298,4218,2224,-328,4251,2227,-417,4144,2252,-391,4082,2264,-427,4153,2179,-424,4199,2245,-382,4240,2236,-376,4015,2290,-350,3941,2251,-365,3946,2323,-366,4009,2215,-352,4038,2356,-340,3965,2386,-271,3993,2401,-293,4069,2371,-241,4090,2337,-210,4011,2367,-325,4028,2174,-237,3978,2212,-297,3955,2208,-275,4058,2182,-203,4002,2285,-241,4082,2255,-435,4185,2101],[0,1,2,1,0,3,4,0,5,0,4,3,5,6,7,6,5,0,6,0,8,8,0,2,9,10,11,11,10,12,10,13,12,13,10,14,15,10,16,10,15,14,9,16,10,16,9,17,18,19,20,19,18,21,21,22,23,21,23,19,13,21,12,21,13,22,21,18,11,21,11,12,24,25,17,17,25,16,25,26,15,25,15,16,25,27,28,25,28,26,24,27,25,27,24,29,26,30,31,30,26,28,14,26,31,26,14,15,14,22,13,22,14,31,30,22,31,22,30,23,32,33,34,33,32,35,18,35,32,35,18,20,36,18,32,18,36,11,32,34,37,32,37,36,38,39,40,39,38,41,40,17,38,17,40,24,24,40,29,29,40,42,42,39,43,39,42,40,42,44,45,44,42,43,29,45,46,45,29,42,46,35,20,35,46,45,45,33,35,33,45,44,46,27,29,27,46,47,47,30,28,47,28,27,30,47,23,23,47,19,47,20,19,20,47,46,48,49,50,49,48,51,50,44,43,50,43,48,44,52,33,52,44,50,53,50,49,50,53,52,54,52,53,52,54,55,34,52,55,52,34,33,55,56,37,55,37,34,56,54,57,54,56,55,58,57,59,57,58,56,56,60,37,60,56,58,58,41,60,41,58,61,61,59,62,59,61,58,63,36,37,63,37,60,36,9,11,9,36,63,63,17,9,17,63,38,60,38,63,38,60,41,64,65,66,66,65,67,65,49,51,65,51,67,49,68,53,68,49,65,69,65,64,65,69,68,68,70,71,70,68,69,71,72,53,71,53,68,72,73,74,73,72,71,71,75,73,75,71,70,73,76,77,76,73,75,77,78,74,77,74,73,77,79,80,77,80,78,79,76,81,76,79,77,82,81,83,81,82,79,84,79,82,79,84,80,67,84,82,84,67,51,67,83,66,83,67,82,85,86,87,86,85,88,85,89,90,85,90,88,89,85,91,91,85,92,85,93,92,93,85,87,94,92,93,92,94,95,95,96,91,95,91,92,97,96,95,96,97,98,95,94,99,95,99,97,100,101,99,99,101,97,101,98,97,98,101,102,101,103,102,103,101,104,100,104,101,104,100,105,106,89,107,89,106,90,107,103,106,103,107,102,107,96,98,107,98,102,96,89,91,89,96,107,108,109,110,110,109,111,111,100,99,100,111,109,105,109,112,109,105,100,108,112,109,112,108,113,114,113,115,113,114,112,116,112,114,112,116,105,116,114,86,86,114,117,114,115,118,114,118,117,119,117,118,117,119,120,86,120,87,120,86,117,87,121,93,121,87,120,120,119,122,120,122,121,116,123,105,105,123,104,106,104,123,104,106,103,123,88,90,123,90,106,88,116,86,116,88,123,124,125,126,126,125,127,127,115,113,115,127,125,128,115,125,115,128,118,124,128,125,128,124,129,130,128,129,128,130,131,131,118,128,118,131,119,132,119,131,119,132,122,131,130,133,131,133,132,134,135,136,135,134,137,108,137,134,137,108,110,113,134,127,134,113,108,136,127,134,127,136,126,138,121,122,121,138,139,139,93,121,93,139,94,99,139,111,139,99,94,138,111,139,111,138,110,140,141,135,140,135,142,140,143,141,143,140,144,144,145,146,145,144,140,133,140,142,140,133,145,147,148,149,148,147,150,151,147,149,147,151,152,3,151,149,151,3,4,148,3,149,3,148,1,153,147,152,153,152,154,153,155,150,153,150,147,153,156,155,156,153,157,157,154,158,154,157,153,159,151,4,159,4,5,151,159,152,152,159,154,159,158,154,158,159,160,5,160,159,160,5,7,161,150,155,150,161,148,161,1,148,1,161,2,162,2,161,2,162,8,155,162,161,162,155,156,143,163,164,143,164,165,165,6,8,6,165,164,164,166,7,164,7,6,164,163,167,164,167,166,168,141,169,141,168,135,169,162,156,169,156,168,169,8,162,8,169,165,165,141,143,141,165,169,170,126,136,126,170,171,158,170,157,170,158,171,157,168,156,168,157,170,168,136,135,136,168,170,167,172,166,172,167,173,160,166,172,166,160,7,160,171,158,171,160,172,171,173,126,173,171,172,142,132,133,132,142,174,174,122,132,122,174,138,110,174,137,174,110,138,137,142,135,142,137,174,175,176,177,176,175,178,173,177,176,177,173,167,176,126,173,126,176,124,176,129,124,129,176,178,146,179,180,146,180,144,163,144,180,144,163,143,177,163,180,163,177,167,180,175,177,175,180,179,181,182,183,182,181,184,179,181,183,181,179,146,183,175,179,175,183,185,185,182,186,182,185,183,187,188,189,187,189,190,145,188,187,188,145,133,187,146,145,146,187,181,190,181,187,181,190,184,191,192,193,192,191,194,192,130,129,130,192,194,188,130,194,130,188,133,194,189,188,189,194,191,186,195,185,195,186,196,178,185,195,185,178,175,178,192,129,192,178,195,195,193,192,193,195,196,197,198,199,197,199,200,190,198,197,198,190,189,197,184,190,184,197,201,200,201,197,201,200,202,203,204,57,204,203,205,193,205,191,205,193,204,198,191,205,191,198,189,205,203,199,205,199,198,206,59,207,59,206,62,207,196,186,207,186,206,196,204,193,204,196,207,207,57,204,57,207,59,208,209,202,202,209,201,201,182,184,182,201,209,182,209,186,186,209,206,206,208,62,208,206,209,210,80,84,80,210,211,208,211,210,211,208,202,210,212,62,210,62,208,210,51,212,51,210,84,213,78,214,78,213,74,200,213,214,213,200,199,200,214,202,202,214,211,211,78,80,78,211,214,54,72,215,72,54,53,215,203,57,215,57,54,203,213,199,213,203,215,215,74,213,74,215,72,61,212,216,212,61,62,216,39,41,216,41,61,216,43,39,43,216,48,48,212,51,212,48,216,217,218,219,218,217,220,219,221,222,219,222,217,221,223,224,223,221,219,219,225,223,225,219,218,226,227,228,228,227,229,230,229,227,229,230,225,231,230,227,230,231,232,227,226,233,227,233,231,234,235,236,235,234,237,236,238,239,236,239,234,238,240,220,240,238,236,236,241,240,241,236,235,231,242,243,242,231,233,243,244,232,243,232,231,244,234,239,234,244,243,243,237,234,237,243,242,245,225,218,225,245,229,246,229,245,229,246,228,245,241,246,241,245,240,245,218,220,245,220,240,247,248,249,248,247,250,247,251,250,251,247,252,252,247,253,253,247,254,249,254,247,254,249,255,256,257,258,257,256,259,256,260,259,260,256,261,251,256,250,256,251,261,258,250,256,250,258,248,254,262,263,262,254,255,263,264,253,263,253,254,263,265,266,263,266,264,263,262,267,263,267,265,264,252,253,252,264,268,261,252,268,252,261,251,261,269,260,269,261,268,264,269,268,269,264,266,270,271,272,271,270,273,273,255,271,255,273,262,274,262,273,262,274,267,273,270,275,273,275,274,276,274,275,274,276,277,277,267,274,267,277,278,279,278,277,278,279,257,277,280,279,280,277,276,281,282,283,283,282,284,284,249,248,249,284,282,255,282,271,282,255,249,281,271,282,271,281,272,278,265,267,265,278,285,285,269,266,285,266,265,285,260,269,260,285,259,285,278,257,285,257,259,286,287,288,287,286,289,287,270,272,287,272,288,270,290,275,290,270,287,291,287,289,287,291,290,292,290,291,290,292,293,293,276,275,293,275,290,294,276,293,276,294,280,293,295,294,295,293,292,294,296,297,296,294,295,280,294,297,280,297,298,297,299,283,297,283,298,297,300,299,300,297,296,298,279,280,279,298,301,258,279,301,279,258,257,301,284,248,301,248,258,284,298,283,298,284,301,302,303,304,303,302,305,306,304,303,304,306,307,306,308,309,308,306,303,303,310,308,310,303,305,308,311,312,311,308,310,312,313,309,312,309,308,313,314,300,314,313,312,312,286,314,286,312,311,299,314,315,314,299,300,299,281,283,281,299,315,315,272,281,272,315,288,314,288,315,288,314,286,316,291,317,291,316,292,318,292,316,292,318,295,304,318,316,318,304,307,304,317,302,317,304,316,318,319,295,319,318,320,83,319,320,319,83,81,320,321,66,320,66,83,320,318,307,320,307,321,322,300,296,300,322,323,322,76,75,322,75,323,76,319,81,319,76,322,319,296,295,296,319,322,324,313,325,313,324,309,325,70,69,325,69,324,70,323,75,323,70,325,325,300,323,300,325,313,326,321,307,326,307,306,321,64,66,64,321,326,64,324,69,324,64,326,309,326,306,326,309,324,327,328,329,328,327,330,330,311,310,330,310,328,311,331,286,331,311,330,330,327,332,330,332,331,331,333,334,333,331,332,289,331,334,331,289,286,334,291,289,291,334,335,335,333,336,333,335,334,337,335,336,337,336,338,317,335,337,335,317,291,317,337,302,302,337,339,339,338,340,338,339,337,341,222,221,222,341,342,343,342,341,342,343,344,343,341,345,345,341,346,346,221,224,221,346,341,347,348,349,348,347,350,349,351,352,349,352,347,351,349,344,344,349,342,342,348,222,348,342,349,353,354,355,353,355,356,353,357,358,353,358,354,353,352,357,352,353,347,356,347,353,347,356,350,359,351,344,359,344,343,357,351,359,351,357,352,357,360,358,360,357,359,360,343,345,343,360,359,361,362,363,362,361,364,363,242,233,363,233,361,242,365,237,365,242,363,363,366,365,366,363,362,367,368,369,367,369,370,369,226,228,369,228,370,361,226,369,226,361,233,369,368,364,369,364,361,371,372,373,372,371,374,246,373,372,373,246,241,372,228,246,228,372,370,370,374,367,374,370,372,375,224,376,224,375,346,346,360,345,360,346,375,375,354,358,375,358,360,354,376,355,376,354,375,244,377,232,232,377,378,356,378,377,378,356,355,377,350,356,350,377,379,379,244,239,244,379,377,380,225,230,225,380,223,376,223,380,223,376,224,376,380,355,355,380,378,378,230,232,230,378,380,379,238,381,238,379,239,381,348,350,381,350,379,348,217,222,217,348,381,381,238,220,381,220,217,382,366,383,366,382,365,382,235,237,382,237,365,382,241,235,241,382,373,373,383,371,383,373,382,384,368,367,368,384,385,368,385,364,364,385,386,385,333,332,385,332,386,385,384,336,385,336,333,387,340,388,340,387,389,389,390,329,390,389,387,387,383,366,387,366,390,383,388,371,388,383,387,391,362,364,391,364,386,362,390,366,390,362,391,327,390,391,390,327,329,391,386,332,391,332,327,392,393,394,393,392,395,388,395,392,395,388,340,396,388,392,388,396,371,396,394,397,394,396,392,398,396,397,396,398,399,374,396,399,396,374,371,374,400,367,400,374,399,399,398,401,399,401,400,402,403,404,403,402,405,405,338,336,338,405,402,402,340,338,340,402,395,404,395,402,395,404,393,406,400,401,400,406,407,407,367,400,367,407,384,405,384,407,384,405,336,407,406,403,407,403,405,339,389,408,389,339,340,305,339,408,339,305,302,305,328,310,328,305,408,408,329,328,329,408,389]],Bd=[[-1071,4177,4204,-956,4141,4199,-1035,4179,4254,-991,4135,4142,-1098,4210,4167,-1017,4170,4096,-908,4130,4084,-927,4163,4026,-880,4142,4149,-1009,4230,4280,-924,4267,4224,-1004,4291,4280,-930,4200,4227,-856,4209,4179,-849,4282,4168,-953,4300,4186,-992,4292,4137,-1075,4316,4217,-1035,4321,4255,-868,4315,4111,-897,4302,4049,-1097,4268,4179,-1015,4235,4100,-920,4236,4017,-1240,4459,4310,-1182,4365,4251,-1227,4403,4295,-1184,4319,4243,-1208,4457,4314,-1161,4402,4279,-1128,4404,4310,-1206,4480,4345,-1174,4439,4352,-1104,4377,4332,-1200,4434,4364,-1110,4329,4333,-1195,4383,4340,-1134,4291,4313,-1233,4413,4329,-1245,4479,4352,-790,4149,4108,-804,4125,4031,-809,4156,3956,-682,4116,3982,-672,4144,3890,-682,4150,4073,-772,4229,4137,-761,4311,4115,-670,4244,4101,-656,4337,4068,-796,4238,3933,-779,4318,3962,-657,4236,3857,-645,4330,3886,-1163,4291,4274,-646,4364,3976,-514,4368,3927,-507,4328,3828,-527,4341,4030,-375,4363,3886,-388,4334,3996,-366,4319,3779,-549,4136,4040,-542,4097,3940,-528,4125,3837,-394,4072,3902,-381,4101,3791,-402,4114,4009,-765,4341,4040,-515,4224,3799,-370,4208,3748,-398,4227,4039,-541,4240,4069],[0,1,2,1,0,3,3,0,4,3,4,5,5,6,3,6,5,7,3,8,1,8,3,6,9,10,11,10,9,12,9,1,12,1,9,2,12,1,8,12,8,13,13,10,12,10,13,14,15,16,17,15,17,18,11,15,18,15,11,10,15,14,19,14,15,10,16,19,20,19,16,15,21,22,4,4,22,5,21,16,22,16,21,17,22,20,23,20,22,16,22,7,5,7,22,23,24,25,26,26,25,27,25,28,29,28,25,24,25,29,17,25,17,21,21,27,25,27,21,4,30,29,28,30,28,31,30,31,32,30,32,33,33,18,30,18,33,11,30,17,29,17,30,18,34,33,32,33,34,35,35,34,36,35,36,37,37,9,35,9,37,2,11,33,35,11,35,9,38,34,39,34,38,36,31,34,32,34,31,39,31,24,39,24,31,28,38,24,26,24,38,39,6,40,8,40,6,41,41,6,7,41,7,42,42,43,41,43,42,44,41,45,40,45,41,43,46,14,13,14,46,47,40,13,8,13,40,46,46,40,45,46,45,48,48,47,46,47,48,49,42,23,50,23,42,7,50,23,20,50,20,51,51,52,50,52,51,53,50,44,42,44,50,52,36,54,37,54,36,38,54,38,26,54,26,27,0,54,4,4,54,27,54,2,37,2,54,0,53,55,56,53,56,57,58,55,49,55,58,56,59,56,60,60,56,58,59,57,56,57,59,61,43,62,45,62,43,63,63,43,44,63,44,64,64,65,63,65,64,66,67,62,63,67,63,65,68,51,20,68,20,19,19,47,68,47,19,14,55,68,49,49,68,47,55,51,68,51,55,53,52,64,44,64,52,69,53,57,69,53,69,52,70,57,61,57,70,69,64,70,66,70,64,69,62,71,72,71,62,67,71,58,72,58,71,60,72,49,48,49,72,58,62,48,45,48,62,72]];function Ph(i,[t,e],n,s){let r=[];for(let a=0;a<t.length;a+=3)r.push(n(t[a]/1e3,t[a+1]/1e3,t[a+2]/1e3));for(let a=0;a<e.length;a+=3){let o=r[e[a]],h=r[e[a+1]],c=r[e[a+2]];i.tri(o,h,c,s(o,h,c))}}function Vd(i,t,e,n,s,r){Ph(i,zd,(a,o,h)=>[t*(a-.169)*1.99,-1.76+o*3.08,h*2.25],(a,o,h)=>{let c=(a[1]+o[1]+h[1])/3+1.76;return c<.14?e:c<.19||c>.89&&c<.96?r:c<.42||c>.64&&c<.87?s:n}),i.part("cylinder",s,0,-.743,0,.27,.19,.274),i.part("cylinder",r,0,-.837,0,.271,.036,.275)}function Hd(i,t,e,n,s,r){let a;for(let[o,h,c,f,u]of[[.012,.265,-.27,.51,n],[.097,.32,-.28,.63,n],[.135,.316,-.28,.63,r],[.245,.31,-.265,.61,s],[.345,.275,-.245,.48,s],[.428,.23,-.233,.254,s]]){let l=[];for(let d=0;d<8;d++){let p=Math.PI*d/4;l.push([t+h*Math.cos(p),o,e+(f+c+(f-c)*Math.sin(p))*.5])}for(let d=0;d<8;d++){let p=(d+1)%8;a?(i.tri(a[d],l[d],l[p],u),i.tri(a[d],l[p],a[p],u)):i.tri(l[d],l[p],[t,o,e],n)}a=l}}function Ml(i,t,e,n,s,r,a){Ph(i,Od,(o,h,c)=>[e+(c-2.25)*s*.78,n+(h-3.94)*s,t*(.035-o)*s],(o,h,c)=>o[1]+h[1]+c[1]>3*n+2.45*s?a:r)}function wl(i,t,e,n,s,r,a){Ph(i,Bd,(o,h,c)=>{let f=-o-.39;return s?[t*(.63+f*1.68),3.62+(h-4.07)*3.2+f,2.64+(c-3.91)*1.49-f*3.46]:[e+(c-3.91)*.91-f*.62,n+(h-4.07)*1.84+f*f*.54,t*(.39+f*1.54)]},o=>Math.abs(o[s?0:2])>1.48?a:r)}var{sin:He,cos:Ke,PI:Ih}=Math,Fi=2*Ih,ps="#161431",Bo="#334563",is="#fff1c1",zi="#edac39",ms="#ffe890",ni="#4feafe",Sl="#fe4654";var Oi=[-1,1];function Gd(i,t,e,n="balanced"){let s=new i,r=new ie,a=e.alien,o=n==="lite",h=n==="ultra",c=o?4:h?8:5,f=t*2.4,u=[];function l(_=0,P=0,D=0){for(;u.length<s.p.length;)u.push(_,P,D)}let d=(_,P,D,k,O,z=O,U=O)=>s.part("ball",_,P,D,k,O,z,U),p=(_,P,D,k,O,z=O,U=O)=>s.part(o?"ball":"round",_,P,D,k,O,z,U);function g(_,P,D,k,O=k,z=c){let U=new nt(...P),A=new nt(...D).sub(U).normalize(),F=new nt().crossVectors(A,Math.abs(A.y)>.88?new nt(1,0,0):new nt(0,1,0)).normalize(),N=new nt().crossVectors(A,F),I=(W,j,Z)=>W.map((J,G)=>J+Z*(F.getComponent(G)*Ke(j)+N.getComponent(G)*He(j))),R=I(P,0,k),V=I(D,0,O);for(let W=1;W<=z;W++){let j=I(P,W*Fi/z,k),Z=I(D,W*Fi/z,O);s.tri(R,V,j,_),s.tri(V,Z,j,_),R=j,V=Z}}function x(_,P,D,k=D,O=4){for(let z=1;z<P.length;z++){let U=(k-D)/(P.length-1);g(_,P[z-1],P[z],D+(z-1)*U,D+z*U,O)}}function m(_,P,D=.04,k=o?14:24){for(let O=0;O<k;O++){let z=O*Fi/k,U=(O+1)*Fi/k;s.tri(P(z,-D),P(z,D),P(U,D),_),s.tri(P(z,-D),P(U,D),P(U,-D),_)}}function y(_,P,D,k){d(ps,_,P,D,k,k*1.26,k),d("#ffb243",_*1.055,P,D+k*.36,k*.82,k*.94,k*.84),d(ps,_*1.09,P,D+k,.38*k,.81*k,.36*k),d(is,_*1.11,P+.39*k,D+1.19*k,.24*k),l(3,P,.18)}let S=[];function v(_,P,D=c+2,k=!1){let O,z=new nt(1,0,0),U=P.map(([A,F,N])=>new nt(A,F,N));for(let A=0;A<P.length;A++){let[F,N,I,R,V=R,W=_]=P[A],j=k?new nt(0,1,0):U[Math.min(P.length-1,A+1)].clone().sub(U[Math.max(0,A-1)]).normalize();z.addScaledVector(j,-z.dot(j)),z.lengthSq()<.001&&z.set(0,0,1).cross(j),z.normalize();let Z=new nt().crossVectors(j,z),J=P[Math.max(0,A-1)],G=P[Math.min(P.length-1,A+1)],H=U[Math.max(0,A-1)].distanceTo(U[Math.min(P.length-1,A+1)])||1,$=(G[3]-J[3])/H,et=[];for(let X=0;X<D;X++){let tt=Fi*X/D,st=Ke(tt),rt=He(tt),at=U[A].clone().addScaledVector(z,st*R).addScaledVector(Z,rt*V),bt=z.clone().multiplyScalar(st).addScaledVector(Z,rt*R/Math.max(V,.001)).addScaledVector(j,-$).normalize();et.push({p:at.toArray(),normal:bt})}if(O){let st=function(rt,at,bt){s.tri(rt.p,at.p,bt.p,W);for(let{normal:lt}of[rt,at,bt])tt.push(lt.x,lt.y,lt.z)},X=s.p.length,tt=[];for(let rt=0;rt<D;rt++){let at=(rt+1)%D;P[A-1][3]&&st(O[rt],O[at],et[rt]),R&&st(O[at],et[at],et[rt])}S.push([X,tt])}O=et}}function w(_,P,D,k,O,z=0,U=zi){let A=(R,V)=>P.map((W,j)=>W+(D[j]-W)*R+(j===1?O*4*R*(1-R):0)+(j===z?V*k:0)),F=P,N=P,I=P;for(let R=1;R<=4;R++){let V=R/4,W=He(V*Ih),j=A(V,W),Z=A(V,0),J=A(V,-W);Z[2]+=.042*W,R>1&&(s.tri(F,N,Z,_),s.tri(N,I,Z,U)),R<4&&(s.tri(F,Z,j,_),s.tri(Z,I,J,U)),F=j,N=Z,I=J}}let b=0;if(a==="velshari"||a==="skaari"){let _=a==="velshari",P=_?["#4b348d","#584698","#403887"][t%3]:["#283858","#34435c","#253053"][t%3],D=_?"#301559":"#151222",k=_?"#b495fc":"#c68644",O=["#f4432f","#fc5b1a","#b92443"][t%3],z=o?7:h?14:10;v(P,[[0,2.89,-1.96,0],[0,2.93,-1.62,.49,.41],[0,2.99,-.97,.68,.57],[0,3,0,.75,.64],[0,3,.88,.65,.52],[0,3.04,1.41,.43,.38],[0,3.08,1.63,0]],z);let U=_?2.08:2.29;v(_?P:"#b84c24",[[0,2.99,.81,.59],[0,3.43,1.44,.433],[0,3.75,1.664,.346],[0,4.06,1.671,.308],[0,4.52,1.426,.271],[0,4.92,1.341,.262],[0,5.316,1.529,.26],[0,5.56,U-.21,.292],[0,5.7,U,.34]],z);for(let A=0;A<7;A++){let F=3.55+A*.286,N=[1.94,2.014,1.937,1.778,1.633,1.632,1.77][A];v(_?zi:k,[[0,F+.01,N-.18,.213,.14],[0,F,N,.187,.081],[0,F+.076,N+.045,.133,.046],[0,F+.14,N+.037,0]],5)}v(P,[[0,5.65,U-.58,0],[0,5.73,U-.34,.37,.34],[0,5.76,U,.473,.44],[0,5.72,U+.36,.38,.34],[0,5.61,U+.63,.18,.21],[0,5.58,U+.72,0]],z),v("#b58253",[[0,5.71,U+.29,.36,.23],[0,5.64,U+.63,.31,.212],[0,5.54,U+1.02,.221,.153],[0,5.45,U+1.34,.112,.103],[0,5.35,U+1.41,.068,.096,D],[0,5.14,U+1.45,0,0,D]],8),v(_?D:"#502526",[[0,5.51,U+.28,.32,.16],[0,5.42,U+.65,.3,.105],[0,5.365,U+1.08,.218,.085],[0,5.39,U+1.39,0]],6);for(let A=0;A<6;A++){let F=(_?-.52:.09)+A*(_?.255:.184),N=[(A%2-.5)*.54,5.82+1.73*He(F),U-.24-1.92*Ke(F)];w(O,[0,5.81,U-.23],N,.125,.066,1,_?zi:"#8c2617"),w(zi,[0,5.91,U-.23],N,.095,.04,0,O)}if(_)d(zi,0,3.08,1.6,.3,.41,.17),l(),d(ni,0,3.08,1.69,.23,.321,.16),l(0,0,1.25);else{v(P,[[0,2.98,-1,.59],[0,3.09,-2.03,.43],[0,3.18,-3.61,.235],[0,3.24,-4.47,.088]],8);for(let A=0;A<13;A++){let F=1.01-A*.39,N=1.15-A*.053;w(k,[0,3.28,F],[0,3.41+N,F-.45],.128,.09,1,D),A>3&&g(D,[0,3.02+A*.018,F],[0,3.03+A*.018,F-.084],.585-(A-4)*.051)}}l();for(let A of Oi){y(A*.414,5.86,U+.12,.142);for(let N=0;N<4;N++)w(_?"#3264aa":D,[A*.48,5.85,U],[A*.54,5.9-N*.214,U-.87+.097*N],.066,.02,1,_?ni:k);for(let N=0;N<(_?7:17);N++){let I=N/(_?7:17),R=1.34-I*(_?1.6:4.3),V=_?4.37-.85*I:5.73-3.4*I;w(_?"#9e2642":N%2?"#5b3b37":"#cc9063",[A*(.19+.29*I),3.28,R],[A*(.41+.27*I),V,R-1.26],.161,.23,1,N%2?D:k),_||(w(Bo,[A*.45,3.43,R],[A*(.98-.46*I),V-.8,R-1.68],.214,.213,1,N%3?D:"#b88057"),w("#4279a7",[A*.65,3.32,R],[A*(1.16-.51*I),V-1.42,R-2.11],.198,.12,1,N%2?D:"#75423a"))}if(_&&p("#5f317b",A*.58,3.46,1.14,.281,.283,.324),x(D,[[A*.44,5.99,U-.08],[A*.51,6.04,U+.23],[A*.46,5.98,U+.42]],.056,.025),!_){for(let N=0;N<4;N++)g(is,[A*(.32-.023*N),5.49,U+.45+.126*N],[A*(.31-.023*N),5.32,U+.5+.126*N],.061,0,3);p(Bo,A*.67,3.37,.67,.34,.46,.46),d("#778bb4",A*.81,3.48,.64,.25,.37,.38),x(D,[[A*.14,3.51,-.51],[A*.77,3.22,-.51],[A*.7,2.73,-.51],[A*.23,2.39,-.51]],.09);for(let N=0;N<3;N++)m(zi,(I,R)=>[A*.784,3.13+(.094+R)*He(I),-.74-N*.245+(.094+R)*Ke(I)],.033,10)}if(x(_?zi:D,[[0,3,1.58],[A*.58,3.55,1],[A*.68,3.35,.55],[A*.77,3.01,.44],[A*.6,2.61,.6],[0,2.41,.84]],_?.046:.093),l(),_)for(let N=0;N<(o?8:19);N++)d([ni,"#f682ce",ms][N%3],A*(.764-.016*(N%7-2)**2),3+.24*He(N*7),.54-N%7*.286,.051+.025*He(N+1));l(0,0,.73);for(let N of _?[-1,1]:[-1]){let I=_?N*1.12:-.27,R=[A*.66,.148,I-.14];v(P,[[A*.48,2.96,I,_?.292:.428],[A*.58,2.63,I+.064,_?.339:.485],[A*.62,2.24,I+.29,_?.22:.364],[A*.67,1.81,I+.36,_?.158:.216],[A*.69,1.39,I+.11,.142,.14,D],[A*.7,1.02,I-.21,.1],[A*.69,.79,I-.29,.108],[...R,.095]],c+1);for(let V=0;V<5;V++){let W=V*.139;w(_?"#50357d":"#275983",[A*(_?.819:.93),2.948-W,I+W*.4],[A*(_?.85:1.04),2.681-W,I-.722+W*.557],.119,.082,1,V%2?D:k)}d(D,...R,.131,.135,.218);for(let V=-1;V<=1;V++)v(_?D:is,[[...R,.094],[R[0]+V*.16,.133,I+.105,.068],[R[0]+V*.293,.051,I+.39,0]],4);_||v(ps,[[...R,.083],[A*.49,.32,I-.04,.131],[A*.48,.49,I+.124,.09],[A*.5,.41,I+.31,0]],5),l(A*N,2.66)}let F=[A*1.09,2.62+A*(_?.1:.266),2.53];v(P,[[A*.45,3.38,1.31,.251],[A*.72,3.11,1.61,.169],[A*1.04,2.98,1.78,.19],[...F,.082]],6);for(let N=0;N<5;N++){let I=N*.185;w(_?"#345594":"#30638c",[A*1.166,2.96-.236*I,1.79+I],[A*1.309,2.79-.323*I,.946+I*1.64],.146,.069,1,N%2?D:k)}for(let N=-1;N<=1;N++){let I=F[0]+N*.164,R=F[1]+N*.128;v("#29172a",[[...F,.084],[I,R-.15,2.69,.081],[I,R-.43,2.76,.06],[I,R-.6,2.66,.046],[I,R-.54,2.42,0]],5)}l(_?A*2:0,3.6)}for(let A=-2;A<=2;A++){let F=[0,2.97,_?-1.54:-4.21],N=[A*.472,_?1.38+.48*A:1.81+A*.234,(_?-4.73:-5.85)+A*A*.194],I=_?["#382746","#a03959","#504688","#447dbc","#214b72"][A+2]:D;if(w(I,F,N,_?.158:.074,_?.469:.06,1,_?D:"#ab7252"),w(I,F,N,_?.19:.113,_?.469:.06,0,_?D:"#ab7252"),_){d(zi,...N,.071,.098,.064);for(let R of Oi)d("#16b7b4",N[0]+R*.074,N[1],N[2],.063,.071,.067)}}l(7)}else if(a==="lumen"||a==="myco"){let _=a==="lumen",P=_?5:5.8,D=_?2.01:2.86,k=_?1.55:1.05,O=_?"#ffab2d":"#ff84b2",z=_?"#508ee1":"#7245ee",U=_?"#142e64":"#481267",A=_?"#6dbaff":"#ef72f8",F=(R,V,W)=>[V*Ke(R),W,V*He(R)],N=o?12:h?24:18;b=_?.22:0;let I=[[0,P+k,A],[.31,P+.96*k,z],[.59,P+.81*k,z],[.83,P+.56*k,U],[.97,P+.27*k,U],[1,P,U],[.99,P-.064,A],[.76,P-.19,z],[.44,P-.45,O],[.21,P-.55,is],[0,P-.63,O]];v(U,I.reverse().map(([R,V,W])=>[0,V,0,R*D,R*D,W]),N,!0),l(0,0,.28),m(A,(R,V)=>F(R,D+.018,P+V),.038,32),p(O,0,P-.51,0,.577,.36,.577),l(0,0,.92),_&&(v(O,[[0,P-.97,0,0],[0,P-.799,0,.565,.565,is],[0,P-.599,0,1.083],[0,P-.326,0,1.552],[0,P-.14,0,1.764]],N,!0),l(0,0,1.04));for(let R=0;R<N;R++){let V=Fi*R/N,W=Fi/N;if(_){let Z=(J,G)=>F(V+G*W,1.037*D*He(.265+J*.412),P+1.036*k*Ke(.265+J*.412));for(let J=0;J<3;J++){let G=.5*(J%2);x("#c38b60",[Z(J,G),Z(J+.34,G),Z(J+1,G+.5)],.018,.017,3),g("#c38b60",Z(J+.34,G),Z(J+1,G-.5),.017,.017,3)}l(0,0,.31)}let j=F(V,D*.59,P-(_?.61:.44));if(x(_?"#704023":"#271032",[[0,P-(_?.96:.71),0],F(V,.49,P-(_?.846:.68)),j,F(V-.134,D,P-.04)],.092,.022,4),g(U,j,F(V+.134,D,P-.04),.041,.026,4),l(),d(_?ms:ni,...F(V,D*.85,P-.26),.069),d(is,...j,.061),l(0,0,1.12),_){let Z=R%2===0,J=o?8:14,G=H=>F(V+(Z?1:-1)*H*.39,1.45-H/J*.98+.22*He(H*.79),P-.22-H/J*(3.5+.65*Ke(4*V)));if(o&&!Z)continue;for(let H=0;H<J;H++)g(Z?zi:ms,G(H),G(H+1),.022,.018,3),H%4===1&&d(ms,...G(H),.047);d(is,...G(J),.074),l(6,V,.63)}else{let Z=[F(V,1.69,.045),F(V,.81,.59),F(V+.31,.42,1.26),F(V+.7,.37,2.49),F(V+.71,.55,3.89),j];v(R%3?U:"#752b72",Z.map((J,G)=>[...J,[.04,.24,.19,.15,.114,.064][G]]),4),x("#391548",[Z[4],F(V+.53,1.15,4.41),F(V+.44,2.29,5.63)],.085,.023,3),l();for(let J=0;J<4;J++)d(J%2?ni:A,...F(V+.37,.45+.26*Ke(J*2),1.91+J*.92+He(V*3)),.058);l(0,0,.87)}}if(_){for(let R=0;R<3;R++)m(R===0?ms:zi,(V,W)=>F(V,1.14-R*.24+W,4.54-R*.24),.044);g(ms,[0,4.52,0],[0,1.35,0],.046,.013);for(let R=0;R<5;R++)d(is,0,4.19-R*.66,0,.126,.174,.126);l(0,0,.74)}else{v(U,[[0,0,0,1],[0,.81,0,.52],[0,2.76,0,.37],[0,4.34,0,.54],[0,5.4,0,1.13]],10);for(let R=0;R<6;R++){let V=R*Fi/6,W=1.11*Ke(V),j=1.11*He(V),Z=.53+.7*(R%2);v(U,[[W,.03,j,.134],[W,Z,j,.058],[W,Z+.12,j,.54,.54,z],[W,Z+.25,j,.396],[W,Z+.354,j,0]],7)}l(),m(A,(R,V)=>F(R,3.09+V,6.13+.39*Ke(R)),.022,36),l(5,6.13,.69)}}else if(a==="stone"||a==="rem"){let U=function(N,I,R,V,W,j,Z){let J=(et,X,tt)=>[N+et*W*Ke(V)+X*j*He(V),I-et*W*He(V)+X*j*Ke(V),R+tt*Z],G=J(0,.48,-1.1),H=J(0,.63,-.18),$=J(0,0,1);for(let et of Oi){let X=J(et,.09,.33),tt=J(et*.92,.28,-.42),st=J(et*.9,-.11,-.43);s.tri($,X,H,et===1?D:P),s.tri(X,tt,H,et===1?D:k),s.tri(H,tt,G,D),s.tri(X,tt,st,P),s.tri(tt,st,G,ps)}},_=a==="stone",P=_?"#403736":"#171529",D=_?"#846957":"#464456",k=_?"#c69866":"#838999",O=_?ni:Sl,z=_?2.08:3.92,A=_?1.51:1.14,F=_?1.04:.65;v(P,[[0,z,-2.15,0],[0,z,-1.39,A*.81,F*.68],[0,z,0,A,F],[0,z,1.04,A*.88,F*.85],[0,z,1.66,A*.48,F*.61],[0,z,1.82,0]],10);for(let N=-3;N<=3;N++){let I=N*.52,R=1-.047*N*N;for(let V=-4;V<=4;V++){if(!_&&V%2)continue;let W=V*.35+.106*(N%2);U(He(W)*A*R,z+Ke(W)*R*F,N*.52,W,.36,.37,.54)}if(_){let V=z+F*R;g(D,[0,V,I],[0,V+.91-N*N*.053,I-.62],.26,0,5);for(let W of Oi)g(O,[W*.33,V,I],[W*.42,V+.41,I-.32],.096,0,4)}}l();for(let N of Oi)for(let I=-1;I<=1;I++){let R=[N*(_?1.59:2.84-.64*I*I),.075,I*(_?1.94:2.66)],V=[N*(_?1.44:1.98-.42*I*I),_?1.14:3.02,I*(_?1.45:1.96)],W=[N*.71,z-.27,I*.74],j=[N*(_?1.37:1.49-.46*I*I),_?1.77:2.22,I*(_?1.32:1.58)],Z=[N*(_?1.53:2.44-.55*I*I),_?.47:1.78,I*(_?1.64:2.31)];if(_){v(P,[[...W,.43],[...j,.51],[...V,.352],[...Z,.284],[...R,.338]],7);for(let[J,G,H]of[j,V,Z])U(J+N*.29,G,H,N*1.22,.464,.346,.454);for(let J=-1;J<=1;J++)g(D,[R[0]+J*.178,.19,R[2]],[R[0]+J*.25,.046,R[2]+.53],.148,0,5)}else{g(P,W,j,.233,.141),g(D,j,V,.172,.119),v(Bo,[[...V,.1],[...V.map((J,G)=>J*.75+Z[G]*.25),.224],[...Z,.12],[...R,0]],6);for(let J of[j,V,Z])d(P,...J,.18);for(let J of[j,V])d(Sl,J[0]+N*.156,J[1],J[2],.058,.08,.08)}l(N*(I?1:-1),_?1.98:2.28)}if(_){v(P,[[0,2.38,1.1,.81,.58],[0,2.17,1.94,.662,.562],[0,1.94,2.51,.47,.33],[0,1.73,2.95,.25,.18],[0,1.37,3.19,.095],[0,1.06,3.16,0]],8);for(let N=0;N<4;N++)U(0,2.84-N*.24,1.46+N*.437,0,.49-N*.074,.39,.44),g(D,[0,2.84-N*.24,1.46+N*.437],[0,3.56-N*.37,1.05+N*.43],.184,0);for(let N of Oi){v(P,[[N*.29,2,1.86,.319],[N*.41,1.67,2.42,.201],[N*.36,1.19,2.75,.114],[N*.31,.89,2.74,0]],6);for(let I=0;I<3;I++)U(N*(.69-.087*I),2.43-I*.137,1.54+I*.309,N,.26,.31,.343);d(ps,N*.486,2.07,2.39,.141,.126,.243),l(),d(ni,N*.564,2.117,2.47,.081,.068,.124),l(0,0,.87)}}else{x(Bo,[[0,z+.43,0],[0,5.15,0],[.48,5.39,-.14]],.043);for(let N of Oi)for(let I=0;I<3;I++){let R=N*(.784+I*.125),V=1.08-.51*I;d(Bo,R,z,V,.294),d(Sl,R+N*.16,z,V+.138,.131)}g(Bo,[0,z,1.18],[0,z,1.87],.634,.53,12),g(ps,[0,z,1.85],[0,z,1.89],.48,.48,12),m(k,(N,I)=>[(.486+I)*Ke(N),z+(.486+I)*He(N),1.89],.03),p("#680620",0,z,1.79,.491,.491,.261),l(),p(Sl,0,z,1.98,.31,.31,.169),d(is,0,z,2.13,.109),l(0,0,1.3)}}else if(a==="thal"){b=.16;let _=["#26285b","#343269","#263969"][t%3],P="#6c8ac9";v(_,[[0,4.44,-2.21,0],[0,4.52,-1.89,.84,.719],[0,4.48,-.81,1.26,1.124],[0,4.18,0,1.13,.99],[0,3.93,.92,.691,.623],[0,3.54,1.43,.42,.369],[0,3.34,1.79,0]],o?9:14);for(let D of Oi){for(let k=0;k<4;k++){let O=.179+k*.182;x(P,[[D*O,4.63-.378*O,1.13],[D*(O+.13),5.21-.543*O,.068],[D*(O+.24),5.58-.565*O,-.916],[D*(O+.059),5.22-.47*O,-1.84]],.041,.023,3),d(k%2?ni:"#f26eff",D*(O+.24),5.58-.565*O,-.916,.068)}l(0,0,.34),y(D*.549,4.03,1.207,.184),x(P,[[D*.18,3.95,1.539],[D*.664,4.19,1.23],[D*.945,4.26,.736]],.084,.044),l()}for(let D=0;D<8;D++){let k=D*Fi/8+.34,O=1.83-1.41*He(k),z=2.76+.54*Ke(k*2),U=(I,R,V=0)=>[I*Ke(k+V),R,I*He(k+V)],A=[[0,3.69,0],U(.86,3.44),U(1.63,3.05,.132),U(z,2.01+.71*O,.21),U(z+.69,O+.62,.33),U(z+.77,O+.22,.47),U(z+.48,O,.59),U(z+.05,O+.21,.71),U(z-.16,O+.52,.74)],F=A.map((I,R)=>[...I,[.46,.42,.349,.248,.172,.125,.096,.058,0][R]]),N=[F[0],F[1]];for(let I=1;I<F.length-1;I++)for(let R of[.23,.77])N.push(F[I].map((V,W)=>V*(1-R)+F[I+1][W]*R));N.push(F.at(-1)),v(_,N,c+1);for(let I=1;I<7;I++){let[R,V,W]=A[I],j=.387-.048*I;d("#d58668",R,V-j,W,j*.54,j*.27,j*.56),d(I%2?ms:ni,R+j*.78*Ke(k+.75),V+j*.61,W+j*.78*He(k+.75),.081-.007*I)}l(6,k,.23)}}else if(a==="arb"||a==="arch"){let _=a==="arb",P=_?"#878696":"#437abb",D=_?"#191933":"#275193",k=_?"#cb9754":"#8cefff",O=_?"#505775":"#508dd8";b=_?0:.147;let z=o?8:12;if(v(D,[[0,2.39,0,.481,.384],[0,2.73,0,.56,.417],[0,3.28,0,.441,.357],[0,4.06,0,.817,.53],[0,4.39,0,.93,.43],[0,4.66,0,.427,.28],[0,4.78,0,.201,.177]],z,!0),v(_?ps:P,[[0,4.49,0,.317],[0,5.21,.084,.177],[0,5.66,.16,.24]],8),v(P,[[0,5.29,.402,.043,.072],[0,5.41,.34,.207,.233],[0,5.7,.17,.397,.51],[0,5.91,.126,.459,.569],[0,6.18,.068,.476,.535],[0,6.42,.04,.392,.408],[0,6.584,.014,.226,.239],[0,6.638,0,0]],z,!0),v(_?O:k,[[0,5.66,.68,0],[0,5.84,.679,.071],[0,6.198,.606,.056],[0,6.47,.4,.065],[0,6.67,0,.043],[0,6.46,-.34,0]],5),_){v(D,[[0,.07,0,1.04,.77],[0,1.73,0,.73,.49],[0,2.83,0,.54,.42]],z,!0);for(let U=0;U<12;U++){let A=U*Fi/12;g(U%3===0?k:O,[1.049*Ke(A),.124,.774*He(A)],[.553*Ke(A),2.76,.425*He(A)],.034,.02,4)}}l(0,0,_?0:.33);for(let U of Oi){for(let N=0;N<5;N++){let I=4.35-.294*N;x(k,[[0,I-.24,.568-N*.036],[U*(.469-.056*N),I,.459-N*.032],[U*(.812-.09*N),I+.064,.104]],.029,.018,3)}if(x(_?zi:ni,[[U*.627,4.47,.36],[U*.174,4.239,.563],[0,3.762,.509],[0,2.46,.415]],.036),_){for(let N=0;N<3;N++){let I=4.55-N*.306;v(N%2?ps:O,[[U*.392,I-.093,0,.26,.35],[U*.773,I,0,.274,.51],[U*1.052,I+.06,0,.178,.374],[U*1.31,I+.41,.06,0]],7),x(k,[[U*.391,I-.118,.26],[U*.76,I+.053,.51],[U*1.31,I+.41,.06]],.047,.012)}v(ps,[[U*.29,4.47,-.072,.332,.37],[U*.443,4.996,-.172,.151,.373],[U*.55,5.36,-.327,0]],6),x(k,[[U*.185,4.31,.471],[U*.405,4.88,.221],[U*.55,5.36,-.327]],.043,.024),x(k,[[U*.129,5.51,.53],[U*.398,5.77,.432],[U*.617,6.04,-.237]],.02,.063,4),d(O,U*.444,6.019,.058,.114,.262,.304),d("#131322",U*.236,5.892,.568,.207,.163,.121)}l(0,0,_?0:.71),d(_?ms:is,U*.241,5.911,.671,_?.061:.101,.054,.041),l(3,5.911,1.23);let A=_?[U*1.546,2.798+.31*U,.751]:[U*1.996,2.671,.56],F=[U*1.224,3.269,.123];v(D,[[U*.738,4.31,0,.229],[U*.976,4.166,0,.298],[...F,.169],[...A.map((N,I)=>.58*N+.42*F[I]),_?.297:.207],[...A,.142]],7),_&&v(D,[[A[0],1.338,.619,.302,.155],[A[0],A[1],.734,.225]],7),x(k,[[U*.966,4.274,.237],[U*1.28,3.26,.303],[A[0],A[1],.93]],.028,.016),d(P,...A,.173,.234,.16);for(let N=-1;N<=2;N++){let[I,R,V]=A;v(P,[[I+.066*N,R-.061,V+.081,.045],[I+.093*N,R-.249,V+.15,.039],[I+.117*N,R-.33,V+.201,.021]],4)}if(l(0,0,_?0:.531),_){if(U===1){g(ps,[1.55,.07,.77],[1.55,5.39,.77],.069);for(let N of Oi)v(k,[[1.55,4.666,.77,.061],[1.55+N*.319,5.066,.77,.083],[1.55+N*.217,5.466,.77,.067],[1.55+N*.386,5.917,.77,0]],5);l(),d(ni,1.55,5.218,.77,.136,.286,.136)}}else{v(D,[[U*.246,2.62,0,.271],[U*.334,2.18,0,.28],[U*.398,1.541,.12,.17],[U*.444,1.139,0,.204],[U*.516,.318,0,.111]],7),d(P,U*.514,.28,.114,.137,.127,.29),x(ni,[[U*.124,2.479,.221],[U*.51,1.51,.186],[U*.507,.379,.113]],.029,.016,3),l(U,2.59,.69);let N=(I,R)=>[(3.2+R)*Ke(I),4.08+U*.946*Ke(I)+.43*He(I),(2.95+R)*He(I)];m(zi,N,.107,40),m("#74523e",(I,R)=>{let V=N(I,.104);return V[1]+=R,V},.096,40);for(let I=0;I<24;I++){let R=I*Fi/24;d(ni,...N(R,.134),.052),I%2===0&&g(k,N(R,.106),N(R,-.274),.028,.018,3)}l(U*5,4.08,.29)}}for(let U=0;U<4;U++)d(ni,0,4.143-U*.458,.556-.032*U,.087,.172,.067);l(0,0,.92)}else if(a==="choir"){b=.224;for(let _ of Oi){let P=(D,k)=>{let O=4.98*D+(_<0?Ih:0);return[(3.48*D+k)*Ke(O),3.79+(3.48*D+k)*He(O)*.79,.51*He(O*2)+.33]};for(let D=0;D<54;D++){let k=D/54,O=(D+1)/54,z=.225*(1-k*.83);s.tri(P(k,z),P(k,-z),P(O,z),"#ff8d2c"),s.tri(P(k,-z),P(O,-z),P(O,z),"#ffdf67")}}l(4,3.79,1.4),p(ms,0,3.79,0,.48),p(is,0,3.79,.242,.313),l(0,0,1.73);for(let _ of Oi){let P=o?8:h?18:14,D=o?30:48;for(let k=0;k<P;k++){let O=k%4===0?ms:_===1?ni:k%3===0?"#bc59fe":"#387cdf",z=(U,A)=>{let F=Fi*k/P+U*(_===1?4.03:-2.94),N=.141+U*3.38+A;return[N*Ke(F),3.79+N*He(F)*.864,N*.37*He(2*F+U*4)]};for(let U=0;U<D;U++){let A=U/D,F=(U+1)/D,N=(k%4===0?.072:.034)*(1-.68*A);s.tri(z(A,N),z(A,-N),z(F,N),O),s.tri(z(F,N),z(A,-N),z(F,-N),O),U%9===0&&d(O,...z(A,.04),.044)}}l(_*4,3.79,1.16)}}else throw Error("Unknown visitor "+a);l();let T=s.finish(),C=T.material.clone();C.flatShading=!1;for(let[_,P]of S)T.geometry.attributes.normal.array.set(P,_);let M={value:0},E={value:0},L={value:0},B={value:0};return T.geometry.setAttribute("motion",new ee(u,3)),C.onBeforeCompile=_=>{Object.assign(_.uniforms,{stride:M,blink:E,gesture:L,clock:B,drift:{value:b},offset:{value:f}}),_.vertexShader=`attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;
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
  `)},T.material=C,T.castShadow=!1,r.add(T),r.userData={stride:M,gesture:L,clock:B,blink:E,trade:["watch","courier","neighbor","neighbor","artisan","scholar"][t%6]},r.scale.setScalar((a==="choir"?.79:a==="arch"?.89:1)*(.91+.047*(t%4))),r}var Vo=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,a,o,h,c,f])=>({name:i,stone:new Tt(t),fog:new Tt(e),sky:new Tt(n),glow:new Tt(s),dark:r,magic:a,play:o,red:h,mist:c,speed:f,power:Math.min(1,r+a)})),Da=Vo[0],Wd=["104","405","210","540","012","074","620","746","081","502","018","041"],O6={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857",132:"047",133:"458",134:"310",135:"164",136:"285",137:"018",138:"548",139:"320",140:"685",141:"458"},Lh=new Map;function B6(i,t,e){if(e===0||i===t)return Vo[i];if(e===512)return Vo[t];let n=(i*10+t)*513+e;if(Lh.has(n))return Lh.get(n);let s=e/512,r=s*s*(3-2*s),a=Vo[i],o=Vo[t],h={name:r<.5?a.name:o.name};for(let c of["stone","fog","sky","glow"])h[c]=a[c].clone().lerp(o[c],r);for(let c of["dark","magic","play","red","mist","speed","power"])h[c]=a[c]+(o[c]-a[c])*r;return Lh.set(n,h),h}function Xd(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=O6[i.id]||Wd[(i.id*7+Math.floor(i.id/5))%Wd.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function Bi(i,t,e){if(!i?.culture)return Da;let{u:n,v:s,order:r}=i.zones??=Xd(i),a=t/i.w,o=e/i.h,h=o*n-a*s,c=a*n+o*s+.105*Math.sin(7*h)+.055*Math.sin(13*h+3*a*o),f=Math.min(512,Math.round(Math.abs(c)*1100));return B6(r[1],r[c>0?0:2],f)}function qd(i){if(!i.culture)return"";let{order:t}=i.zones??=Xd(i);return t.map(e=>Vo[e].name).join(" \xB7 ")}var oe=(()=>{try{let i=new URLSearchParams(location.search).get("look");return i?i==="real":localStorage.getItem("pirate-world.look")==="real"}catch{return!1}})(),Dh={value:1},vi={grass:0,sand:1,rock:2,block:3,leaf:4,wood:5,tile:6,brick:7,sea:8,bark:9},Tl=10,ur=512;function Yd(i,t){if(!oe)return{value:null};let e=new Uint8Array(ur*ur*4*Tl);for(let r=0;r<e.length;r+=4)e.set(t,r);let n=new _o(e,ur,ur,Tl);n.wrapS=n.wrapT=Ui,n.magFilter=di,n.minFilter=Si,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let s=new Image;return s.onload=()=>{let r=document.createElement("canvas");r.width=ur,r.height=ur*Tl;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0),e.set(a.getImageData(0,0,ur,ur*Tl).data),n.needsUpdate=!0},s.src=i,{value:n}}var Uh=Yd("textures/surface.jpg",[128,128,128,255]),Nh=Yd("textures/normal.jpg",[128,128,255,255]),Ho=`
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
`,Ua=i=>{i.uniforms.surfaces=Uh,i.uniforms.reliefs=Nh},jd={};function Zd(i){if(i.mat!==void 0)return i.mat;i.getHSL(jd);let{h:t,s:e,l:n}=jd,s=-1;return i.r>1||i.g>1||t>.07&&t<.17&&e>.85&&n>.55?s=-1:(t<.11||t>.95)&&n<.47&&e>.12&&!(t>.88&&n>.33)||t>.88&&n<.33?s=vi.wood:t>.19&&t<.47&&e>.25&&n<.62?s=vi.leaf:e<.22&&n<.6?s=vi.rock:s=vi.sand,i.mat=s}var Jd=i=>["loft","guild"].includes(i)?vi.brick:["stone","roma","hellas","khmer","nile","andean","babel","sumer","wind"].includes(i)?vi.block:["longhouse","fjord","hale","rus","ranch","oar","malay","shelter"].includes(i)?vi.wood:vi.sand;function V6(){let i=ui.lambert;i.fragmentShader.includes("filmic(")||(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`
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
 `))}var H6=`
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
}`;function $d(i,t,e,n,s,r){V6(),i.info.autoReset=!1;let a=new sr(1,1,$i),o=new Ei(1,1,{depthTexture:a}),h=new rr,c=new ir,f=new se,u=new Pe(new us(2,2),new In({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:f},dusk:n,night:s,other:r,cost:Dh},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:H6,depthWrite:!1,depthTest:!1}));return u.frustumCulled=!1,h.add(u),()=>{let{width:l,height:d}=i.domElement;!l||!d||((o.width!==l||o.height!==d)&&(o.setSize(l,d),f.set(1/l,1/d)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(h,c))}}var G6={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function ss(i){if(i.alien)return Ma(i.alien);if(!i.paint){let t=G6[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function ii(i,t,e,n,s,r,a,o,h=!1,c="house"){if(t.alien)return ah(i,t,e,n,s,r,a,o,h,c);let f=t.culture,u=Bi(t,e,s),[l,d,p,g,x]=ss(t).map((G,H)=>{let $=new Tt(G);return H===4?$.lerp(u.glow,u.power*.88):$.lerp(u.stone,u.power*(H===1?.14:.42)).multiplyScalar(1-u.dark*.68)});oe&&(l.mat=Jd(f),d.mat=vi.wood,p.mat=vi.tile);let m="#28253a",y=new Tt("#ffb752").lerp(u.glow,u.power).multiplyScalar(1+u.power*.65),S=(...G)=>G.includes(f),{sin:v,cos:w,PI:b}=Math,T=w(r),C=v(r),M=t.wet||S("malay"),E=S("arctic","ger"),L=M?2.35:t.cold?.75:.28,B=(G,H,$)=>[e+a*(G*T+$*C),n+a*(H+L),s+a*($*T-G*C)],_=(G,H,$,et,X,tt,st,rt)=>i.part(G,H,...B($,et,X),a*tt,a*st,a*rt,r),P=(...G)=>_("box",...G),D=(G,H,$,et,X,tt)=>_("cylinder",G,H,$,et,X,tt,X),k=(G,H,$,et)=>i.bar(G,B(...H),B(...$),a*et),O=(G,H,$,et)=>i.tri(B(...H),B(...$),B(...et),G),z=(G,H,$,et,X)=>{O(G,H,$,et),O(G,$,et,X)},U=c==="shed"?1:f==="loft"?h?6:3+t.id%2:S("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:h||S("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,A=U*8+1,F=(G,H,$)=>_("roof",$,0,G+H*.32,0,H*1.38,H*.64,H*1.32),N=(G,H,$,et=9,X=9)=>{for(let tt of[-1,1])O(l,[-7,G,7*tt],[7,G,7*tt],[0,G+H,7*tt]),z($,[et*tt,G,-X],[et*tt,G,X],[0,G+H,-X],[0,G+H,X]),o&&k(d,[et*tt,G,X],[0,G+H,X],.39);P(d,0,G+H,0,.75,.75,X*2+.4)},I=u.dark,R=u.magic,V=u.play,W=.5+.5*v(e*31+s*.37);if(o&&I>.08)for(let G of[-1,1]){let H=6.6*G,$=Math.min(13,A),et=S("longhouse","arctic","hale")?10.2:8.1,X=I*(4+W*7);k(d,[H,0,et],[H+G*I,$*.64,et+.35],.36),k(d,[H+G*I,$*.64,et+.35],[H-.9*G,$,et],.32),k(d,[H-.9*G,$,et],[H+2*G*I,$+X,et+.6],.26),O(d,[H,$+X*.4,et],[H+G*I,$+X*.62,et],[H-G*3*I,$+X*1.13,et]),I>.35&&(k(d,[H,$,et],[H-G*1.8,$-2,et+.43],.12),_("ball",y,H-G*1.8,$-2.5,et+.43,.52*I,1.14*I,.52*I))}if(o&&R>.07){let G=S("longhouse","arctic","hale")?10.45:8.35;for(let H of[-1,1]){let $=6.4+R*(2+W*4);k(x,[H*3.5,.2,G],[H*3.5,6.4,G],.18),k(x,[H*3.5,6.4,G],[0,$,G],.19),V>.18&&_("ball",H===1?y:g,H*3.5,7,G,1.16*V,1.48*V,1.16*V)}_("ball",y,0,6.4+R*(2+W*4),G,.85*R,1.65*R,.85*R)}if(M){P(d,0,-.32,0,16,.72,15);for(let G of[-6,0,6])for(let H of[-6,6])P(d,G,-3,H,1,6,1);if(o)for(let G=0;G<4;G++)P(d,0,-.55*G-.32,7.7+G*.78,4.6,.62,.95)}else P(t.cold?"#798da2":d,0,-1.6,0,15.2,3.35,14.2);if(f==="shelter"){for(let G of[-1,1])_("ball",l,5*G,3,0,4,7,8);_("ball",p,0,9,-1,11,5,10),P(m,0,4,-4,11,8,4),o&&(O(g,[-6,0,7],[0,9,4],[1,0,8]),k(d,[6,0,8],[0,10,4],.43),k(d,[-6,0,8],[0,10,4],.43),_("cone",y,3,1.1,6,1.2,2.6,1.2));return}if(E){if(f==="ger"){D(l,0,3.6,0,8,7.2),_("cone",p,0,10,0,8.6,6.5,8.6),D(d,0,13,0,1.9,1.1);for(let G of[1,6.4,7.1])D(G===6.4?g:d,0,G,0,8.15,.45);if(o)for(let G=0;G<12;G++)k(d,[7.9*v(G*b/6),7,7.9*w(G*b/6)],[0,13,0],.1)}else{if(_("round",p,0,.25,0,9.3,10,9.3),o)for(let G=1;G<5;G++)D(l,0,G*1.75,0,9.15*Math.sqrt(1-(G*.17)**2),.31);P(l,0,2.3,7,6.4,4.6,6),_("round",p,0,4,7,3.35,2.1,3.6)}P(d,0,2.8,f==="ger"?8:10,4.6,5.8,.6),P(f==="ger"?x:m,0,2.4,f==="ger"?8.4:10.4,3.4,4.9,.4);return}if(f==="longhouse"){P(l,0,3,0,12,6,20);for(let G=0;G<8;G++){let H=($,et)=>[6.3*w($*b/8),6+6*v($*b/8),et];z(G%2?l:p,H(G,-10),H(G,10),H(G+1,-10),H(G+1,10));for(let $ of[-1,1])O(l,H(G,$*10),H(G+1,$*10),[0,6,$*10]);if(o)for(let $=-10;$<=10;$+=5)k(d,H(G,$),H(G+1,$),.18)}P(m,0,3,10,4,6,.5);return}if(f==="hale"){P("#494944",0,-.25,0,16,.84,15);for(let G of[-1,1])for(let H of[-6,0,6])D(d,6*G,4,H,.45,8);if(P(l,0,3,-6,13,6,1),N(6,10,p,10,10),o)for(let G=-9;G<=9;G+=2)for(let H of[-1,1])k(x,[0,16,G],[H*10,5.4,G],.16);return}P(l,0,A/2,0,15,A,14);let j=t.wet?10.3:9;if(o){P(d,0,.72,0,15.45,1.44,14.44),P(t.cold?"#dee9f5":x,0,1.46,0,15.66,.22,14.67),P(d,0,A-.33,0,15.93,.49,14.83);for(let G=0;G<U;G++){let H=G*8+4;G&&P(d,0,H-4,0,15.4,.55,14.4);for(let $ of[-1,1]){let et=S("loft","white")?4.35:S("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;P(d,$*4.65,H,7.11,et+.6,4.45,.33),P(u.power>.35?y:t.dry?m:(G+t.id)%2?y:"#6fb5cf",$*4.65,H,7.34,et,3.9,.19);let X=(at,bt,lt)=>[$*at,H+bt,lt],tt=(at,bt,lt,Y,q,ft)=>z(ft,X(at,Y,bt),X(at,q,bt),X(at,Y,lt),X(at,q,lt)),st=et*.56;P(d,$*7.6,H,0,.4,4.5,et+.5);let rt=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(tt(7.83,-st,st,-1.94,1.94,m),tt(7.85,-st+.15,st-.15,-1.45,1.81,rt),O(t.dry?"#825943":"#b4d9e2",X(7.88,1.8,-st+.16),X(7.88,.16,-st+.16),X(7.88,1.8,st-.16)),tt(7.91,-.093,.093,-1.93,1.92,d),tt(7.91,-st,st,.45,.66,d),et>2&&(P(t.cold?"#f2f4ff":x,$*7.84,H-2.15,0,1.21,.28,et+1.31),P(d,$*7.81,H+2.28,0,.96,.43,et+1.1)),G===0&&!t.cold&&!t.dry&&S("edo","han","guild","tudor","paraty","salon","colonial","roma")){P(d,$*8,H-2.51,0,1.26,.76,et+.53);for(let at=0;at<6;at++){let bt=(at-2.5)*.56,lt=-1.97+v(e+at)*.24;O(at%2?"#418457":"#65ad42",X(8.2,-2.12,bt-.42),X(8.2,-2.15,bt+.41),X(8.65,lt+.59,bt)),O(at%3?"#ff6277":"#ffc358",X(8.73,lt,bt-.29),X(8.73,lt+.37,bt+.24),X(8.73,lt-.24,bt+.17))}}P(d,$*4,H,-7.15,et,4,.45),et>2&&P(d,$*4.65,H,7.5,.25,4,.2),S("tudor","guild","edo","han","loft","rus","colonial","salon")&&P(d,$*7.2,H,7.12,.55,9,.62)}}P(d,0,3.1,7.12,4.7,6.4,.64),P(f==="swahili"?d:g,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&P(p,0,7.35,8.4,13,.45,3.3),t.cold&&(P(x,0,3,8.2,5,6.5,2.4),P(d,0,2.7,9.53,3.6,5.7,.3))}let Z=(G,H=p,$=16)=>P(H,0,G,0,$,.91,$-.5),J=(G,H,$)=>{for(let et=0;et<H;et++){let X=16-et*12/H;P(et%2?$:l,0,G+2+et*4,0,X,4,X),Z(G+4+et*4,et%2?x:d,X+.7)}};switch(f){case"nile":Z(A,g),Z(A+1,x,17);for(let G of[-1,1]){let H=G*6;P(l,H,A*.52,7.7,4,A+3,3),P(d,H,A+2,7.7,4.5,.7,3.5),h&&(D(x,H,A+6,7.7,.76,9),_("cone",x,H,A+11,7.7,1,2,1))}P(g,0,7,8,9,1,1),_("ball",x,0,8,8,.95,.95,.5);break;case"sumer":if(J(A,h?5:2,p),o)for(let G=-2;G<=2;G++)P(d,G*3,A-1,7.6,1,.9,1.45);break;case"babel":Z(A,x),Z(A-2,g),Z(1,x);for(let G=-3;G<=3;G++)P(G%2?p:g,G*2,A+1,6,1.3,2,2);for(let G of[-1,1]){P(p,G*6,A/2+2,7.7,3,A+5,3);for(let H=3;H<A+4;H+=4)_("ball",x,G*6,H,9.24,1,.72,.24)}h&&J(A+2,3,g);break;case"hellas":case"roma":case"salon":Z(A,x,18);for(let G of[-7,-3,3,7])D(x,G,A/2,9,.53,A),P(x,G,A-.65,9,1.65,1,1.65),D(x,G,.5,9,.89,.85);if(P(x,0,A,8,18,1.4,5),f==="hellas")N(A+1,4.2,p,9.6,10.4),O(x,[-9,A+1,10.3],[9,A+1,10.3],[0,A+5,10.3]),O(g,[-6,A+1.55,10.4],[6,A+1.55,10.4],[0,A+4.3,10.4]);else if(f==="roma"){if(F(A+1,10,p),o)for(let G of[-5,0,5])_("round",d,G,A-2.6,7.8,2,2.35,.52),_("round",x,G,A-2.9,8,1.53,2,.55);h&&_("round","#28857e",0,A+5,0,6,8,6)}else{P(p,0,A+2,0,14,4,13),F(A+4,8,p);for(let G of[-4,0,4])P(x,G,A+2,6.7,2.3,3,1);h&&_("round",g,0,A+8,0,4,5,4)}break;case"pueblo":Z(A,l),P(l,-2,A+3,-2,10,7,10),P(d,-2,A+3,3.2,2.2,3.4,.3);for(let G=-3;G<=3;G++)D(p,G*2,A,7,.38,1.5);if(o){for(let G of[3,5])k(d,[G,0,10],[G,A+3,6.5],.23);for(let G=1;G<10;G++)P(d,4,G,10-G*.29,2.4,.25,.4)}break;case"sahel":Z(A,l);for(let G of[-6,-2.5,2.5,6]){P(p,G,A/2,7.3,1.2,A+3,1.8),_("cone",l,G,A+2,7.3,1.15,3,1.15);for(let H=2;H<A;H+=3)P(d,G,H,8.5,.48,.46,2.4)}h&&_("cliff",p,0,A+6,0,4,13,4);break;case"swahili":case"stone":case"wind":Z(A,l);for(let G of[-1,1])P(d,G*2.4,3.6,7.7,.7,7.3,.82);if(P(d,0,7.4,7.7,5.8,.8,.8),f==="swahili"){if(o)for(let G of[-1,1])for(let H=1;H<=5;H++)_("ball",x,G*1.25,H,7.88,.14,.14,.17);P(d,0,A,8,16,.8,4);for(let G=-7;G<=7;G++)P(d,G,A+1,9.8,.28,2,.31)}else if(f==="wind"){P(l,3,A+6,0,6,13,5);for(let G=-1;G<=1;G++)P(m,3+1.6*G,A+8,2.6,.98,6,.32);P(d,3,A+12,0,7,1,6),_("round",p,-3,A,0,4,4,4)}else if(_("round",p,0,A,0,7,4.3,6),o)for(let G=1;G<A;G+=1.4)P("#c5ab87",0,G,0,15.08,.14,14.05);break;case"white":for(let G=0;G<=U;G++)P(l,0,G*8+.3,1,16,1,18),_("cylinder",l,5,G*8+.3,7,3.1,1,3.1),G<U&&P("#274b61",0,G*8+5,7.6,14,1.9,.3);P(l,-3,A+1,0,6,3,9);break;case"loft":if(Z(A,d),Z(A+.8,p,17),o)for(let G=0;G<U;G++){P(d,0,G*8+1,8.4,6,.36,2);for(let H of[-2.6,2.6])k(d,[H,G*8+1,9],[H,(G+1)*8+1,9],.17);k(d,[-2.6,G*8+1,9],[2.6,(G+1)*8+1,9],.25)}if(h||e%3>1){for(let G of[-1,1])for(let H of[-1,1])P(d,2.5*G,A+3,2.5*H,.6,6,.6);D("#995136",0,A+8,0,4,7);for(let G of[5,10])D(d,0,A+G,0,4.2,.44);_("cone",p,0,A+13,0,4.5,3,4.5)}else D(l,4,A+7,-4,1.4,16);break;case"han":case"edo":for(let G=0;G<(f==="han"?2:1)+(h?1:0);G++){let H=A+G*5,$=j-G*1.4;G&&P(l,0,H-2,0,1.46*$,5,1.4*$),P(d,0,H,0,2*$,1,2*$),F(H+.4,$,p);for(let et of[-1,1])for(let X of[-1,1])O(p,[et*$,H,X*4],[et*4,H,X*$],[et*($+1),H+(f==="han"?4:2),X*($+1)]),o&&P(g,et*.8*$,H-.65,X*.8*$,2,1.3,2)}if(o){for(let G of[-1,1])if(_("round",g,G*3,6.5,8.2,.72,1.23,.72),f==="edo")for(let H=0;H<5;H++)P(d,G*(3.2+H*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":J(A,h?5:2,f==="khmer"?p:g);for(let G=-2;G<=2;G++)G&&P(d,G*3.2,A/2,7.6,1,A,1.3),o&&_("ball",x,G*2,A+2,7.3,.95,1.21,.82);_("round",x,0,A+(h?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":N(A,f==="ranch"?4:6,p,9.5,j),P(p,0,7.5,8.7,17,.68,4.7);for(let G of[-7,-3,3,7])P(f==="paraty"?d:x,G,3.65,10.5,.54,7.4,.54);if(f==="ranch"){if(P(d,5,A+3,-3,2.2,9,2.2),o)for(let G=1;G<9;G++)P(x,0,G,-7.05,15,.12,.14)}else if(f==="paraty"){for(let G of[-1,1])for(let H of[-1,1])P(g,4.65*G+H*1.98,4,7.54,1.1,4.2,.48);Z(A,d)}else P(x,-5,A+3,-3,2.4,11,2.4);break;case"andean":N(A,9,p,9.3,j);for(let G=1;G<9;G+=1.8)P(d,0,G,0,15.2,.14,14.15);for(let G of[-1,1])k(d,[2.35*G,0,8.15],[1.58*G,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":N(A,f==="oar"?5:10,p,10,10);for(let G of[-1,1])k(d,[G*9,A,10],[-G*2,A+(f==="oar"?7:13),10],.44),f==="fjord"&&_("cylinder",g,G*4,5,8,1.8,.6,1.8),f==="oar"&&k(x,[G*7,1,8],[G*4,A+4,9],.32),f==="malay"&&O(g,[G*8,A,10],[0,A+10,10],[G*5,A+9,10]);break;case"rus":if(N(A,10,p),o)for(let G=1;G<A;G+=1.3)P(d,0,G,0,15.5,.38,14.2);h&&(D(x,0,A+10,0,3.4,8),_("round",g,0,A+15,0,5,5,5),_("cone",g,0,A+20,0,4,8,4),D(x,0,A+24,0,.26,5));break;case"tudor":case"guild":N(A,11,p);for(let G of[-1,1])k(d,[7*G,A,7.5],[0,A+9,7.5],.35);if(f==="tudor"){for(let G=-2;G<=2;G++)P(d,2.1*G,A+2,7.4,.55,5,.61);for(let G of[-1,1])k(d,[7*G,8,7.8],[2*G,A,7.8],.34)}else h&&(D(d,0,A+10,0,3,9),_("cone",p,0,A+21,0,4,14,4));break}}var{cos:ze,sin:be,PI:tn,hypot:wv}=Math,Vs="#67412e",dn="#fff0bd",kn="#efb64d",rs="#292336",El=["#f04b31","#ffba25","#92bf43","#9e5585"],Al=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function Ci(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function Kd(i,t,e,n,s,r){let[,a,o,h]=ss(t),f=Bi(t,e,n).glow.clone().multiplyScalar(1.55);for(let u of[-1,1])for(let l of[-1,1]){let d=e+u*10.7,p=n+l*13.6,g=s(d,p);if(roadDistance(t,d,p)<6||coastDistance(t,d,p)<18)continue;let x=(w,b,T)=>[d+u*w,g+b,p+T],m=(w,b,T,C,M,...E)=>i.part(w,b,...x(T,C,M),...E),y=(w,...b)=>m("box",w,...b);if(t.alien){m("cylinder",a,0,1,0,2.2,2.8,2.2),m("cylinder",h,0,2.45,0,2.45,.32,2.45);for(let w=-1;w<=1;w++){let b=w?3.4:4.25;m(t.alien==="rem"?"box":t.alien==="myco"?"round":"ball",w?o:f,0,b,w*1.45,.78,w?.7:1.44,.78)}i.blocks.push([d,p,2.45]);continue}let S=(t.id+3*u+l+8)%5,v=u===l?h:Al[S];if(r&&u!==l){for(let w of[-1,1]){m("cliff",a,0,1,w*1.34,1,2.5,1);for(let b of[.35,1.73])m("cylinder",rs,0,b,w*1.34,1.02,.19,1.02)}i.blocks.push([d,p,2.45]);continue}for(let w of[-1,1])i.bar(a,x(-2,0,w*3.6),x(-2,5.8,w*3.6),.15),i.bar(a,x(2,0,w*3.6),x(2,7.3,w*3.6),.17),i.bar(Vs,x(-2,5.8,w*3.6),x(2,7.3,w*3.6),.15);for(let w=0;w<8;w++){let b=w-4,T=w%2?dn:v;Ci(i,x(-2.4,5.7,b),x(2.45,7.51,b),x(2.45,7.51,b+1),x(-2.4,5.7,b+1),T),i.tri(x(-2.4,5.7,b),x(-2.4,5.7,b+1),x(-2.4,5,b+.5),T)}y(a,-.9,.92,0,2.3,2,7);for(let w of[.32,1.91])y(kn,-2.11,w,0,.15,.12,7.1);for(let w=-1;w<=1;w++){y("#b07642",-1,2.1,w*2.23,2,.42,2.11);let b=El[(S+w+1)%4];for(let T=0;T<5;T++)m("ball",b,-1+.49*ze(T*1.57),T===4?2.99:2.53,w*2.23+.5*be(T*1.57),.41,.39,.4)}m("ball",f,-2.15,4.68,3.61,.52,.77,.52),m("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([d,p,3.97])}for(let u of[-1,1])for(let l of[-1,1]){let d=e+u*11.5,p=n+l*47,g=s(d,p);if(!(roadDistance(t,d,p)<7||coastDistance(t,d,p)<15)){i.part("cliff",a,d,g+1,p,1.8,2.4,1.8),i.part("cylinder",kn,d,g+2,p,1.61,.15,1.61),r||(i.bar(a,[d,g+1,p],[d,g+9,p],.21),i.part("round",f,d,g+9,p,.81,1.3,.81),i.part("roof",o,d,g+10.4,p,1.41,1,1.41));for(let x=0;x<9;x++){let m=x*2.4,y=d+ze(m)*1.38,S=p+be(m)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",y,g+2.4,S,.89,.78,.89),i.part("ball",x%2?dn:El[t.id%4],y,g+3.15,S,.47,.5,.46)}i.blocks.push([d,p,2.06])}}}function t2(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let c of[-5,0,5])for(let f of[-11,0,11])if(coastDistance(t,s+c,r+f)>-4)return!1;let a=Al[(t.id+n+1)%5],o=(c,f,u)=>[c+s,f,u+r],h=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let c=1;c<h.length;c++){let f=(u,l,d)=>{let[p,g,x]=h[u];return o(g*l*(.73+.27*d),-1.3+d*(x+1.3),p)};for(let u of[-1,1]){for(let l=0;l<4;l++)Ci(i,f(c,u,l/4),f(c-1,u,l/4),f(c-1,u,(l+1)/4),f(c,u,(l+1)/4),[Vs,a,dn,a][l]);i.bar(kn,f(c,u,1),f(c-1,u,1),.14)}Ci(i,f(c,1,1),f(c,-1,1),f(c-1,-1,1),f(c-1,1,1),"#bf8749")}i.bar(Vs,o(0,1,0),o(0,19,0),.26),i.bar(Vs,o(0,4,-8),o(0,4,7),.17);for(let c of[-1,1]){i.bar(rs,o(0,17,0),o(0,3.3,c*9),.069);for(let f=0;f<6;f++){let u=(l,d)=>o(n*be(l*tn/6)*1.14,4+l*2.08,c*(.3+d*(6-l)));Ci(i,u(f,0),u(f,1),u(f+1,1),u(f+1,0),f===3||c<0&&f===1?a:dn)}i.bar(Vs,o(0,2.8,c*7),o(-n*7.2,2.5,c*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var Qd={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},W6={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function Go(i){return i.alien?i.culture:Object.keys(Qd).find(t=>Qd[t].includes(i.id))||"human"}function e2(i){return i.alien?i.tradition:W6[Go(i)]||""}var X6=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],kh={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function Fh(i,t,e,n,s,r,a="balanced"){let o=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+e.id*199+t*313)%991,h=kh[r?.kind]||kh.town,c=s?"traveler":t===2||t===3?"neighbor":h[(t+e.id)%h.length],f=!s&&t>0&&(t+e.id)%6===2,u=!s&&t>1&&(t+e.id)%7===4&&!f&&c!=="watch",l=s?2:c==="envoy"?3:c==="scholar"||c==="watch"?2:c==="trader"?1:0,d=["han","edo","chola","khmer","malay"].includes(e.culture),p=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(e.culture),g=["loft","salon","tudor","colonial","guild","white","stone"].includes(e.culture),x=e.wet||["rain","squall"].includes(e.weather),m=e.cold||["arctic","fjord","rus","ger"].includes(e.culture),[y,S,v,w,b]=ss(e),T=a==="ultra",C=a==="lite",M=n==="centaur",E=n==="reef",L=n==="dwarf",B=n==="giant",_=E?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,P=X6[_][(t+e.id)%6],D=s?.hair||(f?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][o%6]),k=Al[(t+e.id)%5],O=["#713321","#b36b32","#e4c5a7"][t%3];if((i.paintedPeople||i.realPeople)&&!M){let Q=i.paintedPeople?Rh:yh,it=s?!!(s.style%2):(t+e.id)%2===0,ht=f?"#9590a1":s?.hair||["#301e31","#3e2330","#8f4233","#b96b35","#22182c","#301a20"][o%6];return Q({hero:!1,i:t,seed:o,job:c,elder:f,youth:u,kind:n,guest:s,rank:l,east:d,draped:p,tailored:g,rain:x,rugged:m,rich:T,plain:C,b:e,base:y,leather:S,tile:v,local:w,edge:b,skin:P,hair:ht,coat:k,iris:e.cold?"#3178a3":t%2?"#33857a":"#9b5437",look:(o+3*t)%7,female:it,quality:a}).group}let z=new ie,U=new i,A=n==="broad"?1.62:n==="slender"?.68:L?1.25:M||s?1:c==="porter"?1.26:c==="watch"?1.17:[.89,1,1.13,.96,1.24][o%5],F=n==="stride"?4.9:L?1.29:M?2.65:1.8,N=F-1.8+(M?.65:0),I=n==="reach"?2.98:1.4,R=(Q,it,ht,pt,Et,Bt,Jt,Dt)=>{if(Q==="ball"&&Et>.5&&Bt<.34&&Dt<.17){let Wt=Xt=>[ht+Bt*ze(Xt),pt+N+Jt*be(Xt),Et];for(let Xt=0;Xt<6;Xt++)U.tri([ht,pt+N,Et+Dt],Wt(Xt*tn/3),Wt((Xt+1)*tn/3),it)}else U.part(Q,it,ht,pt+N,Et,Bt,Jt,Dt)},V=(Q,it,ht,pt,Et=pt)=>{let Bt=[it[0]+pt,it[1],it[2]],Jt=[ht[0]+Et,ht[1],ht[2]];for(let Dt=1;Dt<=6;Dt++){let Wt=pt*ze(Dt*tn/3),Xt=pt*be(Dt*tn/3),Gt=[it[0]+Wt,it[1],it[2]+Xt],xe=[ht[0]+Wt*Et/pt,ht[1],ht[2]+Xt*Et/pt];U.tri(Bt,Gt,Jt,Q),U.tri(Jt,Gt,xe,Q),Bt=Gt,Jt=xe}},W=s?.coat||(c==="watch"?v:c==="envoy"?w:[w,Al[o%5],v,y,"#287780","#754875","#ca4149"][(o+3*t)%7]),j=c==="porter"?S:p||d?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],Z=E?"#205167":D,J=l>=2?b:c==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],G=E?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",H=(Q,it=8)=>{for(let ht=1;ht<Q.length;ht++){let pt=([Wt,Xt,Gt,,xe=0],rn)=>[Xt*be(rn),Wt+N,xe+Gt*ze(rn)],Et=Q[ht-1],Bt=Q[ht],Jt=pt(Et,0),Dt=pt(Bt,0);for(let Wt=1;Wt<=it;Wt++){let Xt=2*tn*Wt/it,Gt=pt(Et,Xt),xe=pt(Bt,Xt);U.tri(Jt,Gt,Dt,Et[3]),U.tri(Gt,xe,Dt,Et[3]),Jt=Gt,Dt=xe}}},$=(Q,it,ht,pt)=>U.tri([it[0],it[1]+N,it[2]],[ht[0],ht[1]+N,ht[2]],[pt[0],pt[1]+N,pt[2]],Q),et=!L&&!M&&!B&&n!=="moss",X=u?.715:et?.596:M?.69:L?.87:.74,tt=n==="stride"?1.11:et?1.55:M?1:L?1.08:1.32,st=et?u?.75:.81:M?.92:.96,rt=Q=>Q<F?Q*tt:F*tt+(Q-F),at=s?s.style%7:(o+3*t)%7,bt=!L&&!M&&!u&&(p||l===3||at===1||at===5||m&&t%2),lt=M?2.1:L?1.65:bt?.66:e.cold?1.29:1.5,Y=A*(bt?1.21:t%3===1?1.09:.94);H([[lt,Y,.79*A,j],[lt+.11,Y,.8*A,J],[lt+.19,.98*Y,.79*A,W],[2.05,.85*A,.67*A,W],[2.22,.75*A,.59*A,j],[2.5,.71*A,.57*A,W],[2.74,.7*A,.56*A,W],[3.23,.93*A,.71*A,W],[3.58,.74*A,.5*A,dn],[3.84,.26,.27]]),n==="broad"&&R("round",W,0,2.88,0,1.54,.91,1.2),R("ball",kn,0,2.36,.69*A,.21,.17,.12);for(let Q=0;Q<8;Q++){let it=(ht,pt,Et)=>[Y*Et*be(tn*ht/4),lt+pt,.83*A*Et*ze(tn*ht/4)];$(Q%2?J:dn,it(Q,.18,1.01),it(Q+1,.18,1.01),it(Q+.5,bt?.51:.31,.946))}if(at===3||bt||d)for(let Q of[-1,1])$(j,[Q*.62*A,3.57,.57*A],[Q*.26*A,3.44,.75*A],[-Q*.48*A,2.29,.66*A]),$(J,[Q*.77*A,2.51,.09*A],[Q*.73*A,2.21,.31*A],[0,2.35,.81*A]);R("ball",e.cold?dn:j,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let Q of[-1,1])$(J,[Q*.87*A,3.58,.4],[Q*.44*A,3.67,.72],[0,3.13,.78*A]),$(dn,[Q*.44*A,3.67,.72],[0,3.55,.79],[0,3.13,.78*A]),$(J,[0,3.22,.79*A],[Q*.25,2.77,.77*A],[Q*.07,2.87,.8*A]);if(R("ball",kn,0,3.2,.84*A,.17,.17,.12),s||x||l>=2||at===4)for(let Q of[-1,1]){let it=(ht,pt)=>[Q*(.045+ht*(.86+pt*.44))*A,3.52+N-pt*(s?2.28:1.81)+ht*pt*.32,(-.69-.55*pt+.44*ht*ht+.08*ze(ht*12))*A];for(let ht=0;ht<6;ht++){let pt=ht/6,Et=(ht+1)/6;Ci(U,it(pt,0),it(Et,0),it(Et,.9),it(pt,.9),ht%3?W:j),Ci(U,it(pt,.9),it(Et,.9),it(Et,1),it(pt,1),J),U.tri(it(pt,.91),it(Et,.91),it((pt+Et)/2,.74),kn)}}if(c==="artisan"||c==="gardener"){let Q=c==="gardener"?"#fff1bd":S;for(let it of[-1,1]){let ht=(pt,Et,Bt)=>[it*pt*A,Et+N,Bt*A];Ci(U,ht(0,2.29,.81),ht(.51,2.29,.64),ht(.73,lt+.08,.71),ht(0,lt+.08,.95),Q),Ci(U,ht(0,2.96,.81),ht(.3,3.06,.78),ht(.45,2.45,.64),ht(0,2.45,.82),Q),U.tri(ht(0,2.09,.89),ht(.5,2.08,.79),ht(.25,1.79,.88),j)}}else if(l>=2)for(let Q of[-1,1]){R("ball",c==="watch"?"#465677":J,Q*.89*A,3.48,0,.56,.34,.57);for(let it=-2;it<=2;it++){let ht=(pt,Et)=>[Q*(.88*A+.58*ze(pt)),Et,.62*be(pt)];$(kn,ht(it*.49-.26,3.53),ht(it*.49+.26,3.53),ht(it*.49,3.05+.08*ze(it*3)))}}else if(!s){let Q=c==="porter",it=A*(x?1.21:.92);R("box",S,0,2.76,-it,Q?1.47:1.16,Q?1.56:.83,.67),R("box",J,0,2.96,-it-.34,Q?1.48:1.19,.19,.065),R("ball",kn,0,2.93,-it-.41,.14,.16,.072),Q&&U.bar(dn,[-.89,3.61+N,-it],[.89,3.61+N,-it],.22)}if(d||p||l===3){let Q=.84*A;for(let it of[-1,1]){let ht=(pt,Et)=>[it*Q*(.24+.24*pt+.29*Et),2.48+N-Et*(bt?1.65:1.12),A*(.76+.19*Et-.11*pt)];Ci(U,ht(0,0),ht(1,0),ht(1,.87),ht(0,.97),j),Ci(U,ht(0,.97),ht(1,.87),ht(1,.91),ht(0,1),J)}}if(T||l===3)for(let Q=0;Q<7;Q++){let it=(Q-3)*.34;R("ball",Q%2?b:kn,.91*A*be(it),3.26-.17*ze(it),.83*A*ze(it),.068,.097,.068)}H([[3.55,.33,.31,P],[4.04,.29,.29,P]]);let q=U.p.length,ft=f?"#fff3e3":E?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];H([[3.77,.08,.21,P,.43],[3.94,.49,.54,P,.27],[4.18,.76,.78,P,.126],[4.4,.91,.86,P,.096],[4.74,1,.94,P,.045],[5.16,.94,.88,P],[5.6,.28,.22]],16),H([[3.92,.55,.28,Z,-.52],[4.71,1.08,.84,Z,-.32],[5.32,1.15,1.07,Z,-.13],[5.81,.82,.76,Z,-.13],[6.03,0,0,Z,-.13]],10);let gt=(Q,it,ht,pt,Et,Bt,Jt)=>{let Dt=[Q-Jt,it,ht],Wt=[Q+Jt,it,ht],Xt=[Q+.31*pt,it+Et*.34,ht+Bt*.34+(ht>0?.15:-.15)],Gt=[Q+pt,it+Et,ht+Bt];$(Z,Dt,Xt,Gt),$(Z,Wt,Gt,Xt),$(Z,Dt,Wt,Xt),$(ft,Dt,[Xt[0],Xt[1]+.09,Xt[2]],Xt)};for(let Q=-3;Q<=3;Q++){let it=.295*Q,ht=-1.22+it*it*.6;gt(it,5.29,ht,at===2?.43:.2*be(Q),at===2?-1.94+.6*Math.abs(it):-1.03+.18*be(t+Q),-.16,.26)}if(at===1||at===4)for(let Q of at===1?[1,-1]:[1]){R("ball",Z,Q*.93,5.26,-.66,.51,.56,.52),R("ball",J,Q*.96,4.99,-.76,.46,.19,.45);for(let it=-1;it<=1;it++)gt(Q*.99+it*.19,4.99,-.82,Q*(.38+it*.16),-1.71+.35*it,-.38,.33)}let Mt=u?.125:c==="watch"?-.052:[.012,.083,.057,.101][o%4],mt=u||o%3===1,Nt=U.p.length;for(let Q of[-1,1]){let it=(pt,Et,Bt=0)=>[Q*pt,4.53+(Et-4.53)*(mt?1.18:f?.68:.91)+N,1.004-.5*pt*pt+Bt],ht=c==="watch"?.088:(at%3-1)*.065;for(let pt=0;pt<6;pt++){let Et=(Jt,Dt)=>it(.115+Jt*.092,4.53+ht*Jt/6+Dt*.159*be(tn*Jt/6),.019);Ci(U,Et(pt,-1),Et(pt+1,-1),Et(pt+1,1),Et(pt,1),"#fff9ed");let Bt=Jt=>it(.115+Jt*.092,4.558+ht*Jt/6+.19*be(tn*Jt/6),.049);Ci(U,Bt(pt),Bt(pt+1),Et(pt+1,1),Et(pt,1),rs)}U.tri(it(.54,4.66,.06),it(.75,4.639+ht,.04),it(.65,4.52+ht,.04),rs);for(let[pt,Et,Bt,Jt,Dt]of[[rs,4.53,.148,.178,.059],[G,4.51,.122,.139,.083],[rs,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let Wt=pt==="#ffffff"?.36-Q*.052:.36,Xt=Gt=>it(Wt+Bt*ze(Gt*tn/4),Et+Jt*be(Gt*tn/4),Dt);for(let Gt=0;Gt<8;Gt++)U.tri(it(Wt,Et,Dt+.008),Xt(Gt),Xt(Gt+1),pt)}}let At=U.p.length;$(P,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),$("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let Q of[-1,1])if($("#762e46",[Q*.216,4.105+Mt,.928],[0,4.11,.945],[0,4.092-.33*Mt,.947]),f){$("#824545",[Q*.6,4.38,.827],[Q*.81,4.42,.659],[Q*.57,4.347,.842]);for(let it=0;it<3;it++)gt(Q*(.19+.152*it),4.098,.924-it*.085,Q*.12,-.64+it*.14,-.16,.201)}else if(mt)for(let it=0;it<3;it++)R("ball","#ba604b",Q*(.32+it*.083),4.31+.027*be(it*2),.934-.037*it,.029,.024,.018);if(at===5||at===6||at===3)for(let Q=-4;Q<=4;Q++){let it=Q*.348,ht=Q%2?.3:-.28,pt=(Et,Bt)=>[be(it+Et)*(1.13+.19*Bt)+.31*be(Bt*4+ht)*Bt,5.41-Bt*(at===3?2.47:3.37)+Bt*ht,-ze(it+Et)*(1.17+.87*Bt)-.3*Bt];for(let Et=0;Et<4;Et++){let Bt=Et*.25,Jt=Bt+.25;for(let Dt of[-1,1])Ci(U,pt(0,Bt),pt(Dt*.24*(1-Bt*Bt),Bt),pt(Dt*.24*(1-Jt*Jt),Jt),pt(0,Jt),Dt===1&&Et===1?ft:Z)}}for(let Q of[-1,1]){if(R("ball",P,Q*.96,4.44,0,.17,.26,.16),at%2===0&&R("ball",kn,Q*.995,4.24,.12,.083,.16,.092),$(Z,[Q*.14,4.87,.994],[Q*.6,4.98-.055*(at%3),.835],[Q*.32,4.955,.967]),R("ball",_===1?"#9d5257":"#e98c82",Q*.61,4.275,.73,.132,.064,.053),$(Z,[Q*.66,5.36,.65],[Q*1.063,5.12,.27],[Q*.865,4.24,.59]),$(Z,[Q*.66,5.36,.65],[Q*.865,4.24,.59],[Q*.73,4.81,.76]),E){for(let it=0;it<3;it++){let ht=4.23+N+it*.26;U.tri([Q*.69,ht,.17],[Q*1.64,ht+.29+it*.21,-.36],[Q*.71,ht+.39,0],"#ff945b"),R("ball",dn,Q*.57,4.36+it*.12,.64,.057,.042,.047)}R("ball",kn,Q*.84,4.09,0,.13,.23,.13),U.tri([0,2+N,-2.1],[Q*1.05,2.4+N,-3.18],[0,2.06+N,-2.93],P)}(B||L||M)&&R("ball",kn,Q*.89,3.55,0,.42,.29,.51)}if(!L&&!B){Mt>.08&&$("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let Q=-2;Q<=2;Q++){let it=Q*.345;gt(it,5.46,1.017-it*it*.57,at===2?.255:-.16+.04*Q,-.53+.14*ze(Q+at),.066,.29)}}if(n==="plume"){for(let Q of[-1,1])for(let it=0;it<5;it++){let ht=Q*(1.4+it*.35),pt=4.6-it*.44;U.bar(it%2?dn:"#8acce9",[Q*.44,3.21,-.63],[ht,pt,-1.73],.26),U.tri([Q*.44,3.21,-.63],[ht,pt,-1.73],[ht+Q*.23,pt+.79,-1.98],dn)}R("cylinder",kn,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let Q of[-1,1]){U.bar(Vs,[Q*.49,5,0],[Q*.91,6.92,-.14],.14),U.bar(Vs,[Q*.75,6.09,0],[Q*1.54,6.45,0],.11);for(let[it,ht]of[[.91,6.92],[1.54,6.45],[.48,5.93]])R("round",e.cold?dn:"#80bf53",Q*it,ht,0,.43,.34,.41);R("ball","#fec451",Q*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let Q=-2;Q<=2;Q++)R("cone",Q%2?"#55f1ed":"#c38bff",Q*.38,5.86-.17*Math.abs(Q),0,.34,2.1-.3*Math.abs(Q),.34);for(let Q of[-1,1])R("cliff","#6386b6",Q*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){R("round",dn,0,5.38,0,1.77,.31,1.61),R("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let Q=0;Q<8;Q++)R("ball",dn,1.37*be(Q*.785),6.16,1.22*ze(Q*.785),.24,.17,.24)}else if(E)R("cone","#ed6345",0,5.65,0,.43,1.37,.65),R("ball",P,0,2.16,-1.38,.49,.51,1.37);else if(B||L)if(R("round",D,0,3.99,.66,.79,.62,.47),R("ball",P,0,4.26,.97,.23,.17,.19),R("cliff",L?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),R("cylinder",kn,0,5.17,0,1.12,.15,1.08),B)for(let Q of[-1,1])R("cone",dn,Q*.85,5.83,0,.24,1.26,.24);else R("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(m)R("round",W,0,5.56,-.13,1.14,.72,1.05),R("ball",dn,0,6.22,-.13,.32,.35,.31),R("cylinder",dn,0,5.23,0,1.17,.24,1.15);else if(!s&&(d&&(x||t%2)||c==="gardener")){H([[5.14,1.02,1.01,j],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let Q=0;Q<12;Q++){let it=Q*tn/6;$(S,[0,6.24,0],[2.03*be(it),5.08,2.03*ze(it)],[2.03*be(it+.055),5.08,2.03*ze(it+.055)])}}else if(!s&&(p||e.dry)){H([[5.08,1.11,1.09,w],[5.26,1.31,1.26,dn],[5.61,1.36,1.29,y],[6.01,1.04,1.05,dn],[6.31,0,0]],10),R("ball",b,0,5.41,1.29,.24,.27,.097);for(let Q of[-1,1])$(y,[Q*.71,5.52,-.94],[Q*1.27,5.6,-.36],[Q*1.41,3.34,-1.64])}else!s&&g?H([[5.19,1.57,1.53,j],[5.34,1.58,1.56,rs],[5.36,1.18,1.16,J],[5.62,1.17,1.16,j],[l>1?6.99:6.22,1.19,1.18,j],[l>1?7:6.23,0,0]],10):!s&&d?(R("round",Z,.03,6.22,-.41,.61,.69,.66),R("cliff",J,0,5.94,-.41,.56,.26,.6),U.bar(kn,[-1.25,5.73+N,-.49],[1.36,6.26+N,-.43],.066),R("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(t%2||e.dry)&&(R("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),R("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),R("cylinder",W,0,5.41,0,1.18,.16,1.18));if(!s&&(l>=2||T)&&!B&&!L){let Q=o%2?1:-1;for(let it=0;it<3;it++){let ht=Q*(.96+it*.18),pt=5.36-it*.25;R("ball",it===1?kn:J,ht,pt,.77,.21,.21,.19),$(J,[ht-.2,pt,.83],[ht+.19,pt,.82],[ht+Q*(.79+.26*it),pt+1.69-it*.27,.1])}}if(s){let Q=s.style%4;for(let it=-Q-1;it<=Q+1;it++){let ht=it*.33,pt=.21,Et=(Jt,Dt)=>[be(ht+Jt)*(1.15+Dt*.18),5.33+N+Dt,ze(ht+Jt)*(1.14+Dt*.24)],Bt=Et(.18,.68+.28*ze(it*2)+.14*Q);U.tri(Et(-pt,0),Bt,Et(0,.23),kn),U.tri(Et(0,.23),Bt,Et(pt,0),W)}R("round",J,0,5.48,1.25,.14,.21,.085)}let zt=U.p.length,xt=zt;M&&(U.part("round",O,0,2.78,-1.46,1.06,1.08,2.43),U.part("ball",O,0,2.79,-3,1.04,1.14,1.2),U.part("cliff",k,0,3.25,-1.58,1.16,1,1.18),U.part("cylinder",kn,0,3.49,-1.58,1.17,.12,1.18),U.bar(D,[0,3.06,-3.66],[0,1.23,-4.78],.38));let ct=Array(U.p.length).fill(0);for(let Q=Nt;Q<At;Q+=3)ct[Q]=3,ct[Q+1]=4.54+N;function St(Q,it,ht){for(;ct.length<U.p.length;)ct.push(Q,it,ht)}for(let Q of[-1,1]){for(let Dt of M?[0,-3]:[0]){let Wt=Q*(M?.64:.4*A),Xt=M?O:rs,Gt=[Wt,F*.53,Dt+.074];V(Xt,[Wt,F,Dt],Gt,M?.35:.323,M?.24:.216),V(Xt,Gt,[Wt,.31,Dt],M?.24:.218,.18),M||(V(Vs,[Wt,.2,Dt],[Wt,.79,Dt],.21,.266),U.part("ball",J,Wt,.79,Dt,.283,.082,.286)),M?U.part("ball",rs,Wt,.24,Dt+.1,.36,.28,.52):Hd(U,Wt,Dt,rs,Vs,J),M&&U.part("ball",dn,Wt,.68,Dt,.3,.32,.32),St(Dt?-Q:Q,F,Dt)}let it=-Q*A,ht=3.57+N,pt=I*(et?1.34:1.14),Et=[it*1.16,ht-pt*.55,-.075],Bt=[it*1.21,ht-pt,.19];U.part("ball",W,it*.84,ht-.24,0,.36,.39,.345),V(W,[it*.82,ht-.16,0],Et,.336,.224),V(j,Et,[it*1.17,ht-pt*.65,.012],.266,.267),V(J,[it*1.17,ht-pt*.65,.012],[it*1.177,ht-pt*.7,.04],.27,.274),V(e.cold?W:P,[it*1.17,ht-pt*.68,.02],Bt,.206,.128);let Jt=e.cold?j:P;if(U.part("round",Jt,...Bt,.165,.209,.19),!C){let[Dt,Wt,Xt]=Bt;V(J,[Dt,Wt+.19,Xt-.036],[Dt,Wt+.26,Xt-.061],.17,.18);for(let Gt=0;Gt<4;Gt++){let xe=Xt-.111+.075*Gt;V(Jt,[Dt,Wt-.09,xe],[Dt+Q*.068,Wt-.288+.027*Math.abs(Gt-1),xe+.027],.056,.04)}}if(U.part("ball",Jt,Bt[0]+Q*.112,Bt[1]-.024,.31,.088,.123,.105),!C&&Q===1&&!s){let[Dt,Wt,Xt]=Bt;if(c==="neighbor")U.part("ball",El[(t+e.id)%4],Dt,Wt-.18,Xt+.16,.22,.23,.22),U.tri([Dt,Wt-.32,Xt+.19],[Dt+.32,Wt-.34,Xt+.21],[Dt+.21,Wt-.51,Xt+.18],"#8bb649");else if(c==="watch"||c==="scholar")U.bar(S,[Dt,Wt-.94,Xt],[Dt,Wt+1.42,Xt],.057),U.part("ball",c==="watch"?"#ffcd62":w,Dt,Wt+1.54,Xt,.24,.42,.24),U.part("cone",j,Dt,Wt+1.98,Xt,.31,.33,.31);else if(c==="gardener"||c==="trader"){U.part("cliff","#b4703d",Dt,Wt-.42,Xt+.38,.47,.58,.44);for(let Gt=0;Gt<3;Gt++)U.part("ball",El[(Gt+t)%4],Dt+ze(Gt*2)*.24,Wt-.12,Xt+.38+be(Gt*2)*.24,.18,.19,.18)}else c==="artisan"&&U.part("box",rs,Dt,Wt-.21,Xt+.27,.26,.26,.63)}St(2*Q,ht,0)}let Ct=3.77+N;for(let Q=0;Q<U.p.length;Q+=3){let it=Q>=q&&Q<zt;if(M&&Q>=xt&&!ct[Q])continue;let ht=it?X:st;U.p[Q]*=ht,U.p[Q+2]*=ht,U.p[Q+1]=it?rt(Ct)+.09+(U.p[Q+1]-Ct)*X:rt(U.p[Q+1]),ct[Q]&&(ct[Q+1]=it?rt(Ct)+.09+(ct[Q+1]-Ct)*X:rt(ct[Q+1]),ct[Q+2]*=ht)}let Ut=U.finish(),Pt=Ut.material.clone(),It={value:0},yt={value:0},Rt={value:0};Ut.geometry.setAttribute("hinge",new ee(ct,3));let ot=Pt.onBeforeCompile;Pt.onBeforeCompile=Q=>{ot?.call(Pt,Q),Q.uniforms.stride=It,Q.uniforms.blink=yt,Q.uniforms.wave=Rt,Q.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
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
  `)},Ut.material=Pt,Ut.castShadow=!1,z.add(Ut),z.userData.stride=It,z.userData.blink=yt,z.userData.trade=c,z.userData.gesture=Rt;let Lt=s?.88+.048*(t%4):u?.754:f?.89:.927+.038*(o%5);return z.scale.setScalar(Lt*(B?2.13:L?.69:M?1.18:1)),z}function q6(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(Go(i)==="giant"?.5:1)))}function n2(i,t,e,n="balanced"){let s=[],r,a,o;return(h,c,f,u,l=n,d)=>{let p,g=1/0;if(c)for(let b of c.districts){if(!kh[b.kind])continue;let T=f-c.x-b.x,C=u-c.y-b.z,M=b.kind==="capital"?255:174,E=(T*T+C*C)/(M*M);if(E>=1)continue;let L=E*(b===r?.81:1);L<g&&(g=L,p=b)}if(!p){for(let b of s)b.visible=!1;return}if(r!==p||o!==l){for(let b of s)i.remove(b),b.children[0].geometry.dispose(),b.children[0].material.dispose();r=p,o=l,a=Go(c)==="giant",s=[]}let x=p.kind==="ward",m=p.kind==="farm",y=p.kind==="capital",S=q6(c,p),v=ze(h*tn/180),w=l==="lite"?Math.max(3,Math.ceil(S*.64)):S;for(;s.length<w;){let b=c.alien?Gd(t,s.length,c,l):Fh(t,s.length,c,Go(c),null,p,l);c.alien&&Z0(b.children[0],c.alien),s.push(b),i.add(b)}for(let b=0;b<w;b++){let T=s[b],C=T.userData,M=C.trade;if(T.visible=b<2||M==="watch"||v>-.12-.085*((b+c.id)%7),!T.visible)continue;let E=M==="neighbor",L=p.kind==="town"&&b>=2&&(M==="trader"||M==="gardener"||M==="artisan"),B=x?p.end/2-3:E?28:m?44:y?94:L?9+Math.floor(b/2)*1.92:b<2?45:b<6?49:p.kind==="port"?48+b*.72:51+Math.floor(b/2)*1.67,_=!E&&(y?b%3!==0:!m&&!x&&!L&&b%2),P=B*tn/4.1,D=E?8:L?7.5:M==="watch"?1.8:3.7,k=((E?2:b)*2.4+1.02+tn/2)/tn,O=h+k*P+Math.floor(k)*D,z=Math.floor(O/(P+D)),U=O-z*(P+D),A=z*tn-tn/2+Math.min(1,U/P)*tn,F=Math.max(0,Math.min(1,(U-P)*3,(P+D-U)*3)),N=E?(b===2?-1:1)*(a?3.15:2.46):L?(b%2?1:-1)*(5.33+.42*F):(a?3:4)*ze(A),I=B*be(A);if(p.kind==="town"&&b>0)for(let H=0;H<b;H++){if(!s[H].visible)continue;let $=s[H].position,et=$.x-c.x-p.x,X=$.z-c.y-p.z,tt=I-(_?et:X),st=N-(_?X:et);if(tt*tt+st*st<3.24){let rt=Math.abs(N)>4.5?-Math.sign(N):st>=0?1:-1;N=Math.max(-5.8,Math.min(5.8,N+rt*(1.8-Math.sqrt(tt*tt+st*st))))}}let R=p.x+(_?I:N),V=p.z+(_?N:I);x&&([R,V]=p.point(B+6+I,N)),y&&(_?V+=b%3===1?-24:104:V+=43),m&&(V+=21);let W=c.alien&&b===0&&p.kind==="town";W&&(R=p.x,V=p.z+45);let j=W?0:be(5.2*h/T.scale.x+b)*(.11+.37*Math.abs(ze(A)))*(1-F),Z=_?Math.atan2(B*ze(A),-4*be(A)):Math.atan2(-4*be(A),B*ze(A))+(x?Math.atan2(p.dx,p.dz):0),J=E?-Math.sign(N)*tn/2+(x?Math.atan2(p.dx,p.dz):0):L?Math.sign(N)*tn/2:Z+.83;T.position.set(c.x+R,e(c,R,V)+.14,c.y+V),T.rotation.y=Z+F*Math.atan2(be(J-Z),ze(J-Z)),W&&d&&d.copy(T.position),W&&(T.rotation.y=({velshari:1.13,skaari:-1.14,stone:1.04,rem:.39,thal:.23,arb:.22}[c.alien]||0)+.105*be(.68*h)),T.children[0].position.y=.075*Math.abs(j),C.stride.value=j,C.clock&&(C.clock.value=h);let G=E&&l!=="lite"&&Math.abs(be((h+3)*tn/180))<.43;C.gesture.value=F*(G?.65+1.98*Math.max(0,be(2*h+b)):E?.66+.49*be(4*h+b*3):M==="artisan"?.85+.47*be(h*7):L?1.04+.26*be(h*3):.44+.16*be(h*4)),C.blink.value=Math.max(0,.95-Math.abs((h+b*1.37)%(3.36+.31*(b%5))-2.24)*11),C.move?C.move(h,5.2*h/(T.scale.z*(C.stepScale||1))+b,U>=P?0:.48*Math.hypot(ze(A),(E||L?0:(a?3:4)/B)*be(A))):T.scale.y=T.scale.x*(1+.012*ze(4*h+b))}}}var{sin:Vi,cos:dr,PI:Cl,hypot:Na,atan2:zh}=Math,j6=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],Y6=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],Z6=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),i2=i=>{let t=i.sites.find(e=>e.kind==="town");return{id:i.id,x:i.x+t.x,z:i.y+t.z}},s2=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function r2(i,t,e,n){let s=j6.map(([w,b,T,C,M,E],L)=>{let B=n[w],_=n[Z6.get(w)];return{...i2(B),name:b,role:T,coat:"#"+C,hair:"#"+M,kind:E,style:L,line:Y6[L],trip:_&&{away:i2(_),a:s2(B),b:s2(_)}}}),r=n[7],a={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(a);let o=new Map,h=[a];for(let w of s)w.boat||(o.set(w.id,w),w.trip&&(o.set(w.trip.away.id,w),h.push(w)));function c(w,b){if(w.boat){let D=b*.084;return{x:w.x+66*dr(D),z:w.z+36*Vi(D),yaw:zh(-66*Vi(D),36*dr(D)),sailing:!0,to:7}}let T=w,C=(b+w.style*37)%360;if(w.trip){let{away:D,a:k,b:O}=w.trip;if(C>=90&&C<180||C>=270){let z=C<180,U=C%90/90,A=z?U:1-U;return{x:k.x+(O.x-k.x)*A,z:k.z+(O.z-k.z)*A,yaw:zh(O.x-k.x,O.z-k.z)+(z?0:Cl),sailing:!0,to:z?D.id:w.id}}C>=180&&(T=D)}let M=34+w.style%7*4,E=(b+w.style*7)%M,L=E<5,B=Math.max(0,E-5)/(M-5)*Cl*2+w.style,_=1.1+w.style%4*.4,P=16+w.style%6*2;return{x:T.x+_*dr(B),z:T.z+P*Vi(B),yaw:zh(-_*Vi(B),P*dr(B)),id:T.id,rest:L}}function f(w,b){let T=c(w,y(w,b));return(T.sailing?w.boat?"Off ":"Sailing to ":"")+n[T.to??T.id].name}let u,l,d,p,g,x,m;function y(w,b){if(w!==g||b<x||b>=x+21)return b;let T=b-x;if(T<7)return x;let C=(T-7)/14;return b-7*(1-C)*(1-C)*(1+2*C)}function S(w,b,T=!1){let C=c(w,b),{x:M,z:E,yaw:L,sailing:B}=C,_=B?56:w.kind==="giant"?18:10;return T&&(g=w,x=b),{x:M+(B?33:0),y:E+(B?_:Math.sign(dr(L)||1)*_),yaw:B?-.53:dr(L)>=0?0:Cl,pitch:B?.29:w.kind==="dwarf"?.59:w.kind==="giant"?.2:.47}}function v(w,b,T,C,M){u&&(u.visible=!1);let E,L;if(b){if(E=o.get(b.id),!E||(L=c(E,y(E,w)),L.id!==b.id||Na(T-L.x,C-L.z)>173))return""}else{let _=520;for(let P of h){let D=c(P,y(P,w));if(!D.sailing)continue;let k=Na(T-D.x,C-D.z);k<_&&(_=k,L=D,E=P)}if(!E)return""}let B=!!L.sailing;if((l!==E||B!==d||m!==M)&&(u&&(i.remove(u),u.traverse(_=>{_.isMesh&&_.geometry.dispose()}),p&&p.children[0].material.dispose()),p=E.boat?null:Fh(t,12+E.style,n[E.id],E.kind,E,null,M),u=B?J6(t,E.coat):p,B&&p&&(p.position.set(0,4.1,7),u.add(p)),i.add(u),l=E,d=B,m=M),u.visible=!0,u.rotation.y=L.yaw,B?(u.position.set(L.x,.35*Vi(1.55*w),L.z),u.rotation.z=.045*Vi(w*1.2)):u.position.set(L.x,e(b,L.x-b.x,L.z-b.y)+.12,L.z),p){let _=E===g&&w>=x&&w<x+7;p.userData.gesture.value=_?1.6+.46*Vi(w*6):L.rest?.47+.27*Vi(w*3+E.style):0,p.userData.stride.value=B||L.rest||_?0:.36*Vi(4.4*w)*Na(.14*Vi(L.yaw),dr(L.yaw)),p.userData.blink.value=Math.max(0,1-Math.abs((w+E.style)%4.4-1.21)*13),p.userData.move?.(w,4.4*w,B||L.rest||_?0:.36*Na(.14*Vi(L.yaw),dr(L.yaw)))}return Na(T-L.x,C-L.z)<(B?115:32)?E.name+" \xB7 "+E.role:""}return{list:s,update:v,meet:S,route:c,where:f,get current(){return l}}}function J6(i,t="#eb5943"){let e=new ie,n=new i,s="#ffc64c",r="#182843";for(let a of[-1,1]){n.part("round",r,a*4,1,0,2.2,3,15),n.part("round",s,a*4,2.5,0,2.35,1.4,15.4),n.bar(s,[a*4,3,10],[a*3,7,16],.47);for(let o=0;o<5;o++)n.part("ball","#66ddea",a*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let h=(l,d)=>[a*(.32+d*(10-7*l)),6+18*l,3-7*l+4*Vi(l*Cl)*d],c=o/8,f=c+.125,u=o===0||o===7?s:o===4?r:t;n.tri(h(c,0),h(c,1),h(f,1),u),n.tri(h(f,1),h(f,0),h(c,0),u)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),e.add(n.finish()),e}var Oh=new WeakMap,$6;// Painted botany. Each quadrant is a botanical cutting, rooted at (1/2, 0).
// The empty paper between stems is transparent, including in the shadow pass.
function botanicalSheet(){
 const sheet=document.createElement('canvas');sheet.width=sheet.height=1024;
 const c=sheet.getContext('2d'),r=rand(52433);
 c.fillStyle='#fff';c.fillRect(0,1008,16,16);
 const ink=(v,w=0)=>'rgb('+v+','+(v-w)+','+(v-w*.75)+')';
 function blade(x,y,a,L,w,v,petal=false){
  c.save();c.translate(x,y);c.rotate(a);
  const curl=(r()-.5)*w*.47;
  c.beginPath();c.moveTo(0,0);
  c.bezierCurveTo(-w*.73,-L*.36,-w*(petal?.68:.36),-L*.86,curl,-L);
  c.bezierCurveTo(w*.57,-L*.83,w*.62,-L*.36,0,0);
  c.fillStyle=ink(v-27);c.fill();
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(curl*.32,-L*.51,curl,-L);
  c.bezierCurveTo(w*.57,-L*.83,w*.62,-L*.36,0,0);
  c.fillStyle=ink(v+22,petal?5:0);c.fill();c.restore()
 }
 function stem(x,y,u,v,w){
  c.strokeStyle=ink(78,14);c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.stroke()
 }
 for(let tile=0;tile<4;tile++){
  c.save();c.translate(tile%2*512,Math.floor(tile/2)*512);
  c.beginPath();c.rect(7,7,498,498);c.clip();
  if(tile===3){
   // A pinna peels away from the rachis and curls back in the trade wind.
   stem(256,512,256,10,7);
   for(const side of [-1,1])for(let j=0;j<38;j++){
    let t=(j+r()*.48)/39,x=256,y=494-t*455;
    const l=(46+166*Math.sin(t*3.14)**.7)*(1-.19*r()),h=(1.05-t)*-43-50*t-r()*39;
    const X=x+l*side;
    c.beginPath();c.moveTo(x,y+7);c.quadraticCurveTo(x+l*.57*side,y+h*.43,X,y+h);
    c.quadraticCurveTo(x+l*.56*side,y+h*.45-16,x,y-8);
    c.fillStyle=ink(132+r()*121);c.fill()
   }
   c.restore();continue
  }
  const buds=[],pine=tile===2,pink=tile===1;
  if(!pine){
   // A bent leader bearing lateral stems, each of which carries its own
   // alternate leaves. Keep skylights between adjacent sprays of leaves.
   const knots=[[256,511],[242,408],[267,317],[244,235],[260,149],[233,60]];
   for(let i=1;i<knots.length;i++)stem(...knots[i-1],...knots[i],7-i);
   for(let j=0;j<10;j++){
    let [x,y]=knots[1+Math.floor(j/2)];
    const a=(j%2?1:-1)*(1.34-.085*j+.27*(r()-.5)),L=(125+r()*91)*(j>=8?.32:1);
    if(j>7)y+=60;
    for(let k=0;k<4;k++){
     const u=x+Math.sin(a+k*.12)*L/4,v=y-Math.cos(a+k*.12)*L/4;
     stem(x,y,u,v,4-k*.8);
     const d=a+(k%2?1:-1)*(.35+.73*r()),l=27+53*r();
     const p=u+Math.sin(d)*l,q=v-Math.cos(d)*l;
     stem(u,v,p,q,2.3);
     for(let h=0;h<5;h++){
      const t=.15+h*.21;
      buds.push([u+(p-u)*t,v+(q-v)*t,d+(h%2?1:-1)*(h===4?.07:.53+r()*.88),31+25*r(),21+15*r()])
     }
     x=u;y=v
    }
   }
  }else{
  let X=256,Y=510;
   for(let i=0;i<12;i++){
   const t=i/12,x=258+13*Math.sin(t*5),y=466-36*i;
   stem(X,Y,x,y,10-7*t);X=x;Y=y;
   for(const side of [-1,1]){
    const L=194*(.7+.29*r())*(1-t**2.3);
    const rise=62*(.62+.58*r());
    let u=x,v=y;
    for(let j=1;j<=6;j++){
     const q=j/6,a=x+side*L*q,b=y-rise*(q*.63+q*q*.37)+9*Math.sin(q*3+i);
     stem(u,v,a,b,5-q*3);
     const dir=Math.atan2(a-u,v-b);
      for(let k=0;k<12;k++){
       const f=r();buds.push([u+(a-u)*f,v+(b-v)*f,dir+(k%2?1:-1)*(.24+r()*.94),22+36*r(),5+8*r()])
      }
     u=a;v=b
    }
   }
  }
  }
  buds.sort((a,b)=>b[1]-a[1]);
  for(const [x,y,a,l,w] of buds){
   const v=139+82*r()+26*(1-y/512);
   if(pink&&r()<.59){
    const size=13+12*r();
    for(let j=0;j<5;j++)blade(x,y,a+j*1.257,size,size*.91,v+14,true);
    c.fillStyle='#ffc585';c.beginPath();c.arc(x,y,3,0,6.29);c.fill()
   }else blade(x,y,a,l,w,pink?v-41:v)
  }
  c.restore()
 }
 return sheet
}

// All parts use the existing batched material. No camera-facing foliage.
// Near and distant trees share the same primary forks and endpoints.
function growPainted(B,tint,type,style,fine,origin=[0,0,0],scale=1,seed=0,custom=null,bough=false){
 const {sin,cos,PI}=Math,r=rand(5384+style*751+seed*173);
 const pink=type==='sakura'||type==='candy',pine=type==='pine'||type==='snow',spire=type==='cypress',wet=type==='marsh',flat=type==='savanna',tall=type==='forest'||type==='cloudwood';
 const palm=type==='palm'||type==='canal'||type==='desert',thorn=type==='thorn';
 const bark=tint(pink?'#542c38':palm?'#996344':thorn?'#402f4d':'#593b34');
 const tones=custom||(
  palm?['#134139','#25743e','#7bbf35','#d3e44d']:
  pink?['#9f3f62','#eb789c','#ffc8d3','#fff4de']:
  type==='snow'?['#20435a','#528396','#d3edf4','#fffaff']:
  pine||spire?['#103941','#175c50','#3c9167','#94c968']:
  flat?['#6d4725','#9c7d22','#deac39','#ffde76']:
  type==='sky'||type==='gem'?['#243558','#267794','#46c9bf','#b6ffda']:
  type==='bamboo'?['#154637','#488340','#8fbd3c','#d6ec71']:
  [['#113a42','#226944','#70af38','#c8df62'],['#123d48','#257755','#52b864','#b7e36e'],['#712f29','#c25922','#ff9c28','#ffdf67'],['#123b44','#357048','#71a83b','#c7dd66'],['#193e53','#116655','#54af79','#bcdf86']][style%5]);
 const colors=tones.map(tint);
 const hue=t=>{t=Math.min(2.999,Math.max(0,t));return colors[t|0].clone().lerp(colors[(t|0)+1],t%1)};
 const at=(p,a,d,h)=>[p[0]+cos(a)*d,p[1]+h,p[2]+sin(a)*d];
 const mix=(a,b,t)=>a.map((x,i)=>x+(b[i]-x)*t);
 function vertex(p,c){B.push(origin[0]+scale*p[0],origin[1]+scale*p[1],origin[2]+scale*p[2],c)}
 // Transport a transverse frame along the wood. Lobed rings flare into buttresses.
 function wood(line,width,n=5){
  const norm=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)};
  const cross=([a,b,c],[x,y,z])=>[b*z-c*y,c*x-a*z,a*y-b*x];
  // Hermite interpolation at the parent fork rounds the transition from
  // upward growth to a spreading limb. Secondary twigs stay inexpensive.
  if(fine&&n>=5&&line.length>=5){
   const points=[],radii=[];
   for(let j=1;j<line.length;j++){
    const p=line[j-1],q=line[j],a=line[Math.max(0,j-2)],b=line[Math.min(line.length-1,j+1)];
    points.push(p,p.map((v,i)=>(9*(v+q[i])-a[i]-b[i])/16));
    radii.push(width[j-1],.47*width[j-1]+.53*width[j])
   }
   line=points.concat([line.at(-1)]);width=radii.concat(width.at(-1))
  }
  let prev,binormal=[0,0,1];
  for(let j=0;j<line.length;j++){
   const p=line[j],left=line[Math.max(0,j-1)],right=line[Math.min(j+1,line.length-1)];
   const axis=norm(right.map((x,i)=>x-left[i]));
   if(Math.abs(axis[2])>.94&&!j)binormal=[1,0,0];
   const u=norm(cross(axis,binormal));binormal=norm(cross(u,axis));
   const ring=[];
   for(let i=0;i<n;i++){
    const a=i*2*PI/n+.039*j,rad=width[j]*(1+.103*sin(i*13.1+j*.31));
    const pos=p.map((x,k)=>x+rad*(u[k]*cos(a)+binormal[k]*sin(a)));
    const color=bark.clone().multiplyScalar(.95+.37*cos(a+.5)+.32*sin(15*i)+.18*j/line.length);
    ring.push([pos,color])
   }
   if(prev)for(let i=0;i<n;i++){
    const k=(i+1)%n;
    for(const pair of [prev[i],ring[i],ring[k],prev[i],ring[k],prev[k]])vertex(...pair)
   }
   prev=ring
  }
 }
 // A folded fan with its midrib following a quadratic curve. Roll each fan
 // around the stem so the crown has volume even when seen from below.
 function spray(p,ang,length,rise,width,roll,arch,tone,tile=0,steps=fine?2:1){
  const left=tile%2*.5,bottom=tile>1?0:.5;
  let prev;
  for(let i=0;i<=steps;i++){
   const t=i/steps,h=rise*t+arch*4*t*(1-t),q=at(p,ang,length*t,h);
   const row=[-1,1].map(side=>{
    const twist=roll+(t-.4)*.83*sin(ang*7),span=width*(tile<2?.68+.43*sin(PI*t):1);
    const a=at(q,ang+PI/2,side*span*.5*cos(twist),side*span*.5*sin(twist));
    return [a,hue(tone+.96*t+.13*side+.18*sin(t*PI)),left+(side>0?.5:tile===2?.019:0),bottom+t*.5]
   });
   if(prev){
    const start=B.p.length/3,uv=[];
    for(const [pt,col,u,v] of [prev[0],row[0],prev[1],prev[1],row[0],row[1]]){
     vertex(pt,col);uv.push(u,v)
    }
    (B.sprays??=[]).push([start,null,uv])
   }
   prev=row
  }
 }
 if(bough){
  for(let j=0;j<9;j++){
   const a=seed+j*2.4,reach=7+2*sin(j*13+seed),h=3+4*cos(a*5);
   const mid=at([0,0,0],a+.31,reach*.52,h*.42),tip=at([0,0,0],a,reach,h);
   wood([[0,0,0],mid,tip],[.92,.51,.065],4);
   for(let k=0;k<7;k++)spray(k%2?mid:tip,a+2.4*k,5.7,2.2+3*sin(k+j),6.6,.7*cos(k+j),.88,.8+.59*sin(a*6+k),pink?1:0)
  }
  return
 }
 const base=[0,-2,0],foot=[0,.25,0];
 function roots(w){
  if(!fine)return;
  for(let j=0;j<5;j++){
   const a=j*2.4+style+.52*r(),L=w*(1.48+r()*1.25);
   wood([[0,w*(1.88+r()),0],at(foot,a,w*.79,.45*w),at(foot,a+.17,L*.73,-.34*w),at(foot,a+.29,L,-1.3*w)],[w*.52,w*.59,w*.41,.19],5)
  }
 }
 if(palm){
  const head=[2.8,15,.36];
  wood([base,foot,[-.61,3,0],[-.69,6,.32],[0,10,.68],[1.46,13,.56],head],[1.2,.97,.74,.58,.54,.45,.38],fine?9:4);
  for(let j=0;j<15;j++){
   const a=j*2.4,L=10.8-3.6*(j/15)**2+sin(j)*1.3;
   spray(head,a,L,-6.4+j*.96,4.7+r(),sin(j)*.42,3.1+r()*1.35,.58+j*.087,3,fine?6:3)
  }
  for(let j=0;j<3;j++)B.part('ball','#986329',origin[0]+(2.8+cos(j*2)*.57)*scale,origin[1]+14.5*scale,origin[2]+(.36+sin(j*2)*.57)*scale,.54*scale,.75*scale,.54*scale)
  return
 }
 if(type==='bamboo'){
  for(let i=0;i<5;i++){
   const a=i*2.4,p=at(base,a,2.1,0),h=17+sin(i*7)*5,tip=at(p,a,2,h+2);
   const shoot=[p,mix(p,tip,.42),mix(p,tip,.76),tip];
   if(fine)for(let k=1;k<4;k++)B.bar('#609348',...shoot.slice(k-1,k+1),.26);
   else B.bar('#609348',p,tip,.26);
   for(let k=0;k<(fine?10:4);k++)spray(mix(p,tip,.61+.37*k/(fine?10:4)),a+k*2.4,4.3,1,2.7,sin(k),.66,1.2,2)
  }
  return
 }
 if(pine||spire){
  const H=spire?26:28;
  wood([base,foot,[.24,5,.1],[-.23,14,0],[.13,21,.2],[0,H,0]],[1.45,1.08,.86,.58,.31,.05],fine?8:4);
  roots(.93);
  const n=spire?36:42;
  for(let j=0;j<n;j++){
   const t=(j+.4*sin(j*17))/n,a=j*2.4+style+.38*sin(j*15),origin=[sin(t*5)*.15,(spire?3.3:6.1)+t*(H-(spire?4.3:7.1)),.08];
   const len=(spire?2.85*(.8+.22*sin(t*4)):7.44)*(1-.88*t**(spire?4:1))*(.91+.13*sin(j*17));
   const rise=spire?6.5*(1-t**4):-.41*len+2.13+.66*sin(j*9);
   const tone=(type==='snow'?1.12:.37)+.85*t+.22*sin(a);
   const dir=spire?.84:1;
   if(fine&&j<33)wood([origin,at(origin,a,len*.51,rise*.52-.45),at(origin,a,len*.91,rise*.88)],[.23*(1-t),.13*(1-t),.035],3);
   for(let s of [-1,1])spray(origin,a+s*.19,len*1.19,rise,len*(spire?1.13:.77)+1,s*dir*.59,-.38,tone,2);
   if(fine)for(let s of [-1,1])spray(at(origin,a,len*.43,rise*.42-.39),a+s*.65,len*.57,1+rise*.58,len*.46+.63,s*.41,.33,tone+.42,2)
  }
  return
 }
 const H=tall?24:wet?13:flat?15:pink?13:16,spread=flat?1.32:wet?.87:1;
 const turn=style*1.34+seed*.816,thick=tall?1.78:1.23;
 const path=[base,foot,at(foot,turn,.57,H*.19),at(foot,turn+.26,1.32,H*.37),at(foot,turn+1.04,1.24,H*.51),at(foot,turn+2.06,1.64,H*.68),at(foot,turn+2.35,2.25,H*.86),at(foot,turn+2,2.8,H)];
 wood(path,[1.53,1.28,.94,.76,.58,.43,.26,.05].map(t=>t*thick),fine?13:4);
 roots(thick);
 const branches=9;
 for(let j=0;j<branches;j++){
  const a=j*2.4+turn+.44*sin(j*81+seed),t=j/branches;
  const split=2.32+t*4.66,p=mix(path[split|0],path[(split|0)+1],split%1),reach=spread*(7.8-4*t*t+2.53*sin(j*3.7+turn));
  const h=H*(flat?.97:.67+.47*t)+1.29*sin(j*5.4+turn);
  const shoulder=at(p,a-.36*cos(j),reach*.14,(h-p[1])*.33);
  const bend=at(p,a-.28*sin(j*4+1),reach*.39,(h-p[1])*(.51+.11*sin(j*4+1)));
  const elbow=at(p,a+.118*cos(j*7),reach*.71,(h-p[1])*.78);
  const end=at(p,a,reach,h-p[1]);
  const R=thick*(.47-.28*t);
  wood(fine?[p,shoulder,bend,elbow,end]:[p,elbow,end],fine?[R*1.07,R*.78,R*.51,R*.31,.045]:[R,R*.5,.08],fine?5:3);
  if(wet&&j<4){
   // Prop roots bow out from low on the trunk and turn down into the bank.
   const start=mix(path[2],path[3],.17+.21*j),toe=at(foot,a+.35,3.4+.84*cos(j*3),-1.45);
   const control=at(start,a-.21,2.9+.44*sin(j*3),.26);
   const curve=t=>mix(mix(start,control,t),mix(control,toe,t),t);
   wood([start,curve(.28),curve(.54),curve(.79),toe],[.64,.47,.35,.27,.15],fine?5:3)
  }
  for(let k=-1;k<=1;k++){
   if(thorn&&!fine&&k!==0)continue;
   const start=k===0?end:k<0?bend:elbow,b=a+k*(.84+.37*sin(j*4.1))+.18*sin(j);
   const L=(k===0?1.57:3.31)+.69*cos(10*j+k);
   const tip=at(start,b,L,(k===0?1.22:h-start[1])+.75*sin(a+k));
   const knee=at(mix(start,tip,.52),b+1.57,.26,.22);
   if(fine||thorn)wood([start,knee,tip],[R*.33,R*.16,.012],3);
   if(thorn){
    for(const sign of [-1,1])wood([knee,at(tip,b+sign,1.45,2.25)],[.14,.02],3);
    if(fine&&j%2===0)B.part('ball','#ff994f',...tip,.36,.75,.36);
    continue
   }
   const shade=.46+.81*t+.26*cos(b)+.13*sin(j*5)+(+pink)*.23;
   const size=(flat?1.23:tall?1.19:1)*(.95+.16*sin(j*9+k));
   const count=fine?6:2;
   for(let q=0;q<count;q++){
    const d=b+q*2.4,toward=sin(j*1.72+k*2.36+q*6.91),up=q%3===1;
    const l=size*(up?2.67:3.65)*(fine?1:1.38);
    const lift=(up?2.78:.98)+toward*1.39;
    spray(fine?(q%2?tip:knee):mix(start,tip,.44),d,l,lift*(flat?.48:1),size*(fine?4.35:7.2),.78*cos(d*3+j),.76+.26*toward,shade+(up?.34:0),pink?1:0)
   }
   if(fine&&!flat){
    const twig=at(tip,b+.87,1.82,1.83+sin(a));
    wood([knee,twig],[.118,.012],3);
    spray(twig,b+.93,2.56,.37+sin(j),3.02,.81,.31,shade+.5,pink?1:0)
   }
   if(fine&&(wet||pink||type==='cloudwood')&&k!==0){
    const droop=wet?3.3:2.2,mid=at(tip,b,1.44,-.34),last=at(mid,b+.26,.75,-droop*.63);
    wood([tip,mid,last],[.067,.036,.01],3);
    for(let l=0;l<2;l++){
     const v=mix(mid,last,l*.88),dir=b+(l-.5)*1.6;
     spray(v,dir,1.36,-droop*(.53+.29*cos(j+l)),1.84,.5*sin(l),.19,shade-.07,pink?1:0)
    }
   }
  }
 }
}

const botanyCache=new WeakMap();
let botanicalAtlas;
function Q6(){
 if(!oe)return new Ni(botanicalSheet());
 const sheet=document.createElement('canvas');sheet.width=sheet.height=512;
 const c=sheet.getContext('2d'),r=rand(6451);
 c.fillStyle='white';c.fillRect(0,448,64,64);
 function blade(x,y,a,l,w,t){
  c.save();c.translate(x,y);c.rotate(a);
  c.fillStyle='rgb('+t+','+t+','+t+')';
  c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(w,-l*.32,1,-l);
  c.quadraticCurveTo(-w*.82,-l*.64,0,0);c.fill();
  c.fillStyle='rgba(255,255,246,.45)';c.beginPath();c.moveTo(0,0);
  c.quadraticCurveTo(w,-l*.32,1,-l);c.fill();c.restore()
 }
 function smallLeaves(){
 for(let tile=0;tile<2;tile++){
  c.save();c.translate(tile===1?256:0,0);
  c.beginPath();c.rect(6,6,244,244);c.clip();
  c.strokeStyle='rgb(70,60,52)';
  const twig=[];
  for(let i=0;i<13;i++){
   const a=(r()-.5)*2.9,l=52+r()*52,x=128+Math.sin(a)*l,y=160-Math.cos(a)*l;
   c.lineWidth=2;c.beginPath();c.moveTo(128,170);c.quadraticCurveTo(128+Math.sin(a)*l*.3,160-l*.6,x,y);c.stroke();
   for(let j=0;j<44;j++){const t=.25+r()*.85,s=(r()-.5)*34;twig.push([128+Math.sin(a)*l*t+s*Math.cos(a),165-Math.cos(a)*l*t+s*Math.sin(a)+(r()-.5)*16,a])}
  }
  twig.forEach(([x,y,a],n)=>{
   const lit=95+Math.floor(150*n/twig.length*(.55+.45*r()));
   if(tile===1){for(let k=0;k<5;k++)blade(x,y,n+k*1.257,7+r()*2,6,lit+20);c.fillStyle='rgb('+lit+','+(lit-40)+','+(lit-40)+')';c.beginPath();c.arc(x,y,1.4,0,6.29);c.fill()}
   else blade(x,y,a+(r()-.5)*2.6,10+r()*8,5+r()*3,lit)
  });
  c.restore()
 }
 }
 smallLeaves();
 return new Ni(sheet)
}
function Bh(mat){
 if(!botanyCache.has(mat)){
  const m=mat.clone();
  m.onBeforeCompile=shader=>{
   mat.onBeforeCompile(shader);
   shader.fragmentShader=shader.fragmentShader.replace("#include <emissivemap_fragment>",'#include <emissivemap_fragment>\n if(vMapUv.x+vMapUv.y>.001)totalEmissiveRadiance+=diffuseColor.rgb*'+(oe?'.05':'.31')+';')
  };
  m.customProgramCacheKey=()=>mat.customProgramCacheKey()+"-sprays";
  m.map=botanicalAtlas??=Q6();m.alphaTest=.39;botanyCache.set(mat,m)
 }
 return botanyCache.get(mat)
}
function o2(B){
 const uv=new Float32Array(2*B.p.length/3);
 for(const [i,x,custom] of B.sprays)uv.set(custom||[x,.5,x,1,x+.5,.5,x+.5,.5,x,1,x+.5,1],2*i);
 return uv
}
function K6(){let i=ui.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=ce.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var t8=`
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
}`;function c2(i,t,e,n,s,r){K6(),i.info.autoReset=!1;let a=new sr(1,1,$i),o=new Ei(1,1,{depthTexture:a}),h=new rr,c=new ir,f=new se,u=new In({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:f},dusk:n,night:s,other:r},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:t8,depthWrite:!1,depthTest:!1}),l=new Pe(new us(2,2),u);return l.frustumCulled=!1,h.add(l),()=>{let{width:d,height:p}=i.domElement;!d||!p||((o.width!==d||o.height!==p)&&(o.setSize(d,p),f.set(1/d,1/p)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(h,c))}}function l2(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let h=0;h<12;h++){let c=(h+.36*i())*e/12,f=h%3===0?72+i()*54:19+i()*27,u=68+i()*98;for(let l=0;l<18;l++){let d=i()*2-1,p=(1-d*d)*f*(.5+.54*i()),g=14+i()*25+f*.12;r.push([c+u*d,213-p,g*1.21,g]);for(let x=0;x<3;x++)r.push([c+u*d+i()*g*1.6-g*.8,213-p-g*.74,g*.51,g*(.22+i()*.3)])}}function a(h,c,f,u,l){s.fillStyle=l;for(let d of[0,-e,e])h+d+f<0||h+d-f>e||(s.beginPath(),s.ellipse(h+d,c,f,u,-.1,0,Math.PI*2),s.fill())}for(let[h,c,f,u]of r)a(h+1,c-2,f+1,u+1,"#ffff00");for(let[h,c,f,u]of r)a(h,c,f,u,"#ff0000");for(let[h,c,f,u]of r)a(h-4,c+6,f*.96,u*.91,"#db0000");for(let[h,c,f,u]of r)a(h-8,c+15,f*.94,u*.86,"#9b0000");for(let[h,c,f,u]of r)a(h-9,c+21,f*.88,u*.83,"#400000");for(let h=0;h<170;h++)a(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new Ni(t);return o.wrapS=Ui,{value:o}}function f2({watch:i,focus:t,wind:e,grain:n,blankRoad:s}){return{built:(c=!1)=>f=>{f.uniforms.guard=i,f.uniforms.focus=t,f.uniforms.brushMap=n,f.uniforms.clock=e,Ua(f),f.vertexShader=`attribute float mat; varying float stuff; varying vec3 surface,own;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;own=position;stuff=mat;`),f.fragmentShader="const bool SOLID="+c+`;
`+Ho+`uniform sampler2D brushMap; uniform float clock; uniform vec3 guard,focus; varying float stuff; varying vec3 surface,own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},cliffs:c=>{Ua(c),c.uniforms.grain=n,c.vertexShader=`varying vec3 own;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 own=position;`),c.fragmentShader=Ho+`uniform sampler2D grain; varying vec3 own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump*1.2);")},land:function(c){Ua(c),c.uniforms.grain=n,c.uniforms.routes={value:this.userData.routes||s},c.uniforms.cell={value:this.userData.cell||new se},c.uniforms.clock=e,c.vertexShader=`varying vec3 localPos,lie; varying vec2 shore;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localPos=position; lie=normal; shore=uv;`),c.fragmentShader=Ho+`uniform sampler2D grain,routes; uniform vec2 cell; uniform float clock; varying vec3 localPos,lie; varying vec2 shore;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},greens:(c=!1)=>f=>{Ua(f),f.uniforms.breeze=e,f.uniforms.washMap=n,f.uniforms.guard=i,f.uniforms.focus=t,f.vertexShader=`attribute float mat; varying float stuff; varying vec3 foliage,own,heart,lay,trunk; varying vec3 bend; uniform float breeze;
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
 `),c&&(f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>","if(stuff>9.5&&stuff<12.5){vec4 shotTexel=texture2D(map,vMapUv);diffuseColor*=shotTexel;}")),f.fragmentShader=Ho+`uniform sampler2D washMap; varying float stuff; varying vec3 foliage,own,heart,bend,lay,trunk; uniform vec3 guard,focus;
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
  #include <opaque_fragment>`)}}}var h2=i=>i+`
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
}`,u2=i=>i+Ho+`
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
}`;var{sin:pn,cos:d2,PI:Hs}=Math,Ce=(i,t,e,n=0)=>[i[0]+e*d2(t),i[1]+n,i[2]+e*pn(t)],p2=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Wo=(i,t=1)=>new Tt(i).multiplyScalar(t);function Rl(i,t,e,n,s){function r(c,f,u,l,d=13,p=null){let g=new nt().subVectors(new nt(...f),new nt(...c)).cross(new nt(...u).sub(new nt(...c))).normalize(),x=0;for(let m of[c,f,u])i.push(...m),t.push(g.x,g.y,g.z),p?n.push(...p[x++]):n.push(0,0),e.push(l.r,l.g,l.b),s.push(d)}function a(c,f,u,l=9,d=0){let p;c.forEach(([g,x,m,y,S=1],v)=>{let w=Array.from({length:f},(b,T)=>Ce([g,x,m],T*2*Hs/f,y*(1+(T%2?d:0))));if(v)for(let b=0;b<f;b++){let T=(b+1)%f,C=Wo(u,S*(.91+.09*d2(b*2.4)));r(p[b],w[b],p[T],C,l),r(p[T],w[b],w[T],C,l)}p=w})}function o(c,f,u,l,d,p){let g=p2(c,f,.44);g[1]+=d;let x=Ce(g,u,l),m=Ce(g,u,-l),y=c[1]>4?13.1:13;r(c,x,f,p,y,[[0,0],[-1,.44],[0,1]]),r(c,f,m,p.clone().multiplyScalar(.78),y,[[0,0],[0,1],[1,.44]])}function h(c,f,u,l,d,p){let g=(x,m)=>Ce(Ce(c,f,x*u,l*x+.54*pn(Hs*x)),f+Hs/2,d*m*pn(Hs*x),-.14*Math.abs(m)*pn(Hs*x));for(let x of[-1,1]){let m=g(.38,x),y=g(.76,x),S=g(.62,0),v=g(1,0),w=[x,.38],b=[x,.76],T=[0,.62];r(c,m,S,p,13.25,[[0,0],w,T]),r(S,m,y,p,13.25,[T,w,b]),r(S,y,v,p,13.25,[T,b,[0,1]])}}return{tri:r,stem:a,blade:o,rosette:h}}function Pl(i,t,e,n){let s=[],r=[],a=[],o=[],h=[],{tri:c,stem:f,blade:u}=Rl(s,r,a,o,h),l=t*.37;if(i==="palm"){let p=2.8+1.6*pn(l),g=[0,-2,0],x=[p,19,1],m=v=>[p*v*v-.72*pn(Hs*v),19*v,v],y=[[...g,1.68]],S=e?16:4;for(let v=0;v<=S;v++){let w=v/S,b=.99-.45*w+.66*Math.exp(-14*w);e&&v&&y.push([...m(w-.012),b*1.13,.76]),y.push([...m(w),b,1+.16*pn(23*w)])}f(y,e?8:5,"#937252");for(let v=0;v<14;v++){let w=l+v*2.4,b=13.7-v*.52+pn(v*19),T=3+v*.65,C=Wo(v<3?"#887338":v<9?"#517732":"#89ab42",.85+.15*pn(v)),M=L=>Ce(x,w+L*.14,b*L,T*L+14*L*(1-L)-9*L*L),E=e?10:4;for(let L=0;L<E;L++){let B=L/E,_=M(B),P=M((L+1)/E);for(let D of[-1,1]){let k=D*(.35+1.7*pn((B+.07)*Hs))*(1-.25*B),O=(A,F)=>Ce(M(A),w+Hs/2,F,-Math.abs(F)*.29),z=O(B,k*.64),U=O((L+1)/E,L===E-1?0:k*.64);if(c(_,z,P,C),c(z,U,P,C),e){let A=O(Math.min(1,B+.16),k*1.38);A[1]-=.6+.42*pn(v*7+L),c(_,P,A,C.clone().multiplyScalar(.83+.22*pn(L*17+v)))}}}}if(e)for(let v=0;v<6;v++){let[w,b,T]=Ce(x,v*2.4,.84,-1.5+.39*pn(v));f([[w,b-.72,T,.12],[w,b,T,.61],[w,b+.82,T,.23]],6,"#8a7034",13)}}else if(i==="bamboo")for(let p=0;p<(e?6:4);p++){let g=l+p*2.4,x=19+5*pn(p*7+l),m=S=>Ce([0,S*x,0],g,2.2+S*S*(1.6+pn(p))),y=[[...m(-.1),.38]];for(let S=1;S<=10;S++){let v=S*.1,w=.36-.2*v;e&&y.push([...m(v-.009),w*1.28,1.58]),(e||S===5||S===10)&&y.push([...m(v),w,.82])}f(y,e?6:4,p%2?"#83924a":"#566e34",13);for(let S=0;S<(e?9:6);S++){let v=1-S*.067,w=g+2.4*S,b=m(v),T=Ce(b,w,3.7+pn(S),1.72);c(Ce(b,w+1.57,.14),b,T,Wo("#606b30"));for(let C=0;C<(e?10:4);C++){let M=w+(C%2?1:-1)*(.53+pn(C)*.33),E=p2(b,T,.21+.077*C);u(E,Ce(E,M,2.4+pn(C+S),.35+pn(C*5)),M+1.57,e?.22:.41,.53,Wo(C%3?"#678935":"#95ad4b"))}}}else if(i==="cactus"){let p="#487953";for(let g=0;g<4;g++){let x=l+g*2.4,m=g?7+g*1.9:16,y=g?.83:1.38,[S,,v]=Ce([0,0,0],x,g?3.8:0),w=g?[[0,m-6,0,.48],[S*.85,m-5,v*.85,y]]:[[0,-2,0,y]];if(w.push([S,m-3.6,v,y],[S,m,v,y*.91],[S,m+.74*y,v,.56*y],[S,m+y,v,.01]),f(w,e?20:8,p,13,.18),e)for(let b=0;b<6;b++)u([S,m+y,v],Ce([S,m+y,v],b,.55,.4),b+1.57,.23,.12,Wo("#ee8667"))}}else if(i==="spore"){let p=["#ad4536","#754579","#d68841","#b64d65","#557193"][n];for(let g=0;g<(e?4:1);g++){let x=g?.19+.08*pn(g):1,[m,,y]=Ce([0,0,0],l+g*2.4,g?5:0),S=([v,w,b])=>[m+x*.92*pn(v*.16),x*v,y,x*w,b];if(f([[-3,2.6],[1,2.1],[7,1.24],[11,2.22],[13,1.63]].map(S),e?10:6,"#dbc49c",13),f([[11.4,1.4,.6],[12,6.4],[12.8,8.1]].map(S),e?20:9,"#e5c79e",13),f([[12.8,8.1,.63],[14,7.8],[16.3,6.3],[17.8,3.3],[18.1,.01]].map(S),e?20:9,p,13),e)for(let v=0;v<36;v++){let w=v*Hs/18;c(Ce(S([12.77]),w,8*x),Ce(S([11.4]),w,1.6*x),Ce(S([12.77]),w+.06,8*x),Wo("#936043"))}}}else return null;for(let p=0;p<h.length;p++)h[p]===13&&(h[p]=12.75);let d=new Fe;for(let[p,g,x]of[["position",s,3],["normal",r,3],["color",a,3],["uv",o,2],["mat",h,1]])d.setAttribute(p,new ee(g,x));return d.userData.solidPlant=!0,d}var Fa=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(t){this.m_w=123456789+t&this.mask,this.m_z=987654321-t&this.mask}random(t=1,e=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(t-e)*n+e}};var Xo=class{constructor(t=new nt,e=new an,n=0,s=0,r=0,a=0,o=0){this.origin=t.clone(),this.orientation=e.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=a,this.segmentCount=o}};var za={Single:"single",Double:"double"},qo={Deciduous:"deciduous",Evergreen:"evergreen"};var Oa=class{constructor(){this.seed=0,this.type=qo.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:za.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(t,e=this){for(let n in t)if(t.hasOwnProperty(n)&&e.hasOwnProperty(n)){let s=t[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,e[n]):e[n]=s}}};var Il=class extends ie{constructor(t){super(),this.name="Trellis",this.options=t,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let t=this.options;this.dispose(),this.material=new kr({color:t.color,roughness:.8}),this.hCylinderGeo=new Ps(t.cylinderRadius,t.cylinderRadius,t.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new Ps(t.cylinderRadius,t.cylinderRadius,t.height,8);let e=Math.floor(t.height/t.spacing)+1;for(let s=0;s<e;s++){let r=s*t.spacing,a=new Pe(this.hCylinderGeo,this.material);a.position.set(t.position.x,t.position.y+r,t.position.z),this.add(a)}let n=Math.floor(t.width/t.spacing)+1;for(let s=0;s<n;s++){let r=-t.width/2+s*t.spacing,a=new Pe(this.vCylinderGeo,this.material);a.position.set(t.position.x+r,t.position.y+t.height/2,t.position.z),this.add(a)}}getNearestPoint(t){let e=this.options,n=e.position.x,s=e.position.y,r=e.position.z,a=n-e.width/2,o=n+e.width/2,h=s,c=s+e.height,f=Math.max(a,Math.min(o,t.x)),u=Math.max(h,Math.min(c,t.y)),l=Math.round((u-h)/e.spacing)*e.spacing+h,d=Math.max(h,Math.min(c,l)),p=Math.round((f-a)/e.spacing)*e.spacing+a,g=Math.max(a,Math.min(o,p)),x=new nt(f,d,r),m=new nt(g,u,r),y=t.distanceTo(x),S=t.distanceTo(m);return y<S?x:m}dispose(){this.children.forEach(t=>{t.geometry&&(t.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var Ll=class i extends ie{rng;options;branchQueue=[];constructor(t=new Oa){super(),this.name="Tree",this.branchesMesh=new Pe,this.leavesMesh=new Pe,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=t}update(t){let e=this.leavesMesh.material.userData.shader;e&&(e.uniforms.uTime.value=t)}loadPreset(t){throw Error("Presets are not bundled")}loadFromJson(t){this.options.copy(t),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:za.Single}}];generate(){this.#i(),this.#e();let t=this.#n();this.branches=t.branches,this.leaves=t.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(t=i.defaultLODLevels){this.#i(),this.#e();let e=this.#r(),n=this.#o();this.lod=new Oc,this.lod.name="TreeLOD",[...t].sort((r,a)=>(r.distance??0)-(a.distance??0)).forEach((r,a)=>{let o=this.#n(r.detail??{}),h,c;a===0?(this.branches=o.branches,this.leaves=o.leaves,h=this.branchesMesh,c=this.leavesMesh,h.geometry.dispose(),h.material.dispose(),c.geometry.dispose(),c.material.dispose()):(h=new Pe,c=new Pe),h.geometry=this.#t(o.branches),h.material=e,c.geometry=this.#t(o.leaves),c.material=n;for(let u of[h,c])u.castShadow=!0,u.receiveShadow=!0;let f=new ie;f.add(h,c),this.lod.addLevel(f,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(t={}){this.skeleton||this.#e();let e=this.#n(t);return{branches:this.#t(e.branches),leaves:this.#t(e.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(t=>{for(let e of t.object.children)e===this.branchesMesh||e===this.leavesMesh||e.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#e(){for(this.skeleton={branches:[],leaves:[]},this.rng=new Fa(this.options.seed),this.branchQueue.push(new Xo(new nt,new an,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let t=this.branchQueue.shift();this.#a(t)}}#n(t={}){let e=Math.max(1,Math.floor(t.sectionStride??1)),n=t.segmentFactor??1,s=Math.max(1,Math.floor(t.leafStride??1)),r=t.leafScale??1,a=t.billboard??this.options.leaves.billboard,o={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},h={verts:[],normals:[],indices:[],uvs:[]};for(let c of this.skeleton.branches)this.#l(o,c,e,n);for(let c=0;c<this.skeleton.leaves.length;c+=s)this.#c(h,this.skeleton.leaves[c],r,a);return{branches:o,leaves:h}}#a(t){let e=t.orientation.clone(),n=t.origin.clone(),s=t.length/t.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let a=0;a<=t.sectionCount;a++){let o=t.radius;a===t.sectionCount&&t.level===this.options.branch.levels?o=.001:this.options.type===qo.Deciduous?o*=1-this.options.branch.taper[t.level]*(a/t.sectionCount):this.options.type===qo.Evergreen&&(o*=1-a/t.sectionCount),r.push({origin:n.clone(),orientation:e.clone(),radius:o}),n.add(new nt(0,s,0).applyEuler(e));let h=Math.max(1,1/Math.sqrt(o))*this.options.branch.gnarliness[t.level];e.x+=this.rng.random(h,-h),e.z+=this.rng.random(h,-h);let c=new ye().setFromEuler(e),f=new ye().setFromAxisAngle(new nt(0,1,0),this.options.branch.twist[t.level]);c.multiply(f);let u=new nt(0,1,0).applyQuaternion(c),l=new nt().copy(this.options.branch.force.direction).normalize(),d=new nt().crossVectors(u,l),p=d.length();if(p>1e-6){d.divideScalar(p);let g=Math.atan2(p,u.dot(l)),x=this.options.branch.force.strength/o,m=Math.max(-g,Math.min(g,x));c.premultiply(new ye().setFromAxisAngle(d,m))}if(this.options.trellis.enabled){let g=this.calculateTrellisForce(n,o);if(g){let x=new ye().setFromUnitVectors(new nt(0,1,0),g.direction);c.rotateTowards(x,g.strength)}}e.setFromQuaternion(c)}if(this.skeleton.branches.push({sections:r,segmentCount:t.segmentCount,baseRadius:t.radius}),this.options.type==="deciduous"){let a=r[r.length-1];t.level<this.options.branch.levels?this.branchQueue.push(new Xo(a.origin,a.orientation,this.options.branch.length[t.level+1],a.radius,t.level+1,t.sectionCount,t.segmentCount)):this.#s(a.origin,a.orientation)}t.level===this.options.branch.levels?this.generateLeaves(r):t.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[t.level],t.level+1,r)}generateChildBranches(t,e,n){let s=this.rng.random(),r=this.options.branch.start[e],a=(1-r)/t,o=this.shuffledIndices(t);for(let h=0;h<t;h++){let c=r+(h+this.rng.random())*a,f=Math.floor(c*(n.length-1)),u,l;u=n[f],f===n.length-1?l=u:l=n[f+1];let d=(c-f/(n.length-1))/(1/(n.length-1)),p=new nt().lerpVectors(u.origin,l.origin,d),g=this.options.branch.radius[e]*((1-d)*u.radius+d*l.radius),x=new ye().setFromEuler(u.orientation),m=new ye().setFromEuler(l.orientation),y=new an().setFromQuaternion(m.slerp(x,d)),S=this.rng.random(.5,-.5),v=2*Math.PI*(s+(o[h]+S)/t),w=new ye().setFromAxisAngle(new nt(1,0,0),this.options.branch.angle[e]/(180/Math.PI)),b=new ye().setFromAxisAngle(new nt(0,1,0),v),T=new ye().setFromEuler(y),C=new an().setFromQuaternion(T.multiply(b.multiply(w))),M=this.options.branch.length[e]*(this.options.type===qo.Evergreen?1-c:1);this.branchQueue.push(new Xo(p,C,M,g,e,this.options.branch.sections[e],this.options.branch.segments[e]))}}generateLeaves(t){let e=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,a=this.shuffledIndices(n);for(let o=0;o<n;o++){let h=s+(o+this.rng.random())*r,c=Math.floor(h*(t.length-1)),f,u;f=t[c],c===t.length-1?u=f:u=t[c+1];let l=(h-c/(t.length-1))/(1/(t.length-1)),d=new nt().lerpVectors(f.origin,u.origin,l),p=new ye().setFromEuler(f.orientation),g=new ye().setFromEuler(u.orientation),x=new an().setFromQuaternion(g.slerp(p,l)),m=this.rng.random(.5,-.5),y=2*Math.PI*(e+(a[o]+m)/n),S=new ye().setFromAxisAngle(new nt(1,0,0),this.options.leaves.angle/(180/Math.PI)),v=new ye().setFromAxisAngle(new nt(0,1,0),y),w=new ye().setFromEuler(x),b=new an().setFromQuaternion(w.multiply(v.multiply(S)));this.#s(d,b)}}#s(t,e){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:t.clone(),orientation:e.clone(),size:n})}#c(t,e,n,s){let r=t.verts.length/3,{origin:a,orientation:o}=e,h=e.size*n,c=h,f=h,u=l=>{let d=[new nt(-c/2,f,0),new nt(-c/2,0,0),new nt(c/2,0,0),new nt(c/2,f,0)].map(v=>v.applyEuler(new an(0,l,0)).applyEuler(o).add(a));t.verts.push(d[0].x,d[0].y,d[0].z,d[1].x,d[1].y,d[1].z,d[2].x,d[2].y,d[2].z,d[3].x,d[3].y,d[3].z);let p=new nt(0,0,1).applyEuler(o),g=this.options.leaves.roundedNormals,x=g?new nt().copy(p).add(d[0]).sub(a).normalize():p,m=g?new nt().copy(p).add(d[1]).sub(a).normalize():p,y=g?new nt().copy(p).add(d[2]).sub(a).normalize():p,S=g?new nt().copy(p).add(d[3]).sub(a).normalize():p;t.normals.push(x.x,x.y,x.z,m.x,m.y,m.z,y.x,y.y,y.z,S.x,S.y,S.z),t.uvs.push(0,1,0,0,1,0,1,1),t.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};u(0),s===za.Double&&u(Math.PI/2)}shuffledIndices(t){let e=Array.from({length:t},(n,s)=>s);for(let n=t-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}#l(t,e,n,s){let{sections:r,segmentCount:a,baseRadius:o}=e,h=Math.max(3,Math.round(a*s)),c=Math.max(1,Math.round(o*this.options.bark.textureScale.x)),f=[];for(let m=0;m<r.length;m+=n)f.push(r[m]);(r.length-1)%n!==0&&f.push(r[r.length-1]);let u=t.verts.length/3;for(let m=0;m<f.length;m++){let y=f[m],S;for(let v=0;v<h;v++){let w=2*Math.PI*v/h,b=new nt(Math.cos(w),0,Math.sin(w)).multiplyScalar(y.radius).applyEuler(y.orientation).add(y.origin),T=new nt(Math.cos(w),0,Math.sin(w)).applyEuler(y.orientation).normalize(),C=new se(v/h*c,m%2===0?0:1);t.verts.push(...Object.values(b)),t.normals.push(...Object.values(T)),t.uvs.push(...Object.values(C)),v===0&&(S={vertex:b,normal:T,uv:C})}t.verts.push(...Object.values(S.vertex)),t.normals.push(...Object.values(S.normal)),t.uvs.push(c,S.uv.y)}let l,d,p,g,x=h+1;for(let m=0;m<f.length-1;m++)for(let y=0;y<h;y++)l=u+m*x+y,d=u+m*x+(y+1),p=l+x,g=d+x,t.indices.push(l,p,d,d,p,g)}#t(t){let e=new Fe;return e.setAttribute("position",new on(new Float32Array(t.verts),3)),e.setAttribute("normal",new on(new Float32Array(t.normals),3)),e.setAttribute("uv",new on(new Float32Array(t.uvs),2)),e.setIndex(new on(new Uint16Array(t.indices),1)),e.computeBoundingSphere(),e}#r(){let t=new kr({name:"branches",flatShading:this.options.bark.flatShading,color:new Tt(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let e=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=Ui,r.wrapT=Ui,r.repeat.x=1,r.repeat.y=1/e.y,r):null;n.color&&(t.map=s(n.color)),n.ao&&(t.aoMap=s(n.ao)),n.normal&&(t.normalMap=s(n.normal)),n.roughness&&(t.roughnessMap=s(n.roughness),t.metalnessMap=t.roughnessMap)}return t}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#t(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#o(){let t=new kr({name:"leaves",map:this.options.leaves.map??null,color:new Tt(this.options.leaves.tint),side:Pn,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return t.onBeforeCompile=e=>{e.uniforms.uTime={value:0},e.uniforms.uWindStrength={value:new nt(.5,0,.5)},e.uniforms.uWindFrequency={value:.5},e.uniforms.uWindScale={value:70},e.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},e.vertexShader=`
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
`+e.fragmentShader.replace("#include <normal_fragment_begin>",ce.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(t.userData,"shader",{value:e,configurable:!0,enumerable:!1})},t}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#t(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#o(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new Il(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(t){let e=this.options.trellis,n=e.position.x,s=e.position.y,r=e.position.z,a=n-e.width/2,o=n+e.width/2,h=s,c=s+e.height,f=Math.max(a,Math.min(o,t.x)),u=Math.max(h,Math.min(c,t.y)),l=Math.round((u-h)/e.spacing)*e.spacing+h,d=Math.max(h,Math.min(c,l)),p=Math.round((f-a)/e.spacing)*e.spacing+a,g=Math.max(a,Math.min(o,p)),x=new nt(f,d,r),m=new nt(g,u,r),y=t.distanceTo(x),S=t.distanceTo(m);return y<S?x:m}calculateTrellisForce(t,e){let n=this.options.trellis,s=this.getNearestTrellisPoint(t),r=t.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let a=new nt().subVectors(s,t).normalize(),o=1-Math.pow(r/n.force.maxDistance,n.force.falloff),h=n.force.strength*o/e;return{direction:a,strength:h}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};var{sin:Nl,cos:jo,PI:Ul}=Math,m2=(()=>{if(!oe)return null;let i=new qn;i.colorSpace=Rn,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=Si;{let e=new Image;e.onload=()=>{i.dispose(),i.image=e,i.needsUpdate=!0},e.src="textures/foliage.webp"}let t=document.createElement("canvas");return t.width=t.height=2,i.image=t,i.needsUpdate=!0,i})(),e8={ash:[0,1],aspen:[1,1],oak:[2,1],pine:[0,0],blossom:[1,0],grass:[2,0]},Dl=.004,Vh=(i,t,e)=>{let[n,s]=e8[i];return[(n+Dl+t*(1-2*Dl))/3,(s+Dl+e*(1-2*Dl))/2]},n8={oak:{cell:"oak",h:20,r:1.5,kids:[7,5],ang:[58,52],len:[15,9],start:[.34,.12],gnarl:[.03,.12,.16],leaf:7.4,n:6,up:.012},ash:{cell:"ash",h:25,r:1.2,kids:[8,5],ang:[46,48],len:[13,8],start:[.3,.15],gnarl:[.02,.09,.12],leaf:7.6,n:6,up:.018},aspen:{cell:"aspen",h:24,r:1.05,kids:[8,5],ang:[50,48],len:[11,7.4],start:[.26,.12],gnarl:[.02,.08,.1],leaf:6.6,n:6,up:.016},blossom:{cell:"blossom",h:13.5,r:1.35,kids:[7,6],ang:[62,50],len:[14.5,8.6],start:[.3,.14],gnarl:[.07,.17,.2],leaf:7,n:6,up:.008},spread:{cell:"ash",h:19,r:1.4,kids:[9,6],ang:[70,46],len:[14,7.5],start:[.62,.4],gnarl:[.05,.12,.12],leaf:5.6,n:8,up:.004},column:{cell:"ash",h:30,r:.95,kids:[24,3],ang:[24,30],len:[7,3.6],start:[.1,.1],gnarl:[.01,.05,.08],leaf:5,n:4,up:.05},pine:{cell:"pine",h:34,r:1.05,kids:[46],ang:[104],len:[13.5],start:[.16],gnarl:[.015,.04],leaf:5.2,n:7,up:-.006,evergreen:!0},bare:{cell:null,h:19,r:1.7,kids:[8,5],ang:[58,54],len:[14,9],start:[.3,.1],gnarl:[.12,.28,.3],leaf:0,n:0,up:.004}};function i8(i,t){let e=n8[i],n=new Ll,s=n.options,r=e.kids.length,a=(o,h)=>Object.fromEntries([0,1,2,3].map(c=>[c,o[c]??h]));return s.seed=t,s.type=e.evergreen?"evergreen":"deciduous",Object.assign(s.branch,{levels:r,angle:a([0,...e.ang],30),children:a(e.kids,0),gnarliness:a(e.gnarl,.1),length:a([e.h*(e.evergreen?1:r>1?r-1:1),...e.len],2),radius:a(e.evergreen?[e.r,.34]:[e.r,.62,.6],.6),sections:a(e.evergreen?[9,4]:[7,5,3],2),segments:a(e.evergreen?[7,3]:[8,5,3],3),start:a([0,...e.start],.1),taper:a([.62,.6,.7],.7),twist:a([],0)}),s.branch.force.direction={x:0,y:1,z:0},s.branch.force.strength=e.up,Object.assign(s.leaves,{count:e.n,start:e.evergreen?.12:.2,size:e.leaf||1,sizeVariance:.35,angle:e.evergreen?34:46,billboard:"double"}),n.createGeometry({leafStride:1e6}),[n,e]}function si(i,t,e,{tint:n="#ffffff",size:s=1,snow:r=!1,dye:a=!1,flat:o=0,marsh:h=!1}={}){let[c,f]=i8(i,t),u=c.skeleton.branches,l=u.slice();e?c.skeleton.branches=u.filter(E=>E.baseRadius>.09):c.skeleton.branches=u.filter((E,L)=>L===0||!f.cell&&E.baseRadius>.42);let{branches:d,leaves:p}=c.createGeometry(e?{leafStride:1}:{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:1.91,billboard:"single"});c.skeleton.branches=l;let g=[],x=[],m=[],y=[],S=[],v=Array.isArray(n)?new Tt().setRGB(...n):new Tt(n),w=f.h*.5,b=E=>o&&E>w?w+(E-w)*o:E,T=E=>o&&E>w?.86:1,C=new Tt(i==="bare"?"#4b4038":i==="aspen"?"#a59c8d":"#6d5a4b"),M=(E,L)=>{let B=E.attributes.position,_=E.attributes.normal,P=E.attributes.uv,D=E.index;for(let k=0;k<D.count;k++){let O=D.getX(k),z=B.getY(O);if(g.push(B.getX(O)*s*T(z),b(z)*s-1.2,B.getZ(O)*s*T(z)),S.push(_.getX(O),_.getY(O),_.getZ(O)),L){let U=(Math.imul(O>>2,2654435761)>>>0)/4294967296,A=(.81+.36*U)*(.78+.27*Math.min(1,z/f.h))*(.9+.2*P.getY(O));x.push(v.r*A,v.g*A*(r?1:.96+.08*U),v.b*A),m.push(...Vh(f.cell,P.getX(O),P.getY(O))),y.push((r?11:10)+(a?.3:0))}else x.push(C.r,C.g,C.b),m.push(0,0),y.push(vi.bark)}};if(M(d,!1),f.cell&&M(p,!0),e){let{stem:E}=Rl(g,S,x,m,y);for(let L=0;L<7;L++){let B=t+L*2.4,_=f.r*s,P=h?[[4.6,-1,.18],[3.4,2.5,.38],[1.4,4.3,.52],[0,6,.6]]:[[3.1*_,-1,.07],[1.67*_,.22,.34*_],[.62*_,1.06*_,.51*_],[.12*_,2.7*_,.33*_]];E(P.map(([D,k,O])=>[...Ce([0,k,0],B,D),O]),5,C)}}return Hh(g,S,x,m,y)}function Hh(i,t,e,n,s){let r=new Fe;for(let[a,o,h]of[["position",i,3],["normal",t,3],["color",e,3],["uv",n,2],["mat",s,1]])r.setAttribute(a,new ee(o,h));return r.userData.photo=!0,r}function kl(i,{tint:t="#ffffff",tall:e=1,flower:n=null,dye:s=!1,habitat:r=""}={}){let a=[],o=[],h=[],c=[],f=[],u=Array.isArray(t)?new Tt().setRGB(...t):new Tt(t),l=(y,S,v,w,b,T,C,M=0,E=0)=>{let L=jo(v)*w/2,B=Nl(v)*w/2,_=[y-L,E,S-B],P=[y+L,E,S+B],D=[y-L+M,E+b,S-B],k=[y+L+M,E+b,S+B];for(let[O,z,U]of[[_,0,0],[P,1,0],[D,0,1],[D,0,1],[P,1,0],[k,1,1]])a.push(...O),o.push(0,1,0),h.push(C.r,C.g,C.b),c.push(...Vh(T,z,U)),f.push(s?12.3:12)};for(let y=0;y<6;y++){let S=(i()-.5)*7,v=(i()-.5)*7,w=(1.16+i()*1.14)*e,b=i()*Ul,T=.8+i()*.4,C=u.clone().multiplyScalar(T);l(S,v,b,2.5*e+i(),w,"grass",C,(i()-.5)*.4,-.39),l(S,v,b+1.3,2.3*e+i(),w*.92,"grass",C,(i()-.5)*.4,-.39)}let{tri:d,blade:p,rosette:g}=Rl(a,o,h,c,f),x=new Tt("#658442"),m=new Tt("#c29e5b");if(r==="bog"||r==="meadow"||r==="frost"){let y=r==="frost",S=r==="bog";for(let v=0;v<5;v++){let w=v*2.4,b=Ce([0,-.25,0],w,i()*1.8),T=(1.8+i()*1.68)*(y?.38:1),C=Ce(b,w,.36,T),M=S?.095:.055,E=S?x:m;p(b,C,w+1.57,.055,.12,E),p(b,Ce(b,w,1.04,T*.55),w+1.57,.13,.4,E);let L=Ce(C,w,-.09,-T*.24);p(L,C,w+1.57,M,.01,S?new Tt("#814726"):new Tt("#edd397"))}}else if(r==="scrub"||r==="palm"){let y=r==="scrub";for(let S=0;S<9;S++){let v=S*2.4,w=[0,-.17,0],b=.54+1.2*(S/9);g(w,v,1.76-.11*S,b,y?.17:.32,new Tt(y?"#9da772":"#69964c").multiplyScalar(.72+.5*i()))}}else if(r==="fern")for(let y=0;y<4;y++){let S=y*2.4,v=1.13+i()*1.15,w=b=>Ce([0,-.18+v*b*(2.76-2.03*b),0],S,b*v);for(let b=0;b<7;b++){let T=b/7,C=w(T),M=w(T+1/7);d(C,M,Ce(C,S+1.57,.035),x);for(let E of[-1,1]){let L=Ce(w(T+.115),S+E*1.13,.39-.046*b,-.09);d(C,w(T+.081),L,new Tt(E<0?"#57823b":"#87a74c"),13.25,[[-1,0],[1,0],[0,1]])}}}else if(r==="bush")for(let y=0;y<9;y++){let S=y*2.4;l(1.12*jo(S),1.12*Nl(S),S+1.57,2.8,1.84+i()*1.12,y%2?"oak":"ash",new Tt("#b7cb97"),.4*jo(S),-.32)}if(n)for(let y=0;y<2;y++){let S=(i()-.5)*4,v=(i()-.5)*4,w=1.42+i()*.76,b=.16+i()*.107,T=new Tt(n),C=new Tt("#e2ae32"),M=[S,w,v];p([S-.21,-.14,v],M,y,.044,0,x),p([S-.13,w*.48,v],Ce(M,y,.54,-.4),y+1.57,.15,.18,x);for(let E=0;E<6;E++){let L=E*Ul/3+y,B=Ce(M,L,b*.24,.05);d(M,B,Ce(M,L+Ul/3,b*.24,.05),C);let _=(z,U)=>Ce(Ce(M,L,b*z,b*z*(.4+.52*jo(L+y))),L+1.57,b*U),P=_(.72,-.31),D=_(.72,.31),k=_(1,.15),O=_(1,-.15);d(B,P,D,T.clone().multiplyScalar(.8)),d(P,O,k,T),d(P,k,D,T)}}return Hh(a,o,h,c,f)}function g2(i,t,e){let n=[],s=[],r=[],a=[],o=[],h=new Tt(e),c=t?210:70,f=new ye,u=new an;for(let l=0;l<c;l++){let d=(l+.5)/c,p=1-1.72*d,g=Math.sqrt(Math.max(0,1-p*p)),x=l*2.39996,m=.62+.38*(l*7%10)/10,y=[jo(x)*g*21*m,p*19*m,Nl(x)*g*21*m],S=(t?9.5:16)*(.8+.4*(l*13%7)/7),v=new nt(jo(x)*(g+.35),p*.8+.35,Nl(x)*(g+.35)).normalize();f.setFromUnitVectors(new nt(0,1,0),v);let w=.7+.5*(l*11%9)/9;for(let b=0;b<2;b++){u.set(0,x+b*Ul/2,0);let T=new nt(1,0,0).applyEuler(u).applyQuaternion(f).multiplyScalar(S/2),C=v.clone().multiplyScalar(S),M=(E,L)=>[y[0]+T.x*E+C.x*L,y[1]+T.y*E+C.y*L,y[2]+T.z*E+C.z*L];for(let[E,L]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])n.push(...M(E,L)),s.push(v.x,v.y,v.z),r.push(h.r*w,h.g*w,h.b*w),a.push(...Vh(i,E*.5+.5,L)),o.push(10)}}return Hh(n,s,r,a,o)}var{sin:en,cos:ri,PI:s8,hypot:r8}=Math,o8={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function x2(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*s8/n;switch(i){case"rise":return[s*19+en(r)*6,25+14*en(r),7*ri(r)];case"pair":return[26*en(r),21+5*ri(r),12*ri(r)];case"glide":return[22*en(r*.56),23+4*en(r),9*ri(r*.56)];case"chase":return[36*en(t*.7-e*.53),23+8*en(t*1.4-e*1.06),13*ri(t*.7-e*.53)];case"ring":return[25*ri(r),30+17*en(r),5*en(2*r)];case"spiral":return[24*ri(r),29+6*s+5*en(r),11*en(r)];case"sweep":return[32*en(t*.53)+s*11,14+15*ri(t*.53)**2+3*s,s*8+8*ri(t*.53)];case"sway":return[14*en(r),20+7*ri(2*r),8*ri(r)];case"coil":return[21*ri(r),25+13*en(2*r),12*en(r)];case"march":return[s*15+14*en(t*.4),18+2*en(r*2),s*4+6*ri(t*.4)]}}function a8(i,t){let e=new ie,n=new i,s=(...v)=>v.includes(t),r="#fff2c2",a="#ffb638",o="#193459",h="#19cfc4",c="#ff6152",f={carp:c,moth:"#b376ff",lion:"#de4633",heron:r,ray:h,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],u=s("lion","wolf","stag"),l=s("finch","heron"),d=s("beetle","dragonfly","bee","moth"),p=(v,...w)=>n.part("round",v,...w),g=(v,...w)=>n.bar(v,...w),x=v=>{let w=v.finish();w.castShadow=!1,e.add(w)},m=u?1.6:l?.85:0,y=u?3:l?2.8:1.8;if(p(f,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(u||l)&&g(f,[1,0,0],[y,m,0],.68),p(f,y,m,0,l?.92:1.27,l?.93:1.23,l?.91:1.33),t==="lion"&&p("#ff792d",2,1.53,0,1.51,2,1.92),u&&p(r,y+1,m-.34,0,.77,.51,.66),l&&g(a,[y+.46,m,0],[t==="heron"?6.5:4.47,m-.14,0],.19),t==="whale"&&p(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){p("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let v=-3;v<=3;v++){let w=[v*.67,-.68,0],b=[v*.75-1,-3-en(v),en(v)],T=[v*.86,-6-1.6*ri(v),en(v)];g(r,w,b,.1),g(a,b,T,.09),p(a,...T,.19,.26,.19)}}if(t==="bee")for(let v of[-1.6,-.45])p(o,v,0,0,.47,1.48,1.52);if(t==="beetle"&&g(a,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let v=0;v<11;v++){let w=(11-v)*.09;p(v%3?f:a,-2-v*.84,en(v*.68),0,.86,w,w)}for(let v of[-1,1]){let w=v*(l?.74:1.09);if(p(o,y+.51,m+.23,w,.28,.31,.21),p(r,y+.62,m+.32,w*1.11,.085,.09,.09),u){n.part("cone",f,y,m+1,v*.8,.46,1.75,.5);for(let b of[-1,1])g(S(),[b*1.45,-.53,v*.65],[b*2.92,-1.94,v*.68],.32);t==="stag"&&Ml(n,v,y,m+.73,2.61,a,r)}t==="frog"&&p(f,-1.42,.08,1.71*v,1.2,.95,1.05),d&&g(a,[y,.75,v*.54],[y+1.73,2.33,v*1.55],.09),(s("carp","whale")||l)&&(n.tri([-2,0,0],[-5.9,t==="carp"?v*2:0,t==="carp"?0:3*v],[-4,.2,v*.25],t==="carp"?c:f),g(r,[-2,0,0],[-4,.2,v*.25],.28))}function S(){return t==="wolf"?o:f}x(n);for(let v of[-1,1]){let w=new i,b=s("ray","bat","moth")?8:d||l?6.7:4;for(let T=0;T<4;T++){let C=1.85-T*1.18,M=b*(1-T*.12),E=t==="bat"?o:d?r:f,L=[C,.33,.47*v],B=[C-1.65,.2,.43*v],_=[C-(t==="dragonfly"?T:1.7),.53,M*v],P=[C-2.9,.12,(M-1.46)*v];w.tri(L,B,_,E),w.tri(B,P,_,T%2?a:r),w.bar(T%2?r:a,L,_,.075)}x(w)}return e}function v2(i,t,e){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,h,c)=>{let f=discovery(o),u=f?.site;if(!u||r8(h-o.x-u.x,c-o.y-u.z)>385){n&&r();return}let l=o8[f.formation];if(n!==f){r(),n=f;let d=a8(t,f.animal);for(let p=0;p<l;p++){let g=p?d.clone():d;g.scale.setScalar(1.38*(l===1?1.85:l===2?1.24:.93)*(f.animal==="whale"?1.37:1)),i.add(g),s.push(g)}}for(let[d,p]of s.entries()){let[g,x,m]=x2(f.formation,a,d,l),[y,,S]=x2(f.formation,a+.08,d,l),v=u.x+g,w=u.z+(o.name==="Heron Ring"?-76:76)+m;p.position.set(o.x+v,e(o,v,w)+x,o.y+w),p.rotation.set(.15*en(a+d),Math.atan2(m-S,y-g),.09*ri(a+d),"YXZ");let b=.23+.44*en(a*(f.animal==="whale"?1.21:3.67)+d);p.children[1].rotation.x=b,p.children[2].rotation.x=-b}}}var c8={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},Ze="#201d32",nn="#fff1cb",pr="#ffb436",{sin:Se,cos:Tn,hypot:Ba,PI:os}=Math;function Fn(i,t,e,n,s,r){let a;for(let[o,h,c,f,u,l]of e){let d=[];for(let p=0;p<n;p++){let g=2*os*p/n,x=f*Tn(g),m=u*Se(g);d.push(t==="x"?[o,h+m,c+x]:t==="y"?[o+x,h,c+m]:[o+x,h+m,c])}if(a)for(let p=0;p<n;p++){let g=(p+1)%n,x=r&&Se((p+.5)*2*os/n)<-.66?r:l||s;i.tri(a[p],d[p],d[g],x),i.tri(a[p],d[g],a[g],x)}a=d}}function Gh(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var l8={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function f8(i,t,e){let n=new ie,s=new i,r=[new i,new i],a=n.name=Gh(t),[o,h,c]=l8[a],f=a==="Frost owl",u=a==="Petal fox",l=a==="Dusk wyvern",d=a==="Cloud ray",p=a==="Lantern koi",g=a==="Sun scarab",x=e==="ultra",m=e==="lite",y=(C,M,E,L,B,_,P)=>s.part("ball",C,M,E,L,B,_,P),S=(C,M,E,L)=>{for(let B=1;B<M.length;B++){let[_,P]=M[B-1],[D,k]=M[B];C.tri(_,P,D,E),C.tri(P,D,k,L)}},v=f||g?.78:1,w=d?.46:g?.73:1;Fn(s,"x",[[-1.63*v,0,0,.016,.016],[-1.19*v,.02,0,.29,.34*w],[-.45*v,.09,0,.66,.63*w],[.36,.09,0,.69,.71*w],[.97,.07,0,.49,.54*w],[1.28,.03,0,.06,.08]],m?6:10,o,c);let b=f?.69:1,T=d?.09:f?.62:.4;if((f||u||l)&&(y(o,b,T,0,.76,.71,.74),y(f?pr:c,b+.61,T-.18,0,.36,.22,.32),f||y(Ze,b+.93,T-.11,0,.09,.08,.13)),g){y(pr,.03,1.25,0,.57,.57,.57),y(c,.04,1.25,0,.49,.46,.59);for(let C=0;C<10;C++){let M=(L,B)=>[.03+B*Tn(L),1.25+B*Se(L),0],E=C*.2*os;s.tri(M(E-.17,.49),M(E+.17,.49),M(E,.84),pr)}}(d||l)&&S(s,Array.from({length:7},(C,M)=>{let E=-1-M*.61,L=.48*Se(M*.84),B=.21-.028*M;return[[E,L-B,0],[E,L+B,0]]}),o,h);for(let C of[-1,1]){let M=r[+(C>0)],E=C*(f||u||l?.48:.43),L=b+(f?.42:u||l?.38:-.12),B=f?.27:g?.13:.2;if(y(c,L,T,E,B*1.4,B*1.42,B),y(Ze,L+.06,T,E+C*.081,B,B*1.16,B*.81),y("#ffffff",L+.12,T+.073,E+C*(B*.66+.083),.062,.068,.059),u||f||l){let O=[b-(l?.93:.38),T+(u?1.24:.86),C*.76],z=[b+.32,T+.39,C*.18],U=[b+.24,T+.22,C*.69];s.tri(z,U,O,o),s.tri(U,O,[b-.61,T+.19,C*.16],h),s.tri([b+.32,T+.42,C*.29],[b+.27,T+.33,C*.59],[O[0]+.19,O[1]-.33,C*.63],c)}if(p||u){let O=Array.from({length:7},(z,U)=>{let A=Se(U*.61)*.74+U*.09,F=-.93-U*.38,N=C*(.16+U*.23),I=.07+Se(U*os/6)*(u?.47:.68);return[[F,A+I,N],[F,A-I,N]]});S(s,O.slice(0,5),o,h),S(s,O.slice(4),c,h)}if(p||l||d)for(let O=0;O<(m?2:5);O++)y(O%2?pr:c,.45-O*.29,.24,C*(.66-O*.04),.083,.113,.091);if(u)for(let O of[-.67,.51])y(o,O,-.41,C*.29,.22,.31,.21),y(nn,O+.19,-.57,C*.29,.27,.16,.2);if(g)for(let O=0;O<3;O++){let z=.54-O*.46;s.tri([z,.1,C*.31],[z-.16,-.28,C*1.01],[z-.33,-.68,C*.68],pr)}let _=d?3.65:p?1.89:u?1.92:2.78,P=g?.6:f?.88:p?.59:.78,D=m?5:x?13:8,k=(O,z)=>{let U=P*(.55+.68*Se(O*os))*(1-O*O);return[(l?.84*Se(O*os)-O:d?.55*Se(O*os)-O*.49:u?-.74*O:-.41*O*O)+z*U,.13+.48*Se(O*os)+.12*z+O*O*(d?.72:.16),C*(.29+_*O)]};for(let O=0;O<D;O++){let z=O/D,U=(O+1)/D,A=k(z,1),F=k(U,1),N=k(z,-1),I=k(U,-1),R=l?o:d||u||g?h:c;M.tri(A,F,N,R),M.tri(F,N,I,h);let V=k((U+z)/2,-1);V[0]-=(f?.78:d?.19:.58)*(.58+Se(os*z)),V[2]+=C*(f?.57:.21),M.tri(N,I,V,l?o:O%2?c:h),m||M.tri(A,F,k(U,.78),c),(x||O===3)&&M.tri(k(z,.32),k(U,.09),k(z,-.41),pr)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:d?1.14:u?1.07:.96,beat:g?11:u?6:d?1.9:l?2.7:4},n}function y2(i,t,e,n){let[s,r]=t.split(":"),a="#"+r,o=(...m)=>m.includes(s),h=new ie,c=new i,f=[new i,new i],u=(m,...y)=>c.part("ball",m,...y),l=(m,...y)=>c.part(n==="lite"?"ball":"round",m,...y),d=(...m)=>c.bar(...m);if(h.name=s,e){let m=o("ibis","crane","heron"),y=o("hornbill","macaw","puffin"),S=m?1.8:.69,v=o("glowmoth"),w=v?"#6fffe0":o("macaw","jay","roller")?"#1648a0":o("eagle","owl","pigeon")?nn:Ze;Fn(c,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[S,.31,0,.17,.17]],10,a,nn),l(a,S,.31,0,.39,.36,.35),v||u(y?pr:m?"#e34928":Ze,S+.44,.26,0,m||y?.57:.27,y?.29:.11,.15),u(o("macaw")?"#277fe6":a,-.96,0,0,.65,.13,.39);for(let b of[-1,1]){v&&d(Ze,[S,.48,0],[1.17,.97,.42*b],.027),u(nn,S+.12,.39,.28*b,.21,.17,.09),u(Ze,S+.14,.39,.34*b,.106,.124,.083),u("#ffffff",S+.18,.43,.41*b,.039,.039,.03),m&&d(Ze,[-.44,0,.12*b],[-2.1,-.13,.13*b],.045);let T=f[+(b>0)],C=[.46,0,0],M=[-.75,0,0],E=[.25,.25,1.45*b],L=[-.94,.18,1.52*b],B=[-.5,.04,2.65*b];if(v){for(let _ of[-1,1])T.part("round",w,_*.67,.05,b*1.16,.89,.13,_>0?1.39:1.07),T.part("ball","#155c80",_*.77,.07,b*1.58,.57,.16,.62),T.part("ball",nn,_*.75,.08,b*1.55,.34,.18,.38);continue}T.tri(C,M,E,a),T.tri(M,L,E,o("macaw")?pr:a),T.tri(E,L,B,w);for(let _=0;_<6;_++){let P=[-.16-_*.13,.21,b*1.38],D=[-.48-_*.24,.02,b*(2.84-_*.23)],k=[D[0]+.08,.12,D[2]-b*.32];T.tri(P,[P[0]+.29,.24,b*1.53],k,w),T.tri(P,k,D,_%2?w:a),T.tri(P,D,[k[0]-.31,.09,k[2]],w)}}h.scale.setScalar(o("condor","eagle","vulture")?1.33:o("robin","swallow","honeycreeper")?.64:.93)}else{let m=o("elephant","mammoth"),y=o("shellback","pangolin","monitor","tortoise","gecko"),S=o("sheep","alpaca","poodle"),v=o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),w=y?.42:v?1.93:1.29,b=w+(v?1.33:y?.14:.56),T=v?1.38:1.14,C=o("sunhare","snowhare","redpanda")?.63:m?1.52:o("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:o("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;h.scale.setScalar(C);let M=o("panda","fox","raccoon","horse","yak")?Ze:a,E=o("deer","gazelle","elk","fox","cat","coyote"),L=v||o("goat","ibex","longhorn","sheep","bison","yak","muskox"),B=y?.76:1,_=y?.45:m||S?1.03:E?.66:.83,P=E||o("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),D=E?.635:.79;Fn(c,"x",[[-1.48,w,0,.01,.02],[-1.32,w+.02,0,D*.64,_*.68],[-.99,w+.05,0,D*.94,_],[-.61,w+.05,0,D*.98,_*.9],[-.28,w+.06,0,D*.91,_*.82],[.26,w-.02,0,D,_*.98],[.73,w,0,D,_*1.05],[1.13,w,0,D*.76,_*.78],[1.37,w,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,a,P?nn:null),y||Fn(c,"y",[[.69,w-_*.38,0,.58,D*.79],[.77,w+.22,0,.66,D*.91],[T-.39,w+(b-w)*.49,0,v?.51:.52,.43],[T-.22,b-.12,0,.4,.4],[T,b+.21,0,.29,.3]],10,a);let k=o("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),O=L?.34:o("cat","hare","snowhare","sunhare")?.19:.24;Fn(c,"x",[[T-.63,b,0,.025,.025],[T-.48,b+.03,0,.44,.47*B],[T-.22,b+.04,0,.62,.63*B],[T+.13,b+.02,0,.67,.68*B],[T+.37,b-.01,0,.61,.58*B],[T+.54,b-.11,0,.5,.43*B],[T+.72,b-O+.015,0,.35,.27],[T+.92,b-O,0,.26,.19,P?nn:a],[T+1,b-O,0,.02,.02,P?nn:a]],n==="lite"?8:n==="ultra"?16:12,a,P?nn:null),m||l(Ze,T+.94,b-O+.085,0,.095,.103,.19);for(let z of[-1,1]){for(let F of[-1,1]){let N=f[+(z*F>0)],I=F*(y?1.02:.82),R=z*(y?.66:.39),V=y?.15:m?.32:v?.13:.2,W=m||y?.22:1,j=(J,G,H,$)=>[I+J*W,w*G,R,H*V,H*V*.87,$],Z=L&&!y?nn:M;Fn(N,"y",[j(0,1.19,1.06),j(F<0?-.06:0,.98,v?2.6:1.65),j(F<0?.08:-.08,.74,v?2.08:1.48),j(F<0?.12:-.06,.62,1.5),j(F<0?-.18:.03,.44,1.02),j(F<0?-.16:.02,.37,1.14,M),j(-.06,.21,.77,Z),j(-.06,.14,.9,Z),[I+.04,.16,R,m?.34:.19,m?.34:.15,Ze],[I+.06,.02,R,m?.35:.22,m?.34:.17,Ze],[I+.06,.015,R,.01,.01,Ze]],7,a)}o("raccoon","panda","badger")&&u(Ze,T+.27,b+.09,z*.49,.31,.26,.18);let U=o("fox","cat","lion","monitor","gecko")?"#ee9d2e":o("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",A=k?1.31:L?.82:1;if(l(Ze,T+.43,b+.11,z*.52,.181*A,.223*A,.148),c.tri([T+.57,b+.23,z*.56],[T+.39,b+.31,z*.601],[T+.13,b+.39,z*.665],Ze),c.tri([T+.31,b+.16,z*.651],[T+.41,b+.32,z*.598],[T+.13,b+.39,z*.665],Ze),l(U,T+.49,b+.08,z*.599,.143*A,.168*A,.094),u(Ze,T+.51,b+.12,z*.633,.095*A,.12*A,.083),u("#ffffff",T+.568,b+.183,z*.698,.062,.062,.046),u("#fff4bd",T+.45,b-.003,z*.688,.037,.035,.024),k&&(u("#ed9e83",T+.21,b-.132,z*.639,.13,.068,.049),c.tri([T+.64,b-.25,z*.46],[T+.85,b-.25,z*.33],[T+.6,b-.186,z*.48],Ze)),L&&!y){let F=[T-.37,b-.01,z*.54];for(let N=0;N<(n==="ultra"?7:4);N++){let I=F[0]-.15*N,R=b-N*(b-w)*.19;c.tri([I,R+.21,z*.22],[I+.12,R-.26,z*.27],[I-.46,R-.36,z*.22],o("horse","donkey")?Ze:a)}}if(!y&&!m&&(u(nn,T+.39,b-.112,z*.504,.224,.115,.122),c.tri([T+.65,b-.095,z*.525],[T+.12,b-.01,z*.627],[T+.26,b-.21,z*.638],nn)),m)u(a,.78,b,z*.62,.52,.75,.34),d(nn,[1.48,b-.28,z*.41],[2.38,b-.64,z*.52],.12),d(nn,[2.38,b-.64,z*.52],[2.67,b-.36,z*.56],.08);else if(!y)if(o("panda","redpanda","bear"))l(M,T-.17,b+.55,z*.48,.243,.294,.255),u("#945453",T-.01,b+.59,z*.55,.109,.179,.166);else if(o("deer","gazelle","elk","llama","alpaca")){let F=[T-.49,b+.84,z*1.05],N=[T-.19,b+.36,z*.29],I=[T-.15,b+.38,z*.88],R=[T-.26,b+.77,z*.63],V=[T-.54,b+.54,z*.66];c.tri(N,I,R,a),c.tri(I,R,F,a),c.tri(V,F,I,a),c.tri(V,R,F,a),c.tri([T-.14,b+.44,z*.53],[T-.15,b+.45,z*.79],[T-.38,b+.762,z*.959],"#e99583")}else if(o("fox","cat","dog","coyote","horse","donkey","hare")){let F=o("hare")?1.25:o("donkey")?.86:.62,N=[T-.19,b+.38+F*.89,z*.56],I=[T+.1,b+.46,z*.18],R=[T+.05,b+.37,z*.61],V=[T-.38,b+.36,z*.37];c.tri(I,R,N,a),c.tri(R,V,N,M),c.tri(V,I,N,a),c.tri([T+.11,b+.52,z*.27],[T+.09,b+.47,z*.54],[T-.098,b+.38+F*.69,z*.515],"#ee927e")}else u(M,T-.23,b+.48,z*.42,.24,.25,.23);if(o("deer","elk")?Ml(c,z,T,b+.4,o("elk")?1.3:1,"#92613b",nn):o("longhorn","yak","muskox","bison")?wl(c,z,T,b+.28,!1,nn,Ze):o("goat","ibex","gazelle")&&d(nn,[T,b+.26,z*.36],[T-.38,b+1.38,z*.67],.12),o("gazelle","deer","longhorn","gecko","monitor","boar"))for(let F=0;F<9;F++){let N=F%2?.43:.19;u(nn,F*.205-1.02,w+_*N,z*D*(.966-.43*N*N),.115,.079,.05)}}if(m&&(d(a,[1.7,b,0],[2,.36,0],.25),d(a,[2,.36,0],[2.49,.47,0],.19)),o("deer","elk","gazelle")&&Fn(c,"x",[[-1.08,w+.34,0,.19,.22],[-1.49,w+.16,0,.24,.18],[-1.66,w-.21,0,.01,.01]],8,a,nn),o("sunhare","snowhare")){for(let z of[-1,1])u(a,T-.13,b+.97,z*.38,.25,.86,.24),u("#fba083",T+.02,b+1,z*.38,.14,.69,.15);u(nn,-1.39,w+.27,0,.49,.51,.49)}if(o("pangolin")){for(let z=-3;z<=3;z++)for(let U of[-1,0,1])c.part("cone",z%2?"#945939":"#d89349",z*.38,w+.77-U*U*.28,U*.51,.42,.82,.46);d(a,[-1,w,0],[-2.8,.38,0],.39)}if(o("glowmoth"))for(let z of[-1,1])u("#30cfbe",.22,.39,z*.87,.93,.19,.89),u("#fff68c",.28,.53,z*1.09,.34,.1,.35),d(Ze,[.83,.53,0],[1.44,1.13,.45*z],.05);if(o("redpanda")){for(let z of[-1,1])u(nn,T+.21,b+.28,z*.54,.27,.18,.16);for(let z=0;z<7;z++)u(z%2?nn:a,-1.34-z*.27,w+.13*z,0,.39,.37,.37)}if(o("shellback")){u("#008377",-.15,w+.39,0,1.29,.91,.89);for(let z=-1;z<=1;z++)c.part("cone","#ffb47d",z*.5,w+1.29,0,.23,.81,.27)}if(S)for(let z=-1;z<=1;z++)u(a,z*.69,w+.43,0,.74,.76,.91);if(o("panda")){for(let z of[-1,1])for(let U of[-1,1])u(Ze,.78*U,w*.73,z*.47,.39,.51,.36);Fn(c,"x",[[.34,w,0,.823,.86],[.63,w,0,.84,.93],[.94,w,0,.8,.85]],10,Ze)}if(o("camel","bison","yak","muskox")&&u(a,o("camel")?-.2:.58,w+.59,0,.82,.83,.74),o("lion")){l("#84391f",.72,b,0,.51,.99,.99);for(let z=0;z<12;z++){let U=z*os/6;c.tri([1,b+.61*Tn(U-.42),.61*Se(U-.42)],[1,b+.61*Tn(U+.42),.61*Se(U+.42)],[.48,b+1.28*Tn(U),1.28*Se(U)],z%2?"#c25a24":"#89341e")}}if(o("tortoise")){l("#754123",-.17,w+.18,0,1.28,.73,.99);for(let z of[-1,1])for(let U=-1;U<=1;U++)u("#cc943d",U*.61-.19,w+.67-.15*U*U,z*.46,.36,.18,.32)}if(o("horse","donkey")&&d(Ze,[.24,w+.55,0],[1,b+.36,0],.28),o("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let z=y?.22:o("horse","donkey")?.54:w+1.02,U=[];for(let A=0;A<8;A++){let F=o("raccoon")&&A%2?Ze:o("fox")&&A>3?nn:o("horse","donkey")?M:a,N=o("fox","raccoon")?.21+.21*Se(A*.6):.19,I=A===7?.012:A===6?.12:N;U.push([-1.18-A*.23,w+(z-w)*A/7-.31*Se(A*.5),.17*Se(A*.7),I,I,F])}Fn(c,"x",U,8,a)}}h.add(c.finish(),f[0].finish(),f[1].finish());let p=h.children[0].material.clone();for(let m of h.children)m.material=p;let g=new i;if(e)for(let m of[-1,1])g.tri([0,0,0],[m*.5,.13,-1.2],[m*.32,0,-3.2],"#a9ffff");else for(let m=-1;m<=1;m++){let y=m*.41;g.tri([y-.13,.12,0],[y+.13,.12,0],[y-.35,.48+.17*Tn(m*3),0],"#ffe39c"),g.part("ball","#fff3c3",y-.35,.5+.17*Tn(m*3),0,.09,.09,.09)}let x=g.finish();return x.material=x.material.clone(),x.position.y=e?0:o("monitor","tortoise","gecko")?.81:o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,h.add(x),h.userData.base=h.scale.x,h}function _2(i,t,e,n){let s,r=[],a,o=[],h,c,f;function u(g){for(let x of r){t.remove(x),x.children[3]&&(x.children[0].material.dispose(),x.children[3].material.dispose());for(let m of x.children)m.geometry.dispose()}if(s=g,a=null,o=[],r=g?c8[g.fauna||g.culture].split(" ").map((x,m)=>y2(i,x,m===2,f)):[],g){let x=g.cold?"snowhare:fff7ea":g.dry?"sunhare:f6c777":["coral","palm","canal"].includes(g.type)?"shellback:57b7af":["forest","sakura","pine"].includes(g.type)?"redpanda:de5626":["spore","crystal","sky"].includes(g.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let m of[1,.61]){let y=y2(i,x,x.startsWith("glowmoth"),f);y.userData.base*=m,r.push(y)}}g&&r.push(f8(i,g,f));for(let x of r)x.visible=!1,t.add(x)}function l(g,x,m){h=x,c=m;let y=Math.round(x/384)*384,S=Math.round(m/384)*384,v=155,w=!1;for(let M of g.districts){let E=Ba(x-M.x,m-M.z);E<v&&(y=M.x,S=M.z,v=E,w=M.kind==="town")}if(!w&&v===155&&(Ba(y-x,S-m)>155||g.sites.some(M=>Ba(y-M.x,S-M.z)<305))){a="empty",o=[];return}let b=y+","+S;if(b===a)return;a=b,o=[];let T=n.get(g)?.blocks||[];for(let M of[-1,1])for(let[E,L]of[[8,M<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let B=y+E*M,_=S+L;if(coastDistance(g,B,_)<10||T.some(([D,k,O])=>(D-B)**2+(k-_)**2<(O+5.5)**2))continue;let P=e(g,B,_);if(!(Math.abs(P-e(g,B+3,_+3))>1.7||Math.abs(P-e(g,B-3,_-3))>1.7)){o[+(M>0)]=[B,_];break}}o[2]=[y,S,w];let C=g.name.endsWith(" Ring");o[5]=C?[4,g.name==="Heron Ring"?-112:112]:[y,S+(w?31:0)];for(let[M,E]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let L=y+M,B=S+E;if(!(coastDistance(g,L,B)<17||T.some(([_,P,D])=>Ba(_-L,P-B)<D+10))&&!(Math.abs(e(g,L+5,B)-e(g,L-5,B))>3)){o[3]=[L,B],o[4]=[L+4,B+2];break}}}let d=0,p;return(g,x,m,y,S=Da,v="balanced")=>{d+=Math.min(.25,Math.max(0,g-(p??g)))*S.speed,p=g;let w=d,b=x?.culture?x:null;if((b!==s||v!==f)&&(f=v,u(b)),!b)return;let T=m-b.x,C=y-b.y;(!a||Ba(h-T,c-C)>12)&&l(b,T,C);for(let M=0;M<r.length;M++){let E=r[M],L=o[M];if(E.visible=!!L,!L)continue;let[B,_]=L,[P,D,k,O]=E.children;if(M===5){let R=w*.55,V=B+2.6*Tn(R),W=_+8*Se(R),j=Se(E.userData.beat*w),Z=e(b,V,W)+7.65+1.09*Se(2*R)+.16*j;E.position.set(b.x+V,Z,b.y+W),E.rotation.set(.19*Tn(R),Math.atan2(-8*Tn(R),-2.6*Se(R)),-.095*Se(2*R),"YXZ");let J=j*(.31+.24*Tn(1.6*w))-.18;D.rotation.x=J,k.rotation.x=-J,E.scale.setScalar(E.userData.base*(1+.1*S.play));continue}let{dark:z,magic:U,play:A,power:F}=S,N=.5+.5*Se(2*w+M),I=P.material;if(I.color.setRGB(1,1,1).lerp(S.stone,F*.61),I.emissive&&I.emissive.copy(S.glow).multiplyScalar((.018+.058*N)*F),O.visible=F>.07,O.scale.setScalar(F*(.86+.17*N)),O.material.emissive&&O.material.emissive.copy(S.glow).multiplyScalar(.46+.54*N),E.scale.set(1+A*.21,1+z*.41+A*.12*Se(w*6),1+A*.21).multiplyScalar(E.userData.base),M===2||E.name==="glowmoth"){let R=w*.38+b.id+M,V=M>2?4:L[2]?6:22,W=B+V*Se(R),j=_+(M>2?4:22)*Tn(R);E.position.set(b.x+W,e(b,W,j)+(M>2?4:L[2]?10:32)+2*Se(2*R),b.y+j),E.rotation.set(.16,Math.atan2(22*Se(R),V*Tn(R)),.04*Tn(R),"YXZ"),D.rotation.x=Se(7*w)*(.44+.29*Tn(R*3)),k.rotation.x=-D.rotation.x}else{let R=w*(M?.53:.42)+(M>2?M*.3:M*os)+b.id*.5,V=B+1.84*Se(R),W=_+2.53*Tn(R),j=Se(w*(M?6:5)+M);E.position.set(b.x+V,e(b,V,W),b.y+W),E.rotation.y=Math.atan2(2.53*Se(R),1.84*Tn(R)),E.position.y+=U*(.46+.42*Se(w*3+M))+A*Math.abs(j)*.74,P.position.y=.056*j*j,P.rotation.z=.047*Se(2*R),D.position.x=.18*j,k.position.x=-D.position.x,D.position.y=.13*Math.max(0,Tn(w*(M?6:5)+M)),k.position.y=.13*Math.max(0,-Tn(w*(M?6:5)+M))}}}}var{sin:ge,cos:gs,PI:M2,hypot:Yo,atan2:Wh}=Math,$e="#ffbd35",Jn="#fff5cb",oi="#132039",qr="#83ffed",b2="#a52e46",Xh={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function Fl(i){return Object.keys(Xh).find(t=>Xh[t].includes(i.id))}var h8={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function u8(i,t){let e=[];for(let[n,s]of Object.entries(h8))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let h=(25+o*37)%100,[c,f]=a.points[h],u=Yo(c,f),l=n==="mermaid"?195:390,d=a.x+c*(1+l/u),p=a.y+f*(1+l/u);if(!(t(d,p).offshore<l*.81||e.some(g=>Yo(g.x-d,g.z-p)<900))){e.push({id:r,x:d,z:p,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function as(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function d8(i,t,e){let n=new ie,s=new i,r=(o,...h)=>s.part("round",o,...h),a=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",h=e===22?"#ecab85":"#88472e",c=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let l=0;l<5;l++)r(o,1.12+l*.33,5.28-l*.66,-.53,.66,.94,.69);s.part("cliff",c,0,3.67,0,1.05,3.4,.86),r(h,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",$e,0,6.63,0,1.28,.22,1.2);for(let l of[-1,1])r(oi,l*.44,5.97,1.21,.16,.232,.093),r(Jn,l*.42,6.07,1.28,.061,.061,.05),s.part("cone",$e,l*.73,7.2,.57,.21,1.13,.23),s.bar(c,[l*.78,4.7,0],[l*1.43,3.42,.21],.31),s.bar(h,[l*1.43,3.42,.21],[l*1.56,2,.74],.24),r(qr,l*.99,5.54,.9,.13,.3,.13);for(let l=-2;l<=2;l++)r($e,l*.35,4.21+.11*Math.abs(l),.84,.14,.14,.14);s.part("ball",qr,0,7.34,.84,.35,.79,.26);for(let l=0;l<7;l++)r(l%2?c:"#36bfc7",-.32*l,2.26-.22*l,.64+l*.68,1.21-l*.12,.81-l*.06,1.04);let f=new i;for(let l of[-1,1])f.tri([-.46,0,0],[l*2.21,1,2.25],[.53,0,.33],qr);let u=as(n,f);u.position.set(-1.94,1,4.6),a.push(l=>u.rotation.x=ge(l*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r($e,o*4,7.7,8.64,2.35,2.57,1.33),r(oi,o*4,7.7,9.81,.83,1.93,.61),r(Jn,o*4+.29,8.48,10.32,.34,.45,.18);for(let h=0;h<4;h++)r("#fa926c",o*(1.4+h*.97),14-h*.49,6.76,.49,.77,.54);s.part("cone",b2,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let h=new i,c=o*M2/4,f=[0,-4,0];for(let l=1;l<=10;l++){let d=[0,-4+l*2.6,10*ge(l*.33)];h.bar(l%2?b2:"#882957",f,d,3.4-.3*l),h.part("ball","#fa926c",0,d[1],d[2]-3.4+.3*l,1.45-.103*l,1.3-.08*l,.55),f=d}let u=as(n,h);u.position.set(ge(c)*12,-2,gs(c)*12),a.push(l=>u.rotation.set(.23*ge(.71*l+o),c,.32*gs(.88*l+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let h=new i,c=5.2-o*.19;h.part("round","#186875",0,0,0,c,c,4.2),h.part("ball",qr,0,.45,0,c*1.03,c*.8,1.13),h.part("cone",$e,0,c+.9,0,c*.4,4,c*.35);let f=as(n,h);a.push(u=>f.position.set(4*ge(u+o*.5),13*Math.exp(-o*.3)+4.5*ge(u*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(Jn,[o*3,3,-1],[o*6,11,-7],1.12),r($e,o*4.1,2.24,4.48,1.7,1.4,1.2),r(oi,o*4.2,2.2,5.47,.56,1,.53),r(Jn,o*4.23,2.56,5.96,.26,.32,.19),s.bar($e,[o*3,-1,9],[o*12,-3,14],.39),s.bar($e,[o*12,-3,14],[o*16,0,11],.24);for(let h=0;h<5;h++)s.tri([o*4,2-h,3],[o*4,4-h,-3],[o*(11-h*.4),6-h*2,-5],h%2?qr:"#0897a5");for(let h=0;h<4;h++)s.part("cone",Jn,o*4,-3,h*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r($e,6*o,4,34,1.55,1.68,1.25),r(oi,6.5*o,4,34.4,1.03,1.39,1.12),r(Jn,7*o,4.47,35.24,.42,.48,.37);for(let h=0;h<4;h++)r("#91c87c",o*6.4,4.62,31-h*1.7,.62,.56,.92);for(let h=0;h<2;h++)r("#52856c",o*23,0,16-34*h,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let h=ge(o*3)*11,c=gs(o*1.4)*11,f=22+ge(o)*4;s.bar("#815034",[h,12,c],[h+2,f,c],.83);for(let u=0;u<8;u++)s.tri([h+2,f,c],[h+2+7*gs(u*.79),f-1,c+7*ge(u*.79)],[h+2+3*gs(u*.79+.5),f+2,c+3*ge(u*.79+.5)],u%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",h=o?"#315581":"#486780";r(h,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",h,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],h);let c=new i,f=new i;for(let l of[-1,1]){if(s.tri([l*2,0,3],[l*(o?9:6),-.95,-4],[l*2,-1,-3],h),r(o?qr:$e,2.27*l,.23,6.39,.49,.55,.55),r(oi,2.4*l,.26,6.47,.41,.45,.46),r(Jn,2.66*l,.43,6.73,.115,.14,.13),o)for(let d=0;d<7;d++){let p=4-d*1.48,g=1.22+.42*ge(d*1.35),x=3.3*Math.sqrt(1-(p/9.75)**2-(g/3)**2);s.part("ball","#9fdcde",l*x,g,p,.14,.24,.46)}if(c.tri([0,0,1],o?[l*6,0,-3]:[0,l*5,-3],[0,0,-2],h),!o)for(let d=0;d<3;d++)s.bar(oi,[l*3.09,.77,d*.6+1],[l*3,-.76,d*.6+1.3],.095);if(o)for(let d=0;d<11;d++)f.part("ball","#c1faff",l*.025*d*d,1.3*d-.087*d*d,ge(d)*.49,.19+d*.026,.53,.22+d*.04)}let u=as(n,c);if(u.position.z=-12,a.push(l=>{o?u.rotation.x=.5*ge(l):u.rotation.y=.74*ge(l*2.53)}),o){let l=as(n,f);l.position.set(0,2.55,3),a.push(d=>l.scale.setScalar(Math.max(.001,1.74*ge(d*.79)-.72))),n.scale.setScalar(2.17)}}return as(n,s),n.userData.tick=o=>{for(let h of a)h(o)},n}function p8(i,t){let e=new ie,n=new i,s=t==="dragon",r=t==="griffin",a=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",h=a?"#ab76e1":s?$e:Jn,c=(p,...g)=>n.part("round",p,...g),f=s?"#f89943":r?"#ffd078":"#ffe0da";if(Fn(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,f),Fn(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),Fn(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,a?"#f7d5cc":o],[0,2.25,5.31,.62,.5,a?"#efb7bd":o],[0,2.25,5.47,.05,.03,a?"#efb7bd":o]],14,r?Jn:o),r&&(n.part("ball",$e,0,2.57,4.61,.89,.7,1.17),n.part("cone",$e,0,2.19,5.21,.38,1.22,.43)),a){let p=[];for(let g=0;g<=24;g++){let x=.36*(1-g/24)*(g%4===1?.79:1);p.push([0,3.84+g*.12,3.74+g*.031,x,x,g%4===1?Jn:g%4===2?"#e68532":$e])}Fn(n,"y",p,8,$e);for(let g of[-1,1])for(let x=0;x<6;x++){let m=3.88-x*.44,y=2.5-x*.364,S=g*(.66-.035*x);Fn(n,"z",[[0,m-.23,y+.43,.45,.38],[S,m,y,.54,.51],[S*1.36,m-.15,y-.55,.51,.45],[S*1.25,m-.57,y-1.05,.42,.34],[S*.91,m-1.06,y-1.33,.26,.26],[S*.89,m-1.4,y-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][x%3],"#6451b1")}}if(!a)for(let p=0;p<6;p++){let g=3.88-p*.58,x=2.56-p*.39,m=a?["#9f6eff","#44b9ed","#f692bb"][p%3]:s?$e:Jn;for(let y of[-1,1]){let S=[0,g,x],v=[y*.9,g-.42,x-.12],w=[y*(s?.15:.83),g+(s?.95:-.78),x-(s?1.37:1.83)];n.tri(S,v,w,m),n.tri(v,w,[y*.57,g-1,x+.13],a?"#7249bd":s?"#d84a2b":"#efa951")}}let u=[];for(let p of[-1,1]){if(c(oi,p*.95,3.1,3.83,.26,.37,.29),c(a?"#2094be":$e,p*1.03,3.04,3.93,.194,.272,.211),c(oi,p*1.07,3.12,3.98,.141,.213,.17),c("#ffffff",p*1.137,3.22,4.103,.079,.093,.073),n.tri([p*.67,3.39,4.28],[p*1.21,3.41,3.61],[p*1.36,s?3.88:3.59,3.4],oi),!r){c(oi,p*.43,2.49,5.34,.092,.089,.115);for(let g=0;g<3;g++)n.part("ball",s?$e:qr,p*1.097,2.66+.096*g,3.38-.24*g,.073,.087,.105)}if(s){wl(n,p,0,0,!0,Jn,$e);for(let g=0;g<4;g++)n.tri([p*.93,3-g*.36,2.94],[p*.83,3.56-g*.36,2.16],[p*2.43,3.94-g*.69,1.48],g%2?$e:"#e55736")}Fn(n,"y",[[p*.67,3.49,2.64,.4,.45],[p*.72,4,2.68,.39,.29],[p*.88,4.64,2.61,.22,.21],[p*.99,4.98,2.58,.01,.01]],8,s?Jn:o),n.tri([p*.56,3.94,2.98],[p*.94,3.93,2.97],[p*.942,4.78,2.75],s?oi:"#ef9a90");for(let g=0;g<2;g++){let x=new i,m=s?oi:$e;Fn(x,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,g?-.13:.21,.51,.68],[0,-1.16,g?-.11:.33,.396,.44],[0,-1.7,g?.09:-.24,.289,.36],[0,-1.91,g?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,h],[0,-2.94,.048,.33,.33,f],[0,-3.1,.16,.392,.43,m],[0,-3.37,.24,.44,.57,m],[0,-3.38,.23,.02,.02,m]],9,o);let y=as(e,x);y.position.set(p*.84,-.4,g?1.94:-1.96),u.push(S=>y.rotation.x=a?p*(g?1:-1)*.36*ge(S*3):.91+.12*ge(S*2+g))}if(!a){let g=new i;for(let m=0;m<9;m++){let y=T=>[p*(4+7*ge(T*.26)),1.52*ge(T*.48),3-T*.95],S=T=>[0,0,1.6-.42*T],v=y(m),w=y(m+1);g.tri(S(m),v,S(m+1),o),g.tri(S(m+1),v,w,s?"#da5242":"#90432c"),g.tri(v,[v[0]+p*1.22,v[1]-.15,v[2]-1.17],w,r?Jn:$e);let b=[p*3.96,.49,1.17];if(r){let T=[v[0]+p*.91,v[1]-.02,v[2]-.74];g.tri(b,v,T,"#e59a46"),g.tri(b,T,w,m%2?Jn:"#ffd99a")}else g.tri(S(m),[v[0]*.72,v[1]*.72+.04,v[2]*.72],S(m+1),"#ee6d35");m%2===0&&g.bar(s?oi:$e,S(m),v,.094)}let x=as(e,g);x.position.y=.84,u.push(m=>x.rotation.z=p*(.22+.6*ge(m*(s?1.8:2.7))))}}let l=new i;if(a)for(let p=-1;p<=1;p++){let g=.41*p;Fn(l,"y",[[0,.78,0,.36,.43],[g,.57,-.63,.44,.49],[1.4*g,.15,-1.04,.46,.56],[1.56*g,-.74,-1.37,.46,.6],[1.45*g,-1.6,-1.41,.43,.56],[g,-2.18,-1.71,.36,.514],[g,-2.55,-2.22,.26,.33],[1.5*g,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][p+1])}else for(let p=0;p<(s?12:6);p++){let g=.85-p*(s?.052:.09);l.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][p%3]:o,0,a?-p*.51:.19*p,-p*(a?.27:.78),g,g,.98),s&&l.part("cone",$e,0,.19*p+g,-p*.78,.47,1.42,.47)}let d=as(e,l);return d.position.z=-2.46,as(e,n),e.userData.tick=p=>{d.rotation.y=.36*ge(p*1.86);for(let g of u)g(p)},e}function m8(i,t){let e=[];for(let s=0;s<14;s++){let r=new ie;for(let a of[-1,1]){let o=new t;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?oi:Jn),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],oi),as(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let h=(s+n)/34,c=Math.floor(h),f=h-c,u=ge(c*517+n)*M2,l=gs(u),d=ge(u),p=7+Math.floor(8*(.5+.499*ge(c*183+n)));for(let[g,x]of e.entries()){if(x.visible=g<p&&f<.39,!x.visible)continue;let m=(f-.19)*1570-6*g,y=(g%2?1:-1)*(3+g*3)+ge(c+n)*60;x.position.set(r+l*m-d*y,a+36+ge(g*4.2)*6+1.37*ge(s+g),o+d*m+l*y),x.rotation.y=Wh(l,d),x.children[0].rotation.z=.66*ge(s*10+g),x.children[1].rotation.z=-x.children[0].rotation.z}}}function w2(i,t,e,n,s){let r=u8(n,s),a=m8(i,t),o=new Map;function h(d,p=0){let g=d==="mermaid"?d+p:d;if(!o.has(g)){let m=d in Xh?p8(t,d):d8(t,d,p);i.add(m),o.set(g,m)}let x=o.get(g);return x.visible=!0,x}let c,f;function u(d,p){let g=Math.floor(d/1500),x=Math.floor(p/1500),m=Math.imul(g,73856093)^Math.imul(x,19349663);if(m!==c){c=m,f=null;let y=Math.abs(Math.sin(m*1e-4)*12345)%1,S=g*1500+750,v=x*1500+750;y<.36&&s(S,v).offshore>480&&!r.some(w=>Yo(S-w.x,v-w.z)<1100)&&(f={kind:y<.16?"shark":y<.26?"whale":y<.3?"kraken":y<.34?"serpent":"isleback",x:S,z:v,size:.72+Math.abs(m)%10*.074})}return r.find(y=>Yo(y.x-d,y.z-p)<580)||f}function l(d,p,g,x,m){a(d,g,x,m);for(let C of o.values())C.visible=!1;if(p?.culture){let C=Fl(p);if(!C)return;let M=p.sites.find(U=>U.kind==="town"&&Yo(U.x+p.x-g,U.z+p.y-m)<252);if(!M)return;let E=h(C),L=C==="unicorn",B=C==="dragon",_=d*(L?.39:B?.18:.26)+(L?-.71:p.id*.07),P=L?3.2:B?64:52,D=L?9:38,k=M.x+P*ge(_),O=M.z+(L?20:-22)+D*gs(_),z=L?1.04:B?2.37:1.74;E.scale.setScalar(z),E.position.set(p.x+k,e(p,k,O)+(L?3.87:B?58+6*ge(_*2):49+4*ge(_*2)),p.y+O),E.rotation.set(0,Wh(P*gs(_),-D*ge(_)),L?0:-.2,"YXZ"),E.userData.tick(d);return}if(p)return;let y=u(g,m);if(!y)return;let S=Yo(y.x-g,y.z-m);if(S>560)return;let{kind:v,size:w}=y,b=h(v,y.id),T=d*(v==="shark"?.34:.13);if(v==="mermaid")b.position.set(y.x,.19*ge(d*1.72),y.z),b.rotation.y=.25*ge(d*.71);else{let C=v==="shark"||v==="whale"||v==="serpent";b.scale.setScalar(w*(v==="whale"?2.17:1));let M=C?31*ge(T):0,E=C?12*gs(T):0;b.position.set(y.x+M,(v==="shark"?-1.45:0)+w*.92*ge(d*1.14)-Math.max(0,S-410)*.35,y.z+E),b.rotation.y=C?Wh(31*gs(T),-12*ge(T)):.29*ge(d*.44)}b.userData.tick(d)}return l.sites=r,l}var{sin:Ri,cos:cs,hypot:g8,PI:S2}=Math;function T2(i,t,e){function n(y){let S=new t,v=y?"#172238":"#407599",w="#e1fdff";S.part("round",v,0,0,0,1.12,1,3),S.part("round",w,0,-.41,.55,.92,.67,2.43),y||S.part("ball",v,0,-.17,2.99,.49,.29,.86),S.part("ball",v,0,0,-2.47,.59,.48,1.85),S.tri([0,.9,.55],[0,y?3:1.87,-1.14],[0,.71,-1.28],v);for(let b of[-1,1])S.tri([0,0,-3],[b*1.74,0,-4.3],[0,0,-4.14],v),S.tri([b*.8,0,1.1],[b*2,-.65,-.67],[b*.9,-.47,-.47],v),S.part("ball",y?w:"#142336",b*.87,.16,1.77,.105,y?.27:.09,y?.53:.13);return S.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let y of[-1,1])r.tri([0,0,.45],[y*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,y*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),h=new t;h.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let y of[-1,1]){for(let S=-1;S<=1;S++)h.bar("#cd361c",[y*.42,.34,S*.24],[y*1.22,0,S*.53],.094);h.part("ball","#ff7431",y*.81,.61,.64,.32,.31,.35),h.part("ball","#2f1e28",y*.25,.74,.31,.11,.15,.11)}let c=h.finish();function f(y){let S=new ie,v=["#ff9930","#66edf7","#36253c"][y];for(let w of[-1,1]){let b=new t,T=[.66,.98,1.67][y];b.tri([0,0,.34],[w*T,0,.64],[w*T*.7,0,-.22],v),b.tri([0,0,.36],[w*T*.71,0,-.22],[0,0,-.62],v),b.tri([0,0,.34],[w*T,0,.64],[w*T*.92,0,.83],y===1?"#dafefe":"#372036"),b.part("ball","#272535",0,0,0,.08,.09,y===1?.81:.44),S.add(b.finish())}return S}let u=[f(0),f(1),f(2)],l=[...s,...o,c,...u];for(let y of l)i.add(y),y.visible=!1;let d,p,g,x,m;return(y,S,v,w,b,T,C)=>{for(let z of l)z.visible=!1;if(S?.type==="ridge")return;let M=g8(v-d,w-p);if((S!==g||d===void 0||M>(S?48:168))&&(m=y,d=v,p=w,g=S,x=T),!S){if(C<220)return;let z=7*Math.max(0,1-(y-m)*2,((M||0)-96)/60),U=cs(d*8e-4+p*4e-4)>.32;for(let[A,F]of o.entries()){let N=(y+d*.003+p*.005+100)%8.3-A*.107;if(N>1.28||N<0)continue;let I=23+9*N+A*.8,R=9+6*Ri(A*2.3),V=9.6*N*(1.28-N)-.37-z;F.visible=V>-.64,F.position.set(d+I*cs(x)-R*Ri(x),V,p+I*Ri(x)+R*cs(x)),F.rotation.set(-Math.atan2(9.6*(1.28-2*N),9),S2/2-x,0,"YXZ")}for(let A=0;A<3;A++){if(A===2?!U:A<2&&U)continue;let F=s[A],N=y*(A===2?.64:1.34)+A*.49,I=34+25*Ri(N*.51)+A*5,R=18*cs(N*.51)-A*7,V=Ri(N)*(A===2?2.7:3.64)-z;V<-.95||(F.position.set(d+I*cs(x)-R*Ri(x),V,p+I*Ri(x)+R*cs(x)),F.rotation.set(-.55*cs(N),S2/2-x+Math.atan2(18*Ri(N*.51),25*cs(N*.51)),0,"YXZ"),F.visible=!0)}return}let E=d-S.x,L=p-S.y;if(coastDistance(S,E,L)<36){let z=E+5*cs(y*.81),U=L+5*Ri(y*.63);coastDistance(S,z,U)>2&&!quay(S,z,U)&&!S.cold&&(c.visible=!0,c.position.set(S.x+z,e(S,z,U),S.y+U));return}if(S.cold)return;let _=b>.47?2:S.wet?1:0,P=y*(_===2?1.28:.71),D=u[_],k=E+10*Ri(P),O=L+7*cs(P*.71);D.position.set(S.x+k,e(S,k,O)+(_===2?11:2.5)+Ri(P*2),S.y+O),D.visible=!0,D.rotation.y=Math.atan2(10*cs(P),-4.97*Ri(P*.71)),D.children[0].rotation.z=.83*Ri(y*(_===1?36:13)),D.children[1].rotation.z=-D.children[0].rotation.z}}function E2(i,t,e,n,s,r,a,o){let{x:h,z:c}=e,f=e.kind==="capital",u=["forest","pine","snow","crystal"].includes(t.type),l=["han","edo"].includes(t.culture),d=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[p,g,x,m,y]=ss(t),S="#ffbd40",v="#774434",w="#384157",b=(D,k)=>n(h+D,c+k),T=(D,k,O,z,U,A,F)=>i.part("box",D,h+k,O,c+z,U,A,F),C=(D,k,O)=>i.blocks.push([h+D,c+k,O]),M=(D,k,O,z,U,A)=>i.part("cylinder",D,h+k,O,c+z,U,A,U);function E(D,k,O){M(v,D,k+5,O,.28,12),i.tri([h+D,k+11,c+O],[h+D+11,k+9,c+O+2],[h+D,k+5,c+O],"#e43528")}if(e.kind==="port"){a(i,t,h,c,n,s,r),r&&o(i,h,c,n,t);let D=e.shore-c,k=e.sign;T(v,0,1.85,D+26*k,14,1,100);for(let O=-24;O<76;O+=2){let z=D+k*O;if(r&&T(O%4?"#ba814c":"#cf9359",0,2.39,z+1*k,14,.12,1.92),O%12===0)for(let U of[-1,1])M(v,6.8*U,0,z,.73,8),r&&M("#f7d392",6.8*U,3.4,z,.81,.72)}for(let O of[-1,1]){let z=O*24,U=k*86,A=b(z,U);ii(i,t,h+z,A,c+U,-O*Math.PI/2,1.08,r,!1,"shed"),C(z,U,12);for(let F=0;F<4;F++){let N=O*(12+5*(F%2)),I=(101+5*Math.floor(F/2))*k;T("#ce8842",N,b(N,I)+1.8,I,4,4,4),T(v,N,b(N,I)+2,I,4.2,.5,4.2)}E(O*6,4,D+k*72)}return}if(e.kind==="farm"){let D=b(0,-45);if(ii(i,t,h,D,c-45,0,1.36,r,!1,"shed"),C(0,-45,17),t.alien){for(let k of[-39,39])for(let O of[-9,26])ii(i,t,h+k,b(k,O),c+O,-Math.sign(k)*Math.PI/2,.92,r,!1,"shed"),C(k,O,11);return}for(let k of[-1,1]){for(let O=0;O<5;O++){let z=k*(17+O*13);T(u?"#935933":"#ae733f",z,b(z,23)+.08,23,11,.3,96);for(let U=0;U<7;U++){let A=U*14-20,F=b(z,A);if(M(v,z,F+3,A,.85,8),i.part(u?"cone":"ball",u?"#235b49":t.dry?"#71973a":"#5f9c31",h+z,F+8,c+A,5,u?17:5,5),r&&!u)for(let N=-1;N<=1;N++)i.part("ball","#ff7531",h+z+N*2,F+7,c+A+4,.88,.88,.88)}}for(let O of[1,3])T(v,k*44,b(0,75)+O,75,68,.5,.7);for(let O=0;O<=6;O++)T(v,k*(10+O*11),b(0,75)+1.9,75,1,4,1)}return}let L=b(0,0);function B(D,k,O,z){let U=b(D,k);if(M(p,D,U+O/2-2,k,z,O+5),C(D,k,z+.7),M(g,D,U+O,k,z*1.1,3),i.part(d?"round":l?"roof":"cone",x,h+D,U+O+(d?2:z),c+k,z*1.29,z*(d?1.22:2.3),z*1.29),r)for(let A=0;A<8;A++){let F=A*Math.PI/4;i.part("box",w,h+D+Math.sin(F)*z,U+O-7,c+k+Math.cos(F)*z,1.7,6,.75,F)}E(D,U+O+z*(d?1.18:1.88),k)}let _=f?-104:-30,P=f?2.5:1.82;if(ii(i,t,h,b(0,_),c+_,0,P,r,!0),C(0,_,P*10.5),f){for(let D of[-1,1])B(D*43,_,46,11);for(let D of[-1,1]){for(let k of[-24,104]){let O=D*98;a(i,t,h+O,c+k,n,s,r),r&&o(i,h+O,c+k,n,t)}T(p,D*187,L+12,0,8,25,374),T(p,D*100,L+12,187,174,25,8),T(p,D*94,L+12,-187,188,25,8);for(let k=-180;k<=180;k+=8)if(C(D*187,k,6),C(k,-187,6),Math.abs(k)>13&&C(k,187,6),T(g,D*187,L+26,k,9,5,4),D>0)for(let O of[-187,187])T(g,k,L+26,O,4,5,9);for(let k of[-187,187])B(D*187,k,42,13);B(D*22,187,39,12)}if(r)for(let D of[-1,1]){for(let k of[4,21,23])T(g,D*105,L+k,191.1,153,k===21?.64:1.31,.94),T(g,D*191.1,L+k,0,.94,k===21?.64:1.31,362);for(let k=0;k<4;k++){let O=D*(48+k*36);T(g,O,L+10,191,4.7,26,3.5),T(x,O,L+22,191,6,1.38,4.52),T(m,O,L+16,192.95,2.76,9,.46),i.tri([h+O-1.38,L+11.5,c+193.2],[h+O,L+8.44,c+193.2],[h+O+1.38,L+11.5,c+193.2],m);for(let z of[-1,1])i.tri([h+O,L+18,c+193.4],[h+O+z,L+15,c+193.4],[h+O,L+12,c+193.4],z>0?S:y)}}T(m,0,L+24,187,33,14,10),T(S,0,L+25,192,6,7,1)}else for(let D of[-1,1])for(let k=0;k<6;k++){let O=D*26,z=k*12+6;T("#316538",O,b(O,z)+1.6,z,6,3.5,12),i.part("ball","#639642",h+O,b(O,z)+4,c+z,3,4,3)}}var{PI:mn,sin:_e,cos:zn}=Math,xs=2*mn,ue="#ffbe3f",Hi="#fff2a3",On="#121733",yi="#1d4265",qh="#f32c23",$n="#6a3026",mr="#a1502e",Zo="#197d85",x8="#fff1c7";function yn(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function zl(i,t,e){for(let n=0;n<8;n++){let s=n*mn/4,r=(a,o)=>t(_e(a)*e*o,zn(a)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),Hi),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),ue)}}function A2(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let h=a*(o?8:4);for(let c=0;c<s.count;c++){let f=r[c*3],u=r[c*3+1],l=r[c*3+2],d=e?-f/6:(-.58-l)/3,p=_e(h-6*d)*d;e?s.setXYZ(c,f,u+.24*p,l+.73*p):s.setXYZ(c,f+.38*p,u+.23*p+(o?.7:0)*d,l)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function C2(i,t){if(i.paintedPeople)return Fd();if(i.realPeople)return gd();let e=new t.Group,n=new t.Group,s=[],r=[],a=[],o=[];e.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let h=new i,c=new i,f=new i,u=new i,l="#ffb888",d="#d36b55",p="#221b38",g="#493254",x="#956080",m="#15244a",y="#147a8c",S="#40dfd3",v="#d51a40",w="#8d183e",b="#ffefd4";function T(U,A,F=10){let N=([I,R,V,W],j)=>[R*_e(j*xs/F),I,W+V*zn(j*xs/F)];for(let I=1;I<A.length;I++)for(let R=0;R<F;R++){let V=A[I-1],W=A[I];yn(U,N(V,R),N(V,R+1),N(W,R+1),N(W,R),V[4])}}function C(U,A,F,N,I){let R=U.finish();return R.position.set(F,N,I),A.add(R),R}T(h,[[2.43,0,0,0,m],[2.64,.61,.43,0,m],[3,.56,.39,0,yi],[3.27,.51,.38,0,m],[4.13,.72,.46,0,yi],[4.48,.79,.39,0,m],[4.6,.31,.27,0,l],[5,.26,.26,0]],12);for(let U of[-1,1]){h.tri([0,3.38,.45],[U*.44,4.49,.4],[0,4.5,.5],b),h.tri([0,3.38,.45],[U*.66,4.11,.3],[U*.44,4.49,.4],y),h.bar(ue,[0,3.38,.46],[U*.44,4.49,.41],.034),h.part("round",y,U*.74,4.35,0,.36,.23,.38),h.part("ball",ue,U*.74,4.45,.02,.35,.15,.39);for(let W=0;W<3;W++)h.part("ball",ue,U*(.18+.09*W),3.49+.2*W,.425,.059,.064,.052);for(let W=-3;W<=3;W++){let j=W*.46,Z=(J,G)=>[U*(.74+.356*zn(J)),4.4-G,.38*_e(J)];h.tri(Z(j-.23,0),Z(j+.23,0),Z(j,.34+.04*zn(W*mn)),W%2?ue:Hi)}let A=new i,F=new i,N=new i,I=new i;T(A,[[-1.72,.168,.16,.08,On],[-1.55,.197,.19,.065,m],[-1.26,.19,.202,.034,yi],[-1.13,.207,.204,.017,m],[-.64,.263,.294,0,m],[-.23,.288,.336,0,On],[.12,.217,.22,0]]),Vd(F,U,On,mr,$n,ue),T(F,[[-.64,.218,.22,0,$n],[-.5,.256,.29,-.028,ue],[-.455,.27,.3,-.029,$n],[-.322,.286,.29,-.015,On],[-.29,.199,.185,0,m],[.084,.185,.175,0]]),F.part("box",ue,U*.196,-1.251,0,.046,.122,.18);for(let W=0;W<4;W++){let j=-.62-.139*W;F.bar(mr,[U*.103,j,.19],[-U*.103,j-.117,.196],.026)}let R=C(A,e,U*.285,3.38,0);R.rotation.z=U*.034,s.push(R),a.push(C(F,R,0,-1.61,.065)),T(N,[[-1.14,.16,.181,0,yi],[-1.025,.193,.194,0,On],[-.94,.196,.208,0,yi],[-.89,.23,.23,0,m],[-.54,.211,.216,0,yi],[-.28,.279,.285,0,m],[0,.25,.25,0,m],[.16,.1,.13,0]]),T(I,[[-1.063,.127,.16,0,$n],[-.824,.123,.153,0,ue],[-.793,.14,.165,0,Zo],[-.439,.211,.203,0,ue],[-.398,.22,.209,0,$n],[-.293,.227,.224,0,m],[-.244,.174,.17,0,yi],[.097,.183,.172,0]]);for(let W=0;W<3;W++)I.part("ball",Hi,U*.18,-.467-.11*W,.042,.04,.046,.045);I.part("round",$n,0,-1.01,0,.146,.203,.194),I.part("ball",ue,U*.138,-.989,0,.042,.103,.104);for(let W=0;W<4;W++){let j=.13-.083*W;I.bar(l,[0,-1.102,j],[-U*.056,-1.303+.024*Math.abs(W-1),j+.024],.044)}I.bar(l,[-U*.076,-.953,.126],[-U*.123,-1.114,.191],.069);let V=C(N,n,U*.763,4.332,0);V.rotation.z=U*.113,r.push(V),o.push(C(I,V,0,-1.012,0))}T(h,[[2.79,.65,.48,0,w],[2.96,.662,.5,0,v],[3.15,.6,.48,0,$n],[3.38,.6,.46,0,ue],[3.42,.56,.44,0]]),h.part("box",ue,.05,3.265,.5,.48,.27,.084),h.part("box",$n,.05,3.265,.56,.31,.132,.06),h.bar($n,[-.57,4.41,-.39],[.52,3.15,-.41],.105),h.part("box",$n,.55,2.99,-.39,.53,.54,.35,-.36),h.part("box",mr,.55,3.12,-.41,.56,.29,.4,-.36),h.part("ball",ue,.61,3.06,-.61,.076,.08,.053),T(h,[[4.27,.49,.51,0,w],[4.47,.74,.62,0,v],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,w],[4.71,.25,.24,0]]),h.part("ball",v,.46,4.57,-.49,.3,.28,.27),h.part("ball",m,-.26,4.48,.59,.26,.245,.13),zl(h,(U,A)=>[U-.26,A+4.48,.74],.225);let M=U=>[-.87+.96*U,2.68+1.096*U,-.565-.057*U];for(let[U,A,F,N]of[[0,1,.169,$n],[0,.1,.192,ue],[.8,.85,.19,ue],[.92,1,.192,ue],[1,1.11,.131,b],[1.11,1.16,.132,Hi]])h.bar(N,M(U),M(A),F);h.part("ball",v,-.435,3.16,-.725,.111,.109,.05);for(let U=0;U<16;U++){let A=U/15;h.part("ball",U%2?ue:Hi,.16+.51*A,3.211-.142*_e(mn*A)+.322*A,.51-.263*A*A,.043,.038,.05)}h.part("round",S,.396,3.106,.48,.061,.116,.065);let E=C(h,n,0,0,0);T(c,[[.03,.08,.1,.36,d],[.17,.36,.36,.29,l],[.41,.638,.568,.16,l],[.8,.765,.702,.07,l],[1.19,.739,.72,.02,l],[1.5,.55,.5,0,p],[1.66,0,0,0]],16),c.part("round",p,0,.964,-.191,.84,.911,.78);let L=(U,A,F=0)=>[U,A,.783-.58*U*U+F];for(let U of[-1,1]){let I=function(R,V,W,j,Z,J){let G=H=>F(R+zn(H)*W,V+_e(H)*j,Z);for(let H=0;H<14;H++)f.tri(F(R,V,Z+.012),G(H*xs/14),G((H+1)*xs/14),J)};c.part("ball",l,U*.716,.61,.047,.15,.215,.15),c.part("ball",ue,U*.79,.437,.12,.088,.096,.086),c.part("cliff",S,U*.79,.28,.12,.065,.21,.072);let A=(R,V,W=0)=>L(U*R,V,W),F=(R,V,W=0)=>A(R,V,W+.021),N=(R,V,W=0)=>F(.108+.417*R,.066*R-.035+(V?.145:-.117)*_e(mn*R)**.68,W);for(let R=0;R<10;R++){let V=R/10,W=(R+1)/10;yn(f,N(V,0),N(W,0),N(W,1),N(V,1),"#fff9eb");let j=Z=>{let J=N(Z,1,.083);return J[1]+=.022+.038*Z,J};yn(f,N(V,1,.082),N(W,1,.082),j(W),j(V),On)}I(.301,.005,.131,.15,.016,On),I(.301,-.009,.111,.117,.032,"#007483"),I(.301,-.051,.097,.067,.048,S),I(.301,.034,.062,.094,.061,On),I(.3-U*.061,.07,.041,.045,.097,"#fffff5"),I(.348,-.063,.021,.02,.087,Hi),f.tri(F(.399,.13,.082),F(.472,.067,.08),F(.599,.142,.051),On),f.tri(F(.429,.119,.083),F(.508,.059,.081),F(.557,.179,.049),On),c.tri(A(.101,.969,.014),A(.432,1.065,.013),A(.285,.969,.025),p),c.tri(A(.285,.969,.025),A(.432,1.065,.013),A(.592,1.02,.003),p);for(let R=0;R<3;R++){let V=.38+R*.056;c.tri(A(V,.569,.01),A(V+.029,.616,.011),A(V+.045,.614,.016),"#ec917e")}}c.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],d),c.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let U=0;U<8;U++){let A=(R,V)=>L(.357*R-.174,.365+.063*(2*R-1)**2+.023*R-(1-R)*R*V,-.024),F=U/8,N=(U+1)/8;yn(c,A(F,0),A(N,0),A(N,.302),A(F,.302),"#7f283d");let I=R=>{let V=A(R,.138);return V[2]+=.014,V};c.tri(A(F,0),A(N,0),I((F+N)/2),b)}function B(U,A,F,N,I,R){let[V,W,j]=U,Z=[V+(A[0]-V)*.39+N,W+(A[1]-W)*.42,j+(A[2]-j)*.39+I],J=X=>[Z[0]+X*F*I/.22,Z[1],Z[2]-X*F*N/.22],G=J(-1),H=J(1),$=[Z[0]+N*.43,Z[1],Z[2]+I*.43];c.tri(U,G,$,R),c.tri(U,$,H,p),c.tri(G,A,$,p),c.tri($,A,H,R),c.tri(G,U,H,p),c.tri(G,H,A,p);let et=X=>$.map((tt,st)=>tt+(A[st]-tt)*X+(st===0?N:st===2?I:0)*.046);c.tri(G,et(.06),et(.19),x)}for(let U=-5;U<=5;U++){let A=mn+U*.324;B([.68*_e(A),1.42,.67*zn(A)-.13],[1.02*_e(A+.19),.13+.23*zn(U*2),1.05*zn(A+.19)-.09],.251,.213*_e(A),.213*zn(A),U%3?g:x)}for(let[U,A,F]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])B([U,1.61,.51],[A,F,.86-.88*A*A],.191,.05,.226,g);T(c,[[1.37,.92,.85,0,w],[1.64,.918,.86,0,v],[1.75,.89,.847,0,m],[2.05,.808,.741,0,On],[2.16,.04,.04,0]],14);let _=(U,A,F=0)=>{let N=.5+.5*zn(3*U),I=.73+A*(.94-.47*N);return[I*_e(U),1.371+F+.585*A*A*N+.117*_e(U),I*zn(U)]};for(let U=0;U<30;U++){let A=xs*U/30,F=xs*(U+1)/30;for(let N of[.5,1])yn(c,_(A,N-.5),_(F,N-.5),_(F,N),_(A,N),N<1?yi:On);yn(c,_(A,1),_(F,1),_(F,1,.08),_(A,1,.08),ue)}for(let U of[-1,1]){let A=U<0?-1.018:1.209;c.part("round",y,0,1.864,A,.369,.345,.112),zl(c,(F,N)=>[F,1.864+N,A+U*.128],.348)}for(let U=0;U<30;U++){let A=U*xs/30,F=(U+1)*xs/30;yn(c,_(A,.851,.028),_(F,.851,.028),_(F,.906,.028),_(A,.906,.028),v),U%2===0&&c.tri(_(A,.85,.031),_(F,.85,.031),_((A+F)/2,.72,.031),ue)}let P=(U,A)=>[-.69-1.89*U+.206*_e(U*mn)+A,1.626+3.19*U-1.97*U*U+A*.887,-.476+.273*_e(U*mn)];for(let U=0;U<16;U++){let A=U/16,F=(U+1)/16;c.bar(Hi,P(A,0),P(F,0),.025);for(let N of[-1,1]){let I=.393*N*_e(A*mn),R=.393*N*_e(F*mn);yn(c,P(A,0),P(F,0),P(F,R),P(A,U%3?I:I*.39),U>12?b:N<0?y:S),c.tri(P(A,.16*I),P(F,R),P(F,.71*R),N<0?S:b)}}for(let U=0;U<10;U++){let A=(I,R)=>[-.89-1.47*I+.28*_e(mn*I)+R*.4,1.72+.52*I+.44*_e(mn*I)+R,-.66-.39*I],F=U/10,N=(U+1)/10;yn(c,A(F,0),A(N,0),A(N,.22*_e(mn*N)),A(F,.22*_e(mn*F)),U>7?Hi:v),c.tri(A(F,0),A(N,0),A(N,-.14*_e(mn*N)),ue)}for(let U of[-1,1])for(let A=0;A<4;A++){let F=A*.091;B([U*(.578+F),1.369,.463-F],[U*(.622+F),.496-A*.136,.521-F],.136,U*.064,.12,g)}let D=C(c,E,0,4.718,0),k=C(f,D,0,.768,0);D.scale.set(.717,.722,.721);for(let U of[-1,1]){let A=(N,I)=>[U*(.057+N*(.581+.58*I)+I*.17),2.965-I*(1.59-.36*N),-.59-.54*I+N*N*.616];for(let N=0;N<6;N++){let I=N/6,R=(N+1)/6;for(let[V,W,j]of[[0,.69,m],[.69,.889,y],[.889,.942,ue],[.942,1,On]])yn(u,A(I,V),A(R,V),A(R,W),A(I,W),j);u.tri(A(I,.69),A(R,.69),A((I+R)/2,.852),S)}let F=(N,I)=>[.46+N*(U===1?2.44:.85),4.558-.82*N+.16*_e(N*7)+I*(1-N*.36)-(U<0?.47*N:0),-.59-N*(U===1?2.4:2.93)];for(let N=0;N<14;N++){let I=N/14,R=(N+1)/14;yn(u,F(I,-.26),F(I,.26),F(R,.26),F(R,-.26),N===12?ue:U===1?v:w),yn(u,F(I,.26),F(I,.31),F(R,.31),F(R,.26),N===12?b:"#ff7151")}}let O=(U,A,F=0)=>[-.655+U*.934-A*(1.32-.61*U)+.13*_e(A*mn),4.547-A*(2.77-.63*U+.162*zn(U*6*mn))-.145*U,-.633-A*(1.61+.22*_e(U*mn))+.094*zn(U*6*mn)*A-F];for(let U=0;U<18;U++){let A=U/18,F=(U+1)/18,N=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let I=1;I<N.length;I++){let R=N[I-1],V=N[I],W=[m,yi,y][U%3];yn(u,O(A,R),O(F,R),O(F,V),O(A,V),U===0||U===17?ue:I<5?W:I===5?Zo:I===6?S:I===7?ue:On)}U%3===0&&u.tri(O(A,.865,.018),O(F,.865,.018),O((A+F)/2,.574,.018),Hi)}zl(u,(U,A)=>O(.49+.71*U,.424-.37*A,.088),.44),A2(n,u,!1);let z=n.userData.tick;return e.userData.tick=(U,A,F)=>{if(!e.visible)return;z(U,A),k.scale.y=1-.972*Math.max(0,1-Math.abs(U%4.38-3.91)*12),D.rotation.y=(A?.036:.164)*_e(U*1.42),D.rotation.z=.039*_e(U*1.32)+(A?.045*s[0].rotation.x:0),D.rotation.x=A?.038*_e(U*9):.047*_e(U*1.84),E.position.y=.029*_e(U*2.55);let N=A?F===void 0?s[0].rotation.x/.69:_e(F):0,I=.69*Math.abs(N),R=Math.min(1,Math.max(0,(I-.28)/.22)),V=1.61*(1-zn(I))+1.67*(1-zn(.31*I))+.046*I+.19*Math.abs(N)*R;n.position.y=.54-V;for(let W=0;W<2;W++){let j=.69*(W?-N:N);s[W].position.y=3.38-V,a[W].rotation.x=j<0?-j*.69:j*.36,o[W].rotation.x=-.186-(A?.31*Math.max(0,-r[W].rotation.x):.032*_e(U*1.93+W))}},{group:e,legs:s,arms:r}}function R2(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(f,u,l)=>{let[d,p,g]=s[f];return[u*p*(.62+l*.38),-1.3+l*(g+1.3),d]},a=[$n,mr,$n,mr,ue,yi,yi,ue];for(let f=0;f<s.length;f++){for(let u of[-1,1])if(f){for(let d=0;d<8;d++)yn(n,r(f-1,u,d/8),r(f,u,d/8),r(f,u,(d+1)/8),r(f-1,u,(d+1)/8),a[d]);let l=(d,p)=>{let g=r(d,u,1);return g[1]+=p,g};n.bar(yi,l(f-1,0),l(f-1,1.02),.127),n.bar(mr,l(f-1,1),l(f,1),.145),n.bar(ue,l(f-1,.5),l(f,.5),.053)}if(f)yn(n,r(f-1,-1,1),r(f-1,1,1),r(f,1,1),r(f,-1,1),f%2?"#ce8044":"#b96935");else for(let u=0;u<8;u++)yn(n,r(0,-1,u/8),r(0,1,u/8),r(0,1,(u+1)/8),r(0,-1,(u+1)/8),a[u])}n.part("box",yi,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",ue,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",Zo,0,5.93,-6.58,4.02,1.36,3.47);for(let f of[-1,1]){for(let u of[.88,1.71])n.part("box",Hi,f*u,4.04,-8.59,.67,1.21,.12),n.part("box",ue,f*u,4.03,-8.68,.78,.093,.08),n.part("box",Hi,f*2.36,4.05,-7+1.57*(u-1.3),.09,1.14,.84);n.part("box",ue,f*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",$n,f*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",f*2.75,6,-7.88,.5,.63,.5),n.part("cone",On,f*2.75,6.57,-7.88,.58,.54,.58),n.bar(ue,[0,1.31,-8.75],[f*2.1,2.37,-8.75],.12);for(let u=1;u<6;u++){let[l,d,p]=r(u,f,.75);n.part("round",ue,l,d,p,.16,.29,.29),n.part("round",On,l+f*.09,d,p,.14,.2,.2)}}n.part("round",Zo,0,2.36,-8.77,.96,.98,.15),zl(n,(f,u)=>[f,2.36+u,-8.97],.95),n.bar(mr,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",ue,0,5.31,10.76,.83,.94,1.6);for(let f of[-1,1]){n.part("ball",On,f*.67,5.56,11.32,.18,.24,.25);for(let u=0;u<3;u++)n.tri([f*.41,5.5,10.31],[f*(2.94-u*.54),7.3-.47*u,8.56-u*.44],[f*.48,4.79,10.45-u*.4],u%2?ue:Hi)}n.part("cylinder",$n,0,9.62,0,.25,16.8,.25),n.bar(mr,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let f of[-1,1]){n.bar($n,[f*5.02,14.41,0],[f*3.28,2.17,-4.56],.068),n.bar(ue,[f*5,14.41,0],[0,16.57,0],.071);for(let u=0;u<8;u++){let l=u/8,d=(u+1)/8,p=m=>[f*3.37*m,15.75-m*13.35,4.86*m],g=p(l),x=p(d);n.bar(On,g,x,.061),n.tri(g,x,[g[0]+f*.44,g[1]-.9,g[2]-.99],u%2?ue:qh)}}let o=(f,u,l=0)=>[f,u,.36+2.34*_e((u-5.44)*mn/9)-l];for(let f=0;f<18;f++){let u=5.44+.5*f;for(let[l,d]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let p=f===1||f===16?ue:f===0||f===17||l!==-4.21?Zo:x8;yn(n,o(l,u),o(d,u),o(d,u+.5),o(l,u+.5),p)}}let h=(f,u)=>o(u*_e(f),9.95+zn(f)*u,.112);for(let f=0;f<32;f++){let u=xs*f/32,l=xs*(f+1)/32;yn(n,h(u,2.09),h(l,2.09),h(l,2.44),h(u,2.44),qh)}for(let f=0;f<8;f++){let u=f*mn/4;for(let l of[-1,1]){let d=(x,m)=>o(x*_e(u)+m*zn(u),9.95+x*zn(u)-m*_e(u),.26),p=f%2?1.99:3.31,g=l<0?yi:Zo;n.tri(d(0,0),d(.79,l*.49),d(.79,0),g),yn(n,d(.79,0),d(.79,l*.49),d(.5*p+.395,l*.245),d(.5*p+.395,0),g),n.tri(d(.5*p+.395,l*.245),d(.5*p+.395,0),d(p,0),g)}}n.part("ball",ue,0,17.98,0,.34,.34,.34),e.add(n.finish());let c=new i;for(let f=0;f<10;f++){let u=f/10,l=u+.1,d=(p,g)=>[-6*p,16.63+g*(.95-.32*p)+.16*_e(5*p),0];yn(c,d(u,-1),d(l,-1),d(l,1),d(u,1),f===2?ue:qh)}return A2(e,c,!0),e}function Ol(i,t,e,n,s,r,a){let[o,h,c,f,u]=ss(t),l=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),d=[];for(let y of[-1,1])for(let S of[-1,1])d.push([y*24,S*24,S>0?Math.PI:0]),(!l||y===S)&&d.push([y*51,S*(22+4*r()),S>0?Math.PI:0]),!l&&r()>.28&&d.push([y*(22+4*r()),S*51,-y*Math.PI/2]);let p=t.sites.find(y=>y.x===e&&y.z===n&&["port","town"].includes(y.kind)),g=P2(t);if(p)v8(i,t,e,n,s,a,p);else if(g>.42)for(let y of[-1,1])for(let S of[-1,1]){let v=e+y*50,w=n+S*49;(g>.79||y===S)&&roadDistance(t,v,w)>16&&coastDistance(t,v,w)>30&&d.push([y*50,S*49,S>0?Math.PI:0])}let x=(t.style+Math.floor(r()*d.length))%d.length;for(let[y,[S,v,w]]of d.entries()){let b=e+S,T=n+v,C=y===x?1.05:.87+.13*r();ii(i,t,b,s(b,T),T,w,C,a,y===x),i.blocks.push([b,T,C*10.6+.6])}if(!a)return;let m=Go(t)==="giant"?6:0;p?.kind==="town"&&t.alien&&J0(i,t,e,n+45,s),p&&Kd(i,t,e,n,s,l);for(let y of[-1,1]){let S=n+y*35,v=s(e,S);for(let b of[-1,1]){let T=e+13*b,C=s(T,S);i.part("cylinder",h,T,C+7+m/2,S,.45,16+m,.45),i.part("ball",u,T,C+15+m,S,.9,1.41,.9),i.part("roof",c,T,C+16.5+m,S,1.72,1.5,1.72),i.blocks.push([T,S,1.25])}if(l||t.alien)continue;let w=(b,T=0)=>[e-13+b*26,v+14+m-7*b*(1-b)-T,S+.18*T];for(let b=0;b<10;b++)i.bar(h,w(b/10),w((b+1)/10),.1),i.tri(w((b+.1)/10),w((b+.9)/10),w((b+.5)/10,2.7),[f,o,u][b%3])}}function P2(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function v8(i,t,e,n,s,r,a){let o=a.kind==="town",h=P2(t),c=Math.round((o?32:17)*h),f=[];for(let p of[1,-1])for(let g of[-1,1])f.push([51*p,51*g,g>0?Math.PI:0]);for(let p=0;p<(o?3:2);p++){let g=78+p*26;for(let x of[0,1])for(let m of[-1,1])for(let y of[-1,1])!o&&x===1||f.push(x?[y*24,m*g,y*-Math.PI/2]:[m*g,y*24,y>0?Math.PI:0])}if(o)for(let p of[78,104,130])for(let g of[-1,1])for(let x of[-1,1])f.push([g*p,x*51,x>0?Math.PI:0],[x*51,g*p,-x*Math.PI/2]);let u=0,l=[0,0,0,0],d=new Map;for(let[p,g,x]of f){if(u>=c)break;let m=e+p,y=n+g;if(coastDistance(t,m,y)<32||roadDistance(t,m,y)<17||t.sites.some(T=>T!==a&&Math.hypot(m-T.x,y-T.z)<(T.kind==="capital"?294:180)))continue;let S=s(m,y);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([T,C])=>Math.abs(S-s(m+T,y+C))>2.7))continue;let v=.81+.12*Math.abs(Math.sin(m*71+y));ii(i,t,m,S,y,x,v,r),i.blocks.push([m,y,10.6*v+.6]),u++;let w=Math.abs(p)>Math.abs(g)?p:g,b=(w===p?0:2)+(w>0?1:0);if(l[b]=Math.max(l[b],Math.abs(w)),r&&Math.min(Math.abs(p),Math.abs(g))===51){let T=Math.abs(p)>=Math.abs(g)?0:1,C=T+","+Math.sign(p)+","+Math.sign(g),M=T?g:p;d.set(C,{axis:T,along:M,side:Math.sign(T?p:g)})}}for(let{axis:p,along:g,side:x}of d.values()){let m=(y,S)=>{let v=Math.sign(g)*y,w=x*37.5+S,b=e+(p?w:v),T=n+(p?v:w);return[b,s(b,T)+.17,T]};for(let y=5;y<Math.abs(g);y+=4){let S=m(y,-1.8),v=m(y,1.8),w=m(y+4,1.8),b=m(y+4,-1.8);i.tri(S,v,w,"#ab885f"),i.tri(S,w,b,"#ab885f")}}r&&l.forEach((p,g)=>{let x=(m,y)=>{let S=g%2?m:-m,v=e+(g<2?S:y),w=n+(g<2?y:S);return[v,s(v,w)+.14,w]};for(let m=65;m<p;m+=4){let y=x(m,-5),S=x(m,5),v=x(m+4,5),w=x(m+4,-5),b=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(y,S,v,b),i.tri(v,w,y,b)}})}function I2(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[a,o,h,c,f]=ss(t);for(let u=0;u<e.n;u++)for(let l of[-1,1]){let[d,p]=e.point(36+u*e.step,l*22),g=.78+.12*Math.abs(Math.sin(d+p));if(ii(i,t,d,n(d,p),p,r-l*Math.PI/2,g,s,u===e.n-1&&l===1),i.blocks.push([d,p,10.6*g+.6]),!s)continue;let x=36+u*e.step,m=(b,T)=>{let[C,M]=e.point(x+b,l*T);return[C,n(C,M)+.13,M]},y=m(-2,4),S=m(2,4),v=m(2,16),w=m(-2,16);if(i.tri(y,S,v,"#b79064"),i.tri(y,v,w,"#b79064"),u===0||u===e.n-1){let[b,T,C]=m(-7,8);i.part("cylinder",o,b,T+3,C,.22,6,.22),i.part("ball",f,b,T+6,C,.81,1,.81),i.part("roof",h,b,T+7,C,1,.7,1)}}}function L2(i,t,e,n,s,r,a,o){let{sin:h,cos:c,PI:f,max:u,min:l}=Math,d=2*f,p=s(e,n),g="#f4b23c",x="#ffe985",m="#a05b33",y="#ffeecc",S="#233856",v="#1e8a97",[w,b,T]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[S,v,"#f97889"],C=(A,F,N)=>[e+A,p+F,n+N],M=(A,F,N,I,R,V,W,j,Z=0)=>i.part(A,F,...C(N,I,R),V,W,j,Z),E=(A,F,N)=>i.blocks.push([e+A,n+F,N]),L=(A,F)=>s(e+A,n+F)-p,B=(A,F,N,I,R,V=R,W=R)=>M(a?"round":"ball",A,F,N,I,R,V,W),_=(A,F,N,I=3)=>M("cylinder",A,0,F,0,N,I,N),P=(A,F,N,I,R,V,W,j=0)=>M("box",A,F,N,I,R,V,W,j),D=(A,F,N,I)=>i.bar(A,C(...F),C(...N),I),k=(A,F,N,I)=>i.tri(C(...F),C(...N),C(...I),A);function O(A,F,N,I,R){let V=l(L(F,N)-6,I-3);M("cliff",A,F,(I+V)/2,N,R,I-V,R),E(F,N,R+.9)}function z(A,F,N,I,R=0,V=0,W=0,j=d){let Z=a?32:12,J=a?6:3;function G(H,$){let et=W+(j-W)*H/Z,X=d*$/J,tt=N+I*c(X),st=c(et)*tt,rt=h(et)*tt,at=h(X)*I,bt=rt*c(V)-at*h(V),lt=rt*h(V)+at*c(V);return[st*c(R)-lt*h(R),F+bt,st*h(R)+lt*c(R)]}for(let H=0;H<Z;H++)for(let $=0;$<J;$++){let et=G(H,$),X=G(H+1,$+1);k(A,et,G(H,$+1),X),k(A,et,X,G(H+1,$))}}function U(A,F,N,I,R,V,W){k(V,A,F,R),k(V,F,I,R),k(W,A,R,N),k(W,R,I,N)}switch(o){case"orrery":{O(w,0,0,25,19),_(g,24,20),_(v,29,14,7),B(x,0,82,0,18);for(let A=0;A<3;A++){let F=30+11*A,N=.5*A+.07*t.style,I=A===1?-.8:.39+A*.42;if(z(A===1?b:g,82,F,1.8,N,I),B(A===2?T:b,F*c(N),82,F*h(N),5+A),a){B(y,-F*c(N),82,-F*h(N),3);for(let R=0;R<12;R++){let V=R*d/12;M("ball",A===0?x:g,c(V)*F*c(N)-h(V)*F*h(I)*h(N),82+h(V)*F*c(I),c(V)*F*h(N)+h(V)*F*h(I)*c(N),2,2,2)}}}if(a)for(let A=0;A<8;A++){let F=c(A*f/4)*46,N=h(A*f/4)*46;O(w,F,N,18,4),M("cone",g,F,24,N,5,14,5),B(x,F,32,N,1.8)}break}case"fossil":{for(let A=0;A<8;A++){let F=-49+13*A,N=h(A*.65)*7,I=.68+.44*h(A*.45),R=L(N,F);B(y,N,R+36*I,F,5*I,5*I,10);for(let V of[-1,1]){let W=N+22*V*I,j=L(W,F);E(W,F,3.1);let Z=[W,j-3,F],J=[N+V*28*I,R+21*I,F],G=[N,R+36*I,F];a?(D("#e9cd9d",Z,J,2.65*I),D(y,J,G,3.3*I),M("ball",y,...J,4*I,4*I,4*I),M("cone",y,N+4*V,R+42*I,F,3,15*I,3)):(k(y,Z,J,[W-5*V,R+19*I,F+3]),k(y,J,G,[W-5*V,R+19*I,F+3]))}}B(y,-5,25,52,20,19,17),B("#dbb980",-5,16,64,11,9,13),E(-5,55,17);for(let A of[-1,1])if(B(S,-5+A*10,26,64,6,7,6),D(y,[-5+11*A,35,49],[-5+19*A,62,29],4.5),a)for(let F=0;F<5;F++)M("cone",y,-5+9*A,10,52+F*4,2,9,2);break}case"falls":{let A=["#445c74","#617f83","#526573"];for(let F=-3;F<=3;F++){let N=F*17,I=-30+F*F*3,R=108-F*F*8+h(F*4)*10;if(O(A[(F+3)%3],N,I,R,19),M("cliff","#69af47",N,R,I,16,5,15),a)for(let V=0;V<7;V++){let W=V*d/7,j=N+12*c(W),Z=I+12*h(W);M("ball",V%2?"#408146":"#91c940",j,R+3,Z,6,6,6),F&&D("#377c4a",[j,R,Z],[j+2,R-23*r(),Z+5],1)}}for(let[F,N,I]of[[109,-14,8],[69,-1,15],[34,10,20]]){let R=F>90?68:F>40?33:2;if(R>2&&(P("#416273",0,R/2,N-4,I*2+11,R,28),E(0,N,15)),P("#4bbad8",0,(F+R)/2,N,I*2,F-R,6),a)for(let V=-5;V<=5;V++){let W=V*I*.2;P(V%2?"#85ecfa":"#b9fbff",W,(F+R)/2,N+3.2,.5+r(),F-R,.8),M("ball","#e4ffff",W,R+1,N+5,4,r()*6+1,5)}}M("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let A of[-1,1])if(O(w,18*A,0,28,11),D(g,[A*18,21,0],[A*48,81,0],6),D(x,[A*48,81,0],[A*30,108,0],5),B(b,A*30,108,0,8),a)for(let F=1;F<7;F++){let N=35+F*7,I=A*(25+F*3.5);U([I,N,0],[I+10*A,N+14,1],[I+7*A,N,0],[I+18*A,N+20,0],[I+9*A,N+6,3],y,T)}if(P(m,0,86,0,88,5,6),P(g,0,22,0,47,10,11),a)for(let A=-8;A<=8;A++){let F=A*4;D(x,[F,22+u(0,Math.abs(F)-17)*2,0],[F,89,0],.44),M("ball",b,F,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let A=o==="icegate",F=A?"#70bfdc":"#cea279",N=A?"#d5ffff":"#f9dca1";z(F,40,39,7,0,0,0,f),z(N,40,45,2,0,0,0,f);for(let I of[-1,1])if(O(F,39*I,0,43,10),P(N,39*I,40,0,22,5,23),O(F,58*I,-14,60,8),M("cone",N,58*I,77,-14,9,35,9),a)for(let R=0;R<7;R++){let V=I*(24+R*5),W=15+R*3,j=L(V,W)+8+r()*37;O(F,V,W,j,4),M(A?"cone":"box",N,V,j+2,W,7,A?25:5,7),A||M("ball","#699755",V,j+6,W,5,2,5)}if(A){z("#affaff",49,16,1.6);for(let I=0;I<6;I++)D(y,[0,49,0],[c(I*f/3)*19,49+h(I*f/3)*19,0],1.4)}else if(B(x,0,80,0,10),z(g,80,15,2),a)for(let I=0;I<11;I++){let R=I*f/10;D(g,[c(R)*16,80+h(R)*16,0],[c(R)*28,80+h(R)*28,0],1.6)}break}case"orchid":case"lotus":{let A=o==="orchid",F=A?88:24;O("#317953",0,0,F,A?7:13);for(let N=0;N<18;N++){let I=N*2.4,R=N%3,V=63-R*15,W=F-16+R*9,j=(Z,J,G)=>[Z*c(I+G),J,Z*h(I+G)];if(U([0,W,0],j(V*.66,W+10,-.48),j(V*.66,W+10,.48),j(V,W+18+R*11,0),j(V*.64,W+3,0),R===0?"#429b69":T,R===0?"#207052":R===1?"#d24b86":y),a&&R!==0){let Z=j(12+r()*9,F+20+r()*14,0);D(g,[0,F,0],Z,.82),B(x,...Z,2.6)}if(A&&R===0){let Z=j(45,W+10,0),J=j(45,W-23,0);D("#68a558",Z,J,.9),B(b,...J,4,8,4)}}B(g,0,F+5,0,15,12,15),B(x,0,F+23,0,9,14,9);break}case"windmill":{O(y,0,0,72,21),_(w,71,21),M("cone",b,0,84,0,22,28,22),_(g,46,23,4),B(g,0,99,0,3),B(m,0,62,22,6);let A=i.rotor=new i.constructor;for(let F=0;F<4;F++){let N=F*f/2+.4+t.style*.22,I=(R,V)=>[R*c(N)-V*h(N),R*h(N)+V*c(N),0];A.bar(m,I(1,0),I(52,0),1.6);for(let R=0;R<6;R++){let V=10+7*R,W=R===4?T:y;A.tri(I(V,0),I(V+7,0),I(V,12),W),A.tri(I(V+7,0),I(V+7,12),I(V,12),W),a&&A.bar(g,I(V,0),I(V,12),.4)}}if(a)for(let F=0;F<16;F++){let N=F*f/8;P(w,h(N)*18,56,c(N)*18,4,7,1,N),P(x,h(N)*18.6,56,c(N)*18.6,2,5,1,N),M("cylinder",m,h(N)*22,49,c(N)*22,.52,6,.52)}break}case"forge":{O("#582c3a",0,0,32,28),_("#fa5825",32,29),P(S,0,42,0,61,18,29),P("#713944",0,51,0,65,3,32);for(let A of[-1,1])k(S,[30*A,35,15],[30*A,52,15],[54*A,52,0]),k(S,[30*A,35,-15],[30*A,52,-15],[54*A,52,0]),k("#fb8447",[30*A,52,15],[30*A,52,-15],[54*A,52,0]),O("#532b3e",A*43,-22,68,11),M("cone","#ff6c24",43*A,83,-22,8,38,8);if(P("#441c36",0,71,0,26,28,27),P(g,0,72,0,28,9,29),D(m,[0,77,0],[45,119,0],5),B(g,45,119,0,7),a)for(let A=0;A<42;A++){let F=r()*d,N=23+r()*32;M("ball",A%2?x:"#ff6827",c(F)*N,30+r()*47,h(F)*N,1.5,2.4,1.5)}break}case"nautilus":{O("#ed8564",0,0,27,21);let A=a?56:19;for(let F=0;F<A;F++){let N=F/A,I=-N*2.22*d,R=6+42*N*N,V=6+19*N,W=c(I)*R,j=54+h(I)*R;B(F%2?y:T,W,j,0,V,V,V*1.19),a&&F%4===0&&D(g,[W,j,0],[W+c(I)*V*1.4,j+h(I)*V*1.4,0],2)}if(B("#dcffff",0,54,14,10),a)for(let F=0;F<14;F++){let N=F*d/14,I=c(N)*43,R=h(N)*31;B(F%2?b:"#ffa080",I,L(I,R)+1,R,6,6+r()*11,5)}break}case"kites":{for(let A=-1;A<=1;A++){let F=A*19,N=A*33,I=115-A*A*37+A*7,R=A===0?T:A===1?b:v;O(m,F-21,N,I,2.6),B(g,F-21,I,N,4),B(R,F+9,I-8,N,24,11,10);for(let V of[-1,1])if(k(R,[F+20,I-8,N],[F+49,I-8+V*18,N],[F+39,I-8,N+3]),k(g,[F+6,I-8,N+V*7],[F+18,I-11,N+V*6],[F+24,I-16,N+V*18]),B(y,F-4,I-6,N+V*8,4),B(S,F-5,I-6,N+V*10,2.5),a)for(let W=0;W<5;W++)D(W%2?y:g,[F+7+W*4,I-2,N+V*6],[F+4+W*4,I-9,N+V*9],1);a&&D(g,[F-21,I,N],[F-14,I-8,N],.7)}break}case"hourglass":{O(w,0,0,12,33),_(g,13,36),_(w,100,36,7),_(g,96,36);let A=a?30:10;for(let F=0;F<A;F++){let N=F*d/A,I=(F+1)*d/A;k(F%2?"#ffbe53":x,[0,51,0],[c(N)*26,94,h(N)*26],[c(I)*26,94,h(I)*26]),a&&M("ball",g,c(N)*32,104,h(N)*32,2,4,2)}M("cone",g,0,27,0,27,30,27),D(x,[0,37,0],[0,56,0],1.5);for(let F=0;F<6;F++){let N=F*d/6;D(m,[c(N)*31,12,h(N)*31],[c(N)*31,102,h(N)*31],3.5),B(b,c(N)*31,108,h(N)*31,5)}M("cone",w,0,110,0,25,15,25),B(x,0,120,0,5);break}case"moth":{O(w,0,0,44,9),B(S,0,62,0,7,29,7),B(g,0,87,0,9);for(let A of[-1,1]){D(g,[0,85,0],[A*16,109,0],1.3),B(x,A*16,109,0,3);for(let F of[-1,1]){let N=(R,V,W)=>[A*R,66+F*V,W],I=51+17*F;if(U(N(0,0,0),N(25,55,-5),N(I,6,-7),N(I,49,-15),N(I*.66,20,9),w,b),U(N(8,5,2),N(27,43,1),N(I-8,10,0),N(I-3,41,-10),N(I*.66,20,11),T,g),B(w,...N(I*.66,20,12),9,10,4),B(b,...N(I*.66,20,15),6,7,3),a)for(let R=0;R<6;R++)M("ball",x,...N(I*R/8,7*R,-1),2,2,2)}}break}}}var{sin:wt,cos:Ft,sqrt:Kh,hypot:vs,atan2:q7,pow:D2,abs:te,max:sn,min:_i,PI:Vn}=Math,gn=2*Vn,Xi=(...i)=>new nt(...i),ai=i=>new Tt(i),y8={box:new Lr,ball:new ya(1,0),round:new ya(1,1),cylinder:new Ps(1,1,1,10),cone:new va(1,1,9),roof:new va(1,1,4,1,!1,Vn/4),cliff:new Ps(.79,1,1,8)},Qo=new Is({vertexColors:!0,flatShading:!0,side:Pn}),Jo=Qo.clone();Jo.flatShading=!1;var Wa={value:0},Ga={value:Xi(0,-1e4,0)},vr=Qo.clone(),Wl={value:Xi()};vr.onBeforeCompile=i=>{i.uniforms.guard=Ga,i.uniforms.focus=Wl,i.uniforms.brushMap=Ko,i.uniforms.clock=Wa,i.vertexShader=`varying vec3 surface;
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
 `)};function _8(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let h=0;h<4;h++){let c=8<<h,f=a*c/256,u=r*c/256,l=Math.floor(f),d=Math.floor(u),p=(S,v)=>n[(S+c)%c+(v+c)%c*256+h*64],g=f-l,x=u-d,m=g*g*(3-2*g),y=x*x*(3-2*x);t[o+h]=255*((1-y)*((1-m)*p(l,d)+m*p(l+1,d))+y*((1-m)*p(l,d+1)+m*p(l+1,d+1)))}}let s=new Ur(t,256,256);return s.magFilter=di,s.minFilter=Si,s.wrapS=s.wrapT=Ui,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var Ko=_8(),tu=Qo.clone();tu.onBeforeCompile=i=>{vr.onBeforeCompile(i),i.uniforms.grain=Ko,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var eu=new Ur(new Uint8Array(4),1,1);eu.needsUpdate=!0;Jo.onBeforeCompile=function(i){i.uniforms.grain=Ko,i.uniforms.routes={value:this.userData.routes||eu},i.uniforms.cell={value:this.userData.cell||new se},i.uniforms.clock=Wa,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var $o=oe?f2({watch:Ga,focus:Wl,wind:Wa,grain:Ko,blankRoad:eu}):null;oe&&(vr.onBeforeCompile=$o.built(),tu.onBeforeCompile=$o.cliffs,Jo.onBeforeCompile=$o.land);var En=new ln,b8=Xi(0,1,0),Bl=Xi(),jh=new Map;function Bn(i){return i.isColor?i:(jh.has(i)||jh.set(i,ai(i)),jh.get(i))}var ci=class{constructor(){this.p=[],this.c=[],this.m=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b),oe&&this.m.push(s.mat??Zd(s))}tri(t,e,n,s){let r=Bn(s);for(let a of[t,e,n])this.push(...a,r)}part(t,e,n,s,r,a,o,h,c=0){let f=y8[t],u=f.index,l=f.attributes.position,d=Bn(e);En.position.set(n,s,r),En.scale.set(a,o,h),typeof c=="number"?En.rotation.set(0,c,0):En.quaternion.copy(c),En.updateMatrix();let p=u?u.count:l.count;for(let g=0;g<p;g++)Bl.fromBufferAttribute(l,u?u.getX(g):g).applyMatrix4(En.matrix),this.push(Bl.x,Bl.y,Bl.z,d)}bar(t,e,n,s){let r=Xi(...n).sub(Xi(...e)),a=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new ye().setFromUnitVectors(b8,r.normalize()))}finish(t=Qo){let e=new Fe;e.setAttribute("position",new ee(this.p,3)),e.setAttribute("color",new ee(this.c,3)),oe&&e.setAttribute("mat",new ee(this.m,1)),this.sprays&&(e.setAttribute("uv",new on(o2(this),2)),t=Bh(t)),e.computeVertexNormals();let n=new Pe(e,t);return n.castShadow=n.receiveShadow=!0,n}},$h=class extends Is{onBeforeCompile(t){t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eyeDir=normalize(vViewPosition);
   float grazing=1.-abs(dot(normal,eyeDir));
   float upLight=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
   vec3 sheen=mix(vec3(.54,.77,1.),vec3(1.,.87,.59),upLight);
   outgoingLight+=sheen*grazing*grazing*(.08+.32*upLight)*(reflectedLight.indirectDiffuse+.35*reflectedLight.directDiffuse);
   #include <opaque_fragment>`)}},F2=new $h({vertexColors:!0,side:Pn}),Pi=class extends ci{static paintedPeople=!oe;static realPeople=oe;finish(t=F2){let e=super.finish(t),n=e.geometry,s=n.attributes.position.array,r=n.attributes.normal.array,a=f=>Math.imul(Math.round(s[f]*5e3),73856093)^Math.imul(Math.round(s[f+1]*5e3),19349663)^Math.imul(Math.round(s[f+2]*5e3),83492791),o=new Int32Array(s.length/3),h=new Map,c=r.slice();for(let f=0;f<s.length;f+=3){let u=a(f);o[f/3]=h.get(u)??-1,h.set(u,f)}for(let f=0;f<r.length;f+=3){let u=0,l=0,d=0;for(let g=h.get(a(f));g>=0;g=o[g/3])te(s[f]-s[g])+te(s[f+1]-s[g+1])+te(s[f+2]-s[g+2])>5e-4||c[f]*c[g]+c[f+1]*c[g+1]+c[f+2]*c[g+2]<.54||(u+=c[g],l+=c[g+1],d+=c[g+2]);let p=1/(Kh(u*u+l*l+d*d)||1);r[f]=u*p,r[f+1]=l*p,r[f+2]=d*p}return e}},le=i=>(i=sn(0,_i(1,i)),i*i*(3-2*i)),Hl=384,Gi=12;function Yh(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,a=wt(1.4*s+wt(r*1.7))*Ft(r-.7*wt(s)),o=wt(s*.47+r*.51)+Ft(r*.68-s*.22)+a*.7,h=wt(.014*t+n)*Ft(e*.012)+.5*Ft(t*.022-e*.018),c=wt(.008*t+.003*e+n)+wt(e*.009+n),f=le((o+.3)*.49),u=le((vs(t,e)-120)/410),l;switch(i.relief){case"grassland":l=27+20*wt(s*.69)+14*Ft(r*.98)+9*a;break;case"estuary":l=8+11*f+4*c;break;case"badlands":l=164*le((o-.3)*2.2)+57*le((o-1.1)*3)+34*a;break;case"glacier":l=64*f+93*le((te(wt(s*.54+r*.26))-.5)*3);break;case"ravine":l=142*le(te(wt(.55*s+.25*wt(r)))*1.5)+26*a;break;case"kopjes":l=21*f+144*le((o-1.32)*2.7);break;case"cordillera":l=64*f+45*(le(o+1.2)+le(o+.2)+le(o-.8))+86*te(c);break;case"limestone":l=90*f+40*le((c-.4)*1.7);break;case"alpine":l=(i.type==="ridge"?640:360)*f*f+68*te(c);break;case"karst":l=240*le((o-.94)*1.9)+60*f+46*a;break;case"table":l=125*le((o+.58)*2.1)+98*le((o-1.12)*1.6);break;case"crater":l=260*D2(sn(0,1-te(vs(t/i.w,e/i.h)-.36+.045*a)*5.7),2)+52*f;break;case"terrace":l=43*(le(o*2+2.3)+le(o*2+.3)+le(o*2-1.7))+21*a;break;case"lagoon":l=30*f+80*le(o-1.12);break;case"dunes":l=31*(1+wt(r*2.8+wt(2*s)))+86*f;break;default:l=130*f+42*a}let d=Bi(i,t,e),p=te(wt(s*1.63+a+.4*c));return l+=d.dark*(58*p*p-17+14*h)+d.red*92*D2(p,6)+d.magic*(32+29*a+18*c),i.alien&&(l*=i.alien==="stone"||i.alien==="skaari"?.54:.77),21+sn(0,l+12)*u+5*h+(i.type==="sky"?i.alien?190:305:0)}function nu(i,t,e,n){if(n<0)return sn(-6,n*.16);let s=_i(i.type==="sky"?535:305,_i(i.w,i.h)*.59),r=Yh(i,t,e),a=0,o=0;for(let c of i.districts){if(te(c.x-t)>324||te(c.z-e)>324)continue;if(c.kind==="ward"){let l=t-c.x,d=e-c.z,p=Math.max(Math.abs(l*c.dz-d*c.dx),Math.abs(l*c.dx+d*c.dz)-c.end/2);if(p<145){c.level??=Yh(i,c.x,c.z);let g=le((145-p)/86);a*=le((p-59)/50),r+=(c.level-r)*g}continue}let f=c.kind==="capital"?sn(te(c.x-t),te(c.z-e)):vs(c.x-t,c.z-e);if(c.kind==="port"){if(f<145)return _i(5,n*.1)+r*le((f-130)/194)*le((n-42)/305);r*=le((f-130)/194);continue}if(f>=324)continue;c.level===void 0&&(c.level=Yh(i,c.x,c.z));let u=c.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(le((e-c.z-32)/10)-le((c.z-e-32)/10)):0;if(c.kind==="town"||c.kind==="farm"||c.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let l=te(t-c.x),d=te(e-c.z),p=c.kind==="center",g=_i(i.w,i.h)<900,x=p?sn(l-(i.type==="canal"?185:160),d-191):c.kind==="farm"?sn(l,d)-96:sn(sn(l,d)-(g?76:150),_i(l,d)-73),m=le(1-x/(g?44:87))*le((n-8)/62);m>a&&(c.bench??=c.level*le((coastDistance(i,c.x,c.z)-42)/s),a=m,o=c.bench+u)}if(i.type==="sky"&&["harp","kites","falls"].includes(c.kind)){let l=sn(te(t-c.x)-73,te(e-c.z-54)-127),d=le(1-l/92)*le((n-8)/94);d>a&&(c.bench??=c.level*le((coastDistance(i,c.x,c.z)-42)/s),a=d,o=c.bench)}r+=(c.level+u-r)*le((324-f)/(c.kind==="capital"?110:155))}let h=r*le((n-42)/s);return _i(5,n*.126)+h+(o-h)*a}function An(i,t,e,n){let s=Math.floor(t/Gi)*Gi,r=Math.floor(e/Gi)*Gi,a=(t-s)/Gi,o=(e-r)/Gi,h=(l,d)=>nu(i,l,d,coastDistance(i,l,d)),c=h(s,r),f=h(s+Gi,r+Gi),u=a>o?h(s+Gi,r):h(s,r+Gi);return n&&(n[0]=(a>o?u-c:f-u)/Gi,n[1]=(a>o?f-u:u-c)/Gi),sn(.08,c*(1-sn(a,o))+f*_i(a,o)+te(a-o)*u)}function Vl(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=An(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of M8)s!==i&&te(t-s.x)<1.25*s.w&&te(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=sn(n,An(s,t-s.x,e-s.y)));return n}var M8=worlds.filter(i=>i.type==="ridge"),w8={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function S8(i,t,e,n){let s=n?32:8,r=s+1,a=Hl/s,o=t*Hl,h=e*Hl,c=[],f=[],u=[],l=[],[d,p,g]=w8[i.biome].map(Bn),x=Bn(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),m=new Tt,y=-10;for(let b=0;b<=s;b++)for(let T=0;T<=s;T++){let C=o+T*a,M=h+b*a,E=coastDistance(i,C,M),L=nu(i,C,M,E);y=sn(y,L);let B=.5+.27*wt(C*.013+i.id)*Ft(M*.011)+.19*wt(C*.024-M*.018);m.copy(d).lerp(p,B).lerp(g,le((L-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&m.lerp(Bn("#e8faff"),le((L-322)/84));let _=Bi(i,C,M);if(m.lerp(_.stone,_.power*(.24+.23*B)).multiplyScalar(1-.67*_.dark),_.red>.01&&m.lerp(_.glow,.3*_.red*le((wt(C*.031+wt(.019*M)+M*.023)-.88)*9)),m.lerp(x,1-le((E-32)/41)),c.push(C,L,M),f.push(m.r,m.g,m.b),u.push(E,i.paving+(oe?Xl(i)?8:iu(i)?16:0:0)),T&&b){let P=T+b*r;l.push(P-r-1,P-1,P,P,P-r,P-r-1)}}if(y<=0)return null;for(let b=0;b<s;b++)for(let[T,C]of[[b,1],[b*r,r],[s*r+b,1],[b*r+s,r]]){let M=c.length/3;for(let E of[T,T+C])c.push(c[3*E],c[3*E+1]-110,c[3*E+2]),f.push(...f.slice(E*3,E*3+3)),u.push(u[E*2],u[E*2+1]);l.push(T,T+C,M,M,M+1,T+C)}let S=new Fe;for(let[b,T,C]of[["position",c,3],["color",f,3],["uv",u,2]])S.setAttribute(b,new ee(T,C));S.setIndex(l),S.computeVertexNormals();let v=Jo;if(i.roads.length&&roadDistance(i,o+192,h+192)<281){let b=document.createElement("canvas");b.width=b.height=n?384:96;let T=b.getContext("2d");T.scale(b.width/384,b.width/384),T.translate(-o,-h),T.lineWidth=11,T.strokeStyle="white",drawRoutes(T,i),v=Jo.clone(),v.onBeforeCompile=Jo.onBeforeCompile;let C=new Ni(b);C.flipY=!1,v.userData={routes:C,cell:new se(o,h)}}let w=new Pe(S,v);return w.receiveShadow=n,w}function z2(B,x,y,z,k,r){
 const u=x+2*k,v=y+14*k;
 if(oe){B.bar('#854728',[x,y-1,z],[x-.3*k,y+6*k,z],.78*k);B.bar('#a76735',[x-.3*k,y+6*k,z],[u,v,z],.61*k)}
 else{
  growPainted(B,Bn,'palm',0,true,[x,y,z],k,Math.floor(x+z));
  for(let j=0;j<10;j++)r();
  return
 }
 for(let i=0;i<10;i++){
  const a=i*2.4,l=(7+r()*5)*k,h=(i%2?1:3.6)*k,mid=[u+Math.cos(a)*l*.54,v+h,z+Math.sin(a)*l*.54],tip=[u+Math.cos(a)*l,v+h-3.8*k,z+Math.sin(a)*l];
  for(const sign of [-1,1]){
   const edge=[mid[0]-Math.sin(a)*sign*1.7*k,mid[1]-1.3*k,mid[2]+Math.cos(a)*sign*1.7*k],s=sign>0?(i%2?'#419e33':'#93c936'):(i%2?'#17754a':'#51b943');
   B.tri([u,v,z],mid,edge,s);B.tri(edge,mid,tip,s);
   for(let j=1;j<8;j++){
    const t=j/8,side=sign*k*(1.2+1.45*Math.sin(t*Math.PI)),leaf=(q,w,drop)=>[u+Math.cos(a)*q*l-Math.sin(a)*w,v+h*Math.sin(q*Math.PI)-drop*k+q*(h-3.8*k),z+Math.sin(a)*q*l+Math.cos(a)*w];
    B.tri(leaf(t-.09,0,0),leaf(t+.09,0,0),leaf(t+.16,side,2+Math.sin(j)*.5),s)
   }
  }
 }
 for(let i=0;i<3;i++)B.part('ball','#904027',u+Math.cos(i*2)*k,v-k,z+Math.sin(i*2)*k,k,k,k)
}
function Zh(i,t,e,n,s,r){let[a,,o,h]=ss(t);i.blocks.push([e,s,7*r+1]);let c=(f,u,l,d,p,g,x,m)=>i.part(f,u,e+l*r,n+d*r,s+p*r,g*r,x*r,m*r);for(let f=0;f<5;f++)c("cylinder",f%2?h:a,0,3+f*7,0,7-f*.6,7.1,7-f*.6);c("cylinder","#253847",0,35,0,7,2,7),c("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let f=0;f<gn;f+=Vn/4)c("cylinder","#283549",4*Ft(f),39,4*wt(f),.28,7,.28);c("cone",o,0,46,0,6.7,7,6.7),c("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let f=0;f<3;f++)c("box","#244055",0,3+f*14,6.9-f*1.18,2,4,1)}function T8(i,t,e,n,s,r){switch(t.type){case"town":case"palm":Zh(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let a=0;a<4;a++){let o=48-a*10,h=n+a*12;i.part("cylinder","#e6b572",e,h+4,s,o,13,o),i.part("cylinder","#fff2cd",e,h+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,h+11,s,o,.6,o);for(let c=0;c<gn;c+=Vn/4)i.bar("#51cfee",[e+Ft(c)*o,h+11,s+wt(c)*o],[e+Ft(c)*(o+6),h-2,s+wt(c)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let h=0;h<gn;h+=Vn/16){let c=e+wt(h+.1)*o,f=s+Ft(h+.1)*o;i.part("cylinder","#d08a55",c,n+a*12+4,f,1.15,10,1.15),i.part("ball","#ffeea3",c,n+a*12+10,f,1.6,1.5,1.6)}}for(let a=Vn/8;a<gn;a+=Vn/4){let o=e+wt(a)*51,h=s+Ft(a)*51;i.part("cylinder","#ffdfad",o,n+5,h,5,21,5),i.part("cylinder","#7a4b36",o,n+13,h,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,h,6,10,6),i.part("ball","#ffcd49",o,n+25,h,1,1,1)}Zh(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let a=[];for(let o=0;o<7;o++){let h=[];for(let c=0;c<36;c++){let f=c*gn/36+.039*wt(c+o),u=[76,58,41,31,24,15,0][o]*(1+.083*Ft(f*7)+.076*wt(f*5+o*.61));h.push([e+wt(f)*u,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+Ft(f)*u])}a.push(h)}for(let o=1;o<7;o++)for(let h=0;h<36;h++){let c=(h+1)%36,f=a[o-1][h],u=a[o-1][c],l=a[o][c],d=a[o][h],p=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(f,u,d,p),o<6&&i.tri(u,l,d,p),o<5&&h%9===3){let g=(x,m,y)=>[x[0]+(m[0]-x[0])*y,x[1]+.85,x[2]+(m[2]-x[2])*y];i.bar("#fc531f",g(f,u,.5),g(d,l,.5),.92),i.bar("#ffb938",g(f,u,.5),g(d,l,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+wt(o)*7,8+o,10+o,9+o);break}case"pine":Zh(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let a=t.type==="snow";for(let o=0;o<6;o++){let h=e+(o?Ft(o*2)*48:0),c=s+(o?wt(o*2)*42:0),f=o?32+r()*61:117;i.blocks.push([h,c,24]),i.part("cliff",a?"#7694ae":"#954438",h,n+f*.42-12,c,23,f+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",h,n+f*.92,c,19,9,19,o),!o&&a&&ii(i,t,h,n+f*.92+5,c,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let a=t.name==="Tanglewood",o=t.name==="Giantfoot",h=t.name==="Lost Orchard",c=a?"#372238":o?"#683929":"#654032",f=a?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:h?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],u=["clump:"+(a?"aspen":h?"blossom":o?"pine":"oak"),a?"#e8a58a":h?"#ffd9d2":o?"#c6dcd4":"#d3e2bd"],l=(m,y,S,v,w)=>oe?(i.photo??=[]).push([u[0],...m,[y/25,S/19,v/25],w,u[1]]):_r(i,f,...m,y,S,v,w,!0,h),d=[e,n-5,s],p=[e-3,n+34,s+1],g=[e+5,n+54,s-2];i.bar(c,d,p,9),i.bar(c,p,g,6);for(let m=0;m<10;m++){let y=m*2.4+t.id,S=Ft(y),v=wt(y),w=o?35-m*2:32+6*wt(m*7),b=a?48+wt(m)*15:o?44+m*6:55+m*3,T=[e+S*13,n+6,s+v*13],C=[e+S*w*.64,n+b-15,s+v*w*.64],M=[e+S*w,n+b,s+v*w];if(i.bar(c,[e,n+19,s],T,4),i.bar(c,T,[e+S*30,n-6,s+v*30],2.5),i.bar(c,m<4?p:g,C,3.7),i.bar(c,C,M,2.4),l(M,25,o?10:16,23,y),a||!o&&m%2===0){let E=[M[0]+v*9,M[1]-22-m,M[2]-S*9];i.bar(c,M,E,.44),i.part("round",a?"#ff6d39":"#fff490",...E,1.3,3,1.3)}}let x=[e-6,n+(o?109:a?71:91),s];i.bar(c,g,x,4),l(x,o?15:32,19,28,t.id);break}default:ii(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function E8(B,x,y,z,k,r,full){
 if(oe){for(let i=0;i<253;i++)r();(B.photo??=[]).push(['blossom',x,y,z,k*(.6+.12*Math.abs(Math.sin(x*3.1+z))),x*1.7+z]);return}
 growPainted(B,Bn,'sakura',0,full,[x,y,z],k*.88,Math.floor(100*r()));
 for(let j=1;j<253;j++)r()
}
function A8(i,t,e,n,s){for(let r of[-1,1]){let a=t+r*9*s;i.part("cylinder","#c83224",a,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function C8(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),h=e+a*s*11;i.part("box","#ffdfaa",t,h+4*s,n,o*1.45,s*10,o*1.45);for(let c of[-1,1])for(let f=-2;f<=2;f++)i.part("box","#8d2323",t+f*o*.34,h+4*s,n+c*o*.73,s,10*s,s),i.part("box","#772536",t+c*o*.73,h+4*s,n+f*o*.34,s,10*s,s),f<2&&i.part("box","#ffa53a",t+(f+.5)*o*.34,h+4*s,n+c*o*.74,o*.21,s*4,s);for(let c of[-1,1]){i.part("box","#aa2c23",t,h+8*s,n+c*o*.84,2*o,1.3*s,s);for(let f of[-1,1])i.bar("#205169",[t+c*o*.72,h+10*s,n+f*o*.72],[t+c*o*1.05,h+13*s,n+f*o*1.05],s*.95)}i.part("roof","#193951",t,h+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,h+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function Qh(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function O2(i,t,e,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let h=o*2.4,c=t+Ft(h)*4*s,f=n+wt(h)*4*s;i.bar(a,[t,e+(o+1)*s,n],[c,e+(o+3)*s,f],s*.68),i.bar(a,[c,e+(o+3)*s,f],[c,e+(o+7)*s,f],s*.65),i.part("ball","#ffdf98",c,e+(o+7)*s,f,s,s,s)}}function U2(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",t+5*s*Ft(a),e+16.6*s,n+5*s*wt(a),1.2*s,s,1.2*s)}function R8(i,t,e,n,s,r,a){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(ii(i,t,e,n,s,0,2.45,a,!0),i.blocks.push([e,s,26])):C8(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[h,c]of[[8,31],[-6,-6],[0,-41]])A8(i,h,An(t,h,c),c,1);if(a)for(let h of[-1,1])for(let c=0;c<8;c++){let f=49-c*12,u=8*wt(.04*f)+h*(10+r()*3),l=An(t,u,f);i.part("box","#654353",u,l+2,f,.75,6,.75),i.part("box","#ffad46",u,l+5,f,1.7,2,1.7),i.part("roof","#224055",u,l+6.6,f,2.1,1.4,2.1),c%3===0&&E8(i,u+17*h,l,f,1.12,r,!0)}}else if(o==="sky"){ii(i,t,e,n,s,0,1.55,a,!0),i.blocks.push([e,s,17]);for(let h=0;h<16;h++){let c=h*gn/16,f=e+Ft(c)*29,u=s+wt(c)*29,l=h%4?24:37;i.part("cylinder","#fff1cb",f,n+l/2-4,u,2.6,l+8,2.6),i.part("cylinder","#d79842",f,n+l,u,3.4,3,3.4),i.part("cone","#158b9b",f,n+l+8,u,4,15,4)}for(let h=0;h<50;h++){let[c,f]=t.points[h*2];i.part("round","#fff7ed",c*.74,279,f*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){U2(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let h=0;h<6;h++)U2(i,e+Ft(h)*40,n,s+wt(h)*40,1.7+r(),r)}else if(o==="coral"){for(let h=0;h<8;h++){let c=h*gn/8,f=e+Ft(c)*32,u=s+wt(c)*32;O2(i,f,n,u,2.1,r),i.part("cylinder","#e6c087",f,n+8,u,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let h=0;h<13;h++){let c=e+wt(h*2.4)*h*4,f=s+Ft(h*2.4)*h*4,u=100-h*6;Qh(i,c,n-3,f,u,h%2?"#69bbda":"#9473da"),i.blocks.push([c,f,u*.18])}else return!1;return!0}var yr=Qo.clone();yr.onBeforeCompile=i=>{i.uniforms.breeze=Wa,i.uniforms.washMap=Ko,i.uniforms.guard=Ga,i.uniforms.focus=Wl,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};oe&&(yr.onBeforeCompile=$o.greens());var xr=yr.clone();oe&&(xr.onBeforeCompile=$o.greens(!0),xr.customProgramCacheKey=()=>"photo-sprigs",xr.map=m2,xr.alphaTest=.42);var Xl=i=>i.cold||["snow","crystal"].includes(i.type)||i.biome==="snow"||i.biome==="crystal",iu=i=>!Xl(i)&&(i.dry||["cactus","desert","ridge","volcano"].includes(i.type)||["cactus","desert","mesa","savanna"].includes(i.biome)),Ha=oe?xr.clone():null;oe&&(Ha.alphaTest=0,Ha.onBeforeCompile=xr.onBeforeCompile,Ha.customProgramCacheKey=()=>"solid-plant");var P8=[.62,.58,.2],I8=[.36,.6,.56];function L8(i,t,e,n=!1){let s=t*77+i.length*13+5;if(["palm","desert","canal"].includes(i))return Pl("palm",s,e,t);if(["bamboo","spore","cactus"].includes(i))return Pl(i,s,e,t);if(i==="sakura")return si("blossom",s,e,{size:.86,tint:["#ffffff","#fff4f6","#ffd9e0"][t%3]});if(i==="pine"||i==="snow"||i==="tundra")return si("pine",s,e,{size:i==="snow"?.8:.9,snow:i==="snow"||n,tint:["#d8e4d0","#e6efdc","#c9dcd6","#f0e2c4","#cfe0d2"][t]});if(i==="cypress")return si("column",s,e,{size:.86,tint:"#a9bb9a"});if(i==="savanna")return si("spread",s,e,{size:.92,tint:P8,dye:!0,flat:.36});if(i==="marsh")return si("spread",s,e,{size:.72,marsh:!0,tint:"#b9cbb0"});if(i==="cloudwood")return si("oak",s,e,{size:1.28,tint:"#b4cdb0"});if(i==="sky")return si("ash",s,e,{size:.9,tint:"#d5f0dc"});if(["town","forest"].includes(i)){let r=i==="forest"?1.32:.88;return si(t===2?"aspen":t%2?"ash":"oak",s,e,{size:r,tint:["#dfe9cf","#e2efd2","#ffffff","#f2f5d6","#cfe3d4"][t]})}return null}function B2(i,t,e){let n=new Map;for(let s of t.photo||[])n.has(s[0])||n.set(s[0],[]),n.get(s[0]).push(s);for(let[s,r]of n){let a="planted:"+s+e;gr.has(a)||gr.set(a,s==="coconut"?Pl("palm",34,e):s==="rush"?kl(rand(552),{habitat:"bog",tall:1.08}):s==="dune"?kl(rand(231),{habitat:"meadow",dye:!0,tint:[.78,.66,.32],tall:.82}):s.startsWith("clump:")?g2(s.slice(6),e,r[0][6]):si(s,21,e,{tint:"#fff2f5"}));let o=new ga(gr.get(a),s==="coconut"?Ha:xr,r.length);r.forEach(([,h,c,f,u,l],d)=>{En.position.set(h,c,f),En.rotation.set(0,l,0),Array.isArray(u)?En.scale.set(...u):En.scale.setScalar(u),En.updateMatrix(),o.setMatrixAt(d,En.matrix)}),o.instanceColor=new Nr(new Float32Array(r.length*3),3),o.castShadow=o.receiveShadow=e,i.add(o)}}function D8(i,t){let e=Xl(i),n=iu(i),s=i.biome==="prairie",r=i.biome==="marsh",a=e?"frost":n?"scrub":s?"meadow":r?"bog":["palm","coral","canal"].includes(i.biome)?"palm":t===1?"fern":"bush",o=n||e||t===2?null:i.type==="sakura"?"#ffd4da":["#f0c65c","#fff6da","#e78560","#b68ce4","#eed382"][i.style];return kl(rand(571+i.style+t*701),{habitat:t?a:"",flower:o,dye:e||n||s,tint:e?[.66,.62,.52]:n||s?[.8,.58,.24]:r?"#c5d3a0":"#e9f2c4",tall:s?1.34:e?.68:n?.88:.96})}var gr=new Map;function _r(B,inks,x,y,z,w,h,d,seed,fine,flowers=false){
 growPainted(B,Bn,flowers?'sakura':'forest',0,true,[x,y,z],w/12,Math.floor(seed*51),inks,true)
}
function N8(type,style,r,detail,variant=0){
 const B=new ci(),spore=type==='spore';
 const rock=type==='volcano'||type==='ridge';
 if(type==='tundra'||type==='mesa'){
  const ice=type==='tundra';
  for(let i=0;i<4;i++){
   const h=(ice?4:18)*(1-i*.19);
   B.part('cliff',ice?'#71b4db':'#b74629',i*2,h*.39,Math.sin(i)*3,3,h,3,i);
   B.part('cliff',ice?'#effbff':'#f78d51',i*2,h*.89,Math.sin(i)*3,2.56,h*.18,2.6,i)
  }
 }else if(type==='prairie'){
  for(let i=0;i<9;i++){
   const x=Math.cos(i*2.4)*2,z=Math.sin(i*2.4)*2,h=1+r()*3;
   B.tri([x-.25,-1,z],[x+.25,-1,z+.3],[x+1,h,z],'#bb8c29');
   B.part('ball','#ffda78',x+1,h,z,.25,.96,.29)
  }
 }else if(rock){

  const shade=type==='volcano'?'#47324b':'#9c392d';
  B.part('cliff',shade,0,3,0,6,14,5,.6);
  B.part('cliff','#e16142',0,10,0,4.85,1.3,4,.6);
  if(detail)for(let i=0;i<6;i++)B.part('ball','#562738',Math.cos(i)*5,1,Math.sin(i)*5,2,4*r(),3)
 }else if(type==='crystal'){
  Qh(B,0,-2,0,25,style%2?'#7851c6':'#328caf');
  if(detail)for(let i=0;i<5;i++)Qh(B,Math.cos(i)*4,-2,Math.sin(i)*4,7+r()*9,i%2?'#70d6e0':'#a375c3')
 }else if(type==='cactus'){
  B.part('cylinder','#338862',0,5,0,1.62,14,1.62);
  if(detail)for(let s of [-1,1]){
   B.bar('#379851',[0,4+s,0],[4*s,6+s,0],1);
   B.bar('#61b356',[4*s,6+s,0],[4*s,11+s,0],1);
   B.part('round','#fd5866',4*s,11+s,0,1.1,.92,1.25)
  }
 }else if(type==='coral'&&detail)O2(B,0,0,0,1.5,r);
 else if(spore){
  const cap=['#e13c59','#5830b2','#e57b22','#e63971','#438adb'][style];
  B.part('cliff','#ffdca8',0,6,0,1.95,16,1.95);
  B.part(detail?'round':'ball',cap,0,14,0,8,4.9,8);
  if(detail){
   B.part('round','#ffce7a',0,12,0,7.7,1.8,7.7);
   for(let j=0;j<16;j++){
    const a=j*2.4,k=2+r()*5;
    B.part('ball','#ffedc3',Math.cos(a)*k,14+4.85*Math.sqrt(1-k*k/64),Math.sin(a)*k,1,.45,1)
   }
  }
 }else growPainted(B,Bn,type,style,detail,[0,0,0],1,variant);
 return B.finish(yr).geometry
}
function k8(i,t){let e=new ci,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let h=0;h<30;h++){let c=t()*6-3,f=t()*6-3,u=.32+t()*.84;e.tri([c-.17,-.4,f],[c+.21,-.32,f+.08],[c+.42,u,f+.24],h%4?a:o)}if(!r&&!s){let h=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let c=0;c<3;c++){let f=c*.66,u=1.32-t()*.64,l=wt(c);for(let d=0;d<5;d++){let p=d*gn/5;e.tri([f,u,l],[f+Ft(p)*.48,u+.35,l+wt(p)*.48],[f+Ft(p+1)*.5,u+.22,l+wt(p+1)*.5],c===0?"#fffbe1":h)}e.tri([f-.12,u+.12,l],[f+.17,u+.12,l+.08],[f,u+.37,l+.14],"#ffd749")}}for(let h=0;h<5;h++){let c=t()*6-3,f=t()*6-3,u=t()*gn,l=.13+t()*.32;if(h<2||r||s)e.part("ball",s?"#d7f1ff":r?h%2?"#aa6343":"#ebaf69":h?"#767367":"#b4ab85",c,.04,f,l,l*.61,l*.81,u);else{let d=Ft(u)*l,p=wt(u)*l,g=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([c-d,.06,f-p],[c+p*.5,.12,f-d*.5],[c+d,.06,f+p],g),e.tri([c-d,.06,f-p],[c-p*.5,.07,f+d*.5],[c+d,.06,f+p],g)}}return e.finish(yr).geometry}function F8(kind,detail){
 const B=new ci();
 growPainted(B,Bn,kind,0,detail);
 return B.finish(yr).geometry
}
function N2(i,t,e,n){let s=n===3,r=s?48:144,a=oe&&s?[]:null,o=a?Math.floor(rand(1441+t*47131+e*7919+i.id*941)()*3):0,h=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),c=[],f=[],u=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),l=s?u||i.type==="snow"?33:115:u?7:i.type==="forest"?30:16;for(let w=0;w<l;w++){let b=(t+h())*r,T=(e+h())*r,C=.65+h()*.86,M=h()*gn,E=wt(b*.015+i.id)*Ft(T*.012)+.41*wt(T*.027+b*.023);if(E<-.53||coastDistance(i,b,T)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&te(b)>26&&te(b)<171&&te(T)<181||roadDistance(i,b,T)<(s?5.5:15)||i.districts.some(D=>{let k=b-D.x,O=T-D.z;if(D.kind==="ward")return te(k*D.dz-O*D.dx)<40&&te(k*D.dx+O*D.dz)<D.end/2+23;if(!s&&D.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&te(b)<183&&te(T)<189)return!0;if(D.kind==="capital")return te(k)<212&&te(O)<212||te(k)<46&&O>0&&O<320;if(D.kind==="town"||D.kind==="port"){let z=D.kind==="town"?148:122;if(te(k)<z&&te(O)<70||te(O)<z&&te(k)<70)return!0}return["port","manor","farm"].includes(D.kind)?te(k)<94&&te(O)<106:s?D.kind==="town"&&te(k)<69&&te(O)<69:k*k+O*O<(D.kind==="town"?100:120)**2||te(k)<34&&O>0&&O<211}))continue;let B=n===0?nu(i,b,T,coastDistance(i,b,T)):An(i,b,T,a);En.position.set(b,B,T),En.rotation.set(0,M,0);let _=C*(s?.91:1.02+.42*E);En.scale.set(_,_*(s?1:1.1+.25*wt(b)),_);let P=Bi(i,b,T);if(f.push(P.dark,P.magic,P.play),En.scale.y*=1+.32*P.magic+.29*P.dark,En.updateMatrix(),a){let D=En.matrix.elements;D[1]=D[0]*a[0]+D[2]*a[1],D[9]=D[8]*a[0]+D[10]*a[1]}c.push(...En.matrix.elements)}if(!c.length)return null;let d=Bi(i,(t+.5)*r,(e+.5)*r),p=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<d.power*.78,g=d.play>.48?"candy":d.dark>.39?"thorn":"gem",x=oe&&Xl(i),m=oe&&iu(i),variant=oe||s||p||!['forest','town','sakura','sky','savanna','marsh','cloudwood'].includes(i.biome)?0:Math.abs(t*7+e*11+i.id)%3,y=a?i.biome+":"+i.style+":under"+o+":"+x+":"+m:p?g+n+(x?"ice":m?"dry":""):i.biome+":"+i.style+":"+n+":"+variant+(x?"ice":m?"dry":"");if(oe&&!gr.has(y)){let w=n===2,b=p&&x&&g!=="thorn"?si("pine",61,w,{size:.86,snow:!0,tint:"#c9dcd8"}):p?g==="thorn"?si("bare",91,w,{size:.95}):g==="candy"?si("blossom",37,w,{size:1.05}):m?si("spread",53,w,{size:.8,tint:[.5,.56,.36],dye:!0,flat:.42}):si("ash",53,w,{size:.95,tint:I8,dye:!0}):s?D8(i,o):L8(i.biome,i.style,w,x);b&&gr.set(y,b)}gr.has(y)||gr.set(y,p?F8(g,n===2):s?k8(i,rand(571)):N8(i.biome,i.style,rand(159+i.style),n===2,variant));let S=gr.get(y),v=new ga(S,S.userData.solidPlant?Ha:S.userData.photo?xr:S.attributes.uv?Bh(yr):yr,c.length/16);return v.instanceMatrix.array.set(c),v.instanceColor=new Nr(new Float32Array(f),3),v.castShadow=n===2,v.receiveShadow=n>=2,v}function z8(i){let t=[],e=new ci,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],h=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let f=0;f<h;f++){let u=f*2.4+i.id*.37,l=.21+n()*.61,d=Ft(u)*i.w*l,p=wt(u)*i.h*l;f||(d=-_i(451,i.w*.23),p=-_i(874,i.h*.31));let g=coastDistance(i,d,p);if(g<270||i.sites.some(L=>vs(d-L.x,p-L.z)<450)||roadDistance(i,d,p)<360)continue;let x=_i(g*.95,(f?185+n()*416:526)*(i.relief==="dunes"?.48:1)),m=i.type==="volcano"&&f%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(f+i.id)%5],y=s||i.biome==="tundra"||m==="horn"&&x>470&&i.relief==="cordillera",S=_i(roadDistance(i,d,p)*.74,g*.72,...i.sites.map(L=>(vs(d-L.x,p-L.z)-(L.kind==="capital"?275:165))*.72),x*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[m]),v=n()*gn,w=n()*.44-.22,b=n()*gn,T=An(i,d,p)+x*.9,C={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[m],M=[],E=18;t.push([d,p,S*(m==="spine"?.36:.68)+2]);for(let L=0;L<C.length;L++){let B=[],_=[0,.15,.36,.56,.75,.9,.97,1][L];for(let P=0;P<E;P++){let D=P*gn/E,k=.14*wt(5*D+v+_)+.095*Ft(8*D-2*_)+.11*wt(3*D+v),O=C[L]*(.94+k+.05*n()),z=S*(O*Ft(D)+_*w),U=S*O*wt(D)*(m==="spine"?.5:.87),A=d+z*Ft(b)-U*wt(b),F=p+U*Ft(b)+z*wt(b),N=T-x*(1-_)*.93;L?L<7&&(N+=x*((n()-.5)*.072+.09*k+.038*wt(4*D+v))):N=Math.min(N,An(i,A,F))-32,m==="caldera"&&L>5&&(N-=x*(L===6?.17:.26)),B.push([A,N,F])}if(L===1)for(let[P,,D]of B)t.push([d+.89*(P-d),p+.89*(D-p),S*.25+2]);M.push(B)}for(let L=1;L<M.length;L++)for(let B=0;B<E;B++){let _=(B+1)%E,P=M[L-1][B],D=M[L-1][_],k=M[L][_],O=M[L][B],z=L/7,U=.5+.5*Ft(5*B+v),A=Bn(r).clone().lerp(Bn(a),.24+.46*z+.25*U);m==="mesa"&&A.multiplyScalar(L%2?.97:.71),y?A.lerp(Bn("#f1f9ff"),le((z-.53+.23*Ft(3*B+v))*3.8)):m==="caldera"&&L>5?A.lerp(Bn("#ff6225"),L===7?.94:.35):m!=="horn"&&m!=="spine"&&A.lerp(Bn(o),le((z-.72)*3.9)*.84),e.tri(P,O,D,A),L<7&&e.tri(D,O,k,A)}}if(!e.p.length)return null;let c=e.finish(tu);return c.userData.blocks=t,c.castShadow=!1,c}function Jh(i,t,e,n,s){let[r,a,o]=s.alien?["#323349","#424659","#93724b"]:[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],h=s.paving===3,c=h?52:26,f=130/c,u=h?2:s.paving===0?1:6,l=12/u;for(let d=0;d<2;d++){let p=(g,x)=>{let m=t+(d?g:x),y=e+(d?x:g);return[m,n(m,y)+.105,y]};for(let g=-c/2;g<c/2;g++){let x=g*f;if(!(d&&te(x+f/2)<5))for(let m=0;m<u;m++){let y=m*l-6,S=u>2&&(m===0||m===u-1)?o:(m+g)%3?r:a,v=x+f-(h?.15:.04),w=p(x,y),b=p(v,y),T=p(v,y+l-.04),C=p(x,y+l-.04);i.tri(w,b,T,S),i.tri(T,C,w,S)}}}}function O8(i,t,e,n){let s=new ci,r=rand(i.id*7919+e*3517+6931),a=(h,c)=>An(i,h,c);if(s.blocks=[],t.kind==="center"){let h=i.id?0:-24,c=i.id?0:-74,f=a(h,c);if(i.alien?Q0(s,i,h,f,c):R8(s,i,h,f,c,r,n)||T8(s,i,h,f,c,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(ii(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let u=i.type==="sakura"?2:3;for(let l of[-1,1])for(let d=0;d<u;d++){let p=l*(87+(i.type==="canal"?24:0)),g=(d-1)*119;coastDistance(i,p,g)<134||(Ol(s,i,p,g,a,rand(32191+i.id*179+d*691+l),n),n&&Jh(s,p,g,a,i))}}if(i.type==="sakura"&&n)for(let u=0;u<2;u++){let l=37-36*u;for(let d=-10;d<10;d++){let p=d*2,g=f+22+.032*p*p;if(s.bar("#623944",[p,g,l],[p+2,f+22+.032*(p+2)**2,l],.083),d%2===0){s.part("round",d%4?"#f73929":"#ff9d30",p,g-1.3,l,.8,1.17,.8);for(let x of[-1,1])s.part("cylinder","#722934",p,g-1.3+x,l,.45,.33,.45);s.part("cone","#ffc960",p,g-2.86,l,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?E2(s,i,t,a,r,n,Ol,Jh):t.kind==="ward"?I2(s,i,t,a,n):t.kind==="town"?(Ol(s,i,t.x,t.z,a,r,n),n&&Jh(s,t.x,t.z,a,i)):L2(s,i,t.x,t.z,a,r,n,t.kind);let o=s.finish(vr);if(o.userData.blocks=s.blocks,oe&&B2(o,s,n),t.kind==="port"){o.userData.fleet=[];for(let h of[-1,1]){let c=new ci;if(!t2(c,i,t,h))continue;let f=c.finish(vr);f.castShadow=n,o.add(f),o.userData.fleet.push(f)}}if(s.rotor){let h=s.rotor.finish(vr);h.position.set(t.x,a(t.x,t.z)+62,t.z+24),h.castShadow=n,o.add(h),o.userData.rotor=h}return o.castShadow=o.receiveShadow=n,o}function B8(i,t,e){let n=new ci,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let c=0;c<96;c++){let f=(t+s())*144,u=(e+s())*144,l=coastDistance(i,f,u);if(l<1||l>68||i.port&&te(f-i.port.x)<26&&te(u-i.port.shore)<130||roadDistance(i,f,u)<14)continue;let d=An(i,f,u),p=Bi(i,f,u),g=wt(f*.044+i.id)+Ft(u*.059);if(g>.73||r&&s()<.37){let x=.45+s()*1.34;for(let m=0;m<5;m++){let y=f+wt(m*2.4)*m*x,S=u+Ft(m*2.4)*m*x,v=An(i,y,S),w=(2.1-.39*m)*x;n.part("ball",m%2?"#807976":o,y,v-.16,S,w,.58*w,.74*w,m),r&&n.part("ball","#e5faff",y,v+.19*w,S,w*.95,.46*w,.72*w,m)}}else if(l>27&&!r&&!a){if(l>42&&s()<.15&&["palm","coral"].includes(i.biome))if(oe){(n.photo??=[]).push(["coconut",f,d,u,.56,g*4]);for(let m=0;m<10;m++)s()}else z2(n,f,d,u,.72,s);oe&&(n.photo??=[]).push([i.wet?"rush":"dune",f,d,u,.82+g*.09,f+u]);let x=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let m=0;m<22;m++){let y=m*2.4,S=f+2.8*wt(y)*s(),v=u+2.8*Ft(y)*s(),w=d+1+s()*2.2;oe||n.tri([S-.26,d-.52,v],[S+.21,d-.5,v+.15],[S+2*wt(y),w,v+Ft(y)],m%4?x:"#ead88b")}if(p.magic>.38)for(let m=0;m<3;m++)n.part("ball",p.glow,f+wt(m*3)*2,d+2.16,u+Ft(m*3)*2,.46,.44,.42)}else if(l>10&&!r&&s()<.16)n.bar("#9a7550",[f-3,d+.04,u-1],[f+3,d+.19,u+1],.43),n.bar("#bb9465",[f,d+.21,u],[f-1,d+.54,u+2],.25);else if(l<26&&!r){let x=s()<.5?"#ff8958":"#ffd8bd";for(let m=0;m<5;m++){let y=m*gn/5;n.tri([f-.19*Ft(y),d+.1,u+.19*wt(y)],[f+.19*Ft(y),d+.12,u-.19*wt(y)],[f+wt(y)*.85,d+.11,u+Ft(y)*.85],x)}n.part("ball",x,f,d+.09,u,.33,.18,.33)}}if(!n.p.length&&!n.photo)return null;let h=n.finish(vr);return oe&&B2(h,n,!1),h.castShadow=!1,h}function V8(i,t){let e=new Map,n=-1e6,s=0;function r(o){o&&(i.remove(o),o.isInstancedMesh?o.dispose():o.traverse(h=>{h.material.userData.routes&&(h.material.userData.routes.dispose(),h.material.dispose()),h.isInstancedMesh?h.dispose():h.geometry.dispose()}))}function a(o,h,c=!1){if(!(!c&&vs(n-o,s-h)<20)){n=o,s=h;for(let f of worlds){let m=function(b,T){if(!g.has(b)){let C=T();g.set(b,C),C&&(C.position.set(f.x,0,f.y),i.add(C))}return x.add(b),g.get(b)},S=function(b,T,C){let M=Math.floor((u-T)/b),E=Math.floor((u+T)/b),L=Math.floor((l-T)/b),B=Math.floor((l+T)/b);for(let _=M;_<=E;_++)for(let P=L;P<=B;P++){let D=(_+.5)*b,k=(P+.5)*b,O=vs(D-u,k-l);O>T||te(D)>1.25*f.w+b||te(k)>1.25*f.h+b||C(_,P,O)}},u=o-f.x,l=h-f.y,d=e.get(f);if(te(u)>1.25*f.w+2900||te(l)>1.25*f.h+2900){if(d){for(let b of d.parts.values())r(b);e.delete(f)}continue}planRoads(f);let p=d||{parts:new Map,blocks:[]},g=p.parts,x=new Set;p.rotors=[],p.fleet=[],p.blocks=[],e.set(f,p);let y=m("p",()=>z8(f));if(y)for(let b of y.userData.blocks)te(u-b[0])<510&&te(l-b[1])<510&&p.blocks.push(b);for(let b=0;b<f.districts.length;b++){let T=f.districts[b],C=vs(u-T.x,l-T.z);if(C>(T.kind==="ward"?1320:2300))continue;let M=C<(T.kind==="capital"?525:390),E=m("s"+b+":"+M,()=>O8(f,T,b,M));M&&p.blocks.push(...E.userData.blocks),E.userData.fleet&&p.fleet.push(...E.userData.fleet),E.userData.rotor&&p.rotors.push(E.userData.rotor)}S(Hl,2620,(b,T,C)=>{let M=C<645;m("g"+b+":"+T+":"+M,()=>S8(f,b,T,M))});let v=t.mode==="lite",w=t.mode==="ultra";S(144,v?650:w?1030:870,(b,T,C)=>{let M=C<(v?105:w?225:160)?2:0;m("t"+b+":"+T+":"+M,()=>N2(f,b,T,M))}),te(coastDistance(f,u,l))<510&&S(144,335,(b,T)=>m("beach"+b+":"+T,()=>B8(f,b,T))),S(48,v?74:w?142:113,(b,T)=>m("f"+b+":"+T,()=>N2(f,b,T,3)));for(let[b,T]of g)x.has(b)||(r(T),g.delete(b))}}}return{nearby:e,stream:a}}var H8=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function G8(i){let t=new ie,e=[],n=new Pi;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let v of[-1,1]){n.part("round","#10263d",v*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",v*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[v*2,0,-5],[v*4,2,-10],.57);let w=new Pi;w.tri([0,0,-6],[17*v,.4,1],[0,0,6],"#25a8b7"),w.tri([0,0,-6],[17*v,.4,1],[13*v,.5,-3],"#ffb23e"),w.tri([0,0,6],[17*v,.4,1],[7*v,.2,6],"#154771");for(let T=0;T<5;T++)w.part("ball","#ffe69e",(3+2*T)*v,.11*T,-2+.5*T,.63,.26,1.2);let b=w.finish();b.position.x=1.4*v,t.add(b),e.push(b)}t.add(n.finish()),i.add(t);let s=new ie,r=new Pi,a=new Pi;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let v of[-1,1])for(let w of[-1,1])r.part("cliff","#318579",4*v,3,2.35*w,1.63,8,1.54);for(let v=0;v<8;v++)r.part("ball","#47a085",6+v*1.85,7-v*.45,0,3,3-v*.32,3-v*.32),r.part("cone","#ff945f",v*2,12-v*.85,0,1.6-v*.14,4-v*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let v of[-1,1])a.part("round","#173345",-6.7,15.7,v*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,v*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,v],[-3,20,3*v],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let h=F2.clone();for(let v of[s,t])v.traverse(w=>{w.isMesh&&(w.material=h)});let c=rand(4841),f=430,u=new Fe,l=new on(new Float32Array(3*f),3),d=Array.from({length:f},()=>[c()*86,c()*48,c()*86]);u.setAttribute("position",l);let p=new xa(u,new To({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));p.material.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},p.frustumCulled=!1,i.add(p);let g={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},x=(v,w)=>v-w*Math.floor(v/w)-w*.5,m=-9999,y=0,S=!1;return(v,w,b,T,C,M,E)=>{let L=M.power*E;h.color.setRGB(1,1,1).lerp(M.stone,.73*L),h.emissive.copy(M.glow).multiplyScalar(.057*L);let B=w?.type;if(s.visible=["pine","forest","spore","cactus"].includes(B),s.visible){let A=v*.21,F=22+4*Ft(A),N=103+4*wt(A);s.position.set(w.x+F,An(w,F,N),w.y+N),s.rotation.y=.28+.15*wt(A),o.rotation.z=.24+.36*wt(v*.8),o.rotation.x=.17*Ft(A)}vs(b-m,C-y)>330&&(m=b,y=C,S=!w);let _=v*.19,P=m+wt(_)*84,D=y-(S?142:34)-Ft(_)*56,k=islandAt(P,D),O=1-le((vs(P-b,D-C)-58)/48),z=S?4+8*wt(2*_)+O*(T+52):T+55+13*wt(_);if(t.position.set(P,sn(z,k?An(k,P-k.x,D-k.y)+35:0),D),t.rotation.set(.09*Ft(2*_),-Vn/2-_,.17*wt(_),"YXZ"),e[0].rotation.z=wt(v*2)*.39,e[1].rotation.z=-e[0].rotation.z,p.visible=!!g[B]||L>.015,!p.visible)return;p.material.opacity=g[B]?.84:L*.83,p.material.size=.33+.24*M.magic*E,p.material.color.setHex(g[B]||16772524).lerp(M.glow,L);let U=["snow","sakura","sky","crystal"].includes(B);for(let A=0;A<f;A++){let[F,N,I]=d[A],R=1.2+L*3.4;l.setXYZ(A,b+x(F-b+wt(v+A)*R+v*2,86),T+14+x(N-T+v*(U?-3:2)+L*wt(v*.81+A)*3,48),C+x(I-C+Ft(v+A)*R,86))}l.needsUpdate=!0}}var Gl=`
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
`,W8=Gl+`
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
}`,k2=oe?{sky:h2(Gl),sea:u2(Gl)}:null,X8=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,q8=Gl+`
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
}`,Va={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function j8(i){let t=new Fe,e=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,h=n()*75,c=n()*120;e.push(o,h,c,o,h,c)}t.setAttribute("position",new ee(e,3));let s={clock:{value:0},force:{value:0}},r=new Hc(t,new In({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let t=new Fc({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=oe?j1:Zc;let e=new rr,n=new Wn(61,1,.34,6500);e.fog=new zc(13494772,57e-5);let s=new Yc(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new Xc(16776703,10205642,1.85),a=new jc(16762497,0,47,1.5);e.add(s,s.target,r,a);let o={value:0},h={value:0},c=G8(e),f={value:0},u=(oe?$d:c2)(t,e,n,o,h,f),l=ai(oe?12833757:13494772),d=ai(oe?14722434:16755322),p=ai(oe?2503247:3690377),g=new Tt,x=ai(16772816),m=ai(9555967),y=ai(16750417),S=j8(e),v={grain:Ko,surfaces:Uh,reliefs:Nh,cloudRoll:l2(rand(819)),solar:{value:Xi()},luna:{value:Xi()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:ai(16777215)},t:{value:0},dusk:o,night:h,horizonTint:{value:ai(16777215)},zenith:{value:ai(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:Va.clear[4]}},w=new Pe(new Gc(5260,42,24),new In({side:Xn,vertexShader:H8,fragmentShader:oe?k2.sky:W8,uniforms:v,depthWrite:!1})),b=new Pe(new us(2,2,96,96),new In({vertexShader:X8,fragmentShader:oe?k2.sea:q8,uniforms:v}));b.frustumCulled=!1,b.rotation.x=-Vn/2,e.add(w,b);let T=rand(905),C=new Fe,M=[];for(let tt=0;tt<120;tt++)M.push((T()<.5?1:-1)*(1+T()*2),T(),T());C.setAttribute("position",new ee(M,3));let E=new xa(C,new To({size:.56,color:15466495,transparent:!0,opacity:.82}));E.frustumCulled=!1,e.add(E);let L=C2(Pi,{Group:ie}),B=R2(ci,{Group:ie});e.add(L.group,B),oe&&B.traverse(tt=>{tt.isMesh&&tt.geometry.attributes.mat&&(tt.material=Qo.clone(),tt.material.onBeforeCompile=$o.built(!0),tt.material.customProgramCacheKey=()=>"real-boat")});let _=new ci;for(let tt=0;tt<4;tt++){let st=tt*1.53+.32,rt=wt(st)*781,at=Ft(st)*781,bt=125+tt*20;_.part("ball","#776355",rt,bt,at,58,32,49),_.part("cylinder","#88bd4a",rt,bt+20,at,44,7,44);for(let lt=0;lt<7;lt++)_.part("round","#fffdfa",rt+Ft(lt)*31,bt-9,at+wt(lt)*31,26,12,24),_.part("cone","#317b4c",rt+Ft(lt)*26,bt+33,at+wt(lt)*26,8,26,8);_.part("cylinder","#ffdf9d",rt,bt+38,at,10,31,10),_.part("cone","#198287",rt,bt+66,at,13,29,13)}let P=_.finish();e.add(P);let D=new ci;for(let tt=0;tt<45;tt++){let st=tt*2.4,rt=69+T()*270,at=38+T()*117,bt=wt(st)*rt,lt=Ft(st)*rt;D.part("round",tt%3?"#ff6b32":"#ffb44e",bt,at,lt,1.65,2.7,1.65),D.part("cylinder","#77333d",bt,at-2,lt,1.27,.42,1.27),D.part("ball","#fff3ad",bt,at-2.3,lt,.74,.85,.74),D.part("box","#e34530",bt,at-3.61,lt,.25,2,.13)}let k=D.finish(vr);k.castShadow=!1,e.add(k);let O=[];for(let tt=0;tt<9;tt++){let st=new ie;for(let rt of[-1,1]){let at=new ci;at.tri([0,0,0],[rt*2,.5,0],[0,0,1.1],"#fffefa"),at.tri([rt*2,.5,0],[rt*3.4,.22,.6],[0,0,1.1],"#fffbec"),st.add(at.finish())}O.push(st),e.add(st)}let z={mode:"balanced"},{nearby:U,stream:A}=V8(e,z),F=K0(e,ci,An),N=v2(e,Pi,An),I=w2(e,Pi,An,worlds,climateAt),R=r2(e,Pi,An,worlds),V=n2(e,Pi,An),W=T2(e,Pi,An),j=_2(Pi,e,An,U),Z=Vn,J=1,G=0,H=0,$=0;function et(){let tt=z.mode==="lite",st=z.mode==="ultra",rt=tt?82e4:st?4e6:185e4;J=Math.min(st?sn(1.35,devicePixelRatio||1):devicePixelRatio||1,tt?.87:st?2.35:1.55,Kh(rt/(innerWidth*innerHeight))),t.setPixelRatio(J),t.setSize(globalThis.pirateViewport?.width||innerWidth,globalThis.pirateViewport?.height||innerHeight,!1),n.aspect=(globalThis.pirateViewport?.width||innerWidth)/(globalThis.pirateViewport?.height||innerHeight),n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}et(),addEventListener("resize",et);function X(tt,st,rt,at,bt){let lt=player.x,Y=player.y,q=tt/1e3,ft=Vl(st,lt,Y),{weather:gt,strength:Mt,offshore:mt,coast:Nt}=st?{weather:st.weather,strength:1}:climateAt(lt,Y),[At,zt,xt,ct,St]=Va[gt]||Va.clear,Ct=ct*Mt,Ut=gt==="aurora"?Mt:0,Pt=Ft(q*gn/360),It=h.value=le((.08-Pt)*2.3),yt=o.value=le(1-te(Pt-.08)*2.1),Rt=q*gn/360,ot=v.solar.value.set(.47-.38*wt(Rt),.41*Pt+.044,-.88).normalize(),Lt=v.luna.value.set(-.36+.4*wt(Rt),-.42*Pt+.03,-.9).normalize();s.intensity=(2.32-It*1.16)*(1-Ct*.61),s.color.copy(x).lerp(y,yt).lerp(m,It),r.intensity=1.91-.97*It-.31*yt,r.color.setHex(16776703).lerp(m,It).lerp(Bn(At),Mt*.25),e.fog.color.copy(l).lerp(Bn(At),Mt).lerp(d,yt*.91).lerp(p,It*.94),e.fog.density=Va.clear[4]+(St-Va.clear[4])*Mt;let Q=st||Nt,it=Q?Bi(Q,lt-Q.x,Y-Q.y):Da,ht=st?1:1-le(mt/650),pt=it.dark*ht,Et=it.magic*ht,Bt=it.power*ht;a.position.set(lt,ft+6,Y),a.intensity=(3+41*It)*pt,c(q,st,lt,ft,Y,it,ht),v.gloom.value=pt,v.spell.value=Et,v.joy.value=it.play*ht,v.ember.value=it.red*ht,v.realmSky.value.copy(it.sky).lerp(Bn(9413557),oe?.45:0).multiplyScalar(1-.83*It).convertLinearToSRGB(),(oe?e.fog.color.lerp(g.copy(it.fog).lerp(Bn(11451590),.5),Bt*.72):e.fog.color.lerp(it.fog,Bt*.89)).multiplyScalar(1-Bt*.66*It),e.fog.density+=it.mist*ht,s.intensity*=1-.63*pt+.17*Et,s.color.lerp(it.glow,Bt*.31),r.color.lerp(it.fog,Bt*.48),r.intensity*=1-.41*pt+.15*Et,v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.zenith.value.copy(Bn(zt)).multiplyScalar(1-It*.92).convertLinearToSRGB(),v.fogfall.value=e.fog.density,v.veil.value=Mt*xt,v.storm.value=Ct,v.t.value=q,v.curtain.value=Ut*(.56+.44*It),v.bow.value=(1-pt)*(gt==="bloom"||gt==="rain"?Mt:0)*(1-It),f.value=Q?.alien?ht:0,f.value&&(Y0(Q.alien,ht,e,r,s,v,It),v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.fogfall.value=e.fog.density),S(q,Ct),A(lt,Y),Ga.value.y=-1e4,V(q,st,lt,Y,z.mode,Ga.value),X.visitor=R.update(q,st,lt,Y,z.mode),I(q,st,lt,ft,Y),N(q,st,lt,Y),X.action=F(q,st,lt,Y);for(let Gt of U.values())Gt.fleet.forEach((xe,rn)=>xe.position.y=.26*wt(q*1.6+rn*2));j(q,st,lt,Y,it,z.mode),W(q,st,lt,Y,It,dir,mt);for(let Gt of U.values())for(let xe of Gt.rotors)xe.rotation.z=q*.44;b.position.set(lt,0,Y),w.position.set(lt,ft,Y),P.position.set(lt,sn(ft+40,st?.type==="sky"?525:154)+wt(q*.3)*6,Y),k.visible=!!st&&["spore","sakura","town"].includes(st.type),k.visible&&k.position.set(st.x+wt(q*.13)*21,23+wt(q*.31)*7,st.y+Ft(q*.11)*19),P.visible=st?.type==="sky"||gt==="bloom"&&Mt>.45,s.target.position.set(lt,ft,Y),s.position.copy(ot).lerp(Lt,It),s.position.y=sn(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let Gt=0;Gt<O.length;Gt++){let xe=O[Gt],rn=q*.11+Gt*.74;xe.position.set(lt+wt(rn)*(90+12*Gt),38+ft+wt(Gt*5)*12,Y+Ft(rn)*131),xe.rotation.y=rn,xe.children[0].rotation.z=wt(q*4+Gt)*.4,xe.children[1].rotation.z=-xe.children[0].rotation.z}if(Wa.value=q,L.group.userData.tick(q,walking,gait),B.userData.tick(q,walking),(walking||dir===-Vn/2)&&(Z=Vn/2-dir),!walking&&L.group.userData.bones){let Gt=sn(0,Ft(Z+rt));L.group.userData.bones.head.rotation.x-=Gt*_i(.21,sn(0,at-.11)*.54)}const lift=st&&typeof jumpHeight==="function"?jumpHeight():0;L.group.visible=!!st&&!bt,B.visible=!st&&!bt,L.group.position.set(lt,ft+lift+(walking?.19*te(wt(gait)):0),Y),L.group.rotation.y=Z;for(let Gt=0;Gt<2;Gt++){let xe=walking?wt(gait+Gt*Vn):0;L.legs[Gt].rotation.x=xe*.69+lift*(Gt?.15:-.2),L.arms[Gt].rotation.x=-xe*.52-lift*.26}let Jt=wt(lt*.086+Y*.044+q*1.45)+.57*Ft(lt*.14-Y*.094-q*1.93);B.position.set(lt,.16+Jt*(.26+.23*Ct),Y),B.rotation.set(.03*wt(q),Z,.055*wt(1.5*q),"YXZ");let Dt=(st?25:42)/zoom,Wt=st?5.5+lift*(bt?1:.32):9;if(E.visible=walking&&!st,E.visible){E.position.set(lt,0,Y),E.rotation.y=Z;let Gt=C.attributes.position;for(let xe=0;xe<120;xe++){let rn=(M[xe*3+2]+q*1.3)%1;Gt.setXYZ(xe,M[xe*3]*(1+rn*1.9),.15+M[xe*3+1]*(1-rn),-3-23*rn)}Gt.needsUpdate=!0}if(bt)n.position.set(lt,ft+Wt,Y),n.lookAt(lt+wt(rt),ft+Wt+Math.tan(.28-at),Y-Ft(rt));else{let Gt=lt-wt(rt)*Dt*Ft(at),xe=Y+Ft(rt)*Dt*Ft(at),rn=islandAt(Gt,xe);n.position.set(Gt,sn(ft+Wt+wt(at)*Dt,2+Vl(rn,Gt,xe)),xe),n.lookAt(lt,ft+Wt+Dt*.173,Y)}Wl.value.set(lt,ft+3,Y),u();let Xt=tt-G;G=tt,Xt>0&&Xt<2e3&&($+=Xt,++H===25&&(z.mode!=="ultra"&&$/25>32&&J>.77&&(J*=.83,t.setPixelRatio(J)),$=H=0))}return X.grade=(tt,st,rt,at,bt)=>Math.abs(Vl(tt,st+at*10,rt+bt*10)-Vl(tt,st,rt))*.1,X.landAt=tt=>{let st=islandAt(tt.x,tt.y);if(!st)return;A(tt.x,tt.y,!0);let rt=U.get(st).blocks.slice();if(st.type==="ridge"){for(let[bt,lt]of U)if(bt!==st&&bt.type==="ridge")for(let[Y,q,ft]of lt.blocks)rt.push([Y+bt.x-st.x,q+bt.y-st.y,ft])}let at=(bt,lt)=>!rt.some(([Y,q,ft])=>(bt-st.x-Y)**2+(lt-st.y-q)**2<ft*ft);if(!at(tt.x,tt.y))for(let bt=3;bt<sn(st.w,st.h);bt+=3)for(let lt=0;lt<36;lt++){let Y=tt.x+wt(lt*gn/36)*bt,q=tt.y+Ft(lt*gn/36)*bt;if(at(Y,q)&&islandAt(Y,q)===st){tt.x=Y,tt.y=q;return}}},X.blocked=(tt,st)=>{let rt=islandAt(tt,st),at=U.get(rt);if(!at)return!1;function bt(lt,Y){return Y.blocks.some(([q,ft,gt])=>{let Mt=lt.x+q,mt=lt.y+ft,Nt=(tt-Mt)**2+(st-mt)**2;return Nt<gt*gt&&Nt<(player.x-Mt)**2+(player.y-mt)**2})}if(bt(rt,at))return!0;if(rt.type==="ridge"){for(let[lt,Y]of U)if(lt!==rt&&lt.type==="ridge"&&bt(lt,Y))return!0}return!1},X.legend=Fl,X.sightings=I.sites,X.quality=tt=>{if(!["lite","balanced","ultra"].includes(tt)||tt===z.mode)return;z.mode=tt,$=H=0,Dh.value=tt==="lite"?0:1;let st=tt==="ultra"?2048:tt==="lite"?512:1024;s.shadow.mapSize.set(st,st),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),t.shadowMap.enabled=tt!=="lite",et(),A(player.x,player.y,!0)},X.operate=F.activate,X.skySpecies=Gh,X.visitors=R,X.population=tt=>[e2(tt),Fl(tt)].filter(Boolean).join(" \xB7 "),X.realm=Bi,X.routeNames=qd,X};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
