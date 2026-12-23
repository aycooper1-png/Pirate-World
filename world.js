/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var Cd=0,kf=1,Rd=2;var ga=1,Gl=2,Li=3,ts=0,dn=1,In=2,Qi=0,Ks=1,Bf=2,Vf=3,Hf=4,Pd=5,Ms=100,Id=101,Dd=102,Ld=103,Ud=104,Nd=200,Fd=201,zd=202,Od=203,Tc=204,Ec=205,kd=206,Bd=207,Vd=208,Hd=209,Gd=210,Wd=211,Xd=212,qd=213,Yd=214,Ac=0,Cc=1,Rc=2,nr=3,Pc=4,Ic=5,Dc=6,Lc=7,Wl=0,Zd=1,jd=2,es=0,Jd=1,$d=2,Kd=3,Qd=4,e1=5,t1=6,n1=7;var $h=300,ir=301,sr=302,Uc=303,Nc=304,xa=306,jn=1e3,Ts=1001,Fc=1002,Vn=1003,i1=1004;var po=1005;var Dn=1006,qa=1007;var Bn=1008;var zi=1009,Kh=1010,Qh=1011,Hr=1012,Xl=1013,li=1014,yi=1015,$r=1016,ql=1017,Yl=1018,rr=1020,eu=35902,tu=1021,nu=1022,ci=1023,iu=1024,su=1025,Qs=1026,or=1027,Zl=1028,jl=1029,ru=1030,Jl=1031;var $l=1033,Ho=33776,Go=33777,Wo=33778,Xo=33779,zc=35840,Oc=35841,kc=35842,Bc=35843,Vc=36196,Hc=37492,Gc=37496,Wc=37808,Xc=37809,qc=37810,Yc=37811,Zc=37812,jc=37813,Jc=37814,$c=37815,Kc=37816,Qc=37817,el=37818,tl=37819,nl=37820,il=37821,qo=36492,sl=36494,rl=36495,ou=36283,ol=36284,al=36285,cl=36286;var Yo=2300,ll=2301,Ya=2302,Gf=2400,Wf=2401,Xf=2402;var s1=3200,r1=3201;var Kl=0,o1=1,Ki="",Cn="srgb",ur="srgb-linear",va="linear",Mt="srgb";var Fs=7680;var qf=519,a1=512,c1=513,l1=514,au=515,f1=516,h1=517,u1=518,d1=519,Yf=35044;var Zf="300 es",Ni=2e3,Zo=2001,ns=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,c=s.length;r<c;r++)s[r].call(this,e);e.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Za=Math.PI/180,fl=180/Math.PI;function Kr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]+"-"+fn[e&255]+fn[e>>8&255]+"-"+fn[e>>16&15|64]+fn[e>>24&255]+"-"+fn[t&63|128]+fn[t>>8&255]+"-"+fn[t>>16&255]+fn[t>>24&255]+fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]).toLowerCase()}function Rn(i,e,t){return Math.max(e,Math.min(t,i))}function p1(i,e){return(i%e+e)%e}function ja(i,e,t){return(1-t)*i+t*e}function Pr(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function An(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Je=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,c=this.y-e.y;return this.x=r*n-c*s+e.x,this.y=r*s+c*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},nt=class i{constructor(e,t,n,s,r,c,o,l,a){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,c,o,l,a)}set(e,t,n,s,r,c,o,l,a){let f=this.elements;return f[0]=e,f[1]=s,f[2]=o,f[3]=t,f[4]=r,f[5]=l,f[6]=n,f[7]=c,f[8]=a,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,c=n[0],o=n[3],l=n[6],a=n[1],f=n[4],u=n[7],h=n[2],d=n[5],p=n[8],x=s[0],g=s[3],m=s[6],w=s[1],A=s[4],v=s[7],E=s[2],y=s[5],S=s[8];return r[0]=c*x+o*w+l*E,r[3]=c*g+o*A+l*y,r[6]=c*m+o*v+l*S,r[1]=a*x+f*w+u*E,r[4]=a*g+f*A+u*y,r[7]=a*m+f*v+u*S,r[2]=h*x+d*w+p*E,r[5]=h*g+d*A+p*y,r[8]=h*m+d*v+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],c=e[4],o=e[5],l=e[6],a=e[7],f=e[8];return t*c*f-t*o*a-n*r*f+n*o*l+s*r*a-s*c*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],c=e[4],o=e[5],l=e[6],a=e[7],f=e[8],u=f*c-o*a,h=o*l-f*r,d=a*r-c*l,p=t*u+n*h+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return e[0]=u*x,e[1]=(s*a-f*n)*x,e[2]=(o*n-s*c)*x,e[3]=h*x,e[4]=(f*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(n*l-a*t)*x,e[8]=(c*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,c,o){let l=Math.cos(r),a=Math.sin(r);return this.set(n*l,n*a,-n*(l*c+a*o)+c+e,-s*a,s*l,-s*(-a*c+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ja.makeScale(e,t)),this}rotate(e){return this.premultiply(Ja.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ja.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ja=new nt;function cu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function jo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function m1(){let i=jo("canvas");return i.style.display="block",i}var jf={};function kr(i){i in jf||(jf[i]=!0,console.warn(i))}function g1(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function x1(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function v1(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var dt={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Mt&&(i.r=Fi(i.r),i.g=Fi(i.g),i.b=Fi(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(i.r=er(i.r),i.g=er(i.g),i.b=er(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Ki?va:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Fi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function er(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Jf=[.64,.33,.3,.6,.15,.06],$f=[.2126,.7152,.0722],Kf=[.3127,.329],Qf=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),eh=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt.define({[ur]:{primaries:Jf,whitePoint:Kf,transfer:va,toXYZ:Qf,fromXYZ:eh,luminanceCoefficients:$f,workingColorSpaceConfig:{unpackColorSpace:Cn},outputColorSpaceConfig:{drawingBufferColorSpace:Cn}},[Cn]:{primaries:Jf,whitePoint:Kf,transfer:Mt,toXYZ:Qf,fromXYZ:eh,luminanceCoefficients:$f,outputColorSpaceConfig:{drawingBufferColorSpace:Cn}}});var zs,hl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zs===void 0&&(zs=jo("canvas")),zs.width=e.width,zs.height=e.height;let n=zs.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zs}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=jo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let c=0;c<r.length;c++)r[c]=Fi(r[c]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Fi(t[n]/255)*255):t[n]=Fi(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},y1=0,Jo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=Kr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let c=0,o=s.length;c<o;c++)s[c].isDataTexture?r.push($a(s[c].image)):r.push($a(s[c]))}else r=$a(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?hl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _1=0,pn=class i extends ns{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ts,s=Ts,r=Dn,c=Bn,o=ci,l=zi,a=i.DEFAULT_ANISOTROPY,f=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Kr(),this.name="",this.source=new Jo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=c,this.anisotropy=a,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$h)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case jn:e.x=e.x-Math.floor(e.x);break;case Ts:e.x=e.x<0?0:1;break;case Fc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case jn:e.y=e.y-Math.floor(e.y);break;case Ts:e.y=e.y<0?0:1;break;case Fc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=$h;pn.DEFAULT_ANISOTROPY=1;var wt=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,c=e.elements;return this.x=c[0]*t+c[4]*n+c[8]*s+c[12]*r,this.y=c[1]*t+c[5]*n+c[9]*s+c[13]*r,this.z=c[2]*t+c[6]*n+c[10]*s+c[14]*r,this.w=c[3]*t+c[7]*n+c[11]*s+c[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,a=l[0],f=l[4],u=l[8],h=l[1],d=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(u-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(u+x)<.1&&Math.abs(p+g)<.1&&Math.abs(a+d+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(a+1)/2,v=(d+1)/2,E=(m+1)/2,y=(f+h)/4,S=(u+x)/4,T=(p+g)/4;return A>v&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=y/n,r=S/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=y/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=S/r,s=T/r),this.set(n,s,r,t),this}let w=Math.sqrt((g-p)*(g-p)+(u-x)*(u-x)+(h-f)*(h-f));return Math.abs(w)<.001&&(w=1),this.x=(g-p)/w,this.y=(u-x)/w,this.z=(h-f)/w,this.w=Math.acos((a+d+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends ns{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let c=n.count;for(let o=0;o<c;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Jo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends ul{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var dl=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,c,o){let l=n[s+0],a=n[s+1],f=n[s+2],u=n[s+3],h=r[c+0],d=r[c+1],p=r[c+2],x=r[c+3];if(o===0){e[t+0]=l,e[t+1]=a,e[t+2]=f,e[t+3]=u;return}if(o===1){e[t+0]=h,e[t+1]=d,e[t+2]=p,e[t+3]=x;return}if(u!==x||l!==h||a!==d||f!==p){let g=1-o,m=l*h+a*d+f*p+u*x,w=m>=0?1:-1,A=1-m*m;if(A>Number.EPSILON){let E=Math.sqrt(A),y=Math.atan2(E,m*w);g=Math.sin(g*y)/E,o=Math.sin(o*y)/E}let v=o*w;if(l=l*g+h*v,a=a*g+d*v,f=f*g+p*v,u=u*g+x*v,g===1-o){let E=1/Math.sqrt(l*l+a*a+f*f+u*u);l*=E,a*=E,f*=E,u*=E}}e[t]=l,e[t+1]=a,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,c){let o=n[s],l=n[s+1],a=n[s+2],f=n[s+3],u=r[c],h=r[c+1],d=r[c+2],p=r[c+3];return e[t]=o*p+f*u+l*d-a*h,e[t+1]=l*p+f*h+a*u-o*d,e[t+2]=a*p+f*d+o*h-l*u,e[t+3]=f*p-o*u-l*h-a*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,c=e._order,o=Math.cos,l=Math.sin,a=o(n/2),f=o(s/2),u=o(r/2),h=l(n/2),d=l(s/2),p=l(r/2);switch(c){case"XYZ":this._x=h*f*u+a*d*p,this._y=a*d*u-h*f*p,this._z=a*f*p+h*d*u,this._w=a*f*u-h*d*p;break;case"YXZ":this._x=h*f*u+a*d*p,this._y=a*d*u-h*f*p,this._z=a*f*p-h*d*u,this._w=a*f*u+h*d*p;break;case"ZXY":this._x=h*f*u-a*d*p,this._y=a*d*u+h*f*p,this._z=a*f*p+h*d*u,this._w=a*f*u-h*d*p;break;case"ZYX":this._x=h*f*u-a*d*p,this._y=a*d*u+h*f*p,this._z=a*f*p-h*d*u,this._w=a*f*u+h*d*p;break;case"YZX":this._x=h*f*u+a*d*p,this._y=a*d*u+h*f*p,this._z=a*f*p-h*d*u,this._w=a*f*u-h*d*p;break;case"XZY":this._x=h*f*u-a*d*p,this._y=a*d*u-h*f*p,this._z=a*f*p+h*d*u,this._w=a*f*u+h*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],c=t[1],o=t[5],l=t[9],a=t[2],f=t[6],u=t[10],h=n+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-a)*d,this._z=(c-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(f-l)/d,this._x=.25*d,this._y=(s+c)/d,this._z=(r+a)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-a)/d,this._x=(s+c)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(c-s)/d,this._x=(r+a)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,c=e._w,o=t._x,l=t._y,a=t._z,f=t._w;return this._x=n*f+c*o+s*a-r*l,this._y=s*f+c*l+r*o-n*a,this._z=r*f+c*a+n*l-s*o,this._w=c*f-n*o-s*l-r*a,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,c=this._w,o=c*e._w+n*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=c,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-t;return this._w=d*c+t*this._w,this._x=d*n+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let a=Math.sqrt(l),f=Math.atan2(a,o),u=Math.sin((1-t)*f)/a,h=Math.sin(t*f)/a;return this._w=c*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(th.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(th.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,c=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*c,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*c,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*c,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,c=e.y,o=e.z,l=e.w,a=2*(c*s-o*n),f=2*(o*t-r*s),u=2*(r*n-c*t);return this.x=t+l*a+c*u-o*f,this.y=n+l*f+o*a-r*u,this.z=s+l*u+r*f-c*a,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,c=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*c-n*l,this.z=n*o-s*c,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ka.copy(this).projectOnVector(e),this.sub(Ka)}reflect(e){return this.sub(Ka.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ka=new Q,th=new Tt,Oi=class{constructor(e=new Q(1/0,1/0,1/0),t=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let c=0,o=r.count;c<o;c++)e.isMesh===!0?e.getVertexPosition(c,ri):ri.fromBufferAttribute(r,c),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(e.matrixWorld),this.union(mo)}let s=e.children;for(let r=0,c=s.length;r<c;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),go.subVectors(this.max,Ir),Os.subVectors(e.a,Ir),ks.subVectors(e.b,Ir),Bs.subVectors(e.c,Ir),qi.subVectors(ks,Os),Yi.subVectors(Bs,ks),ms.subVectors(Os,Bs);let t=[0,-qi.z,qi.y,0,-Yi.z,Yi.y,0,-ms.z,ms.y,qi.z,0,-qi.x,Yi.z,0,-Yi.x,ms.z,0,-ms.x,-qi.y,qi.x,0,-Yi.y,Yi.x,0,-ms.y,ms.x,0];return!Qa(t,Os,ks,Bs,go)||(t=[1,0,0,0,1,0,0,0,1],!Qa(t,Os,ks,Bs,go))?!1:(xo.crossVectors(qi,Yi),t=[xo.x,xo.y,xo.z],Qa(t,Os,ks,Bs,go))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Ci=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],ri=new Q,mo=new Oi,Os=new Q,ks=new Q,Bs=new Q,qi=new Q,Yi=new Q,ms=new Q,Ir=new Q,go=new Q,xo=new Q,gs=new Q;function Qa(i,e,t,n,s){for(let r=0,c=i.length-3;r<=c;r+=3){gs.fromArray(i,r);let o=s.x*Math.abs(gs.x)+s.y*Math.abs(gs.y)+s.z*Math.abs(gs.z),l=e.dot(gs),a=t.dot(gs),f=n.dot(gs);if(Math.max(-Math.max(l,a,f),Math.min(l,a,f))>o)return!1}return!0}var b1=new Oi,Dr=new Q,ec=new Q,ki=class{constructor(e=new Q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):b1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,c=e.length;r<c;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Dr.subVectors(e,this.center);let t=Dr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ec.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Dr.copy(e.center).add(ec)),this.expandByPoint(Dr.copy(e.center).sub(ec))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ri=new Q,tc=new Q,vo=new Q,Zi=new Q,nc=new Q,yo=new Q,ic=new Q,Gr=class{constructor(e=new Q,t=new Q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ri.copy(this.origin).addScaledVector(this.direction,t),Ri.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){tc.copy(e).add(t).multiplyScalar(.5),vo.copy(t).sub(e).normalize(),Zi.copy(this.origin).sub(tc);let r=e.distanceTo(t)*.5,c=-this.direction.dot(vo),o=Zi.dot(this.direction),l=-Zi.dot(vo),a=Zi.lengthSq(),f=Math.abs(1-c*c),u,h,d,p;if(f>0)if(u=c*l-o,h=c*o-l,p=r*f,u>=0)if(h>=-p)if(h<=p){let x=1/f;u*=x,h*=x,d=u*(u+c*h+2*o)+h*(c*u+h+2*l)+a}else h=r,u=Math.max(0,-(c*h+o)),d=-u*u+h*(h+2*l)+a;else h=-r,u=Math.max(0,-(c*h+o)),d=-u*u+h*(h+2*l)+a;else h<=-p?(u=Math.max(0,-(-c*r+o)),h=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+a):h<=p?(u=0,h=Math.min(Math.max(-r,-l),r),d=h*(h+2*l)+a):(u=Math.max(0,-(c*r+o)),h=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+h*(h+2*l)+a);else h=c>0?-r:r,u=Math.max(0,-(c*h+o)),d=-u*u+h*(h+2*l)+a;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(tc).addScaledVector(vo,h),d}intersectSphere(e,t){Ri.subVectors(e.center,this.origin);let n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,r=e.radius*e.radius;if(s>r)return null;let c=Math.sqrt(r-s),o=n-c,l=n+c;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,c,o,l,a=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,h=this.origin;return a>=0?(n=(e.min.x-h.x)*a,s=(e.max.x-h.x)*a):(n=(e.max.x-h.x)*a,s=(e.min.x-h.x)*a),f>=0?(r=(e.min.y-h.y)*f,c=(e.max.y-h.y)*f):(r=(e.max.y-h.y)*f,c=(e.min.y-h.y)*f),n>c||r>s||((r>n||isNaN(n))&&(n=r),(c<s||isNaN(s))&&(s=c),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ri)!==null}intersectTriangle(e,t,n,s,r){nc.subVectors(t,e),yo.subVectors(n,e),ic.crossVectors(nc,yo);let c=this.direction.dot(ic),o;if(c>0){if(s)return null;o=1}else if(c<0)o=-1,c=-c;else return null;Zi.subVectors(this.origin,e);let l=o*this.direction.dot(yo.crossVectors(Zi,yo));if(l<0)return null;let a=o*this.direction.dot(nc.cross(Zi));if(a<0||l+a>c)return null;let f=-o*Zi.dot(ic);return f<0?null:this.at(f/c,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class i{constructor(e,t,n,s,r,c,o,l,a,f,u,h,d,p,x,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,c,o,l,a,f,u,h,d,p,x,g)}set(e,t,n,s,r,c,o,l,a,f,u,h,d,p,x,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=c,m[9]=o,m[13]=l,m[2]=a,m[6]=f,m[10]=u,m[14]=h,m[3]=d,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/Vs.setFromMatrixColumn(e,0).length(),r=1/Vs.setFromMatrixColumn(e,1).length(),c=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*c,t[9]=n[9]*c,t[10]=n[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,c=Math.cos(n),o=Math.sin(n),l=Math.cos(s),a=Math.sin(s),f=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let h=c*f,d=c*u,p=o*f,x=o*u;t[0]=l*f,t[4]=-l*u,t[8]=a,t[1]=d+p*a,t[5]=h-x*a,t[9]=-o*l,t[2]=x-h*a,t[6]=p+d*a,t[10]=c*l}else if(e.order==="YXZ"){let h=l*f,d=l*u,p=a*f,x=a*u;t[0]=h+x*o,t[4]=p*o-d,t[8]=c*a,t[1]=c*u,t[5]=c*f,t[9]=-o,t[2]=d*o-p,t[6]=x+h*o,t[10]=c*l}else if(e.order==="ZXY"){let h=l*f,d=l*u,p=a*f,x=a*u;t[0]=h-x*o,t[4]=-c*u,t[8]=p+d*o,t[1]=d+p*o,t[5]=c*f,t[9]=x-h*o,t[2]=-c*a,t[6]=o,t[10]=c*l}else if(e.order==="ZYX"){let h=c*f,d=c*u,p=o*f,x=o*u;t[0]=l*f,t[4]=p*a-d,t[8]=h*a+x,t[1]=l*u,t[5]=x*a+h,t[9]=d*a-p,t[2]=-a,t[6]=o*l,t[10]=c*l}else if(e.order==="YZX"){let h=c*l,d=c*a,p=o*l,x=o*a;t[0]=l*f,t[4]=x-h*u,t[8]=p*u+d,t[1]=u,t[5]=c*f,t[9]=-o*f,t[2]=-a*f,t[6]=d*u+p,t[10]=h-x*u}else if(e.order==="XZY"){let h=c*l,d=c*a,p=o*l,x=o*a;t[0]=l*f,t[4]=-u,t[8]=a*f,t[1]=h*u+x,t[5]=c*f,t[9]=d*u-p,t[2]=p*u-d,t[6]=o*f,t[10]=x*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(M1,e,w1)}lookAt(e,t,n){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),ji.crossVectors(n,On),ji.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),ji.crossVectors(n,On)),ji.normalize(),_o.crossVectors(On,ji),s[0]=ji.x,s[4]=_o.x,s[8]=On.x,s[1]=ji.y,s[5]=_o.y,s[9]=On.y,s[2]=ji.z,s[6]=_o.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,c=n[0],o=n[4],l=n[8],a=n[12],f=n[1],u=n[5],h=n[9],d=n[13],p=n[2],x=n[6],g=n[10],m=n[14],w=n[3],A=n[7],v=n[11],E=n[15],y=s[0],S=s[4],T=s[8],_=s[12],b=s[1],I=s[5],O=s[9],R=s[13],L=s[2],F=s[6],z=s[10],B=s[14],N=s[3],D=s[7],M=s[11],U=s[15];return r[0]=c*y+o*b+l*L+a*N,r[4]=c*S+o*I+l*F+a*D,r[8]=c*T+o*O+l*z+a*M,r[12]=c*_+o*R+l*B+a*U,r[1]=f*y+u*b+h*L+d*N,r[5]=f*S+u*I+h*F+d*D,r[9]=f*T+u*O+h*z+d*M,r[13]=f*_+u*R+h*B+d*U,r[2]=p*y+x*b+g*L+m*N,r[6]=p*S+x*I+g*F+m*D,r[10]=p*T+x*O+g*z+m*M,r[14]=p*_+x*R+g*B+m*U,r[3]=w*y+A*b+v*L+E*N,r[7]=w*S+A*I+v*F+E*D,r[11]=w*T+A*O+v*z+E*M,r[15]=w*_+A*R+v*B+E*U,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],c=e[1],o=e[5],l=e[9],a=e[13],f=e[2],u=e[6],h=e[10],d=e[14],p=e[3],x=e[7],g=e[11],m=e[15];return p*(+r*l*u-s*a*u-r*o*h+n*a*h+s*o*d-n*l*d)+x*(+t*l*d-t*a*h+r*c*h-s*c*d+s*a*f-r*l*f)+g*(+t*a*u-t*o*d-r*c*u+n*c*d+r*o*f-n*a*f)+m*(-s*o*f-t*l*u+t*o*h+s*c*u-n*c*h+n*l*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],c=e[4],o=e[5],l=e[6],a=e[7],f=e[8],u=e[9],h=e[10],d=e[11],p=e[12],x=e[13],g=e[14],m=e[15],w=u*g*a-x*h*a+x*l*d-o*g*d-u*l*m+o*h*m,A=p*h*a-f*g*a-p*l*d+c*g*d+f*l*m-c*h*m,v=f*x*a-p*u*a+p*o*d-c*x*d-f*o*m+c*u*m,E=p*u*l-f*x*l-p*o*h+c*x*h+f*o*g-c*u*g,y=t*w+n*A+s*v+r*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/y;return e[0]=w*S,e[1]=(x*h*r-u*g*r-x*s*d+n*g*d+u*s*m-n*h*m)*S,e[2]=(o*g*r-x*l*r+x*s*a-n*g*a-o*s*m+n*l*m)*S,e[3]=(u*l*r-o*h*r-u*s*a+n*h*a+o*s*d-n*l*d)*S,e[4]=A*S,e[5]=(f*g*r-p*h*r+p*s*d-t*g*d-f*s*m+t*h*m)*S,e[6]=(p*l*r-c*g*r-p*s*a+t*g*a+c*s*m-t*l*m)*S,e[7]=(c*h*r-f*l*r+f*s*a-t*h*a-c*s*d+t*l*d)*S,e[8]=v*S,e[9]=(p*u*r-f*x*r-p*n*d+t*x*d+f*n*m-t*u*m)*S,e[10]=(c*x*r-p*o*r+p*n*a-t*x*a-c*n*m+t*o*m)*S,e[11]=(f*o*r-c*u*r-f*n*a+t*u*a+c*n*d-t*o*d)*S,e[12]=E*S,e[13]=(f*x*s-p*u*s+p*n*h-t*x*h-f*n*g+t*u*g)*S,e[14]=(p*o*s-c*x*s-p*n*l+t*x*l+c*n*g-t*o*g)*S,e[15]=(c*u*s-f*o*s+f*n*l-t*u*l-c*n*h+t*o*h)*S,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,c=e.x,o=e.y,l=e.z,a=r*c,f=r*o;return this.set(a*c+n,a*o-s*l,a*l+s*o,0,a*o+s*l,f*o+n,f*l-s*c,0,a*l-s*o,f*l+s*c,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,c){return this.set(1,n,r,0,e,1,c,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,c=t._y,o=t._z,l=t._w,a=r+r,f=c+c,u=o+o,h=r*a,d=r*f,p=r*u,x=c*f,g=c*u,m=o*u,w=l*a,A=l*f,v=l*u,E=n.x,y=n.y,S=n.z;return s[0]=(1-(x+m))*E,s[1]=(d+v)*E,s[2]=(p-A)*E,s[3]=0,s[4]=(d-v)*y,s[5]=(1-(h+m))*y,s[6]=(g+w)*y,s[7]=0,s[8]=(p+A)*S,s[9]=(g-w)*S,s[10]=(1-(h+x))*S,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=Vs.set(s[0],s[1],s[2]).length(),c=Vs.set(s[4],s[5],s[6]).length(),o=Vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],oi.copy(this);let a=1/r,f=1/c,u=1/o;return oi.elements[0]*=a,oi.elements[1]*=a,oi.elements[2]*=a,oi.elements[4]*=f,oi.elements[5]*=f,oi.elements[6]*=f,oi.elements[8]*=u,oi.elements[9]*=u,oi.elements[10]*=u,t.setFromRotationMatrix(oi),n.x=r,n.y=c,n.z=o,this}makePerspective(e,t,n,s,r,c,o=Ni){let l=this.elements,a=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),h=(n+s)/(n-s),d,p;if(o===Ni)d=-(c+r)/(c-r),p=-2*c*r/(c-r);else if(o===Zo)d=-c/(c-r),p=-c*r/(c-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=a,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,c,o=Ni){let l=this.elements,a=1/(t-e),f=1/(n-s),u=1/(c-r),h=(t+e)*a,d=(n+s)*f,p,x;if(o===Ni)p=(c+r)*u,x=-2*u;else if(o===Zo)p=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*a,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new Q,oi=new St,M1=new Q(0,0,0),w1=new Q(1,1,1),ji=new Q,_o=new Q,On=new Q,nh=new St,ih=new Tt,Vt=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],c=s[4],o=s[8],l=s[1],a=s[5],f=s[9],u=s[2],h=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(Rn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-c,r)):(this._x=Math.atan2(h,a),this._z=0);break;case"YXZ":this._x=Math.asin(-Rn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,a)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-c,a)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Rn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-c,a));break;case"YZX":this._z=Math.asin(Rn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,a),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Rn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(h,a),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(nh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ih.setFromEuler(this),this.setFromQuaternion(ih,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vt.DEFAULT_ORDER="XYZ";var $o=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},S1=0,sh=new Q,Hs=new Tt,Pi=new St,bo=new Q,Lr=new Q,T1=new Q,E1=new Tt,rh=new Q(1,0,0),oh=new Q(0,1,0),ah=new Q(0,0,1),ch={type:"added"},A1={type:"removed"},Gs={type:"childadded",child:null},sc={type:"childremoved",child:null},Zt=class i extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:S1++}),this.uuid=Kr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Q,t=new Vt,n=new Tt,s=new Q(1,1,1);function r(){n.setFromEuler(t,!1)}function c(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new nt}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(rh,e)}rotateY(e){return this.rotateOnAxis(oh,e)}rotateZ(e){return this.rotateOnAxis(ah,e)}translateOnAxis(e,t){return sh.copy(e).applyQuaternion(this.quaternion),this.position.add(sh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(rh,e)}translateY(e){return this.translateOnAxis(oh,e)}translateZ(e){return this.translateOnAxis(ah,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bo.copy(e):bo.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Lr,bo,this.up):Pi.lookAt(bo,Lr,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),Hs.setFromRotationMatrix(Pi),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ch),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(A1),sc.child=e,this.dispatchEvent(sc),sc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ch),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let c=this.children[n].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,T1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,E1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,c=s.length;r<c;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let a=0,f=l.length;a<f;a++){let u=l[a];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,a=this.material.length;l<a;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=c(e.geometries),l=c(e.materials),a=c(e.textures),f=c(e.images),u=c(e.shapes),h=c(e.skeletons),d=c(e.animations),p=c(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),a.length>0&&(n.textures=a),f.length>0&&(n.images=f),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function c(o){let l=[];for(let a in o){let f=o[a];delete f.metadata,l.push(f)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};Zt.DEFAULT_UP=new Q(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ai=new Q,Ii=new Q,rc=new Q,Di=new Q,Ws=new Q,Xs=new Q,lh=new Q,oc=new Q,ac=new Q,cc=new Q,lc=new wt,fc=new wt,hc=new wt,ws=class i{constructor(e=new Q,t=new Q,n=new Q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ai.subVectors(e,t),s.cross(ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ai.subVectors(s,t),Ii.subVectors(n,t),rc.subVectors(e,t);let c=ai.dot(ai),o=ai.dot(Ii),l=ai.dot(rc),a=Ii.dot(Ii),f=Ii.dot(rc),u=c*a-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(a*l-o*f)*h,p=(c*f-o*l)*h;return r.set(1-d-p,p,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Di)===null?!1:Di.x>=0&&Di.y>=0&&Di.x+Di.y<=1}static getInterpolation(e,t,n,s,r,c,o,l){return this.getBarycoord(e,t,n,s,Di)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Di.x),l.addScaledVector(c,Di.y),l.addScaledVector(o,Di.z),l)}static getInterpolatedAttribute(e,t,n,s,r,c){return lc.setScalar(0),fc.setScalar(0),hc.setScalar(0),lc.fromBufferAttribute(e,t),fc.fromBufferAttribute(e,n),hc.fromBufferAttribute(e,s),c.setScalar(0),c.addScaledVector(lc,r.x),c.addScaledVector(fc,r.y),c.addScaledVector(hc,r.z),c}static isFrontFacing(e,t,n,s){return ai.subVectors(n,t),Ii.subVectors(e,t),ai.cross(Ii).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ai.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),ai.cross(Ii).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,c,o;Ws.subVectors(s,n),Xs.subVectors(r,n),oc.subVectors(e,n);let l=Ws.dot(oc),a=Xs.dot(oc);if(l<=0&&a<=0)return t.copy(n);ac.subVectors(e,s);let f=Ws.dot(ac),u=Xs.dot(ac);if(f>=0&&u<=f)return t.copy(s);let h=l*u-f*a;if(h<=0&&l>=0&&f<=0)return c=l/(l-f),t.copy(n).addScaledVector(Ws,c);cc.subVectors(e,r);let d=Ws.dot(cc),p=Xs.dot(cc);if(p>=0&&d<=p)return t.copy(r);let x=d*a-l*p;if(x<=0&&a>=0&&p<=0)return o=a/(a-p),t.copy(n).addScaledVector(Xs,o);let g=f*p-d*u;if(g<=0&&u-f>=0&&d-p>=0)return lh.subVectors(r,s),o=(u-f)/(u-f+(d-p)),t.copy(s).addScaledVector(lh,o);let m=1/(g+x+h);return c=x*m,o=h*m,t.copy(n).addScaledVector(Ws,c).addScaledVector(Xs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},Mo={h:0,s:0,l:0};function uc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ee=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=dt.workingColorSpace){if(e=p1(e,1),t=Rn(t,0,1),n=Rn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,c=2*n-r;this.r=uc(c,r,e+1/3),this.g=uc(c,r,e),this.b=uc(c,r,e-1/3)}return dt.toWorkingColorSpace(this,s),this}setStyle(e,t=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,c=s[1],o=s[2];switch(c){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],c=r.length;if(c===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Cn){let n=lu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return dt.fromWorkingColorSpace(hn.copy(this),e),Math.round(Rn(hn.r*255,0,255))*65536+Math.round(Rn(hn.g*255,0,255))*256+Math.round(Rn(hn.b*255,0,255))}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.fromWorkingColorSpace(hn.copy(this),t);let n=hn.r,s=hn.g,r=hn.b,c=Math.max(n,s,r),o=Math.min(n,s,r),l,a,f=(o+c)/2;if(o===c)l=0,a=0;else{let u=c-o;switch(a=f<=.5?u/(c+o):u/(2-c-o),c){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=a,e.l=f,e}getRGB(e,t=dt.workingColorSpace){return dt.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=Cn){dt.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,s=hn.b;return e!==Cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ji),this.setHSL(Ji.h+e,Ji.s+t,Ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ji),e.getHSL(Mo);let n=ja(Ji.h,Mo.h,t),s=ja(Ji.s,Mo.s,t),r=ja(Ji.l,Mo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new Ee;Ee.NAMES=lu;var C1=0,_i=class extends ns{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=Kr(),this.name="",this.blending=Ks,this.side=ts,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tc,this.blendDst=Ec,this.blendEquation=Ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ks&&(n.blending=this.blending),this.side!==ts&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tc&&(n.blendSrc=this.blendSrc),this.blendDst!==Ec&&(n.blendDst=this.blendDst),this.blendEquation!==Ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let c=[];for(let o in r){let l=r[o];delete l.metadata,c.push(l)}return c}if(t){let r=s(e.textures),c=s(e.images);r.length>0&&(n.textures=r),c.length>0&&(n.images=c)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ko=class extends _i{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Yt=new Q,wo=new Je,Bt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yf,this.updateRanges=[],this.gpuType=yi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wo.fromBufferAttribute(this,t),wo.applyMatrix3(e),this.setXY(t,wo.x,wo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Pr(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=An(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=An(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),n=An(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),n=An(n,this.array),s=An(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=An(t,this.array),n=An(n,this.array),s=An(s,this.array),r=An(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yf&&(e.usage=this.usage),e}};var Qo=class extends Bt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ea=class extends Bt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends Bt{constructor(e,t,n){super(new Float32Array(e),t,n)}},R1=0,Zn=new St,dc=new Zt,qs=new Q,kn=new Oi,Ur=new Oi,tn=new Q,Lt=class i extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Kr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cu(e)?ea:Qo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new nt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return dc.lookAt(e),dc.updateMatrix(),this.applyMatrix4(dc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let c=e[s];n.push(c.x,c.y,c.z||0)}this.setAttribute("position",new ht(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ki);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(e){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let r=0,c=t.length;r<c;r++){let o=t[r];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(tn.addVectors(kn.min,Ur.min),kn.expandByPoint(tn),tn.addVectors(kn.max,Ur.max),kn.expandByPoint(tn)):(kn.expandByPoint(Ur.min),kn.expandByPoint(Ur.max))}kn.getCenter(n);let s=0;for(let r=0,c=e.count;r<c;r++)tn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(tn));if(t)for(let r=0,c=t.length;r<c;r++){let o=t[r],l=this.morphTargetsRelative;for(let a=0,f=o.count;a<f;a++)tn.fromBufferAttribute(o,a),l&&(qs.fromBufferAttribute(e,a),tn.add(qs)),s=Math.max(s,n.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Bt(new Float32Array(4*n.count),4));let c=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<n.count;T++)o[T]=new Q,l[T]=new Q;let a=new Q,f=new Q,u=new Q,h=new Je,d=new Je,p=new Je,x=new Q,g=new Q;function m(T,_,b){a.fromBufferAttribute(n,T),f.fromBufferAttribute(n,_),u.fromBufferAttribute(n,b),h.fromBufferAttribute(r,T),d.fromBufferAttribute(r,_),p.fromBufferAttribute(r,b),f.sub(a),u.sub(a),d.sub(h),p.sub(h);let I=1/(d.x*p.y-p.x*d.y);isFinite(I)&&(x.copy(f).multiplyScalar(p.y).addScaledVector(u,-d.y).multiplyScalar(I),g.copy(u).multiplyScalar(d.x).addScaledVector(f,-p.x).multiplyScalar(I),o[T].add(x),o[_].add(x),o[b].add(x),l[T].add(g),l[_].add(g),l[b].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,_=w.length;T<_;++T){let b=w[T],I=b.start,O=b.count;for(let R=I,L=I+O;R<L;R+=3)m(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let A=new Q,v=new Q,E=new Q,y=new Q;function S(T){E.fromBufferAttribute(s,T),y.copy(E);let _=o[T];A.copy(_),A.sub(E.multiplyScalar(E.dot(_))).normalize(),v.crossVectors(y,_);let I=v.dot(l[T])<0?-1:1;c.setXYZW(T,A.x,A.y,A.z,I)}for(let T=0,_=w.length;T<_;++T){let b=w[T],I=b.start,O=b.count;for(let R=I,L=I+O;R<L;R+=3)S(e.getX(R+0)),S(e.getX(R+1)),S(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Bt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,d=n.count;h<d;h++)n.setXYZ(h,0,0,0);let s=new Q,r=new Q,c=new Q,o=new Q,l=new Q,a=new Q,f=new Q,u=new Q;if(e)for(let h=0,d=e.count;h<d;h+=3){let p=e.getX(h+0),x=e.getX(h+1),g=e.getX(h+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,x),c.fromBufferAttribute(t,g),f.subVectors(c,r),u.subVectors(s,r),f.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),a.fromBufferAttribute(n,g),o.add(f),l.add(f),a.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,a.x,a.y,a.z)}else for(let h=0,d=t.count;h<d;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),c.fromBufferAttribute(t,h+2),f.subVectors(c,r),u.subVectors(s,r),f.cross(u),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)tn.fromBufferAttribute(e,t),tn.normalize(),e.setXYZ(t,tn.x,tn.y,tn.z)}toNonIndexed(){function e(o,l){let a=o.array,f=o.itemSize,u=o.normalized,h=new a.constructor(l.length*f),d=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*f;for(let m=0;m<f;m++)h[p++]=a[d++]}return new Bt(h,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],a=e(l,n);t.setAttribute(o,a)}let r=this.morphAttributes;for(let o in r){let l=[],a=r[o];for(let f=0,u=a.length;f<u;f++){let h=a[f],d=e(h,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let c=this.groups;for(let o=0,l=c.length;o<l;o++){let a=c[o];t.addGroup(a.start,a.count,a.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let a in l)l[a]!==void 0&&(e[a]=l[a]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let a=n[l];e.data.attributes[l]=a.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let a=this.morphAttributes[l],f=[];for(let u=0,h=a.length;u<h;u++){let d=a[u];f.push(d.toJSON(e.data))}f.length>0&&(s[l]=f,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let a in s){let f=s[a];this.setAttribute(a,f.clone(t))}let r=e.morphAttributes;for(let a in r){let f=[],u=r[a];for(let h=0,d=u.length;h<d;h++)f.push(u[h].clone(t));this.morphAttributes[a]=f}this.morphTargetsRelative=e.morphTargetsRelative;let c=e.groups;for(let a=0,f=c.length;a<f;a++){let u=c[a];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},fh=new St,xs=new Gr,So=new ki,hh=new Q,To=new Q,Eo=new Q,Ao=new Q,pc=new Q,Co=new Q,uh=new Q,Ro=new Q,bt=class extends Zt{constructor(e=new Lt,t=new Ko){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,c=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){Co.set(0,0,0);for(let l=0,a=r.length;l<a;l++){let f=o[l],u=r[l];f!==0&&(pc.fromBufferAttribute(u,e),c?Co.addScaledVector(pc,f):Co.addScaledVector(pc.sub(t),f))}t.add(Co)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),So.copy(n.boundingSphere),So.applyMatrix4(r),xs.copy(e.ray).recast(e.near),!(So.containsPoint(xs.origin)===!1&&(xs.intersectSphere(So,hh)===null||xs.origin.distanceToSquared(hh)>(e.far-e.near)**2))&&(fh.copy(r).invert(),xs.copy(e.ray).applyMatrix4(fh),!(n.boundingBox!==null&&xs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,xs)))}_computeIntersections(e,t,n){let s,r=this.geometry,c=this.material,o=r.index,l=r.attributes.position,a=r.attributes.uv,f=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(c))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=c[g.materialIndex],w=Math.max(g.start,d.start),A=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=w,E=A;v<E;v+=3){let y=o.getX(v),S=o.getX(v+1),T=o.getX(v+2);s=Po(this,m,e,n,a,f,u,y,S,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let w=o.getX(g),A=o.getX(g+1),v=o.getX(g+2);s=Po(this,c,e,n,a,f,u,w,A,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(c))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=c[g.materialIndex],w=Math.max(g.start,d.start),A=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let v=w,E=A;v<E;v+=3){let y=v,S=v+1,T=v+2;s=Po(this,m,e,n,a,f,u,y,S,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let p=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let g=p,m=x;g<m;g+=3){let w=g,A=g+1,v=g+2;s=Po(this,c,e,n,a,f,u,w,A,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function P1(i,e,t,n,s,r,c,o){let l;if(e.side===dn?l=n.intersectTriangle(c,r,s,!0,o):l=n.intersectTriangle(s,r,c,e.side===ts,o),l===null)return null;Ro.copy(o),Ro.applyMatrix4(i.matrixWorld);let a=t.ray.origin.distanceTo(Ro);return a<t.near||a>t.far?null:{distance:a,point:Ro.clone(),object:i}}function Po(i,e,t,n,s,r,c,o,l,a){i.getVertexPosition(o,To),i.getVertexPosition(l,Eo),i.getVertexPosition(a,Ao);let f=P1(i,e,t,n,To,Eo,Ao,uh);if(f){let u=new Q;ws.getBarycoord(uh,To,Eo,Ao,u),s&&(f.uv=ws.getInterpolatedAttribute(s,o,l,a,u,new Je)),r&&(f.uv1=ws.getInterpolatedAttribute(r,o,l,a,u,new Je)),c&&(f.normal=ws.getInterpolatedAttribute(c,o,l,a,u,new Q),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c:a,normal:new Q,materialIndex:0};ws.getNormal(To,Eo,Ao,h.normal),f.face=h,f.barycoord=u}return f}var Es=class i extends Lt{constructor(e=1,t=1,n=1,s=1,r=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:c};let o=this;s=Math.floor(s),r=Math.floor(r),c=Math.floor(c);let l=[],a=[],f=[],u=[],h=0,d=0;p("z","y","x",-1,-1,n,t,e,c,r,0),p("z","y","x",1,-1,n,t,-e,c,r,1),p("x","z","y",1,1,e,n,t,s,c,2),p("x","z","y",1,-1,e,n,-t,s,c,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(f,3)),this.setAttribute("uv",new ht(u,2));function p(x,g,m,w,A,v,E,y,S,T,_){let b=v/S,I=E/T,O=v/2,R=E/2,L=y/2,F=S+1,z=T+1,B=0,N=0,D=new Q;for(let M=0;M<z;M++){let U=M*I-R;for(let P=0;P<F;P++){let k=P*b-O;D[x]=k*w,D[g]=U*A,D[m]=L,a.push(D.x,D.y,D.z),D[x]=0,D[g]=0,D[m]=y>0?1:-1,f.push(D.x,D.y,D.z),u.push(P/S),u.push(1-M/T),B+=1}}for(let M=0;M<T;M++)for(let U=0;U<S;U++){let P=h+U+F*M,k=h+U+F*(M+1),C=h+(U+1)+F*(M+1),V=h+(U+1)+F*M;l.push(P,k,V),l.push(k,C,V),N+=6}o.addGroup(d,N,_),d+=N,h+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function vn(i){let e={};for(let t=0;t<i.length;t++){let n=cr(i[t]);for(let s in n)e[s]=n[s]}return e}function I1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var D1={clone:cr,merge:vn},L1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,U1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,nn=class extends _i{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L1,this.fragmentShader=U1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=I1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let c=this.uniforms[s].value;c&&c.isTexture?t.uniforms[s]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[s]={type:"m4",value:c.toArray()}:t.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},is=class extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Ni}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$i=new Q,dh=new Je,ph=new Je,un=class extends is{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Za*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fl*2*Math.atan(Math.tan(Za*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,dh,ph),t.subVectors(ph,dh)}setViewOffset(e,t,n,s,r,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Za*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,c=this.view;if(this.view!==null&&this.view.enabled){let l=c.fullWidth,a=c.fullHeight;r+=c.offsetX*s/l,t-=c.offsetY*n/a,s*=c.width/l,n*=c.height/a}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,Zs=1,pl=class extends Zt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new un(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let r=new un(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let c=new un(Ys,Zs,e,t);c.layers=this.layers,this.add(c);let o=new un(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let l=new un(Ys,Zs,e,t);l.layers=this.layers,this.add(l);let a=new un(Ys,Zs,e,t);a.layers=this.layers,this.add(a)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,c,o,l]=t;for(let a of t)this.remove(a);if(e===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Zo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let a of t)this.add(a),a.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,c,o,l,a,f]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,c),e.setRenderTarget(n,2,s),e.render(t,o),e.setRenderTarget(n,3,s),e.render(t,l),e.setRenderTarget(n,4,s),e.render(t,a),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,s),e.render(t,f),e.setRenderTarget(u,h,d),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ta=class extends pn{constructor(e,t,n,s,r,c,o,l,a,f){e=e!==void 0?e:[],t=t!==void 0?t:ir,super(e,t,n,s,r,c,o,l,a,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ml=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Es(5,5,5),r=new nn({name:"CubemapFromEquirect",uniforms:cr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:Qi});r.uniforms.tEquirect.value=t;let c=new bt(s,r),o=t.minFilter;return t.minFilter===Bn&&(t.minFilter=Dn),new pl(1,10,this).update(e,c),t.minFilter=o,c.geometry.dispose(),c.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,n,s);e.setRenderTarget(r)}},mc=new Q,N1=new Q,F1=new nt,Ui=class{constructor(e=new Q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=mc.subVectors(n,t).cross(N1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(mc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||F1.getNormalMatrix(e),s=this.coplanarPoint(mc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},vs=new ki,Io=new Q,Wr=class{constructor(e=new Ui,t=new Ui,n=new Ui,s=new Ui,r=new Ui,c=new Ui){this.planes=[e,t,n,s,r,c]}set(e,t,n,s,r,c){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(c),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ni){let n=this.planes,s=e.elements,r=s[0],c=s[1],o=s[2],l=s[3],a=s[4],f=s[5],u=s[6],h=s[7],d=s[8],p=s[9],x=s[10],g=s[11],m=s[12],w=s[13],A=s[14],v=s[15];if(n[0].setComponents(l-r,h-a,g-d,v-m).normalize(),n[1].setComponents(l+r,h+a,g+d,v+m).normalize(),n[2].setComponents(l+c,h+f,g+p,v+w).normalize(),n[3].setComponents(l-c,h-f,g-p,v-w).normalize(),n[4].setComponents(l-o,h-u,g-x,v-A).normalize(),t===Ni)n[5].setComponents(l+o,h+u,g+x,v+A).normalize();else if(t===Zo)n[5].setComponents(o,u,x,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),vs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),vs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(vs)}intersectsSprite(e){return vs.center.set(0,0,0),vs.radius=.7071067811865476,vs.applyMatrix4(e.matrixWorld),this.intersectsSphere(vs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Io.x=s.normal.x>0?e.max.x:e.min.x,Io.y=s.normal.y>0?e.max.y:e.min.y,Io.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Io)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function hu(){let i=null,e=!1,t=null,n=null;function s(r,c){t(r,c),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function z1(i){let e=new WeakMap;function t(o,l){let a=o.array,f=o.usage,u=a.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,a,f),o.onUploadCallback();let d;if(a instanceof Float32Array)d=i.FLOAT;else if(a instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(a instanceof Int16Array)d=i.SHORT;else if(a instanceof Uint32Array)d=i.UNSIGNED_INT;else if(a instanceof Int32Array)d=i.INT;else if(a instanceof Int8Array)d=i.BYTE;else if(a instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(a instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);return{buffer:h,type:d,bytesPerElement:a.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,a){let f=l.array,u=l.updateRanges;if(i.bindBuffer(a,o),u.length===0)i.bufferSubData(a,0,f);else{u.sort((d,p)=>d.start-p.start);let h=0;for(let d=1;d<u.length;d++){let p=u[h],x=u[d];x.start<=p.start+p.count+1?p.count=Math.max(p.count,x.start+x.count-p.start):(++h,u[h]=x)}u.length=h+1;for(let d=0,p=u.length;d<p;d++){let x=u[d];i.bufferSubData(a,x.start*f.BYTES_PER_ELEMENT,f,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function c(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=e.get(o);(!f||f.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let a=e.get(o);if(a===void 0)e.set(o,t(o,l));else if(a.version<o.version){if(a.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(a.buffer,o,l),a.version=o.version}}return{get:s,remove:r,update:c}}var bi=class i extends Lt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,c=t/2,o=Math.floor(n),l=Math.floor(s),a=o+1,f=l+1,u=e/o,h=t/l,d=[],p=[],x=[],g=[];for(let m=0;m<f;m++){let w=m*h-c;for(let A=0;A<a;A++){let v=A*u-r;p.push(v,-w,0),x.push(0,0,1),g.push(A/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<o;w++){let A=w+a*m,v=w+a*(m+1),E=w+1+a*(m+1),y=w+1+a*m;d.push(A,v,y),d.push(v,E,y)}this.setIndex(d),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},O1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k1=`#ifdef USE_ALPHAHASH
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
#endif`,B1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,V1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,W1=`#ifdef USE_AOMAP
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
#endif`,X1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,q1=`#ifdef USE_BATCHING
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
#endif`,Y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,J1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$1=`#ifdef USE_IRIDESCENCE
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
#endif`,K1=`#ifdef USE_BUMPMAP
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ap=`#define PI 3.141592653589793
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
} // validated`,cp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lp=`vec3 transformedNormal = objectNormal;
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
#endif`,fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pp="gl_FragColor = linearToOutputTexel( gl_FragColor );",mp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,yp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_p=`#ifdef USE_ENVMAP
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
#endif`,bp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tp=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ap=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rp=`uniform bool receiveShadow;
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
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Np=`PhysicalMaterial material;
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
#endif`,Fp=`struct PhysicalMaterial {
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
}`,zp=`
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Vp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yp=`#if defined( USE_POINTS_UV )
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,e0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,n0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,i0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o0=`#ifdef USE_NORMALMAP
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
#endif`,a0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,l0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,d0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,p0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,m0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,g0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M0=`float getShadowMask() {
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
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E0=`#ifdef USE_SKINNING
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
#endif`,A0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O0=`uniform sampler2D t2D;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G0=`#include <common>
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
}`,W0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#define DISTANCE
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
}`,q0=`#define DISTANCE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Z0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,$0=`#include <common>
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
}`,K0=`uniform vec3 diffuse;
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
}`,Q0=`#define LAMBERT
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
}`,e2=`#define LAMBERT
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
}`,t2=`#define MATCAP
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
}`,n2=`#define MATCAP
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
}`,i2=`#define NORMAL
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
}`,s2=`#define NORMAL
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
}`,r2=`#define PHONG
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
}`,o2=`#define PHONG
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
}`,a2=`#define STANDARD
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
}`,c2=`#define STANDARD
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
}`,l2=`#define TOON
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
}`,f2=`#define TOON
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
}`,h2=`uniform float size;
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
}`,u2=`uniform vec3 diffuse;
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
}`,d2=`#include <common>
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
}`,p2=`uniform vec3 color;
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
}`,m2=`uniform float rotation;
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
}`,g2=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:O1,alphahash_pars_fragment:k1,alphamap_fragment:B1,alphamap_pars_fragment:V1,alphatest_fragment:H1,alphatest_pars_fragment:G1,aomap_fragment:W1,aomap_pars_fragment:X1,batching_pars_vertex:q1,batching_vertex:Y1,begin_vertex:Z1,beginnormal_vertex:j1,bsdfs:J1,iridescence_fragment:$1,bumpmap_pars_fragment:K1,clipping_planes_fragment:Q1,clipping_planes_pars_fragment:ep,clipping_planes_pars_vertex:tp,clipping_planes_vertex:np,color_fragment:ip,color_pars_fragment:sp,color_pars_vertex:rp,color_vertex:op,common:ap,cube_uv_reflection_fragment:cp,defaultnormal_vertex:lp,displacementmap_pars_vertex:fp,displacementmap_vertex:hp,emissivemap_fragment:up,emissivemap_pars_fragment:dp,colorspace_fragment:pp,colorspace_pars_fragment:mp,envmap_fragment:gp,envmap_common_pars_fragment:xp,envmap_pars_fragment:vp,envmap_pars_vertex:yp,envmap_physical_pars_fragment:Pp,envmap_vertex:_p,fog_vertex:bp,fog_pars_vertex:Mp,fog_fragment:wp,fog_pars_fragment:Sp,gradientmap_pars_fragment:Tp,lightmap_pars_fragment:Ep,lights_lambert_fragment:Ap,lights_lambert_pars_fragment:Cp,lights_pars_begin:Rp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Dp,lights_phong_fragment:Lp,lights_phong_pars_fragment:Up,lights_physical_fragment:Np,lights_physical_pars_fragment:Fp,lights_fragment_begin:zp,lights_fragment_maps:Op,lights_fragment_end:kp,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:Vp,logdepthbuf_pars_vertex:Hp,logdepthbuf_vertex:Gp,map_fragment:Wp,map_pars_fragment:Xp,map_particle_fragment:qp,map_particle_pars_fragment:Yp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:jp,morphinstance_vertex:Jp,morphcolor_vertex:$p,morphnormal_vertex:Kp,morphtarget_pars_vertex:Qp,morphtarget_vertex:e0,normal_fragment_begin:t0,normal_fragment_maps:n0,normal_pars_fragment:i0,normal_pars_vertex:s0,normal_vertex:r0,normalmap_pars_fragment:o0,clearcoat_normal_fragment_begin:a0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:l0,iridescence_pars_fragment:f0,opaque_fragment:h0,packing:u0,premultiplied_alpha_fragment:d0,project_vertex:p0,dithering_fragment:m0,dithering_pars_fragment:g0,roughnessmap_fragment:x0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:_0,shadowmap_vertex:b0,shadowmask_pars_fragment:M0,skinbase_vertex:w0,skinning_pars_vertex:S0,skinning_vertex:T0,skinnormal_vertex:E0,specularmap_fragment:A0,specularmap_pars_fragment:C0,tonemapping_fragment:R0,tonemapping_pars_fragment:P0,transmission_fragment:I0,transmission_pars_fragment:D0,uv_pars_fragment:L0,uv_pars_vertex:U0,uv_vertex:N0,worldpos_vertex:F0,background_vert:z0,background_frag:O0,backgroundCube_vert:k0,backgroundCube_frag:B0,cube_vert:V0,cube_frag:H0,depth_vert:G0,depth_frag:W0,distanceRGBA_vert:X0,distanceRGBA_frag:q0,equirect_vert:Y0,equirect_frag:Z0,linedashed_vert:j0,linedashed_frag:J0,meshbasic_vert:$0,meshbasic_frag:K0,meshlambert_vert:Q0,meshlambert_frag:e2,meshmatcap_vert:t2,meshmatcap_frag:n2,meshnormal_vert:i2,meshnormal_frag:s2,meshphong_vert:r2,meshphong_frag:o2,meshphysical_vert:a2,meshphysical_frag:c2,meshtoon_vert:l2,meshtoon_frag:f2,points_vert:h2,points_frag:u2,shadow_vert:d2,shadow_frag:p2,sprite_vert:m2,sprite_frag:g2},Re={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Pn={basic:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:vn([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:vn([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:vn([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:vn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:vn([Re.points,Re.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:vn([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:vn([Re.common,Re.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:vn([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:vn([Re.sprite,Re.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:vn([Re.common,Re.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:vn([Re.lights,Re.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Pn.physical={uniforms:vn([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Do={r:0,b:0,g:0},ys=new Vt,x2=new St;function v2(i,e,t,n,s,r,c){let o=new Ee(0),l=r===!0?0:1,a,f,u=null,h=0,d=null;function p(w){let A=w.isScene===!0?w.background:null;return A&&A.isTexture&&(A=(w.backgroundBlurriness>0?t:e).get(A)),A}function x(w){let A=!1,v=p(w);v===null?m(o,l):v&&v.isColor&&(m(v,1),A=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,c):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,c),(i.autoClear||A)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,A){let v=p(A);v&&(v.isCubeTexture||v.mapping===xa)?(f===void 0&&(f=new bt(new Es(1,1,1),new nn({name:"BackgroundCubeMaterial",uniforms:cr(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(E,y,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),ys.copy(A.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(x2.makeRotationFromEuler(ys)),f.material.toneMapped=dt.getTransfer(v.colorSpace)!==Mt,(u!==v||h!==v.version||d!==i.toneMapping)&&(f.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),f.layers.enableAll(),w.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(a===void 0&&(a=new bt(new bi(2,2),new nn({name:"BackgroundMaterial",uniforms:cr(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:ts,depthTest:!1,depthWrite:!1,fog:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(a)),a.material.uniforms.t2D.value=v,a.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,a.material.toneMapped=dt.getTransfer(v.colorSpace)!==Mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),a.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||h!==v.version||d!==i.toneMapping)&&(a.material.needsUpdate=!0,u=v,h=v.version,d=i.toneMapping),a.layers.enableAll(),w.unshift(a,a.geometry,a.material,0,0,null))}function m(w,A){w.getRGB(Do,fu(i)),n.buffers.color.setClear(Do.r,Do.g,Do.b,A,c)}return{getClearColor:function(){return o},setClearColor:function(w,A=1){o.set(w),l=A,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,m(o,l)},render:x,addToRenderList:g}}function y2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,c=!1;function o(b,I,O,R,L){let F=!1,z=u(R,O,I);r!==z&&(r=z,a(r.object)),F=d(b,R,O,L),F&&p(b,R,O,L),L!==null&&e.update(L,i.ELEMENT_ARRAY_BUFFER),(F||c)&&(c=!1,v(b,I,O,R),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function l(){return i.createVertexArray()}function a(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function u(b,I,O){let R=O.wireframe===!0,L=n[b.id];L===void 0&&(L={},n[b.id]=L);let F=L[I.id];F===void 0&&(F={},L[I.id]=F);let z=F[R];return z===void 0&&(z=h(l()),F[R]=z),z}function h(b){let I=[],O=[],R=[];for(let L=0;L<t;L++)I[L]=0,O[L]=0,R[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:R,object:b,attributes:{},index:null}}function d(b,I,O,R){let L=r.attributes,F=I.attributes,z=0,B=O.getAttributes();for(let N in B)if(B[N].location>=0){let M=L[N],U=F[N];if(U===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(U=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(U=b.instanceColor)),M===void 0||M.attribute!==U||U&&M.data!==U.data)return!0;z++}return r.attributesNum!==z||r.index!==R}function p(b,I,O,R){let L={},F=I.attributes,z=0,B=O.getAttributes();for(let N in B)if(B[N].location>=0){let M=F[N];M===void 0&&(N==="instanceMatrix"&&b.instanceMatrix&&(M=b.instanceMatrix),N==="instanceColor"&&b.instanceColor&&(M=b.instanceColor));let U={};U.attribute=M,M&&M.data&&(U.data=M.data),L[N]=U,z++}r.attributes=L,r.attributesNum=z,r.index=R}function x(){let b=r.newAttributes;for(let I=0,O=b.length;I<O;I++)b[I]=0}function g(b){m(b,0)}function m(b,I){let O=r.newAttributes,R=r.enabledAttributes,L=r.attributeDivisors;O[b]=1,R[b]===0&&(i.enableVertexAttribArray(b),R[b]=1),L[b]!==I&&(i.vertexAttribDivisor(b,I),L[b]=I)}function w(){let b=r.newAttributes,I=r.enabledAttributes;for(let O=0,R=I.length;O<R;O++)I[O]!==b[O]&&(i.disableVertexAttribArray(O),I[O]=0)}function A(b,I,O,R,L,F,z){z===!0?i.vertexAttribIPointer(b,I,O,L,F):i.vertexAttribPointer(b,I,O,R,L,F)}function v(b,I,O,R){x();let L=R.attributes,F=O.getAttributes(),z=I.defaultAttributeValues;for(let B in F){let N=F[B];if(N.location>=0){let D=L[B];if(D===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(D=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(D=b.instanceColor)),D!==void 0){let M=D.normalized,U=D.itemSize,P=e.get(D);if(P===void 0)continue;let k=P.buffer,C=P.type,V=P.bytesPerElement,W=C===i.INT||C===i.UNSIGNED_INT||D.gpuType===Xl;if(D.isInterleavedBufferAttribute){let j=D.data,K=j.stride,ee=D.offset;if(j.isInstancedInterleavedBuffer){for(let H=0;H<N.locationSize;H++)m(N.location+H,j.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let H=0;H<N.locationSize;H++)g(N.location+H);i.bindBuffer(i.ARRAY_BUFFER,k);for(let H=0;H<N.locationSize;H++)A(N.location+H,U/N.locationSize,C,M,K*V,(ee+U/N.locationSize*H)*V,W)}else{if(D.isInstancedBufferAttribute){for(let j=0;j<N.locationSize;j++)m(N.location+j,D.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=D.meshPerAttribute*D.count)}else for(let j=0;j<N.locationSize;j++)g(N.location+j);i.bindBuffer(i.ARRAY_BUFFER,k);for(let j=0;j<N.locationSize;j++)A(N.location+j,U/N.locationSize,C,M,U*V,U/N.locationSize*j*V,W)}}else if(z!==void 0){let M=z[B];if(M!==void 0)switch(M.length){case 2:i.vertexAttrib2fv(N.location,M);break;case 3:i.vertexAttrib3fv(N.location,M);break;case 4:i.vertexAttrib4fv(N.location,M);break;default:i.vertexAttrib1fv(N.location,M)}}}}w()}function E(){T();for(let b in n){let I=n[b];for(let O in I){let R=I[O];for(let L in R)f(R[L].object),delete R[L];delete I[O]}delete n[b]}}function y(b){if(n[b.id]===void 0)return;let I=n[b.id];for(let O in I){let R=I[O];for(let L in R)f(R[L].object),delete R[L];delete I[O]}delete n[b.id]}function S(b){for(let I in n){let O=n[I];if(O[b.id]===void 0)continue;let R=O[b.id];for(let L in R)f(R[L].object),delete R[L];delete O[b.id]}}function T(){_(),c=!0,r!==s&&(r=s,a(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:_,dispose:E,releaseStatesOfGeometry:y,releaseStatesOfProgram:S,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function _2(i,e,t){let n;function s(a){n=a}function r(a,f){i.drawArrays(n,a,f),t.update(f,n,1)}function c(a,f,u){u!==0&&(i.drawArraysInstanced(n,a,f,u),t.update(f,n,u))}function o(a,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,f,0,u);let d=0;for(let p=0;p<u;p++)d+=f[p];t.update(d,n,1)}function l(a,f,u,h){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<a.length;p++)c(a[p],f[p],h[p]);else{d.multiDrawArraysInstancedWEBGL(n,a,0,f,0,h,0,u);let p=0;for(let x=0;x<u;x++)p+=f[x]*h[x];t.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=c,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function b2(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(S){return!(S!==ci&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let T=S===$r&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==zi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==yi&&!T)}function l(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",f=l(a);f!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",f,"instead."),a=f);let u=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=p>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:c,textureTypeReadable:o,precision:a,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:d,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:v,vertexTextures:E,maxSamples:y}}function M2(i){let e=this,t=null,n=0,s=!1,r=!1,c=new Ui,o=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||n!==0||s;return s=h,n=u.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){t=f(u,h,0)},this.setState=function(u,h,d){let p=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,m=i.get(u);if(!s||p===null||p.length===0||r&&!g)r?f(null):a();else{let w=r?0:n,A=w*4,v=m.clippingState||null;l.value=v,v=f(p,h,A,d);for(let E=0;E!==A;++E)v[E]=t[E];m.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function a(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function f(u,h,d,p){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=d+x*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,v=d;A!==x;++A,v+=4)c.copy(u[A]).applyMatrix4(w,o),c.normal.toArray(g,v),g[v+3]=c.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function w2(i){let e=new WeakMap;function t(c,o){return o===Uc?c.mapping=ir:o===Nc&&(c.mapping=sr),c}function n(c){if(c&&c.isTexture){let o=c.mapping;if(o===Uc||o===Nc)if(e.has(c)){let l=e.get(c).texture;return t(l,c.mapping)}else{let l=c.image;if(l&&l.height>0){let a=new ml(l.height);return a.fromEquirectangularTexture(i,c),e.set(c,a),c.addEventListener("dispose",s),t(a.texture,c.mapping)}else return null}}return c}function s(c){let o=c.target;o.removeEventListener("dispose",s);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var na=class extends is{constructor(e=-1,t=1,n=1,s=-1,r=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,c=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let a=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=a*this.view.offsetX,c=r+a*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,c,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$s=4,mh=[.125,.215,.35,.446,.526,.582],Ss=20,gc=new na,gh=new Ee,xc=null,vc=0,yc=0,_c=!1,bs=(1+Math.sqrt(5))/2,js=1/bs,xh=[new Q(-bs,js,0),new Q(bs,js,0),new Q(-js,0,bs),new Q(js,0,bs),new Q(0,bs,-js),new Q(0,bs,js),new Q(-1,1,-1),new Q(1,1,-1),new Q(-1,1,1),new Q(1,1,1)],ia=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){xc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(xc,vc,yc),this._renderer.xr.enabled=_c,e.scissorTest=!1,Lo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ir||e.mapping===sr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),xc=this._renderer.getRenderTarget(),vc=this._renderer.getActiveCubeFace(),yc=this._renderer.getActiveMipmapLevel(),_c=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:$r,format:ci,colorSpace:ur,depthBuffer:!1},s=vh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S2(r)),this._blurMaterial=T2(r,e,t)}return s}_compileMaterial(e){let t=new bt(this._lodPlanes[0],e);this._renderer.compile(t,gc)}_sceneToCubeUV(e,t,n,s){let o=new un(90,1,t,n),l=[1,-1,1,1,1,1],a=[1,1,1,-1,-1,-1],f=this._renderer,u=f.autoClear,h=f.toneMapping;f.getClearColor(gh),f.toneMapping=es,f.autoClear=!1;let d=new Ko({name:"PMREM.Background",side:dn,depthWrite:!1,depthTest:!1}),p=new bt(new Es,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(gh),x=!0);for(let m=0;m<6;m++){let w=m%3;w===0?(o.up.set(0,l[m],0),o.lookAt(a[m],0,0)):w===1?(o.up.set(0,0,l[m]),o.lookAt(0,a[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,a[m]));let A=this._cubeSize;Lo(s,w*A,m>2?A:0,A,A),f.setRenderTarget(s),x&&f.render(p,o),f.render(e,o)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=h,f.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===ir||e.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yh());let r=s?this._cubemapMaterial:this._equirectMaterial,c=new bt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let l=this._cubeSize;Lo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(c,gc)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let c=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=xh[(s-r-1)%xh.length];this._blur(e,r-1,r,c,o)}t.autoClear=n}_blur(e,t,n,s,r){let c=this._pingPongRenderTarget;this._halfBlur(e,c,t,n,s,"latitudinal",r),this._halfBlur(c,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,c,o){let l=this._renderer,a=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new bt(this._lodPlanes[s],a),h=a.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ss-1),x=r/p,g=isFinite(r)?1+Math.floor(f*x):Ss;g>Ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ss}`);let m=[],w=0;for(let S=0;S<Ss;++S){let T=S/x,_=Math.exp(-T*T/2);m.push(_),S===0?w+=_:S<g&&(w+=2*_)}for(let S=0;S<m.length;S++)m[S]=m[S]/w;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=m,h.latitudinal.value=c==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:A}=this;h.dTheta.value=p,h.mipInt.value=A-n;let v=this._sizeLods[s],E=3*v*(s>A-$s?s-A+$s:0),y=4*(this._cubeSize-v);Lo(t,E,y,3*v,2*v),l.setRenderTarget(t),l.render(u,gc)}};function S2(i){let e=[],t=[],n=[],s=i,r=i-$s+1+mh.length;for(let c=0;c<r;c++){let o=Math.pow(2,s);t.push(o);let l=1/o;c>i-$s?l=mh[c-i+$s-1]:c===0&&(l=0),n.push(l);let a=1/(o-2),f=-a,u=1+a,h=[f,f,u,f,u,u,f,f,u,u,f,u],d=6,p=6,x=3,g=2,m=1,w=new Float32Array(x*p*d),A=new Float32Array(g*p*d),v=new Float32Array(m*p*d);for(let y=0;y<d;y++){let S=y%3*2/3-1,T=y>2?0:-1,_=[S,T,0,S+2/3,T,0,S+2/3,T+1,0,S,T,0,S+2/3,T+1,0,S,T+1,0];w.set(_,x*p*y),A.set(h,g*p*y);let b=[y,y,y,y,y,y];v.set(b,m*p*y)}let E=new Lt;E.setAttribute("position",new Bt(w,x)),E.setAttribute("uv",new Bt(A,g)),E.setAttribute("faceIndex",new Bt(v,m)),e.push(E),s>$s&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function vh(i,e,t){let n=new Hn(i,e,t);return n.texture.mapping=xa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function T2(i,e,t){let n=new Float32Array(Ss),s=new Q(0,1,0);return new nn({name:"SphericalGaussianBlur",defines:{n:Ss,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function yh(){return new nn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ql(),fragmentShader:`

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
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function _h(){return new nn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ql(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Qi,depthTest:!1,depthWrite:!1})}function Ql(){return`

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
	`}function E2(i){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let l=o.mapping,a=l===Uc||l===Nc,f=l===ir||l===sr;if(a||f){let u=e.get(o),h=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new ia(i)),u=a?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return a&&d&&d.height>0||f&&d&&s(d)?(t===null&&(t=new ia(i)),u=a?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,a=6;for(let f=0;f<a;f++)o[f]!==void 0&&l++;return l===a}function r(o){let l=o.target;l.removeEventListener("dispose",r);let a=e.get(l);a!==void 0&&(e.delete(l),a.dispose())}function c(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:c}}function A2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&kr("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function C2(i,e,t,n){let s={},r=new WeakMap;function c(u){let h=u.target;h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);for(let p in h.morphAttributes){let x=h.morphAttributes[p];for(let g=0,m=x.length;g<m;g++)e.remove(x[g])}h.removeEventListener("dispose",c),delete s[h.id];let d=r.get(h);d&&(e.remove(d),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return s[h.id]===!0||(h.addEventListener("dispose",c),s[h.id]=!0,t.memory.geometries++),h}function l(u){let h=u.attributes;for(let p in h)e.update(h[p],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let p in d){let x=d[p];for(let g=0,m=x.length;g<m;g++)e.update(x[g],i.ARRAY_BUFFER)}}function a(u){let h=[],d=u.index,p=u.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let A=0,v=w.length;A<v;A+=3){let E=w[A+0],y=w[A+1],S=w[A+2];h.push(E,y,y,S,S,E)}}else if(p!==void 0){let w=p.array;x=p.version;for(let A=0,v=w.length/3-1;A<v;A+=3){let E=A+0,y=A+1,S=A+2;h.push(E,y,y,S,S,E)}}else return;let g=new(cu(h)?ea:Qo)(h,1);g.version=x;let m=r.get(u);m&&e.remove(m),r.set(u,g)}function f(u){let h=r.get(u);if(h){let d=u.index;d!==null&&h.version<d.version&&a(u)}else a(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:f}}function R2(i,e,t){let n;function s(h){n=h}let r,c;function o(h){r=h.type,c=h.bytesPerElement}function l(h,d){i.drawElements(n,d,r,h*c),t.update(d,n,1)}function a(h,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,h*c,p),t.update(d,n,p))}function f(h,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,h,0,p);let g=0;for(let m=0;m<p;m++)g+=d[m];t.update(g,n,1)}function u(h,d,p,x){if(p===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<h.length;m++)a(h[m]/c,d[m],x[m]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,h,0,x,0,p);let m=0;for(let w=0;w<p;w++)m+=d[w]*x[w];t.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=a,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function P2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,c,o){switch(t.calls++,c){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function I2(i,e,t){let n=new WeakMap,s=new wt;function r(c,o,l){let a=c.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==u){let _=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",_)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],A=0;d===!0&&(A=1),p===!0&&(A=2),x===!0&&(A=3);let v=o.attributes.position.count*A,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let y=new Float32Array(v*E*4*u),S=new ar(y,v,E,u);S.type=yi,S.needsUpdate=!0;let T=A*4;for(let b=0;b<u;b++){let I=g[b],O=m[b],R=w[b],L=v*E*4*b;for(let F=0;F<I.count;F++){let z=F*T;d===!0&&(s.fromBufferAttribute(I,F),y[L+z+0]=s.x,y[L+z+1]=s.y,y[L+z+2]=s.z,y[L+z+3]=0),p===!0&&(s.fromBufferAttribute(O,F),y[L+z+4]=s.x,y[L+z+5]=s.y,y[L+z+6]=s.z,y[L+z+7]=0),x===!0&&(s.fromBufferAttribute(R,F),y[L+z+8]=s.x,y[L+z+9]=s.y,y[L+z+10]=s.z,y[L+z+11]=R.itemSize===4?s.w:1)}}h={count:u,texture:S,size:new Je(v,E)},n.set(o,h),o.addEventListener("dispose",_)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let d=0;for(let x=0;x<a.length;x++)d+=a[x];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",a)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function D2(i,e,t,n){let s=new WeakMap;function r(l){let a=n.render.frame,f=l.geometry,u=e.get(l,f);if(s.get(u)!==a&&(e.update(u),s.set(u,a)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==a&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,a))),l.isSkinnedMesh){let h=l.skeleton;s.get(h)!==a&&(h.update(),s.set(h,a))}return u}function c(){s=new WeakMap}function o(l){let a=l.target;a.removeEventListener("dispose",o),t.remove(a.instanceMatrix),a.instanceColor!==null&&t.remove(a.instanceColor)}return{update:r,dispose:c}}var ss=class extends pn{constructor(e,t,n,s,r,c,o,l,a,f=Qs){if(f!==Qs&&f!==or)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Qs&&(n=li),n===void 0&&f===or&&(n=rr),super(null,s,r,c,o,l,f,n,a),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Vn,this.minFilter=l!==void 0?l:Vn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},uu=new pn,bh=new ss(1,1),du=new ar,pu=new dl,mu=new ta,Mh=[],wh=[],Sh=new Float32Array(16),Th=new Float32Array(9),Eh=new Float32Array(4);function dr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),e!==0){n.toArray(r,0);for(let c=1,o=0;c!==e;++c)o+=t,i[c].toArray(r,o)}return r}function Jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function $t(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ya(i,e){let t=wh[e];t===void 0&&(t=new Int32Array(e),wh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2fv(this.addr,e),$t(t,e)}}function N2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Jt(t,e))return;i.uniform3fv(this.addr,e),$t(t,e)}}function F2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4fv(this.addr,e),$t(t,e)}}function z2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Eh.set(n),i.uniformMatrix2fv(this.addr,!1,Eh),$t(t,n)}}function O2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),$t(t,n)}}function k2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),$t(t,e)}else{if(Jt(t,n))return;Sh.set(n),i.uniformMatrix4fv(this.addr,!1,Sh),$t(t,n)}}function B2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2iv(this.addr,e),$t(t,e)}}function H2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3iv(this.addr,e),$t(t,e)}}function G2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4iv(this.addr,e),$t(t,e)}}function W2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Jt(t,e))return;i.uniform2uiv(this.addr,e),$t(t,e)}}function q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Jt(t,e))return;i.uniform3uiv(this.addr,e),$t(t,e)}}function Y2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Jt(t,e))return;i.uniform4uiv(this.addr,e),$t(t,e)}}function Z2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(bh.compareFunction=au,r=bh):r=uu,t.setTexture2D(e||r,s)}function j2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||pu,s)}function J2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||mu,s)}function $2(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||du,s)}function K2(i){switch(i){case 5126:return L2;case 35664:return U2;case 35665:return N2;case 35666:return F2;case 35674:return z2;case 35675:return O2;case 35676:return k2;case 5124:case 35670:return B2;case 35667:case 35671:return V2;case 35668:case 35672:return H2;case 35669:case 35673:return G2;case 5125:return W2;case 36294:return X2;case 36295:return q2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return Z2;case 35679:case 36299:case 36307:return j2;case 35680:case 36300:case 36308:case 36293:return J2;case 36289:case 36303:case 36311:case 36292:return $2}}function Q2(i,e){i.uniform1fv(this.addr,e)}function em(i,e){let t=dr(e,this.size,2);i.uniform2fv(this.addr,t)}function tm(i,e){let t=dr(e,this.size,3);i.uniform3fv(this.addr,t)}function nm(i,e){let t=dr(e,this.size,4);i.uniform4fv(this.addr,t)}function im(i,e){let t=dr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sm(i,e){let t=dr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rm(i,e){let t=dr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function om(i,e){i.uniform1iv(this.addr,e)}function am(i,e){i.uniform2iv(this.addr,e)}function cm(i,e){i.uniform3iv(this.addr,e)}function lm(i,e){i.uniform4iv(this.addr,e)}function fm(i,e){i.uniform1uiv(this.addr,e)}function hm(i,e){i.uniform2uiv(this.addr,e)}function um(i,e){i.uniform3uiv(this.addr,e)}function dm(i,e){i.uniform4uiv(this.addr,e)}function pm(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let c=0;c!==s;++c)t.setTexture2D(e[c]||uu,r[c])}function mm(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let c=0;c!==s;++c)t.setTexture3D(e[c]||pu,r[c])}function gm(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let c=0;c!==s;++c)t.setTextureCube(e[c]||mu,r[c])}function xm(i,e,t){let n=this.cache,s=e.length,r=ya(t,s);Jt(n,r)||(i.uniform1iv(this.addr,r),$t(n,r));for(let c=0;c!==s;++c)t.setTexture2DArray(e[c]||du,r[c])}function vm(i){switch(i){case 5126:return Q2;case 35664:return em;case 35665:return tm;case 35666:return nm;case 35674:return im;case 35675:return sm;case 35676:return rm;case 5124:case 35670:return om;case 35667:case 35671:return am;case 35668:case 35672:return cm;case 35669:case 35673:return lm;case 5125:return fm;case 36294:return hm;case 36295:return um;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return pm;case 35679:case 36299:case 36307:return mm;case 35680:case 36300:case 36308:case 36293:return gm;case 36289:case 36303:case 36311:case 36292:return xm}}var gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K2(t.type)}},xl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vm(t.type)}},vl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,c=s.length;r!==c;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},bc=/(\w+)(\])?(\[|\.)?/g;function Ah(i,e){i.seq.push(e),i.map[e.id]=e}function ym(i,e,t){let n=i.name,s=n.length;for(bc.lastIndex=0;;){let r=bc.exec(n),c=bc.lastIndex,o=r[1],l=r[2]==="]",a=r[3];if(l&&(o=o|0),a===void 0||a==="["&&c+2===s){Ah(t,a===void 0?new gl(o,i,e):new xl(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new vl(o),Ah(t,u)),t=u}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),c=e.getUniformLocation(t,r.name);ym(r,c,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,c=t.length;r!==c;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let c=e[s];c.id in t&&n.push(c)}return n}};function Ch(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _m=37297,bm=0;function Mm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let c=s;c<r;c++){let o=c+1;n.push(`${o===e?">":" "} ${o}: ${t[c]}`)}return n.join(`
`)}var Rh=new nt;function wm(i){dt._getMatrix(Rh,dt.workingColorSpace,i);let e=`mat3( ${Rh.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case va:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ph(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let c=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Mm(i.getShaderSource(e),c)}else return s}function Sm(i,e){let t=wm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tm(i,e){let t;switch(e){case Jd:t="Linear";break;case $d:t="Reinhard";break;case Kd:t="Cineon";break;case Qd:t="ACESFilmic";break;case t1:t="AgX";break;case n1:t="Neutral";break;case e1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uo=new Q;function Em(){dt.getLuminanceCoefficients(Uo);let i=Uo.x.toFixed(4),e=Uo.y.toFixed(4),t=Uo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Am(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function Cm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),c=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[c]={type:r.type,location:i.getAttribLocation(e,c),locationSize:o}}return t}function Br(i){return i!==""}function Ih(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Dh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Pm=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(i){return i.replace(Pm,Dm)}var Im=new Map;function Dm(i,e){let t=Ke[e];if(t===void 0){let n=Im.get(e);if(n!==void 0)t=Ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yl(t)}var Lm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(Lm,Um)}function Um(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Nm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ga?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Gl?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Li&&(e="SHADOWMAP_TYPE_VSM"),e}function Fm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ir:case sr:e="ENVMAP_TYPE_CUBE";break;case xa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function zm(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case sr:e="ENVMAP_MODE_REFRACTION";break}return e}function Om(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Wl:e="ENVMAP_BLENDING_MULTIPLY";break;case Zd:e="ENVMAP_BLENDING_MIX";break;case jd:e="ENVMAP_BLENDING_ADD";break}return e}function km(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Bm(i,e,t,n){let s=i.getContext(),r=t.defines,c=t.vertexShader,o=t.fragmentShader,l=Nm(t),a=Fm(t),f=zm(t),u=Om(t),h=km(t),d=Am(t),p=Cm(r),x=s.createProgram(),g,m,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Br).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Br).join(`
`),m.length>0&&(m+=`
`)):(g=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),m=[Uh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+a:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==es?"#define TONE_MAPPING":"",t.toneMapping!==es?Ke.tonemapping_pars_fragment:"",t.toneMapping!==es?Tm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,Sm("linearToOutputTexel",t.outputColorSpace),Em(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Br).join(`
`)),c=yl(c),c=Ih(c,t),c=Dh(c,t),o=yl(o),o=Ih(o,t),o=Dh(o,t),c=Lh(c),o=Lh(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===Zf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let A=w+g+c,v=w+m+o,E=Ch(s,s.VERTEX_SHADER,A),y=Ch(s,s.FRAGMENT_SHADER,v);s.attachShader(x,E),s.attachShader(x,y),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function S(I){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(x).trim(),R=s.getShaderInfoLog(E).trim(),L=s.getShaderInfoLog(y).trim(),F=!0,z=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,y);else{let B=Ph(s,E,"vertex"),N=Ph(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+O+`
`+B+`
`+N)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(R===""||L==="")&&(z=!1);z&&(I.diagnostics={runnable:F,programLog:O,vertexShader:{log:R,prefix:g},fragmentShader:{log:L,prefix:m}})}s.deleteShader(E),s.deleteShader(y),T=new tr(s,x),_=Rm(s,x)}let T;this.getUniforms=function(){return T===void 0&&S(this),T};let _;this.getAttributes=function(){return _===void 0&&S(this),_};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,_m)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=y,this}var Vm=0,_l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),c=this._getShaderCacheForMaterial(e);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(r)===!1&&(c.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bl(e),t.set(e,n)),n}},bl=class{constructor(e){this.id=Vm++,this.code=e,this.usedTimes=0}};function Hm(i,e,t,n,s,r,c){let o=new $o,l=new _l,a=new Set,f=[],u=s.logarithmicDepthBuffer,h=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return a.add(_),_===0?"uv":`uv${_}`}function g(_,b,I,O,R){let L=O.fog,F=R.geometry,z=_.isMeshStandardMaterial?O.environment:null,B=(_.isMeshStandardMaterial?t:e).get(_.envMap||z),N=B&&B.mapping===xa?B.image.height:null,D=p[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let M=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,U=M!==void 0?M.length:0,P=0;F.morphAttributes.position!==void 0&&(P=1),F.morphAttributes.normal!==void 0&&(P=2),F.morphAttributes.color!==void 0&&(P=3);let k,C,V,W;if(D){let Me=Pn[D];k=Me.vertexShader,C=Me.fragmentShader}else k=_.vertexShader,C=_.fragmentShader,l.update(_),V=l.getVertexShaderID(_),W=l.getFragmentShaderID(_);let j=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),ee=R.isInstancedMesh===!0,H=R.isBatchedMesh===!0,J=!!_.map,te=!!_.matcap,fe=!!B,Y=!!_.aoMap,ae=!!_.lightMap,le=!!_.bumpMap,ve=!!_.normalMap,me=!!_.displacementMap,we=!!_.emissiveMap,de=!!_.metalnessMap,Z=!!_.roughnessMap,G=_.anisotropy>0,re=_.clearcoat>0,xe=_.dispersion>0,ye=_.iridescence>0,ge=_.sheen>0,Ne=_.transmission>0,Ae=G&&!!_.anisotropyMap,Le=re&&!!_.clearcoatMap,at=re&&!!_.clearcoatNormalMap,be=re&&!!_.clearcoatRoughnessMap,Ue=ye&&!!_.iridescenceMap,ke=ye&&!!_.iridescenceThicknessMap,We=ge&&!!_.sheenColorMap,Ie=ge&&!!_.sheenRoughnessMap,qe=!!_.specularMap,je=!!_.specularColorMap,mt=!!_.specularIntensityMap,ie=Ne&&!!_.transmissionMap,Ce=Ne&&!!_.thicknessMap,X=!!_.gradientMap,$=!!_.alphaMap,ne=_.alphaTest>0,ce=!!_.alphaHash,_e=!!_.extensions,Pe=es;_.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let Xe={shaderID:D,shaderType:_.type,shaderName:_.name,vertexShader:k,fragmentShader:C,defines:_.defines,customVertexShaderID:V,customFragmentShaderID:W,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:H,batchingColor:H&&R._colorsTexture!==null,instancing:ee,instancingColor:ee&&R.instanceColor!==null,instancingMorph:ee&&R.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ur,alphaToCoverage:!!_.alphaToCoverage,map:J,matcap:te,envMap:fe,envMapMode:fe&&B.mapping,envMapCubeUVHeight:N,aoMap:Y,lightMap:ae,bumpMap:le,normalMap:ve,displacementMap:h&&me,emissiveMap:we,normalMapObjectSpace:ve&&_.normalMapType===o1,normalMapTangentSpace:ve&&_.normalMapType===Kl,metalnessMap:de,roughnessMap:Z,anisotropy:G,anisotropyMap:Ae,clearcoat:re,clearcoatMap:Le,clearcoatNormalMap:at,clearcoatRoughnessMap:be,dispersion:xe,iridescence:ye,iridescenceMap:Ue,iridescenceThicknessMap:ke,sheen:ge,sheenColorMap:We,sheenRoughnessMap:Ie,specularMap:qe,specularColorMap:je,specularIntensityMap:mt,transmission:Ne,transmissionMap:ie,thicknessMap:Ce,gradientMap:X,opaque:_.transparent===!1&&_.blending===Ks&&_.alphaToCoverage===!1,alphaMap:$,alphaTest:ne,alphaHash:ce,combine:_.combine,mapUv:J&&x(_.map.channel),aoMapUv:Y&&x(_.aoMap.channel),lightMapUv:ae&&x(_.lightMap.channel),bumpMapUv:le&&x(_.bumpMap.channel),normalMapUv:ve&&x(_.normalMap.channel),displacementMapUv:me&&x(_.displacementMap.channel),emissiveMapUv:we&&x(_.emissiveMap.channel),metalnessMapUv:de&&x(_.metalnessMap.channel),roughnessMapUv:Z&&x(_.roughnessMap.channel),anisotropyMapUv:Ae&&x(_.anisotropyMap.channel),clearcoatMapUv:Le&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:at&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Ue&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:ke&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&x(_.sheenRoughnessMap.channel),specularMapUv:qe&&x(_.specularMap.channel),specularColorMapUv:je&&x(_.specularColorMap.channel),specularIntensityMapUv:mt&&x(_.specularIntensityMap.channel),transmissionMapUv:ie&&x(_.transmissionMap.channel),thicknessMapUv:Ce&&x(_.thicknessMap.channel),alphaMapUv:$&&x(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ve||G),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!F.attributes.uv&&(J||$),fog:!!L,useFog:_.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:K,skinning:R.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:P,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:J&&_.map.isVideoTexture===!0&&dt.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:we&&_.emissiveMap.isVideoTexture===!0&&dt.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===In,flipSided:_.side===dn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:_e&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&_.extensions.multiDraw===!0||H)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Xe.vertexUv1s=a.has(1),Xe.vertexUv2s=a.has(2),Xe.vertexUv3s=a.has(3),a.clear(),Xe}function m(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let I in _.defines)b.push(I),b.push(_.defines[I]);return _.isRawShaderMaterial===!1&&(w(b,_),A(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function w(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function A(_,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),_.push(o.mask)}function v(_){let b=p[_.type],I;if(b){let O=Pn[b];I=D1.clone(O.uniforms)}else I=_.uniforms;return I}function E(_,b){let I;for(let O=0,R=f.length;O<R;O++){let L=f[O];if(L.cacheKey===b){I=L,++I.usedTimes;break}}return I===void 0&&(I=new Bm(i,b,_,r),f.push(I)),I}function y(_){if(--_.usedTimes===0){let b=f.indexOf(_);f[b]=f[f.length-1],f.pop(),_.destroy()}}function S(_){l.remove(_)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:m,getUniforms:v,acquireProgram:E,releaseProgram:y,releaseShaderCache:S,programs:f,dispose:T}}function Gm(){let i=new WeakMap;function e(c){return i.has(c)}function t(c){let o=i.get(c);return o===void 0&&(o={},i.set(c,o)),o}function n(c){i.delete(c)}function s(c,o,l){i.get(c)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Wm(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Nh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function c(u,h,d,p,x,g){let m=i[e];return m===void 0?(m={id:u.id,object:u,geometry:h,material:d,groupOrder:p,renderOrder:u.renderOrder,z:x,group:g},i[e]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=d,m.groupOrder=p,m.renderOrder=u.renderOrder,m.z=x,m.group=g),e++,m}function o(u,h,d,p,x,g){let m=c(u,h,d,p,x,g);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):t.push(m)}function l(u,h,d,p,x,g){let m=c(u,h,d,p,x,g);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):t.unshift(m)}function a(u,h){t.length>1&&t.sort(u||Wm),n.length>1&&n.sort(h||Nh),s.length>1&&s.sort(h||Nh)}function f(){for(let u=e,h=i.length;u<h;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:f,sort:a}}function Xm(){let i=new WeakMap;function e(n,s){let r=i.get(n),c;return r===void 0?(c=new Fh,i.set(n,[c])):s>=r.length?(c=new Fh,r.push(c)):c=r[s],c}function t(){i=new WeakMap}return{get:e,dispose:t}}function qm(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new Q,color:new Ee};break;case"SpotLight":t={position:new Q,direction:new Q,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Q,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Q,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":t={color:new Ee,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[e.id]=t,t}}}function Ym(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zm=0;function jm(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Jm(i){let e=new qm,t=Ym(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new Q);let s=new Q,r=new St,c=new St;function o(a){let f=0,u=0,h=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let d=0,p=0,x=0,g=0,m=0,w=0,A=0,v=0,E=0,y=0,S=0;a.sort(jm);for(let _=0,b=a.length;_<b;_++){let I=a[_],O=I.color,R=I.intensity,L=I.distance,F=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)f+=O.r*R,u+=O.g*R,h+=O.b*R;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],R);S++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let B=I.shadow,N=t.get(I);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=I.shadow.matrix,w++}n.directional[d]=z,d++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(O).multiplyScalar(R),z.distance=L,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[x]=z;let B=I.shadow;if(I.map&&(n.spotLightMap[E]=I.map,E++,B.updateMatrices(I),I.castShadow&&y++),n.spotLightMatrix[x]=B.matrix,I.castShadow){let N=t.get(I);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,n.spotShadow[x]=N,n.spotShadowMap[x]=F,v++}x++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(O).multiplyScalar(R),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=z,g++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let B=I.shadow,N=t.get(I);N.shadowIntensity=B.intensity,N.shadowBias=B.bias,N.shadowNormalBias=B.normalBias,N.shadowRadius=B.radius,N.shadowMapSize=B.mapSize,N.shadowCameraNear=B.camera.near,N.shadowCameraFar=B.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=F,n.pointShadowMatrix[p]=I.shadow.matrix,A++}n.point[p]=z,p++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(R),z.groundColor.copy(I.groundColor).multiplyScalar(R),n.hemi[m]=z,m++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Re.LTC_FLOAT_1,n.rectAreaLTC2=Re.LTC_FLOAT_2):(n.rectAreaLTC1=Re.LTC_HALF_1,n.rectAreaLTC2=Re.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=u,n.ambient[2]=h;let T=n.hash;(T.directionalLength!==d||T.pointLength!==p||T.spotLength!==x||T.rectAreaLength!==g||T.hemiLength!==m||T.numDirectionalShadows!==w||T.numPointShadows!==A||T.numSpotShadows!==v||T.numSpotMaps!==E||T.numLightProbes!==S)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=g,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.pointShadow.length=A,n.pointShadowMap.length=A,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=w,n.pointShadowMatrix.length=A,n.spotLightMatrix.length=v+E-y,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=S,T.directionalLength=d,T.pointLength=p,T.spotLength=x,T.rectAreaLength=g,T.hemiLength=m,T.numDirectionalShadows=w,T.numPointShadows=A,T.numSpotShadows=v,T.numSpotMaps=E,T.numLightProbes=S,n.version=Zm++)}function l(a,f){let u=0,h=0,d=0,p=0,x=0,g=f.matrixWorldInverse;for(let m=0,w=a.length;m<w;m++){let A=a[m];if(A.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(A.isSpotLight){let v=n.spot[d];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(A.isRectAreaLight){let v=n.rectArea[p];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(g),c.identity(),r.copy(A.matrixWorld),r.premultiply(g),c.extractRotation(r),v.halfWidth.set(A.width*.5,0,0),v.halfHeight.set(0,A.height*.5,0),v.halfWidth.applyMatrix4(c),v.halfHeight.applyMatrix4(c),p++}else if(A.isPointLight){let v=n.point[h];v.position.setFromMatrixPosition(A.matrixWorld),v.position.applyMatrix4(g),h++}else if(A.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(A.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:n}}function zh(i){let e=new Jm(i),t=[],n=[];function s(f){a.camera=f,t.length=0,n.length=0}function r(f){t.push(f)}function c(f){n.push(f)}function o(){e.setup(t)}function l(f){e.setupView(t,f)}let a={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:a,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:c}}function $m(i){let e=new WeakMap;function t(s,r=0){let c=e.get(s),o;return c===void 0?(o=new zh(i),e.set(s,[o])):r>=c.length?(o=new zh(i),c.push(o)):o=c[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Ml=class extends _i{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=s1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends _i{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Km=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qm=`uniform sampler2D shadow_pass;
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
}`;function e3(i,e,t){let n=new Wr,s=new Je,r=new Je,c=new wt,o=new Ml({depthPacking:r1}),l=new wl,a={},f=t.maxTextureSize,u={[ts]:dn,[dn]:ts,[In]:In},h=new nn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:Km,fragmentShader:Qm}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let p=new Lt;p.setAttribute("position",new Bt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new bt(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ga;let m=this.type;this.render=function(y,S,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||y.length===0)return;let _=i.getRenderTarget(),b=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Qi),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let R=m!==Li&&this.type===Li,L=m===Li&&this.type!==Li;for(let F=0,z=y.length;F<z;F++){let B=y[F],N=B.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let D=N.getFrameExtents();if(s.multiply(D),r.copy(N.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/D.x),s.x=r.x*D.x,N.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/D.y),s.y=r.y*D.y,N.mapSize.y=r.y)),N.map===null||R===!0||L===!0){let U=this.type!==Li?{minFilter:Vn,magFilter:Vn}:{};N.map!==null&&N.map.dispose(),N.map=new Hn(s.x,s.y,U),N.map.texture.name=B.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let M=N.getViewportCount();for(let U=0;U<M;U++){let P=N.getViewport(U);c.set(r.x*P.x,r.y*P.y,r.x*P.z,r.y*P.w),O.viewport(c),N.updateMatrices(B,U),n=N.getFrustum(),v(S,T,N.camera,B,this.type)}N.isPointLightShadow!==!0&&this.type===Li&&w(N,T),N.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(_,b,I)};function w(y,S){let T=e.update(x);h.defines.VSM_SAMPLES!==y.blurSamples&&(h.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Hn(s.x,s.y)),h.uniforms.shadow_pass.value=y.map.texture,h.uniforms.resolution.value=y.mapSize,h.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(S,null,T,h,x,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(S,null,T,d,x,null)}function A(y,S,T,_){let b=null,I=T.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(I!==void 0)b=I;else if(b=T.isPointLight===!0?l:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let O=b.uuid,R=S.uuid,L=a[O];L===void 0&&(L={},a[O]=L);let F=L[R];F===void 0&&(F=b.clone(),L[R]=F,S.addEventListener("dispose",E)),b=F}if(b.visible=S.visible,b.wireframe=S.wireframe,_===Li?b.side=S.shadowSide!==null?S.shadowSide:S.side:b.side=S.shadowSide!==null?S.shadowSide:u[S.side],b.alphaMap=S.alphaMap,b.alphaTest=S.alphaTest,b.map=S.map,b.clipShadows=S.clipShadows,b.clippingPlanes=S.clippingPlanes,b.clipIntersection=S.clipIntersection,b.displacementMap=S.displacementMap,b.displacementScale=S.displacementScale,b.displacementBias=S.displacementBias,b.wireframeLinewidth=S.wireframeLinewidth,b.linewidth=S.linewidth,T.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=i.properties.get(b);O.light=T}return b}function v(y,S,T,_,b){if(y.visible===!1)return;if(y.layers.test(S.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&b===Li)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,y.matrixWorld);let R=e.update(y),L=y.material;if(Array.isArray(L)){let F=R.groups;for(let z=0,B=F.length;z<B;z++){let N=F[z],D=L[N.materialIndex];if(D&&D.visible){let M=A(y,D,_,b);y.onBeforeShadow(i,y,S,T,R,M,N),i.renderBufferDirect(T,null,R,M,y,N),y.onAfterShadow(i,y,S,T,R,M,N)}}}else if(L.visible){let F=A(y,L,_,b);y.onBeforeShadow(i,y,S,T,R,F,null),i.renderBufferDirect(T,null,R,F,y,null),y.onAfterShadow(i,y,S,T,R,F,null)}}let O=y.children;for(let R=0,L=O.length;R<L;R++)v(O[R],S,T,_,b)}function E(y){y.target.removeEventListener("dispose",E);for(let T in a){let _=a[T],b=y.target.uuid;b in _&&(_[b].dispose(),delete _[b])}}}var t3={[Ac]:Cc,[Rc]:Dc,[Pc]:Lc,[nr]:Ic,[Cc]:Ac,[Dc]:Rc,[Lc]:Pc,[Ic]:nr};function n3(i,e){function t(){let ie=!1,Ce=new wt,X=null,$=new wt(0,0,0,0);return{setMask:function(ne){X!==ne&&!ie&&(i.colorMask(ne,ne,ne,ne),X=ne)},setLocked:function(ne){ie=ne},setClear:function(ne,ce,_e,Pe,Xe){Xe===!0&&(ne*=Pe,ce*=Pe,_e*=Pe),Ce.set(ne,ce,_e,Pe),$.equals(Ce)===!1&&(i.clearColor(ne,ce,_e,Pe),$.copy(Ce))},reset:function(){ie=!1,X=null,$.set(-1,0,0,0)}}}function n(){let ie=!1,Ce=!1,X=null,$=null,ne=null;return{setReversed:function(ce){if(Ce!==ce){let _e=e.get("EXT_clip_control");Ce?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT);let Pe=ne;ne=null,this.setClear(Pe)}Ce=ce},getReversed:function(){return Ce},setTest:function(ce){ce?j(i.DEPTH_TEST):K(i.DEPTH_TEST)},setMask:function(ce){X!==ce&&!ie&&(i.depthMask(ce),X=ce)},setFunc:function(ce){if(Ce&&(ce=t3[ce]),$!==ce){switch(ce){case Ac:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case Rc:i.depthFunc(i.LESS);break;case nr:i.depthFunc(i.LEQUAL);break;case Pc:i.depthFunc(i.EQUAL);break;case Ic:i.depthFunc(i.GEQUAL);break;case Dc:i.depthFunc(i.GREATER);break;case Lc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=ce}},setLocked:function(ce){ie=ce},setClear:function(ce){ne!==ce&&(Ce&&(ce=1-ce),i.clearDepth(ce),ne=ce)},reset:function(){ie=!1,X=null,$=null,ne=null,Ce=!1}}}function s(){let ie=!1,Ce=null,X=null,$=null,ne=null,ce=null,_e=null,Pe=null,Xe=null;return{setTest:function(Me){ie||(Me?j(i.STENCIL_TEST):K(i.STENCIL_TEST))},setMask:function(Me){Ce!==Me&&!ie&&(i.stencilMask(Me),Ce=Me)},setFunc:function(Me,ze,Oe){(X!==Me||$!==ze||ne!==Oe)&&(i.stencilFunc(Me,ze,Oe),X=Me,$=ze,ne=Oe)},setOp:function(Me,ze,Oe){(ce!==Me||_e!==ze||Pe!==Oe)&&(i.stencilOp(Me,ze,Oe),ce=Me,_e=ze,Pe=Oe)},setLocked:function(Me){ie=Me},setClear:function(Me){Xe!==Me&&(i.clearStencil(Me),Xe=Me)},reset:function(){ie=!1,Ce=null,X=null,$=null,ne=null,ce=null,_e=null,Pe=null,Xe=null}}}let r=new t,c=new n,o=new s,l=new WeakMap,a=new WeakMap,f={},u={},h=new WeakMap,d=[],p=null,x=!1,g=null,m=null,w=null,A=null,v=null,E=null,y=null,S=new Ee(0,0,0),T=0,_=!1,b=null,I=null,O=null,R=null,L=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,B=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(B=parseFloat(/^WebGL (\d)/.exec(N)[1]),z=B>=1):N.indexOf("OpenGL ES")!==-1&&(B=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),z=B>=2);let D=null,M={},U=i.getParameter(i.SCISSOR_BOX),P=i.getParameter(i.VIEWPORT),k=new wt().fromArray(U),C=new wt().fromArray(P);function V(ie,Ce,X,$){let ne=new Uint8Array(4),ce=i.createTexture();i.bindTexture(ie,ce),i.texParameteri(ie,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ie,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<X;_e++)ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?i.texImage3D(Ce,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(Ce+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return ce}let W={};W[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),c.setClear(1),o.setClear(0),j(i.DEPTH_TEST),c.setFunc(nr),le(!1),ve(kf),j(i.CULL_FACE),Y(Qi);function j(ie){f[ie]!==!0&&(i.enable(ie),f[ie]=!0)}function K(ie){f[ie]!==!1&&(i.disable(ie),f[ie]=!1)}function ee(ie,Ce){return u[ie]!==Ce?(i.bindFramebuffer(ie,Ce),u[ie]=Ce,ie===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=Ce),ie===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=Ce),!0):!1}function H(ie,Ce){let X=d,$=!1;if(ie){X=h.get(Ce),X===void 0&&(X=[],h.set(Ce,X));let ne=ie.textures;if(X.length!==ne.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,_e=ne.length;ce<_e;ce++)X[ce]=i.COLOR_ATTACHMENT0+ce;X.length=ne.length,$=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,$=!0);$&&i.drawBuffers(X)}function J(ie){return p!==ie?(i.useProgram(ie),p=ie,!0):!1}let te={[Ms]:i.FUNC_ADD,[Id]:i.FUNC_SUBTRACT,[Dd]:i.FUNC_REVERSE_SUBTRACT};te[Ld]=i.MIN,te[Ud]=i.MAX;let fe={[Nd]:i.ZERO,[Fd]:i.ONE,[zd]:i.SRC_COLOR,[Tc]:i.SRC_ALPHA,[Gd]:i.SRC_ALPHA_SATURATE,[Vd]:i.DST_COLOR,[kd]:i.DST_ALPHA,[Od]:i.ONE_MINUS_SRC_COLOR,[Ec]:i.ONE_MINUS_SRC_ALPHA,[Hd]:i.ONE_MINUS_DST_COLOR,[Bd]:i.ONE_MINUS_DST_ALPHA,[Wd]:i.CONSTANT_COLOR,[Xd]:i.ONE_MINUS_CONSTANT_COLOR,[qd]:i.CONSTANT_ALPHA,[Yd]:i.ONE_MINUS_CONSTANT_ALPHA};function Y(ie,Ce,X,$,ne,ce,_e,Pe,Xe,Me){if(ie===Qi){x===!0&&(K(i.BLEND),x=!1);return}if(x===!1&&(j(i.BLEND),x=!0),ie!==Pd){if(ie!==g||Me!==_){if((m!==Ms||v!==Ms)&&(i.blendEquation(i.FUNC_ADD),m=Ms,v=Ms),Me)switch(ie){case Ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bf:i.blendFunc(i.ONE,i.ONE);break;case Vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hf:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ie);break}else switch(ie){case Ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bf:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hf:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ie);break}w=null,A=null,E=null,y=null,S.set(0,0,0),T=0,g=ie,_=Me}return}ne=ne||Ce,ce=ce||X,_e=_e||$,(Ce!==m||ne!==v)&&(i.blendEquationSeparate(te[Ce],te[ne]),m=Ce,v=ne),(X!==w||$!==A||ce!==E||_e!==y)&&(i.blendFuncSeparate(fe[X],fe[$],fe[ce],fe[_e]),w=X,A=$,E=ce,y=_e),(Pe.equals(S)===!1||Xe!==T)&&(i.blendColor(Pe.r,Pe.g,Pe.b,Xe),S.copy(Pe),T=Xe),g=ie,_=!1}function ae(ie,Ce){ie.side===In?K(i.CULL_FACE):j(i.CULL_FACE);let X=ie.side===dn;Ce&&(X=!X),le(X),ie.blending===Ks&&ie.transparent===!1?Y(Qi):Y(ie.blending,ie.blendEquation,ie.blendSrc,ie.blendDst,ie.blendEquationAlpha,ie.blendSrcAlpha,ie.blendDstAlpha,ie.blendColor,ie.blendAlpha,ie.premultipliedAlpha),c.setFunc(ie.depthFunc),c.setTest(ie.depthTest),c.setMask(ie.depthWrite),r.setMask(ie.colorWrite);let $=ie.stencilWrite;o.setTest($),$&&(o.setMask(ie.stencilWriteMask),o.setFunc(ie.stencilFunc,ie.stencilRef,ie.stencilFuncMask),o.setOp(ie.stencilFail,ie.stencilZFail,ie.stencilZPass)),we(ie.polygonOffset,ie.polygonOffsetFactor,ie.polygonOffsetUnits),ie.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):K(i.SAMPLE_ALPHA_TO_COVERAGE)}function le(ie){b!==ie&&(ie?i.frontFace(i.CW):i.frontFace(i.CCW),b=ie)}function ve(ie){ie!==Cd?(j(i.CULL_FACE),ie!==I&&(ie===kf?i.cullFace(i.BACK):ie===Rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):K(i.CULL_FACE),I=ie}function me(ie){ie!==O&&(z&&i.lineWidth(ie),O=ie)}function we(ie,Ce,X){ie?(j(i.POLYGON_OFFSET_FILL),(R!==Ce||L!==X)&&(i.polygonOffset(Ce,X),R=Ce,L=X)):K(i.POLYGON_OFFSET_FILL)}function de(ie){ie?j(i.SCISSOR_TEST):K(i.SCISSOR_TEST)}function Z(ie){ie===void 0&&(ie=i.TEXTURE0+F-1),D!==ie&&(i.activeTexture(ie),D=ie)}function G(ie,Ce,X){X===void 0&&(D===null?X=i.TEXTURE0+F-1:X=D);let $=M[X];$===void 0&&($={type:void 0,texture:void 0},M[X]=$),($.type!==ie||$.texture!==Ce)&&(D!==X&&(i.activeTexture(X),D=X),i.bindTexture(ie,Ce||W[ie]),$.type=ie,$.texture=Ce)}function re(){let ie=M[D];ie!==void 0&&ie.type!==void 0&&(i.bindTexture(ie.type,null),ie.type=void 0,ie.texture=void 0)}function xe(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function ye(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function ge(){try{i.texSubImage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ne(){try{i.texSubImage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Le(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function at(){try{i.texStorage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function be(){try{i.texStorage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function Ue(){try{i.texImage2D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function ke(){try{i.texImage3D.apply(i,arguments)}catch(ie){console.error("THREE.WebGLState:",ie)}}function We(ie){k.equals(ie)===!1&&(i.scissor(ie.x,ie.y,ie.z,ie.w),k.copy(ie))}function Ie(ie){C.equals(ie)===!1&&(i.viewport(ie.x,ie.y,ie.z,ie.w),C.copy(ie))}function qe(ie,Ce){let X=a.get(Ce);X===void 0&&(X=new WeakMap,a.set(Ce,X));let $=X.get(ie);$===void 0&&($=i.getUniformBlockIndex(Ce,ie.name),X.set(ie,$))}function je(ie,Ce){let $=a.get(Ce).get(ie);l.get(Ce)!==$&&(i.uniformBlockBinding(Ce,$,ie.__bindingPointIndex),l.set(Ce,$))}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},D=null,M={},u={},h=new WeakMap,d=[],p=null,x=!1,g=null,m=null,w=null,A=null,v=null,E=null,y=null,S=new Ee(0,0,0),T=0,_=!1,b=null,I=null,O=null,R=null,L=null,k.set(0,0,i.canvas.width,i.canvas.height),C.set(0,0,i.canvas.width,i.canvas.height),r.reset(),c.reset(),o.reset()}return{buffers:{color:r,depth:c,stencil:o},enable:j,disable:K,bindFramebuffer:ee,drawBuffers:H,useProgram:J,setBlending:Y,setMaterial:ae,setFlipSided:le,setCullFace:ve,setLineWidth:me,setPolygonOffset:we,setScissorTest:de,activeTexture:Z,bindTexture:G,unbindTexture:re,compressedTexImage2D:xe,compressedTexImage3D:ye,texImage2D:Ue,texImage3D:ke,updateUBOMapping:qe,uniformBlockBinding:je,texStorage2D:at,texStorage3D:be,texSubImage2D:ge,texSubImage3D:Ne,compressedTexSubImage2D:Ae,compressedTexSubImage3D:Le,scissor:We,viewport:Ie,reset:mt}}function Oh(i,e,t,n){let s=i3(n);switch(t){case tu:return i*e;case iu:return i*e;case su:return i*e*2;case Zl:return i*e/s.components*s.byteLength;case jl:return i*e/s.components*s.byteLength;case ru:return i*e*2/s.components*s.byteLength;case Jl:return i*e*2/s.components*s.byteLength;case nu:return i*e*3/s.components*s.byteLength;case ci:return i*e*4/s.components*s.byteLength;case $l:return i*e*4/s.components*s.byteLength;case Ho:case Go:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Wo:case Xo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oc:case Bc:return Math.max(i,16)*Math.max(e,8)/4;case zc:case kc:return Math.max(i,8)*Math.max(e,8)/2;case Vc:case Hc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Kc:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case qo:case sl:case rl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ou:case ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case al:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function i3(i){switch(i){case zi:case Kh:return{byteLength:1,components:1};case Hr:case Qh:case $r:return{byteLength:2,components:1};case ql:case Yl:return{byteLength:2,components:4};case li:case Xl:case yi:return{byteLength:4,components:1};case eu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function s3(i,e,t,n,s,r,c){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),a=new Je,f=new WeakMap,u,h=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(Z,G){return d?new OffscreenCanvas(Z,G):jo("canvas")}function x(Z,G,re){let xe=1,ye=de(Z);if((ye.width>re||ye.height>re)&&(xe=re/Math.max(ye.width,ye.height)),xe<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let ge=Math.floor(xe*ye.width),Ne=Math.floor(xe*ye.height);u===void 0&&(u=p(ge,Ne));let Ae=G?p(ge,Ne):u;return Ae.width=ge,Ae.height=Ne,Ae.getContext("2d").drawImage(Z,0,0,ge,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ye.width+"x"+ye.height+") to ("+ge+"x"+Ne+")."),Ae}else return"data"in Z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ye.width+"x"+ye.height+")."),Z;return Z}function g(Z){return Z.generateMipmaps}function m(Z){i.generateMipmap(Z)}function w(Z){return Z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?i.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(Z,G,re,xe,ye=!1){if(Z!==null){if(i[Z]!==void 0)return i[Z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let ge=G;if(G===i.RED&&(re===i.FLOAT&&(ge=i.R32F),re===i.HALF_FLOAT&&(ge=i.R16F),re===i.UNSIGNED_BYTE&&(ge=i.R8)),G===i.RED_INTEGER&&(re===i.UNSIGNED_BYTE&&(ge=i.R8UI),re===i.UNSIGNED_SHORT&&(ge=i.R16UI),re===i.UNSIGNED_INT&&(ge=i.R32UI),re===i.BYTE&&(ge=i.R8I),re===i.SHORT&&(ge=i.R16I),re===i.INT&&(ge=i.R32I)),G===i.RG&&(re===i.FLOAT&&(ge=i.RG32F),re===i.HALF_FLOAT&&(ge=i.RG16F),re===i.UNSIGNED_BYTE&&(ge=i.RG8)),G===i.RG_INTEGER&&(re===i.UNSIGNED_BYTE&&(ge=i.RG8UI),re===i.UNSIGNED_SHORT&&(ge=i.RG16UI),re===i.UNSIGNED_INT&&(ge=i.RG32UI),re===i.BYTE&&(ge=i.RG8I),re===i.SHORT&&(ge=i.RG16I),re===i.INT&&(ge=i.RG32I)),G===i.RGB_INTEGER&&(re===i.UNSIGNED_BYTE&&(ge=i.RGB8UI),re===i.UNSIGNED_SHORT&&(ge=i.RGB16UI),re===i.UNSIGNED_INT&&(ge=i.RGB32UI),re===i.BYTE&&(ge=i.RGB8I),re===i.SHORT&&(ge=i.RGB16I),re===i.INT&&(ge=i.RGB32I)),G===i.RGBA_INTEGER&&(re===i.UNSIGNED_BYTE&&(ge=i.RGBA8UI),re===i.UNSIGNED_SHORT&&(ge=i.RGBA16UI),re===i.UNSIGNED_INT&&(ge=i.RGBA32UI),re===i.BYTE&&(ge=i.RGBA8I),re===i.SHORT&&(ge=i.RGBA16I),re===i.INT&&(ge=i.RGBA32I)),G===i.RGB&&re===i.UNSIGNED_INT_5_9_9_9_REV&&(ge=i.RGB9_E5),G===i.RGBA){let Ne=ye?va:dt.getTransfer(xe);re===i.FLOAT&&(ge=i.RGBA32F),re===i.HALF_FLOAT&&(ge=i.RGBA16F),re===i.UNSIGNED_BYTE&&(ge=Ne===Mt?i.SRGB8_ALPHA8:i.RGBA8),re===i.UNSIGNED_SHORT_4_4_4_4&&(ge=i.RGBA4),re===i.UNSIGNED_SHORT_5_5_5_1&&(ge=i.RGB5_A1)}return(ge===i.R16F||ge===i.R32F||ge===i.RG16F||ge===i.RG32F||ge===i.RGBA16F||ge===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function v(Z,G){let re;return Z?G===null||G===li||G===rr?re=i.DEPTH24_STENCIL8:G===yi?re=i.DEPTH32F_STENCIL8:G===Hr&&(re=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):G===null||G===li||G===rr?re=i.DEPTH_COMPONENT24:G===yi?re=i.DEPTH_COMPONENT32F:G===Hr&&(re=i.DEPTH_COMPONENT16),re}function E(Z,G){return g(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==Vn&&Z.minFilter!==Dn?Math.log2(Math.max(G.width,G.height))+1:Z.mipmaps!==void 0&&Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?G.mipmaps.length:1}function y(Z){let G=Z.target;G.removeEventListener("dispose",y),T(G),G.isVideoTexture&&f.delete(G)}function S(Z){let G=Z.target;G.removeEventListener("dispose",S),b(G)}function T(Z){let G=n.get(Z);if(G.__webglInit===void 0)return;let re=Z.source,xe=h.get(re);if(xe){let ye=xe[G.__cacheKey];ye.usedTimes--,ye.usedTimes===0&&_(Z),Object.keys(xe).length===0&&h.delete(re)}n.remove(Z)}function _(Z){let G=n.get(Z);i.deleteTexture(G.__webglTexture);let re=Z.source,xe=h.get(re);delete xe[G.__cacheKey],c.memory.textures--}function b(Z){let G=n.get(Z);if(Z.depthTexture&&(Z.depthTexture.dispose(),n.remove(Z.depthTexture)),Z.isWebGLCubeRenderTarget)for(let xe=0;xe<6;xe++){if(Array.isArray(G.__webglFramebuffer[xe]))for(let ye=0;ye<G.__webglFramebuffer[xe].length;ye++)i.deleteFramebuffer(G.__webglFramebuffer[xe][ye]);else i.deleteFramebuffer(G.__webglFramebuffer[xe]);G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer[xe])}else{if(Array.isArray(G.__webglFramebuffer))for(let xe=0;xe<G.__webglFramebuffer.length;xe++)i.deleteFramebuffer(G.__webglFramebuffer[xe]);else i.deleteFramebuffer(G.__webglFramebuffer);if(G.__webglDepthbuffer&&i.deleteRenderbuffer(G.__webglDepthbuffer),G.__webglMultisampledFramebuffer&&i.deleteFramebuffer(G.__webglMultisampledFramebuffer),G.__webglColorRenderbuffer)for(let xe=0;xe<G.__webglColorRenderbuffer.length;xe++)G.__webglColorRenderbuffer[xe]&&i.deleteRenderbuffer(G.__webglColorRenderbuffer[xe]);G.__webglDepthRenderbuffer&&i.deleteRenderbuffer(G.__webglDepthRenderbuffer)}let re=Z.textures;for(let xe=0,ye=re.length;xe<ye;xe++){let ge=n.get(re[xe]);ge.__webglTexture&&(i.deleteTexture(ge.__webglTexture),c.memory.textures--),n.remove(re[xe])}n.remove(Z)}let I=0;function O(){I=0}function R(){let Z=I;return Z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+Z+" texture units while this GPU supports only "+s.maxTextures),I+=1,Z}function L(Z){let G=[];return G.push(Z.wrapS),G.push(Z.wrapT),G.push(Z.wrapR||0),G.push(Z.magFilter),G.push(Z.minFilter),G.push(Z.anisotropy),G.push(Z.internalFormat),G.push(Z.format),G.push(Z.type),G.push(Z.generateMipmaps),G.push(Z.premultiplyAlpha),G.push(Z.flipY),G.push(Z.unpackAlignment),G.push(Z.colorSpace),G.join()}function F(Z,G){let re=n.get(Z);if(Z.isVideoTexture&&me(Z),Z.isRenderTargetTexture===!1&&Z.version>0&&re.__version!==Z.version){let xe=Z.image;if(xe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(xe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{C(re,Z,G);return}}t.bindTexture(i.TEXTURE_2D,re.__webglTexture,i.TEXTURE0+G)}function z(Z,G){let re=n.get(Z);if(Z.version>0&&re.__version!==Z.version){C(re,Z,G);return}t.bindTexture(i.TEXTURE_2D_ARRAY,re.__webglTexture,i.TEXTURE0+G)}function B(Z,G){let re=n.get(Z);if(Z.version>0&&re.__version!==Z.version){C(re,Z,G);return}t.bindTexture(i.TEXTURE_3D,re.__webglTexture,i.TEXTURE0+G)}function N(Z,G){let re=n.get(Z);if(Z.version>0&&re.__version!==Z.version){V(re,Z,G);return}t.bindTexture(i.TEXTURE_CUBE_MAP,re.__webglTexture,i.TEXTURE0+G)}let D={[jn]:i.REPEAT,[Ts]:i.CLAMP_TO_EDGE,[Fc]:i.MIRRORED_REPEAT},M={[Vn]:i.NEAREST,[i1]:i.NEAREST_MIPMAP_NEAREST,[po]:i.NEAREST_MIPMAP_LINEAR,[Dn]:i.LINEAR,[qa]:i.LINEAR_MIPMAP_NEAREST,[Bn]:i.LINEAR_MIPMAP_LINEAR},U={[a1]:i.NEVER,[d1]:i.ALWAYS,[c1]:i.LESS,[au]:i.LEQUAL,[l1]:i.EQUAL,[u1]:i.GEQUAL,[f1]:i.GREATER,[h1]:i.NOTEQUAL};function P(Z,G){if(G.type===yi&&e.has("OES_texture_float_linear")===!1&&(G.magFilter===Dn||G.magFilter===qa||G.magFilter===po||G.magFilter===Bn||G.minFilter===Dn||G.minFilter===qa||G.minFilter===po||G.minFilter===Bn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Z,i.TEXTURE_WRAP_S,D[G.wrapS]),i.texParameteri(Z,i.TEXTURE_WRAP_T,D[G.wrapT]),(Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Z,i.TEXTURE_WRAP_R,D[G.wrapR]),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,M[G.magFilter]),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,M[G.minFilter]),G.compareFunction&&(i.texParameteri(Z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Z,i.TEXTURE_COMPARE_FUNC,U[G.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(G.magFilter===Vn||G.minFilter!==po&&G.minFilter!==Bn||G.type===yi&&e.has("OES_texture_float_linear")===!1)return;if(G.anisotropy>1||n.get(G).__currentAnisotropy){let re=e.get("EXT_texture_filter_anisotropic");i.texParameterf(Z,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(G.anisotropy,s.getMaxAnisotropy())),n.get(G).__currentAnisotropy=G.anisotropy}}}function k(Z,G){let re=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,G.addEventListener("dispose",y));let xe=G.source,ye=h.get(xe);ye===void 0&&(ye={},h.set(xe,ye));let ge=L(G);if(ge!==Z.__cacheKey){ye[ge]===void 0&&(ye[ge]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,re=!0),ye[ge].usedTimes++;let Ne=ye[Z.__cacheKey];Ne!==void 0&&(ye[Z.__cacheKey].usedTimes--,Ne.usedTimes===0&&_(G)),Z.__cacheKey=ge,Z.__webglTexture=ye[ge].texture}return re}function C(Z,G,re){let xe=i.TEXTURE_2D;(G.isDataArrayTexture||G.isCompressedArrayTexture)&&(xe=i.TEXTURE_2D_ARRAY),G.isData3DTexture&&(xe=i.TEXTURE_3D);let ye=k(Z,G),ge=G.source;t.bindTexture(xe,Z.__webglTexture,i.TEXTURE0+re);let Ne=n.get(ge);if(ge.version!==Ne.__version||ye===!0){t.activeTexture(i.TEXTURE0+re);let Ae=dt.getPrimaries(dt.workingColorSpace),Le=G.colorSpace===Ki?null:dt.getPrimaries(G.colorSpace),at=G.colorSpace===Ki||Ae===Le?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);let be=x(G.image,!1,s.maxTextureSize);be=we(G,be);let Ue=r.convert(G.format,G.colorSpace),ke=r.convert(G.type),We=A(G.internalFormat,Ue,ke,G.colorSpace,G.isVideoTexture);P(xe,G);let Ie,qe=G.mipmaps,je=G.isVideoTexture!==!0,mt=Ne.__version===void 0||ye===!0,ie=ge.dataReady,Ce=E(G,be);if(G.isDepthTexture)We=v(G.format===or,G.type),mt&&(je?t.texStorage2D(i.TEXTURE_2D,1,We,be.width,be.height):t.texImage2D(i.TEXTURE_2D,0,We,be.width,be.height,0,Ue,ke,null));else if(G.isDataTexture)if(qe.length>0){je&&mt&&t.texStorage2D(i.TEXTURE_2D,Ce,We,qe[0].width,qe[0].height);for(let X=0,$=qe.length;X<$;X++)Ie=qe[X],je?ie&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ie.width,Ie.height,Ue,ke,Ie.data):t.texImage2D(i.TEXTURE_2D,X,We,Ie.width,Ie.height,0,Ue,ke,Ie.data);G.generateMipmaps=!1}else je?(mt&&t.texStorage2D(i.TEXTURE_2D,Ce,We,be.width,be.height),ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,be.width,be.height,Ue,ke,be.data)):t.texImage2D(i.TEXTURE_2D,0,We,be.width,be.height,0,Ue,ke,be.data);else if(G.isCompressedTexture)if(G.isCompressedArrayTexture){je&&mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,We,qe[0].width,qe[0].height,be.depth);for(let X=0,$=qe.length;X<$;X++)if(Ie=qe[X],G.format!==ci)if(Ue!==null)if(je){if(ie)if(G.layerUpdates.size>0){let ne=Oh(Ie.width,Ie.height,G.format,G.type);for(let ce of G.layerUpdates){let _e=Ie.data.subarray(ce*ne/Ie.data.BYTES_PER_ELEMENT,(ce+1)*ne/Ie.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,ce,Ie.width,Ie.height,1,Ue,_e)}G.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Ie.width,Ie.height,be.depth,Ue,Ie.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,We,Ie.width,Ie.height,be.depth,0,Ie.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else je?ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Ie.width,Ie.height,be.depth,Ue,ke,Ie.data):t.texImage3D(i.TEXTURE_2D_ARRAY,X,We,Ie.width,Ie.height,be.depth,0,Ue,ke,Ie.data)}else{je&&mt&&t.texStorage2D(i.TEXTURE_2D,Ce,We,qe[0].width,qe[0].height);for(let X=0,$=qe.length;X<$;X++)Ie=qe[X],G.format!==ci?Ue!==null?je?ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Ie.width,Ie.height,Ue,Ie.data):t.compressedTexImage2D(i.TEXTURE_2D,X,We,Ie.width,Ie.height,0,Ie.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):je?ie&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ie.width,Ie.height,Ue,ke,Ie.data):t.texImage2D(i.TEXTURE_2D,X,We,Ie.width,Ie.height,0,Ue,ke,Ie.data)}else if(G.isDataArrayTexture)if(je){if(mt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,We,be.width,be.height,be.depth),ie)if(G.layerUpdates.size>0){let X=Oh(be.width,be.height,G.format,G.type);for(let $ of G.layerUpdates){let ne=be.data.subarray($*X/be.data.BYTES_PER_ELEMENT,($+1)*X/be.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,be.width,be.height,1,Ue,ke,ne)}G.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,be.width,be.height,be.depth,Ue,ke,be.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,We,be.width,be.height,be.depth,0,Ue,ke,be.data);else if(G.isData3DTexture)je?(mt&&t.texStorage3D(i.TEXTURE_3D,Ce,We,be.width,be.height,be.depth),ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,be.width,be.height,be.depth,Ue,ke,be.data)):t.texImage3D(i.TEXTURE_3D,0,We,be.width,be.height,be.depth,0,Ue,ke,be.data);else if(G.isFramebufferTexture){if(mt)if(je)t.texStorage2D(i.TEXTURE_2D,Ce,We,be.width,be.height);else{let X=be.width,$=be.height;for(let ne=0;ne<Ce;ne++)t.texImage2D(i.TEXTURE_2D,ne,We,X,$,0,Ue,ke,null),X>>=1,$>>=1}}else if(qe.length>0){if(je&&mt){let X=de(qe[0]);t.texStorage2D(i.TEXTURE_2D,Ce,We,X.width,X.height)}for(let X=0,$=qe.length;X<$;X++)Ie=qe[X],je?ie&&t.texSubImage2D(i.TEXTURE_2D,X,0,0,Ue,ke,Ie):t.texImage2D(i.TEXTURE_2D,X,We,Ue,ke,Ie);G.generateMipmaps=!1}else if(je){if(mt){let X=de(be);t.texStorage2D(i.TEXTURE_2D,Ce,We,X.width,X.height)}ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,ke,be)}else t.texImage2D(i.TEXTURE_2D,0,We,Ue,ke,be);g(G)&&m(xe),Ne.__version=ge.version,G.onUpdate&&G.onUpdate(G)}Z.__version=G.version}function V(Z,G,re){if(G.image.length!==6)return;let xe=k(Z,G),ye=G.source;t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+re);let ge=n.get(ye);if(ye.version!==ge.__version||xe===!0){t.activeTexture(i.TEXTURE0+re);let Ne=dt.getPrimaries(dt.workingColorSpace),Ae=G.colorSpace===Ki?null:dt.getPrimaries(G.colorSpace),Le=G.colorSpace===Ki||Ne===Ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,G.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,G.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let at=G.isCompressedTexture||G.image[0].isCompressedTexture,be=G.image[0]&&G.image[0].isDataTexture,Ue=[];for(let $=0;$<6;$++)!at&&!be?Ue[$]=x(G.image[$],!0,s.maxCubemapSize):Ue[$]=be?G.image[$].image:G.image[$],Ue[$]=we(G,Ue[$]);let ke=Ue[0],We=r.convert(G.format,G.colorSpace),Ie=r.convert(G.type),qe=A(G.internalFormat,We,Ie,G.colorSpace),je=G.isVideoTexture!==!0,mt=ge.__version===void 0||xe===!0,ie=ye.dataReady,Ce=E(G,ke);P(i.TEXTURE_CUBE_MAP,G);let X;if(at){je&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,qe,ke.width,ke.height);for(let $=0;$<6;$++){X=Ue[$].mipmaps;for(let ne=0;ne<X.length;ne++){let ce=X[ne];G.format!==ci?We!==null?je?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ne,0,0,ce.width,ce.height,We,ce.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ne,qe,ce.width,ce.height,0,ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ne,0,0,ce.width,ce.height,We,Ie,ce.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ne,qe,ce.width,ce.height,0,We,Ie,ce.data)}}}else{if(X=G.mipmaps,je&&mt){X.length>0&&Ce++;let $=de(Ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,qe,$.width,$.height)}for(let $=0;$<6;$++)if(be){je?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ue[$].width,Ue[$].height,We,Ie,Ue[$].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qe,Ue[$].width,Ue[$].height,0,We,Ie,Ue[$].data);for(let ne=0;ne<X.length;ne++){let _e=X[ne].image[$].image;je?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ne+1,0,0,_e.width,_e.height,We,Ie,_e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ne+1,qe,_e.width,_e.height,0,We,Ie,_e.data)}}else{je?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,We,Ie,Ue[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,qe,We,Ie,Ue[$]);for(let ne=0;ne<X.length;ne++){let ce=X[ne];je?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ne+1,0,0,We,Ie,ce.image[$]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ne+1,qe,We,Ie,ce.image[$])}}}g(G)&&m(i.TEXTURE_CUBE_MAP),ge.__version=ye.version,G.onUpdate&&G.onUpdate(G)}Z.__version=G.version}function W(Z,G,re,xe,ye,ge){let Ne=r.convert(re.format,re.colorSpace),Ae=r.convert(re.type),Le=A(re.internalFormat,Ne,Ae,re.colorSpace),at=n.get(G),be=n.get(re);if(be.__renderTarget=G,!at.__hasExternalTextures){let Ue=Math.max(1,G.width>>ge),ke=Math.max(1,G.height>>ge);ye===i.TEXTURE_3D||ye===i.TEXTURE_2D_ARRAY?t.texImage3D(ye,ge,Le,Ue,ke,G.depth,0,Ne,Ae,null):t.texImage2D(ye,ge,Le,Ue,ke,0,Ne,Ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,Z),ve(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,xe,ye,be.__webglTexture,0,le(G)):(ye===i.TEXTURE_2D||ye>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ye<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,xe,ye,be.__webglTexture,ge),t.bindFramebuffer(i.FRAMEBUFFER,null)}function j(Z,G,re){if(i.bindRenderbuffer(i.RENDERBUFFER,Z),G.depthBuffer){let xe=G.depthTexture,ye=xe&&xe.isDepthTexture?xe.type:null,ge=v(G.stencilBuffer,ye),Ne=G.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=le(G);ve(G)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae,ge,G.width,G.height):re?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae,ge,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,ge,G.width,G.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ne,i.RENDERBUFFER,Z)}else{let xe=G.textures;for(let ye=0;ye<xe.length;ye++){let ge=xe[ye],Ne=r.convert(ge.format,ge.colorSpace),Ae=r.convert(ge.type),Le=A(ge.internalFormat,Ne,Ae,ge.colorSpace),at=le(G);re&&ve(G)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Le,G.width,G.height):ve(G)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Le,G.width,G.height):i.renderbufferStorage(i.RENDERBUFFER,Le,G.width,G.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function K(Z,G){if(G&&G.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,Z),!(G.depthTexture&&G.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let xe=n.get(G.depthTexture);xe.__renderTarget=G,(!xe.__webglTexture||G.depthTexture.image.width!==G.width||G.depthTexture.image.height!==G.height)&&(G.depthTexture.image.width=G.width,G.depthTexture.image.height=G.height,G.depthTexture.needsUpdate=!0),F(G.depthTexture,0);let ye=xe.__webglTexture,ge=le(G);if(G.depthTexture.format===Qs)ve(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ye,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ye,0);else if(G.depthTexture.format===or)ve(G)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ye,0,ge):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ye,0);else throw new Error("Unknown depthTexture format")}function ee(Z){let G=n.get(Z),re=Z.isWebGLCubeRenderTarget===!0;if(G.__boundDepthTexture!==Z.depthTexture){let xe=Z.depthTexture;if(G.__depthDisposeCallback&&G.__depthDisposeCallback(),xe){let ye=()=>{delete G.__boundDepthTexture,delete G.__depthDisposeCallback,xe.removeEventListener("dispose",ye)};xe.addEventListener("dispose",ye),G.__depthDisposeCallback=ye}G.__boundDepthTexture=xe}if(Z.depthTexture&&!G.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");K(G.__webglFramebuffer,Z)}else if(re){G.__webglDepthbuffer=[];for(let xe=0;xe<6;xe++)if(t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer[xe]),G.__webglDepthbuffer[xe]===void 0)G.__webglDepthbuffer[xe]=i.createRenderbuffer(),j(G.__webglDepthbuffer[xe],Z,!1);else{let ye=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ge=G.__webglDepthbuffer[xe];i.bindRenderbuffer(i.RENDERBUFFER,ge),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,G.__webglFramebuffer),G.__webglDepthbuffer===void 0)G.__webglDepthbuffer=i.createRenderbuffer(),j(G.__webglDepthbuffer,Z,!1);else{let xe=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=G.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ye),i.framebufferRenderbuffer(i.FRAMEBUFFER,xe,i.RENDERBUFFER,ye)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function H(Z,G,re){let xe=n.get(Z);G!==void 0&&W(xe.__webglFramebuffer,Z,Z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),re!==void 0&&ee(Z)}function J(Z){let G=Z.texture,re=n.get(Z),xe=n.get(G);Z.addEventListener("dispose",S);let ye=Z.textures,ge=Z.isWebGLCubeRenderTarget===!0,Ne=ye.length>1;if(Ne||(xe.__webglTexture===void 0&&(xe.__webglTexture=i.createTexture()),xe.__version=G.version,c.memory.textures++),ge){re.__webglFramebuffer=[];for(let Ae=0;Ae<6;Ae++)if(G.mipmaps&&G.mipmaps.length>0){re.__webglFramebuffer[Ae]=[];for(let Le=0;Le<G.mipmaps.length;Le++)re.__webglFramebuffer[Ae][Le]=i.createFramebuffer()}else re.__webglFramebuffer[Ae]=i.createFramebuffer()}else{if(G.mipmaps&&G.mipmaps.length>0){re.__webglFramebuffer=[];for(let Ae=0;Ae<G.mipmaps.length;Ae++)re.__webglFramebuffer[Ae]=i.createFramebuffer()}else re.__webglFramebuffer=i.createFramebuffer();if(Ne)for(let Ae=0,Le=ye.length;Ae<Le;Ae++){let at=n.get(ye[Ae]);at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture(),c.memory.textures++)}if(Z.samples>0&&ve(Z)===!1){re.__webglMultisampledFramebuffer=i.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Ae=0;Ae<ye.length;Ae++){let Le=ye[Ae];re.__webglColorRenderbuffer[Ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,re.__webglColorRenderbuffer[Ae]);let at=r.convert(Le.format,Le.colorSpace),be=r.convert(Le.type),Ue=A(Le.internalFormat,at,be,Le.colorSpace,Z.isXRRenderTarget===!0),ke=le(Z);i.renderbufferStorageMultisample(i.RENDERBUFFER,ke,Ue,Z.width,Z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ae,i.RENDERBUFFER,re.__webglColorRenderbuffer[Ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),Z.depthBuffer&&(re.__webglDepthRenderbuffer=i.createRenderbuffer(),j(re.__webglDepthRenderbuffer,Z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ge){t.bindTexture(i.TEXTURE_CUBE_MAP,xe.__webglTexture),P(i.TEXTURE_CUBE_MAP,G);for(let Ae=0;Ae<6;Ae++)if(G.mipmaps&&G.mipmaps.length>0)for(let Le=0;Le<G.mipmaps.length;Le++)W(re.__webglFramebuffer[Ae][Le],Z,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,Le);else W(re.__webglFramebuffer[Ae],Z,G,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0);g(G)&&m(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let Ae=0,Le=ye.length;Ae<Le;Ae++){let at=ye[Ae],be=n.get(at);t.bindTexture(i.TEXTURE_2D,be.__webglTexture),P(i.TEXTURE_2D,at),W(re.__webglFramebuffer,Z,at,i.COLOR_ATTACHMENT0+Ae,i.TEXTURE_2D,0),g(at)&&m(i.TEXTURE_2D)}t.unbindTexture()}else{let Ae=i.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(Ae=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Ae,xe.__webglTexture),P(Ae,G),G.mipmaps&&G.mipmaps.length>0)for(let Le=0;Le<G.mipmaps.length;Le++)W(re.__webglFramebuffer[Le],Z,G,i.COLOR_ATTACHMENT0,Ae,Le);else W(re.__webglFramebuffer,Z,G,i.COLOR_ATTACHMENT0,Ae,0);g(G)&&m(Ae),t.unbindTexture()}Z.depthBuffer&&ee(Z)}function te(Z){let G=Z.textures;for(let re=0,xe=G.length;re<xe;re++){let ye=G[re];if(g(ye)){let ge=w(Z),Ne=n.get(ye).__webglTexture;t.bindTexture(ge,Ne),m(ge),t.unbindTexture()}}}let fe=[],Y=[];function ae(Z){if(Z.samples>0){if(ve(Z)===!1){let G=Z.textures,re=Z.width,xe=Z.height,ye=i.COLOR_BUFFER_BIT,ge=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ne=n.get(Z),Ae=G.length>1;if(Ae)for(let Le=0;Le<G.length;Le++)t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Le=0;Le<G.length;Le++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(ye|=i.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(ye|=i.STENCIL_BUFFER_BIT)),Ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let at=n.get(G[Le]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,at,0)}i.blitFramebuffer(0,0,re,xe,0,0,re,xe,ye,i.NEAREST),l===!0&&(fe.length=0,Y.length=0,fe.push(i.COLOR_ATTACHMENT0+Le),Z.depthBuffer&&Z.resolveDepthBuffer===!1&&(fe.push(ge),Y.push(ge),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Y)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ae)for(let Le=0;Le<G.length;Le++){t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.RENDERBUFFER,Ne.__webglColorRenderbuffer[Le]);let at=n.get(G[Le]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Le,i.TEXTURE_2D,at,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.resolveDepthBuffer===!1&&l){let G=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[G])}}}function le(Z){return Math.min(s.maxSamples,Z.samples)}function ve(Z){let G=n.get(Z);return Z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&G.__useRenderToTexture!==!1}function me(Z){let G=c.render.frame;f.get(Z)!==G&&(f.set(Z,G),Z.update())}function we(Z,G){let re=Z.colorSpace,xe=Z.format,ye=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||re!==ur&&re!==Ki&&(dt.getTransfer(re)===Mt?(xe!==ci||ye!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),G}function de(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(a.width=Z.naturalWidth||Z.width,a.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(a.width=Z.displayWidth,a.height=Z.displayHeight):(a.width=Z.width,a.height=Z.height),a}this.allocateTextureUnit=R,this.resetTextureUnits=O,this.setTexture2D=F,this.setTexture2DArray=z,this.setTexture3D=B,this.setTextureCube=N,this.rebindTextures=H,this.setupRenderTarget=J,this.updateRenderTargetMipmap=te,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=W,this.useMultisampledRTT=ve}function r3(i,e){function t(n,s=Ki){let r,c=dt.getTransfer(s);if(n===zi)return i.UNSIGNED_BYTE;if(n===ql)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===eu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kh)return i.BYTE;if(n===Qh)return i.SHORT;if(n===Hr)return i.UNSIGNED_SHORT;if(n===Xl)return i.INT;if(n===li)return i.UNSIGNED_INT;if(n===yi)return i.FLOAT;if(n===$r)return i.HALF_FLOAT;if(n===tu)return i.ALPHA;if(n===nu)return i.RGB;if(n===ci)return i.RGBA;if(n===iu)return i.LUMINANCE;if(n===su)return i.LUMINANCE_ALPHA;if(n===Qs)return i.DEPTH_COMPONENT;if(n===or)return i.DEPTH_STENCIL;if(n===Zl)return i.RED;if(n===jl)return i.RED_INTEGER;if(n===ru)return i.RG;if(n===Jl)return i.RG_INTEGER;if(n===$l)return i.RGBA_INTEGER;if(n===Ho||n===Go||n===Wo||n===Xo)if(c===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ho)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Go)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zc||n===Oc||n===kc||n===Bc)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===zc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Oc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Bc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vc||n===Hc||n===Gc)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Vc||n===Hc)return c===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Gc)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wc||n===Xc||n===qc||n===Yc||n===Zc||n===jc||n===Jc||n===$c||n===Kc||n===Qc||n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wc)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xc)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qc)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yc)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zc)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jc)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===$c)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Kc)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qc)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return c===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===qo||n===sl||n===rl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===qo)return c===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ou||n===ol||n===al||n===cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===rr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Sl=class extends un{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},lt=class extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}},o3={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,c=null,o=this._targetRay,l=this._grip,a=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(a&&e.hand){c=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,n),m=this._getHandJoint(a,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=a.joints["index-finger-tip"],u=a.joints["thumb-tip"],h=f.position.distanceTo(u.position),d=.02,p=.005;a.inputState.pinching&&h>d+p?(a.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!a.inputState.pinching&&h<=d-p&&(a.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(o3)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),a!==null&&(a.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new lt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},a3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,c3=`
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

}`,Tl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new pn,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new nn({vertexShader:a3,fragmentShader:c3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new bt(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},El=class extends ns{constructor(e,t){super();let n=this,s=null,r=1,c=null,o="local-floor",l=1,a=null,f=null,u=null,h=null,d=null,p=null,x=new Tl,g=t.getContextAttributes(),m=null,w=null,A=[],v=[],E=new Je,y=null,S=new un;S.viewport=new wt;let T=new un;T.viewport=new wt;let _=[S,T],b=new Sl,I=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let V=A[C];return V===void 0&&(V=new Vr,A[C]=V),V.getTargetRaySpace()},this.getControllerGrip=function(C){let V=A[C];return V===void 0&&(V=new Vr,A[C]=V),V.getGripSpace()},this.getHand=function(C){let V=A[C];return V===void 0&&(V=new Vr,A[C]=V),V.getHandSpace()};function R(C){let V=v.indexOf(C.inputSource);if(V===-1)return;let W=A[V];W!==void 0&&(W.update(C.inputSource,C.frame,a||c),W.dispatchEvent({type:C.type,data:C.inputSource}))}function L(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",F);for(let C=0;C<A.length;C++){let V=v[C];V!==null&&(v[C]=null,A[C].disconnect(V))}I=null,O=null,x.reset(),e.setRenderTarget(m),d=null,h=null,u=null,s=null,w=null,k.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){o=C,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return a||c},this.setReferenceSpace=function(C){a=C},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(m=e.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",L),s.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(E),s.renderState.layers===void 0){let V={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,V),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Hn(d.framebufferWidth,d.framebufferHeight,{format:ci,type:zi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let V=null,W=null,j=null;g.depth&&(j=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=g.stencil?or:Qs,W=g.stencil?rr:li);let K={colorFormat:t.RGBA8,depthFormat:j,scaleFactor:r};u=new XRWebGLBinding(s,t),h=u.createProjectionLayer(K),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),w=new Hn(h.textureWidth,h.textureHeight,{format:ci,type:zi,depthTexture:new ss(h.textureWidth,h.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),a=null,c=await s.requestReferenceSpace(o),k.setContext(s),k.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(C){for(let V=0;V<C.removed.length;V++){let W=C.removed[V],j=v.indexOf(W);j>=0&&(v[j]=null,A[j].disconnect(W))}for(let V=0;V<C.added.length;V++){let W=C.added[V],j=v.indexOf(W);if(j===-1){for(let ee=0;ee<A.length;ee++)if(ee>=v.length){v.push(W),j=ee;break}else if(v[ee]===null){v[ee]=W,j=ee;break}if(j===-1)break}let K=A[j];K&&K.connect(W)}}let z=new Q,B=new Q;function N(C,V,W){z.setFromMatrixPosition(V.matrixWorld),B.setFromMatrixPosition(W.matrixWorld);let j=z.distanceTo(B),K=V.projectionMatrix.elements,ee=W.projectionMatrix.elements,H=K[14]/(K[10]-1),J=K[14]/(K[10]+1),te=(K[9]+1)/K[5],fe=(K[9]-1)/K[5],Y=(K[8]-1)/K[0],ae=(ee[8]+1)/ee[0],le=H*Y,ve=H*ae,me=j/(-Y+ae),we=me*-Y;if(V.matrixWorld.decompose(C.position,C.quaternion,C.scale),C.translateX(we),C.translateZ(me),C.matrixWorld.compose(C.position,C.quaternion,C.scale),C.matrixWorldInverse.copy(C.matrixWorld).invert(),K[10]===-1)C.projectionMatrix.copy(V.projectionMatrix),C.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let de=H+me,Z=J+me,G=le-we,re=ve+(j-we),xe=te*J/Z*de,ye=fe*J/Z*de;C.projectionMatrix.makePerspective(G,re,xe,ye,de,Z),C.projectionMatrixInverse.copy(C.projectionMatrix).invert()}}function D(C,V){V===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(V.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;let V=C.near,W=C.far;x.texture!==null&&(x.depthNear>0&&(V=x.depthNear),x.depthFar>0&&(W=x.depthFar)),b.near=T.near=S.near=V,b.far=T.far=S.far=W,(I!==b.near||O!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),I=b.near,O=b.far),S.layers.mask=C.layers.mask|2,T.layers.mask=C.layers.mask|4,b.layers.mask=S.layers.mask|T.layers.mask;let j=C.parent,K=b.cameras;D(b,j);for(let ee=0;ee<K.length;ee++)D(K[ee],j);K.length===2?N(b,S,T):b.projectionMatrix.copy(S.projectionMatrix),M(C,b,j)};function M(C,V,W){W===null?C.matrix.copy(V.matrixWorld):(C.matrix.copy(W.matrixWorld),C.matrix.invert(),C.matrix.multiply(V.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(V.projectionMatrix),C.projectionMatrixInverse.copy(V.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=fl*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(h===null&&d===null))return l},this.setFoveation=function(C){l=C,h!==null&&(h.fixedFoveation=C),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=C)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let U=null;function P(C,V){if(f=V.getViewerPose(a||c),p=V,f!==null){let W=f.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let j=!1;W.length!==b.cameras.length&&(b.cameras.length=0,j=!0);for(let ee=0;ee<W.length;ee++){let H=W[ee],J=null;if(d!==null)J=d.getViewport(H);else{let fe=u.getViewSubImage(h,H);J=fe.viewport,ee===0&&(e.setRenderTargetTextures(w,fe.colorTexture,h.ignoreDepthValues?void 0:fe.depthStencilTexture),e.setRenderTarget(w))}let te=_[ee];te===void 0&&(te=new un,te.layers.enable(ee),te.viewport=new wt,_[ee]=te),te.matrix.fromArray(H.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(H.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(J.x,J.y,J.width,J.height),ee===0&&(b.matrix.copy(te.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),j===!0&&b.cameras.push(te)}let K=s.enabledFeatures;if(K&&K.includes("depth-sensing")){let ee=u.getDepthInformation(W[0]);ee&&ee.isValid&&ee.texture&&x.init(e,ee,s.renderState)}}for(let W=0;W<A.length;W++){let j=v[W],K=A[W];j!==null&&K!==void 0&&K.update(j,V,a||c)}U&&U(C,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),p=null}let k=new hu;k.setAnimationLoop(P),this.setAnimationLoop=function(C){U=C},this.dispose=function(){}}},_s=new Vt,l3=new St;function f3(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,fu(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,w,A,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&d(g,m,v)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(c(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,w,A):m.isSpriteMaterial?a(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===dn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===dn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let w=e.get(m),A=w.envMap,v=w.envMapRotation;A&&(g.envMap.value=A,_s.copy(v),_s.x*=-1,_s.y*=-1,_s.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(_s.y*=-1,_s.z*=-1),g.envMapRotation.value.setFromMatrix4(l3.makeRotationFromEuler(_s)),g.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,w,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*w,g.scale.value=A*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,w){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===dn&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let w=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function h3(i,e,t,n){let s={},r={},c=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,A){let v=A.program;n.uniformBlockBinding(w,v)}function a(w,A){let v=s[w.id];v===void 0&&(p(w),v=f(w),s[w.id]=v,w.addEventListener("dispose",g));let E=A.program;n.updateUBOMapping(w,E);let y=e.render.frame;r[w.id]!==y&&(h(w),r[w.id]=y)}function f(w){let A=u();w.__bindingPointIndex=A;let v=i.createBuffer(),E=w.__size,y=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,E,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,A,v),v}function u(){for(let w=0;w<o;w++)if(c.indexOf(w)===-1)return c.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(w){let A=s[w.id],v=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let y=0,S=v.length;y<S;y++){let T=Array.isArray(v[y])?v[y]:[v[y]];for(let _=0,b=T.length;_<b;_++){let I=T[_];if(d(I,y,_,E)===!0){let O=I.__offset,R=Array.isArray(I.value)?I.value:[I.value],L=0;for(let F=0;F<R.length;F++){let z=R[F],B=x(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,O+L,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,L),L+=B.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(w,A,v,E){let y=w.value,S=A+"_"+v;if(E[S]===void 0)return typeof y=="number"||typeof y=="boolean"?E[S]=y:E[S]=y.clone(),!0;{let T=E[S];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return E[S]=y,!0}else if(T.equals(y)===!1)return T.copy(y),!0}return!1}function p(w){let A=w.uniforms,v=0,E=16;for(let S=0,T=A.length;S<T;S++){let _=Array.isArray(A[S])?A[S]:[A[S]];for(let b=0,I=_.length;b<I;b++){let O=_[b],R=Array.isArray(O.value)?O.value:[O.value];for(let L=0,F=R.length;L<F;L++){let z=R[L],B=x(z),N=v%E,D=N%B.boundary,M=N+D;v+=D,M!==0&&E-M<B.storage&&(v+=E-M),O.__data=new Float32Array(B.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=B.storage}}}let y=v%E;return y>0&&(v+=E-y),w.__size=v,w.__cache={},this}function x(w){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=48,A.storage=48):w.isMatrix4?(A.boundary=64,A.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),A}function g(w){let A=w.target;A.removeEventListener("dispose",g);let v=c.indexOf(A.__bindingPointIndex);c.splice(v,1),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let w in s)i.deleteBuffer(s[w]);c=[],s={},r={}}return{bind:l,update:a,dispose:m}}var sa=class{constructor(e={}){let{canvas:t=m1(),context:n=null,depth:s=!0,stencil:r=!1,alpha:c=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:a=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=c;let p=new Uint32Array(4),x=new Int32Array(4),g=null,m=null,w=[],A=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Cn,this.toneMapping=es,this.toneMappingExposure=1;let v=this,E=!1,y=0,S=0,T=null,_=-1,b=null,I=new wt,O=new wt,R=null,L=new Ee(0),F=0,z=t.width,B=t.height,N=1,D=null,M=null,U=new wt(0,0,z,B),P=new wt(0,0,z,B),k=!1,C=new Wr,V=!1,W=!1,j=new St,K=new St,ee=new Q,H=new wt,J={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},te=!1;function fe(){return T===null?N:1}let Y=n;function ae(q,se){return t.getContext(q,se)}try{let q={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:a,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",ne,!1),t.addEventListener("webglcontextcreationerror",ce,!1),Y===null){let se="webgl2";if(Y=ae(se,q),Y===null)throw ae(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(q){throw console.error("THREE.WebGLRenderer: "+q.message),q}let le,ve,me,we,de,Z,G,re,xe,ye,ge,Ne,Ae,Le,at,be,Ue,ke,We,Ie,qe,je,mt,ie;function Ce(){le=new A2(Y),le.init(),je=new r3(Y,le),ve=new b2(Y,le,e,je),me=new n3(Y,le),ve.reverseDepthBuffer&&h&&me.buffers.depth.setReversed(!0),we=new P2(Y),de=new Gm,Z=new s3(Y,le,me,de,ve,je,we),G=new w2(v),re=new E2(v),xe=new z1(Y),mt=new y2(Y,xe),ye=new C2(Y,xe,we,mt),ge=new D2(Y,ye,xe,we),We=new I2(Y,ve,Z),be=new M2(de),Ne=new Hm(v,G,re,le,ve,mt,be),Ae=new f3(v,de),Le=new Xm,at=new $m(le),ke=new v2(v,G,re,me,ge,d,l),Ue=new e3(v,ge,ve),ie=new h3(Y,we,ve,me),Ie=new _2(Y,le,we),qe=new R2(Y,le,we),we.programs=Ne.programs,v.capabilities=ve,v.extensions=le,v.properties=de,v.renderLists=Le,v.shadowMap=Ue,v.state=me,v.info=we}Ce();let X=new El(v,Y);this.xr=X,this.getContext=function(){return Y},this.getContextAttributes=function(){return Y.getContextAttributes()},this.forceContextLoss=function(){let q=le.get("WEBGL_lose_context");q&&q.loseContext()},this.forceContextRestore=function(){let q=le.get("WEBGL_lose_context");q&&q.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(q){q!==void 0&&(N=q,this.setSize(z,B,!1))},this.getSize=function(q){return q.set(z,B)},this.setSize=function(q,se,he=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=q,B=se,t.width=Math.floor(q*N),t.height=Math.floor(se*N),he===!0&&(t.style.width=q+"px",t.style.height=se+"px"),this.setViewport(0,0,q,se)},this.getDrawingBufferSize=function(q){return q.set(z*N,B*N).floor()},this.setDrawingBufferSize=function(q,se,he){z=q,B=se,N=he,t.width=Math.floor(q*he),t.height=Math.floor(se*he),this.setViewport(0,0,q,se)},this.getCurrentViewport=function(q){return q.copy(I)},this.getViewport=function(q){return q.copy(U)},this.setViewport=function(q,se,he,ue){q.isVector4?U.set(q.x,q.y,q.z,q.w):U.set(q,se,he,ue),me.viewport(I.copy(U).multiplyScalar(N).round())},this.getScissor=function(q){return q.copy(P)},this.setScissor=function(q,se,he,ue){q.isVector4?P.set(q.x,q.y,q.z,q.w):P.set(q,se,he,ue),me.scissor(O.copy(P).multiplyScalar(N).round())},this.getScissorTest=function(){return k},this.setScissorTest=function(q){me.setScissorTest(k=q)},this.setOpaqueSort=function(q){D=q},this.setTransparentSort=function(q){M=q},this.getClearColor=function(q){return q.copy(ke.getClearColor())},this.setClearColor=function(){ke.setClearColor.apply(ke,arguments)},this.getClearAlpha=function(){return ke.getClearAlpha()},this.setClearAlpha=function(){ke.setClearAlpha.apply(ke,arguments)},this.clear=function(q=!0,se=!0,he=!0){let ue=0;if(q){let oe=!1;if(T!==null){let Te=T.texture.format;oe=Te===$l||Te===Jl||Te===jl}if(oe){let Te=T.texture.type,De=Te===zi||Te===li||Te===Hr||Te===rr||Te===ql||Te===Yl,Be=ke.getClearColor(),Ve=ke.getClearAlpha(),$e=Be.r,tt=Be.g,He=Be.b;De?(p[0]=$e,p[1]=tt,p[2]=He,p[3]=Ve,Y.clearBufferuiv(Y.COLOR,0,p)):(x[0]=$e,x[1]=tt,x[2]=He,x[3]=Ve,Y.clearBufferiv(Y.COLOR,0,x))}else ue|=Y.COLOR_BUFFER_BIT}se&&(ue|=Y.DEPTH_BUFFER_BIT),he&&(ue|=Y.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y.clear(ue)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",ne,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),Le.dispose(),at.dispose(),de.dispose(),G.dispose(),re.dispose(),ge.dispose(),mt.dispose(),ie.dispose(),Ne.dispose(),X.dispose(),X.removeEventListener("sessionstart",Fe),X.removeEventListener("sessionend",ct),kt.stop()};function $(q){q.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function ne(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let q=we.autoReset,se=Ue.enabled,he=Ue.autoUpdate,ue=Ue.needsUpdate,oe=Ue.type;Ce(),we.autoReset=q,Ue.enabled=se,Ue.autoUpdate=he,Ue.needsUpdate=ue,Ue.type=oe}function ce(q){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",q.statusMessage)}function _e(q){let se=q.target;se.removeEventListener("dispose",_e),Pe(se)}function Pe(q){Xe(q),de.remove(q)}function Xe(q){let se=de.get(q).programs;se!==void 0&&(se.forEach(function(he){Ne.releaseProgram(he)}),q.isShaderMaterial&&Ne.releaseShaderCache(q))}this.renderBufferDirect=function(q,se,he,ue,oe,Te){se===null&&(se=J);let De=oe.isMesh&&oe.matrixWorld.determinant()<0,Be=Td(q,se,he,ue,oe);me.setMaterial(ue,De);let Ve=he.index,$e=1;if(ue.wireframe===!0){if(Ve=ye.getWireframeAttribute(he),Ve===void 0)return;$e=2}let tt=he.drawRange,He=he.attributes.position,gt=tt.start*$e,Ct=(tt.start+tt.count)*$e;Te!==null&&(gt=Math.max(gt,Te.start*$e),Ct=Math.min(Ct,(Te.start+Te.count)*$e)),Ve!==null?(gt=Math.max(gt,0),Ct=Math.min(Ct,Ve.count)):He!=null&&(gt=Math.max(gt,0),Ct=Math.min(Ct,He.count));let Rt=Ct-gt;if(Rt<0||Rt===1/0)return;mt.setup(oe,ue,Be,he,Ve);let En,yt=Ie;if(Ve!==null&&(En=xe.get(Ve),yt=qe,yt.setIndex(En)),oe.isMesh)ue.wireframe===!0?(me.setLineWidth(ue.wireframeLinewidth*fe()),yt.setMode(Y.LINES)):yt.setMode(Y.TRIANGLES);else if(oe.isLine){let Ge=ue.linewidth;Ge===void 0&&(Ge=1),me.setLineWidth(Ge*fe()),oe.isLineSegments?yt.setMode(Y.LINES):oe.isLineLoop?yt.setMode(Y.LINE_LOOP):yt.setMode(Y.LINE_STRIP)}else oe.isPoints?yt.setMode(Y.POINTS):oe.isSprite&&yt.setMode(Y.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)yt.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(le.get("WEBGL_multi_draw"))yt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{let Ge=oe._multiDrawStarts,Ai=oe._multiDrawCounts,_t=oe._multiDrawCount,si=Ve?xe.get(Ve).bytesPerElement:1,Ns=de.get(ue).currentProgram.getUniforms();for(let zn=0;zn<_t;zn++)Ns.setValue(Y,"_gl_DrawID",zn),yt.render(Ge[zn]/si,Ai[zn])}else if(oe.isInstancedMesh)yt.renderInstances(gt,Rt,oe.count);else if(he.isInstancedBufferGeometry){let Ge=he._maxInstanceCount!==void 0?he._maxInstanceCount:1/0,Ai=Math.min(he.instanceCount,Ge);yt.renderInstances(gt,Rt,Ai)}else yt.render(gt,Rt)};function Me(q,se,he){q.transparent===!0&&q.side===In&&q.forceSinglePass===!1?(q.side=dn,q.needsUpdate=!0,uo(q,se,he),q.side=ts,q.needsUpdate=!0,uo(q,se,he),q.side=In):uo(q,se,he)}this.compile=function(q,se,he=null){he===null&&(he=q),m=at.get(he),m.init(se),A.push(m),he.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(m.pushLight(oe),oe.castShadow&&m.pushShadow(oe))}),q!==he&&q.traverseVisible(function(oe){oe.isLight&&oe.layers.test(se.layers)&&(m.pushLight(oe),oe.castShadow&&m.pushShadow(oe))}),m.setupLights();let ue=new Set;return q.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;let Te=oe.material;if(Te)if(Array.isArray(Te))for(let De=0;De<Te.length;De++){let Be=Te[De];Me(Be,he,oe),ue.add(Be)}else Me(Te,he,oe),ue.add(Te)}),A.pop(),m=null,ue},this.compileAsync=function(q,se,he=null){let ue=this.compile(q,se,he);return new Promise(oe=>{function Te(){if(ue.forEach(function(De){de.get(De).currentProgram.isReady()&&ue.delete(De)}),ue.size===0){oe(q);return}setTimeout(Te,10)}le.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let ze=null;function Oe(q){ze&&ze(q)}function Fe(){kt.stop()}function ct(){kt.start()}let kt=new hu;kt.setAnimationLoop(Oe),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(q){ze=q,X.setAnimationLoop(q),q===null?kt.stop():kt.start()},X.addEventListener("sessionstart",Fe),X.addEventListener("sessionend",ct),this.render=function(q,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(q.matrixWorldAutoUpdate===!0&&q.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(se),se=X.getCamera()),q.isScene===!0&&q.onBeforeRender(v,q,se,T),m=at.get(q,A.length),m.init(se),A.push(m),K.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),C.setFromProjectionMatrix(K),W=this.localClippingEnabled,V=be.init(this.clippingPlanes,W),g=Le.get(q,w.length),g.init(),w.push(g),X.enabled===!0&&X.isPresenting===!0){let Te=v.xr.getDepthSensingMesh();Te!==null&&Xa(Te,se,-1/0,v.sortObjects)}Xa(q,se,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(D,M),te=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,te&&ke.addToRenderList(g,q),this.info.render.frame++,V===!0&&be.beginShadows();let he=m.state.shadowsArray;Ue.render(he,q,se),V===!0&&be.endShadows(),this.info.autoReset===!0&&this.info.reset();let ue=g.opaque,oe=g.transmissive;if(m.setupLights(),se.isArrayCamera){let Te=se.cameras;if(oe.length>0)for(let De=0,Be=Te.length;De<Be;De++){let Ve=Te[De];Uf(ue,oe,q,Ve)}te&&ke.render(q);for(let De=0,Be=Te.length;De<Be;De++){let Ve=Te[De];Lf(g,q,Ve,Ve.viewport)}}else oe.length>0&&Uf(ue,oe,q,se),te&&ke.render(q),Lf(g,q,se);T!==null&&(Z.updateMultisampleRenderTarget(T),Z.updateRenderTargetMipmap(T)),q.isScene===!0&&q.onAfterRender(v,q,se),mt.resetDefaultState(),_=-1,b=null,A.pop(),A.length>0?(m=A[A.length-1],V===!0&&be.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function Xa(q,se,he,ue){if(q.visible===!1)return;if(q.layers.test(se.layers)){if(q.isGroup)he=q.renderOrder;else if(q.isLOD)q.autoUpdate===!0&&q.update(se);else if(q.isLight)m.pushLight(q),q.castShadow&&m.pushShadow(q);else if(q.isSprite){if(!q.frustumCulled||C.intersectsSprite(q)){ue&&H.setFromMatrixPosition(q.matrixWorld).applyMatrix4(K);let De=ge.update(q),Be=q.material;Be.visible&&g.push(q,De,Be,he,H.z,null)}}else if((q.isMesh||q.isLine||q.isPoints)&&(!q.frustumCulled||C.intersectsObject(q))){let De=ge.update(q),Be=q.material;if(ue&&(q.boundingSphere!==void 0?(q.boundingSphere===null&&q.computeBoundingSphere(),H.copy(q.boundingSphere.center)):(De.boundingSphere===null&&De.computeBoundingSphere(),H.copy(De.boundingSphere.center)),H.applyMatrix4(q.matrixWorld).applyMatrix4(K)),Array.isArray(Be)){let Ve=De.groups;for(let $e=0,tt=Ve.length;$e<tt;$e++){let He=Ve[$e],gt=Be[He.materialIndex];gt&&gt.visible&&g.push(q,De,gt,he,H.z,He)}}else Be.visible&&g.push(q,De,Be,he,H.z,null)}}let Te=q.children;for(let De=0,Be=Te.length;De<Be;De++)Xa(Te[De],se,he,ue)}function Lf(q,se,he,ue){let oe=q.opaque,Te=q.transmissive,De=q.transparent;m.setupLightsView(he),V===!0&&be.setGlobalState(v.clippingPlanes,he),ue&&me.viewport(I.copy(ue)),oe.length>0&&ho(oe,se,he),Te.length>0&&ho(Te,se,he),De.length>0&&ho(De,se,he),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Uf(q,se,he,ue){if((he.isScene===!0?he.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[ue.id]===void 0&&(m.state.transmissionRenderTarget[ue.id]=new Hn(1,1,{generateMipmaps:!0,type:le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float")?$r:zi,minFilter:Bn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Te=m.state.transmissionRenderTarget[ue.id],De=ue.viewport||I;Te.setSize(De.z,De.w);let Be=v.getRenderTarget();v.setRenderTarget(Te),v.getClearColor(L),F=v.getClearAlpha(),F<1&&v.setClearColor(16777215,.5),v.clear(),te&&ke.render(he);let Ve=v.toneMapping;v.toneMapping=es;let $e=ue.viewport;if(ue.viewport!==void 0&&(ue.viewport=void 0),m.setupLightsView(ue),V===!0&&be.setGlobalState(v.clippingPlanes,ue),ho(q,he,ue),Z.updateMultisampleRenderTarget(Te),Z.updateRenderTargetMipmap(Te),le.has("WEBGL_multisampled_render_to_texture")===!1){let tt=!1;for(let He=0,gt=se.length;He<gt;He++){let Ct=se[He],Rt=Ct.object,En=Ct.geometry,yt=Ct.material,Ge=Ct.group;if(yt.side===In&&Rt.layers.test(ue.layers)){let Ai=yt.side;yt.side=dn,yt.needsUpdate=!0,Nf(Rt,he,ue,En,yt,Ge),yt.side=Ai,yt.needsUpdate=!0,tt=!0}}tt===!0&&(Z.updateMultisampleRenderTarget(Te),Z.updateRenderTargetMipmap(Te))}v.setRenderTarget(Be),v.setClearColor(L,F),$e!==void 0&&(ue.viewport=$e),v.toneMapping=Ve}function ho(q,se,he){let ue=se.isScene===!0?se.overrideMaterial:null;for(let oe=0,Te=q.length;oe<Te;oe++){let De=q[oe],Be=De.object,Ve=De.geometry,$e=ue===null?De.material:ue,tt=De.group;Be.layers.test(he.layers)&&Nf(Be,se,he,Ve,$e,tt)}}function Nf(q,se,he,ue,oe,Te){q.onBeforeRender(v,se,he,ue,oe,Te),q.modelViewMatrix.multiplyMatrices(he.matrixWorldInverse,q.matrixWorld),q.normalMatrix.getNormalMatrix(q.modelViewMatrix),oe.onBeforeRender(v,se,he,ue,q,Te),oe.transparent===!0&&oe.side===In&&oe.forceSinglePass===!1?(oe.side=dn,oe.needsUpdate=!0,v.renderBufferDirect(he,se,ue,oe,q,Te),oe.side=ts,oe.needsUpdate=!0,v.renderBufferDirect(he,se,ue,oe,q,Te),oe.side=In):v.renderBufferDirect(he,se,ue,oe,q,Te),q.onAfterRender(v,se,he,ue,oe,Te)}function uo(q,se,he){se.isScene!==!0&&(se=J);let ue=de.get(q),oe=m.state.lights,Te=m.state.shadowsArray,De=oe.state.version,Be=Ne.getParameters(q,oe.state,Te,se,he),Ve=Ne.getProgramCacheKey(Be),$e=ue.programs;ue.environment=q.isMeshStandardMaterial?se.environment:null,ue.fog=se.fog,ue.envMap=(q.isMeshStandardMaterial?re:G).get(q.envMap||ue.environment),ue.envMapRotation=ue.environment!==null&&q.envMap===null?se.environmentRotation:q.envMapRotation,$e===void 0&&(q.addEventListener("dispose",_e),$e=new Map,ue.programs=$e);let tt=$e.get(Ve);if(tt!==void 0){if(ue.currentProgram===tt&&ue.lightsStateVersion===De)return zf(q,Be),tt}else Be.uniforms=Ne.getUniforms(q),q.onBeforeCompile(Be,v),tt=Ne.acquireProgram(Be,Ve),$e.set(Ve,tt),ue.uniforms=Be.uniforms;let He=ue.uniforms;return(!q.isShaderMaterial&&!q.isRawShaderMaterial||q.clipping===!0)&&(He.clippingPlanes=be.uniform),zf(q,Be),ue.needsLights=Ad(q),ue.lightsStateVersion=De,ue.needsLights&&(He.ambientLightColor.value=oe.state.ambient,He.lightProbe.value=oe.state.probe,He.directionalLights.value=oe.state.directional,He.directionalLightShadows.value=oe.state.directionalShadow,He.spotLights.value=oe.state.spot,He.spotLightShadows.value=oe.state.spotShadow,He.rectAreaLights.value=oe.state.rectArea,He.ltc_1.value=oe.state.rectAreaLTC1,He.ltc_2.value=oe.state.rectAreaLTC2,He.pointLights.value=oe.state.point,He.pointLightShadows.value=oe.state.pointShadow,He.hemisphereLights.value=oe.state.hemi,He.directionalShadowMap.value=oe.state.directionalShadowMap,He.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,He.spotShadowMap.value=oe.state.spotShadowMap,He.spotLightMatrix.value=oe.state.spotLightMatrix,He.spotLightMap.value=oe.state.spotLightMap,He.pointShadowMap.value=oe.state.pointShadowMap,He.pointShadowMatrix.value=oe.state.pointShadowMatrix),ue.currentProgram=tt,ue.uniformsList=null,tt}function Ff(q){if(q.uniformsList===null){let se=q.currentProgram.getUniforms();q.uniformsList=tr.seqWithValue(se.seq,q.uniforms)}return q.uniformsList}function zf(q,se){let he=de.get(q);he.outputColorSpace=se.outputColorSpace,he.batching=se.batching,he.batchingColor=se.batchingColor,he.instancing=se.instancing,he.instancingColor=se.instancingColor,he.instancingMorph=se.instancingMorph,he.skinning=se.skinning,he.morphTargets=se.morphTargets,he.morphNormals=se.morphNormals,he.morphColors=se.morphColors,he.morphTargetsCount=se.morphTargetsCount,he.numClippingPlanes=se.numClippingPlanes,he.numIntersection=se.numClipIntersection,he.vertexAlphas=se.vertexAlphas,he.vertexTangents=se.vertexTangents,he.toneMapping=se.toneMapping}function Td(q,se,he,ue,oe){se.isScene!==!0&&(se=J),Z.resetTextureUnits();let Te=se.fog,De=ue.isMeshStandardMaterial?se.environment:null,Be=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ur,Ve=(ue.isMeshStandardMaterial?re:G).get(ue.envMap||De),$e=ue.vertexColors===!0&&!!he.attributes.color&&he.attributes.color.itemSize===4,tt=!!he.attributes.tangent&&(!!ue.normalMap||ue.anisotropy>0),He=!!he.morphAttributes.position,gt=!!he.morphAttributes.normal,Ct=!!he.morphAttributes.color,Rt=es;ue.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Rt=v.toneMapping);let En=he.morphAttributes.position||he.morphAttributes.normal||he.morphAttributes.color,yt=En!==void 0?En.length:0,Ge=de.get(ue),Ai=m.state.lights;if(V===!0&&(W===!0||q!==b)){let Yn=q===b&&ue.id===_;be.setState(ue,q,Yn)}let _t=!1;ue.version===Ge.__version?(Ge.needsLights&&Ge.lightsStateVersion!==Ai.state.version||Ge.outputColorSpace!==Be||oe.isBatchedMesh&&Ge.batching===!1||!oe.isBatchedMesh&&Ge.batching===!0||oe.isBatchedMesh&&Ge.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&Ge.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&Ge.instancing===!1||!oe.isInstancedMesh&&Ge.instancing===!0||oe.isSkinnedMesh&&Ge.skinning===!1||!oe.isSkinnedMesh&&Ge.skinning===!0||oe.isInstancedMesh&&Ge.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&Ge.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&Ge.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&Ge.instancingMorph===!1&&oe.morphTexture!==null||Ge.envMap!==Ve||ue.fog===!0&&Ge.fog!==Te||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==be.numPlanes||Ge.numIntersection!==be.numIntersection)||Ge.vertexAlphas!==$e||Ge.vertexTangents!==tt||Ge.morphTargets!==He||Ge.morphNormals!==gt||Ge.morphColors!==Ct||Ge.toneMapping!==Rt||Ge.morphTargetsCount!==yt)&&(_t=!0):(_t=!0,Ge.__version=ue.version);let si=Ge.currentProgram;_t===!0&&(si=uo(ue,se,oe));let Ns=!1,zn=!1,Cr=!1,Pt=si.getUniforms(),vi=Ge.uniforms;if(me.useProgram(si.program)&&(Ns=!0,zn=!0,Cr=!0),ue.id!==_&&(_=ue.id,zn=!0),Ns||b!==q){me.buffers.depth.getReversed()?(j.copy(q.projectionMatrix),x1(j),v1(j),Pt.setValue(Y,"projectionMatrix",j)):Pt.setValue(Y,"projectionMatrix",q.projectionMatrix),Pt.setValue(Y,"viewMatrix",q.matrixWorldInverse);let Wi=Pt.map.cameraPosition;Wi!==void 0&&Wi.setValue(Y,ee.setFromMatrixPosition(q.matrixWorld)),ve.logarithmicDepthBuffer&&Pt.setValue(Y,"logDepthBufFC",2/(Math.log(q.far+1)/Math.LN2)),(ue.isMeshPhongMaterial||ue.isMeshToonMaterial||ue.isMeshLambertMaterial||ue.isMeshBasicMaterial||ue.isMeshStandardMaterial||ue.isShaderMaterial)&&Pt.setValue(Y,"isOrthographic",q.isOrthographicCamera===!0),b!==q&&(b=q,zn=!0,Cr=!0)}if(oe.isSkinnedMesh){Pt.setOptional(Y,oe,"bindMatrix"),Pt.setOptional(Y,oe,"bindMatrixInverse");let Yn=oe.skeleton;Yn&&(Yn.boneTexture===null&&Yn.computeBoneTexture(),Pt.setValue(Y,"boneTexture",Yn.boneTexture,Z))}oe.isBatchedMesh&&(Pt.setOptional(Y,oe,"batchingTexture"),Pt.setValue(Y,"batchingTexture",oe._matricesTexture,Z),Pt.setOptional(Y,oe,"batchingIdTexture"),Pt.setValue(Y,"batchingIdTexture",oe._indirectTexture,Z),Pt.setOptional(Y,oe,"batchingColorTexture"),oe._colorsTexture!==null&&Pt.setValue(Y,"batchingColorTexture",oe._colorsTexture,Z));let Rr=he.morphAttributes;if((Rr.position!==void 0||Rr.normal!==void 0||Rr.color!==void 0)&&We.update(oe,he,si),(zn||Ge.receiveShadow!==oe.receiveShadow)&&(Ge.receiveShadow=oe.receiveShadow,Pt.setValue(Y,"receiveShadow",oe.receiveShadow)),ue.isMeshGouraudMaterial&&ue.envMap!==null&&(vi.envMap.value=Ve,vi.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ue.isMeshStandardMaterial&&ue.envMap===null&&se.environment!==null&&(vi.envMapIntensity.value=se.environmentIntensity),zn&&(Pt.setValue(Y,"toneMappingExposure",v.toneMappingExposure),Ge.needsLights&&Ed(vi,Cr),Te&&ue.fog===!0&&Ae.refreshFogUniforms(vi,Te),Ae.refreshMaterialUniforms(vi,ue,N,B,m.state.transmissionRenderTarget[q.id]),tr.upload(Y,Ff(Ge),vi,Z)),ue.isShaderMaterial&&ue.uniformsNeedUpdate===!0&&(tr.upload(Y,Ff(Ge),vi,Z),ue.uniformsNeedUpdate=!1),ue.isSpriteMaterial&&Pt.setValue(Y,"center",oe.center),Pt.setValue(Y,"modelViewMatrix",oe.modelViewMatrix),Pt.setValue(Y,"normalMatrix",oe.normalMatrix),Pt.setValue(Y,"modelMatrix",oe.matrixWorld),ue.isShaderMaterial||ue.isRawShaderMaterial){let Yn=ue.uniformsGroups;for(let Wi=0,Xi=Yn.length;Wi<Xi;Wi++){let Of=Yn[Wi];ie.update(Of,si),ie.bind(Of,si)}}return si}function Ed(q,se){q.ambientLightColor.needsUpdate=se,q.lightProbe.needsUpdate=se,q.directionalLights.needsUpdate=se,q.directionalLightShadows.needsUpdate=se,q.pointLights.needsUpdate=se,q.pointLightShadows.needsUpdate=se,q.spotLights.needsUpdate=se,q.spotLightShadows.needsUpdate=se,q.rectAreaLights.needsUpdate=se,q.hemisphereLights.needsUpdate=se}function Ad(q){return q.isMeshLambertMaterial||q.isMeshToonMaterial||q.isMeshPhongMaterial||q.isMeshStandardMaterial||q.isShadowMaterial||q.isShaderMaterial&&q.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(q,se,he){de.get(q.texture).__webglTexture=se,de.get(q.depthTexture).__webglTexture=he;let ue=de.get(q);ue.__hasExternalTextures=!0,ue.__autoAllocateDepthBuffer=he===void 0,ue.__autoAllocateDepthBuffer||le.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ue.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(q,se){let he=de.get(q);he.__webglFramebuffer=se,he.__useDefaultFramebuffer=se===void 0},this.setRenderTarget=function(q,se=0,he=0){T=q,y=se,S=he;let ue=!0,oe=null,Te=!1,De=!1;if(q){let Ve=de.get(q);if(Ve.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(Y.FRAMEBUFFER,null),ue=!1;else if(Ve.__webglFramebuffer===void 0)Z.setupRenderTarget(q);else if(Ve.__hasExternalTextures)Z.rebindTextures(q,de.get(q.texture).__webglTexture,de.get(q.depthTexture).__webglTexture);else if(q.depthBuffer){let He=q.depthTexture;if(Ve.__boundDepthTexture!==He){if(He!==null&&de.has(He)&&(q.width!==He.image.width||q.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(q)}}let $e=q.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(De=!0);let tt=de.get(q).__webglFramebuffer;q.isWebGLCubeRenderTarget?(Array.isArray(tt[se])?oe=tt[se][he]:oe=tt[se],Te=!0):q.samples>0&&Z.useMultisampledRTT(q)===!1?oe=de.get(q).__webglMultisampledFramebuffer:Array.isArray(tt)?oe=tt[he]:oe=tt,I.copy(q.viewport),O.copy(q.scissor),R=q.scissorTest}else I.copy(U).multiplyScalar(N).floor(),O.copy(P).multiplyScalar(N).floor(),R=k;if(me.bindFramebuffer(Y.FRAMEBUFFER,oe)&&ue&&me.drawBuffers(q,oe),me.viewport(I),me.scissor(O),me.setScissorTest(R),Te){let Ve=de.get(q.texture);Y.framebufferTexture2D(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Y.TEXTURE_CUBE_MAP_POSITIVE_X+se,Ve.__webglTexture,he)}else if(De){let Ve=de.get(q.texture),$e=se||0;Y.framebufferTextureLayer(Y.FRAMEBUFFER,Y.COLOR_ATTACHMENT0,Ve.__webglTexture,he||0,$e)}_=-1},this.readRenderTargetPixels=function(q,se,he,ue,oe,Te,De){if(!(q&&q.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=de.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){me.bindFramebuffer(Y.FRAMEBUFFER,Be);try{let Ve=q.texture,$e=Ve.format,tt=Ve.type;if(!ve.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=q.width-ue&&he>=0&&he<=q.height-oe&&Y.readPixels(se,he,ue,oe,je.convert($e),je.convert(tt),Te)}finally{let Ve=T!==null?de.get(T).__webglFramebuffer:null;me.bindFramebuffer(Y.FRAMEBUFFER,Ve)}}},this.readRenderTargetPixelsAsync=async function(q,se,he,ue,oe,Te,De){if(!(q&&q.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=de.get(q).__webglFramebuffer;if(q.isWebGLCubeRenderTarget&&De!==void 0&&(Be=Be[De]),Be){let Ve=q.texture,$e=Ve.format,tt=Ve.type;if(!ve.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(se>=0&&se<=q.width-ue&&he>=0&&he<=q.height-oe){me.bindFramebuffer(Y.FRAMEBUFFER,Be);let He=Y.createBuffer();Y.bindBuffer(Y.PIXEL_PACK_BUFFER,He),Y.bufferData(Y.PIXEL_PACK_BUFFER,Te.byteLength,Y.STREAM_READ),Y.readPixels(se,he,ue,oe,je.convert($e),je.convert(tt),0);let gt=T!==null?de.get(T).__webglFramebuffer:null;me.bindFramebuffer(Y.FRAMEBUFFER,gt);let Ct=Y.fenceSync(Y.SYNC_GPU_COMMANDS_COMPLETE,0);return Y.flush(),await g1(Y,Ct,4),Y.bindBuffer(Y.PIXEL_PACK_BUFFER,He),Y.getBufferSubData(Y.PIXEL_PACK_BUFFER,0,Te),Y.deleteBuffer(He),Y.deleteSync(Ct),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(q,se=null,he=0){q.isTexture!==!0&&(kr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),se=arguments[0]||null,q=arguments[1]);let ue=Math.pow(2,-he),oe=Math.floor(q.image.width*ue),Te=Math.floor(q.image.height*ue),De=se!==null?se.x:0,Be=se!==null?se.y:0;Z.setTexture2D(q,0),Y.copyTexSubImage2D(Y.TEXTURE_2D,he,0,0,De,Be,oe,Te),me.unbindTexture()},this.copyTextureToTexture=function(q,se,he=null,ue=null,oe=0){q.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture function signature has changed."),ue=arguments[0]||null,q=arguments[1],se=arguments[2],oe=arguments[3]||0,he=null);let Te,De,Be,Ve,$e,tt,He,gt,Ct,Rt=q.isCompressedTexture?q.mipmaps[oe]:q.image;he!==null?(Te=he.max.x-he.min.x,De=he.max.y-he.min.y,Be=he.isBox3?he.max.z-he.min.z:1,Ve=he.min.x,$e=he.min.y,tt=he.isBox3?he.min.z:0):(Te=Rt.width,De=Rt.height,Be=Rt.depth||1,Ve=0,$e=0,tt=0),ue!==null?(He=ue.x,gt=ue.y,Ct=ue.z):(He=0,gt=0,Ct=0);let En=je.convert(se.format),yt=je.convert(se.type),Ge;se.isData3DTexture?(Z.setTexture3D(se,0),Ge=Y.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Z.setTexture2DArray(se,0),Ge=Y.TEXTURE_2D_ARRAY):(Z.setTexture2D(se,0),Ge=Y.TEXTURE_2D),Y.pixelStorei(Y.UNPACK_FLIP_Y_WEBGL,se.flipY),Y.pixelStorei(Y.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),Y.pixelStorei(Y.UNPACK_ALIGNMENT,se.unpackAlignment);let Ai=Y.getParameter(Y.UNPACK_ROW_LENGTH),_t=Y.getParameter(Y.UNPACK_IMAGE_HEIGHT),si=Y.getParameter(Y.UNPACK_SKIP_PIXELS),Ns=Y.getParameter(Y.UNPACK_SKIP_ROWS),zn=Y.getParameter(Y.UNPACK_SKIP_IMAGES);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Rt.width),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,Rt.height),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,Ve),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,$e),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,tt);let Cr=q.isDataArrayTexture||q.isData3DTexture,Pt=se.isDataArrayTexture||se.isData3DTexture;if(q.isRenderTargetTexture||q.isDepthTexture){let vi=de.get(q),Rr=de.get(se),Yn=de.get(vi.__renderTarget),Wi=de.get(Rr.__renderTarget);me.bindFramebuffer(Y.READ_FRAMEBUFFER,Yn.__webglFramebuffer),me.bindFramebuffer(Y.DRAW_FRAMEBUFFER,Wi.__webglFramebuffer);for(let Xi=0;Xi<Be;Xi++)Cr&&Y.framebufferTextureLayer(Y.READ_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,de.get(q).__webglTexture,oe,tt+Xi),q.isDepthTexture?(Pt&&Y.framebufferTextureLayer(Y.DRAW_FRAMEBUFFER,Y.COLOR_ATTACHMENT0,de.get(se).__webglTexture,oe,Ct+Xi),Y.blitFramebuffer(Ve,$e,Te,De,He,gt,Te,De,Y.DEPTH_BUFFER_BIT,Y.NEAREST)):Pt?Y.copyTexSubImage3D(Ge,oe,He,gt,Ct+Xi,Ve,$e,Te,De):Y.copyTexSubImage2D(Ge,oe,He,gt,Ct+Xi,Ve,$e,Te,De);me.bindFramebuffer(Y.READ_FRAMEBUFFER,null),me.bindFramebuffer(Y.DRAW_FRAMEBUFFER,null)}else Pt?q.isDataTexture||q.isData3DTexture?Y.texSubImage3D(Ge,oe,He,gt,Ct,Te,De,Be,En,yt,Rt.data):se.isCompressedArrayTexture?Y.compressedTexSubImage3D(Ge,oe,He,gt,Ct,Te,De,Be,En,Rt.data):Y.texSubImage3D(Ge,oe,He,gt,Ct,Te,De,Be,En,yt,Rt):q.isDataTexture?Y.texSubImage2D(Y.TEXTURE_2D,oe,He,gt,Te,De,En,yt,Rt.data):q.isCompressedTexture?Y.compressedTexSubImage2D(Y.TEXTURE_2D,oe,He,gt,Rt.width,Rt.height,En,Rt.data):Y.texSubImage2D(Y.TEXTURE_2D,oe,He,gt,Te,De,En,yt,Rt);Y.pixelStorei(Y.UNPACK_ROW_LENGTH,Ai),Y.pixelStorei(Y.UNPACK_IMAGE_HEIGHT,_t),Y.pixelStorei(Y.UNPACK_SKIP_PIXELS,si),Y.pixelStorei(Y.UNPACK_SKIP_ROWS,Ns),Y.pixelStorei(Y.UNPACK_SKIP_IMAGES,zn),oe===0&&se.generateMipmaps&&Y.generateMipmap(Ge),me.unbindTexture()},this.copyTextureToTexture3D=function(q,se,he=null,ue=null,oe=0){return q.isTexture!==!0&&(kr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),he=arguments[0]||null,ue=arguments[1]||null,q=arguments[2],se=arguments[3],oe=arguments[4]||0),kr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(q,se,he,ue,oe)},this.initRenderTarget=function(q){de.get(q).__webglFramebuffer===void 0&&Z.setupRenderTarget(q)},this.initTexture=function(q){q.isCubeTexture?Z.setTextureCube(q,0):q.isData3DTexture?Z.setTexture3D(q,0):q.isDataArrayTexture||q.isCompressedArrayTexture?Z.setTexture2DArray(q,0):Z.setTexture2D(q,0),me.unbindTexture()},this.resetState=function(){y=0,S=0,T=null,me.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}},ra=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ee(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rs=class extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vt,this.environmentIntensity=1,this.environmentRotation=new Vt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var No=new Q,kh=new Q,oa=class extends Zt{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(e){super.copy(e,!1);let t=e.levels;for(let n=0,s=t.length;n<s;n++){let r=t[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=e.autoUpdate,this}addLevel(e,t=0,n=0){t=Math.abs(t);let s=this.levels,r;for(r=0;r<s.length&&!(t<s[r].distance);r++);return s.splice(r,0,{distance:t,hysteresis:n,object:e}),this.add(e),this}removeLevel(e){let t=this.levels;for(let n=0;n<t.length;n++)if(t[n].distance===e){let s=t.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(e){let t=this.levels;if(t.length>0){let n,s;for(n=1,s=t.length;n<s;n++){let r=t[n].distance;if(t[n].object.visible&&(r-=r*t[n].hysteresis),e<r)break}return t[n-1].object}return null}raycast(e,t){if(this.levels.length>0){No.setFromMatrixPosition(this.matrixWorld);let s=e.ray.origin.distanceTo(No);this.getObjectForDistance(s).raycast(e,t)}}update(e){let t=this.levels;if(t.length>1){No.setFromMatrixPosition(e.matrixWorld),kh.setFromMatrixPosition(this.matrixWorld);let n=No.distanceTo(kh)/e.zoom;t[0].object.visible=!0;let s,r;for(s=1,r=t.length;s<r;s++){let c=t[s].distance;if(t[s].object.visible&&(c-=c*t[s].hysteresis),n>=c)t[s-1].object.visible=!1,t[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)t[s].object.visible=!1}}toJSON(e){let t=super.toJSON(e);this.autoUpdate===!1&&(t.object.autoUpdate=!1),t.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let c=n[s];t.object.levels.push({object:c.object.uuid,distance:c.distance,hysteresis:c.hysteresis})}return t}};var lr=class extends pn{constructor(e=null,t=1,n=1,s,r,c,o,l,a=Vn,f=Vn,u,h){super(null,c,o,l,a,f,s,r,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var As=class extends Bt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Js=new St,Bh=new St,Fo=[],Vh=new Oi,u3=new St,Nr=new bt,Fr=new ki,Xr=class extends bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new As(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,u3)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Vh.copy(e.boundingBox).applyMatrix4(Js),this.boundingBox.union(Vh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ki),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Js),Fr.copy(e.boundingSphere).applyMatrix4(Js),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,c=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[c+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Nr.geometry=this.geometry,Nr.material=this.material,Nr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Js),Bh.multiplyMatrices(n,Js),Nr.matrixWorld=Bh,Nr.raycast(e,Fo);for(let c=0,o=Fo.length;c<o;c++){let l=Fo[c];l.instanceId=r,l.object=this,t.push(l)}Fo.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new As(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new lr(new Float32Array(s*this.count),s,this.count,Zl,yi));let r=this.morphTexture.source.data.data,c=0;for(let a=0;a<n.length;a++)c+=n[a];let o=this.geometry.morphTargetsRelative?1:1-c,l=s*e;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Al=class extends _i{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},aa=new Q,ca=new Q,Hh=new St,zr=new Gr,zo=new ki,Mc=new Q,Gh=new Q,Cl=class extends Zt{constructor(e=new Lt,t=new Al){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)aa.fromBufferAttribute(t,s-1),ca.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=aa.distanceTo(ca);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,c=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(s),zo.radius+=r,e.ray.intersectsSphere(zo)===!1)return;Hh.copy(s).invert(),zr.copy(e.ray).applyMatrix4(Hh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,a=this.isLineSegments?2:1,f=n.index,h=n.attributes.position;if(f!==null){let d=Math.max(0,c.start),p=Math.min(f.count,c.start+c.count);for(let x=d,g=p-1;x<g;x+=a){let m=f.getX(x),w=f.getX(x+1),A=Oo(this,e,zr,l,m,w);A&&t.push(A)}if(this.isLineLoop){let x=f.getX(p-1),g=f.getX(d),m=Oo(this,e,zr,l,x,g);m&&t.push(m)}}else{let d=Math.max(0,c.start),p=Math.min(h.count,c.start+c.count);for(let x=d,g=p-1;x<g;x+=a){let m=Oo(this,e,zr,l,x,x+1);m&&t.push(m)}if(this.isLineLoop){let x=Oo(this,e,zr,l,p-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Oo(i,e,t,n,s,r){let c=i.geometry.attributes.position;if(aa.fromBufferAttribute(c,s),ca.fromBufferAttribute(c,r),t.distanceSqToSegment(aa,ca,Mc,Gh)>n)return;Mc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Mc);if(!(l<e.near||l>e.far))return{distance:l,point:Gh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Wh=new Q,Xh=new Q,la=class extends Cl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Wh.fromBufferAttribute(t,s),Xh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Wh.distanceTo(Xh);e.setAttribute("lineDistance",new ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fr=class extends _i{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qh=new St,Rl=new Gr,ko=new ki,Bo=new Q,qr=class extends Zt{constructor(e=new Lt,t=new fr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,c=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ko.copy(n.boundingSphere),ko.applyMatrix4(s),ko.radius+=r,e.ray.intersectsSphere(ko)===!1)return;qh.copy(s).invert(),Rl.copy(e.ray).applyMatrix4(qh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,a=n.index,u=n.attributes.position;if(a!==null){let h=Math.max(0,c.start),d=Math.min(a.count,c.start+c.count);for(let p=h,x=d;p<x;p++){let g=a.getX(p);Bo.fromBufferAttribute(u,g),Yh(Bo,g,l,s,e,t,this)}}else{let h=Math.max(0,c.start),d=Math.min(u.count,c.start+c.count);for(let p=h,x=d;p<x;p++)Bo.fromBufferAttribute(u,p),Yh(Bo,p,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,c=s.length;r<c;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Yh(i,e,t,n,s,r,c){let o=Rl.distanceSqToPoint(i);if(o<t){let l=new Q;Rl.closestPointToPoint(i,l),l.applyMatrix4(n);let a=s.ray.origin.distanceTo(l);if(a<s.near||a>s.far)return;r.push({distance:a,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}var os=class extends pn{constructor(e,t,n,s,r,c,o,l,a){super(e,t,n,s,r,c,o,l,a),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bi=class i extends Lt{constructor(e=1,t=1,n=1,s=32,r=1,c=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:c,thetaStart:o,thetaLength:l};let a=this;s=Math.floor(s),r=Math.floor(r);let f=[],u=[],h=[],d=[],p=0,x=[],g=n/2,m=0;w(),c===!1&&(e>0&&A(!0),t>0&&A(!1)),this.setIndex(f),this.setAttribute("position",new ht(u,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(d,2));function w(){let v=new Q,E=new Q,y=0,S=(t-e)/n;for(let T=0;T<=r;T++){let _=[],b=T/r,I=b*(t-e)+e;for(let O=0;O<=s;O++){let R=O/s,L=R*l+o,F=Math.sin(L),z=Math.cos(L);E.x=I*F,E.y=-b*n+g,E.z=I*z,u.push(E.x,E.y,E.z),v.set(F,S,z).normalize(),h.push(v.x,v.y,v.z),d.push(R,1-b),_.push(p++)}x.push(_)}for(let T=0;T<s;T++)for(let _=0;_<r;_++){let b=x[_][T],I=x[_+1][T],O=x[_+1][T+1],R=x[_][T+1];(e>0||_!==0)&&(f.push(b,I,R),y+=3),(t>0||_!==r-1)&&(f.push(I,O,R),y+=3)}a.addGroup(m,y,0),m+=y}function A(v){let E=p,y=new Je,S=new Q,T=0,_=v===!0?e:t,b=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,g*b,0),h.push(0,b,0),d.push(.5,.5),p++;let I=p;for(let O=0;O<=s;O++){let L=O/s*l+o,F=Math.cos(L),z=Math.sin(L);S.x=_*z,S.y=g*b,S.z=_*F,u.push(S.x,S.y,S.z),h.push(0,b,0),y.x=F*.5+.5,y.y=z*.5*b+.5,d.push(y.x,y.y),p++}for(let O=0;O<s;O++){let R=E+O,L=I+O;v===!0?f.push(L,L+1,R):f.push(L+1,L,R),T+=3}a.addGroup(m,T,v===!0?1:2),m+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yr=class i extends Bi{constructor(e=1,t=1,n=32,s=1,r=!1,c=0,o=Math.PI*2){super(0,e,t,n,s,r,c,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:c,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Pl=class i extends Lt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],c=[];o(s),a(n),f(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(c,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let A=new Q,v=new Q,E=new Q;for(let y=0;y<t.length;y+=3)d(t[y+0],A),d(t[y+1],v),d(t[y+2],E),l(A,v,E,w)}function l(w,A,v,E){let y=E+1,S=[];for(let T=0;T<=y;T++){S[T]=[];let _=w.clone().lerp(v,T/y),b=A.clone().lerp(v,T/y),I=y-T;for(let O=0;O<=I;O++)O===0&&T===y?S[T][O]=_:S[T][O]=_.clone().lerp(b,O/I)}for(let T=0;T<y;T++)for(let _=0;_<2*(y-T)-1;_++){let b=Math.floor(_/2);_%2===0?(h(S[T][b+1]),h(S[T+1][b]),h(S[T][b])):(h(S[T][b+1]),h(S[T+1][b+1]),h(S[T+1][b]))}}function a(w){let A=new Q;for(let v=0;v<r.length;v+=3)A.x=r[v+0],A.y=r[v+1],A.z=r[v+2],A.normalize().multiplyScalar(w),r[v+0]=A.x,r[v+1]=A.y,r[v+2]=A.z}function f(){let w=new Q;for(let A=0;A<r.length;A+=3){w.x=r[A+0],w.y=r[A+1],w.z=r[A+2];let v=g(w)/2/Math.PI+.5,E=m(w)/Math.PI+.5;c.push(v,1-E)}p(),u()}function u(){for(let w=0;w<c.length;w+=6){let A=c[w+0],v=c[w+2],E=c[w+4],y=Math.max(A,v,E),S=Math.min(A,v,E);y>.9&&S<.1&&(A<.2&&(c[w+0]+=1),v<.2&&(c[w+2]+=1),E<.2&&(c[w+4]+=1))}}function h(w){r.push(w.x,w.y,w.z)}function d(w,A){let v=w*3;A.x=e[v+0],A.y=e[v+1],A.z=e[v+2]}function p(){let w=new Q,A=new Q,v=new Q,E=new Q,y=new Je,S=new Je,T=new Je;for(let _=0,b=0;_<r.length;_+=9,b+=6){w.set(r[_+0],r[_+1],r[_+2]),A.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),y.set(c[b+0],c[b+1]),S.set(c[b+2],c[b+3]),T.set(c[b+4],c[b+5]),E.copy(w).add(A).add(v).divideScalar(3);let I=g(E);x(y,b+0,w,I),x(S,b+2,A,I),x(T,b+4,v,I)}}function x(w,A,v,E){E<0&&w.x===1&&(c[A]=w.x-1),v.x===0&&v.z===0&&(c[A]=E/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function m(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Zr=class i extends Pl{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var fa=class i extends Lt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,c=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:c,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(c+o,Math.PI),a=0,f=[],u=new Q,h=new Q,d=[],p=[],x=[],g=[];for(let m=0;m<=n;m++){let w=[],A=m/n,v=0;m===0&&c===0?v=.5/t:m===n&&l===Math.PI&&(v=-.5/t);for(let E=0;E<=t;E++){let y=E/t;u.x=-e*Math.cos(s+y*r)*Math.sin(c+A*o),u.y=e*Math.cos(c+A*o),u.z=e*Math.sin(s+y*r)*Math.sin(c+A*o),p.push(u.x,u.y,u.z),h.copy(u).normalize(),x.push(h.x,h.y,h.z),g.push(y+v,1-A),w.push(a++)}f.push(w)}for(let m=0;m<n;m++)for(let w=0;w<t;w++){let A=f[m][w+1],v=f[m][w],E=f[m+1][w],y=f[m+1][w+1];(m!==0||c>0)&&d.push(A,v,y),(m!==n-1||l<Math.PI)&&d.push(v,E,y)}this.setIndex(d),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(x,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Cs=class extends _i{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var jr=class extends _i{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Kl,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vt,this.combine=Wl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Vo(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function d3(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hr=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let c;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}c=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}c=n,n=0;break t}break n}for(;n<c;){let o=n+c>>>1;e<t[o]?c=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let c=0;c!==s;++c)t[c]=n[r+c];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Il=class extends hr{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Gf,endingEnd:Gf}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,c=e+1,o=s[r],l=s[c];if(o===void 0)switch(this.getSettings_().endingStart){case Wf:r=e,o=2*t-n;break;case Xf:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wf:c=e,l=2*n-t;break;case Xf:c=1,l=n+s[1]-s[0];break;default:c=e-1,l=t}let a=(n-t)*.5,f=this.valueSize;this._weightPrev=a/(t-o),this._weightNext=a/(l-n),this._offsetPrev=r*f,this._offsetNext=c*f}interpolate_(e,t,n,s){let r=this.resultBuffer,c=this.sampleValues,o=this.valueSize,l=e*o,a=l-o,f=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,p=(n-t)/(s-t),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,w=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,A=(-1-d)*g+(1.5+d)*x+.5*p,v=d*g-d*x;for(let E=0;E!==o;++E)r[E]=m*c[f+E]+w*c[a+E]+A*c[l+E]+v*c[u+E];return r}},Dl=class extends hr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,c=this.sampleValues,o=this.valueSize,l=e*o,a=l-o,f=(n-t)/(s-t),u=1-f;for(let h=0;h!==o;++h)r[h]=c[a+h]*u+c[l+h]*f;return r}},Ll=class extends hr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},fi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ll(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Il(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yo:t=this.InterpolantFactoryMethodDiscrete;break;case ll:t=this.InterpolantFactoryMethodLinear;break;case Ya:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return ll;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,c=s-1;for(;r!==s&&n[r]<e;)++r;for(;c!==-1&&n[c]>t;)--c;if(++c,r!==0||c!==s){r>=c&&(c=Math.max(c,1),r=c-1);let o=this.getValueSize();this.times=n.slice(r,c),this.values=this.values.slice(r*o,c*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let c=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(c!==null&&c>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,c),e=!1;break}c=l}if(s!==void 0&&d3(s))for(let o=0,l=s.length;o!==l;++o){let a=s[o];if(isNaN(a)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,a),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ya,r=e.length-1,c=1;for(let o=1;o<r;++o){let l=!1,a=e[o],f=e[o+1];if(a!==f&&(o!==1||a!==e[0]))if(s)l=!0;else{let u=o*n,h=u-n,d=u+n;for(let p=0;p!==n;++p){let x=t[u+p];if(x!==t[h+p]||x!==t[d+p]){l=!0;break}}}if(l){if(o!==c){e[c]=e[o];let u=o*n,h=c*n;for(let d=0;d!==n;++d)t[h+d]=t[u+d]}++c}}if(r>0){e[c]=e[r];for(let o=r*n,l=c*n,a=0;a!==n;++a)t[l+a]=t[o+a];++c}return c!==e.length?(this.times=e.slice(0,c),this.values=t.slice(0,c*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=ll;var Rs=class extends fi{constructor(e,t,n){super(e,t,n)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Yo;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ul=class extends fi{};Ul.prototype.ValueTypeName="color";var Nl=class extends fi{};Nl.prototype.ValueTypeName="number";var Fl=class extends hr{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,c=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),a=e*o;for(let f=a+o;a!==f;a+=4)Tt.slerpFlat(r,0,c,a-o,c,a,l);return r}},ha=class extends fi{InterpolantFactoryMethodLinear(e){return new Fl(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends fi{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="string";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Yo;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var zl=class extends fi{};zl.prototype.ValueTypeName="vector";var Ol=class{constructor(e,t,n){let s=this,r=!1,c=0,o=0,l,a=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,c,o),r=!0},this.itemEnd=function(f){c++,s.onProgress!==void 0&&s.onProgress(f,c,o),c===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,u){return a.push(f,u),this},this.removeHandler=function(f){let u=a.indexOf(f);return u!==-1&&a.splice(u,2),this},this.getHandler=function(f){for(let u=0,h=a.length;u<h;u+=2){let d=a[u],p=a[u+1];if(d.global&&(d.lastIndex=0),d.test(f))return p}return null}}},p3=new Ol,kl=class{constructor(e){this.manager=e!==void 0?e:p3,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};kl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jr=class extends Zt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},ua=class extends Jr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},wc=new St,Zh=new Q,jh=new Q,da=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wr,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zh.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zh),jh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jh),t.updateMatrixWorld(),wc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Jh=new St,Or=new Q,Sc=new Q,Bl=class extends da{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Je(4,2),this._viewportCount=6,this._viewports=[new wt(2,1,1,1),new wt(0,1,1,1),new wt(3,1,1,1),new wt(1,1,1,1),new wt(3,0,1,1),new wt(1,0,1,1)],this._cubeDirections=[new Q(1,0,0),new Q(-1,0,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,1,0),new Q(0,-1,0)],this._cubeUps=[new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,1,0),new Q(0,0,1),new Q(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Or.setFromMatrixPosition(e.matrixWorld),n.position.copy(Or),Sc.copy(n.position),Sc.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Sc),n.updateMatrixWorld(),s.makeTranslation(-Or.x,-Or.y,-Or.z),Jh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh)}},pa=class extends Jr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bl}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Vl=class extends da{constructor(){super(new na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ma=class extends Jr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new Vl}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ef="\\[\\]\\.:\\/",m3=new RegExp("["+ef+"]","g"),tf="[^"+ef+"]",g3="[^"+ef.replace("\\.","")+"]",x3=/((?:WC+[\/:])*)/.source.replace("WC",tf),v3=/(WCOD+)?/.source.replace("WCOD",g3),y3=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tf),_3=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tf),b3=new RegExp("^"+x3+v3+y3+_3+"$"),M3=["material","materials","bones","map"],Hl=class{constructor(e,t,n){let s=n||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Dt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(m3,"")}static parseTrackName(e){let t=b3.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);M3.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let c=0;c<r.length;c++){let o=r[c];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let a=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===a){a=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(a!==void 0){if(e[a]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[a]}}let c=e[s];if(c===void 0){let a=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+a+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=c,this.propertyIndex=r}else c.fromArray!==void 0&&c.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=c):Array.isArray(c)?(l=this.BindingType.EntireArray,this.resolvedProperty=c):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Hl;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Bg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Is={velshari:[16624754,3619440,16755540,5864703],lumen:[5470655,462391,16759875,5742591],stone:[13140320,3358818,16755283,5677055],myco:[6567824,592422,16734657,1765119],thal:[1204876,202027,4322047,13981167],skaari:[10996198,4608902,16757084,7462911],arb:[12098421,3360360,16762460,7331071],rem:[8541522,1976125,16731673,9684731],choir:[2571392,462124,16749625,3710975],arch:[8938586,1121596,16757049,5950207]};for(let i in Is)Is[i]=Is[i].map(e=>new Ee(e));function gu(i,e,t,n,s,r,c){let[o,l,a,f]=Is[i];t.fog.color.lerp(o,e*.86).multiplyScalar(1-.56*c*e),t.fog.density+=(.00385-t.fog.density)*e,n.color.lerp(f,.47*e),n.intensity*=1-.52*e,s.color.lerp(a,.51*e),s.intensity*=1-.27*e,r.zenith.value.lerp(l.clone().convertLinearToSRGB(),e),r.veil.value+=(.86-r.veil.value)*e}function xu(i,e){let t=i.material,n=t.onBeforeCompile;t.flatShading=!1,t.customProgramCacheKey=()=>"emissary-21",t.onBeforeCompile=s=>{n(s),s.uniforms.sunEdge={value:Is[e][2]},s.uniforms.skyEdge={value:Is[e][3]},s.vertexShader=`varying vec3 shellPoint;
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
  `)}}function vu(i,e,t,n,s){let[,,r,c]=Is[e.alien],o=5+e.id%6,l=(a,f)=>{let u=t+f*Math.cos(a),h=n+f*Math.sin(a);return[u,s(u,h)+.16,h]};for(let a=0;a<o*8;a++){let f=Math.PI*2*a/(o*8),u=Math.PI*2*(a+1)/(o*8),h=(d,p,x)=>{i.tri(l(f,d),l(u,d),l(f,d+p),x),i.tri(l(u,d),l(u,d+p),l(f,d+p),x)};h(4.24,.046,r),h(4.55,.033,c),a%4===0&&i.tri(l(f,4.1),l(u,4.1),l((f+u)/2,a%8===0?3.31:3.81),a%8===0?c:r)}}var{PI:Ln,sin:st,cos:rt,floor:w3,abs:nf}=Math,mn=Ln*2,S3={velshari:"f3cd83 583561 244baf d68a37 61f7ff",lumen:"ffe3af a75073 fb9993 ffbe56 fff7c0",stone:"715661 302d43 464055 d98546 6ce4ff",myco:"b782bf 513855 643c99 e891c7 f2adff",thal:"276388 172c49 1070cf e85260 60f7fc",skaari:"7e849d 342e43 35476a c32637 ffc860",arb:"f4edd5 134859 307762 e6af4f 6dffb7",rem:"586377 1a2032 383a52 b03333 ff7048",choir:"64c9e2 373073 3353b6 f8c453 bcffff",arch:"89334b 351d3f 62214c e58041 edb0ff"},yu=Object.fromEntries(Object.entries(S3).map(([i,e])=>[i,e.split(" ").map(t=>"#"+t)])),T3=Object.fromEntries(Object.entries(yu).map(([i,e])=>[i,new Ee(e[4]).multiplyScalar(2.2)])),Qr=i=>yu[i];function E3(i,e,t,n,s,r){let c=rt(s),o=st(s),l=(v,E,y)=>[e+r*(c*v+o*y),t+r*E,n+r*(c*y-o*v)],a=(v,E,y,S,T,_,b,I,O=0)=>i.part(v,E,...l(y,S,T),r*_,r*b,r*I,s+O),f=(...v)=>a("box",...v);function u(v,E,y,S,T,_=T,b=T){if(T>.74)return a("ball",v,E,y,S,T,_,b);let I=[E,y+_,S],O=[E-T,y-_*.51,S+b],R=[E+T,y-_*.51,S+b],L=[E,y-_*.51,S-b];d(v,I,O,R),d(v,I,R,L),d(v,I,L,O),d(v,L,R,O)}let h=(v,E,y,S,T,_)=>a("cylinder",v,E,y,S,T,_,T),d=(v,E,y,S)=>i.tri(l(...E),l(...y),l(...S),v),p=(v,E,y,S,T)=>{d(v,E,y,S),d(v,E,S,T)};function x(v,[E,y,S],[T,_,b],I){let O=Math.abs(y-_)>Math.abs(E-T),R=(L,F,z,B)=>[L+(O?B:0),F+(O?0:B),z];p(v,R(E,y,S,-I),R(E,y,S,I),R(T,_,b,I),R(T,_,b,-I)),Math.abs(b-S)>Math.abs(_-y)+Math.abs(T-E)?p(v,[E-I,y,S],[E+I,y,S],[T+I,_,b],[T-I,_,b]):p(v,[E,y,S-I],[E,y,S+I],[T,_,b+I],[T,_,b-I])}function g(v,E,y,S,T,_,b,I=0,O=0,R=mn,L=20){let F=(z,B)=>{let N=(T+B)*rt(z),D=(_+B)*st(z);return[E+N*rt(I)+D*st(O)*st(I),y+D*rt(O),S-N*st(I)+D*st(O)*rt(I)]};for(let z=0;z<L;z++){let B=z*R/L,N=B+R/L;p(v,F(B,b),F(B,-b),F(N,-b),F(N,b))}}function m(v,E,y,S=10,T=0){let _;for(let[b,I,O,R=0,L=0,F=1]of y){let z=[];for(let B=0;B<S;B++){let N=mn*B/S,D=I*(1+T*(st(3*N+b*.13)+.5*rt(5*N-b*.1)));z.push([v+R+D*st(N),b,E+L+F*D*rt(N)])}if(_)for(let B=0;B<S;B++){let N=(B+1)%S;I?p(O,_[B],_[N],z[N],z[B]):d(O,_[B],_[N],z[B])}_=z}}function w(v,E,y,S,T,_,b,I,O,R,L=0,F=!1){let z=(B,N,D=1)=>{let M=T+(_-T)*N/R,U=b+(I-b)*B/O,P=E*D*rt(M)*st(U),k=E*D*st(M);return[P*rt(L)-k*st(L),v+P*st(L)+k*rt(L),E*D*rt(M)*rt(U)]};for(let B=0;B<R;B++)for(let N=0;N<O;N++){let D=F?.04:0;p((N+3*B)%5?y:S,z(N,B),z(N+1-D,B),z(N+1-D,B+1-D),z(N,B+1-D)),F&&(N*7+B*3)%4===0&&p(F,z(N+.14,B+.24,1.01),z(N+.33,B+.24,1.01),z(N+.33,B+.35,1.01),z(N+.14,B+.35,1.01))}}function A(v,E,y,S,T,_,b){p(_,[v-S,E,y],[v+S,E,y],[v+S,E+T,y],[v-S,E+T,y]);for(let I=0;I<6;I++){let O=R=>[v+S*rt(R),E+T+S*st(R),y];d(_,[v,E+T,y],O(I*Ln/6),O((I+1)*Ln/6))}b&&g(b,v,E+T,y+.03,S,S,S*.13,0,0,Ln,8)}return{part:a,box:f,post:h,orb:u,tri:d,panel:p,spar:x,halo:g,loft:m,shell:w,arch:A}}function sf(i,e,t,n,s,r,c,o,l=!1,a="house"){let f=e.alien,[u,h,d,p,x]=Qr(f),g=T3[f],{part:m,box:w,post:A,orb:v,tri:E,panel:y,spar:S,halo:T,loft:_,shell:b,arch:I}=E3(i,t,n,s,r,c),O=a==="heart",R=a==="shed",L=w3(nf(st(t*.131+s*.817))*4),F=O?17:R?7:l?14:8+L*1.41,z=O?24:o?10:7,B=[-1,1],N="#fffce4",D="#ffbd55",M=new Ee("#ffdb82").multiplyScalar(2.1),U=(C,V,W=0)=>{for(let j=0;j<C;j++){let K=j*mn/C+W;V(st(K),rt(K),j,K)}};if(e.wet||f==="thal"){A(h,0,.12,0,8.3,1.07);for(let C of B)for(let V of B)w(h,5*C,-2,5*V,1.65,5,1.65)}else A(h,0,-1.25,0,8,3.7);function P(C,V=R?3:1.72){if(o){w(h,0,2.05,C-1.78,V*2,3.6,3.51);for(let W=0;W<6;W++){let j=(K,ee)=>[V*rt(K*Ln/6),3.86+V*st(K*Ln/6),C-ee];y(d,j(W,0),j(W+1,0),j(W+1,3.47),j(W,3.47))}I(0,.42,C,V,3.44,h,p);for(let W of B)S(p,[W*V,.36,C+.08],[W*V,3.94,C+.08],.22),S(g,[W*.31,1.9,C+.07],[W*.31,3,C+.07],.072);w(u,0,.31,C+.47,V*2+.9,.59,1.66)}}function k(C=5.65){_(0,0,[[.4,C+1.4],[1,C+.5,d],[5.2,C*.81,h],[6.12,C+.4,p],[6.51,C+.4,x],[7,0,d]],z),P(C+.5)}switch(f){case"velshari":{let W=function(K,ee,H,J){return[K*H,C+ee*H*.2+J,ee*H]};k();let C=O?15:F+1,V=O?9:8.25;_(0,0,[[6,4],[7,2,u],[C,1.24,d]],z),m(o?"round":"ball","#198eaa",0,C,0,4,4,4),U(O?37:o?9:4,(K,ee,H)=>{let J=1.03*st(H*2.46),te=rt(J),fe=K*te,Y=ee*te,ae=4.73+1.64*nf(rt(H*1.9));o&&v(H%2?"#64a978":"#acce86",3.65*fe,C+3.65*st(J),3.65*Y,.88,.82,.89),S(H%3?D:g,[3.54*fe,C+3.54*st(J),3.54*Y],[ae*fe,C+ae*st(J),ae*Y],.18)});let j=O?64:o?24:16;U(j,(K,ee,H,J)=>{let te=st(J+mn/j),fe=rt(J+mn/j),Y=(le,ve)=>W(K,ee,le,ve),ae=(le,ve)=>W(te,fe,le,ve);if(y("#6984a9",Y(V,-.65),Y(V,.65),ae(V,.65),ae(V,-.65)),y("#c2d4ff",Y(V,.65),Y(V-1,.65),ae(V-1,.65),ae(V,.65)),y(h,Y(V,-.65),Y(V-1,-.65),ae(V-1,-.65),ae(V,-.65)),o){let le=ve=>W(st(J+mn/j*.68),rt(J+mn/j*.68),V+.07,ve);y(M,Y(V+.07,-.4),Y(V+.07,.27),le(.27),le(-.4))}H%(j/8)||S("#b4ceff",Y(3.7,0),Y(V,0),.107)});for(let K of B)(O||l)&&_(K*5.37,-3,[[.45,2],[C*.59,1.2,d],[C+.4,.71,p],[C+1,.91,g],[C+5.4,0,p]],6);if(O)for(let K of B){T("#a2d2ff",K*8,14+K*7,2,3.47,3.47,.051,.24,.35),w(p,K*8,14+K*7,2,2,.8,.89);for(let ee of B)S(u,[K*8,14+K*7,2],[K*8+3.33*ee,14+K*7,2-.8*ee],.035)}break}case"lumen":{let C=O?18:F+2,V=O?12:8.78;(O||l)&&(b(C-1,V*.73,"#384796","#c080da",.16,1.56,0,mn,O?28:12,O?6:3,0,g),T(M,0,C+.44,0,V*.75,V*.75,.131,0,1.54,mn,36)),_(0,0,[[.46,4.5],[1.6,3,p],[4,1.85,d],[C-3,1.35,u],[C,4,N]],z),P(4.3),m(o?"round":"ball",M,0,C,0,3.6,2.32,3.6);let W=O?36:o?11:5;U(W,(j,K,ee,H)=>{let J=C-4.7+1.85*rt(H*3+L),te=.7+.3*st(H*7),fe=[0,C+1,0];for(let ae=1;ae<=4;ae++){let le=H+ae*.135,ve=[V*ae*.25*st(le),C+1+1.9*st(Ln*ae*.25)+(J-C-1)*ae*ae/16,V*ae*.25*rt(le)];if(S(N,fe,ve,.053),o&&ae<4&&(O||ae===2)&&v([u,d,g][(ae+ee)%3],...ve,.67*te,.95*te,.67*te),O||ae===4){let me=2*Ln/W;S("#ffc3c9",ve,[V*ae*.25*st(le+me),ve[1]+1.85*(rt((H+me)*3+L)-rt(H*3+L))*ae*ae/16,V*ae*.25*rt(le+me)],.031)}fe=ve}let Y=Math.max(1,J-1.8-nf(rt(ee*4))*6);S(p,fe,[fe[0]*.97,Y,fe[2]*.97],.049),o&&v(M,fe[0]*.97,Y,fe[2]*.97,.22,.31,.22)});break}case"skaari":case"stone":{let C=f==="stone",V=O?4:l?3:F>10?2:1,W=5.25,j=1+V*W,K=C?8.23:7.9,ee=5.79;for(let H=0;H<V;H++){let J=1+W*H,te=K-H*(C?.14:.71),fe=ee-H*.47;if(_(0,0,[[J-.6,te,h,0,-1,.68],[J+2.48,te-.24,H%2?h:d,0,-1,.68],[J+2.82,te-.09,u,0,-1,.68],[J+W-.57,te-.6,H%2?d:h,0,-1,.68],[J+W-.55,0,u,0,-1]],8,.042),w(h,0,J+2.17,fe-.97,te*1.52,4.97,2.94),w(u,0,J,fe+.38,te*1.74,.52,2.96),C)for(let Y of B){let ae=Y*3.52;if(I(ae,J+.32,fe+.58,2.26,1.44,"#ff9639","#6e3823"),o){I(ae,J+.32,fe+.65,1.65,1,M);for(let le=-1;le<=1;le++)S(h,[ae+le*1.45,J+.3,fe+.71],[ae+le*1.45,J+3.1,fe+.71],.107);S(h,[ae-2.22,J+1.71,fe+.74],[ae+2.22,J+1.71,fe+.74],.109)}}else{for(let Y=-2;Y<=2;Y++){let ae=te*.274*Y;I(ae,J+.32,fe+.58,te*.105,2.42,Y%2?M:"#ff9039")}if(o||l){let Y=te*.61;S(h,[Y,J,fe+1.65],[Y,J+6.74,fe+1.65],.105),E(p,[Y,J+6.73,fe+1.65],[Y+2.9,J+5.64,fe+1],[Y,J+4.76,fe+1.65])}}}if(C){for(let J of B)S(h,[J*1,1,7.45],[J*1,j+4,5.5],.16),S(p,[J*3,j,1],[-J*.88,j+5,1],.24);w(p,0,j+5,1,3,.67,1.23);let H=j*.69+1.3;w(h,0,H,6.49,1.78,3.22,1.39),w(M,0,H,7.21,1.34,1.26,.14)}else _(0,0,[[j-.69,K-V*.73],[j+1,4.39,d,-1,-1],[j+3+L,0,u,-2,-2]],7,.1);P(7.41,C?1.22:1.39);break}case"myco":{let V=function(W,j,K,ee,H){let J=H?z:8;_(W,j,[[.32,ee*.72],[K*.27,ee*.39,h],[K*.61,ee*.2,d,.4],[K*.83,ee*.43,u],[K*.92,ee*.84,d],[K,ee,h],[K+.31,ee,g],[K+ee*.24,ee*.66,"#873ed9"],[K+ee*.34,0,h]],J,.073),H&&o&&U(O?24:9,(te,fe,Y,ae)=>{let le=[te*1.92,K*.58,fe*1.92],ve=[te*4.26,K*.84,fe*4.26],me=[te*8.04,K+.09,fe*8.04];S(Y%2?p:h,le,ve,.179),S(h,ve,me,.18);let we=Y%2?g:"#36e6ff";if(S(we,ve,[st(ae+.28)*7.76,K,rt(ae+.28)*7.76],.064),v(we,te*5.92,K*.9,fe*5.92,.21,.45,.21),O){let de=ae+1.43;S(p,[te*2,K*.32,fe*2],[st(de)*2.58,K*.73,rt(de)*2.58],.123),S("#8dfdff",[te*6.55,1,fe*6.55],[te*2.4,K*.5,fe*2.4],.054)}})},C=1.32*F;V(0,0,C,7.8,!0),U(O?6:o?3:2,(W,j,K)=>{let ee=C*(.3+.13*(K%3)),H=O?8:5.38;if(V(W*H,j*H,ee,O?4:2.85,!1),O){let J=(K+.5)*Ln/3+1,te=[st(J)*7,ee*.86,rt(J)*7];S(g,[W*H,ee,j*H],te,.068),S(g,te,[st(J+.524)*H,C*(.3+.13*((K+1)%3)),rt(J+.524)*H],.068)}},1),P(5.83);break}case"thal":{let V=function(W,j,K,ee,H){if(_(W,j,[[0,ee],[1,ee,"#fa6232"],[2,ee*.95,h],[K*.47,ee*.66,"#173a51"],[K*.59,ee*.57,h],[K*.61,ee*.61,u],[K*.86,ee*.33,h],[K,ee*.22,d],[K+.5,0,p]],H,.106),o&&H>8)for(let J=1;J<=3;J++)U(O?9:3,(te,fe,Y)=>{let ae=K*.23*J,le=ee*(1-.19*J),ve=Y%2?g:M;v("#2181c5",te*le,ae,fe*le,le*.56,le*.43,le*.56),v(ve,te*le*1.47,ae+.11,fe*le*1.47,.34,.33,.34)},J*1.1)},C=F*1.42;V(0,-1,C,5.43,z);for(let W of B)V(W*5.34,-2,C*(.6+.19*W),2.93,7);if(o&&U(O?30:14,(W,j,K,ee)=>{if(j>.93)return;let H=W*7.26,J=j*7.26,te=2.45+1.84*st(K*1.74);S("#f2d9bb",[H,0,J],[H+.39,te,J],.08),S("#f2d9bb",[H+.39,te,J],[H+.18,te+.58,J+.2],.08),v("#ff455d",H+.18,te+.57,J+.2,.28,.54,.28)}),P(5.12),O)for(let W=0;W<3;W++)T(g,0,C+W*1.35,0,3+W*1.5,3+W*1.5,.067,0,1.43);break}case"arb":{let C=F+4;_(0,0,[[.32,7.7],[2,6.64,p],[6,5.71,"#33415b"],[C*.8,1.76,h],[C,0,u]],z);let V=O?18:o?9:5;U(V,(W,j,K)=>{let ee=C*(K%2?.92:1.4),H=[6.92*W,1,6.92*j],J=[4.81*W,ee*.63,4.81*j],te=[6.09*W,ee,6.09*j],fe=[J[0]-j*1.11,J[1],J[2]+W*1.11],Y=[J[0]+j*1.11,J[1],J[2]-W*1.11];E("#29334b",H,fe,Y),E("#596889",fe,Y,te),S(p,H,J,.104),S(p,J,te,.095),o&&(S("#59cfff",[H[0],2,H[2]],fe,.06),v(M,...J,.28,.57,.28))},Ln/V),P(7.17),m(o?"round":"ball",g,0,C,0,3.96,3.96,3.96);for(let W of B)b(C,5.11+W*.55,"#15283a",h,-.18,.18,.21,mn-.4,O?30:14,2,.65*W,o?g:!1);O&&U(6,(W,j,K)=>{_(8.19*W,8.19*j,[[1,1.4],[11,.78,h],[12,1.1,p],[12.4,.93,g],[18,0,"#354466"]],6)},Ln/6);break}case"rem":{let C=F*.78;_(0,0,[[.5,6],[C*.49,7.47,"#363645",-.3,0,.86],[C*.78,7.26,u,.55,0,.9],[C*1.19,6.38,d,-.87],[C*1.49,4.58,"#484253",.46],[C*1.62,0,h,2]],z,.143),o&&U(O?18:9,(W,j,K,ee)=>{let H=[W*7.66,1,j*7.66],J=[W*8.2,C*.68,j*8.2],te=[W*5.3+.3,C*1.44,j*5.3];S(p,H,J,.046),S(p,J,te,.054),S(p,J,[st(ee+mn/(O?18:9))*8.2,C*.68,rt(ee+mn/(O?18:9))*8.2],.057),v(g,...J,.176,.19,.176),v(h,6*W,C*(.69+.38*st(K*5)),6*j,1.23,1.76,1.47)});let V=C*1.05+1.33;if(v(h,0,V,6.31,3.01,3.05,1.42),v("#e71c1b",0,V,7.28,2.26,2.24,.93),v(g,0,V,7.94,1.4,1.33,.53),T(p,0,V,7.42,2.66,2.66,.19),P(7.84),O)for(let W=0;W<9;W++)for(let j=0;j<3;j++){let K=W*1.26,ee=j*1.65,H=22+W*.72+j*1.21;v(h,K,H,ee,.76,.5,.62),v(g,K,H,ee+.52,.19);for(let J of B)S(u,[K,H,ee],[K-.48,H-.58,ee+J*.91],.063)}break}case"choir":{let C=F*.47;_(0,0,[[.5,7.56],[C,7.91,d],[C+2,7.26,u],[C+4.34,5.25,"#639dff"],[C+5.56,0,x]],z),P(8);let V=O?9:o?5:3;for(let W=0;W<V;W++){let j=W*Ln/V,K=F*(.73+.32*rt(W*2.44+L)),ee=6.93,H=.39*st(W*1.65+L),J=(Y,ae)=>[ee*rt(Y)*rt(j)+ae*st(j),C+K*st(Y),-ee*rt(Y)*st(j)+ae*rt(j)],te=O?32:o?12:8,fe;for(let Y=0;Y<=te;Y++){let ae=Y*Ln/te,le=K*st(ae)*H,ve=J(ae,le);Y&&S(W%2?g:M,fe,ve,O?.21:.11),o&&Y%3===0&&v(g,...ve,.19),Y&&o&&S("#69beff",J(ae-Ln/te,le-.45*rt(ae*11)),J(ae,le+.45*rt(ae*11)),.06),fe=ve}}if(O){m("round",M,0,C+6,0,1.84,1.94,1.84);for(let W=0;W<7;W++){let j;for(let K=0;K<29;K++){let ee=K*.39,H=K*.19+W*mn/7,J=[ee*st(H),C+6+ee*rt(H),2*st(K*.41)];K&&S(W%2?g:M,j,J,.081),j=J}}}break}case"arch":{k(5.03);let C=F+2,V=7.51;O&&(T(M,0,8,0,4,4,.21,0,1.54),U(7,(j,K)=>S("#83b7ff",[j*4,8,K*4],[j*1.6,C-6,K*1.6],.067))),m(o?"round":"ball",M,0,C,0,3.78,3.78,3.78);let W=O?36:o?12:8;for(let j=0;j<(o?2:1);j++){let K=V-1.77*j,ee=j?"#ba4327":"#631f23",H=.81-j*.39,J=j?.61:.32;b(C,K,ee,j?"#ea7632":"#461629",-1.52,1.52,H,mn-H,W,O?12:o?7:4,J,o?M:!1);for(let te of B)b(C,K,ee,p,te*H*.85,te*1.52,-H,H,O?9:4,O?4:2,J)}T(p,0,C,0,8.92,8.92,.18,.18,1.33),o&&T("#80deff",0,C,0,8.47,8.47,.074,.18,1.33),O&&(T(h,0,C+5,0,11,11,.61,0,1.48,mn,48),T(M,0,C+5,0,11,11,.12,0,1.45,mn,48),U(16,(j,K)=>S(p,[j*7,C+1,K*7],[j*11,C+5,K*11],.079)));break}}}function _u(i,e,t,n,s){i.blocks.push([t,s,23]),sf(i,e,t,n,s,0,2.6,!0,!0,"heart")}var{sin:Ze,cos:vt,PI:Ds,hypot:A3,min:C3,max:Yg}=Math,Un=Ds*2,R3={velshari:"Unfurl the magsail",lumen:"Flash the light lattice",stone:"Launch an ore capsule",myco:"Awaken the spore pod",thal:"Send a sonar pulse",skaari:"Signal a flyby",arb:"Energize the force cage",rem:"Assemble a probe",choir:"Call a stellar flare",arch:"Run a forecast"};function bu(i,e,t){let n,s,r=-20,c=0,o=(l,a,f,u)=>{let h=a?.alien&&a.sites.find(m=>m.kind==="farm"),d=h?A3(f-a.x-h.x,u-a.y-h.z):1/0;if(s&&(a!==n||d>360)&&(i.remove(s.root),s.root.traverse(m=>{m.geometry&&m.geometry.dispose()}),n=s=null),d>360)return"";s||(n=a,r=-20,s=P3(e,a.alien),s.root.position.set(a.x+h.x,t(a,h.x,h.z),a.y+h.z),i.add(s.root)),c=l;let p=l-r,x=p>=0&&p<6,g=x?p/6:l%18/18;return s.tick(g,l,x?Ze(Ds*g):0),d<94?R3[a.alien]:""};return o.activate=()=>{s&&(r=c)},o}function P3(i,e){let t=new lt,n=new i,s=new i,r=new i,[c,o,l,a,f]=Qr(e),u=new Ee(f).multiplyScalar(2.8),h=new Ee("#ffbb48").multiplyScalar(2.5),d=new Ee("#48ebff").multiplyScalar(2.6),p=(T,_,b,I,O,R,L=R,F=R)=>T.part("round",_,b,I,O,R,L,F),x=(T,_,b,I,O,R,L,F,z=0)=>T.part("box",_,b,I,O,R,L,F,z);function g(T,_,b,I,O=40){for(let R=0;R<O;R++){let L=Un*R/O,F=Un*(R+1)/O;T.tri(b(L,-I),b(L,I),b(F,I),_),T.tri(b(L,-I),b(F,I),b(F,-I),_)}}let m=(T,_,b,I,O=b)=>g(T,_,(R,L)=>[(b+L)*vt(R),I+(O+L)*Ze(R),0],.31),w=(T,_,b,I)=>g(T,_,(O,R)=>[(b+R)*vt(O),I,(b+R)*Ze(O)],.48),A=T=>{let _=T.finish();return _.castShadow=!1,t.add(_),_},v=(T,_,b,I,O=1)=>{T.position.set(_,b,I),T.scale.setScalar(O)},E;for(let T of[-1,1])for(let _ of[-16,18]){let b=T*17;n.part("cylinder",o,b,1,_,3,4,3);for(let I=0;I<6;I++){let O=Un*I/6,R=vt(O),L=Ze(O);n.bar(c,[b+3.2*R,.25,_+3.2*L],[b+1.48*R,4.4,_+1.48*L],.29),n.bar(a,[b+1.48*R,4.4,_+1.48*L],[b+.43*R,6.2,_+.43*L],.11)}n.part("cylinder",a,b,3,_,3.3,.7,3.3),p(n,u,b,4.2,_,1.25,1.8,1.25)}switch(e){case"velshari":for(let T of[18.7,19.4,19.7])g(s,T>19?d:a,(_,b)=>[(T+b)*vt(_),(T+b)*Ze(_)*.68,.38*Ze(6*_)],.068,88);m(s,d,19,0,11),m(s,a,18.4,0,10.5);for(let T=0;T<12;T++){let _=T*Un/12;s.bar(a,[0,0,5],[19*vt(_),11*Ze(_),0],.09)}p(s,a,0,0,5,6,1.8,2.8);for(let T=-2;T<=2;T++)x(s,l,2*T,.6,7,1.6,1.7,1.5);r.part("cone",d,0,0,0,2.2,6,2.2),E=(T,_,b,I,O)=>{v(T,6*Ze(b*Un),22+3*Ze(I),-2,1+.25*O),T.rotation.y=.63*Ze(b*Un),v(_,0,9,13,1+.5*O),_.rotation.y=I};break;case"lumen":for(let T=0;T<16;T++){let _=T*Un/16;s.bar(a,[0,0,0],[10*vt(_),4,10*Ze(_)],.059),s.bar(c,[0,7,0],[10*vt(_),4,10*Ze(_)],.079)}for(let T=-5;T<=5;T++){let _=(b,I)=>[b*2,I+b*b*.15,vt(b*.3)*3];s.tri(_(T,0),_(T+1,0),[0,9,0],T%2?c:"#fffce9"),p(r,T%2?h:u,2*T,1.7*vt(T),0,1.15),T<5&&r.bar(a,[2*T,1.7*vt(T),0],[2*T+2,1.7*vt(T+1),0],.2)}for(let T of[-1,1])p(s,a,4*T,-1,0,1.9,2.6,1.9);E=(T,_,b,I,O)=>{v(T,0,14+23*b*b,-3,1-.64*b**8),T.rotation.z=.16*Ze(I),v(_,0,8,3,1+.2*O),_.rotation.y=.22*Ze(I)};break;case"stone":for(let T of[-1,1]){for(let _=0;_<10;_++){let b=-15+_*3,I=6+(b+16)*24/29;n.bar(l,[b,0,T*2],[b,I,T*2],.31),n.bar(a,[b,I-1,T*2],[b+3,0,T*2],.13)}n.bar(o,[-16,6,T*2],[13,30,T*2],1);for(let _=0;_<12;_++)p(n,d,-16+2.6*_,6.8+2.15*_,T*2,.57);n.bar(a,[T*13,0,0],[T*13,18+T*10.76,0],1.1)}p(s,h,0,0,0,3.4,1.4,1.4),s.part("cylinder",c,0,0,0,1.6,1,1.6);for(let T=0;T<6;T++)r.part("cone",d,vt(T)*3,1,Ze(T)*3,1.7,6+T%3,1.7);E=(T,_,b,I,O)=>{let R=b*b;v(T,-16+50*R,7+41.38*R,0,1-R**6),T.rotation.z=.692,v(_,12,6,11,1+.23*O),_.rotation.y=I*.4};break;case"myco":for(let T=0;T<12;T++){let _=14*vt(T*2.4),b=10*Ze(T*2.4);for(let I=0;I<5;I++){let O=R=>[_*R/5,.45+.23*Ze(R*1.7+T),b*R/5+Ze(R*1.6+T)];s.bar(a,O(I),O(I+1),.12),s.bar(u,O(I),[O(I)[0]+Ze(I),.4,O(I)[2]+1.1],.049)}s.bar("#ffe1ac",[0,0,0],[_,1,b],.28),s.bar(c,[_,0,b],[_,5+T%4,b],.5),p(s,T%2?l:u,_,5+T%4,b,2.2,1.2,2.2),r.part("ball",u,.6*_,T,.6*b,.42,.6,.42)}for(let T of[-1,1])p(n,a,T*3,4,0,3,4,5);E=(T,_,b,I,O)=>{v(T,0,.4,0,.2+.85*Ze(Ds*b)),v(_,0,6+b*17,0,1+.3*O),_.rotation.y=I};break;case"thal":for(let T=0;T<3;T++){let _=T*Un/3;n.bar(l,[vt(_)*7,0,Ze(_)*7],[vt(_)*4,11,Ze(_)*4],.9)}for(let T=0;T<8;T++)g(n,T%2?d:a,(_,b)=>[(5.4+b)*vt(_)*vt(T*.39),12+(5.4+b)*Ze(_),(5.4+b)*vt(_)*Ze(T*.39)],.063);p(n,l,0,12,0,5),m(n,u,5.6,12);for(let T of[s,r])m(T,d,14,0),w(T,u,14,0);E=(T,_,b,I,O)=>{for(let[R,L]of[[T,0],[_,.5]]){let F=(3*b+L)%1;v(R,0,12,3+15*F,.19+F),R.rotation.y=.36*Ze(I)}};break;case"skaari":for(let T of[-1,1]){for(let _=-5;_<=5;_++){let b=3.16-.043*_*_;x(s,_===-2?"#be3737":"#8a99ba",_*1.9,0,b*T,1.76,2.52,.52),x(s,d,_*1.9,.55,(b+.3)*T,.72,.21,.16)}for(let _=0;_<4;_++)s.part("cone",_%2?h:"#d05531",-11-_,0,T*2,1-.21*_,1.2,1-.21*_)}p(s,o,0,0,0,13,2.4,3),x(s,a,-2,1,0,13,2,6),x(s,d,1,2,2,26,.56,.7);for(let T of[-1,1])s.tri([7,0,0],[-11,0,10*T],[-6,0,0],c),p(s,h,-11,0,T*2,3,1,1);p(r,d,0,0,0,5,.47,.47),E=(T,_,b,I,O)=>{let R=50*b-25;v(T,R,22+2*Ze(I),0),T.rotation.x=.3*Ze(I),v(_,R+14+33*b,24+2*Ze(I),2,b<.6?1:.04)};break;case"arb":for(let T=0;T<8;T++)g(r,T%2?h:a,(_,b)=>[(5.35+T*.43+b)*vt(_),.16*Ze(4*_+T),(5.35+T*.43+b)*Ze(_)],.114,68);m(n,h,5.33,18),p(n,"#09061d",0,18,0,5.1);for(let T=0;T<6;T++){let _=T*Un/6;x(s,o,13*vt(_),13*Ze(_),0,3.6,3.6,3.6),x(s,u,13*vt(_),13*Ze(_),1.9,2,.61,.34)}m(s,u,13,0),w(r,h,8,0),w(r,u,6.2,0),E=(T,_,b,I,O)=>{v(T,0,18,0,1-.27*O),T.rotation.z=b*Un,v(_,0,18,0),_.rotation.set(.32,0,I*.46)};break;case"rem":for(let T=0;T<18;T++){let _=T*Un/18;x(s,o,4*vt(_),2*Ze(_*3),4*Ze(_),2,3,2,_),p(r,u,8*vt(_),3*Ze(_*3),8*Ze(_),.55)}for(let T of[-1,1])for(let _=-1;_<=1;_++)s.bar(c,[3*T,0,_*2],[T*8,-4,_*6],.48),s.bar(o,[T*8,-4,_*6],[T*9,-9,_*7],.39);for(let T=-4;T<=4;T++)for(let _=-2;_<=2;_++)T*T+_*_<18&&x(s,(T+_)%4?"#576477":u,T*.93,_*.97,4.4-.088*T*T,.81,.86,.62);p(s,u,0,1,5,1.4),E=(T,_,b,I,O)=>{v(T,0,10+b**4*24,0,C3(1,.12+2*b)),v(_,0,12,0,1.7-b),_.rotation.y=I*2,T.rotation.y=.41*Ze(I)};break;case"choir":for(let T=0;T<9;T++)g(s,T%3?"#ff721c":h,(_,b)=>[(8+T*.67+b)*vt(_),(7+.58*T+b)*Ze(_)+.5*Ze(6*_+T*.41),Ze(_*2+T*.53)*5],.12,72);p(n,h,0,16,0,6.8);for(let T=-4;T<=4;T++)x(n,l,4*T,29-T*T*.28,-3,3.1,4,1,.15*T);for(let T of[-1,1])g(s,h,(_,b)=>[12*vt(_)+b,8*Ze(_)+2*Ze(6*_+T)+b,2*vt(6*_+T)],.45,84);p(r,d,0,0,0,1.7),E=(T,_,b,I,O)=>{v(T,0,18,0,1+.41*O),T.rotation.z=I*.34,v(_,12*vt(b*Un),18+9*Ze(b*Un),3)};break;case"arch":for(let T=0;T<6;T++){let _=b=>[vt(b*Ds/3)*4,0,Ze(b*Ds/3)*4];s.tri(_(T),_(T+1),[0,8,0],T%2?a:h),s.tri(_(T+1),_(T),[0,-8,0],T%2?"#dc8030":h),p(r,T%2?f:d,12*vt(T*Ds/3),12*Ze(T*Ds/3),0,1.3)}for(let T=0;T<3;T++){let _=T*1.047;g(r,h,(b,I)=>[(13+I)*vt(b),(13+I)*Ze(b)*vt(_),(13+I)*Ze(b)*Ze(_)],.097,64)}m(r,u,12,0),w(r,a,15,0),E=(T,_,b,I,O)=>{v(T,0,17+2*Ze(I),0,1+.28*O),T.rotation.y=I,v(_,0,17,0),_.rotation.set(.3,b*Un,I*.27)};break}A(n);let y=A(s),S=A(r);return{root:t,tick:(T,_,b)=>E(y,S,T,_,b)}}var Mu=[[214,147,84,214,145,91,257,134,76,258,138,64,168,149,87,168,147,94,123,147,84,123,145,91,129,167,72,79,138,64,80,134,76,92,163,53,89,193,53,127,194,75,168,169,76,168,195,79,208,167,72,210,194,75,245,163,52,248,193,53,265,160,23,271,192,22,267,158,-10,272,190,-12,265,156,-43,272,189,-46,244,155,-74,247,188,-79,210,154,-95,212,188,-101,168,154,-102,168,188,-109,127,154,-95,125,188,-101,93,155,-74,90,188,-79,72,156,-43,65,189,-47,69,158,-10,65,190,-12,72,160,23,66,192,22,61,129,31,62,119,49,63,114,63,58,92,31,59,87,49,61,128,-9,63,127,-48,58,90,-11,72,66,23,72,61,42,79,46,40,82,54,22,73,57,-11,63,68,-11,69,58,-47,58,90,-49,85,127,-84,123,127,-106,168,127,-112,214,127,-106,252,127,-84,274,127,-48,276,128,-9,276,129,31,275,119,48,274,114,63,278,87,49,279,92,31,279,90,-11,279,90,-49,258,90,-92,215,90,-118,168,90,-123,215,73,-121,257,72,-92,277,70,-48,273,68,-11,265,66,23,265,61,42,255,54,22,258,46,40,264,57,-11,268,58,-47,251,60,-89,212,62,-116,168,73,-125,168,62,-120,122,73,-121,124,62,-116,79,72,-92,86,60,-89,60,70,-48,79,90,-92,122,90,-118,270,98,119,270,95,132,277,70,123,277,73,106,253,119,132,253,116,142,212,129,147,212,127,154,210,125,183,250,115,177,268,95,174,246,118,212,208,125,210,168,127,210,168,127,184,168,129,156,168,131,149,129,125,210,127,125,183,125,127,154,125,129,147,84,119,132,84,116,142,67,98,119,87,115,177,91,118,212,107,120,236,135,124,235,101,111,245,75,102,215,69,95,174,67,95,132,60,73,106,60,70,123,68,46,98,59,72,170,65,82,218,96,94,254,134,117,253,168,125,235,202,124,235,168,118,254,132,103,268,95,65,261,64,49,221,60,41,168,65,41,118,71,28,118,72,32,96,67,27,168,72,36,221,101,47,255,131,72,278,132,52,268,168,104,270,168,73,281,168,53,270,206,72,278,205,52,268,205,103,268,203,117,253,230,120,236,236,111,245,241,94,254,242,65,261,236,47,255,265,36,221,273,49,221,270,27,168,272,82,218,262,102,215,278,72,170,277,41,168,266,28,118,272,41,118,269,46,98,265,32,96,124,24,22,81,24,21,85,1,15,129,1,16,168,24,22,168,1,16,213,24,22,208,1,16,255,24,21,252,1,15,82,24,-93,121,24,-122,125,1,-116,89,1,-89,168,1,-121,168,24,-127,212,1,-116,216,24,-122,248,1,-89,255,24,-93,264,1,-49,272,24,-50,261,1,-13,267,24,-10,271,50,-12,274,52,-51,256,55,-92,216,56,-121,168,57,-128,121,56,-121,81,55,-92,62,52,-51,65,24,-50,72,1,-49,70,24,-10,76,1,-13,66,50,-12,77,47,23,82,19,39,259,47,23,254,19,39,275,305,5,276,302,-35,260,301,-40,267,305,-2,275,309,45,260,308,36,251,312,79,238,310,68,212,314,102,206,312,89,168,315,107,168,313,96,125,314,102,131,312,89,86,312,79,99,310,68,62,309,45,77,308,36,62,305,5,70,305,-2,61,302,-35,77,301,-40,86,298,-71,99,299,-71,123,296,-94,131,297,-93,168,294,-107,169,296,-100,214,296,-94,206,297,-93,251,298,-71,238,299,-71,291,194,-3,291,193,-46,289,284,-43,289,287,1,261,281,-83,262,193,-88,220,279,-108,220,193,-116,168,192,-126,168,278,-122,117,193,-116,117,279,-108,75,193,-88,76,281,-83,46,193,-47,48,284,-43,46,194,-3,48,287,1,49,290,45,47,195,41,74,196,81,76,293,84,119,295,110,120,197,108,168,295,115,168,197,114,217,197,108,218,295,110,261,293,84,263,196,81,290,195,41,288,290,45,51,187,-43,51,187,-4,79,186,-80,119,187,-105,168,186,-114,218,187,-104,258,186,-80,286,187,-42,286,187,-4,285,188,35,259,189,71,215,189,95,168,190,100,122,189,95,78,188,71,52,188,35,131,1,-78,126,1,-44,168,1,-77,205,1,-78,211,1,-44,168,1,-44,126,1,-11,168,1,-10,211,1,-11,279,22,169,274,24,118,272,30,222,244,39,261,208,44,277,168,44,279,129,44,277,93,39,261,65,30,222,58,22,169,62,24,118,168,5,97,218,5,97,219,0,122,265,0,123,259,6,96,268,2,173,220,2,172,262,8,223,168,0,122,119,5,97,118,0,122,77,6,96,71,0,123,117,2,172,69,2,173,168,2,172,218,8,221,239,16,257,210,18,264,168,18,267,168,8,221,119,8,221,75,8,223,97,16,257,127,18,264,214,18,41,168,18,41,123,18,41,49,74,100,58,46,91,62,34,89,56,102,114,78,127,128,123,138,143,168,141,145,61,57,47,49,85,56,68,45,46,121,151,99,168,154,102,216,151,99,263,138,84,120,-2,88,73,2,87,168,-2,89,217,-2,88,264,2,87,54,114,70,74,138,84,215,8,45,168,8,45,122,8,45,76,13,44,284,114,70,288,85,56,281,102,114,287,74,100,259,127,128,215,138,143,269,45,46,260,13,44,276,57,47,275,34,89,279,46,91,250,417,81,273,417,44,273,461,44,250,373,81,275,461,0,274,417,0,273,373,44,242,329,73,208,329,96,213,373,104,213,417,104,250,461,81,250,507,42,252,507,0,214,529,45,240,497,71,211,507,81,213,461,104,168,417,104,168,373,104,168,329,104,265,329,39,274,373,0,273,329,-1,265,329,-41,273,373,-44,273,417,-44,273,461,-44,250,507,-42,215,529,0,168,529,0,168,529,45,168,507,81,168,461,104,124,417,104,124,373,104,128,329,96,94,329,73,88,373,81,72,329,39,64,329,-1,65,373,44,88,417,81,124,461,104,127,507,81,124,529,45,123,529,0,124,529,-45,168,529,-45,214,529,-45,211,507,-81,240,497,-71,250,461,-81,250,417,-81,213,461,-104,168,507,-81,127,507,-81,168,461,-104,214,417,-106,250,373,-81,243,329,-75,209,329,-97,215,373,-107,168,417,-108,124,461,-104,98,497,-71,88,507,-42,88,461,-81,123,417,-106,168,373,-108,169,329,-106,129,329,-98,95,329,-75,72,329,-41,63,373,0,65,373,-44,88,373,-81,122,373,-107,88,417,-81,65,417,-44,63,417,0,65,417,44,88,461,81,64,461,44,63,461,0,64,461,-44,86,507,0,88,507,42,98,497,71],[0,1,2,0,2,3,1,0,4,1,4,5,5,4,6,5,6,7,6,4,8,6,8,9,6,9,7,7,9,10,9,8,11,11,8,12,12,8,13,13,8,14,14,8,4,13,14,15,14,4,16,14,16,15,16,4,0,15,16,17,16,0,18,16,18,17,17,18,19,19,18,20,19,20,21,21,20,22,21,22,23,23,22,24,23,24,25,25,24,26,25,26,27,27,26,28,27,28,29,29,28,30,29,30,31,31,30,32,31,32,33,33,32,34,33,34,35,35,34,36,35,36,37,37,36,38,37,38,39,39,38,40,39,40,41,41,40,11,41,11,12,11,40,42,42,40,38,11,42,9,9,42,43,9,43,10,10,43,44,44,43,45,45,43,42,44,45,46,45,42,47,47,42,38,47,38,36,47,36,48,48,36,34,47,48,49,47,49,45,45,49,50,45,50,46,46,50,51,51,50,52,52,50,53,53,50,54,54,50,55,55,50,49,54,55,56,55,49,57,57,49,48,57,48,58,58,48,34,58,34,59,59,34,32,59,32,30,59,30,60,60,30,28,60,28,61,61,28,62,62,28,26,62,26,24,62,24,63,63,24,22,63,22,64,64,22,20,64,20,65,65,20,3,3,20,18,3,18,0,65,3,66,66,3,67,67,3,2,66,67,68,66,68,69,66,69,65,65,69,70,65,70,64,64,70,71,64,71,63,63,71,72,63,72,62,62,72,73,62,73,61,61,73,60,60,73,74,74,73,75,75,73,72,75,72,76,76,72,71,76,71,77,77,71,78,78,71,70,78,70,79,79,70,69,79,69,80,80,69,68,79,80,81,79,81,78,81,80,82,78,81,83,78,83,77,77,83,84,77,84,76,76,84,85,76,85,75,75,85,86,75,86,87,87,86,88,75,87,74,87,88,89,89,88,90,89,90,91,91,90,92,91,92,93,93,92,56,93,56,55,93,55,57,93,57,94,93,94,91,94,57,58,94,58,59,94,59,95,94,95,91,91,95,89,89,95,87,87,95,74,74,95,60,60,95,59,96,97,98,96,98,99,97,96,100,97,100,101,101,100,102,101,102,103,101,103,104,101,104,105,101,105,97,97,105,106,97,106,98,106,105,107,107,105,108,108,105,104,108,104,109,109,104,110,110,104,103,110,103,111,111,103,112,112,103,102,109,110,113,113,110,114,114,110,111,114,111,115,115,111,116,116,111,112,115,116,117,115,117,118,118,117,119,115,118,120,115,120,114,114,120,121,114,121,113,113,121,122,113,122,123,113,123,109,123,122,124,124,122,121,124,121,125,125,121,120,125,120,126,126,120,118,126,118,127,127,118,119,127,119,128,127,128,129,129,128,130,127,129,131,127,131,126,126,131,132,126,132,125,125,132,133,125,133,124,124,133,134,124,134,123,123,134,135,123,135,109,109,135,108,108,135,136,108,136,107,136,135,137,137,135,134,137,134,138,138,134,133,138,133,139,139,133,132,139,132,140,140,132,131,140,131,141,141,131,129,141,129,142,142,129,130,142,130,143,143,130,144,142,143,145,142,145,141,141,145,146,141,146,140,140,146,147,140,147,139,139,147,148,139,148,138,148,147,149,138,148,150,138,150,137,150,148,151,151,148,149,151,149,152,151,152,153,153,152,154,151,153,155,151,155,150,150,155,156,150,156,137,137,156,136,136,156,157,136,157,107,157,156,158,158,156,155,158,155,159,159,155,153,159,153,160,160,153,154,160,154,161,160,161,162,160,162,163,160,163,159,163,162,164,159,163,165,159,165,158,158,165,166,158,166,157,157,166,107,107,166,106,106,166,167,167,166,165,106,167,98,167,165,168,168,165,163,168,163,164,168,164,169,168,169,170,168,170,167,167,170,98,98,170,99,99,170,171,171,170,172,172,170,169,173,174,175,173,175,176,173,176,177,177,176,178,177,178,179,179,178,180,179,180,181,181,180,182,183,184,185,183,185,186,185,184,187,187,184,188,187,188,189,189,188,190,189,190,191,191,190,192,191,192,193,193,192,194,193,194,195,195,194,196,195,196,182,182,196,181,181,196,197,197,196,198,198,196,194,198,194,199,199,194,192,199,192,200,200,192,190,200,190,201,201,190,188,201,188,202,202,188,184,202,184,203,203,184,183,203,183,204,204,183,205,205,183,186,205,186,206,205,206,207,207,206,208,205,207,209,205,209,204,209,207,210,210,207,174,174,207,208,174,208,175,210,174,211,210,211,52,53,210,52,210,53,209,209,53,54,209,54,204,204,54,56,204,56,203,203,56,92,203,92,202,202,92,90,202,90,201,201,90,88,201,88,200,200,88,86,200,86,199,199,86,85,199,85,198,198,85,84,198,84,197,197,84,83,197,83,212,212,83,81,212,81,82,181,197,212,181,212,82,181,82,213,214,215,216,214,216,217,214,217,218,218,217,219,218,219,220,220,219,221,220,221,222,222,221,223,222,223,224,224,223,225,224,225,226,226,225,227,226,227,228,228,227,229,228,229,230,230,229,231,230,231,232,232,231,233,232,233,234,234,233,235,234,235,236,236,235,237,236,237,238,238,237,239,238,239,240,240,239,241,240,241,242,242,241,243,242,243,244,244,243,245,244,245,215,215,245,216,246,247,248,246,248,249,248,247,250,250,247,251,250,251,252,252,251,253,252,253,254,252,254,255,255,254,256,255,256,257,257,256,258,257,258,259,259,258,260,259,260,261,261,260,262,261,262,263,263,262,264,264,262,265,264,265,266,264,266,267,267,266,268,268,266,269,268,269,270,270,269,271,270,271,272,270,272,273,273,272,274,274,272,275,274,275,276,274,276,277,277,276,249,249,276,246,242,252,255,242,255,240,252,242,244,252,244,250,250,244,248,248,244,215,248,215,249,249,215,214,249,214,277,277,214,218,277,218,220,277,220,274,274,220,273,273,220,222,273,222,224,273,224,270,270,224,268,268,224,226,268,226,267,267,226,228,267,228,230,267,230,264,264,230,263,263,230,232,263,232,234,263,234,261,261,234,236,261,236,259,259,236,257,257,236,238,257,238,240,257,240,255,278,260,258,260,278,279,278,258,280,280,258,256,280,256,281,281,256,254,281,254,282,282,254,253,282,253,283,283,253,251,283,251,284,284,251,247,284,247,285,285,247,246,285,246,286,286,246,276,286,276,287,287,276,275,287,275,288,288,275,272,288,272,289,289,272,271,289,271,290,290,271,269,290,269,291,291,269,266,291,266,292,292,266,265,292,265,293,293,265,262,293,262,279,279,262,260,290,291,15,15,291,13,13,291,292,13,292,12,12,292,293,12,293,41,41,293,279,41,279,39,39,279,278,39,278,37,37,278,280,37,280,35,35,280,281,35,281,33,33,281,282,33,282,31,31,282,283,31,283,29,29,283,284,29,284,27,27,284,285,27,285,25,25,285,286,25,286,23,23,286,287,23,287,21,21,287,288,21,288,19,19,288,289,19,289,17,17,289,290,17,290,15,294,186,185,294,185,187,186,294,295,186,295,206,295,294,296,296,294,187,296,187,189,296,189,297,297,189,191,297,191,193,297,193,298,298,193,195,297,298,299,297,299,296,296,299,295,295,299,300,295,300,206,206,300,208,208,300,176,208,176,175,176,300,301,301,300,299,301,299,298,301,298,302,302,298,195,302,195,182,302,182,180,302,180,178,302,178,301,301,178,176,169,164,303,169,303,304,169,304,172,303,164,305,305,164,162,305,162,306,306,162,161,306,161,307,307,161,154,307,154,308,308,154,152,308,152,309,309,152,149,309,149,310,310,149,147,310,147,311,311,147,146,311,146,312,312,146,145,312,145,313,313,145,143,313,143,144,314,315,316,316,315,317,317,315,318,316,317,319,316,319,320,320,319,321,316,320,322,316,322,314,314,322,323,323,322,324,323,324,325,325,324,326,326,324,327,326,327,328,327,324,329,329,324,322,329,322,320,329,320,330,330,320,321,330,321,331,330,331,332,330,332,333,330,333,334,330,334,329,329,334,327,327,334,335,327,335,328,328,335,336,336,335,337,337,335,338,338,335,334,338,334,333,179,181,213,179,213,339,177,179,339,177,339,340,173,177,340,173,340,341,173,341,174,174,341,211,144,325,326,144,326,313,313,326,328,313,328,312,312,328,336,312,336,311,311,336,337,311,337,310,310,337,309,309,337,338,309,338,308,308,338,333,308,333,307,307,333,332,307,332,306,306,332,331,306,331,321,306,321,305,305,321,319,305,319,303,303,319,317,303,317,304,304,317,318,304,318,172,130,128,342,130,342,343,130,343,144,144,343,344,342,128,345,345,128,119,345,119,346,346,119,117,346,117,347,347,117,116,347,116,348,348,116,112,46,51,349,46,349,350,349,51,351,351,51,52,5,7,352,5,352,353,5,353,1,1,353,354,1,354,2,2,354,355,314,323,356,356,323,357,357,323,325,314,356,358,314,358,315,315,358,359,315,359,318,318,359,360,10,44,361,10,361,362,361,44,350,350,44,46,340,339,363,340,363,364,341,340,364,341,364,365,341,365,211,211,365,366,68,67,367,68,367,368,367,67,355,355,67,2,100,96,369,369,96,370,370,96,99,100,369,371,100,371,102,102,371,372,112,372,348,372,112,102,213,82,373,213,373,374,360,359,363,360,363,374,364,363,359,364,359,358,364,358,365,365,358,356,365,356,366,366,356,357,339,213,374,339,374,363,357,344,351,357,351,366,82,80,375,82,375,373,375,80,368,368,80,68,376,360,374,376,374,373,377,376,373,377,373,375,377,375,370,370,375,368,172,318,360,172,360,376,371,369,367,371,367,355,367,369,368,368,369,370,372,371,355,372,355,354,372,354,348,348,354,353,347,348,353,347,353,352,346,347,352,346,352,362,345,346,362,345,362,361,345,361,342,342,361,350,343,342,350,343,350,349,343,349,344,344,349,351,325,144,344,325,344,357,52,211,366,52,366,351,7,10,362,7,362,352,171,172,376,171,376,377,171,377,99,99,377,370,378,379,380,379,378,381,380,379,382,382,379,383,383,379,384,384,379,381,384,381,385,385,381,386,386,381,387,387,381,378,387,378,388,388,378,389,389,378,380,389,380,390,390,380,391,391,380,382,390,391,392,390,392,393,390,393,389,393,392,394,393,394,389,389,394,395,389,395,388,388,395,396,388,396,397,388,397,387,387,397,398,387,398,386,386,398,225,386,225,223,386,223,385,385,223,221,385,221,399,385,399,384,399,221,219,384,399,400,384,400,383,400,399,401,401,399,219,401,219,217,401,217,402,402,217,216,401,402,403,401,403,400,400,403,404,400,404,383,383,404,405,383,405,382,382,405,406,382,406,391,391,406,407,391,407,392,392,407,408,392,408,409,392,409,394,394,409,410,394,410,411,394,411,395,395,411,396,396,411,412,396,412,413,396,413,397,397,413,414,397,414,398,398,414,227,398,227,225,227,414,229,229,414,415,415,414,413,229,415,231,415,413,416,416,413,412,415,416,417,415,417,231,231,417,233,233,417,418,233,418,235,418,417,419,419,417,416,419,416,420,420,416,412,420,412,421,421,412,411,421,411,410,421,410,422,422,410,423,423,410,409,423,409,424,424,409,408,424,408,425,425,408,426,426,408,407,426,407,427,427,407,406,426,427,428,428,427,406,428,406,429,429,406,405,429,405,430,429,430,428,430,405,404,430,404,431,431,404,403,430,431,432,430,432,428,428,432,433,428,433,426,426,433,425,425,433,434,434,433,435,435,433,432,435,432,436,436,432,431,436,431,437,437,431,403,437,403,402,437,402,438,438,402,216,438,216,245,438,245,439,439,245,243,438,439,440,438,440,437,437,440,436,436,440,441,436,441,435,435,441,442,435,442,434,434,442,443,434,443,425,425,443,444,425,444,424,444,443,445,445,443,442,445,442,446,446,442,441,446,441,447,447,441,440,447,440,448,448,440,439,448,439,243,448,243,241,448,241,239,448,239,449,449,239,450,450,239,237,450,237,451,451,237,235,451,235,418,451,418,452,452,418,419,451,452,453,451,453,450,450,453,454,450,454,449,449,454,455,449,455,448,448,455,447,447,455,446,446,455,456,456,455,454,446,456,445,456,454,457,457,454,453,457,453,458,458,453,452,458,452,459,459,452,419,459,419,420,459,420,460,460,420,421,459,460,461,459,461,458,458,461,462,458,462,457,457,462,463,457,463,456,456,463,445,445,463,444,444,463,464,464,463,462,444,464,424,424,464,423,423,464,465,465,464,462,465,462,461,465,461,460,465,460,466,466,460,421,466,421,422,466,422,465,465,422,423]],wu=[[-1209,4796,451,-1215,4848,423,-1190,4811,447,-1237,4859,409,-1246,4844,426,-1232,4793,465,-1166,4724,517,-1192,4713,544,-1147,4757,501,-1233,4504,1648,-1264,4618,1678,-1200,4535,1647,-1232,4638,1676,-1248,4700,1694,-1274,4714,1700,-1285,4676,1708,-1284,4597,1696,-1252,4473,1667,-1171,4544,1671,-1201,4635,1721,-1159,4532,1701,-1208,4643,1695,-1236,4725,1710,-1226,4698,1725,-1241,4463,1696,-1277,4590,1721,-1285,4698,1729,-1252,4595,1740,-1264,4674,1739,-1212,4473,1719,-1247,4710,1739,-1266,4743,1723,-1111,4475,1630,-1022,4408,1614,-1046,4426,1580,-1094,4460,1663,-1145,4462,1601,-1082,4409,1546,-1194,4376,1615,-1095,4286,1585,-1176,4362,1648,-1118,4303,1550,-1143,4376,1677,-1059,4304,1619,-1031,4356,1628,-1110,4418,1680,-1179,4502,1719,-1221,4615,1738,-975,4256,1552,-878,4292,1553,-958,4313,1568,-875,4228,1509,-961,4368,1561,-885,4353,1530,-937,4363,1471,-990,4385,1527,-1023,4365,1490,-981,4358,1405,-1040,4307,1473,-1002,4303,1384,-1110,4357,1537,-1036,4251,1481,-968,4231,1381,-1178,4420,1598,-677,4308,1750,-777,4298,1636,-662,4263,1727,-762,4251,1613,-772,4357,1631,-673,4365,1746,-646,4397,1702,-740,4389,1588,-828,4377,1480,-706,4387,1541,-788,4375,1435,-615,4396,1655,-602,4355,1640,-692,4345,1527,-772,4332,1421,-699,4291,1540,-781,4276,1433,-607,4303,1653,-729,4254,1575,-633,4267,1688,-815,4237,1466,-1105,5212,742,-1104,5114,765,-1068,5129,767,-1140,5198,739,-1136,5266,713,-1154,5242,717,-1109,5265,707,-1077,5229,729,-1039,5146,753,-1042,5154,721,-1080,5239,698,-1117,5286,680,-1103,5239,673,-1126,5272,668,-1065,5153,695,-1095,5138,701,-1131,5224,678,-1156,5275,665,-1166,5248,685,-1154,5206,699,-1118,5121,723,-1174,5255,698,-1155,5288,682,-1037,4905,718,-1058,5020,713,-1001,4922,710,-1026,5036,705,-1084,5004,738,-1067,4889,747,-1088,4999,766,-1072,4885,778,-1121,5112,747,-1070,5004,785,-1053,4892,799,-1009,4910,801,-1031,5020,786,-999,5037,770,-972,4927,782,-1156,5197,722,-1106,4727,778,-1087,4799,784,-1119,4744,733,-1081,4807,752,-1066,4803,809,-1092,4711,835,-1034,4743,853,-1017,4821,813,-976,4840,794,-981,4757,825,-1048,4827,721,-1033,4793,692,-1084,4787,701,-1007,4845,714,-975,4930,741,-1001,5042,733,-992,4720,738,-1029,4738,669,-990,4784,751,-1035,4684,656,-1e3,4664,721,-971,4691,814,-981,4635,796,-1240,4875,436,-1217,4864,425,-1246,4882,406,-1218,4863,442,-1260,4869,420,-1253,4864,447,-1225,4845,488,-1248,4836,495,-1199,4843,472,-1163,4812,527,-1194,4810,557,-1219,4787,577,-1248,4812,484,-1214,4744,568,-1187,4829,455,-1147,4790,506,-1063,4642,658,-1112,4674,589,-1089,4715,577,-1142,4662,614,-1097,4632,675,-1104,4791,607,-1087,4760,584,-1140,4786,637,-1169,4753,656,-1165,4700,642,-1121,4674,704,-978,4849,750,-1062,4587,791,-1098,4658,751,-1072,4615,724,-1091,4630,816,-1018,4594,787,-1033,4623,715,-973,4577,903,-1002,4448,1037,-1015,4535,898,-958,4492,1032,-1062,4526,907,-1051,4438,1054,-962,4634,919,-984,4674,938,-968,4590,1063,-947,4550,1043,-1023,4583,1089,-1088,4628,958,-1072,4542,1102,-1039,4668,955,-1091,4569,934,-1078,4482,1084,-908,4440,1174,-928,4483,1192,-879,4394,1302,-861,4350,1288,-919,4382,1174,-871,4292,1296,-925,4394,1344,-1025,4439,1253,-979,4478,1227,-1007,4331,1217,-1031,4377,1243,-909,4251,1324,-961,4339,1191,-868,4226,1399,-831,4266,1367,-928,4212,1449,-839,4368,1369,-822,4324,1356,-883,4369,1413,-1008,4235,1515,-647,4233,2630,-594,4210,2557,-631,4268,2626,-614,4172,2559,-681,4349,2693,-700,4320,2697,-632,4301,2602,-674,4372,2668,-592,4249,2533,-456,4263,2406,-543,4258,2449,-455,4233,2444,-532,4235,2486,-613,4263,2499,-568,4252,2415,-643,4252,2472,-478,4264,2368,-615,4169,2423,-541,4150,2406,-599,4147,2462,-547,4179,2367,-646,4162,2528,-669,4178,2491,-570,4152,2499,-514,4149,2445,-517,4227,2355,-598,4214,2407,-665,4216,2470,-544,4191,2505,-480,4186,2457,-405,4802,1719,-405,4670,1724,-370,4671,1736,-437,4804,1711,-461,4892,1703,-447,4916,1706,-417,4896,1701,-374,4810,1712,-331,4673,1731,-449,4813,1686,-390,4669,1665,-410,4668,1692,-440,4827,1662,-469,4919,1670,-484,4936,1687,-312,4679,1713,-364,4828,1694,-428,4942,1684,-376,4842,1674,-425,4927,1673,-317,4682,1690,-472,4979,1684,-464,4963,1665,-310,4425,1785,-324,4542,1765,-337,4440,1813,-299,4537,1739,-300,4538,1707,-310,4423,1748,-349,4437,1723,-337,4543,1685,-351,4676,1669,-382,4551,1685,-396,4459,1720,-382,4465,1812,-368,4554,1770,-419,4483,1789,-404,4563,1754,-408,4839,1661,-376,4363,1968,-329,4363,1866,-355,4392,1878,-344,4322,1963,-329,4346,1833,-347,4274,1947,-390,4289,1867,-366,4354,1794,-411,4379,1769,-446,4307,1803,-462,4366,1782,-435,4410,1780,-422,4477,1750,-432,4429,1812,-465,4398,1816,-407,4560,1717,-418,4191,2002,-486,4254,1958,-456,4220,1934,-451,4224,2025,-536,4278,1895,-511,4240,1870,-494,4309,1964,-540,4333,1898,-462,4280,2033,-431,4329,2012,-463,4354,1936,-510,4373,1863,-421,4390,1892,-397,4419,1852,-422,4238,1908,-382,4211,1980,-479,4253,1839,-525,4303,1740,-550,4264,1771,-580,4257,1807,-522,4355,1730,-537,4393,1745,-598,4355,1830,-570,4389,1790,-598,4299,1831,-403,4262,2177,-447,4246,2111,-438,4216,2185,-415,4294,2098,-370,4310,2075,-355,4272,2161,-326,4231,2143,-342,4271,2056,-337,4212,2048,-311,4147,2134,-362,4162,2059,-348,4098,2128,-400,4145,2079,-390,4081,2168,-768,4432,2735,-803,4415,2743,-845,4489,2749,-856,4463,2750,-793,4474,2722,-737,4440,2708,-812,4381,2680,-722,4300,2668,-818,4393,2717,-736,4299,2631,-890,4467,2740,-856,4437,2706,-787,4395,2658,-757,4418,2655,-713,4359,2611,-731,4326,2611,-841,4454,2694,-799,4453,2683,-865,4491,2730,-796,4477,2703,-386,4256,2325,-383,4228,2280,-436,4228,2316,-326,4246,2280,-478,4185,2328,-429,4190,2293,-277,4173,2326,-297,4226,2296,-361,4246,2356,-365,4213,2388,-384,4106,2345,-401,4169,2401,-445,4139,2393,-330,4132,2363,-737,4434,2676,-690,4375,2636,-699,4260,2543,-683,4295,2543,-699,4226,2564,-655,4310,2569,-675,4218,2601,-476,4150,2361,-426,4148,2315,-274,4157,2232,-298,4218,2224,-328,4251,2227,-417,4144,2252,-391,4082,2264,-427,4153,2179,-424,4199,2245,-382,4240,2236,-376,4015,2290,-350,3941,2251,-365,3946,2323,-366,4009,2215,-352,4038,2356,-340,3965,2386,-271,3993,2401,-293,4069,2371,-241,4090,2337,-210,4011,2367,-325,4028,2174,-237,3978,2212,-297,3955,2208,-275,4058,2182,-203,4002,2285,-241,4082,2255,-435,4185,2101],[0,1,2,1,0,3,4,0,5,0,4,3,5,6,7,6,5,0,6,0,8,8,0,2,9,10,11,11,10,12,10,13,12,13,10,14,15,10,16,10,15,14,9,16,10,16,9,17,18,19,20,19,18,21,21,22,23,21,23,19,13,21,12,21,13,22,21,18,11,21,11,12,24,25,17,17,25,16,25,26,15,25,15,16,25,27,28,25,28,26,24,27,25,27,24,29,26,30,31,30,26,28,14,26,31,26,14,15,14,22,13,22,14,31,30,22,31,22,30,23,32,33,34,33,32,35,18,35,32,35,18,20,36,18,32,18,36,11,32,34,37,32,37,36,38,39,40,39,38,41,40,17,38,17,40,24,24,40,29,29,40,42,42,39,43,39,42,40,42,44,45,44,42,43,29,45,46,45,29,42,46,35,20,35,46,45,45,33,35,33,45,44,46,27,29,27,46,47,47,30,28,47,28,27,30,47,23,23,47,19,47,20,19,20,47,46,48,49,50,49,48,51,50,44,43,50,43,48,44,52,33,52,44,50,53,50,49,50,53,52,54,52,53,52,54,55,34,52,55,52,34,33,55,56,37,55,37,34,56,54,57,54,56,55,58,57,59,57,58,56,56,60,37,60,56,58,58,41,60,41,58,61,61,59,62,59,61,58,63,36,37,63,37,60,36,9,11,9,36,63,63,17,9,17,63,38,60,38,63,38,60,41,64,65,66,66,65,67,65,49,51,65,51,67,49,68,53,68,49,65,69,65,64,65,69,68,68,70,71,70,68,69,71,72,53,71,53,68,72,73,74,73,72,71,71,75,73,75,71,70,73,76,77,76,73,75,77,78,74,77,74,73,77,79,80,77,80,78,79,76,81,76,79,77,82,81,83,81,82,79,84,79,82,79,84,80,67,84,82,84,67,51,67,83,66,83,67,82,85,86,87,86,85,88,85,89,90,85,90,88,89,85,91,91,85,92,85,93,92,93,85,87,94,92,93,92,94,95,95,96,91,95,91,92,97,96,95,96,97,98,95,94,99,95,99,97,100,101,99,99,101,97,101,98,97,98,101,102,101,103,102,103,101,104,100,104,101,104,100,105,106,89,107,89,106,90,107,103,106,103,107,102,107,96,98,107,98,102,96,89,91,89,96,107,108,109,110,110,109,111,111,100,99,100,111,109,105,109,112,109,105,100,108,112,109,112,108,113,114,113,115,113,114,112,116,112,114,112,116,105,116,114,86,86,114,117,114,115,118,114,118,117,119,117,118,117,119,120,86,120,87,120,86,117,87,121,93,121,87,120,120,119,122,120,122,121,116,123,105,105,123,104,106,104,123,104,106,103,123,88,90,123,90,106,88,116,86,116,88,123,124,125,126,126,125,127,127,115,113,115,127,125,128,115,125,115,128,118,124,128,125,128,124,129,130,128,129,128,130,131,131,118,128,118,131,119,132,119,131,119,132,122,131,130,133,131,133,132,134,135,136,135,134,137,108,137,134,137,108,110,113,134,127,134,113,108,136,127,134,127,136,126,138,121,122,121,138,139,139,93,121,93,139,94,99,139,111,139,99,94,138,111,139,111,138,110,140,141,135,140,135,142,140,143,141,143,140,144,144,145,146,145,144,140,133,140,142,140,133,145,147,148,149,148,147,150,151,147,149,147,151,152,3,151,149,151,3,4,148,3,149,3,148,1,153,147,152,153,152,154,153,155,150,153,150,147,153,156,155,156,153,157,157,154,158,154,157,153,159,151,4,159,4,5,151,159,152,152,159,154,159,158,154,158,159,160,5,160,159,160,5,7,161,150,155,150,161,148,161,1,148,1,161,2,162,2,161,2,162,8,155,162,161,162,155,156,143,163,164,143,164,165,165,6,8,6,165,164,164,166,7,164,7,6,164,163,167,164,167,166,168,141,169,141,168,135,169,162,156,169,156,168,169,8,162,8,169,165,165,141,143,141,165,169,170,126,136,126,170,171,158,170,157,170,158,171,157,168,156,168,157,170,168,136,135,136,168,170,167,172,166,172,167,173,160,166,172,166,160,7,160,171,158,171,160,172,171,173,126,173,171,172,142,132,133,132,142,174,174,122,132,122,174,138,110,174,137,174,110,138,137,142,135,142,137,174,175,176,177,176,175,178,173,177,176,177,173,167,176,126,173,126,176,124,176,129,124,129,176,178,146,179,180,146,180,144,163,144,180,144,163,143,177,163,180,163,177,167,180,175,177,175,180,179,181,182,183,182,181,184,179,181,183,181,179,146,183,175,179,175,183,185,185,182,186,182,185,183,187,188,189,187,189,190,145,188,187,188,145,133,187,146,145,146,187,181,190,181,187,181,190,184,191,192,193,192,191,194,192,130,129,130,192,194,188,130,194,130,188,133,194,189,188,189,194,191,186,195,185,195,186,196,178,185,195,185,178,175,178,192,129,192,178,195,195,193,192,193,195,196,197,198,199,197,199,200,190,198,197,198,190,189,197,184,190,184,197,201,200,201,197,201,200,202,203,204,57,204,203,205,193,205,191,205,193,204,198,191,205,191,198,189,205,203,199,205,199,198,206,59,207,59,206,62,207,196,186,207,186,206,196,204,193,204,196,207,207,57,204,57,207,59,208,209,202,202,209,201,201,182,184,182,201,209,182,209,186,186,209,206,206,208,62,208,206,209,210,80,84,80,210,211,208,211,210,211,208,202,210,212,62,210,62,208,210,51,212,51,210,84,213,78,214,78,213,74,200,213,214,213,200,199,200,214,202,202,214,211,211,78,80,78,211,214,54,72,215,72,54,53,215,203,57,215,57,54,203,213,199,213,203,215,215,74,213,74,215,72,61,212,216,212,61,62,216,39,41,216,41,61,216,43,39,43,216,48,48,212,51,212,48,216,217,218,219,218,217,220,219,221,222,219,222,217,221,223,224,223,221,219,219,225,223,225,219,218,226,227,228,228,227,229,230,229,227,229,230,225,231,230,227,230,231,232,227,226,233,227,233,231,234,235,236,235,234,237,236,238,239,236,239,234,238,240,220,240,238,236,236,241,240,241,236,235,231,242,243,242,231,233,243,244,232,243,232,231,244,234,239,234,244,243,243,237,234,237,243,242,245,225,218,225,245,229,246,229,245,229,246,228,245,241,246,241,245,240,245,218,220,245,220,240,247,248,249,248,247,250,247,251,250,251,247,252,252,247,253,253,247,254,249,254,247,254,249,255,256,257,258,257,256,259,256,260,259,260,256,261,251,256,250,256,251,261,258,250,256,250,258,248,254,262,263,262,254,255,263,264,253,263,253,254,263,265,266,263,266,264,263,262,267,263,267,265,264,252,253,252,264,268,261,252,268,252,261,251,261,269,260,269,261,268,264,269,268,269,264,266,270,271,272,271,270,273,273,255,271,255,273,262,274,262,273,262,274,267,273,270,275,273,275,274,276,274,275,274,276,277,277,267,274,267,277,278,279,278,277,278,279,257,277,280,279,280,277,276,281,282,283,283,282,284,284,249,248,249,284,282,255,282,271,282,255,249,281,271,282,271,281,272,278,265,267,265,278,285,285,269,266,285,266,265,285,260,269,260,285,259,285,278,257,285,257,259,286,287,288,287,286,289,287,270,272,287,272,288,270,290,275,290,270,287,291,287,289,287,291,290,292,290,291,290,292,293,293,276,275,293,275,290,294,276,293,276,294,280,293,295,294,295,293,292,294,296,297,296,294,295,280,294,297,280,297,298,297,299,283,297,283,298,297,300,299,300,297,296,298,279,280,279,298,301,258,279,301,279,258,257,301,284,248,301,248,258,284,298,283,298,284,301,302,303,304,303,302,305,306,304,303,304,306,307,306,308,309,308,306,303,303,310,308,310,303,305,308,311,312,311,308,310,312,313,309,312,309,308,313,314,300,314,313,312,312,286,314,286,312,311,299,314,315,314,299,300,299,281,283,281,299,315,315,272,281,272,315,288,314,288,315,288,314,286,316,291,317,291,316,292,318,292,316,292,318,295,304,318,316,318,304,307,304,317,302,317,304,316,318,319,295,319,318,320,83,319,320,319,83,81,320,321,66,320,66,83,320,318,307,320,307,321,322,300,296,300,322,323,322,76,75,322,75,323,76,319,81,319,76,322,319,296,295,296,319,322,324,313,325,313,324,309,325,70,69,325,69,324,70,323,75,323,70,325,325,300,323,300,325,313,326,321,307,326,307,306,321,64,66,64,321,326,64,324,69,324,64,326,309,326,306,326,309,324,327,328,329,328,327,330,330,311,310,330,310,328,311,331,286,331,311,330,330,327,332,330,332,331,331,333,334,333,331,332,289,331,334,331,289,286,334,291,289,291,334,335,335,333,336,333,335,334,337,335,336,337,336,338,317,335,337,335,317,291,317,337,302,302,337,339,339,338,340,338,339,337,341,222,221,222,341,342,343,342,341,342,343,344,343,341,345,345,341,346,346,221,224,221,346,341,347,348,349,348,347,350,349,351,352,349,352,347,351,349,344,344,349,342,342,348,222,348,342,349,353,354,355,353,355,356,353,357,358,353,358,354,353,352,357,352,353,347,356,347,353,347,356,350,359,351,344,359,344,343,357,351,359,351,357,352,357,360,358,360,357,359,360,343,345,343,360,359,361,362,363,362,361,364,363,242,233,363,233,361,242,365,237,365,242,363,363,366,365,366,363,362,367,368,369,367,369,370,369,226,228,369,228,370,361,226,369,226,361,233,369,368,364,369,364,361,371,372,373,372,371,374,246,373,372,373,246,241,372,228,246,228,372,370,370,374,367,374,370,372,375,224,376,224,375,346,346,360,345,360,346,375,375,354,358,375,358,360,354,376,355,376,354,375,244,377,232,232,377,378,356,378,377,378,356,355,377,350,356,350,377,379,379,244,239,244,379,377,380,225,230,225,380,223,376,223,380,223,376,224,376,380,355,355,380,378,378,230,232,230,378,380,379,238,381,238,379,239,381,348,350,381,350,379,348,217,222,217,348,381,381,238,220,381,220,217,382,366,383,366,382,365,382,235,237,382,237,365,382,241,235,241,382,373,373,383,371,383,373,382,384,368,367,368,384,385,368,385,364,364,385,386,385,333,332,385,332,386,385,384,336,385,336,333,387,340,388,340,387,389,389,390,329,390,389,387,387,383,366,387,366,390,383,388,371,388,383,387,391,362,364,391,364,386,362,390,366,390,362,391,327,390,391,390,327,329,391,386,332,391,332,327,392,393,394,393,392,395,388,395,392,395,388,340,396,388,392,388,396,371,396,394,397,394,396,392,398,396,397,396,398,399,374,396,399,396,374,371,374,400,367,400,374,399,399,398,401,399,401,400,402,403,404,403,402,405,405,338,336,338,405,402,402,340,338,340,402,395,404,395,402,395,404,393,406,400,401,400,406,407,407,367,400,367,407,384,405,384,407,384,405,336,407,406,403,407,403,405,339,389,408,389,339,340,305,339,408,339,305,302,305,328,310,328,305,408,408,329,328,329,408,389]],Su=[[-1071,4177,4204,-956,4141,4199,-1035,4179,4254,-991,4135,4142,-1098,4210,4167,-1017,4170,4096,-908,4130,4084,-927,4163,4026,-880,4142,4149,-1009,4230,4280,-924,4267,4224,-1004,4291,4280,-930,4200,4227,-856,4209,4179,-849,4282,4168,-953,4300,4186,-992,4292,4137,-1075,4316,4217,-1035,4321,4255,-868,4315,4111,-897,4302,4049,-1097,4268,4179,-1015,4235,4100,-920,4236,4017,-1240,4459,4310,-1182,4365,4251,-1227,4403,4295,-1184,4319,4243,-1208,4457,4314,-1161,4402,4279,-1128,4404,4310,-1206,4480,4345,-1174,4439,4352,-1104,4377,4332,-1200,4434,4364,-1110,4329,4333,-1195,4383,4340,-1134,4291,4313,-1233,4413,4329,-1245,4479,4352,-790,4149,4108,-804,4125,4031,-809,4156,3956,-682,4116,3982,-672,4144,3890,-682,4150,4073,-772,4229,4137,-761,4311,4115,-670,4244,4101,-656,4337,4068,-796,4238,3933,-779,4318,3962,-657,4236,3857,-645,4330,3886,-1163,4291,4274,-646,4364,3976,-514,4368,3927,-507,4328,3828,-527,4341,4030,-375,4363,3886,-388,4334,3996,-366,4319,3779,-549,4136,4040,-542,4097,3940,-528,4125,3837,-394,4072,3902,-381,4101,3791,-402,4114,4009,-765,4341,4040,-515,4224,3799,-370,4208,3748,-398,4227,4039,-541,4240,4069],[0,1,2,1,0,3,3,0,4,3,4,5,5,6,3,6,5,7,3,8,1,8,3,6,9,10,11,10,9,12,9,1,12,1,9,2,12,1,8,12,8,13,13,10,12,10,13,14,15,16,17,15,17,18,11,15,18,15,11,10,15,14,19,14,15,10,16,19,20,19,16,15,21,22,4,4,22,5,21,16,22,16,21,17,22,20,23,20,22,16,22,7,5,7,22,23,24,25,26,26,25,27,25,28,29,28,25,24,25,29,17,25,17,21,21,27,25,27,21,4,30,29,28,30,28,31,30,31,32,30,32,33,33,18,30,18,33,11,30,17,29,17,30,18,34,33,32,33,34,35,35,34,36,35,36,37,37,9,35,9,37,2,11,33,35,11,35,9,38,34,39,34,38,36,31,34,32,34,31,39,31,24,39,24,31,28,38,24,26,24,38,39,6,40,8,40,6,41,41,6,7,41,7,42,42,43,41,43,42,44,41,45,40,45,41,43,46,14,13,14,46,47,40,13,8,13,40,46,46,40,45,46,45,48,48,47,46,47,48,49,42,23,50,23,42,7,50,23,20,50,20,51,51,52,50,52,51,53,50,44,42,44,50,52,36,54,37,54,36,38,54,38,26,54,26,27,0,54,4,4,54,27,54,2,37,2,54,0,53,55,56,53,56,57,58,55,49,55,58,56,59,56,60,60,56,58,59,57,56,57,59,61,43,62,45,62,43,63,63,43,44,63,44,64,64,65,63,65,64,66,67,62,63,67,63,65,68,51,20,68,20,19,19,47,68,47,19,14,55,68,49,49,68,47,55,51,68,51,55,53,52,64,44,64,52,69,53,57,69,53,69,52,70,57,61,57,70,69,64,70,66,70,64,69,62,71,72,71,62,67,71,58,72,58,71,60,72,49,48,49,72,58,62,48,45,48,62,72]];function rf(i,[e,t],n,s){let r=[];for(let c=0;c<e.length;c+=3)r.push(n(e[c]/1e3,e[c+1]/1e3,e[c+2]/1e3));for(let c=0;c<t.length;c+=3){let o=r[t[c]],l=r[t[c+1]],a=r[t[c+2]];i.tri(o,l,a,s(o,l,a))}}function Tu(i,e,t,n,s,r){rf(i,Mu,(c,o,l)=>[e*(c-.169)*1.99,-1.76+o*3.08,l*2.25],(c,o,l)=>{let a=(c[1]+o[1]+l[1])/3+1.76;return a<.14?t:a<.19||a>.89&&a<.96?r:a<.42||a>.64&&a<.87?s:n}),i.part("cylinder",s,0,-.743,0,.27,.19,.274),i.part("cylinder",r,0,-.837,0,.271,.036,.275)}function Eu(i,e,t,n,s,r){let c;for(let[o,l,a,f,u]of[[.012,.265,-.27,.51,n],[.097,.32,-.28,.63,n],[.135,.316,-.28,.63,r],[.245,.31,-.265,.61,s],[.345,.275,-.245,.48,s],[.428,.23,-.233,.254,s]]){let h=[];for(let d=0;d<8;d++){let p=Math.PI*d/4;h.push([e+l*Math.cos(p),o,t+(f+a+(f-a)*Math.sin(p))*.5])}for(let d=0;d<8;d++){let p=(d+1)%8;c?(i.tri(c[d],h[d],h[p],u),i.tri(c[d],h[p],c[p],u)):i.tri(h[d],h[p],[e,o,t],n)}c=h}}function _a(i,e,t,n,s,r,c){rf(i,wu,(o,l,a)=>[t+(a-2.25)*s*.78,n+(l-3.94)*s,e*(.035-o)*s],(o,l,a)=>o[1]+l[1]+a[1]>3*n+2.45*s?c:r)}function ba(i,e,t,n,s,r,c){rf(i,Su,(o,l,a)=>{let f=-o-.39;return s?[e*(.63+f*1.68),3.62+(l-4.07)*3.2+f,2.64+(a-3.91)*1.49-f*3.46]:[t+(a-3.91)*.91-f*.62,n+(l-4.07)*1.84+f*f*.54,e*(.39+f*1.54)]},o=>Math.abs(o[s?0:2])>1.48?c:r)}var{sin:Et,cos:Nt,PI:of}=Math,Jn=2*of,Mi="#161431",pr="#334563",hi="#fff1c1",$n="#edac39",wi="#ffe890",yn="#4feafe",Ma="#fe4654";var Kn=[-1,1];function Au(i,e,t,n="balanced"){let s=new i,r=new lt,c=t.alien,o=n==="lite",l=n==="ultra",a=o?4:l?8:5,f=e*2.4,u=[];function h(R=0,L=0,F=0){for(;u.length<s.p.length;)u.push(R,L,F)}let d=(R,L,F,z,B,N=B,D=B)=>s.part("ball",R,L,F,z,B,N,D),p=(R,L,F,z,B,N=B,D=B)=>s.part(o?"ball":"round",R,L,F,z,B,N,D);function x(R,L,F,z,B=z,N=a){let D=new Q(...L),M=new Q(...F).sub(D).normalize(),U=new Q().crossVectors(M,Math.abs(M.y)>.88?new Q(1,0,0):new Q(0,1,0)).normalize(),P=new Q().crossVectors(M,U),k=(W,j,K)=>W.map((ee,H)=>ee+K*(U.getComponent(H)*Nt(j)+P.getComponent(H)*Et(j))),C=k(L,0,z),V=k(F,0,B);for(let W=1;W<=N;W++){let j=k(L,W*Jn/N,z),K=k(F,W*Jn/N,B);s.tri(C,V,j,R),s.tri(V,K,j,R),C=j,V=K}}function g(R,L,F,z=F,B=4){for(let N=1;N<L.length;N++){let D=(z-F)/(L.length-1);x(R,L[N-1],L[N],F+(N-1)*D,F+N*D,B)}}function m(R,L,F=.04,z=o?14:24){for(let B=0;B<z;B++){let N=B*Jn/z,D=(B+1)*Jn/z;s.tri(L(N,-F),L(N,F),L(D,F),R),s.tri(L(N,-F),L(D,F),L(D,-F),R)}}function w(R,L,F,z){d(Mi,R,L,F,z,z*1.26,z),d("#ffb243",R*1.055,L,F+z*.36,z*.82,z*.94,z*.84),d(Mi,R*1.09,L,F+z,.38*z,.81*z,.36*z),d(hi,R*1.11,L+.39*z,F+1.19*z,.24*z),h(3,L,.18)}let A=[];function v(R,L,F=a+2,z=!1){let B,N=new Q(1,0,0),D=L.map(([M,U,P])=>new Q(M,U,P));for(let M=0;M<L.length;M++){let[U,P,k,C,V=C,W=R]=L[M],j=z?new Q(0,1,0):D[Math.min(L.length-1,M+1)].clone().sub(D[Math.max(0,M-1)]).normalize();N.addScaledVector(j,-N.dot(j)),N.lengthSq()<.001&&N.set(0,0,1).cross(j),N.normalize();let K=new Q().crossVectors(j,N),ee=L[Math.max(0,M-1)],H=L[Math.min(L.length-1,M+1)],J=D[Math.max(0,M-1)].distanceTo(D[Math.min(L.length-1,M+1)])||1,te=(H[3]-ee[3])/J,fe=[];for(let Y=0;Y<F;Y++){let ae=Jn*Y/F,le=Nt(ae),ve=Et(ae),me=D[M].clone().addScaledVector(N,le*C).addScaledVector(K,ve*V),we=N.clone().multiplyScalar(le).addScaledVector(K,ve*C/Math.max(V,.001)).addScaledVector(j,-te).normalize();fe.push({p:me.toArray(),normal:we})}if(B){let le=function(ve,me,we){s.tri(ve.p,me.p,we.p,W);for(let{normal:de}of[ve,me,we])ae.push(de.x,de.y,de.z)},Y=s.p.length,ae=[];for(let ve=0;ve<F;ve++){let me=(ve+1)%F;L[M-1][3]&&le(B[ve],B[me],fe[ve]),C&&le(B[me],fe[me],fe[ve])}A.push([Y,ae])}B=fe}}function E(R,L,F,z,B,N=0,D=$n){let M=(C,V)=>L.map((W,j)=>W+(F[j]-W)*C+(j===1?B*4*C*(1-C):0)+(j===N?V*z:0)),U=L,P=L,k=L;for(let C=1;C<=4;C++){let V=C/4,W=Et(V*of),j=M(V,W),K=M(V,0),ee=M(V,-W);K[2]+=.042*W,C>1&&(s.tri(U,P,K,R),s.tri(P,k,K,D)),C<4&&(s.tri(U,K,j,R),s.tri(K,k,ee,D)),U=j,P=K,k=ee}}let y=0;if(c==="velshari"||c==="skaari"){let R=c==="velshari",L=R?["#4b348d","#584698","#403887"][e%3]:["#283858","#34435c","#253053"][e%3],F=R?"#301559":"#151222",z=R?"#b495fc":"#c68644",B=["#f4432f","#fc5b1a","#b92443"][e%3],N=o?7:l?14:10;v(L,[[0,2.89,-1.96,0],[0,2.93,-1.62,.49,.41],[0,2.99,-.97,.68,.57],[0,3,0,.75,.64],[0,3,.88,.65,.52],[0,3.04,1.41,.43,.38],[0,3.08,1.63,0]],N);let D=R?2.08:2.29;v(R?L:"#b84c24",[[0,2.99,.81,.59],[0,3.43,1.44,.433],[0,3.75,1.664,.346],[0,4.06,1.671,.308],[0,4.52,1.426,.271],[0,4.92,1.341,.262],[0,5.316,1.529,.26],[0,5.56,D-.21,.292],[0,5.7,D,.34]],N);for(let M=0;M<7;M++){let U=3.55+M*.286,P=[1.94,2.014,1.937,1.778,1.633,1.632,1.77][M];v(R?$n:z,[[0,U+.01,P-.18,.213,.14],[0,U,P,.187,.081],[0,U+.076,P+.045,.133,.046],[0,U+.14,P+.037,0]],5)}v(L,[[0,5.65,D-.58,0],[0,5.73,D-.34,.37,.34],[0,5.76,D,.473,.44],[0,5.72,D+.36,.38,.34],[0,5.61,D+.63,.18,.21],[0,5.58,D+.72,0]],N),v("#b58253",[[0,5.71,D+.29,.36,.23],[0,5.64,D+.63,.31,.212],[0,5.54,D+1.02,.221,.153],[0,5.45,D+1.34,.112,.103],[0,5.35,D+1.41,.068,.096,F],[0,5.14,D+1.45,0,0,F]],8),v(R?F:"#502526",[[0,5.51,D+.28,.32,.16],[0,5.42,D+.65,.3,.105],[0,5.365,D+1.08,.218,.085],[0,5.39,D+1.39,0]],6);for(let M=0;M<6;M++){let U=(R?-.52:.09)+M*(R?.255:.184),P=[(M%2-.5)*.54,5.82+1.73*Et(U),D-.24-1.92*Nt(U)];E(B,[0,5.81,D-.23],P,.125,.066,1,R?$n:"#8c2617"),E($n,[0,5.91,D-.23],P,.095,.04,0,B)}if(R)d($n,0,3.08,1.6,.3,.41,.17),h(),d(yn,0,3.08,1.69,.23,.321,.16),h(0,0,1.25);else{v(L,[[0,2.98,-1,.59],[0,3.09,-2.03,.43],[0,3.18,-3.61,.235],[0,3.24,-4.47,.088]],8);for(let M=0;M<13;M++){let U=1.01-M*.39,P=1.15-M*.053;E(z,[0,3.28,U],[0,3.41+P,U-.45],.128,.09,1,F),M>3&&x(F,[0,3.02+M*.018,U],[0,3.03+M*.018,U-.084],.585-(M-4)*.051)}}h();for(let M of Kn){w(M*.414,5.86,D+.12,.142);for(let P=0;P<4;P++)E(R?"#3264aa":F,[M*.48,5.85,D],[M*.54,5.9-P*.214,D-.87+.097*P],.066,.02,1,R?yn:z);for(let P=0;P<(R?7:17);P++){let k=P/(R?7:17),C=1.34-k*(R?1.6:4.3),V=R?4.37-.85*k:5.73-3.4*k;E(R?"#9e2642":P%2?"#5b3b37":"#cc9063",[M*(.19+.29*k),3.28,C],[M*(.41+.27*k),V,C-1.26],.161,.23,1,P%2?F:z),R||(E(pr,[M*.45,3.43,C],[M*(.98-.46*k),V-.8,C-1.68],.214,.213,1,P%3?F:"#b88057"),E("#4279a7",[M*.65,3.32,C],[M*(1.16-.51*k),V-1.42,C-2.11],.198,.12,1,P%2?F:"#75423a"))}if(R&&p("#5f317b",M*.58,3.46,1.14,.281,.283,.324),g(F,[[M*.44,5.99,D-.08],[M*.51,6.04,D+.23],[M*.46,5.98,D+.42]],.056,.025),!R){for(let P=0;P<4;P++)x(hi,[M*(.32-.023*P),5.49,D+.45+.126*P],[M*(.31-.023*P),5.32,D+.5+.126*P],.061,0,3);p(pr,M*.67,3.37,.67,.34,.46,.46),d("#778bb4",M*.81,3.48,.64,.25,.37,.38),g(F,[[M*.14,3.51,-.51],[M*.77,3.22,-.51],[M*.7,2.73,-.51],[M*.23,2.39,-.51]],.09);for(let P=0;P<3;P++)m($n,(k,C)=>[M*.784,3.13+(.094+C)*Et(k),-.74-P*.245+(.094+C)*Nt(k)],.033,10)}if(g(R?$n:F,[[0,3,1.58],[M*.58,3.55,1],[M*.68,3.35,.55],[M*.77,3.01,.44],[M*.6,2.61,.6],[0,2.41,.84]],R?.046:.093),h(),R)for(let P=0;P<(o?8:19);P++)d([yn,"#f682ce",wi][P%3],M*(.764-.016*(P%7-2)**2),3+.24*Et(P*7),.54-P%7*.286,.051+.025*Et(P+1));h(0,0,.73);for(let P of R?[-1,1]:[-1]){let k=R?P*1.12:-.27,C=[M*.66,.148,k-.14];v(L,[[M*.48,2.96,k,R?.292:.428],[M*.58,2.63,k+.064,R?.339:.485],[M*.62,2.24,k+.29,R?.22:.364],[M*.67,1.81,k+.36,R?.158:.216],[M*.69,1.39,k+.11,.142,.14,F],[M*.7,1.02,k-.21,.1],[M*.69,.79,k-.29,.108],[...C,.095]],a+1);for(let V=0;V<5;V++){let W=V*.139;E(R?"#50357d":"#275983",[M*(R?.819:.93),2.948-W,k+W*.4],[M*(R?.85:1.04),2.681-W,k-.722+W*.557],.119,.082,1,V%2?F:z)}d(F,...C,.131,.135,.218);for(let V=-1;V<=1;V++)v(R?F:hi,[[...C,.094],[C[0]+V*.16,.133,k+.105,.068],[C[0]+V*.293,.051,k+.39,0]],4);R||v(Mi,[[...C,.083],[M*.49,.32,k-.04,.131],[M*.48,.49,k+.124,.09],[M*.5,.41,k+.31,0]],5),h(M*P,2.66)}let U=[M*1.09,2.62+M*(R?.1:.266),2.53];v(L,[[M*.45,3.38,1.31,.251],[M*.72,3.11,1.61,.169],[M*1.04,2.98,1.78,.19],[...U,.082]],6);for(let P=0;P<5;P++){let k=P*.185;E(R?"#345594":"#30638c",[M*1.166,2.96-.236*k,1.79+k],[M*1.309,2.79-.323*k,.946+k*1.64],.146,.069,1,P%2?F:z)}for(let P=-1;P<=1;P++){let k=U[0]+P*.164,C=U[1]+P*.128;v("#29172a",[[...U,.084],[k,C-.15,2.69,.081],[k,C-.43,2.76,.06],[k,C-.6,2.66,.046],[k,C-.54,2.42,0]],5)}h(R?M*2:0,3.6)}for(let M=-2;M<=2;M++){let U=[0,2.97,R?-1.54:-4.21],P=[M*.472,R?1.38+.48*M:1.81+M*.234,(R?-4.73:-5.85)+M*M*.194],k=R?["#382746","#a03959","#504688","#447dbc","#214b72"][M+2]:F;if(E(k,U,P,R?.158:.074,R?.469:.06,1,R?F:"#ab7252"),E(k,U,P,R?.19:.113,R?.469:.06,0,R?F:"#ab7252"),R){d($n,...P,.071,.098,.064);for(let C of Kn)d("#16b7b4",P[0]+C*.074,P[1],P[2],.063,.071,.067)}}h(7)}else if(c==="lumen"||c==="myco"){let R=c==="lumen",L=R?5:5.8,F=R?2.01:2.86,z=R?1.55:1.05,B=R?"#ffab2d":"#ff84b2",N=R?"#508ee1":"#7245ee",D=R?"#142e64":"#481267",M=R?"#6dbaff":"#ef72f8",U=(C,V,W)=>[V*Nt(C),W,V*Et(C)],P=o?12:l?24:18;y=R?.22:0;let k=[[0,L+z,M],[.31,L+.96*z,N],[.59,L+.81*z,N],[.83,L+.56*z,D],[.97,L+.27*z,D],[1,L,D],[.99,L-.064,M],[.76,L-.19,N],[.44,L-.45,B],[.21,L-.55,hi],[0,L-.63,B]];v(D,k.reverse().map(([C,V,W])=>[0,V,0,C*F,C*F,W]),P,!0),h(0,0,.28),m(M,(C,V)=>U(C,F+.018,L+V),.038,32),p(B,0,L-.51,0,.577,.36,.577),h(0,0,.92),R&&(v(B,[[0,L-.97,0,0],[0,L-.799,0,.565,.565,hi],[0,L-.599,0,1.083],[0,L-.326,0,1.552],[0,L-.14,0,1.764]],P,!0),h(0,0,1.04));for(let C=0;C<P;C++){let V=Jn*C/P,W=Jn/P;if(R){let K=(ee,H)=>U(V+H*W,1.037*F*Et(.265+ee*.412),L+1.036*z*Nt(.265+ee*.412));for(let ee=0;ee<3;ee++){let H=.5*(ee%2);g("#c38b60",[K(ee,H),K(ee+.34,H),K(ee+1,H+.5)],.018,.017,3),x("#c38b60",K(ee+.34,H),K(ee+1,H-.5),.017,.017,3)}h(0,0,.31)}let j=U(V,F*.59,L-(R?.61:.44));if(g(R?"#704023":"#271032",[[0,L-(R?.96:.71),0],U(V,.49,L-(R?.846:.68)),j,U(V-.134,F,L-.04)],.092,.022,4),x(D,j,U(V+.134,F,L-.04),.041,.026,4),h(),d(R?wi:yn,...U(V,F*.85,L-.26),.069),d(hi,...j,.061),h(0,0,1.12),R){let K=C%2===0,ee=o?8:14,H=J=>U(V+(K?1:-1)*J*.39,1.45-J/ee*.98+.22*Et(J*.79),L-.22-J/ee*(3.5+.65*Nt(4*V)));if(o&&!K)continue;for(let J=0;J<ee;J++)x(K?$n:wi,H(J),H(J+1),.022,.018,3),J%4===1&&d(wi,...H(J),.047);d(hi,...H(ee),.074),h(6,V,.63)}else{let K=[U(V,1.69,.045),U(V,.81,.59),U(V+.31,.42,1.26),U(V+.7,.37,2.49),U(V+.71,.55,3.89),j];v(C%3?D:"#752b72",K.map((ee,H)=>[...ee,[.04,.24,.19,.15,.114,.064][H]]),4),g("#391548",[K[4],U(V+.53,1.15,4.41),U(V+.44,2.29,5.63)],.085,.023,3),h();for(let ee=0;ee<4;ee++)d(ee%2?yn:M,...U(V+.37,.45+.26*Nt(ee*2),1.91+ee*.92+Et(V*3)),.058);h(0,0,.87)}}if(R){for(let C=0;C<3;C++)m(C===0?wi:$n,(V,W)=>U(V,1.14-C*.24+W,4.54-C*.24),.044);x(wi,[0,4.52,0],[0,1.35,0],.046,.013);for(let C=0;C<5;C++)d(hi,0,4.19-C*.66,0,.126,.174,.126);h(0,0,.74)}else{v(D,[[0,0,0,1],[0,.81,0,.52],[0,2.76,0,.37],[0,4.34,0,.54],[0,5.4,0,1.13]],10);for(let C=0;C<6;C++){let V=C*Jn/6,W=1.11*Nt(V),j=1.11*Et(V),K=.53+.7*(C%2);v(D,[[W,.03,j,.134],[W,K,j,.058],[W,K+.12,j,.54,.54,N],[W,K+.25,j,.396],[W,K+.354,j,0]],7)}h(),m(M,(C,V)=>U(C,3.09+V,6.13+.39*Nt(C)),.022,36),h(5,6.13,.69)}}else if(c==="stone"||c==="rem"){let D=function(P,k,C,V,W,j,K){let ee=(fe,Y,ae)=>[P+fe*W*Nt(V)+Y*j*Et(V),k-fe*W*Et(V)+Y*j*Nt(V),C+ae*K],H=ee(0,.48,-1.1),J=ee(0,.63,-.18),te=ee(0,0,1);for(let fe of Kn){let Y=ee(fe,.09,.33),ae=ee(fe*.92,.28,-.42),le=ee(fe*.9,-.11,-.43);s.tri(te,Y,J,fe===1?F:L),s.tri(Y,ae,J,fe===1?F:z),s.tri(J,ae,H,F),s.tri(Y,ae,le,L),s.tri(ae,le,H,Mi)}},R=c==="stone",L=R?"#403736":"#171529",F=R?"#846957":"#464456",z=R?"#c69866":"#838999",B=R?yn:Ma,N=R?2.08:3.92,M=R?1.51:1.14,U=R?1.04:.65;v(L,[[0,N,-2.15,0],[0,N,-1.39,M*.81,U*.68],[0,N,0,M,U],[0,N,1.04,M*.88,U*.85],[0,N,1.66,M*.48,U*.61],[0,N,1.82,0]],10);for(let P=-3;P<=3;P++){let k=P*.52,C=1-.047*P*P;for(let V=-4;V<=4;V++){if(!R&&V%2)continue;let W=V*.35+.106*(P%2);D(Et(W)*M*C,N+Nt(W)*C*U,P*.52,W,.36,.37,.54)}if(R){let V=N+U*C;x(F,[0,V,k],[0,V+.91-P*P*.053,k-.62],.26,0,5);for(let W of Kn)x(B,[W*.33,V,k],[W*.42,V+.41,k-.32],.096,0,4)}}h();for(let P of Kn)for(let k=-1;k<=1;k++){let C=[P*(R?1.59:2.84-.64*k*k),.075,k*(R?1.94:2.66)],V=[P*(R?1.44:1.98-.42*k*k),R?1.14:3.02,k*(R?1.45:1.96)],W=[P*.71,N-.27,k*.74],j=[P*(R?1.37:1.49-.46*k*k),R?1.77:2.22,k*(R?1.32:1.58)],K=[P*(R?1.53:2.44-.55*k*k),R?.47:1.78,k*(R?1.64:2.31)];if(R){v(L,[[...W,.43],[...j,.51],[...V,.352],[...K,.284],[...C,.338]],7);for(let[ee,H,J]of[j,V,K])D(ee+P*.29,H,J,P*1.22,.464,.346,.454);for(let ee=-1;ee<=1;ee++)x(F,[C[0]+ee*.178,.19,C[2]],[C[0]+ee*.25,.046,C[2]+.53],.148,0,5)}else{x(L,W,j,.233,.141),x(F,j,V,.172,.119),v(pr,[[...V,.1],[...V.map((ee,H)=>ee*.75+K[H]*.25),.224],[...K,.12],[...C,0]],6);for(let ee of[j,V,K])d(L,...ee,.18);for(let ee of[j,V])d(Ma,ee[0]+P*.156,ee[1],ee[2],.058,.08,.08)}h(P*(k?1:-1),R?1.98:2.28)}if(R){v(L,[[0,2.38,1.1,.81,.58],[0,2.17,1.94,.662,.562],[0,1.94,2.51,.47,.33],[0,1.73,2.95,.25,.18],[0,1.37,3.19,.095],[0,1.06,3.16,0]],8);for(let P=0;P<4;P++)D(0,2.84-P*.24,1.46+P*.437,0,.49-P*.074,.39,.44),x(F,[0,2.84-P*.24,1.46+P*.437],[0,3.56-P*.37,1.05+P*.43],.184,0);for(let P of Kn){v(L,[[P*.29,2,1.86,.319],[P*.41,1.67,2.42,.201],[P*.36,1.19,2.75,.114],[P*.31,.89,2.74,0]],6);for(let k=0;k<3;k++)D(P*(.69-.087*k),2.43-k*.137,1.54+k*.309,P,.26,.31,.343);d(Mi,P*.486,2.07,2.39,.141,.126,.243),h(),d(yn,P*.564,2.117,2.47,.081,.068,.124),h(0,0,.87)}}else{g(pr,[[0,N+.43,0],[0,5.15,0],[.48,5.39,-.14]],.043);for(let P of Kn)for(let k=0;k<3;k++){let C=P*(.784+k*.125),V=1.08-.51*k;d(pr,C,N,V,.294),d(Ma,C+P*.16,N,V+.138,.131)}x(pr,[0,N,1.18],[0,N,1.87],.634,.53,12),x(Mi,[0,N,1.85],[0,N,1.89],.48,.48,12),m(z,(P,k)=>[(.486+k)*Nt(P),N+(.486+k)*Et(P),1.89],.03),p("#680620",0,N,1.79,.491,.491,.261),h(),p(Ma,0,N,1.98,.31,.31,.169),d(hi,0,N,2.13,.109),h(0,0,1.3)}}else if(c==="thal"){y=.16;let R=["#26285b","#343269","#263969"][e%3],L="#6c8ac9";v(R,[[0,4.44,-2.21,0],[0,4.52,-1.89,.84,.719],[0,4.48,-.81,1.26,1.124],[0,4.18,0,1.13,.99],[0,3.93,.92,.691,.623],[0,3.54,1.43,.42,.369],[0,3.34,1.79,0]],o?9:14);for(let F of Kn){for(let z=0;z<4;z++){let B=.179+z*.182;g(L,[[F*B,4.63-.378*B,1.13],[F*(B+.13),5.21-.543*B,.068],[F*(B+.24),5.58-.565*B,-.916],[F*(B+.059),5.22-.47*B,-1.84]],.041,.023,3),d(z%2?yn:"#f26eff",F*(B+.24),5.58-.565*B,-.916,.068)}h(0,0,.34),w(F*.549,4.03,1.207,.184),g(L,[[F*.18,3.95,1.539],[F*.664,4.19,1.23],[F*.945,4.26,.736]],.084,.044),h()}for(let F=0;F<8;F++){let z=F*Jn/8+.34,B=1.83-1.41*Et(z),N=2.76+.54*Nt(z*2),D=(k,C,V=0)=>[k*Nt(z+V),C,k*Et(z+V)],M=[[0,3.69,0],D(.86,3.44),D(1.63,3.05,.132),D(N,2.01+.71*B,.21),D(N+.69,B+.62,.33),D(N+.77,B+.22,.47),D(N+.48,B,.59),D(N+.05,B+.21,.71),D(N-.16,B+.52,.74)],U=M.map((k,C)=>[...k,[.46,.42,.349,.248,.172,.125,.096,.058,0][C]]),P=[U[0],U[1]];for(let k=1;k<U.length-1;k++)for(let C of[.23,.77])P.push(U[k].map((V,W)=>V*(1-C)+U[k+1][W]*C));P.push(U.at(-1)),v(R,P,a+1);for(let k=1;k<7;k++){let[C,V,W]=M[k],j=.387-.048*k;d("#d58668",C,V-j,W,j*.54,j*.27,j*.56),d(k%2?wi:yn,C+j*.78*Nt(z+.75),V+j*.61,W+j*.78*Et(z+.75),.081-.007*k)}h(6,z,.23)}}else if(c==="arb"||c==="arch"){let R=c==="arb",L=R?"#878696":"#437abb",F=R?"#191933":"#275193",z=R?"#cb9754":"#8cefff",B=R?"#505775":"#508dd8";y=R?0:.147;let N=o?8:12;if(v(F,[[0,2.39,0,.481,.384],[0,2.73,0,.56,.417],[0,3.28,0,.441,.357],[0,4.06,0,.817,.53],[0,4.39,0,.93,.43],[0,4.66,0,.427,.28],[0,4.78,0,.201,.177]],N,!0),v(R?Mi:L,[[0,4.49,0,.317],[0,5.21,.084,.177],[0,5.66,.16,.24]],8),v(L,[[0,5.29,.402,.043,.072],[0,5.41,.34,.207,.233],[0,5.7,.17,.397,.51],[0,5.91,.126,.459,.569],[0,6.18,.068,.476,.535],[0,6.42,.04,.392,.408],[0,6.584,.014,.226,.239],[0,6.638,0,0]],N,!0),v(R?B:z,[[0,5.66,.68,0],[0,5.84,.679,.071],[0,6.198,.606,.056],[0,6.47,.4,.065],[0,6.67,0,.043],[0,6.46,-.34,0]],5),R){v(F,[[0,.07,0,1.04,.77],[0,1.73,0,.73,.49],[0,2.83,0,.54,.42]],N,!0);for(let D=0;D<12;D++){let M=D*Jn/12;x(D%3===0?z:B,[1.049*Nt(M),.124,.774*Et(M)],[.553*Nt(M),2.76,.425*Et(M)],.034,.02,4)}}h(0,0,R?0:.33);for(let D of Kn){for(let P=0;P<5;P++){let k=4.35-.294*P;g(z,[[0,k-.24,.568-P*.036],[D*(.469-.056*P),k,.459-P*.032],[D*(.812-.09*P),k+.064,.104]],.029,.018,3)}if(g(R?$n:yn,[[D*.627,4.47,.36],[D*.174,4.239,.563],[0,3.762,.509],[0,2.46,.415]],.036),R){for(let P=0;P<3;P++){let k=4.55-P*.306;v(P%2?Mi:B,[[D*.392,k-.093,0,.26,.35],[D*.773,k,0,.274,.51],[D*1.052,k+.06,0,.178,.374],[D*1.31,k+.41,.06,0]],7),g(z,[[D*.391,k-.118,.26],[D*.76,k+.053,.51],[D*1.31,k+.41,.06]],.047,.012)}v(Mi,[[D*.29,4.47,-.072,.332,.37],[D*.443,4.996,-.172,.151,.373],[D*.55,5.36,-.327,0]],6),g(z,[[D*.185,4.31,.471],[D*.405,4.88,.221],[D*.55,5.36,-.327]],.043,.024),g(z,[[D*.129,5.51,.53],[D*.398,5.77,.432],[D*.617,6.04,-.237]],.02,.063,4),d(B,D*.444,6.019,.058,.114,.262,.304),d("#131322",D*.236,5.892,.568,.207,.163,.121)}h(0,0,R?0:.71),d(R?wi:hi,D*.241,5.911,.671,R?.061:.101,.054,.041),h(3,5.911,1.23);let M=R?[D*1.546,2.798+.31*D,.751]:[D*1.996,2.671,.56],U=[D*1.224,3.269,.123];v(F,[[D*.738,4.31,0,.229],[D*.976,4.166,0,.298],[...U,.169],[...M.map((P,k)=>.58*P+.42*U[k]),R?.297:.207],[...M,.142]],7),R&&v(F,[[M[0],1.338,.619,.302,.155],[M[0],M[1],.734,.225]],7),g(z,[[D*.966,4.274,.237],[D*1.28,3.26,.303],[M[0],M[1],.93]],.028,.016),d(L,...M,.173,.234,.16);for(let P=-1;P<=2;P++){let[k,C,V]=M;v(L,[[k+.066*P,C-.061,V+.081,.045],[k+.093*P,C-.249,V+.15,.039],[k+.117*P,C-.33,V+.201,.021]],4)}if(h(0,0,R?0:.531),R){if(D===1){x(Mi,[1.55,.07,.77],[1.55,5.39,.77],.069);for(let P of Kn)v(z,[[1.55,4.666,.77,.061],[1.55+P*.319,5.066,.77,.083],[1.55+P*.217,5.466,.77,.067],[1.55+P*.386,5.917,.77,0]],5);h(),d(yn,1.55,5.218,.77,.136,.286,.136)}}else{v(F,[[D*.246,2.62,0,.271],[D*.334,2.18,0,.28],[D*.398,1.541,.12,.17],[D*.444,1.139,0,.204],[D*.516,.318,0,.111]],7),d(L,D*.514,.28,.114,.137,.127,.29),g(yn,[[D*.124,2.479,.221],[D*.51,1.51,.186],[D*.507,.379,.113]],.029,.016,3),h(D,2.59,.69);let P=(k,C)=>[(3.2+C)*Nt(k),4.08+D*.946*Nt(k)+.43*Et(k),(2.95+C)*Et(k)];m($n,P,.107,40),m("#74523e",(k,C)=>{let V=P(k,.104);return V[1]+=C,V},.096,40);for(let k=0;k<24;k++){let C=k*Jn/24;d(yn,...P(C,.134),.052),k%2===0&&x(z,P(C,.106),P(C,-.274),.028,.018,3)}h(D*5,4.08,.29)}}for(let D=0;D<4;D++)d(yn,0,4.143-D*.458,.556-.032*D,.087,.172,.067);h(0,0,.92)}else if(c==="choir"){y=.224;for(let R of Kn){let L=(F,z)=>{let B=4.98*F+(R<0?of:0);return[(3.48*F+z)*Nt(B),3.79+(3.48*F+z)*Et(B)*.79,.51*Et(B*2)+.33]};for(let F=0;F<54;F++){let z=F/54,B=(F+1)/54,N=.225*(1-z*.83);s.tri(L(z,N),L(z,-N),L(B,N),"#ff8d2c"),s.tri(L(z,-N),L(B,-N),L(B,N),"#ffdf67")}}h(4,3.79,1.4),p(wi,0,3.79,0,.48),p(hi,0,3.79,.242,.313),h(0,0,1.73);for(let R of Kn){let L=o?8:l?18:14,F=o?30:48;for(let z=0;z<L;z++){let B=z%4===0?wi:R===1?yn:z%3===0?"#bc59fe":"#387cdf",N=(D,M)=>{let U=Jn*z/L+D*(R===1?4.03:-2.94),P=.141+D*3.38+M;return[P*Nt(U),3.79+P*Et(U)*.864,P*.37*Et(2*U+D*4)]};for(let D=0;D<F;D++){let M=D/F,U=(D+1)/F,P=(z%4===0?.072:.034)*(1-.68*M);s.tri(N(M,P),N(M,-P),N(U,P),B),s.tri(N(U,P),N(M,-P),N(U,-P),B),D%9===0&&d(B,...N(M,.04),.044)}}h(R*4,3.79,1.16)}}else throw Error("Unknown visitor "+c);h();let S=s.finish(),T=S.material.clone();T.flatShading=!1;for(let[R,L]of A)S.geometry.attributes.normal.array.set(L,R);let _={value:0},b={value:0},I={value:0},O={value:0};return S.geometry.setAttribute("motion",new ht(u,3)),T.onBeforeCompile=R=>{Object.assign(R.uniforms,{stride:_,blink:b,gesture:I,clock:O,drift:{value:y},offset:{value:f}}),R.vertexShader=`attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;
`+R.vertexShader.replace("#include <begin_vertex>",`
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
  `),R.fragmentShader=`varying float radiance;
`+R.fragmentShader.replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=diffuseColor.rgb*radiance;
  `)},S.material=T,S.castShadow=!1,r.add(S),r.userData={stride:_,gesture:I,clock:O,blink:b,trade:["watch","courier","neighbor","neighbor","artisan","scholar"][e%6]},r.scale.setScalar((c==="choir"?.79:c==="arch"?.89:1)*(.91+.047*(e%4))),r}var mr=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,e,t,n,s,r,c,o,l,a,f])=>({name:i,stone:new Ee(e),fog:new Ee(t),sky:new Ee(n),glow:new Ee(s),dark:r,magic:c,play:o,red:l,mist:a,speed:f,power:Math.min(1,r+c)})),eo=mr[0],Cu=["104","405","210","540","012","074","620","746","081","502","018","041"],I3={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857",132:"047",133:"458",134:"310",135:"164",136:"285",137:"018",138:"548",139:"320",140:"685",141:"458"},af=new Map;function D3(i,e,t){if(t===0||i===e)return mr[i];if(t===512)return mr[e];let n=(i*10+e)*513+t;if(af.has(n))return af.get(n);let s=t/512,r=s*s*(3-2*s),c=mr[i],o=mr[e],l={name:r<.5?c.name:o.name};for(let a of["stone","fog","sky","glow"])l[a]=c[a].clone().lerp(o[a],r);for(let a of["dark","magic","play","red","mist","speed","power"])l[a]=c[a]+(o[a]-c[a])*r;return af.set(n,l),l}function Ru(i){let e=i.sites.find(s=>s.kind==="town"),t=e?Math.atan2(e.z/i.h,e.x/i.w):i.id*2.4,n=I3[i.id]||Cu[(i.id*7+Math.floor(i.id/5))%Cu.length];return{u:Math.cos(t),v:Math.sin(t),order:n.split("").map(Number)}}function Qn(i,e,t){if(!i?.culture)return eo;let{u:n,v:s,order:r}=i.zones??=Ru(i),c=e/i.w,o=t/i.h,l=o*n-c*s,a=c*n+o*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*c*o),f=Math.min(512,Math.round(Math.abs(a)*1100));return D3(r[1],r[a>0?0:2],f)}function Pu(i){if(!i.culture)return"";let{order:e}=i.zones??=Ru(i);return e.map(t=>mr[t].name).join(" \xB7 ")}var Qe=(()=>{try{let i=new URLSearchParams(location.search).get("look");return i?i==="real":localStorage.getItem("pirate-world.look")==="real"}catch{return!1}})(),cf={value:1},Nn={grass:0,sand:1,rock:2,block:3,leaf:4,wood:5,tile:6,brick:7,sea:8,bark:9},wa=10,as=512;function Du(i,e){if(!Qe)return{value:null};let t=new Uint8Array(as*as*4*wa);for(let r=0;r<t.length;r+=4)t.set(e,r);let n=new ar(t,as,as,wa);n.wrapS=n.wrapT=jn,n.magFilter=Dn,n.minFilter=Bn,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let s=new Image;return s.onload=()=>{let r=document.createElement("canvas");r.width=as,r.height=as*wa;let c=r.getContext("2d",{willReadFrequently:!0});c.drawImage(s,0,0),t.set(c.getImageData(0,0,as,as*wa).data),n.needsUpdate=!0},s.src=i,{value:n}}var lf=Du("textures/surface.jpg",[128,128,128,255]),ff=Du("textures/normal.jpg",[128,128,255,255]),gr=`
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
`,to=i=>{i.uniforms.surfaces=lf,i.uniforms.reliefs=ff},Iu={};function Lu(i){if(i.mat!==void 0)return i.mat;i.getHSL(Iu);let{h:e,s:t,l:n}=Iu,s=-1;return i.r>1||i.g>1||e>.07&&e<.17&&t>.85&&n>.55?s=-1:(e<.11||e>.95)&&n<.47&&t>.12&&!(e>.88&&n>.33)||e>.88&&n<.33?s=Nn.wood:e>.19&&e<.47&&t>.25&&n<.62?s=Nn.leaf:t<.22&&n<.6?s=Nn.rock:s=Nn.sand,i.mat=s}var Uu=i=>["loft","guild"].includes(i)?Nn.brick:["stone","roma","hellas","khmer","nile","andean","babel","sumer","wind"].includes(i)?Nn.block:["longhouse","fjord","hale","rus","ranch","oar","malay","shelter"].includes(i)?Nn.wood:Nn.sand;function L3(){let i=Pn.lambert;i.fragmentShader.includes("filmic(")||(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`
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
 `))}var U3=`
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
}`;function Nu(i,e,t,n,s,r){L3(),i.info.autoReset=!1;let c=new ss(1,1,li),o=new Hn(1,1,{depthTexture:c}),l=new rs,a=new is,f=new Je,u=new bt(new bi(2,2),new nn({uniforms:{picture:{value:o.texture},zMap:{value:c},pixel:{value:f},dusk:n,night:s,other:r,cost:cf},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:U3,depthWrite:!1,depthTest:!1}));return u.frustumCulled=!1,l.add(u),()=>{let{width:h,height:d}=i.domElement;!h||!d||((o.width!==h||o.height!==d)&&(o.setSize(h,d),f.set(1/h,1/d)),i.info.reset(),i.setRenderTarget(o),i.render(e,t),i.setRenderTarget(null),i.render(l,a))}}var N3={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function ui(i){if(i.alien)return Qr(i.alien);if(!i.paint){let e=N3[i.culture].split(" ").map(n=>"#"+n),t=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");e[0]=t(e[0],i.id*17%31-15),e[2]=t(e[2],i.id*23%39-19),i.paint=e}return i.paint}function _n(i,e,t,n,s,r,c,o,l=!1,a="house"){if(e.alien)return sf(i,e,t,n,s,r,c,o,l,a);let f=e.culture,u=Qn(e,t,s),[h,d,p,x,g]=ui(e).map((H,J)=>{let te=new Ee(H);return J===4?te.lerp(u.glow,u.power*.88):te.lerp(u.stone,u.power*(J===1?.14:.42)).multiplyScalar(1-u.dark*.68)});Qe&&(h.mat=Uu(f),d.mat=Nn.wood,p.mat=Nn.tile);let m="#28253a",w=new Ee("#ffb752").lerp(u.glow,u.power).multiplyScalar(1+u.power*.65),A=(...H)=>H.includes(f),{sin:v,cos:E,PI:y}=Math,S=E(r),T=v(r),_=e.wet||A("malay"),b=A("arctic","ger"),I=_?2.35:e.cold?.75:.28,O=(H,J,te)=>[t+c*(H*S+te*T),n+c*(J+I),s+c*(te*S-H*T)],R=(H,J,te,fe,Y,ae,le,ve)=>i.part(H,J,...O(te,fe,Y),c*ae,c*le,c*ve,r),L=(...H)=>R("box",...H),F=(H,J,te,fe,Y,ae)=>R("cylinder",H,J,te,fe,Y,ae,Y),z=(H,J,te,fe)=>i.bar(H,O(...J),O(...te),c*fe),B=(H,J,te,fe)=>i.tri(O(...J),O(...te),O(...fe),H),N=(H,J,te,fe,Y)=>{B(H,J,te,fe),B(H,te,fe,Y)},D=a==="shed"?1:f==="loft"?l?6:3+e.id%2:A("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||A("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,M=D*8+1,U=(H,J,te)=>R("roof",te,0,H+J*.32,0,J*1.38,J*.64,J*1.32),P=(H,J,te,fe=9,Y=9)=>{for(let ae of[-1,1])B(h,[-7,H,7*ae],[7,H,7*ae],[0,H+J,7*ae]),N(te,[fe*ae,H,-Y],[fe*ae,H,Y],[0,H+J,-Y],[0,H+J,Y]),o&&z(d,[fe*ae,H,Y],[0,H+J,Y],.39);L(d,0,H+J,0,.75,.75,Y*2+.4)},k=u.dark,C=u.magic,V=u.play,W=.5+.5*v(t*31+s*.37);if(o&&k>.08)for(let H of[-1,1]){let J=6.6*H,te=Math.min(13,M),fe=A("longhouse","arctic","hale")?10.2:8.1,Y=k*(4+W*7);z(d,[J,0,fe],[J+H*k,te*.64,fe+.35],.36),z(d,[J+H*k,te*.64,fe+.35],[J-.9*H,te,fe],.32),z(d,[J-.9*H,te,fe],[J+2*H*k,te+Y,fe+.6],.26),B(d,[J,te+Y*.4,fe],[J+H*k,te+Y*.62,fe],[J-H*3*k,te+Y*1.13,fe]),k>.35&&(z(d,[J,te,fe],[J-H*1.8,te-2,fe+.43],.12),R("ball",w,J-H*1.8,te-2.5,fe+.43,.52*k,1.14*k,.52*k))}if(o&&C>.07){let H=A("longhouse","arctic","hale")?10.45:8.35;for(let J of[-1,1]){let te=6.4+C*(2+W*4);z(g,[J*3.5,.2,H],[J*3.5,6.4,H],.18),z(g,[J*3.5,6.4,H],[0,te,H],.19),V>.18&&R("ball",J===1?w:x,J*3.5,7,H,1.16*V,1.48*V,1.16*V)}R("ball",w,0,6.4+C*(2+W*4),H,.85*C,1.65*C,.85*C)}if(_){L(d,0,-.32,0,16,.72,15);for(let H of[-6,0,6])for(let J of[-6,6])L(d,H,-3,J,1,6,1);if(o)for(let H=0;H<4;H++)L(d,0,-.55*H-.32,7.7+H*.78,4.6,.62,.95)}else L(e.cold?"#798da2":d,0,-1.6,0,15.2,3.35,14.2);if(f==="shelter"){for(let H of[-1,1])R("ball",h,5*H,3,0,4,7,8);R("ball",p,0,9,-1,11,5,10),L(m,0,4,-4,11,8,4),o&&(B(x,[-6,0,7],[0,9,4],[1,0,8]),z(d,[6,0,8],[0,10,4],.43),z(d,[-6,0,8],[0,10,4],.43),R("cone",w,3,1.1,6,1.2,2.6,1.2));return}if(b){if(f==="ger"){F(h,0,3.6,0,8,7.2),R("cone",p,0,10,0,8.6,6.5,8.6),F(d,0,13,0,1.9,1.1);for(let H of[1,6.4,7.1])F(H===6.4?x:d,0,H,0,8.15,.45);if(o)for(let H=0;H<12;H++)z(d,[7.9*v(H*y/6),7,7.9*E(H*y/6)],[0,13,0],.1)}else{if(R("round",p,0,.25,0,9.3,10,9.3),o)for(let H=1;H<5;H++)F(h,0,H*1.75,0,9.15*Math.sqrt(1-(H*.17)**2),.31);L(h,0,2.3,7,6.4,4.6,6),R("round",p,0,4,7,3.35,2.1,3.6)}L(d,0,2.8,f==="ger"?8:10,4.6,5.8,.6),L(f==="ger"?g:m,0,2.4,f==="ger"?8.4:10.4,3.4,4.9,.4);return}if(f==="longhouse"){L(h,0,3,0,12,6,20);for(let H=0;H<8;H++){let J=(te,fe)=>[6.3*E(te*y/8),6+6*v(te*y/8),fe];N(H%2?h:p,J(H,-10),J(H,10),J(H+1,-10),J(H+1,10));for(let te of[-1,1])B(h,J(H,te*10),J(H+1,te*10),[0,6,te*10]);if(o)for(let te=-10;te<=10;te+=5)z(d,J(H,te),J(H+1,te),.18)}L(m,0,3,10,4,6,.5);return}if(f==="hale"){L("#494944",0,-.25,0,16,.84,15);for(let H of[-1,1])for(let J of[-6,0,6])F(d,6*H,4,J,.45,8);if(L(h,0,3,-6,13,6,1),P(6,10,p,10,10),o)for(let H=-9;H<=9;H+=2)for(let J of[-1,1])z(g,[0,16,H],[J*10,5.4,H],.16);return}L(h,0,M/2,0,15,M,14);let j=e.wet?10.3:9;if(o){L(d,0,.72,0,15.45,1.44,14.44),L(e.cold?"#dee9f5":g,0,1.46,0,15.66,.22,14.67),L(d,0,M-.33,0,15.93,.49,14.83);for(let H=0;H<D;H++){let J=H*8+4;H&&L(d,0,J-4,0,15.4,.55,14.4);for(let te of[-1,1]){let fe=A("loft","white")?4.35:A("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;L(d,te*4.65,J,7.11,fe+.6,4.45,.33),L(u.power>.35?w:e.dry?m:(H+e.id)%2?w:"#6fb5cf",te*4.65,J,7.34,fe,3.9,.19);let Y=(me,we,de)=>[te*me,J+we,de],ae=(me,we,de,Z,G,re)=>N(re,Y(me,Z,we),Y(me,G,we),Y(me,Z,de),Y(me,G,de)),le=fe*.56;L(d,te*7.6,J,0,.4,4.5,fe+.5);let ve=e.cold?"#b8dceb":e.dry?"#364461":"#517796";if(ae(7.83,-le,le,-1.94,1.94,m),ae(7.85,-le+.15,le-.15,-1.45,1.81,ve),B(e.dry?"#825943":"#b4d9e2",Y(7.88,1.8,-le+.16),Y(7.88,.16,-le+.16),Y(7.88,1.8,le-.16)),ae(7.91,-.093,.093,-1.93,1.92,d),ae(7.91,-le,le,.45,.66,d),fe>2&&(L(e.cold?"#f2f4ff":g,te*7.84,J-2.15,0,1.21,.28,fe+1.31),L(d,te*7.81,J+2.28,0,.96,.43,fe+1.1)),H===0&&!e.cold&&!e.dry&&A("edo","han","guild","tudor","paraty","salon","colonial","roma")){L(d,te*8,J-2.51,0,1.26,.76,fe+.53);for(let me=0;me<6;me++){let we=(me-2.5)*.56,de=-1.97+v(t+me)*.24;B(me%2?"#418457":"#65ad42",Y(8.2,-2.12,we-.42),Y(8.2,-2.15,we+.41),Y(8.65,de+.59,we)),B(me%3?"#ff6277":"#ffc358",Y(8.73,de,we-.29),Y(8.73,de+.37,we+.24),Y(8.73,de-.24,we+.17))}}L(d,te*4,J,-7.15,fe,4,.45),fe>2&&L(d,te*4.65,J,7.5,.25,4,.2),A("tudor","guild","edo","han","loft","rus","colonial","salon")&&L(d,te*7.2,J,7.12,.55,9,.62)}}L(d,0,3.1,7.12,4.7,6.4,.64),L(f==="swahili"?d:x,0,2.8,7.55,3.55,5.8,.28),(e.dry||e.wet)&&L(p,0,7.35,8.4,13,.45,3.3),e.cold&&(L(g,0,3,8.2,5,6.5,2.4),L(d,0,2.7,9.53,3.6,5.7,.3))}let K=(H,J=p,te=16)=>L(J,0,H,0,te,.91,te-.5),ee=(H,J,te)=>{for(let fe=0;fe<J;fe++){let Y=16-fe*12/J;L(fe%2?te:h,0,H+2+fe*4,0,Y,4,Y),K(H+4+fe*4,fe%2?g:d,Y+.7)}};switch(f){case"nile":K(M,x),K(M+1,g,17);for(let H of[-1,1]){let J=H*6;L(h,J,M*.52,7.7,4,M+3,3),L(d,J,M+2,7.7,4.5,.7,3.5),l&&(F(g,J,M+6,7.7,.76,9),R("cone",g,J,M+11,7.7,1,2,1))}L(x,0,7,8,9,1,1),R("ball",g,0,8,8,.95,.95,.5);break;case"sumer":if(ee(M,l?5:2,p),o)for(let H=-2;H<=2;H++)L(d,H*3,M-1,7.6,1,.9,1.45);break;case"babel":K(M,g),K(M-2,x),K(1,g);for(let H=-3;H<=3;H++)L(H%2?p:x,H*2,M+1,6,1.3,2,2);for(let H of[-1,1]){L(p,H*6,M/2+2,7.7,3,M+5,3);for(let J=3;J<M+4;J+=4)R("ball",g,H*6,J,9.24,1,.72,.24)}l&&ee(M+2,3,x);break;case"hellas":case"roma":case"salon":K(M,g,18);for(let H of[-7,-3,3,7])F(g,H,M/2,9,.53,M),L(g,H,M-.65,9,1.65,1,1.65),F(g,H,.5,9,.89,.85);if(L(g,0,M,8,18,1.4,5),f==="hellas")P(M+1,4.2,p,9.6,10.4),B(g,[-9,M+1,10.3],[9,M+1,10.3],[0,M+5,10.3]),B(x,[-6,M+1.55,10.4],[6,M+1.55,10.4],[0,M+4.3,10.4]);else if(f==="roma"){if(U(M+1,10,p),o)for(let H of[-5,0,5])R("round",d,H,M-2.6,7.8,2,2.35,.52),R("round",g,H,M-2.9,8,1.53,2,.55);l&&R("round","#28857e",0,M+5,0,6,8,6)}else{L(p,0,M+2,0,14,4,13),U(M+4,8,p);for(let H of[-4,0,4])L(g,H,M+2,6.7,2.3,3,1);l&&R("round",x,0,M+8,0,4,5,4)}break;case"pueblo":K(M,h),L(h,-2,M+3,-2,10,7,10),L(d,-2,M+3,3.2,2.2,3.4,.3);for(let H=-3;H<=3;H++)F(p,H*2,M,7,.38,1.5);if(o){for(let H of[3,5])z(d,[H,0,10],[H,M+3,6.5],.23);for(let H=1;H<10;H++)L(d,4,H,10-H*.29,2.4,.25,.4)}break;case"sahel":K(M,h);for(let H of[-6,-2.5,2.5,6]){L(p,H,M/2,7.3,1.2,M+3,1.8),R("cone",h,H,M+2,7.3,1.15,3,1.15);for(let J=2;J<M;J+=3)L(d,H,J,8.5,.48,.46,2.4)}l&&R("cliff",p,0,M+6,0,4,13,4);break;case"swahili":case"stone":case"wind":K(M,h);for(let H of[-1,1])L(d,H*2.4,3.6,7.7,.7,7.3,.82);if(L(d,0,7.4,7.7,5.8,.8,.8),f==="swahili"){if(o)for(let H of[-1,1])for(let J=1;J<=5;J++)R("ball",g,H*1.25,J,7.88,.14,.14,.17);L(d,0,M,8,16,.8,4);for(let H=-7;H<=7;H++)L(d,H,M+1,9.8,.28,2,.31)}else if(f==="wind"){L(h,3,M+6,0,6,13,5);for(let H=-1;H<=1;H++)L(m,3+1.6*H,M+8,2.6,.98,6,.32);L(d,3,M+12,0,7,1,6),R("round",p,-3,M,0,4,4,4)}else if(R("round",p,0,M,0,7,4.3,6),o)for(let H=1;H<M;H+=1.4)L("#c5ab87",0,H,0,15.08,.14,14.05);break;case"white":for(let H=0;H<=D;H++)L(h,0,H*8+.3,1,16,1,18),R("cylinder",h,5,H*8+.3,7,3.1,1,3.1),H<D&&L("#274b61",0,H*8+5,7.6,14,1.9,.3);L(h,-3,M+1,0,6,3,9);break;case"loft":if(K(M,d),K(M+.8,p,17),o)for(let H=0;H<D;H++){L(d,0,H*8+1,8.4,6,.36,2);for(let J of[-2.6,2.6])z(d,[J,H*8+1,9],[J,(H+1)*8+1,9],.17);z(d,[-2.6,H*8+1,9],[2.6,(H+1)*8+1,9],.25)}if(l||t%3>1){for(let H of[-1,1])for(let J of[-1,1])L(d,2.5*H,M+3,2.5*J,.6,6,.6);F("#995136",0,M+8,0,4,7);for(let H of[5,10])F(d,0,M+H,0,4.2,.44);R("cone",p,0,M+13,0,4.5,3,4.5)}else F(h,4,M+7,-4,1.4,16);break;case"han":case"edo":for(let H=0;H<(f==="han"?2:1)+(l?1:0);H++){let J=M+H*5,te=j-H*1.4;H&&L(h,0,J-2,0,1.46*te,5,1.4*te),L(d,0,J,0,2*te,1,2*te),U(J+.4,te,p);for(let fe of[-1,1])for(let Y of[-1,1])B(p,[fe*te,J,Y*4],[fe*4,J,Y*te],[fe*(te+1),J+(f==="han"?4:2),Y*(te+1)]),o&&L(x,fe*.8*te,J-.65,Y*.8*te,2,1.3,2)}if(o){for(let H of[-1,1])if(R("round",x,H*3,6.5,8.2,.72,1.23,.72),f==="edo")for(let J=0;J<5;J++)L(d,H*(3.2+J*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":ee(M,l?5:2,f==="khmer"?p:x);for(let H=-2;H<=2;H++)H&&L(d,H*3.2,M/2,7.6,1,M,1.3),o&&R("ball",g,H*2,M+2,7.3,.95,1.21,.82);R("round",g,0,M+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":P(M,f==="ranch"?4:6,p,9.5,j),L(p,0,7.5,8.7,17,.68,4.7);for(let H of[-7,-3,3,7])L(f==="paraty"?d:g,H,3.65,10.5,.54,7.4,.54);if(f==="ranch"){if(L(d,5,M+3,-3,2.2,9,2.2),o)for(let H=1;H<9;H++)L(g,0,H,-7.05,15,.12,.14)}else if(f==="paraty"){for(let H of[-1,1])for(let J of[-1,1])L(x,4.65*H+J*1.98,4,7.54,1.1,4.2,.48);K(M,d)}else L(g,-5,M+3,-3,2.4,11,2.4);break;case"andean":P(M,9,p,9.3,j);for(let H=1;H<9;H+=1.8)L(d,0,H,0,15.2,.14,14.15);for(let H of[-1,1])z(d,[2.35*H,0,8.15],[1.58*H,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":P(M,f==="oar"?5:10,p,10,10);for(let H of[-1,1])z(d,[H*9,M,10],[-H*2,M+(f==="oar"?7:13),10],.44),f==="fjord"&&R("cylinder",x,H*4,5,8,1.8,.6,1.8),f==="oar"&&z(g,[H*7,1,8],[H*4,M+4,9],.32),f==="malay"&&B(x,[H*8,M,10],[0,M+10,10],[H*5,M+9,10]);break;case"rus":if(P(M,10,p),o)for(let H=1;H<M;H+=1.3)L(d,0,H,0,15.5,.38,14.2);l&&(F(g,0,M+10,0,3.4,8),R("round",x,0,M+15,0,5,5,5),R("cone",x,0,M+20,0,4,8,4),F(g,0,M+24,0,.26,5));break;case"tudor":case"guild":P(M,11,p);for(let H of[-1,1])z(d,[7*H,M,7.5],[0,M+9,7.5],.35);if(f==="tudor"){for(let H=-2;H<=2;H++)L(d,2.1*H,M+2,7.4,.55,5,.61);for(let H of[-1,1])z(d,[7*H,8,7.8],[2*H,M,7.8],.34)}else l&&(F(d,0,M+10,0,3,9),R("cone",p,0,M+21,0,4,14,4));break}}var{cos:At,sin:ut,PI:Ft,hypot:p4}=Math,Hi="#67412e",Ht="#fff0bd",sn="#efb64d",di="#292336",Sa=["#f04b31","#ffba25","#92bf43","#9e5585"],Ta=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function Gn(i,e,t,n,s,r){i.tri(e,t,n,r),i.tri(e,n,s,r)}function zu(i,e,t,n,s,r){let[,c,o,l]=ui(e),f=Qn(e,t,n).glow.clone().multiplyScalar(1.55);for(let u of[-1,1])for(let h of[-1,1]){let d=t+u*10.7,p=n+h*13.6,x=s(d,p);if(roadDistance(e,d,p)<6||coastDistance(e,d,p)<18)continue;let g=(E,y,S)=>[d+u*E,x+y,p+S],m=(E,y,S,T,_,...b)=>i.part(E,y,...g(S,T,_),...b),w=(E,...y)=>m("box",E,...y);if(e.alien){m("cylinder",c,0,1,0,2.2,2.8,2.2),m("cylinder",l,0,2.45,0,2.45,.32,2.45);for(let E=-1;E<=1;E++){let y=E?3.4:4.25;m(e.alien==="rem"?"box":e.alien==="myco"?"round":"ball",E?o:f,0,y,E*1.45,.78,E?.7:1.44,.78)}i.blocks.push([d,p,2.45]);continue}let A=(e.id+3*u+h+8)%5,v=u===h?l:Ta[A];if(r&&u!==h){for(let E of[-1,1]){m("cliff",c,0,1,E*1.34,1,2.5,1);for(let y of[.35,1.73])m("cylinder",di,0,y,E*1.34,1.02,.19,1.02)}i.blocks.push([d,p,2.45]);continue}for(let E of[-1,1])i.bar(c,g(-2,0,E*3.6),g(-2,5.8,E*3.6),.15),i.bar(c,g(2,0,E*3.6),g(2,7.3,E*3.6),.17),i.bar(Hi,g(-2,5.8,E*3.6),g(2,7.3,E*3.6),.15);for(let E=0;E<8;E++){let y=E-4,S=E%2?Ht:v;Gn(i,g(-2.4,5.7,y),g(2.45,7.51,y),g(2.45,7.51,y+1),g(-2.4,5.7,y+1),S),i.tri(g(-2.4,5.7,y),g(-2.4,5.7,y+1),g(-2.4,5,y+.5),S)}w(c,-.9,.92,0,2.3,2,7);for(let E of[.32,1.91])w(sn,-2.11,E,0,.15,.12,7.1);for(let E=-1;E<=1;E++){w("#b07642",-1,2.1,E*2.23,2,.42,2.11);let y=Sa[(A+E+1)%4];for(let S=0;S<5;S++)m("ball",y,-1+.49*At(S*1.57),S===4?2.99:2.53,E*2.23+.5*ut(S*1.57),.41,.39,.4)}m("ball",f,-2.15,4.68,3.61,.52,.77,.52),m("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([d,p,3.97])}for(let u of[-1,1])for(let h of[-1,1]){let d=t+u*11.5,p=n+h*47,x=s(d,p);if(!(roadDistance(e,d,p)<7||coastDistance(e,d,p)<15)){i.part("cliff",c,d,x+1,p,1.8,2.4,1.8),i.part("cylinder",sn,d,x+2,p,1.61,.15,1.61),r||(i.bar(c,[d,x+1,p],[d,x+9,p],.21),i.part("round",f,d,x+9,p,.81,1.3,.81),i.part("roof",o,d,x+10.4,p,1.41,1,1.41));for(let g=0;g<9;g++){let m=g*2.4,w=d+At(m)*1.38,A=p+ut(m)*1.38;i.part("ball",e.cold?"#84a9a9":"#477333",w,x+2.4,A,.89,.78,.89),i.part("ball",g%2?Ht:Sa[e.id%4],w,x+3.15,A,.47,.5,.46)}i.blocks.push([d,p,2.06])}}}function Ou(i,e,t,n){let s=t.x+n*14,r=t.shore+t.sign*(n===1?49:25);for(let a of[-5,0,5])for(let f of[-11,0,11])if(coastDistance(e,s+a,r+f)>-4)return!1;let c=Ta[(e.id+n+1)%5],o=(a,f,u)=>[a+s,f,u+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let a=1;a<l.length;a++){let f=(u,h,d)=>{let[p,x,g]=l[u];return o(x*h*(.73+.27*d),-1.3+d*(g+1.3),p)};for(let u of[-1,1]){for(let h=0;h<4;h++)Gn(i,f(a,u,h/4),f(a-1,u,h/4),f(a-1,u,(h+1)/4),f(a,u,(h+1)/4),[Hi,c,Ht,c][h]);i.bar(sn,f(a,u,1),f(a-1,u,1),.14)}Gn(i,f(a,1,1),f(a,-1,1),f(a-1,-1,1),f(a-1,1,1),"#bf8749")}i.bar(Hi,o(0,1,0),o(0,19,0),.26),i.bar(Hi,o(0,4,-8),o(0,4,7),.17);for(let a of[-1,1]){i.bar(di,o(0,17,0),o(0,3.3,a*9),.069);for(let f=0;f<6;f++){let u=(h,d)=>o(n*ut(h*Ft/6)*1.14,4+h*2.08,a*(.3+d*(6-h)));Gn(i,u(f,0),u(f,1),u(f+1,1),u(f+1,0),f===3||a<0&&f===1?c:Ht)}i.bar(Hi,o(0,2.8,a*7),o(-n*7.2,2.5,a*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),c),!0}var Fu={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},F3={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function xr(i){return i.alien?i.culture:Object.keys(Fu).find(e=>Fu[e].includes(i.id))||"human"}function ku(i){return i.alien?i.tradition:F3[xr(i)]||""}var z3=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],hf={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function uf(i,e,t,n,s,r,c="balanced"){let o=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+t.id*199+e*313)%991,l=hf[r?.kind]||hf.town,a=s?"traveler":e===2||e===3?"neighbor":l[(e+t.id)%l.length],f=!s&&e>0&&(e+t.id)%6===2,u=!s&&e>1&&(e+t.id)%7===4&&!f&&a!=="watch",h=s?2:a==="envoy"?3:a==="scholar"||a==="watch"?2:a==="trader"?1:0,d=["han","edo","chola","khmer","malay"].includes(t.culture),p=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(t.culture),x=["loft","salon","tudor","colonial","guild","white","stone"].includes(t.culture),g=t.wet||["rain","squall"].includes(t.weather),m=t.cold||["arctic","fjord","rus","ger"].includes(t.culture),[w,A,v,E,y]=ui(t),S=c==="ultra",T=c==="lite",_=new lt,b=new i,I=n==="centaur",O=n==="reef",R=n==="dwarf",L=n==="giant",F=O?4:[32,45,73,79,96,99,114].includes(t.id)?3:[3,18,24,30,36,47,67,78,106].includes(t.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(t.id)?1:0,z=z3[F][(e+t.id)%6],B=s?.hair||(f?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][o%6]),N=Ta[(e+t.id)%5],D=["#713321","#b36b32","#e4c5a7"][e%3],M=n==="broad"?1.62:n==="slender"?.68:R?1.25:I||s?1:a==="porter"?1.26:a==="watch"?1.17:[.89,1,1.13,.96,1.24][o%5],U=n==="stride"?4.9:R?1.29:I?2.65:1.8,P=U-1.8+(I?.65:0),k=n==="reach"?2.98:1.4,C=(X,$,ne,ce,_e,Pe,Xe,Me)=>{if(X==="ball"&&_e>.5&&Pe<.34&&Me<.17){let ze=Oe=>[ne+Pe*At(Oe),ce+P+Xe*ut(Oe),_e];for(let Oe=0;Oe<6;Oe++)b.tri([ne,ce+P,_e+Me],ze(Oe*Ft/3),ze((Oe+1)*Ft/3),$)}else b.part(X,$,ne,ce+P,_e,Pe,Xe,Me)},V=(X,$,ne,ce,_e=ce)=>{let Pe=[$[0]+ce,$[1],$[2]],Xe=[ne[0]+_e,ne[1],ne[2]];for(let Me=1;Me<=6;Me++){let ze=ce*At(Me*Ft/3),Oe=ce*ut(Me*Ft/3),Fe=[$[0]+ze,$[1],$[2]+Oe],ct=[ne[0]+ze*_e/ce,ne[1],ne[2]+Oe*_e/ce];b.tri(Pe,Fe,Xe,X),b.tri(Xe,Fe,ct,X),Pe=Fe,Xe=ct}},W=s?.coat||(a==="watch"?v:a==="envoy"?E:[E,Ta[o%5],v,w,"#287780","#754875","#ca4149"][(o+3*e)%7]),j=a==="porter"?A:p||d?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(e+t.id)%5],K=O?"#205167":B,ee=h>=2?y:a==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(e+t.style)%4],H=O?"#1a9898":t.cold?"#5585b9":e%2?"#3e908b":"#ab633c",J=(X,$=8)=>{for(let ne=1;ne<X.length;ne++){let ce=([ze,Oe,Fe,,ct=0],kt)=>[Oe*ut(kt),ze+P,ct+Fe*At(kt)],_e=X[ne-1],Pe=X[ne],Xe=ce(_e,0),Me=ce(Pe,0);for(let ze=1;ze<=$;ze++){let Oe=2*Ft*ze/$,Fe=ce(_e,Oe),ct=ce(Pe,Oe);b.tri(Xe,Fe,Me,_e[3]),b.tri(Fe,ct,Me,_e[3]),Xe=Fe,Me=ct}}},te=(X,$,ne,ce)=>b.tri([$[0],$[1]+P,$[2]],[ne[0],ne[1]+P,ne[2]],[ce[0],ce[1]+P,ce[2]],X),fe=!R&&!I&&!L&&n!=="moss",Y=u?.715:fe?.596:I?.69:R?.87:.74,ae=n==="stride"?1.11:fe?1.55:I?1:R?1.08:1.32,le=fe?u?.75:.81:I?.92:.96,ve=X=>X<U?X*ae:U*ae+(X-U),me=s?s.style%7:(o+3*e)%7,we=!R&&!I&&!u&&(p||h===3||me===1||me===5||m&&e%2),de=I?2.1:R?1.65:we?.66:t.cold?1.29:1.5,Z=M*(we?1.21:e%3===1?1.09:.94);J([[de,Z,.79*M,j],[de+.11,Z,.8*M,ee],[de+.19,.98*Z,.79*M,W],[2.05,.85*M,.67*M,W],[2.22,.75*M,.59*M,j],[2.5,.71*M,.57*M,W],[2.74,.7*M,.56*M,W],[3.23,.93*M,.71*M,W],[3.58,.74*M,.5*M,Ht],[3.84,.26,.27]]),n==="broad"&&C("round",W,0,2.88,0,1.54,.91,1.2),C("ball",sn,0,2.36,.69*M,.21,.17,.12);for(let X=0;X<8;X++){let $=(ne,ce,_e)=>[Z*_e*ut(Ft*ne/4),de+ce,.83*M*_e*At(Ft*ne/4)];te(X%2?ee:Ht,$(X,.18,1.01),$(X+1,.18,1.01),$(X+.5,we?.51:.31,.946))}if(me===3||we||d)for(let X of[-1,1])te(j,[X*.62*M,3.57,.57*M],[X*.26*M,3.44,.75*M],[-X*.48*M,2.29,.66*M]),te(ee,[X*.77*M,2.51,.09*M],[X*.73*M,2.21,.31*M],[0,2.35,.81*M]);C("ball",t.cold?Ht:j,0,3.64,0,t.cold?1.06:.85,t.cold?.37:.24,.77);for(let X of[-1,1])te(ee,[X*.87*M,3.58,.4],[X*.44*M,3.67,.72],[0,3.13,.78*M]),te(Ht,[X*.44*M,3.67,.72],[0,3.55,.79],[0,3.13,.78*M]),te(ee,[0,3.22,.79*M],[X*.25,2.77,.77*M],[X*.07,2.87,.8*M]);if(C("ball",sn,0,3.2,.84*M,.17,.17,.12),s||g||h>=2||me===4)for(let X of[-1,1]){let $=(ne,ce)=>[X*(.045+ne*(.86+ce*.44))*M,3.52+P-ce*(s?2.28:1.81)+ne*ce*.32,(-.69-.55*ce+.44*ne*ne+.08*At(ne*12))*M];for(let ne=0;ne<6;ne++){let ce=ne/6,_e=(ne+1)/6;Gn(b,$(ce,0),$(_e,0),$(_e,.9),$(ce,.9),ne%3?W:j),Gn(b,$(ce,.9),$(_e,.9),$(_e,1),$(ce,1),ee),b.tri($(ce,.91),$(_e,.91),$((ce+_e)/2,.74),sn)}}if(a==="artisan"||a==="gardener"){let X=a==="gardener"?"#fff1bd":A;for(let $ of[-1,1]){let ne=(ce,_e,Pe)=>[$*ce*M,_e+P,Pe*M];Gn(b,ne(0,2.29,.81),ne(.51,2.29,.64),ne(.73,de+.08,.71),ne(0,de+.08,.95),X),Gn(b,ne(0,2.96,.81),ne(.3,3.06,.78),ne(.45,2.45,.64),ne(0,2.45,.82),X),b.tri(ne(0,2.09,.89),ne(.5,2.08,.79),ne(.25,1.79,.88),j)}}else if(h>=2)for(let X of[-1,1]){C("ball",a==="watch"?"#465677":ee,X*.89*M,3.48,0,.56,.34,.57);for(let $=-2;$<=2;$++){let ne=(ce,_e)=>[X*(.88*M+.58*At(ce)),_e,.62*ut(ce)];te(sn,ne($*.49-.26,3.53),ne($*.49+.26,3.53),ne($*.49,3.05+.08*At($*3)))}}else if(!s){let X=a==="porter",$=M*(g?1.21:.92);C("box",A,0,2.76,-$,X?1.47:1.16,X?1.56:.83,.67),C("box",ee,0,2.96,-$-.34,X?1.48:1.19,.19,.065),C("ball",sn,0,2.93,-$-.41,.14,.16,.072),X&&b.bar(Ht,[-.89,3.61+P,-$],[.89,3.61+P,-$],.22)}if(d||p||h===3){let X=.84*M;for(let $ of[-1,1]){let ne=(ce,_e)=>[$*X*(.24+.24*ce+.29*_e),2.48+P-_e*(we?1.65:1.12),M*(.76+.19*_e-.11*ce)];Gn(b,ne(0,0),ne(1,0),ne(1,.87),ne(0,.97),j),Gn(b,ne(0,.97),ne(1,.87),ne(1,.91),ne(0,1),ee)}}if(S||h===3)for(let X=0;X<7;X++){let $=(X-3)*.34;C("ball",X%2?y:sn,.91*M*ut($),3.26-.17*At($),.83*M*At($),.068,.097,.068)}J([[3.55,.33,.31,z],[4.04,.29,.29,z]]);let G=b.p.length,re=f?"#fff3e3":O?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][e%4];J([[3.77,.08,.21,z,.43],[3.94,.49,.54,z,.27],[4.18,.76,.78,z,.126],[4.4,.91,.86,z,.096],[4.74,1,.94,z,.045],[5.16,.94,.88,z],[5.6,.28,.22]],16),J([[3.92,.55,.28,K,-.52],[4.71,1.08,.84,K,-.32],[5.32,1.15,1.07,K,-.13],[5.81,.82,.76,K,-.13],[6.03,0,0,K,-.13]],10);let xe=(X,$,ne,ce,_e,Pe,Xe)=>{let Me=[X-Xe,$,ne],ze=[X+Xe,$,ne],Oe=[X+.31*ce,$+_e*.34,ne+Pe*.34+(ne>0?.15:-.15)],Fe=[X+ce,$+_e,ne+Pe];te(K,Me,Oe,Fe),te(K,ze,Fe,Oe),te(K,Me,ze,Oe),te(re,Me,[Oe[0],Oe[1]+.09,Oe[2]],Oe)};for(let X=-3;X<=3;X++){let $=.295*X,ne=-1.22+$*$*.6;xe($,5.29,ne,me===2?.43:.2*ut(X),me===2?-1.94+.6*Math.abs($):-1.03+.18*ut(e+X),-.16,.26)}if(me===1||me===4)for(let X of me===1?[1,-1]:[1]){C("ball",K,X*.93,5.26,-.66,.51,.56,.52),C("ball",ee,X*.96,4.99,-.76,.46,.19,.45);for(let $=-1;$<=1;$++)xe(X*.99+$*.19,4.99,-.82,X*(.38+$*.16),-1.71+.35*$,-.38,.33)}let ye=u?.125:a==="watch"?-.052:[.012,.083,.057,.101][o%4],ge=u||o%3===1,Ne=b.p.length;for(let X of[-1,1]){let $=(ce,_e,Pe=0)=>[X*ce,4.53+(_e-4.53)*(ge?1.18:f?.68:.91)+P,1.004-.5*ce*ce+Pe],ne=a==="watch"?.088:(me%3-1)*.065;for(let ce=0;ce<6;ce++){let _e=(Xe,Me)=>$(.115+Xe*.092,4.53+ne*Xe/6+Me*.159*ut(Ft*Xe/6),.019);Gn(b,_e(ce,-1),_e(ce+1,-1),_e(ce+1,1),_e(ce,1),"#fff9ed");let Pe=Xe=>$(.115+Xe*.092,4.558+ne*Xe/6+.19*ut(Ft*Xe/6),.049);Gn(b,Pe(ce),Pe(ce+1),_e(ce+1,1),_e(ce,1),di)}b.tri($(.54,4.66,.06),$(.75,4.639+ne,.04),$(.65,4.52+ne,.04),di);for(let[ce,_e,Pe,Xe,Me]of[[di,4.53,.148,.178,.059],[H,4.51,.122,.139,.083],[di,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let ze=ce==="#ffffff"?.36-X*.052:.36,Oe=Fe=>$(ze+Pe*At(Fe*Ft/4),_e+Xe*ut(Fe*Ft/4),Me);for(let Fe=0;Fe<8;Fe++)b.tri($(ze,_e,Me+.008),Oe(Fe),Oe(Fe+1),ce)}}let Ae=b.p.length;te(z,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),te("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let X of[-1,1])if(te("#762e46",[X*.216,4.105+ye,.928],[0,4.11,.945],[0,4.092-.33*ye,.947]),f){te("#824545",[X*.6,4.38,.827],[X*.81,4.42,.659],[X*.57,4.347,.842]);for(let $=0;$<3;$++)xe(X*(.19+.152*$),4.098,.924-$*.085,X*.12,-.64+$*.14,-.16,.201)}else if(ge)for(let $=0;$<3;$++)C("ball","#ba604b",X*(.32+$*.083),4.31+.027*ut($*2),.934-.037*$,.029,.024,.018);if(me===5||me===6||me===3)for(let X=-4;X<=4;X++){let $=X*.348,ne=X%2?.3:-.28,ce=(_e,Pe)=>[ut($+_e)*(1.13+.19*Pe)+.31*ut(Pe*4+ne)*Pe,5.41-Pe*(me===3?2.47:3.37)+Pe*ne,-At($+_e)*(1.17+.87*Pe)-.3*Pe];for(let _e=0;_e<4;_e++){let Pe=_e*.25,Xe=Pe+.25;for(let Me of[-1,1])Gn(b,ce(0,Pe),ce(Me*.24*(1-Pe*Pe),Pe),ce(Me*.24*(1-Xe*Xe),Xe),ce(0,Xe),Me===1&&_e===1?re:K)}}for(let X of[-1,1]){if(C("ball",z,X*.96,4.44,0,.17,.26,.16),me%2===0&&C("ball",sn,X*.995,4.24,.12,.083,.16,.092),te(K,[X*.14,4.87,.994],[X*.6,4.98-.055*(me%3),.835],[X*.32,4.955,.967]),C("ball",F===1?"#9d5257":"#e98c82",X*.61,4.275,.73,.132,.064,.053),te(K,[X*.66,5.36,.65],[X*1.063,5.12,.27],[X*.865,4.24,.59]),te(K,[X*.66,5.36,.65],[X*.865,4.24,.59],[X*.73,4.81,.76]),O){for(let $=0;$<3;$++){let ne=4.23+P+$*.26;b.tri([X*.69,ne,.17],[X*1.64,ne+.29+$*.21,-.36],[X*.71,ne+.39,0],"#ff945b"),C("ball",Ht,X*.57,4.36+$*.12,.64,.057,.042,.047)}C("ball",sn,X*.84,4.09,0,.13,.23,.13),b.tri([0,2+P,-2.1],[X*1.05,2.4+P,-3.18],[0,2.06+P,-2.93],z)}(L||R||I)&&C("ball",sn,X*.89,3.55,0,.42,.29,.51)}if(!R&&!L){ye>.08&&te("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let X=-2;X<=2;X++){let $=X*.345;xe($,5.46,1.017-$*$*.57,me===2?.255:-.16+.04*X,-.53+.14*At(X+me),.066,.29)}}if(n==="plume"){for(let X of[-1,1])for(let $=0;$<5;$++){let ne=X*(1.4+$*.35),ce=4.6-$*.44;b.bar($%2?Ht:"#8acce9",[X*.44,3.21,-.63],[ne,ce,-1.73],.26),b.tri([X*.44,3.21,-.63],[ne,ce,-1.73],[ne+X*.23,ce+.79,-1.98],Ht)}C("cylinder",sn,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let X of[-1,1]){b.bar(Hi,[X*.49,5,0],[X*.91,6.92,-.14],.14),b.bar(Hi,[X*.75,6.09,0],[X*1.54,6.45,0],.11);for(let[$,ne]of[[.91,6.92],[1.54,6.45],[.48,5.93]])C("round",t.cold?Ht:"#80bf53",X*$,ne,0,.43,.34,.41);C("ball","#fec451",X*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let X=-2;X<=2;X++)C("cone",X%2?"#55f1ed":"#c38bff",X*.38,5.86-.17*Math.abs(X),0,.34,2.1-.3*Math.abs(X),.34);for(let X of[-1,1])C("cliff","#6386b6",X*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){C("round",Ht,0,5.38,0,1.77,.31,1.61),C("round",t.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let X=0;X<8;X++)C("ball",Ht,1.37*ut(X*.785),6.16,1.22*At(X*.785),.24,.17,.24)}else if(O)C("cone","#ed6345",0,5.65,0,.43,1.37,.65),C("ball",z,0,2.16,-1.38,.49,.51,1.37);else if(L||R)if(C("round",B,0,3.99,.66,.79,.62,.47),C("ball",z,0,4.26,.97,.23,.17,.19),C("cliff",R?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),C("cylinder",sn,0,5.17,0,1.12,.15,1.08),L)for(let X of[-1,1])C("cone",Ht,X*.85,5.83,0,.24,1.26,.24);else C("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(m)C("round",W,0,5.56,-.13,1.14,.72,1.05),C("ball",Ht,0,6.22,-.13,.32,.35,.31),C("cylinder",Ht,0,5.23,0,1.17,.24,1.15);else if(!s&&(d&&(g||e%2)||a==="gardener")){J([[5.14,1.02,1.01,j],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let X=0;X<12;X++){let $=X*Ft/6;te(A,[0,6.24,0],[2.03*ut($),5.08,2.03*At($)],[2.03*ut($+.055),5.08,2.03*At($+.055)])}}else if(!s&&(p||t.dry)){J([[5.08,1.11,1.09,E],[5.26,1.31,1.26,Ht],[5.61,1.36,1.29,w],[6.01,1.04,1.05,Ht],[6.31,0,0]],10),C("ball",y,0,5.41,1.29,.24,.27,.097);for(let X of[-1,1])te(w,[X*.71,5.52,-.94],[X*1.27,5.6,-.36],[X*1.41,3.34,-1.64])}else!s&&x?J([[5.19,1.57,1.53,j],[5.34,1.58,1.56,di],[5.36,1.18,1.16,ee],[5.62,1.17,1.16,j],[h>1?6.99:6.22,1.19,1.18,j],[h>1?7:6.23,0,0]],10):!s&&d?(C("round",K,.03,6.22,-.41,.61,.69,.66),C("cliff",ee,0,5.94,-.41,.56,.26,.6),b.bar(sn,[-1.25,5.73+P,-.49],[1.36,6.26+P,-.43],.066),C("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(e%2||t.dry)&&(C("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),C("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),C("cylinder",W,0,5.41,0,1.18,.16,1.18));if(!s&&(h>=2||S)&&!L&&!R){let X=o%2?1:-1;for(let $=0;$<3;$++){let ne=X*(.96+$*.18),ce=5.36-$*.25;C("ball",$===1?sn:ee,ne,ce,.77,.21,.21,.19),te(ee,[ne-.2,ce,.83],[ne+.19,ce,.82],[ne+X*(.79+.26*$),ce+1.69-$*.27,.1])}}if(s){let X=s.style%4;for(let $=-X-1;$<=X+1;$++){let ne=$*.33,ce=.21,_e=(Xe,Me)=>[ut(ne+Xe)*(1.15+Me*.18),5.33+P+Me,At(ne+Xe)*(1.14+Me*.24)],Pe=_e(.18,.68+.28*At($*2)+.14*X);b.tri(_e(-ce,0),Pe,_e(0,.23),sn),b.tri(_e(0,.23),Pe,_e(ce,0),W)}C("round",ee,0,5.48,1.25,.14,.21,.085)}let Le=b.p.length,at=Le;I&&(b.part("round",D,0,2.78,-1.46,1.06,1.08,2.43),b.part("ball",D,0,2.79,-3,1.04,1.14,1.2),b.part("cliff",N,0,3.25,-1.58,1.16,1,1.18),b.part("cylinder",sn,0,3.49,-1.58,1.17,.12,1.18),b.bar(B,[0,3.06,-3.66],[0,1.23,-4.78],.38));let be=Array(b.p.length).fill(0);for(let X=Ne;X<Ae;X+=3)be[X]=3,be[X+1]=4.54+P;function Ue(X,$,ne){for(;be.length<b.p.length;)be.push(X,$,ne)}for(let X of[-1,1]){for(let Me of I?[0,-3]:[0]){let ze=X*(I?.64:.4*M),Oe=I?D:di,Fe=[ze,U*.53,Me+.074];V(Oe,[ze,U,Me],Fe,I?.35:.323,I?.24:.216),V(Oe,Fe,[ze,.31,Me],I?.24:.218,.18),I||(V(Hi,[ze,.2,Me],[ze,.79,Me],.21,.266),b.part("ball",ee,ze,.79,Me,.283,.082,.286)),I?b.part("ball",di,ze,.24,Me+.1,.36,.28,.52):Eu(b,ze,Me,di,Hi,ee),I&&b.part("ball",Ht,ze,.68,Me,.3,.32,.32),Ue(Me?-X:X,U,Me)}let $=-X*M,ne=3.57+P,ce=k*(fe?1.34:1.14),_e=[$*1.16,ne-ce*.55,-.075],Pe=[$*1.21,ne-ce,.19];b.part("ball",W,$*.84,ne-.24,0,.36,.39,.345),V(W,[$*.82,ne-.16,0],_e,.336,.224),V(j,_e,[$*1.17,ne-ce*.65,.012],.266,.267),V(ee,[$*1.17,ne-ce*.65,.012],[$*1.177,ne-ce*.7,.04],.27,.274),V(t.cold?W:z,[$*1.17,ne-ce*.68,.02],Pe,.206,.128);let Xe=t.cold?j:z;if(b.part("round",Xe,...Pe,.165,.209,.19),!T){let[Me,ze,Oe]=Pe;V(ee,[Me,ze+.19,Oe-.036],[Me,ze+.26,Oe-.061],.17,.18);for(let Fe=0;Fe<4;Fe++){let ct=Oe-.111+.075*Fe;V(Xe,[Me,ze-.09,ct],[Me+X*.068,ze-.288+.027*Math.abs(Fe-1),ct+.027],.056,.04)}}if(b.part("ball",Xe,Pe[0]+X*.112,Pe[1]-.024,.31,.088,.123,.105),!T&&X===1&&!s){let[Me,ze,Oe]=Pe;if(a==="neighbor")b.part("ball",Sa[(e+t.id)%4],Me,ze-.18,Oe+.16,.22,.23,.22),b.tri([Me,ze-.32,Oe+.19],[Me+.32,ze-.34,Oe+.21],[Me+.21,ze-.51,Oe+.18],"#8bb649");else if(a==="watch"||a==="scholar")b.bar(A,[Me,ze-.94,Oe],[Me,ze+1.42,Oe],.057),b.part("ball",a==="watch"?"#ffcd62":E,Me,ze+1.54,Oe,.24,.42,.24),b.part("cone",j,Me,ze+1.98,Oe,.31,.33,.31);else if(a==="gardener"||a==="trader"){b.part("cliff","#b4703d",Me,ze-.42,Oe+.38,.47,.58,.44);for(let Fe=0;Fe<3;Fe++)b.part("ball",Sa[(Fe+e)%4],Me+At(Fe*2)*.24,ze-.12,Oe+.38+ut(Fe*2)*.24,.18,.19,.18)}else a==="artisan"&&b.part("box",di,Me,ze-.21,Oe+.27,.26,.26,.63)}Ue(2*X,ne,0)}let ke=3.77+P;for(let X=0;X<b.p.length;X+=3){let $=X>=G&&X<Le;if(I&&X>=at&&!be[X])continue;let ne=$?Y:le;b.p[X]*=ne,b.p[X+2]*=ne,b.p[X+1]=$?ve(ke)+.09+(b.p[X+1]-ke)*Y:ve(b.p[X+1]),be[X]&&(be[X+1]=$?ve(ke)+.09+(be[X+1]-ke)*Y:ve(be[X+1]),be[X+2]*=ne)}let We=b.finish(),Ie=We.material.clone(),qe={value:0},je={value:0},mt={value:0};We.geometry.setAttribute("hinge",new ht(be,3));let ie=Ie.onBeforeCompile;Ie.onBeforeCompile=X=>{ie?.call(Ie,X),X.uniforms.stride=qe,X.uniforms.blink=je,X.uniforms.wave=mt,X.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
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
  `)},We.material=Ie,We.castShadow=!1,_.add(We),_.userData.stride=qe,_.userData.blink=je,_.userData.trade=a,_.userData.gesture=mt;let Ce=s?.88+.048*(e%4):u?.754:f?.89:.927+.038*(o%5);return _.scale.setScalar(Ce*(L?2.13:R?.69:I?1.18:1)),_}function O3(i,e){let t=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=e.kind==="ward"?e.n+1:e.kind==="farm"?4:e.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(e.kind==="port"?2:0);return Math.max(3,Math.round(s*(t?.65:n?1.19:1)*(xr(i)==="giant"?.5:1)))}function Bu(i,e,t,n="balanced"){let s=[],r,c,o;return(l,a,f,u,h=n,d)=>{let p,x=1/0;if(a)for(let y of a.districts){if(!hf[y.kind])continue;let S=f-a.x-y.x,T=u-a.y-y.z,_=y.kind==="capital"?255:174,b=(S*S+T*T)/(_*_);if(b>=1)continue;let I=b*(y===r?.81:1);I<x&&(x=I,p=y)}if(!p){for(let y of s)y.visible=!1;return}if(r!==p||o!==h){for(let y of s)i.remove(y),y.children[0].geometry.dispose(),y.children[0].material.dispose();r=p,o=h,c=xr(a)==="giant",s=[]}let g=p.kind==="ward",m=p.kind==="farm",w=p.kind==="capital",A=O3(a,p),v=At(l*Ft/180),E=h==="lite"?Math.max(3,Math.ceil(A*.64)):A;for(;s.length<E;){let y=a.alien?Au(e,s.length,a,h):uf(e,s.length,a,xr(a),null,p,h);a.alien&&xu(y.children[0],a.alien),s.push(y),i.add(y)}for(let y=0;y<E;y++){let S=s[y],T=S.userData,_=T.trade;if(S.visible=y<2||_==="watch"||v>-.12-.085*((y+a.id)%7),!S.visible)continue;let b=_==="neighbor",I=p.kind==="town"&&y>=2&&(_==="trader"||_==="gardener"||_==="artisan"),O=g?p.end/2-3:b?28:m?44:w?94:I?9+Math.floor(y/2)*1.92:y<2?45:y<6?49:p.kind==="port"?48+y*.72:51+Math.floor(y/2)*1.67,R=!b&&(w?y%3!==0:!m&&!g&&!I&&y%2),L=O*Ft/4.1,F=b?8:I?7.5:_==="watch"?1.8:3.7,z=((b?2:y)*2.4+1.02+Ft/2)/Ft,B=l+z*L+Math.floor(z)*F,N=Math.floor(B/(L+F)),D=B-N*(L+F),M=N*Ft-Ft/2+Math.min(1,D/L)*Ft,U=Math.max(0,Math.min(1,(D-L)*3,(L+F-D)*3)),P=b?(y===2?-1:1)*(c?3.15:2.46):I?(y%2?1:-1)*(5.33+.42*U):(c?3:4)*At(M),k=O*ut(M);if(p.kind==="town"&&y>0)for(let J=0;J<y;J++){if(!s[J].visible)continue;let te=s[J].position,fe=te.x-a.x-p.x,Y=te.z-a.y-p.z,ae=k-(R?fe:Y),le=P-(R?Y:fe);if(ae*ae+le*le<3.24){let ve=Math.abs(P)>4.5?-Math.sign(P):le>=0?1:-1;P=Math.max(-5.8,Math.min(5.8,P+ve*(1.8-Math.sqrt(ae*ae+le*le))))}}let C=p.x+(R?k:P),V=p.z+(R?P:k);g&&([C,V]=p.point(O+6+k,P)),w&&(R?V+=y%3===1?-24:104:V+=43),m&&(V+=21);let W=a.alien&&y===0&&p.kind==="town";W&&(C=p.x,V=p.z+45);let j=W?0:ut(5.2*l/S.scale.x+y)*(.11+.37*Math.abs(At(M)))*(1-U),K=R?Math.atan2(O*At(M),-4*ut(M)):Math.atan2(-4*ut(M),O*At(M))+(g?Math.atan2(p.dx,p.dz):0),ee=b?-Math.sign(P)*Ft/2+(g?Math.atan2(p.dx,p.dz):0):I?Math.sign(P)*Ft/2:K+.83;S.position.set(a.x+C,t(a,C,V)+.14,a.y+V),S.rotation.y=K+U*Math.atan2(ut(ee-K),At(ee-K)),W&&d&&d.copy(S.position),W&&(S.rotation.y=({velshari:1.13,skaari:-1.14,stone:1.04,rem:.39,thal:.23,arb:.22}[a.alien]||0)+.105*ut(.68*l)),S.children[0].position.y=.075*Math.abs(j),T.stride.value=j,T.clock&&(T.clock.value=l);let H=b&&h!=="lite"&&Math.abs(ut((l+3)*Ft/180))<.43;T.gesture.value=U*(H?.65+1.98*Math.max(0,ut(2*l+y)):b?.66+.49*ut(4*l+y*3):_==="artisan"?.85+.47*ut(l*7):I?1.04+.26*ut(l*3):.44+.16*ut(l*4)),T.blink.value=Math.max(0,.95-Math.abs((l+y*1.37)%(3.36+.31*(y%5))-2.24)*11),S.scale.y=S.scale.x*(1+.012*At(4*l+y))}}}var{sin:pi,cos:Ls,PI:Aa,hypot:Ea,atan2:df}=Math,k3=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],B3=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],V3=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),Vu=i=>{let e=i.sites.find(t=>t.kind==="town");return{id:i.id,x:i.x+e.x,z:i.y+e.z}},Hu=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function Gu(i,e,t,n){let s=k3.map(([E,y,S,T,_,b],I)=>{let O=n[E],R=n[V3.get(E)];return{...Vu(O),name:y,role:S,coat:"#"+T,hair:"#"+_,kind:b,style:I,line:B3[I],trip:R&&{away:Vu(R),a:Hu(O),b:Hu(R)}}}),r=n[7],c={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(c);let o=new Map,l=[c];for(let E of s)E.boat||(o.set(E.id,E),E.trip&&(o.set(E.trip.away.id,E),l.push(E)));function a(E,y){if(E.boat){let F=y*.084;return{x:E.x+66*Ls(F),z:E.z+36*pi(F),yaw:df(-66*pi(F),36*Ls(F)),sailing:!0,to:7}}let S=E,T=(y+E.style*37)%360;if(E.trip){let{away:F,a:z,b:B}=E.trip;if(T>=90&&T<180||T>=270){let N=T<180,D=T%90/90,M=N?D:1-D;return{x:z.x+(B.x-z.x)*M,z:z.z+(B.z-z.z)*M,yaw:df(B.x-z.x,B.z-z.z)+(N?0:Aa),sailing:!0,to:N?F.id:E.id}}T>=180&&(S=F)}let _=34+E.style%7*4,b=(y+E.style*7)%_,I=b<5,O=Math.max(0,b-5)/(_-5)*Aa*2+E.style,R=1.1+E.style%4*.4,L=16+E.style%6*2;return{x:S.x+R*Ls(O),z:S.z+L*pi(O),yaw:df(-R*pi(O),L*Ls(O)),id:S.id,rest:I}}function f(E,y){let S=a(E,w(E,y));return(S.sailing?E.boat?"Off ":"Sailing to ":"")+n[S.to??S.id].name}let u,h,d,p,x,g,m;function w(E,y){if(E!==x||y<g||y>=g+21)return y;let S=y-g;if(S<7)return g;let T=(S-7)/14;return y-7*(1-T)*(1-T)*(1+2*T)}function A(E,y,S=!1){let T=a(E,y),{x:_,z:b,yaw:I,sailing:O}=T,R=O?56:E.kind==="giant"?18:10;return S&&(x=E,g=y),{x:_+(O?33:0),y:b+(O?R:Math.sign(Ls(I)||1)*R),yaw:O?-.53:Ls(I)>=0?0:Aa,pitch:O?.29:E.kind==="dwarf"?.59:E.kind==="giant"?.2:.47}}function v(E,y,S,T,_){u&&(u.visible=!1);let b,I;if(y){if(b=o.get(y.id),!b||(I=a(b,w(b,E)),I.id!==y.id||Ea(S-I.x,T-I.z)>173))return""}else{let R=520;for(let L of l){let F=a(L,w(L,E));if(!F.sailing)continue;let z=Ea(S-F.x,T-F.z);z<R&&(R=z,I=F,b=L)}if(!b)return""}let O=!!I.sailing;if((h!==b||O!==d||m!==_)&&(u&&(i.remove(u),u.traverse(R=>{R.isMesh&&R.geometry.dispose()}),p&&p.children[0].material.dispose()),p=b.boat?null:uf(e,12+b.style,n[b.id],b.kind,b,null,_),u=O?H3(e,b.coat):p,O&&p&&(p.position.set(0,4.1,7),u.add(p)),i.add(u),h=b,d=O,m=_),u.visible=!0,u.rotation.y=I.yaw,O?(u.position.set(I.x,.35*pi(1.55*E),I.z),u.rotation.z=.045*pi(E*1.2)):u.position.set(I.x,t(y,I.x-y.x,I.z-y.y)+.12,I.z),p){let R=b===x&&E>=g&&E<g+7;p.userData.gesture.value=R?1.6+.46*pi(E*6):I.rest?.47+.27*pi(E*3+b.style):0,p.userData.stride.value=O||I.rest||R?0:.36*pi(4.4*E)*Ea(.14*pi(I.yaw),Ls(I.yaw)),p.userData.blink.value=Math.max(0,1-Math.abs((E+b.style)%4.4-1.21)*13)}return Ea(S-I.x,T-I.z)<(O?115:32)?b.name+" \xB7 "+b.role:""}return{list:s,update:v,meet:A,route:a,where:f,get current(){return h}}}function H3(i,e="#eb5943"){let t=new lt,n=new i,s="#ffc64c",r="#182843";for(let c of[-1,1]){n.part("round",r,c*4,1,0,2.2,3,15),n.part("round",s,c*4,2.5,0,2.35,1.4,15.4),n.bar(s,[c*4,3,10],[c*3,7,16],.47);for(let o=0;o<5;o++)n.part("ball","#66ddea",c*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let l=(h,d)=>[c*(.32+d*(10-7*h)),6+18*h,3-7*h+4*pi(h*Aa)*d],a=o/8,f=a+.125,u=o===0||o===7?s:o===4?r:e;n.tri(l(a,0),l(a,1),l(f,1),u),n.tri(l(f,1),l(f,0),l(a,0),u)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),t.add(n.finish()),t}var pf=new WeakMap,G3;function W3(){let i=document.createElement("canvas");i.width=i.height=512;let e=i.getContext("2d"),t=rand(6451);e.fillStyle="white",e.fillRect(0,448,64,64);function n(r,c,o,l,a,f){e.save(),e.translate(r,c),e.rotate(o),e.fillStyle="rgb("+f+","+f+","+f+")",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(a,-l*.32,1,-l),e.quadraticCurveTo(-a*.82,-l*.64,0,0),e.fill(),e.fillStyle="rgba(255,255,246,.45)",e.beginPath(),e.moveTo(0,0),e.quadraticCurveTo(a,-l*.32,1,-l),e.fill(),e.restore()}function s(){for(let r=0;r<2;r++){e.save(),e.translate(r===1?256:0,0),e.beginPath(),e.rect(6,6,244,244),e.clip(),e.strokeStyle="rgb(70,60,52)";let c=[];for(let o=0;o<13;o++){let l=(t()-.5)*2.9,a=52+t()*52,f=128+Math.sin(l)*a,u=160-Math.cos(l)*a;e.lineWidth=2,e.beginPath(),e.moveTo(128,170),e.quadraticCurveTo(128+Math.sin(l)*a*.3,160-a*.6,f,u),e.stroke();for(let h=0;h<44;h++){let d=.25+t()*.85,p=(t()-.5)*34;c.push([128+Math.sin(l)*a*d+p*Math.cos(l),165-Math.cos(l)*a*d+p*Math.sin(l)+(t()-.5)*16,l])}}c.forEach(([o,l,a],f)=>{let u=95+Math.floor(150*f/c.length*(.55+.45*t()));if(r===1){for(let h=0;h<5;h++)n(o,l,f+h*1.257,7+t()*2,6,u+20);e.fillStyle="rgb("+u+","+(u-40)+","+(u-40)+")",e.beginPath(),e.arc(o,l,1.4,0,6.29),e.fill()}else n(o,l,a+(t()-.5)*2.6,10+t()*8,5+t()*3,u)}),e.restore()}}if(Qe)s();else for(let r=0;r<2;r++){e.save(),e.translate(r===1?256:0,0),e.beginPath(),e.rect(6,6,244,244),e.clip();for(let c=0;c<18;c++){let o=(t()-.5)*2.72,l=45+t()*47,a=128+Math.sin(o)*l,f=138-Math.cos(o)*l;n(128,162,o,l+13,18,117);for(let u=0;u<9;u++){let h=t()*6.28,d=a+Math.sin(h)*t()*26,p=f+Math.cos(h)*t()*24;if(r===1){let x=5+t()*9;for(let g=0;g<5;g++)n(d,p,h+g*1.257,x,x*.87,150+Math.floor(t()*105));e.fillStyle="#fff3be",e.beginPath(),e.arc(d,p,x*.18,0,6.29),e.fill()}else n(d,p,o+(t()-.5)*3,18+t()*26,11+t()*12,126+Math.floor(t()*129))}}e.restore()}if(!Qe)for(let r=0;r<2;r++){e.save(),e.translate(176+224*r,384);let c=(a,f,u,h,d,p)=>{e.fillStyle=p,e.beginPath(),e.ellipse(a,f,u,h,d,0,Math.PI*2),e.fill()},o=a=>`rgb(${a},${a},${Math.min(255,a+9)})`;c(0,3,77,60,0,o(126));let l=[];for(let a=0;a<14;a++){let f=a*6.283/14;l.push([Math.cos(f)*(58+8*t()),Math.sin(f)*(54+9*t()),23+9*t()])}l.push([-34,17,39],[26,12,44],[-6,-25,45],[45,-28,28],[-46,-31,27]);for(let[a,f,u]of l){let h=161-f*.68+t()*18;c(a,f,u,u*.88,0,o(h-39));for(let d=0;d<10;d++){let p=d*.628,x=a+Math.cos(p)*u*.81,g=f+Math.sin(p)*u*.71;c(x,g,u*.32,u*.27,p,o(h-30-17*Math.sin(p)))}c(a-2,f-u*.15,u*.91,u*.68,-.18,o(h));for(let d=0;d<9;d++){let p=3+d*.4,x=Math.cos(p),g=Math.sin(p);c(a+u*x*.69,f+u*g*.58-u*.12,u*.28,u*.28,0,o(h+15-17*g))}for(let d=0;d<8;d++){let p=a+(t()-.5)*u*1.52,x=f+(t()-.66)*u*1.36;if(r&&d%3===0){for(let g=0;g<5;g++){let m=g*1.257;c(p+3*Math.cos(m),x+3*Math.sin(m),3.6,2.6,m,"#fff6f1")}c(p,x,1.9,1.9,0,"#ffa879")}else{let g=o(d%3?h+52:h-29);c(p-3,x,5,2.4,.62,g),c(p+3,x-1,4.6,2.1,-.83,g)}}}e.restore()}return new os(i)}function mf(i){if(!pf.has(i)){let e=i.clone();if(e.onBeforeCompile=t=>{i.onBeforeCompile(t),t.fragmentShader=t.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.y>.49)totalEmissiveRadiance+=diffuseColor.rgb*`+(Qe?".05":".23")+";")},!Qe){let t=e.onBeforeCompile;e.onBeforeCompile=n=>{t(n),n.vertexShader=`attribute vec4 leafOffset;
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
     if(vMapUv.x>.124 && vMapUv.y<.48) totalEmissiveRadiance+=.43*diffuseColor.rgb;`)}}e.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",e.map=G3??=W3(),e.alphaTest=.39,pf.set(i,e)}return pf.get(i)}function Wu(i){let e=new Float32Array(2*i.p.length/3);for(let[t,n,s]of i.sprays)e.set(s||[n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*t);return e}function no(i,e,t,n,s,r,c,o,l,a=!1){let f=Math.cos(s),u=Math.sin(s),h=a?.5625:.125,d=i.p.length/3,p=[];for(let[x,g]of[[0,0],[1,0],[0,1],[1,0],[1,1],[0,1]]){let m=r*(x-.5),w=c*(g-.5);i.push(e+m*f,t+w,n+m*u,g?l:o),p.push(h+.4375*x,.03125+.4375*g),(i.offsets??=[]).push(i.p.length/3-1,m*f,w,m*u,m)}(i.sprays??=[]).push([d,null,p])}function Xu(i){let e=new Float32Array(i.p.length/3*4),t=i.offsets||[];for(let n=0;n<t.length;n+=5)e.set(t.slice(n+1,n+5),t[n]*4);return e}function X3(){let i=Pn.lambert;if(i.fragmentShader.includes("paintBand"))return;let e=Ke.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var q3=`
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
}`;function qu(i,e,t,n,s,r){X3(),i.info.autoReset=!1;let c=new ss(1,1,li),o=new Hn(1,1,{depthTexture:c}),l=new rs,a=new is,f=new Je,u=new nn({uniforms:{picture:{value:o.texture},zMap:{value:c},pixel:{value:f},dusk:n,night:s,other:r},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:q3,depthWrite:!1,depthTest:!1}),h=new bt(new bi(2,2),u);return h.frustumCulled=!1,l.add(h),()=>{let{width:d,height:p}=i.domElement;!d||!p||((o.width!==d||o.height!==p)&&(o.setSize(d,p),f.set(1/d,1/p)),i.info.reset(),i.setRenderTarget(o),i.render(e,t),i.setRenderTarget(null),i.render(l,a))}}function Yu(i){let e=document.createElement("canvas"),t=2048,n=256;e.width=t,e.height=n;let s=e.getContext("2d"),r=[];for(let l=0;l<12;l++){let a=(l+.36*i())*t/12,f=l%3===0?72+i()*54:19+i()*27,u=68+i()*98;for(let h=0;h<18;h++){let d=i()*2-1,p=(1-d*d)*f*(.5+.54*i()),x=14+i()*25+f*.12;r.push([a+u*d,213-p,x*1.21,x]);for(let g=0;g<3;g++)r.push([a+u*d+i()*x*1.6-x*.8,213-p-x*.74,x*.51,x*(.22+i()*.3)])}}function c(l,a,f,u,h){s.fillStyle=h;for(let d of[0,-t,t])l+d+f<0||l+d-f>t||(s.beginPath(),s.ellipse(l+d,a,f,u,-.1,0,Math.PI*2),s.fill())}for(let[l,a,f,u]of r)c(l+1,a-2,f+1,u+1,"#ffff00");for(let[l,a,f,u]of r)c(l,a,f,u,"#ff0000");for(let[l,a,f,u]of r)c(l-4,a+6,f*.96,u*.91,"#db0000");for(let[l,a,f,u]of r)c(l-8,a+15,f*.94,u*.86,"#9b0000");for(let[l,a,f,u]of r)c(l-9,a+21,f*.88,u*.83,"#400000");for(let l=0;l<170;l++)c(i()*t,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new os(e);return o.wrapS=jn,{value:o}}function Zu({watch:i,focus:e,wind:t,grain:n,blankRoad:s}){return{built:(a=!1)=>f=>{f.uniforms.guard=i,f.uniforms.focus=e,f.uniforms.brushMap=n,f.uniforms.clock=t,to(f),f.vertexShader=`attribute float mat; varying float stuff; varying vec3 surface,own;
`+f.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;own=position;stuff=mat;`),f.fragmentShader="const bool SOLID="+a+`;
`+gr+`uniform sampler2D brushMap; uniform float clock; uniform vec3 guard,focus; varying float stuff; varying vec3 surface,own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},cliffs:a=>{to(a),a.uniforms.grain=n,a.vertexShader=`varying vec3 own;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 own=position;`),a.fragmentShader=gr+`uniform sampler2D grain; varying vec3 own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump*1.2);")},land:function(a){to(a),a.uniforms.grain=n,a.uniforms.routes={value:this.userData.routes||s},a.uniforms.cell={value:this.userData.cell||new Je},a.uniforms.clock=t,a.vertexShader=`varying vec3 localPos,lie; varying vec2 shore;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localPos=position; lie=normal; shore=uv;`),a.fragmentShader=gr+`uniform sampler2D grain,routes; uniform vec2 cell; uniform float clock; varying vec3 localPos,lie; varying vec2 shore;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},greens:(a=!1)=>f=>{to(f),f.uniforms.breeze=t,f.uniforms.washMap=n,f.uniforms.guard=i,f.uniforms.focus=e,f.vertexShader=`attribute float mat; varying float stuff; varying vec3 foliage,own,heart,lay,trunk; varying vec3 bend; uniform float breeze;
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
 `),a&&(f.fragmentShader=f.fragmentShader.replace("#include <map_fragment>","if(stuff>9.5&&stuff<12.5){vec4 shotTexel=texture2D(map,vMapUv);diffuseColor*=shotTexel;}")),f.fragmentShader=gr+`uniform sampler2D washMap; varying float stuff; varying vec3 foliage,own,heart,bend,lay,trunk; uniform vec3 guard,focus;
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
  #include <opaque_fragment>`)}}}var ju=i=>i+`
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
}`,Ju=i=>i+gr+`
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
}`;var{sin:Gt,cos:$u,PI:Gi}=Math,xt=(i,e,t,n=0)=>[i[0]+t*$u(e),i[1]+n,i[2]+t*Gt(e)],Ku=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),vr=(i,e=1)=>new Ee(i).multiplyScalar(e);function Ca(i,e,t,n,s){function r(a,f,u,h,d=13,p=null){let x=new Q().subVectors(new Q(...f),new Q(...a)).cross(new Q(...u).sub(new Q(...a))).normalize(),g=0;for(let m of[a,f,u])i.push(...m),e.push(x.x,x.y,x.z),p?n.push(...p[g++]):n.push(0,0),t.push(h.r,h.g,h.b),s.push(d)}function c(a,f,u,h=9,d=0){let p;a.forEach(([x,g,m,w,A=1],v)=>{let E=Array.from({length:f},(y,S)=>xt([x,g,m],S*2*Gi/f,w*(1+(S%2?d:0))));if(v)for(let y=0;y<f;y++){let S=(y+1)%f,T=vr(u,A*(.91+.09*$u(y*2.4)));r(p[y],E[y],p[S],T,h),r(p[S],E[y],E[S],T,h)}p=E})}function o(a,f,u,h,d,p){let x=Ku(a,f,.44);x[1]+=d;let g=xt(x,u,h),m=xt(x,u,-h),w=a[1]>4?13.1:13;r(a,g,f,p,w,[[0,0],[-1,.44],[0,1]]),r(a,f,m,p.clone().multiplyScalar(.78),w,[[0,0],[0,1],[1,.44]])}function l(a,f,u,h,d,p){let x=(g,m)=>xt(xt(a,f,g*u,h*g+.54*Gt(Gi*g)),f+Gi/2,d*m*Gt(Gi*g),-.14*Math.abs(m)*Gt(Gi*g));for(let g of[-1,1]){let m=x(.38,g),w=x(.76,g),A=x(.62,0),v=x(1,0),E=[g,.38],y=[g,.76],S=[0,.62];r(a,m,A,p,13.25,[[0,0],E,S]),r(A,m,w,p,13.25,[S,E,y]),r(A,w,v,p,13.25,[S,y,[0,1]])}}return{tri:r,stem:c,blade:o,rosette:l}}function Ra(i,e,t,n){let s=[],r=[],c=[],o=[],l=[],{tri:a,stem:f,blade:u}=Ca(s,r,c,o,l),h=e*.37;if(i==="palm"){let p=2.8+1.6*Gt(h),x=[0,-2,0],g=[p,19,1],m=v=>[p*v*v-.72*Gt(Gi*v),19*v,v],w=[[...x,1.68]],A=t?16:4;for(let v=0;v<=A;v++){let E=v/A,y=.99-.45*E+.66*Math.exp(-14*E);t&&v&&w.push([...m(E-.012),y*1.13,.76]),w.push([...m(E),y,1+.16*Gt(23*E)])}f(w,t?8:5,"#937252");for(let v=0;v<14;v++){let E=h+v*2.4,y=13.7-v*.52+Gt(v*19),S=3+v*.65,T=vr(v<3?"#887338":v<9?"#517732":"#89ab42",.85+.15*Gt(v)),_=I=>xt(g,E+I*.14,y*I,S*I+14*I*(1-I)-9*I*I),b=t?10:4;for(let I=0;I<b;I++){let O=I/b,R=_(O),L=_((I+1)/b);for(let F of[-1,1]){let z=F*(.35+1.7*Gt((O+.07)*Gi))*(1-.25*O),B=(M,U)=>xt(_(M),E+Gi/2,U,-Math.abs(U)*.29),N=B(O,z*.64),D=B((I+1)/b,I===b-1?0:z*.64);if(a(R,N,L,T),a(N,D,L,T),t){let M=B(Math.min(1,O+.16),z*1.38);M[1]-=.6+.42*Gt(v*7+I),a(R,L,M,T.clone().multiplyScalar(.83+.22*Gt(I*17+v)))}}}}if(t)for(let v=0;v<6;v++){let[E,y,S]=xt(g,v*2.4,.84,-1.5+.39*Gt(v));f([[E,y-.72,S,.12],[E,y,S,.61],[E,y+.82,S,.23]],6,"#8a7034",13)}}else if(i==="bamboo")for(let p=0;p<(t?6:4);p++){let x=h+p*2.4,g=19+5*Gt(p*7+h),m=A=>xt([0,A*g,0],x,2.2+A*A*(1.6+Gt(p))),w=[[...m(-.1),.38]];for(let A=1;A<=10;A++){let v=A*.1,E=.36-.2*v;t&&w.push([...m(v-.009),E*1.28,1.58]),(t||A===5||A===10)&&w.push([...m(v),E,.82])}f(w,t?6:4,p%2?"#83924a":"#566e34",13);for(let A=0;A<(t?9:6);A++){let v=1-A*.067,E=x+2.4*A,y=m(v),S=xt(y,E,3.7+Gt(A),1.72);a(xt(y,E+1.57,.14),y,S,vr("#606b30"));for(let T=0;T<(t?10:4);T++){let _=E+(T%2?1:-1)*(.53+Gt(T)*.33),b=Ku(y,S,.21+.077*T);u(b,xt(b,_,2.4+Gt(T+A),.35+Gt(T*5)),_+1.57,t?.22:.41,.53,vr(T%3?"#678935":"#95ad4b"))}}}else if(i==="cactus"){let p="#487953";for(let x=0;x<4;x++){let g=h+x*2.4,m=x?7+x*1.9:16,w=x?.83:1.38,[A,,v]=xt([0,0,0],g,x?3.8:0),E=x?[[0,m-6,0,.48],[A*.85,m-5,v*.85,w]]:[[0,-2,0,w]];if(E.push([A,m-3.6,v,w],[A,m,v,w*.91],[A,m+.74*w,v,.56*w],[A,m+w,v,.01]),f(E,t?20:8,p,13,.18),t)for(let y=0;y<6;y++)u([A,m+w,v],xt([A,m+w,v],y,.55,.4),y+1.57,.23,.12,vr("#ee8667"))}}else if(i==="spore"){let p=["#ad4536","#754579","#d68841","#b64d65","#557193"][n];for(let x=0;x<(t?4:1);x++){let g=x?.19+.08*Gt(x):1,[m,,w]=xt([0,0,0],h+x*2.4,x?5:0),A=([v,E,y])=>[m+g*.92*Gt(v*.16),g*v,w,g*E,y];if(f([[-3,2.6],[1,2.1],[7,1.24],[11,2.22],[13,1.63]].map(A),t?10:6,"#dbc49c",13),f([[11.4,1.4,.6],[12,6.4],[12.8,8.1]].map(A),t?20:9,"#e5c79e",13),f([[12.8,8.1,.63],[14,7.8],[16.3,6.3],[17.8,3.3],[18.1,.01]].map(A),t?20:9,p,13),t)for(let v=0;v<36;v++){let E=v*Gi/18;a(xt(A([12.77]),E,8*g),xt(A([11.4]),E,1.6*g),xt(A([12.77]),E+.06,8*g),vr("#936043"))}}}else return null;for(let p=0;p<l.length;p++)l[p]===13&&(l[p]=12.75);let d=new Lt;for(let[p,x,g]of[["position",s,3],["normal",r,3],["color",c,3],["uv",o,2],["mat",l,1]])d.setAttribute(p,new ht(x,g));return d.userData.solidPlant=!0,d}var io=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(e){this.m_w=123456789+e&this.mask,this.m_z=987654321-e&this.mask}random(e=1,t=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(e-t)*n+t}};var yr=class{constructor(e=new Q,t=new Vt,n=0,s=0,r=0,c=0,o=0){this.origin=e.clone(),this.orientation=t.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=c,this.segmentCount=o}};var so={Single:"single",Double:"double"},_r={Deciduous:"deciduous",Evergreen:"evergreen"};var ro=class{constructor(){this.seed=0,this.type=_r.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:so.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(e,t=this){for(let n in e)if(e.hasOwnProperty(n)&&t.hasOwnProperty(n)){let s=e[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,t[n]):t[n]=s}}};var Pa=class extends lt{constructor(e){super(),this.name="Trellis",this.options=e,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let e=this.options;this.dispose(),this.material=new Cs({color:e.color,roughness:.8}),this.hCylinderGeo=new Bi(e.cylinderRadius,e.cylinderRadius,e.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new Bi(e.cylinderRadius,e.cylinderRadius,e.height,8);let t=Math.floor(e.height/e.spacing)+1;for(let s=0;s<t;s++){let r=s*e.spacing,c=new bt(this.hCylinderGeo,this.material);c.position.set(e.position.x,e.position.y+r,e.position.z),this.add(c)}let n=Math.floor(e.width/e.spacing)+1;for(let s=0;s<n;s++){let r=-e.width/2+s*e.spacing,c=new bt(this.vCylinderGeo,this.material);c.position.set(e.position.x+r,e.position.y+e.height/2,e.position.z),this.add(c)}}getNearestPoint(e){let t=this.options,n=t.position.x,s=t.position.y,r=t.position.z,c=n-t.width/2,o=n+t.width/2,l=s,a=s+t.height,f=Math.max(c,Math.min(o,e.x)),u=Math.max(l,Math.min(a,e.y)),h=Math.round((u-l)/t.spacing)*t.spacing+l,d=Math.max(l,Math.min(a,h)),p=Math.round((f-c)/t.spacing)*t.spacing+c,x=Math.max(c,Math.min(o,p)),g=new Q(f,d,r),m=new Q(x,u,r),w=e.distanceTo(g),A=e.distanceTo(m);return w<A?g:m}dispose(){this.children.forEach(e=>{e.geometry&&(e.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var Ia=class i extends lt{rng;options;branchQueue=[];constructor(e=new ro){super(),this.name="Tree",this.branchesMesh=new bt,this.leavesMesh=new bt,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=e}update(e){let t=this.leavesMesh.material.userData.shader;t&&(t.uniforms.uTime.value=e)}loadPreset(e){throw Error("Presets are not bundled")}loadFromJson(e){this.options.copy(e),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:so.Single}}];generate(){this.#i(),this.#t();let e=this.#n();this.branches=e.branches,this.leaves=e.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(e=i.defaultLODLevels){this.#i(),this.#t();let t=this.#r(),n=this.#o();this.lod=new oa,this.lod.name="TreeLOD",[...e].sort((r,c)=>(r.distance??0)-(c.distance??0)).forEach((r,c)=>{let o=this.#n(r.detail??{}),l,a;c===0?(this.branches=o.branches,this.leaves=o.leaves,l=this.branchesMesh,a=this.leavesMesh,l.geometry.dispose(),l.material.dispose(),a.geometry.dispose(),a.material.dispose()):(l=new bt,a=new bt),l.geometry=this.#e(o.branches),l.material=t,a.geometry=this.#e(o.leaves),a.material=n;for(let u of[l,a])u.castShadow=!0,u.receiveShadow=!0;let f=new lt;f.add(l,a),this.lod.addLevel(f,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(e={}){this.skeleton||this.#t();let t=this.#n(e);return{branches:this.#e(t.branches),leaves:this.#e(t.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(e=>{for(let t of e.object.children)t===this.branchesMesh||t===this.leavesMesh||t.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#t(){for(this.skeleton={branches:[],leaves:[]},this.rng=new io(this.options.seed),this.branchQueue.push(new yr(new Q,new Vt,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let e=this.branchQueue.shift();this.#a(e)}}#n(e={}){let t=Math.max(1,Math.floor(e.sectionStride??1)),n=e.segmentFactor??1,s=Math.max(1,Math.floor(e.leafStride??1)),r=e.leafScale??1,c=e.billboard??this.options.leaves.billboard,o={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},l={verts:[],normals:[],indices:[],uvs:[]};for(let a of this.skeleton.branches)this.#l(o,a,t,n);for(let a=0;a<this.skeleton.leaves.length;a+=s)this.#c(l,this.skeleton.leaves[a],r,c);return{branches:o,leaves:l}}#a(e){let t=e.orientation.clone(),n=e.origin.clone(),s=e.length/e.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let c=0;c<=e.sectionCount;c++){let o=e.radius;c===e.sectionCount&&e.level===this.options.branch.levels?o=.001:this.options.type===_r.Deciduous?o*=1-this.options.branch.taper[e.level]*(c/e.sectionCount):this.options.type===_r.Evergreen&&(o*=1-c/e.sectionCount),r.push({origin:n.clone(),orientation:t.clone(),radius:o}),n.add(new Q(0,s,0).applyEuler(t));let l=Math.max(1,1/Math.sqrt(o))*this.options.branch.gnarliness[e.level];t.x+=this.rng.random(l,-l),t.z+=this.rng.random(l,-l);let a=new Tt().setFromEuler(t),f=new Tt().setFromAxisAngle(new Q(0,1,0),this.options.branch.twist[e.level]);a.multiply(f);let u=new Q(0,1,0).applyQuaternion(a),h=new Q().copy(this.options.branch.force.direction).normalize(),d=new Q().crossVectors(u,h),p=d.length();if(p>1e-6){d.divideScalar(p);let x=Math.atan2(p,u.dot(h)),g=this.options.branch.force.strength/o,m=Math.max(-x,Math.min(x,g));a.premultiply(new Tt().setFromAxisAngle(d,m))}if(this.options.trellis.enabled){let x=this.calculateTrellisForce(n,o);if(x){let g=new Tt().setFromUnitVectors(new Q(0,1,0),x.direction);a.rotateTowards(g,x.strength)}}t.setFromQuaternion(a)}if(this.skeleton.branches.push({sections:r,segmentCount:e.segmentCount,baseRadius:e.radius}),this.options.type==="deciduous"){let c=r[r.length-1];e.level<this.options.branch.levels?this.branchQueue.push(new yr(c.origin,c.orientation,this.options.branch.length[e.level+1],c.radius,e.level+1,e.sectionCount,e.segmentCount)):this.#s(c.origin,c.orientation)}e.level===this.options.branch.levels?this.generateLeaves(r):e.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[e.level],e.level+1,r)}generateChildBranches(e,t,n){let s=this.rng.random(),r=this.options.branch.start[t],c=(1-r)/e,o=this.shuffledIndices(e);for(let l=0;l<e;l++){let a=r+(l+this.rng.random())*c,f=Math.floor(a*(n.length-1)),u,h;u=n[f],f===n.length-1?h=u:h=n[f+1];let d=(a-f/(n.length-1))/(1/(n.length-1)),p=new Q().lerpVectors(u.origin,h.origin,d),x=this.options.branch.radius[t]*((1-d)*u.radius+d*h.radius),g=new Tt().setFromEuler(u.orientation),m=new Tt().setFromEuler(h.orientation),w=new Vt().setFromQuaternion(m.slerp(g,d)),A=this.rng.random(.5,-.5),v=2*Math.PI*(s+(o[l]+A)/e),E=new Tt().setFromAxisAngle(new Q(1,0,0),this.options.branch.angle[t]/(180/Math.PI)),y=new Tt().setFromAxisAngle(new Q(0,1,0),v),S=new Tt().setFromEuler(w),T=new Vt().setFromQuaternion(S.multiply(y.multiply(E))),_=this.options.branch.length[t]*(this.options.type===_r.Evergreen?1-a:1);this.branchQueue.push(new yr(p,T,_,x,t,this.options.branch.sections[t],this.options.branch.segments[t]))}}generateLeaves(e){let t=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,c=this.shuffledIndices(n);for(let o=0;o<n;o++){let l=s+(o+this.rng.random())*r,a=Math.floor(l*(e.length-1)),f,u;f=e[a],a===e.length-1?u=f:u=e[a+1];let h=(l-a/(e.length-1))/(1/(e.length-1)),d=new Q().lerpVectors(f.origin,u.origin,h),p=new Tt().setFromEuler(f.orientation),x=new Tt().setFromEuler(u.orientation),g=new Vt().setFromQuaternion(x.slerp(p,h)),m=this.rng.random(.5,-.5),w=2*Math.PI*(t+(c[o]+m)/n),A=new Tt().setFromAxisAngle(new Q(1,0,0),this.options.leaves.angle/(180/Math.PI)),v=new Tt().setFromAxisAngle(new Q(0,1,0),w),E=new Tt().setFromEuler(g),y=new Vt().setFromQuaternion(E.multiply(v.multiply(A)));this.#s(d,y)}}#s(e,t){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:e.clone(),orientation:t.clone(),size:n})}#c(e,t,n,s){let r=e.verts.length/3,{origin:c,orientation:o}=t,l=t.size*n,a=l,f=l,u=h=>{let d=[new Q(-a/2,f,0),new Q(-a/2,0,0),new Q(a/2,0,0),new Q(a/2,f,0)].map(v=>v.applyEuler(new Vt(0,h,0)).applyEuler(o).add(c));e.verts.push(d[0].x,d[0].y,d[0].z,d[1].x,d[1].y,d[1].z,d[2].x,d[2].y,d[2].z,d[3].x,d[3].y,d[3].z);let p=new Q(0,0,1).applyEuler(o),x=this.options.leaves.roundedNormals,g=x?new Q().copy(p).add(d[0]).sub(c).normalize():p,m=x?new Q().copy(p).add(d[1]).sub(c).normalize():p,w=x?new Q().copy(p).add(d[2]).sub(c).normalize():p,A=x?new Q().copy(p).add(d[3]).sub(c).normalize():p;e.normals.push(g.x,g.y,g.z,m.x,m.y,m.z,w.x,w.y,w.z,A.x,A.y,A.z),e.uvs.push(0,1,0,0,1,0,1,1),e.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};u(0),s===so.Double&&u(Math.PI/2)}shuffledIndices(e){let t=Array.from({length:e},(n,s)=>s);for(let n=e-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[t[n],t[s]]=[t[s],t[n]]}return t}#l(e,t,n,s){let{sections:r,segmentCount:c,baseRadius:o}=t,l=Math.max(3,Math.round(c*s)),a=Math.max(1,Math.round(o*this.options.bark.textureScale.x)),f=[];for(let m=0;m<r.length;m+=n)f.push(r[m]);(r.length-1)%n!==0&&f.push(r[r.length-1]);let u=e.verts.length/3;for(let m=0;m<f.length;m++){let w=f[m],A;for(let v=0;v<l;v++){let E=2*Math.PI*v/l,y=new Q(Math.cos(E),0,Math.sin(E)).multiplyScalar(w.radius).applyEuler(w.orientation).add(w.origin),S=new Q(Math.cos(E),0,Math.sin(E)).applyEuler(w.orientation).normalize(),T=new Je(v/l*a,m%2===0?0:1);e.verts.push(...Object.values(y)),e.normals.push(...Object.values(S)),e.uvs.push(...Object.values(T)),v===0&&(A={vertex:y,normal:S,uv:T})}e.verts.push(...Object.values(A.vertex)),e.normals.push(...Object.values(A.normal)),e.uvs.push(a,A.uv.y)}let h,d,p,x,g=l+1;for(let m=0;m<f.length-1;m++)for(let w=0;w<l;w++)h=u+m*g+w,d=u+m*g+(w+1),p=h+g,x=d+g,e.indices.push(h,p,d,d,p,x)}#e(e){let t=new Lt;return t.setAttribute("position",new Bt(new Float32Array(e.verts),3)),t.setAttribute("normal",new Bt(new Float32Array(e.normals),3)),t.setAttribute("uv",new Bt(new Float32Array(e.uvs),2)),t.setIndex(new Bt(new Uint16Array(e.indices),1)),t.computeBoundingSphere(),t}#r(){let e=new Cs({name:"branches",flatShading:this.options.bark.flatShading,color:new Ee(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let t=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=jn,r.wrapT=jn,r.repeat.x=1,r.repeat.y=1/t.y,r):null;n.color&&(e.map=s(n.color)),n.ao&&(e.aoMap=s(n.ao)),n.normal&&(e.normalMap=s(n.normal)),n.roughness&&(e.roughnessMap=s(n.roughness),e.metalnessMap=e.roughnessMap)}return e}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#e(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#o(){let e=new Cs({name:"leaves",map:this.options.leaves.map??null,color:new Ee(this.options.leaves.tint),side:In,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return e.onBeforeCompile=t=>{t.uniforms.uTime={value:0},t.uniforms.uWindStrength={value:new Q(.5,0,.5)},t.uniforms.uWindFrequency={value:.5},t.uniforms.uWindScale={value:70},t.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},t.vertexShader=`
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
`+t.fragmentShader.replace("#include <normal_fragment_begin>",Ke.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(e.userData,"shader",{value:t,configurable:!0,enumerable:!1})},e}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#e(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#o(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new Pa(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(e){let t=this.options.trellis,n=t.position.x,s=t.position.y,r=t.position.z,c=n-t.width/2,o=n+t.width/2,l=s,a=s+t.height,f=Math.max(c,Math.min(o,e.x)),u=Math.max(l,Math.min(a,e.y)),h=Math.round((u-l)/t.spacing)*t.spacing+l,d=Math.max(l,Math.min(a,h)),p=Math.round((f-c)/t.spacing)*t.spacing+c,x=Math.max(c,Math.min(o,p)),g=new Q(f,d,r),m=new Q(x,u,r),w=e.distanceTo(g),A=e.distanceTo(m);return w<A?g:m}calculateTrellisForce(e,t){let n=this.options.trellis,s=this.getNearestTrellisPoint(e),r=e.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let c=new Q().subVectors(s,e).normalize(),o=1-Math.pow(r/n.force.maxDistance,n.force.falloff),l=n.force.strength*o/t;return{direction:c,strength:l}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};var{sin:Ua,cos:br,PI:La}=Math,Qu=(()=>{if(!Qe)return null;let i=new pn;i.colorSpace=Cn,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=Bn;{let t=new Image;t.onload=()=>{i.dispose(),i.image=t,i.needsUpdate=!0},t.src="textures/foliage.webp"}let e=document.createElement("canvas");return e.width=e.height=2,i.image=e,i.needsUpdate=!0,i})(),Y3={ash:[0,1],aspen:[1,1],oak:[2,1],pine:[0,0],blossom:[1,0],grass:[2,0]},Da=.004,gf=(i,e,t)=>{let[n,s]=Y3[i];return[(n+Da+e*(1-2*Da))/3,(s+Da+t*(1-2*Da))/2]},Z3={oak:{cell:"oak",h:20,r:1.5,kids:[7,5],ang:[58,52],len:[15,9],start:[.34,.12],gnarl:[.03,.12,.16],leaf:7.4,n:6,up:.012},ash:{cell:"ash",h:25,r:1.2,kids:[8,5],ang:[46,48],len:[13,8],start:[.3,.15],gnarl:[.02,.09,.12],leaf:7.6,n:6,up:.018},aspen:{cell:"aspen",h:24,r:1.05,kids:[8,5],ang:[50,48],len:[11,7.4],start:[.26,.12],gnarl:[.02,.08,.1],leaf:6.6,n:6,up:.016},blossom:{cell:"blossom",h:13.5,r:1.35,kids:[7,6],ang:[62,50],len:[14.5,8.6],start:[.3,.14],gnarl:[.07,.17,.2],leaf:7,n:6,up:.008},spread:{cell:"ash",h:19,r:1.4,kids:[9,6],ang:[70,46],len:[14,7.5],start:[.62,.4],gnarl:[.05,.12,.12],leaf:5.6,n:8,up:.004},column:{cell:"ash",h:30,r:.95,kids:[24,3],ang:[24,30],len:[7,3.6],start:[.1,.1],gnarl:[.01,.05,.08],leaf:5,n:4,up:.05},pine:{cell:"pine",h:34,r:1.05,kids:[46],ang:[104],len:[13.5],start:[.16],gnarl:[.015,.04],leaf:5.2,n:7,up:-.006,evergreen:!0},bare:{cell:null,h:19,r:1.7,kids:[8,5],ang:[58,54],len:[14,9],start:[.3,.1],gnarl:[.12,.28,.3],leaf:0,n:0,up:.004}};function j3(i,e){let t=Z3[i],n=new Ia,s=n.options,r=t.kids.length,c=(o,l)=>Object.fromEntries([0,1,2,3].map(a=>[a,o[a]??l]));return s.seed=e,s.type=t.evergreen?"evergreen":"deciduous",Object.assign(s.branch,{levels:r,angle:c([0,...t.ang],30),children:c(t.kids,0),gnarliness:c(t.gnarl,.1),length:c([t.h*(t.evergreen?1:r>1?r-1:1),...t.len],2),radius:c(t.evergreen?[t.r,.34]:[t.r,.62,.6],.6),sections:c(t.evergreen?[9,4]:[7,5,3],2),segments:c(t.evergreen?[7,3]:[8,5,3],3),start:c([0,...t.start],.1),taper:c([.62,.6,.7],.7),twist:c([],0)}),s.branch.force.direction={x:0,y:1,z:0},s.branch.force.strength=t.up,Object.assign(s.leaves,{count:t.n,start:t.evergreen?.12:.2,size:t.leaf||1,sizeVariance:.35,angle:t.evergreen?34:46,billboard:"double"}),n.createGeometry({leafStride:1e6}),[n,t]}function bn(i,e,t,{tint:n="#ffffff",size:s=1,snow:r=!1,dye:c=!1,flat:o=0,marsh:l=!1}={}){let[a,f]=j3(i,e),u=a.skeleton.branches,h=u.slice();t?a.skeleton.branches=u.filter(b=>b.baseRadius>.09):a.skeleton.branches=u.filter((b,I)=>I===0||!f.cell&&b.baseRadius>.42);let{branches:d,leaves:p}=a.createGeometry(t?{leafStride:1}:{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:1.91,billboard:"single"});a.skeleton.branches=h;let x=[],g=[],m=[],w=[],A=[],v=Array.isArray(n)?new Ee().setRGB(...n):new Ee(n),E=f.h*.5,y=b=>o&&b>E?E+(b-E)*o:b,S=b=>o&&b>E?.86:1,T=new Ee(i==="bare"?"#4b4038":i==="aspen"?"#a59c8d":"#6d5a4b"),_=(b,I)=>{let O=b.attributes.position,R=b.attributes.normal,L=b.attributes.uv,F=b.index;for(let z=0;z<F.count;z++){let B=F.getX(z),N=O.getY(B);if(x.push(O.getX(B)*s*S(N),y(N)*s-1.2,O.getZ(B)*s*S(N)),A.push(R.getX(B),R.getY(B),R.getZ(B)),I){let D=(Math.imul(B>>2,2654435761)>>>0)/4294967296,M=(.81+.36*D)*(.78+.27*Math.min(1,N/f.h))*(.9+.2*L.getY(B));g.push(v.r*M,v.g*M*(r?1:.96+.08*D),v.b*M),m.push(...gf(f.cell,L.getX(B),L.getY(B))),w.push((r?11:10)+(c?.3:0))}else g.push(T.r,T.g,T.b),m.push(0,0),w.push(Nn.bark)}};if(_(d,!1),f.cell&&_(p,!0),t){let{stem:b}=Ca(x,A,g,m,w);for(let I=0;I<7;I++){let O=e+I*2.4,R=f.r*s,L=l?[[4.6,-1,.18],[3.4,2.5,.38],[1.4,4.3,.52],[0,6,.6]]:[[3.1*R,-1,.07],[1.67*R,.22,.34*R],[.62*R,1.06*R,.51*R],[.12*R,2.7*R,.33*R]];b(L.map(([F,z,B])=>[...xt([0,z,0],O,F),B]),5,T)}}return xf(x,A,g,m,w)}function xf(i,e,t,n,s){let r=new Lt;for(let[c,o,l]of[["position",i,3],["normal",e,3],["color",t,3],["uv",n,2],["mat",s,1]])r.setAttribute(c,new ht(o,l));return r.userData.photo=!0,r}function Na(i,{tint:e="#ffffff",tall:t=1,flower:n=null,dye:s=!1,habitat:r=""}={}){let c=[],o=[],l=[],a=[],f=[],u=Array.isArray(e)?new Ee().setRGB(...e):new Ee(e),h=(w,A,v,E,y,S,T,_=0,b=0)=>{let I=br(v)*E/2,O=Ua(v)*E/2,R=[w-I,b,A-O],L=[w+I,b,A+O],F=[w-I+_,b+y,A-O],z=[w+I+_,b+y,A+O];for(let[B,N,D]of[[R,0,0],[L,1,0],[F,0,1],[F,0,1],[L,1,0],[z,1,1]])c.push(...B),o.push(0,1,0),l.push(T.r,T.g,T.b),a.push(...gf(S,N,D)),f.push(s?12.3:12)};for(let w=0;w<6;w++){let A=(i()-.5)*7,v=(i()-.5)*7,E=(1.16+i()*1.14)*t,y=i()*La,S=.8+i()*.4,T=u.clone().multiplyScalar(S);h(A,v,y,2.5*t+i(),E,"grass",T,(i()-.5)*.4,-.39),h(A,v,y+1.3,2.3*t+i(),E*.92,"grass",T,(i()-.5)*.4,-.39)}let{tri:d,blade:p,rosette:x}=Ca(c,o,l,a,f),g=new Ee("#658442"),m=new Ee("#c29e5b");if(r==="bog"||r==="meadow"||r==="frost"){let w=r==="frost",A=r==="bog";for(let v=0;v<5;v++){let E=v*2.4,y=xt([0,-.25,0],E,i()*1.8),S=(1.8+i()*1.68)*(w?.38:1),T=xt(y,E,.36,S),_=A?.095:.055,b=A?g:m;p(y,T,E+1.57,.055,.12,b),p(y,xt(y,E,1.04,S*.55),E+1.57,.13,.4,b);let I=xt(T,E,-.09,-S*.24);p(I,T,E+1.57,_,.01,A?new Ee("#814726"):new Ee("#edd397"))}}else if(r==="scrub"||r==="palm"){let w=r==="scrub";for(let A=0;A<9;A++){let v=A*2.4,E=[0,-.17,0],y=.54+1.2*(A/9);x(E,v,1.76-.11*A,y,w?.17:.32,new Ee(w?"#9da772":"#69964c").multiplyScalar(.72+.5*i()))}}else if(r==="fern")for(let w=0;w<4;w++){let A=w*2.4,v=1.13+i()*1.15,E=y=>xt([0,-.18+v*y*(2.76-2.03*y),0],A,y*v);for(let y=0;y<7;y++){let S=y/7,T=E(S),_=E(S+1/7);d(T,_,xt(T,A+1.57,.035),g);for(let b of[-1,1]){let I=xt(E(S+.115),A+b*1.13,.39-.046*y,-.09);d(T,E(S+.081),I,new Ee(b<0?"#57823b":"#87a74c"),13.25,[[-1,0],[1,0],[0,1]])}}}else if(r==="bush")for(let w=0;w<9;w++){let A=w*2.4;h(1.12*br(A),1.12*Ua(A),A+1.57,2.8,1.84+i()*1.12,w%2?"oak":"ash",new Ee("#b7cb97"),.4*br(A),-.32)}if(n)for(let w=0;w<2;w++){let A=(i()-.5)*4,v=(i()-.5)*4,E=1.42+i()*.76,y=.16+i()*.107,S=new Ee(n),T=new Ee("#e2ae32"),_=[A,E,v];p([A-.21,-.14,v],_,w,.044,0,g),p([A-.13,E*.48,v],xt(_,w,.54,-.4),w+1.57,.15,.18,g);for(let b=0;b<6;b++){let I=b*La/3+w,O=xt(_,I,y*.24,.05);d(_,O,xt(_,I+La/3,y*.24,.05),T);let R=(N,D)=>xt(xt(_,I,y*N,y*N*(.4+.52*br(I+w))),I+1.57,y*D),L=R(.72,-.31),F=R(.72,.31),z=R(1,.15),B=R(1,-.15);d(O,L,F,S.clone().multiplyScalar(.8)),d(L,B,z,S),d(L,z,F,S)}}return xf(c,o,l,a,f)}function ed(i,e,t){let n=[],s=[],r=[],c=[],o=[],l=new Ee(t),a=e?210:70,f=new Tt,u=new Vt;for(let h=0;h<a;h++){let d=(h+.5)/a,p=1-1.72*d,x=Math.sqrt(Math.max(0,1-p*p)),g=h*2.39996,m=.62+.38*(h*7%10)/10,w=[br(g)*x*21*m,p*19*m,Ua(g)*x*21*m],A=(e?9.5:16)*(.8+.4*(h*13%7)/7),v=new Q(br(g)*(x+.35),p*.8+.35,Ua(g)*(x+.35)).normalize();f.setFromUnitVectors(new Q(0,1,0),v);let E=.7+.5*(h*11%9)/9;for(let y=0;y<2;y++){u.set(0,g+y*La/2,0);let S=new Q(1,0,0).applyEuler(u).applyQuaternion(f).multiplyScalar(A/2),T=v.clone().multiplyScalar(A),_=(b,I)=>[w[0]+S.x*b+T.x*I,w[1]+S.y*b+T.y*I,w[2]+S.z*b+T.z*I];for(let[b,I]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])n.push(..._(b,I)),s.push(v.x,v.y,v.z),r.push(l.r*E,l.g*E,l.b*E),c.push(...gf(i,b*.5+.5,I)),o.push(10)}}return xf(n,s,r,c,o)}var{sin:zt,cos:Mn,PI:J3,hypot:$3}=Math,K3={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function td(i,e,t,n){let s=t-(n-1)/2,r=e*.53+t*2*J3/n;switch(i){case"rise":return[s*19+zt(r)*6,25+14*zt(r),7*Mn(r)];case"pair":return[26*zt(r),21+5*Mn(r),12*Mn(r)];case"glide":return[22*zt(r*.56),23+4*zt(r),9*Mn(r*.56)];case"chase":return[36*zt(e*.7-t*.53),23+8*zt(e*1.4-t*1.06),13*Mn(e*.7-t*.53)];case"ring":return[25*Mn(r),30+17*zt(r),5*zt(2*r)];case"spiral":return[24*Mn(r),29+6*s+5*zt(r),11*zt(r)];case"sweep":return[32*zt(e*.53)+s*11,14+15*Mn(e*.53)**2+3*s,s*8+8*Mn(e*.53)];case"sway":return[14*zt(r),20+7*Mn(2*r),8*Mn(r)];case"coil":return[21*Mn(r),25+13*zt(2*r),12*zt(r)];case"march":return[s*15+14*zt(e*.4),18+2*zt(r*2),s*4+6*Mn(e*.4)]}}function Q3(i,e){let t=new lt,n=new i,s=(...v)=>v.includes(e),r="#fff2c2",c="#ffb638",o="#193459",l="#19cfc4",a="#ff6152",f={carp:a,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:c,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[e],u=s("lion","wolf","stag"),h=s("finch","heron"),d=s("beetle","dragonfly","bee","moth"),p=(v,...E)=>n.part("round",v,...E),x=(v,...E)=>n.bar(v,...E),g=v=>{let E=v.finish();E.castShadow=!1,t.add(E)},m=u?1.6:h?.85:0,w=u?3:h?2.8:1.8;if(p(f,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(u||h)&&x(f,[1,0,0],[w,m,0],.68),p(f,w,m,0,h?.92:1.27,h?.93:1.23,h?.91:1.33),e==="lion"&&p("#ff792d",2,1.53,0,1.51,2,1.92),u&&p(r,w+1,m-.34,0,.77,.51,.66),h&&x(c,[w+.46,m,0],[e==="heron"?6.5:4.47,m-.14,0],.19),e==="whale"&&p(r,.35,-.81,0,2.7,.87,1.45),e==="shell"){p("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let v=-3;v<=3;v++){let E=[v*.67,-.68,0],y=[v*.75-1,-3-zt(v),zt(v)],S=[v*.86,-6-1.6*Mn(v),zt(v)];x(r,E,y,.1),x(c,y,S,.09),p(c,...S,.19,.26,.19)}}if(e==="bee")for(let v of[-1.6,-.45])p(o,v,0,0,.47,1.48,1.52);if(e==="beetle"&&x(c,[2.3,.4,0],[4.2,2.4,0],.27),e==="dragonfly"||e==="snake"||e==="ray")for(let v=0;v<11;v++){let E=(11-v)*.09;p(v%3?f:c,-2-v*.84,zt(v*.68),0,.86,E,E)}for(let v of[-1,1]){let E=v*(h?.74:1.09);if(p(o,w+.51,m+.23,E,.28,.31,.21),p(r,w+.62,m+.32,E*1.11,.085,.09,.09),u){n.part("cone",f,w,m+1,v*.8,.46,1.75,.5);for(let y of[-1,1])x(A(),[y*1.45,-.53,v*.65],[y*2.92,-1.94,v*.68],.32);e==="stag"&&_a(n,v,w,m+.73,2.61,c,r)}e==="frog"&&p(f,-1.42,.08,1.71*v,1.2,.95,1.05),d&&x(c,[w,.75,v*.54],[w+1.73,2.33,v*1.55],.09),(s("carp","whale")||h)&&(n.tri([-2,0,0],[-5.9,e==="carp"?v*2:0,e==="carp"?0:3*v],[-4,.2,v*.25],e==="carp"?a:f),x(r,[-2,0,0],[-4,.2,v*.25],.28))}function A(){return e==="wolf"?o:f}g(n);for(let v of[-1,1]){let E=new i,y=s("ray","bat","moth")?8:d||h?6.7:4;for(let S=0;S<4;S++){let T=1.85-S*1.18,_=y*(1-S*.12),b=e==="bat"?o:d?r:f,I=[T,.33,.47*v],O=[T-1.65,.2,.43*v],R=[T-(e==="dragonfly"?S:1.7),.53,_*v],L=[T-2.9,.12,(_-1.46)*v];E.tri(I,O,R,b),E.tri(O,L,R,S%2?c:r),E.bar(S%2?r:c,I,R,.075)}g(E)}return t}function nd(i,e,t){let n,s=[];function r(){if(s.length)for(let c of s[0].children)c.geometry.dispose();for(let c of s)i.remove(c);s=[],n=null}return(c,o,l,a)=>{let f=discovery(o),u=f?.site;if(!u||$3(l-o.x-u.x,a-o.y-u.z)>385){n&&r();return}let h=K3[f.formation];if(n!==f){r(),n=f;let d=Q3(e,f.animal);for(let p=0;p<h;p++){let x=p?d.clone():d;x.scale.setScalar(1.38*(h===1?1.85:h===2?1.24:.93)*(f.animal==="whale"?1.37:1)),i.add(x),s.push(x)}}for(let[d,p]of s.entries()){let[x,g,m]=td(f.formation,c,d,h),[w,,A]=td(f.formation,c+.08,d,h),v=u.x+x,E=u.z+(o.name==="Heron Ring"?-76:76)+m;p.position.set(o.x+v,t(o,v,E)+g,o.y+E),p.rotation.set(.15*zt(c+d),Math.atan2(m-A,w-x),.09*Mn(c+d),"YXZ");let y=.23+.44*zt(c*(f.animal==="whale"?1.21:3.67)+d);p.children[1].rotation.x=y,p.children[2].rotation.x=-y}}}var eg={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},It="#201d32",Ot="#fff1cb",cs="#ffb436",{sin:pt,cos:Kt,hypot:oo,PI:mi}=Math;function rn(i,e,t,n,s,r){let c;for(let[o,l,a,f,u,h]of t){let d=[];for(let p=0;p<n;p++){let x=2*mi*p/n,g=f*Kt(x),m=u*pt(x);d.push(e==="x"?[o,l+m,a+g]:e==="y"?[o+g,l,a+m]:[o+g,l+m,a])}if(c)for(let p=0;p<n;p++){let x=(p+1)%n,g=r&&pt((p+.5)*2*mi/n)<-.66?r:h||s;i.tri(c[p],d[p],d[x],g),i.tri(c[p],d[x],c[x],g)}c=d}}function vf(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var tg={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function ng(i,e,t){let n=new lt,s=new i,r=[new i,new i],c=n.name=vf(e),[o,l,a]=tg[c],f=c==="Frost owl",u=c==="Petal fox",h=c==="Dusk wyvern",d=c==="Cloud ray",p=c==="Lantern koi",x=c==="Sun scarab",g=t==="ultra",m=t==="lite",w=(T,_,b,I,O,R,L)=>s.part("ball",T,_,b,I,O,R,L),A=(T,_,b,I)=>{for(let O=1;O<_.length;O++){let[R,L]=_[O-1],[F,z]=_[O];T.tri(R,L,F,b),T.tri(L,F,z,I)}},v=f||x?.78:1,E=d?.46:x?.73:1;rn(s,"x",[[-1.63*v,0,0,.016,.016],[-1.19*v,.02,0,.29,.34*E],[-.45*v,.09,0,.66,.63*E],[.36,.09,0,.69,.71*E],[.97,.07,0,.49,.54*E],[1.28,.03,0,.06,.08]],m?6:10,o,a);let y=f?.69:1,S=d?.09:f?.62:.4;if((f||u||h)&&(w(o,y,S,0,.76,.71,.74),w(f?cs:a,y+.61,S-.18,0,.36,.22,.32),f||w(It,y+.93,S-.11,0,.09,.08,.13)),x){w(cs,.03,1.25,0,.57,.57,.57),w(a,.04,1.25,0,.49,.46,.59);for(let T=0;T<10;T++){let _=(I,O)=>[.03+O*Kt(I),1.25+O*pt(I),0],b=T*.2*mi;s.tri(_(b-.17,.49),_(b+.17,.49),_(b,.84),cs)}}(d||h)&&A(s,Array.from({length:7},(T,_)=>{let b=-1-_*.61,I=.48*pt(_*.84),O=.21-.028*_;return[[b,I-O,0],[b,I+O,0]]}),o,l);for(let T of[-1,1]){let _=r[+(T>0)],b=T*(f||u||h?.48:.43),I=y+(f?.42:u||h?.38:-.12),O=f?.27:x?.13:.2;if(w(a,I,S,b,O*1.4,O*1.42,O),w(It,I+.06,S,b+T*.081,O,O*1.16,O*.81),w("#ffffff",I+.12,S+.073,b+T*(O*.66+.083),.062,.068,.059),u||f||h){let B=[y-(h?.93:.38),S+(u?1.24:.86),T*.76],N=[y+.32,S+.39,T*.18],D=[y+.24,S+.22,T*.69];s.tri(N,D,B,o),s.tri(D,B,[y-.61,S+.19,T*.16],l),s.tri([y+.32,S+.42,T*.29],[y+.27,S+.33,T*.59],[B[0]+.19,B[1]-.33,T*.63],a)}if(p||u){let B=Array.from({length:7},(N,D)=>{let M=pt(D*.61)*.74+D*.09,U=-.93-D*.38,P=T*(.16+D*.23),k=.07+pt(D*mi/6)*(u?.47:.68);return[[U,M+k,P],[U,M-k,P]]});A(s,B.slice(0,5),o,l),A(s,B.slice(4),a,l)}if(p||h||d)for(let B=0;B<(m?2:5);B++)w(B%2?cs:a,.45-B*.29,.24,T*(.66-B*.04),.083,.113,.091);if(u)for(let B of[-.67,.51])w(o,B,-.41,T*.29,.22,.31,.21),w(Ot,B+.19,-.57,T*.29,.27,.16,.2);if(x)for(let B=0;B<3;B++){let N=.54-B*.46;s.tri([N,.1,T*.31],[N-.16,-.28,T*1.01],[N-.33,-.68,T*.68],cs)}let R=d?3.65:p?1.89:u?1.92:2.78,L=x?.6:f?.88:p?.59:.78,F=m?5:g?13:8,z=(B,N)=>{let D=L*(.55+.68*pt(B*mi))*(1-B*B);return[(h?.84*pt(B*mi)-B:d?.55*pt(B*mi)-B*.49:u?-.74*B:-.41*B*B)+N*D,.13+.48*pt(B*mi)+.12*N+B*B*(d?.72:.16),T*(.29+R*B)]};for(let B=0;B<F;B++){let N=B/F,D=(B+1)/F,M=z(N,1),U=z(D,1),P=z(N,-1),k=z(D,-1),C=h?o:d||u||x?l:a;_.tri(M,U,P,C),_.tri(U,P,k,l);let V=z((D+N)/2,-1);V[0]-=(f?.78:d?.19:.58)*(.58+pt(mi*N)),V[2]+=T*(f?.57:.21),_.tri(P,k,V,h?o:B%2?a:l),m||_.tri(M,U,z(D,.78),a),(g||B===3)&&_.tri(z(N,.32),z(D,.09),z(N,-.41),cs)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:d?1.14:u?1.07:.96,beat:x?11:u?6:d?1.9:h?2.7:4},n}function id(i,e,t,n){let[s,r]=e.split(":"),c="#"+r,o=(...m)=>m.includes(s),l=new lt,a=new i,f=[new i,new i],u=(m,...w)=>a.part("ball",m,...w),h=(m,...w)=>a.part(n==="lite"?"ball":"round",m,...w),d=(...m)=>a.bar(...m);if(l.name=s,t){let m=o("ibis","crane","heron"),w=o("hornbill","macaw","puffin"),A=m?1.8:.69,v=o("glowmoth"),E=v?"#6fffe0":o("macaw","jay","roller")?"#1648a0":o("eagle","owl","pigeon")?Ot:It;rn(a,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[A,.31,0,.17,.17]],10,c,Ot),h(c,A,.31,0,.39,.36,.35),v||u(w?cs:m?"#e34928":It,A+.44,.26,0,m||w?.57:.27,w?.29:.11,.15),u(o("macaw")?"#277fe6":c,-.96,0,0,.65,.13,.39);for(let y of[-1,1]){v&&d(It,[A,.48,0],[1.17,.97,.42*y],.027),u(Ot,A+.12,.39,.28*y,.21,.17,.09),u(It,A+.14,.39,.34*y,.106,.124,.083),u("#ffffff",A+.18,.43,.41*y,.039,.039,.03),m&&d(It,[-.44,0,.12*y],[-2.1,-.13,.13*y],.045);let S=f[+(y>0)],T=[.46,0,0],_=[-.75,0,0],b=[.25,.25,1.45*y],I=[-.94,.18,1.52*y],O=[-.5,.04,2.65*y];if(v){for(let R of[-1,1])S.part("round",E,R*.67,.05,y*1.16,.89,.13,R>0?1.39:1.07),S.part("ball","#155c80",R*.77,.07,y*1.58,.57,.16,.62),S.part("ball",Ot,R*.75,.08,y*1.55,.34,.18,.38);continue}S.tri(T,_,b,c),S.tri(_,I,b,o("macaw")?cs:c),S.tri(b,I,O,E);for(let R=0;R<6;R++){let L=[-.16-R*.13,.21,y*1.38],F=[-.48-R*.24,.02,y*(2.84-R*.23)],z=[F[0]+.08,.12,F[2]-y*.32];S.tri(L,[L[0]+.29,.24,y*1.53],z,E),S.tri(L,z,F,R%2?E:c),S.tri(L,F,[z[0]-.31,.09,z[2]],E)}}l.scale.setScalar(o("condor","eagle","vulture")?1.33:o("robin","swallow","honeycreeper")?.64:.93)}else{let m=o("elephant","mammoth"),w=o("shellback","pangolin","monitor","tortoise","gecko"),A=o("sheep","alpaca","poodle"),v=o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),E=w?.42:v?1.93:1.29,y=E+(v?1.33:w?.14:.56),S=v?1.38:1.14,T=o("sunhare","snowhare","redpanda")?.63:m?1.52:o("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:o("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;l.scale.setScalar(T);let _=o("panda","fox","raccoon","horse","yak")?It:c,b=o("deer","gazelle","elk","fox","cat","coyote"),I=v||o("goat","ibex","longhorn","sheep","bison","yak","muskox"),O=w?.76:1,R=w?.45:m||A?1.03:b?.66:.83,L=b||o("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),F=b?.635:.79;rn(a,"x",[[-1.48,E,0,.01,.02],[-1.32,E+.02,0,F*.64,R*.68],[-.99,E+.05,0,F*.94,R],[-.61,E+.05,0,F*.98,R*.9],[-.28,E+.06,0,F*.91,R*.82],[.26,E-.02,0,F,R*.98],[.73,E,0,F,R*1.05],[1.13,E,0,F*.76,R*.78],[1.37,E,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,c,L?Ot:null),w||rn(a,"y",[[.69,E-R*.38,0,.58,F*.79],[.77,E+.22,0,.66,F*.91],[S-.39,E+(y-E)*.49,0,v?.51:.52,.43],[S-.22,y-.12,0,.4,.4],[S,y+.21,0,.29,.3]],10,c);let z=o("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),B=I?.34:o("cat","hare","snowhare","sunhare")?.19:.24;rn(a,"x",[[S-.63,y,0,.025,.025],[S-.48,y+.03,0,.44,.47*O],[S-.22,y+.04,0,.62,.63*O],[S+.13,y+.02,0,.67,.68*O],[S+.37,y-.01,0,.61,.58*O],[S+.54,y-.11,0,.5,.43*O],[S+.72,y-B+.015,0,.35,.27],[S+.92,y-B,0,.26,.19,L?Ot:c],[S+1,y-B,0,.02,.02,L?Ot:c]],n==="lite"?8:n==="ultra"?16:12,c,L?Ot:null),m||h(It,S+.94,y-B+.085,0,.095,.103,.19);for(let N of[-1,1]){for(let U of[-1,1]){let P=f[+(N*U>0)],k=U*(w?1.02:.82),C=N*(w?.66:.39),V=w?.15:m?.32:v?.13:.2,W=m||w?.22:1,j=(ee,H,J,te)=>[k+ee*W,E*H,C,J*V,J*V*.87,te],K=I&&!w?Ot:_;rn(P,"y",[j(0,1.19,1.06),j(U<0?-.06:0,.98,v?2.6:1.65),j(U<0?.08:-.08,.74,v?2.08:1.48),j(U<0?.12:-.06,.62,1.5),j(U<0?-.18:.03,.44,1.02),j(U<0?-.16:.02,.37,1.14,_),j(-.06,.21,.77,K),j(-.06,.14,.9,K),[k+.04,.16,C,m?.34:.19,m?.34:.15,It],[k+.06,.02,C,m?.35:.22,m?.34:.17,It],[k+.06,.015,C,.01,.01,It]],7,c)}o("raccoon","panda","badger")&&u(It,S+.27,y+.09,N*.49,.31,.26,.18);let D=o("fox","cat","lion","monitor","gecko")?"#ee9d2e":o("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",M=z?1.31:I?.82:1;if(h(It,S+.43,y+.11,N*.52,.181*M,.223*M,.148),a.tri([S+.57,y+.23,N*.56],[S+.39,y+.31,N*.601],[S+.13,y+.39,N*.665],It),a.tri([S+.31,y+.16,N*.651],[S+.41,y+.32,N*.598],[S+.13,y+.39,N*.665],It),h(D,S+.49,y+.08,N*.599,.143*M,.168*M,.094),u(It,S+.51,y+.12,N*.633,.095*M,.12*M,.083),u("#ffffff",S+.568,y+.183,N*.698,.062,.062,.046),u("#fff4bd",S+.45,y-.003,N*.688,.037,.035,.024),z&&(u("#ed9e83",S+.21,y-.132,N*.639,.13,.068,.049),a.tri([S+.64,y-.25,N*.46],[S+.85,y-.25,N*.33],[S+.6,y-.186,N*.48],It)),I&&!w){let U=[S-.37,y-.01,N*.54];for(let P=0;P<(n==="ultra"?7:4);P++){let k=U[0]-.15*P,C=y-P*(y-E)*.19;a.tri([k,C+.21,N*.22],[k+.12,C-.26,N*.27],[k-.46,C-.36,N*.22],o("horse","donkey")?It:c)}}if(!w&&!m&&(u(Ot,S+.39,y-.112,N*.504,.224,.115,.122),a.tri([S+.65,y-.095,N*.525],[S+.12,y-.01,N*.627],[S+.26,y-.21,N*.638],Ot)),m)u(c,.78,y,N*.62,.52,.75,.34),d(Ot,[1.48,y-.28,N*.41],[2.38,y-.64,N*.52],.12),d(Ot,[2.38,y-.64,N*.52],[2.67,y-.36,N*.56],.08);else if(!w)if(o("panda","redpanda","bear"))h(_,S-.17,y+.55,N*.48,.243,.294,.255),u("#945453",S-.01,y+.59,N*.55,.109,.179,.166);else if(o("deer","gazelle","elk","llama","alpaca")){let U=[S-.49,y+.84,N*1.05],P=[S-.19,y+.36,N*.29],k=[S-.15,y+.38,N*.88],C=[S-.26,y+.77,N*.63],V=[S-.54,y+.54,N*.66];a.tri(P,k,C,c),a.tri(k,C,U,c),a.tri(V,U,k,c),a.tri(V,C,U,c),a.tri([S-.14,y+.44,N*.53],[S-.15,y+.45,N*.79],[S-.38,y+.762,N*.959],"#e99583")}else if(o("fox","cat","dog","coyote","horse","donkey","hare")){let U=o("hare")?1.25:o("donkey")?.86:.62,P=[S-.19,y+.38+U*.89,N*.56],k=[S+.1,y+.46,N*.18],C=[S+.05,y+.37,N*.61],V=[S-.38,y+.36,N*.37];a.tri(k,C,P,c),a.tri(C,V,P,_),a.tri(V,k,P,c),a.tri([S+.11,y+.52,N*.27],[S+.09,y+.47,N*.54],[S-.098,y+.38+U*.69,N*.515],"#ee927e")}else u(_,S-.23,y+.48,N*.42,.24,.25,.23);if(o("deer","elk")?_a(a,N,S,y+.4,o("elk")?1.3:1,"#92613b",Ot):o("longhorn","yak","muskox","bison")?ba(a,N,S,y+.28,!1,Ot,It):o("goat","ibex","gazelle")&&d(Ot,[S,y+.26,N*.36],[S-.38,y+1.38,N*.67],.12),o("gazelle","deer","longhorn","gecko","monitor","boar"))for(let U=0;U<9;U++){let P=U%2?.43:.19;u(Ot,U*.205-1.02,E+R*P,N*F*(.966-.43*P*P),.115,.079,.05)}}if(m&&(d(c,[1.7,y,0],[2,.36,0],.25),d(c,[2,.36,0],[2.49,.47,0],.19)),o("deer","elk","gazelle")&&rn(a,"x",[[-1.08,E+.34,0,.19,.22],[-1.49,E+.16,0,.24,.18],[-1.66,E-.21,0,.01,.01]],8,c,Ot),o("sunhare","snowhare")){for(let N of[-1,1])u(c,S-.13,y+.97,N*.38,.25,.86,.24),u("#fba083",S+.02,y+1,N*.38,.14,.69,.15);u(Ot,-1.39,E+.27,0,.49,.51,.49)}if(o("pangolin")){for(let N=-3;N<=3;N++)for(let D of[-1,0,1])a.part("cone",N%2?"#945939":"#d89349",N*.38,E+.77-D*D*.28,D*.51,.42,.82,.46);d(c,[-1,E,0],[-2.8,.38,0],.39)}if(o("glowmoth"))for(let N of[-1,1])u("#30cfbe",.22,.39,N*.87,.93,.19,.89),u("#fff68c",.28,.53,N*1.09,.34,.1,.35),d(It,[.83,.53,0],[1.44,1.13,.45*N],.05);if(o("redpanda")){for(let N of[-1,1])u(Ot,S+.21,y+.28,N*.54,.27,.18,.16);for(let N=0;N<7;N++)u(N%2?Ot:c,-1.34-N*.27,E+.13*N,0,.39,.37,.37)}if(o("shellback")){u("#008377",-.15,E+.39,0,1.29,.91,.89);for(let N=-1;N<=1;N++)a.part("cone","#ffb47d",N*.5,E+1.29,0,.23,.81,.27)}if(A)for(let N=-1;N<=1;N++)u(c,N*.69,E+.43,0,.74,.76,.91);if(o("panda")){for(let N of[-1,1])for(let D of[-1,1])u(It,.78*D,E*.73,N*.47,.39,.51,.36);rn(a,"x",[[.34,E,0,.823,.86],[.63,E,0,.84,.93],[.94,E,0,.8,.85]],10,It)}if(o("camel","bison","yak","muskox")&&u(c,o("camel")?-.2:.58,E+.59,0,.82,.83,.74),o("lion")){h("#84391f",.72,y,0,.51,.99,.99);for(let N=0;N<12;N++){let D=N*mi/6;a.tri([1,y+.61*Kt(D-.42),.61*pt(D-.42)],[1,y+.61*Kt(D+.42),.61*pt(D+.42)],[.48,y+1.28*Kt(D),1.28*pt(D)],N%2?"#c25a24":"#89341e")}}if(o("tortoise")){h("#754123",-.17,E+.18,0,1.28,.73,.99);for(let N of[-1,1])for(let D=-1;D<=1;D++)u("#cc943d",D*.61-.19,E+.67-.15*D*D,N*.46,.36,.18,.32)}if(o("horse","donkey")&&d(It,[.24,E+.55,0],[1,y+.36,0],.28),o("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let N=w?.22:o("horse","donkey")?.54:E+1.02,D=[];for(let M=0;M<8;M++){let U=o("raccoon")&&M%2?It:o("fox")&&M>3?Ot:o("horse","donkey")?_:c,P=o("fox","raccoon")?.21+.21*pt(M*.6):.19,k=M===7?.012:M===6?.12:P;D.push([-1.18-M*.23,E+(N-E)*M/7-.31*pt(M*.5),.17*pt(M*.7),k,k,U])}rn(a,"x",D,8,c)}}l.add(a.finish(),f[0].finish(),f[1].finish());let p=l.children[0].material.clone();for(let m of l.children)m.material=p;let x=new i;if(t)for(let m of[-1,1])x.tri([0,0,0],[m*.5,.13,-1.2],[m*.32,0,-3.2],"#a9ffff");else for(let m=-1;m<=1;m++){let w=m*.41;x.tri([w-.13,.12,0],[w+.13,.12,0],[w-.35,.48+.17*Kt(m*3),0],"#ffe39c"),x.part("ball","#fff3c3",w-.35,.5+.17*Kt(m*3),0,.09,.09,.09)}let g=x.finish();return g.material=g.material.clone(),g.position.y=t?0:o("monitor","tortoise","gecko")?.81:o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,l.add(g),l.userData.base=l.scale.x,l}function sd(i,e,t,n){let s,r=[],c,o=[],l,a,f;function u(x){for(let g of r){e.remove(g),g.children[3]&&(g.children[0].material.dispose(),g.children[3].material.dispose());for(let m of g.children)m.geometry.dispose()}if(s=x,c=null,o=[],r=x?eg[x.fauna||x.culture].split(" ").map((g,m)=>id(i,g,m===2,f)):[],x){let g=x.cold?"snowhare:fff7ea":x.dry?"sunhare:f6c777":["coral","palm","canal"].includes(x.type)?"shellback:57b7af":["forest","sakura","pine"].includes(x.type)?"redpanda:de5626":["spore","crystal","sky"].includes(x.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let m of[1,.61]){let w=id(i,g,g.startsWith("glowmoth"),f);w.userData.base*=m,r.push(w)}}x&&r.push(ng(i,x,f));for(let g of r)g.visible=!1,e.add(g)}function h(x,g,m){l=g,a=m;let w=Math.round(g/384)*384,A=Math.round(m/384)*384,v=155,E=!1;for(let _ of x.districts){let b=oo(g-_.x,m-_.z);b<v&&(w=_.x,A=_.z,v=b,E=_.kind==="town")}if(!E&&v===155&&(oo(w-g,A-m)>155||x.sites.some(_=>oo(w-_.x,A-_.z)<305))){c="empty",o=[];return}let y=w+","+A;if(y===c)return;c=y,o=[];let S=n.get(x)?.blocks||[];for(let _ of[-1,1])for(let[b,I]of[[8,_<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let O=w+b*_,R=A+I;if(coastDistance(x,O,R)<10||S.some(([F,z,B])=>(F-O)**2+(z-R)**2<(B+5.5)**2))continue;let L=t(x,O,R);if(!(Math.abs(L-t(x,O+3,R+3))>1.7||Math.abs(L-t(x,O-3,R-3))>1.7)){o[+(_>0)]=[O,R];break}}o[2]=[w,A,E];let T=x.name.endsWith(" Ring");o[5]=T?[4,x.name==="Heron Ring"?-112:112]:[w,A+(E?31:0)];for(let[_,b]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let I=w+_,O=A+b;if(!(coastDistance(x,I,O)<17||S.some(([R,L,F])=>oo(R-I,L-O)<F+10))&&!(Math.abs(t(x,I+5,O)-t(x,I-5,O))>3)){o[3]=[I,O],o[4]=[I+4,O+2];break}}}let d=0,p;return(x,g,m,w,A=eo,v="balanced")=>{d+=Math.min(.25,Math.max(0,x-(p??x)))*A.speed,p=x;let E=d,y=g?.culture?g:null;if((y!==s||v!==f)&&(f=v,u(y)),!y)return;let S=m-y.x,T=w-y.y;(!c||oo(l-S,a-T)>12)&&h(y,S,T);for(let _=0;_<r.length;_++){let b=r[_],I=o[_];if(b.visible=!!I,!I)continue;let[O,R]=I,[L,F,z,B]=b.children;if(_===5){let C=E*.55,V=O+2.6*Kt(C),W=R+8*pt(C),j=pt(b.userData.beat*E),K=t(y,V,W)+7.65+1.09*pt(2*C)+.16*j;b.position.set(y.x+V,K,y.y+W),b.rotation.set(.19*Kt(C),Math.atan2(-8*Kt(C),-2.6*pt(C)),-.095*pt(2*C),"YXZ");let ee=j*(.31+.24*Kt(1.6*E))-.18;F.rotation.x=ee,z.rotation.x=-ee,b.scale.setScalar(b.userData.base*(1+.1*A.play));continue}let{dark:N,magic:D,play:M,power:U}=A,P=.5+.5*pt(2*E+_),k=L.material;if(k.color.setRGB(1,1,1).lerp(A.stone,U*.61),k.emissive&&k.emissive.copy(A.glow).multiplyScalar((.018+.058*P)*U),B.visible=U>.07,B.scale.setScalar(U*(.86+.17*P)),B.material.emissive&&B.material.emissive.copy(A.glow).multiplyScalar(.46+.54*P),b.scale.set(1+M*.21,1+N*.41+M*.12*pt(E*6),1+M*.21).multiplyScalar(b.userData.base),_===2||b.name==="glowmoth"){let C=E*.38+y.id+_,V=_>2?4:I[2]?6:22,W=O+V*pt(C),j=R+(_>2?4:22)*Kt(C);b.position.set(y.x+W,t(y,W,j)+(_>2?4:I[2]?10:32)+2*pt(2*C),y.y+j),b.rotation.set(.16,Math.atan2(22*pt(C),V*Kt(C)),.04*Kt(C),"YXZ"),F.rotation.x=pt(7*E)*(.44+.29*Kt(C*3)),z.rotation.x=-F.rotation.x}else{let C=E*(_?.53:.42)+(_>2?_*.3:_*mi)+y.id*.5,V=O+1.84*pt(C),W=R+2.53*Kt(C),j=pt(E*(_?6:5)+_);b.position.set(y.x+V,t(y,V,W),y.y+W),b.rotation.y=Math.atan2(2.53*pt(C),1.84*Kt(C)),b.position.y+=D*(.46+.42*pt(E*3+_))+M*Math.abs(j)*.74,L.position.y=.056*j*j,L.rotation.z=.047*pt(2*C),F.position.x=.18*j,z.position.x=-F.position.x,F.position.y=.13*Math.max(0,Kt(E*(_?6:5)+_)),z.position.y=.13*Math.max(0,-Kt(E*(_?6:5)+_))}}}}var{sin:ot,cos:Si,PI:od,hypot:Mr,atan2:yf}=Math,Ut="#ffbd35",gn="#fff5cb",wn="#132039",Us="#83ffed",rd="#a52e46",_f={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function Fa(i){return Object.keys(_f).find(e=>_f[e].includes(i.id))}var ig={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function sg(i,e){let t=[];for(let[n,s]of Object.entries(ig))for(let r of s){let c=i[r];for(let o=0;o<100;o++){let l=(25+o*37)%100,[a,f]=c.points[l],u=Mr(a,f),h=n==="mermaid"?195:390,d=c.x+a*(1+h/u),p=c.y+f*(1+h/u);if(!(e(d,p).offshore<h*.81||t.some(x=>Mr(x.x-d,x.z-p)<900))){t.push({id:r,x:d,z:p,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return t}function gi(i,e){let t=e.finish();return t.castShadow=!1,i.add(t),t}function rg(i,e,t){let n=new lt,s=new i,r=(o,...l)=>s.part("round",o,...l),c=[];if(e==="mermaid"){let o=t===22?"#aa3860":"#342558",l=t===22?"#ecab85":"#88472e",a=t===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let h=0;h<5;h++)r(o,1.12+h*.33,5.28-h*.66,-.53,.66,.94,.69);s.part("cliff",a,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",Ut,0,6.63,0,1.28,.22,1.2);for(let h of[-1,1])r(wn,h*.44,5.97,1.21,.16,.232,.093),r(gn,h*.42,6.07,1.28,.061,.061,.05),s.part("cone",Ut,h*.73,7.2,.57,.21,1.13,.23),s.bar(a,[h*.78,4.7,0],[h*1.43,3.42,.21],.31),s.bar(l,[h*1.43,3.42,.21],[h*1.56,2,.74],.24),r(Us,h*.99,5.54,.9,.13,.3,.13);for(let h=-2;h<=2;h++)r(Ut,h*.35,4.21+.11*Math.abs(h),.84,.14,.14,.14);s.part("ball",Us,0,7.34,.84,.35,.79,.26);for(let h=0;h<7;h++)r(h%2?a:"#36bfc7",-.32*h,2.26-.22*h,.64+h*.68,1.21-h*.12,.81-h*.06,1.04);let f=new i;for(let h of[-1,1])f.tri([-.46,0,0],[h*2.21,1,2.25],[.53,0,.33],Us);let u=gi(n,f);u.position.set(-1.94,1,4.6),c.push(h=>u.rotation.x=ot(h*1.73)*.32),n.scale.setScalar(1.32)}else if(e==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(Ut,o*4,7.7,8.64,2.35,2.57,1.33),r(wn,o*4,7.7,9.81,.83,1.93,.61),r(gn,o*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",o*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",rd,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let l=new i,a=o*od/4,f=[0,-4,0];for(let h=1;h<=10;h++){let d=[0,-4+h*2.6,10*ot(h*.33)];l.bar(h%2?rd:"#882957",f,d,3.4-.3*h),l.part("ball","#fa926c",0,d[1],d[2]-3.4+.3*h,1.45-.103*h,1.3-.08*h,.55),f=d}let u=gi(n,l);u.position.set(ot(a)*12,-2,Si(a)*12),c.push(h=>u.rotation.set(.23*ot(.71*h+o),a,.32*Si(.88*h+o),"YXZ"))}}else if(e==="serpent"){for(let o=0;o<20;o++){let l=new i,a=5.2-o*.19;l.part("round","#186875",0,0,0,a,a,4.2),l.part("ball",Us,0,.45,0,a*1.03,a*.8,1.13),l.part("cone",Ut,0,a+.9,0,a*.4,4,a*.35);let f=gi(n,l);c.push(u=>f.position.set(4*ot(u+o*.5),13*Math.exp(-o*.3)+4.5*ot(u*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(gn,[o*3,3,-1],[o*6,11,-7],1.12),r(Ut,o*4.1,2.24,4.48,1.7,1.4,1.2),r(wn,o*4.2,2.2,5.47,.56,1,.53),r(gn,o*4.23,2.56,5.96,.26,.32,.19),s.bar(Ut,[o*3,-1,9],[o*12,-3,14],.39),s.bar(Ut,[o*12,-3,14],[o*16,0,11],.24);for(let l=0;l<5;l++)s.tri([o*4,2-l,3],[o*4,4-l,-3],[o*(11-l*.4),6-l*2,-5],l%2?Us:"#0897a5");for(let l=0;l<4;l++)s.part("cone",gn,o*4,-3,l*2,.81,3,.78)}c.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(e==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(Ut,6*o,4,34,1.55,1.68,1.25),r(wn,6.5*o,4,34.4,1.03,1.39,1.12),r(gn,7*o,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",o*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",o*23,0,16-34*l,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let l=ot(o*3)*11,a=Si(o*1.4)*11,f=22+ot(o)*4;s.bar("#815034",[l,12,a],[l+2,f,a],.83);for(let u=0;u<8;u++)s.tri([l+2,f,a],[l+2+7*Si(u*.79),f-1,a+7*ot(u*.79)],[l+2+3*Si(u*.79+.5),f+2,a+3*ot(u*.79+.5)],u%2?"#5fba48":"#b2d946")}}else{let o=e==="whale",l=o?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],l);let a=new i,f=new i;for(let h of[-1,1]){if(s.tri([h*2,0,3],[h*(o?9:6),-.95,-4],[h*2,-1,-3],l),r(o?Us:Ut,2.27*h,.23,6.39,.49,.55,.55),r(wn,2.4*h,.26,6.47,.41,.45,.46),r(gn,2.66*h,.43,6.73,.115,.14,.13),o)for(let d=0;d<7;d++){let p=4-d*1.48,x=1.22+.42*ot(d*1.35),g=3.3*Math.sqrt(1-(p/9.75)**2-(x/3)**2);s.part("ball","#9fdcde",h*g,x,p,.14,.24,.46)}if(a.tri([0,0,1],o?[h*6,0,-3]:[0,h*5,-3],[0,0,-2],l),!o)for(let d=0;d<3;d++)s.bar(wn,[h*3.09,.77,d*.6+1],[h*3,-.76,d*.6+1.3],.095);if(o)for(let d=0;d<11;d++)f.part("ball","#c1faff",h*.025*d*d,1.3*d-.087*d*d,ot(d)*.49,.19+d*.026,.53,.22+d*.04)}let u=gi(n,a);if(u.position.z=-12,c.push(h=>{o?u.rotation.x=.5*ot(h):u.rotation.y=.74*ot(h*2.53)}),o){let h=gi(n,f);h.position.set(0,2.55,3),c.push(d=>h.scale.setScalar(Math.max(.001,1.74*ot(d*.79)-.72))),n.scale.setScalar(2.17)}}return gi(n,s),n.userData.tick=o=>{for(let l of c)l(o)},n}function og(i,e){let t=new lt,n=new i,s=e==="dragon",r=e==="griffin",c=e==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",l=c?"#ab76e1":s?Ut:gn,a=(p,...x)=>n.part("round",p,...x),f=s?"#f89943":r?"#ffd078":"#ffe0da";if(rn(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,f),rn(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),rn(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,c?"#f7d5cc":o],[0,2.25,5.31,.62,.5,c?"#efb7bd":o],[0,2.25,5.47,.05,.03,c?"#efb7bd":o]],14,r?gn:o),r&&(n.part("ball",Ut,0,2.57,4.61,.89,.7,1.17),n.part("cone",Ut,0,2.19,5.21,.38,1.22,.43)),c){let p=[];for(let x=0;x<=24;x++){let g=.36*(1-x/24)*(x%4===1?.79:1);p.push([0,3.84+x*.12,3.74+x*.031,g,g,x%4===1?gn:x%4===2?"#e68532":Ut])}rn(n,"y",p,8,Ut);for(let x of[-1,1])for(let g=0;g<6;g++){let m=3.88-g*.44,w=2.5-g*.364,A=x*(.66-.035*g);rn(n,"z",[[0,m-.23,w+.43,.45,.38],[A,m,w,.54,.51],[A*1.36,m-.15,w-.55,.51,.45],[A*1.25,m-.57,w-1.05,.42,.34],[A*.91,m-1.06,w-1.33,.26,.26],[A*.89,m-1.4,w-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][g%3],"#6451b1")}}if(!c)for(let p=0;p<6;p++){let x=3.88-p*.58,g=2.56-p*.39,m=c?["#9f6eff","#44b9ed","#f692bb"][p%3]:s?Ut:gn;for(let w of[-1,1]){let A=[0,x,g],v=[w*.9,x-.42,g-.12],E=[w*(s?.15:.83),x+(s?.95:-.78),g-(s?1.37:1.83)];n.tri(A,v,E,m),n.tri(v,E,[w*.57,x-1,g+.13],c?"#7249bd":s?"#d84a2b":"#efa951")}}let u=[];for(let p of[-1,1]){if(a(wn,p*.95,3.1,3.83,.26,.37,.29),a(c?"#2094be":Ut,p*1.03,3.04,3.93,.194,.272,.211),a(wn,p*1.07,3.12,3.98,.141,.213,.17),a("#ffffff",p*1.137,3.22,4.103,.079,.093,.073),n.tri([p*.67,3.39,4.28],[p*1.21,3.41,3.61],[p*1.36,s?3.88:3.59,3.4],wn),!r){a(wn,p*.43,2.49,5.34,.092,.089,.115);for(let x=0;x<3;x++)n.part("ball",s?Ut:Us,p*1.097,2.66+.096*x,3.38-.24*x,.073,.087,.105)}if(s){ba(n,p,0,0,!0,gn,Ut);for(let x=0;x<4;x++)n.tri([p*.93,3-x*.36,2.94],[p*.83,3.56-x*.36,2.16],[p*2.43,3.94-x*.69,1.48],x%2?Ut:"#e55736")}rn(n,"y",[[p*.67,3.49,2.64,.4,.45],[p*.72,4,2.68,.39,.29],[p*.88,4.64,2.61,.22,.21],[p*.99,4.98,2.58,.01,.01]],8,s?gn:o),n.tri([p*.56,3.94,2.98],[p*.94,3.93,2.97],[p*.942,4.78,2.75],s?wn:"#ef9a90");for(let x=0;x<2;x++){let g=new i,m=s?wn:Ut;rn(g,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,x?-.13:.21,.51,.68],[0,-1.16,x?-.11:.33,.396,.44],[0,-1.7,x?.09:-.24,.289,.36],[0,-1.91,x?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,l],[0,-2.94,.048,.33,.33,f],[0,-3.1,.16,.392,.43,m],[0,-3.37,.24,.44,.57,m],[0,-3.38,.23,.02,.02,m]],9,o);let w=gi(t,g);w.position.set(p*.84,-.4,x?1.94:-1.96),u.push(A=>w.rotation.x=c?p*(x?1:-1)*.36*ot(A*3):.91+.12*ot(A*2+x))}if(!c){let x=new i;for(let m=0;m<9;m++){let w=S=>[p*(4+7*ot(S*.26)),1.52*ot(S*.48),3-S*.95],A=S=>[0,0,1.6-.42*S],v=w(m),E=w(m+1);x.tri(A(m),v,A(m+1),o),x.tri(A(m+1),v,E,s?"#da5242":"#90432c"),x.tri(v,[v[0]+p*1.22,v[1]-.15,v[2]-1.17],E,r?gn:Ut);let y=[p*3.96,.49,1.17];if(r){let S=[v[0]+p*.91,v[1]-.02,v[2]-.74];x.tri(y,v,S,"#e59a46"),x.tri(y,S,E,m%2?gn:"#ffd99a")}else x.tri(A(m),[v[0]*.72,v[1]*.72+.04,v[2]*.72],A(m+1),"#ee6d35");m%2===0&&x.bar(s?wn:Ut,A(m),v,.094)}let g=gi(t,x);g.position.y=.84,u.push(m=>g.rotation.z=p*(.22+.6*ot(m*(s?1.8:2.7))))}}let h=new i;if(c)for(let p=-1;p<=1;p++){let x=.41*p;rn(h,"y",[[0,.78,0,.36,.43],[x,.57,-.63,.44,.49],[1.4*x,.15,-1.04,.46,.56],[1.56*x,-.74,-1.37,.46,.6],[1.45*x,-1.6,-1.41,.43,.56],[x,-2.18,-1.71,.36,.514],[x,-2.55,-2.22,.26,.33],[1.5*x,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][p+1])}else for(let p=0;p<(s?12:6);p++){let x=.85-p*(s?.052:.09);h.part("ball",c?["#9f6eff","#44b9ed","#f692bb"][p%3]:o,0,c?-p*.51:.19*p,-p*(c?.27:.78),x,x,.98),s&&h.part("cone",Ut,0,.19*p+x,-p*.78,.47,1.42,.47)}let d=gi(t,h);return d.position.z=-2.46,gi(t,n),t.userData.tick=p=>{d.rotation.y=.36*ot(p*1.86);for(let x of u)x(p)},t}function ag(i,e){let t=[];for(let s=0;s<14;s++){let r=new lt;for(let c of[-1,1]){let o=new e;o.tri([0,0,.41],[c*1.39,.16,.22],[0,0,-.63],s%3?wn:gn),o.tri([0,0,-.63],[c*1.39,.16,.22],[c*2.2,0,-.6],wn),gi(r,o)}i.add(r),t.push(r)}let n=Math.random()*113;return(s,r,c,o)=>{let l=(s+n)/34,a=Math.floor(l),f=l-a,u=ot(a*517+n)*od,h=Si(u),d=ot(u),p=7+Math.floor(8*(.5+.499*ot(a*183+n)));for(let[x,g]of t.entries()){if(g.visible=x<p&&f<.39,!g.visible)continue;let m=(f-.19)*1570-6*x,w=(x%2?1:-1)*(3+x*3)+ot(a+n)*60;g.position.set(r+h*m-d*w,c+36+ot(x*4.2)*6+1.37*ot(s+x),o+d*m+h*w),g.rotation.y=yf(h,d),g.children[0].rotation.z=.66*ot(s*10+x),g.children[1].rotation.z=-g.children[0].rotation.z}}}function ad(i,e,t,n,s){let r=sg(n,s),c=ag(i,e),o=new Map;function l(d,p=0){let x=d==="mermaid"?d+p:d;if(!o.has(x)){let m=d in _f?og(e,d):rg(e,d,p);i.add(m),o.set(x,m)}let g=o.get(x);return g.visible=!0,g}let a,f;function u(d,p){let x=Math.floor(d/1500),g=Math.floor(p/1500),m=Math.imul(x,73856093)^Math.imul(g,19349663);if(m!==a){a=m,f=null;let w=Math.abs(Math.sin(m*1e-4)*12345)%1,A=x*1500+750,v=g*1500+750;w<.36&&s(A,v).offshore>480&&!r.some(E=>Mr(A-E.x,v-E.z)<1100)&&(f={kind:w<.16?"shark":w<.26?"whale":w<.3?"kraken":w<.34?"serpent":"isleback",x:A,z:v,size:.72+Math.abs(m)%10*.074})}return r.find(w=>Mr(w.x-d,w.z-p)<580)||f}function h(d,p,x,g,m){c(d,x,g,m);for(let T of o.values())T.visible=!1;if(p?.culture){let T=Fa(p);if(!T)return;let _=p.sites.find(D=>D.kind==="town"&&Mr(D.x+p.x-x,D.z+p.y-m)<252);if(!_)return;let b=l(T),I=T==="unicorn",O=T==="dragon",R=d*(I?.39:O?.18:.26)+(I?-.71:p.id*.07),L=I?3.2:O?64:52,F=I?9:38,z=_.x+L*ot(R),B=_.z+(I?20:-22)+F*Si(R),N=I?1.04:O?2.37:1.74;b.scale.setScalar(N),b.position.set(p.x+z,t(p,z,B)+(I?3.87:O?58+6*ot(R*2):49+4*ot(R*2)),p.y+B),b.rotation.set(0,yf(L*Si(R),-F*ot(R)),I?0:-.2,"YXZ"),b.userData.tick(d);return}if(p)return;let w=u(x,m);if(!w)return;let A=Mr(w.x-x,w.z-m);if(A>560)return;let{kind:v,size:E}=w,y=l(v,w.id),S=d*(v==="shark"?.34:.13);if(v==="mermaid")y.position.set(w.x,.19*ot(d*1.72),w.z),y.rotation.y=.25*ot(d*.71);else{let T=v==="shark"||v==="whale"||v==="serpent";y.scale.setScalar(E*(v==="whale"?2.17:1));let _=T?31*ot(S):0,b=T?12*Si(S):0;y.position.set(w.x+_,(v==="shark"?-1.45:0)+E*.92*ot(d*1.14)-Math.max(0,A-410)*.35,w.z+b),y.rotation.y=T?yf(31*Si(S),-12*ot(S)):.29*ot(d*.44)}y.userData.tick(d)}return h.sites=r,h}var{sin:Wn,cos:xi,hypot:cg,PI:cd}=Math;function ld(i,e,t){function n(w){let A=new e,v=w?"#172238":"#407599",E="#e1fdff";A.part("round",v,0,0,0,1.12,1,3),A.part("round",E,0,-.41,.55,.92,.67,2.43),w||A.part("ball",v,0,-.17,2.99,.49,.29,.86),A.part("ball",v,0,0,-2.47,.59,.48,1.85),A.tri([0,.9,.55],[0,w?3:1.87,-1.14],[0,.71,-1.28],v);for(let y of[-1,1])A.tri([0,0,-3],[y*1.74,0,-4.3],[0,0,-4.14],v),A.tri([y*.8,0,1.1],[y*2,-.65,-.67],[y*.9,-.47,-.47],v),A.part("ball",w?E:"#142336",y*.87,.16,1.77,.105,w?.27:.09,w?.53:.13);return A.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new e;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let w of[-1,1])r.tri([0,0,.45],[w*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,w*.43,-1.41],[0,0,-1.19],"#ffb548");let c=r.finish(),o=Array.from({length:8},()=>c.clone()),l=new e;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let w of[-1,1]){for(let A=-1;A<=1;A++)l.bar("#cd361c",[w*.42,.34,A*.24],[w*1.22,0,A*.53],.094);l.part("ball","#ff7431",w*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",w*.25,.74,.31,.11,.15,.11)}let a=l.finish();function f(w){let A=new lt,v=["#ff9930","#66edf7","#36253c"][w];for(let E of[-1,1]){let y=new e,S=[.66,.98,1.67][w];y.tri([0,0,.34],[E*S,0,.64],[E*S*.7,0,-.22],v),y.tri([0,0,.36],[E*S*.71,0,-.22],[0,0,-.62],v),y.tri([0,0,.34],[E*S,0,.64],[E*S*.92,0,.83],w===1?"#dafefe":"#372036"),y.part("ball","#272535",0,0,0,.08,.09,w===1?.81:.44),A.add(y.finish())}return A}let u=[f(0),f(1),f(2)],h=[...s,...o,a,...u];for(let w of h)i.add(w),w.visible=!1;let d,p,x,g,m;return(w,A,v,E,y,S,T)=>{for(let N of h)N.visible=!1;if(A?.type==="ridge")return;let _=cg(v-d,E-p);if((A!==x||d===void 0||_>(A?48:168))&&(m=w,d=v,p=E,x=A,g=S),!A){if(T<220)return;let N=7*Math.max(0,1-(w-m)*2,((_||0)-96)/60),D=xi(d*8e-4+p*4e-4)>.32;for(let[M,U]of o.entries()){let P=(w+d*.003+p*.005+100)%8.3-M*.107;if(P>1.28||P<0)continue;let k=23+9*P+M*.8,C=9+6*Wn(M*2.3),V=9.6*P*(1.28-P)-.37-N;U.visible=V>-.64,U.position.set(d+k*xi(g)-C*Wn(g),V,p+k*Wn(g)+C*xi(g)),U.rotation.set(-Math.atan2(9.6*(1.28-2*P),9),cd/2-g,0,"YXZ")}for(let M=0;M<3;M++){if(M===2?!D:M<2&&D)continue;let U=s[M],P=w*(M===2?.64:1.34)+M*.49,k=34+25*Wn(P*.51)+M*5,C=18*xi(P*.51)-M*7,V=Wn(P)*(M===2?2.7:3.64)-N;V<-.95||(U.position.set(d+k*xi(g)-C*Wn(g),V,p+k*Wn(g)+C*xi(g)),U.rotation.set(-.55*xi(P),cd/2-g+Math.atan2(18*Wn(P*.51),25*xi(P*.51)),0,"YXZ"),U.visible=!0)}return}let b=d-A.x,I=p-A.y;if(coastDistance(A,b,I)<36){let N=b+5*xi(w*.81),D=I+5*Wn(w*.63);coastDistance(A,N,D)>2&&!quay(A,N,D)&&!A.cold&&(a.visible=!0,a.position.set(A.x+N,t(A,N,D),A.y+D));return}if(A.cold)return;let R=y>.47?2:A.wet?1:0,L=w*(R===2?1.28:.71),F=u[R],z=b+10*Wn(L),B=I+7*xi(L*.71);F.position.set(A.x+z,t(A,z,B)+(R===2?11:2.5)+Wn(L*2),A.y+B),F.visible=!0,F.rotation.y=Math.atan2(10*xi(L),-4.97*Wn(L*.71)),F.children[0].rotation.z=.83*Wn(w*(R===1?36:13)),F.children[1].rotation.z=-F.children[0].rotation.z}}function fd(i,e,t,n,s,r,c,o){let{x:l,z:a}=t,f=t.kind==="capital",u=["forest","pine","snow","crystal"].includes(e.type),h=["han","edo"].includes(e.culture),d=["chola","stone","swahili","roma","wind","rus"].includes(e.culture),[p,x,g,m,w]=ui(e),A="#ffbd40",v="#774434",E="#384157",y=(F,z)=>n(l+F,a+z),S=(F,z,B,N,D,M,U)=>i.part("box",F,l+z,B,a+N,D,M,U),T=(F,z,B)=>i.blocks.push([l+F,a+z,B]),_=(F,z,B,N,D,M)=>i.part("cylinder",F,l+z,B,a+N,D,M,D);function b(F,z,B){_(v,F,z+5,B,.28,12),i.tri([l+F,z+11,a+B],[l+F+11,z+9,a+B+2],[l+F,z+5,a+B],"#e43528")}if(t.kind==="port"){c(i,e,l,a,n,s,r),r&&o(i,l,a,n,e);let F=t.shore-a,z=t.sign;S(v,0,1.85,F+26*z,14,1,100);for(let B=-24;B<76;B+=2){let N=F+z*B;if(r&&S(B%4?"#ba814c":"#cf9359",0,2.39,N+1*z,14,.12,1.92),B%12===0)for(let D of[-1,1])_(v,6.8*D,0,N,.73,8),r&&_("#f7d392",6.8*D,3.4,N,.81,.72)}for(let B of[-1,1]){let N=B*24,D=z*86,M=y(N,D);_n(i,e,l+N,M,a+D,-B*Math.PI/2,1.08,r,!1,"shed"),T(N,D,12);for(let U=0;U<4;U++){let P=B*(12+5*(U%2)),k=(101+5*Math.floor(U/2))*z;S("#ce8842",P,y(P,k)+1.8,k,4,4,4),S(v,P,y(P,k)+2,k,4.2,.5,4.2)}b(B*6,4,F+z*72)}return}if(t.kind==="farm"){let F=y(0,-45);if(_n(i,e,l,F,a-45,0,1.36,r,!1,"shed"),T(0,-45,17),e.alien){for(let z of[-39,39])for(let B of[-9,26])_n(i,e,l+z,y(z,B),a+B,-Math.sign(z)*Math.PI/2,.92,r,!1,"shed"),T(z,B,11);return}for(let z of[-1,1]){for(let B=0;B<5;B++){let N=z*(17+B*13);S(u?"#935933":"#ae733f",N,y(N,23)+.08,23,11,.3,96);for(let D=0;D<7;D++){let M=D*14-20,U=y(N,M);if(_(v,N,U+3,M,.85,8),i.part(u?"cone":"ball",u?"#235b49":e.dry?"#71973a":"#5f9c31",l+N,U+8,a+M,5,u?17:5,5),r&&!u)for(let P=-1;P<=1;P++)i.part("ball","#ff7531",l+N+P*2,U+7,a+M+4,.88,.88,.88)}}for(let B of[1,3])S(v,z*44,y(0,75)+B,75,68,.5,.7);for(let B=0;B<=6;B++)S(v,z*(10+B*11),y(0,75)+1.9,75,1,4,1)}return}let I=y(0,0);function O(F,z,B,N){let D=y(F,z);if(_(p,F,D+B/2-2,z,N,B+5),T(F,z,N+.7),_(x,F,D+B,z,N*1.1,3),i.part(d?"round":h?"roof":"cone",g,l+F,D+B+(d?2:N),a+z,N*1.29,N*(d?1.22:2.3),N*1.29),r)for(let M=0;M<8;M++){let U=M*Math.PI/4;i.part("box",E,l+F+Math.sin(U)*N,D+B-7,a+z+Math.cos(U)*N,1.7,6,.75,U)}b(F,D+B+N*(d?1.18:1.88),z)}let R=f?-104:-30,L=f?2.5:1.82;if(_n(i,e,l,y(0,R),a+R,0,L,r,!0),T(0,R,L*10.5),f){for(let F of[-1,1])O(F*43,R,46,11);for(let F of[-1,1]){for(let z of[-24,104]){let B=F*98;c(i,e,l+B,a+z,n,s,r),r&&o(i,l+B,a+z,n,e)}S(p,F*187,I+12,0,8,25,374),S(p,F*100,I+12,187,174,25,8),S(p,F*94,I+12,-187,188,25,8);for(let z=-180;z<=180;z+=8)if(T(F*187,z,6),T(z,-187,6),Math.abs(z)>13&&T(z,187,6),S(x,F*187,I+26,z,9,5,4),F>0)for(let B of[-187,187])S(x,z,I+26,B,4,5,9);for(let z of[-187,187])O(F*187,z,42,13);O(F*22,187,39,12)}if(r)for(let F of[-1,1]){for(let z of[4,21,23])S(x,F*105,I+z,191.1,153,z===21?.64:1.31,.94),S(x,F*191.1,I+z,0,.94,z===21?.64:1.31,362);for(let z=0;z<4;z++){let B=F*(48+z*36);S(x,B,I+10,191,4.7,26,3.5),S(g,B,I+22,191,6,1.38,4.52),S(m,B,I+16,192.95,2.76,9,.46),i.tri([l+B-1.38,I+11.5,a+193.2],[l+B,I+8.44,a+193.2],[l+B+1.38,I+11.5,a+193.2],m);for(let N of[-1,1])i.tri([l+B,I+18,a+193.4],[l+B+N,I+15,a+193.4],[l+B,I+12,a+193.4],N>0?A:w)}}S(m,0,I+24,187,33,14,10),S(A,0,I+25,192,6,7,1)}else for(let F of[-1,1])for(let z=0;z<6;z++){let B=F*26,N=z*12+6;S("#316538",B,y(B,N)+1.6,N,6,3.5,12),i.part("ball","#639642",l+B,y(B,N)+4,a+N,3,4,3)}}var{PI:Wt,sin:ft,cos:on}=Math,Ti=2*Wt,it="#ffbe3f",ei="#fff2a3",an="#121733",Fn="#1d4265",bf="#f32c23",xn="#6a3026",ls="#a1502e",wr="#197d85",lg="#fff1c7";function jt(i,e,t,n,s,r){i.tri(e,t,n,r),i.tri(n,s,e,r)}function za(i,e,t){for(let n=0;n<8;n++){let s=n*Wt/4,r=(c,o)=>e(ft(c)*t*o,on(c)*t*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),ei),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),it)}}function hd(i,e,t){let n=e.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(c,o)=>{if(!i.visible)return;let l=c*(o?8:4);for(let a=0;a<s.count;a++){let f=r[a*3],u=r[a*3+1],h=r[a*3+2],d=t?-f/6:(-.58-h)/3,p=ft(l-6*d)*d;t?s.setXYZ(a,f,u+.24*p,h+.73*p):s.setXYZ(a,f+.38*p,u+.23*p+(o?.7:0)*d,h)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function ud(i,e){let t=new e.Group,n=new e.Group,s=[],r=[],c=[],o=[];t.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let l=new i,a=new i,f=new i,u=new i,h="#ffb888",d="#d36b55",p="#221b38",x="#493254",g="#956080",m="#15244a",w="#147a8c",A="#40dfd3",v="#d51a40",E="#8d183e",y="#ffefd4";function S(D,M,U=10){let P=([k,C,V,W],j)=>[C*ft(j*Ti/U),k,W+V*on(j*Ti/U)];for(let k=1;k<M.length;k++)for(let C=0;C<U;C++){let V=M[k-1],W=M[k];jt(D,P(V,C),P(V,C+1),P(W,C+1),P(W,C),V[4])}}function T(D,M,U,P,k){let C=D.finish();return C.position.set(U,P,k),M.add(C),C}S(l,[[2.43,0,0,0,m],[2.64,.61,.43,0,m],[3,.56,.39,0,Fn],[3.27,.51,.38,0,m],[4.13,.72,.46,0,Fn],[4.48,.79,.39,0,m],[4.6,.31,.27,0,h],[5,.26,.26,0]],12);for(let D of[-1,1]){l.tri([0,3.38,.45],[D*.44,4.49,.4],[0,4.5,.5],y),l.tri([0,3.38,.45],[D*.66,4.11,.3],[D*.44,4.49,.4],w),l.bar(it,[0,3.38,.46],[D*.44,4.49,.41],.034),l.part("round",w,D*.74,4.35,0,.36,.23,.38),l.part("ball",it,D*.74,4.45,.02,.35,.15,.39);for(let W=0;W<3;W++)l.part("ball",it,D*(.18+.09*W),3.49+.2*W,.425,.059,.064,.052);for(let W=-3;W<=3;W++){let j=W*.46,K=(ee,H)=>[D*(.74+.356*on(ee)),4.4-H,.38*ft(ee)];l.tri(K(j-.23,0),K(j+.23,0),K(j,.34+.04*on(W*Wt)),W%2?it:ei)}let M=new i,U=new i,P=new i,k=new i;S(M,[[-1.72,.168,.16,.08,an],[-1.55,.197,.19,.065,m],[-1.26,.19,.202,.034,Fn],[-1.13,.207,.204,.017,m],[-.64,.263,.294,0,m],[-.23,.288,.336,0,an],[.12,.217,.22,0]]),Tu(U,D,an,ls,xn,it),S(U,[[-.64,.218,.22,0,xn],[-.5,.256,.29,-.028,it],[-.455,.27,.3,-.029,xn],[-.322,.286,.29,-.015,an],[-.29,.199,.185,0,m],[.084,.185,.175,0]]),U.part("box",it,D*.196,-1.251,0,.046,.122,.18);for(let W=0;W<4;W++){let j=-.62-.139*W;U.bar(ls,[D*.103,j,.19],[-D*.103,j-.117,.196],.026)}let C=T(M,t,D*.285,3.38,0);C.rotation.z=D*.034,s.push(C),c.push(T(U,C,0,-1.61,.065)),S(P,[[-1.14,.16,.181,0,Fn],[-1.025,.193,.194,0,an],[-.94,.196,.208,0,Fn],[-.89,.23,.23,0,m],[-.54,.211,.216,0,Fn],[-.28,.279,.285,0,m],[0,.25,.25,0,m],[.16,.1,.13,0]]),S(k,[[-1.063,.127,.16,0,xn],[-.824,.123,.153,0,it],[-.793,.14,.165,0,wr],[-.439,.211,.203,0,it],[-.398,.22,.209,0,xn],[-.293,.227,.224,0,m],[-.244,.174,.17,0,Fn],[.097,.183,.172,0]]);for(let W=0;W<3;W++)k.part("ball",ei,D*.18,-.467-.11*W,.042,.04,.046,.045);k.part("round",xn,0,-1.01,0,.146,.203,.194),k.part("ball",it,D*.138,-.989,0,.042,.103,.104);for(let W=0;W<4;W++){let j=.13-.083*W;k.bar(h,[0,-1.102,j],[-D*.056,-1.303+.024*Math.abs(W-1),j+.024],.044)}k.bar(h,[-D*.076,-.953,.126],[-D*.123,-1.114,.191],.069);let V=T(P,n,D*.763,4.332,0);V.rotation.z=D*.113,r.push(V),o.push(T(k,V,0,-1.012,0))}S(l,[[2.79,.65,.48,0,E],[2.96,.662,.5,0,v],[3.15,.6,.48,0,xn],[3.38,.6,.46,0,it],[3.42,.56,.44,0]]),l.part("box",it,.05,3.265,.5,.48,.27,.084),l.part("box",xn,.05,3.265,.56,.31,.132,.06),l.bar(xn,[-.57,4.41,-.39],[.52,3.15,-.41],.105),l.part("box",xn,.55,2.99,-.39,.53,.54,.35,-.36),l.part("box",ls,.55,3.12,-.41,.56,.29,.4,-.36),l.part("ball",it,.61,3.06,-.61,.076,.08,.053),S(l,[[4.27,.49,.51,0,E],[4.47,.74,.62,0,v],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,E],[4.71,.25,.24,0]]),l.part("ball",v,.46,4.57,-.49,.3,.28,.27),l.part("ball",m,-.26,4.48,.59,.26,.245,.13),za(l,(D,M)=>[D-.26,M+4.48,.74],.225);let _=D=>[-.87+.96*D,2.68+1.096*D,-.565-.057*D];for(let[D,M,U,P]of[[0,1,.169,xn],[0,.1,.192,it],[.8,.85,.19,it],[.92,1,.192,it],[1,1.11,.131,y],[1.11,1.16,.132,ei]])l.bar(P,_(D),_(M),U);l.part("ball",v,-.435,3.16,-.725,.111,.109,.05);for(let D=0;D<16;D++){let M=D/15;l.part("ball",D%2?it:ei,.16+.51*M,3.211-.142*ft(Wt*M)+.322*M,.51-.263*M*M,.043,.038,.05)}l.part("round",A,.396,3.106,.48,.061,.116,.065);let b=T(l,n,0,0,0);S(a,[[.03,.08,.1,.36,d],[.17,.36,.36,.29,h],[.41,.638,.568,.16,h],[.8,.765,.702,.07,h],[1.19,.739,.72,.02,h],[1.5,.55,.5,0,p],[1.66,0,0,0]],16),a.part("round",p,0,.964,-.191,.84,.911,.78);let I=(D,M,U=0)=>[D,M,.783-.58*D*D+U];for(let D of[-1,1]){let k=function(C,V,W,j,K,ee){let H=J=>U(C+on(J)*W,V+ft(J)*j,K);for(let J=0;J<14;J++)f.tri(U(C,V,K+.012),H(J*Ti/14),H((J+1)*Ti/14),ee)};a.part("ball",h,D*.716,.61,.047,.15,.215,.15),a.part("ball",it,D*.79,.437,.12,.088,.096,.086),a.part("cliff",A,D*.79,.28,.12,.065,.21,.072);let M=(C,V,W=0)=>I(D*C,V,W),U=(C,V,W=0)=>M(C,V,W+.021),P=(C,V,W=0)=>U(.108+.417*C,.066*C-.035+(V?.145:-.117)*ft(Wt*C)**.68,W);for(let C=0;C<10;C++){let V=C/10,W=(C+1)/10;jt(f,P(V,0),P(W,0),P(W,1),P(V,1),"#fff9eb");let j=K=>{let ee=P(K,1,.083);return ee[1]+=.022+.038*K,ee};jt(f,P(V,1,.082),P(W,1,.082),j(W),j(V),an)}k(.301,.005,.131,.15,.016,an),k(.301,-.009,.111,.117,.032,"#007483"),k(.301,-.051,.097,.067,.048,A),k(.301,.034,.062,.094,.061,an),k(.3-D*.061,.07,.041,.045,.097,"#fffff5"),k(.348,-.063,.021,.02,.087,ei),f.tri(U(.399,.13,.082),U(.472,.067,.08),U(.599,.142,.051),an),f.tri(U(.429,.119,.083),U(.508,.059,.081),U(.557,.179,.049),an),a.tri(M(.101,.969,.014),M(.432,1.065,.013),M(.285,.969,.025),p),a.tri(M(.285,.969,.025),M(.432,1.065,.013),M(.592,1.02,.003),p);for(let C=0;C<3;C++){let V=.38+C*.056;a.tri(M(V,.569,.01),M(V+.029,.616,.011),M(V+.045,.614,.016),"#ec917e")}}a.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],d),a.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let D=0;D<8;D++){let M=(C,V)=>I(.357*C-.174,.365+.063*(2*C-1)**2+.023*C-(1-C)*C*V,-.024),U=D/8,P=(D+1)/8;jt(a,M(U,0),M(P,0),M(P,.302),M(U,.302),"#7f283d");let k=C=>{let V=M(C,.138);return V[2]+=.014,V};a.tri(M(U,0),M(P,0),k((U+P)/2),y)}function O(D,M,U,P,k,C){let[V,W,j]=D,K=[V+(M[0]-V)*.39+P,W+(M[1]-W)*.42,j+(M[2]-j)*.39+k],ee=Y=>[K[0]+Y*U*k/.22,K[1],K[2]-Y*U*P/.22],H=ee(-1),J=ee(1),te=[K[0]+P*.43,K[1],K[2]+k*.43];a.tri(D,H,te,C),a.tri(D,te,J,p),a.tri(H,M,te,p),a.tri(te,M,J,C),a.tri(H,D,J,p),a.tri(H,J,M,p);let fe=Y=>te.map((ae,le)=>ae+(M[le]-ae)*Y+(le===0?P:le===2?k:0)*.046);a.tri(H,fe(.06),fe(.19),g)}for(let D=-5;D<=5;D++){let M=Wt+D*.324;O([.68*ft(M),1.42,.67*on(M)-.13],[1.02*ft(M+.19),.13+.23*on(D*2),1.05*on(M+.19)-.09],.251,.213*ft(M),.213*on(M),D%3?x:g)}for(let[D,M,U]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])O([D,1.61,.51],[M,U,.86-.88*M*M],.191,.05,.226,x);S(a,[[1.37,.92,.85,0,E],[1.64,.918,.86,0,v],[1.75,.89,.847,0,m],[2.05,.808,.741,0,an],[2.16,.04,.04,0]],14);let R=(D,M,U=0)=>{let P=.5+.5*on(3*D),k=.73+M*(.94-.47*P);return[k*ft(D),1.371+U+.585*M*M*P+.117*ft(D),k*on(D)]};for(let D=0;D<30;D++){let M=Ti*D/30,U=Ti*(D+1)/30;for(let P of[.5,1])jt(a,R(M,P-.5),R(U,P-.5),R(U,P),R(M,P),P<1?Fn:an);jt(a,R(M,1),R(U,1),R(U,1,.08),R(M,1,.08),it)}for(let D of[-1,1]){let M=D<0?-1.018:1.209;a.part("round",w,0,1.864,M,.369,.345,.112),za(a,(U,P)=>[U,1.864+P,M+D*.128],.348)}for(let D=0;D<30;D++){let M=D*Ti/30,U=(D+1)*Ti/30;jt(a,R(M,.851,.028),R(U,.851,.028),R(U,.906,.028),R(M,.906,.028),v),D%2===0&&a.tri(R(M,.85,.031),R(U,.85,.031),R((M+U)/2,.72,.031),it)}let L=(D,M)=>[-.69-1.89*D+.206*ft(D*Wt)+M,1.626+3.19*D-1.97*D*D+M*.887,-.476+.273*ft(D*Wt)];for(let D=0;D<16;D++){let M=D/16,U=(D+1)/16;a.bar(ei,L(M,0),L(U,0),.025);for(let P of[-1,1]){let k=.393*P*ft(M*Wt),C=.393*P*ft(U*Wt);jt(a,L(M,0),L(U,0),L(U,C),L(M,D%3?k:k*.39),D>12?y:P<0?w:A),a.tri(L(M,.16*k),L(U,C),L(U,.71*C),P<0?A:y)}}for(let D=0;D<10;D++){let M=(k,C)=>[-.89-1.47*k+.28*ft(Wt*k)+C*.4,1.72+.52*k+.44*ft(Wt*k)+C,-.66-.39*k],U=D/10,P=(D+1)/10;jt(a,M(U,0),M(P,0),M(P,.22*ft(Wt*P)),M(U,.22*ft(Wt*U)),D>7?ei:v),a.tri(M(U,0),M(P,0),M(P,-.14*ft(Wt*P)),it)}for(let D of[-1,1])for(let M=0;M<4;M++){let U=M*.091;O([D*(.578+U),1.369,.463-U],[D*(.622+U),.496-M*.136,.521-U],.136,D*.064,.12,x)}let F=T(a,b,0,4.718,0),z=T(f,F,0,.768,0);F.scale.set(.717,.722,.721);for(let D of[-1,1]){let M=(P,k)=>[D*(.057+P*(.581+.58*k)+k*.17),2.965-k*(1.59-.36*P),-.59-.54*k+P*P*.616];for(let P=0;P<6;P++){let k=P/6,C=(P+1)/6;for(let[V,W,j]of[[0,.69,m],[.69,.889,w],[.889,.942,it],[.942,1,an]])jt(u,M(k,V),M(C,V),M(C,W),M(k,W),j);u.tri(M(k,.69),M(C,.69),M((k+C)/2,.852),A)}let U=(P,k)=>[.46+P*(D===1?2.44:.85),4.558-.82*P+.16*ft(P*7)+k*(1-P*.36)-(D<0?.47*P:0),-.59-P*(D===1?2.4:2.93)];for(let P=0;P<14;P++){let k=P/14,C=(P+1)/14;jt(u,U(k,-.26),U(k,.26),U(C,.26),U(C,-.26),P===12?it:D===1?v:E),jt(u,U(k,.26),U(k,.31),U(C,.31),U(C,.26),P===12?y:"#ff7151")}}let B=(D,M,U=0)=>[-.655+D*.934-M*(1.32-.61*D)+.13*ft(M*Wt),4.547-M*(2.77-.63*D+.162*on(D*6*Wt))-.145*D,-.633-M*(1.61+.22*ft(D*Wt))+.094*on(D*6*Wt)*M-U];for(let D=0;D<18;D++){let M=D/18,U=(D+1)/18,P=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let k=1;k<P.length;k++){let C=P[k-1],V=P[k],W=[m,Fn,w][D%3];jt(u,B(M,C),B(U,C),B(U,V),B(M,V),D===0||D===17?it:k<5?W:k===5?wr:k===6?A:k===7?it:an)}D%3===0&&u.tri(B(M,.865,.018),B(U,.865,.018),B((M+U)/2,.574,.018),ei)}za(u,(D,M)=>B(.49+.71*D,.424-.37*M,.088),.44),hd(n,u,!1);let N=n.userData.tick;return t.userData.tick=(D,M,U)=>{if(!t.visible)return;N(D,M),z.scale.y=1-.972*Math.max(0,1-Math.abs(D%4.38-3.91)*12),F.rotation.y=(M?.036:.164)*ft(D*1.42),F.rotation.z=.039*ft(D*1.32)+(M?.045*s[0].rotation.x:0),F.rotation.x=M?.038*ft(D*9):.047*ft(D*1.84),b.position.y=.029*ft(D*2.55);let P=M?U===void 0?s[0].rotation.x/.69:ft(U):0,k=.69*Math.abs(P),C=Math.min(1,Math.max(0,(k-.28)/.22)),V=1.61*(1-on(k))+1.67*(1-on(.31*k))+.046*k+.19*Math.abs(P)*C;n.position.y=.54-V;for(let W=0;W<2;W++){let j=.69*(W?-P:P);s[W].position.y=3.38-V,c[W].rotation.x=j<0?-j*.69:j*.36,o[W].rotation.x=-.186-(M?.31*Math.max(0,-r[W].rotation.x):.032*ft(D*1.93+W))}},{group:t,legs:s,arms:r}}function dd(i,e){let t=new e.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(f,u,h)=>{let[d,p,x]=s[f];return[u*p*(.62+h*.38),-1.3+h*(x+1.3),d]},c=[xn,ls,xn,ls,it,Fn,Fn,it];for(let f=0;f<s.length;f++){for(let u of[-1,1])if(f){for(let d=0;d<8;d++)jt(n,r(f-1,u,d/8),r(f,u,d/8),r(f,u,(d+1)/8),r(f-1,u,(d+1)/8),c[d]);let h=(d,p)=>{let x=r(d,u,1);return x[1]+=p,x};n.bar(Fn,h(f-1,0),h(f-1,1.02),.127),n.bar(ls,h(f-1,1),h(f,1),.145),n.bar(it,h(f-1,.5),h(f,.5),.053)}if(f)jt(n,r(f-1,-1,1),r(f-1,1,1),r(f,1,1),r(f,-1,1),f%2?"#ce8044":"#b96935");else for(let u=0;u<8;u++)jt(n,r(0,-1,u/8),r(0,1,u/8),r(0,1,(u+1)/8),r(0,-1,(u+1)/8),c[u])}n.part("box",Fn,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",it,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",wr,0,5.93,-6.58,4.02,1.36,3.47);for(let f of[-1,1]){for(let u of[.88,1.71])n.part("box",ei,f*u,4.04,-8.59,.67,1.21,.12),n.part("box",it,f*u,4.03,-8.68,.78,.093,.08),n.part("box",ei,f*2.36,4.05,-7+1.57*(u-1.3),.09,1.14,.84);n.part("box",it,f*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",xn,f*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",f*2.75,6,-7.88,.5,.63,.5),n.part("cone",an,f*2.75,6.57,-7.88,.58,.54,.58),n.bar(it,[0,1.31,-8.75],[f*2.1,2.37,-8.75],.12);for(let u=1;u<6;u++){let[h,d,p]=r(u,f,.75);n.part("round",it,h,d,p,.16,.29,.29),n.part("round",an,h+f*.09,d,p,.14,.2,.2)}}n.part("round",wr,0,2.36,-8.77,.96,.98,.15),za(n,(f,u)=>[f,2.36+u,-8.97],.95),n.bar(ls,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",it,0,5.31,10.76,.83,.94,1.6);for(let f of[-1,1]){n.part("ball",an,f*.67,5.56,11.32,.18,.24,.25);for(let u=0;u<3;u++)n.tri([f*.41,5.5,10.31],[f*(2.94-u*.54),7.3-.47*u,8.56-u*.44],[f*.48,4.79,10.45-u*.4],u%2?it:ei)}n.part("cylinder",xn,0,9.62,0,.25,16.8,.25),n.bar(ls,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let f of[-1,1]){n.bar(xn,[f*5.02,14.41,0],[f*3.28,2.17,-4.56],.068),n.bar(it,[f*5,14.41,0],[0,16.57,0],.071);for(let u=0;u<8;u++){let h=u/8,d=(u+1)/8,p=m=>[f*3.37*m,15.75-m*13.35,4.86*m],x=p(h),g=p(d);n.bar(an,x,g,.061),n.tri(x,g,[x[0]+f*.44,x[1]-.9,x[2]-.99],u%2?it:bf)}}let o=(f,u,h=0)=>[f,u,.36+2.34*ft((u-5.44)*Wt/9)-h];for(let f=0;f<18;f++){let u=5.44+.5*f;for(let[h,d]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let p=f===1||f===16?it:f===0||f===17||h!==-4.21?wr:lg;jt(n,o(h,u),o(d,u),o(d,u+.5),o(h,u+.5),p)}}let l=(f,u)=>o(u*ft(f),9.95+on(f)*u,.112);for(let f=0;f<32;f++){let u=Ti*f/32,h=Ti*(f+1)/32;jt(n,l(u,2.09),l(h,2.09),l(h,2.44),l(u,2.44),bf)}for(let f=0;f<8;f++){let u=f*Wt/4;for(let h of[-1,1]){let d=(g,m)=>o(g*ft(u)+m*on(u),9.95+g*on(u)-m*ft(u),.26),p=f%2?1.99:3.31,x=h<0?Fn:wr;n.tri(d(0,0),d(.79,h*.49),d(.79,0),x),jt(n,d(.79,0),d(.79,h*.49),d(.5*p+.395,h*.245),d(.5*p+.395,0),x),n.tri(d(.5*p+.395,h*.245),d(.5*p+.395,0),d(p,0),x)}}n.part("ball",it,0,17.98,0,.34,.34,.34),t.add(n.finish());let a=new i;for(let f=0;f<10;f++){let u=f/10,h=u+.1,d=(p,x)=>[-6*p,16.63+x*(.95-.32*p)+.16*ft(5*p),0];jt(a,d(u,-1),d(h,-1),d(h,1),d(u,1),f===2?it:bf)}return hd(t,a,!0),t}function Oa(i,e,t,n,s,r,c){let[o,l,a,f,u]=ui(e),h=["arctic","ger","shelter","longhouse","hale"].includes(e.culture),d=[];for(let w of[-1,1])for(let A of[-1,1])d.push([w*24,A*24,A>0?Math.PI:0]),(!h||w===A)&&d.push([w*51,A*(22+4*r()),A>0?Math.PI:0]),!h&&r()>.28&&d.push([w*(22+4*r()),A*51,-w*Math.PI/2]);let p=e.sites.find(w=>w.x===t&&w.z===n&&["port","town"].includes(w.kind)),x=pd(e);if(p)fg(i,e,t,n,s,c,p);else if(x>.42)for(let w of[-1,1])for(let A of[-1,1]){let v=t+w*50,E=n+A*49;(x>.79||w===A)&&roadDistance(e,v,E)>16&&coastDistance(e,v,E)>30&&d.push([w*50,A*49,A>0?Math.PI:0])}let g=(e.style+Math.floor(r()*d.length))%d.length;for(let[w,[A,v,E]]of d.entries()){let y=t+A,S=n+v,T=w===g?1.05:.87+.13*r();_n(i,e,y,s(y,S),S,E,T,c,w===g),i.blocks.push([y,S,T*10.6+.6])}if(!c)return;let m=xr(e)==="giant"?6:0;p?.kind==="town"&&e.alien&&vu(i,e,t,n+45,s),p&&zu(i,e,t,n,s,h);for(let w of[-1,1]){let A=n+w*35,v=s(t,A);for(let y of[-1,1]){let S=t+13*y,T=s(S,A);i.part("cylinder",l,S,T+7+m/2,A,.45,16+m,.45),i.part("ball",u,S,T+15+m,A,.9,1.41,.9),i.part("roof",a,S,T+16.5+m,A,1.72,1.5,1.72),i.blocks.push([S,A,1.25])}if(h||e.alien)continue;let E=(y,S=0)=>[t-13+y*26,v+14+m-7*y*(1-y)-S,A+.18*S];for(let y=0;y<10;y++)i.bar(l,E(y/10),E((y+1)/10),.1),i.tri(E((y+.1)/10),E((y+.9)/10),E((y+.5)/10,2.7),[f,o,u][y%3])}}function pd(i){let e=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),t=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(e?1.28:t?.47:.92)*(.18+.82*n)}function fg(i,e,t,n,s,r,c){let o=c.kind==="town",l=pd(e),a=Math.round((o?32:17)*l),f=[];for(let p of[1,-1])for(let x of[-1,1])f.push([51*p,51*x,x>0?Math.PI:0]);for(let p=0;p<(o?3:2);p++){let x=78+p*26;for(let g of[0,1])for(let m of[-1,1])for(let w of[-1,1])!o&&g===1||f.push(g?[w*24,m*x,w*-Math.PI/2]:[m*x,w*24,w>0?Math.PI:0])}if(o)for(let p of[78,104,130])for(let x of[-1,1])for(let g of[-1,1])f.push([x*p,g*51,g>0?Math.PI:0],[g*51,x*p,-g*Math.PI/2]);let u=0,h=[0,0,0,0],d=new Map;for(let[p,x,g]of f){if(u>=a)break;let m=t+p,w=n+x;if(coastDistance(e,m,w)<32||roadDistance(e,m,w)<17||e.sites.some(S=>S!==c&&Math.hypot(m-S.x,w-S.z)<(S.kind==="capital"?294:180)))continue;let A=s(m,w);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([S,T])=>Math.abs(A-s(m+S,w+T))>2.7))continue;let v=.81+.12*Math.abs(Math.sin(m*71+w));_n(i,e,m,A,w,g,v,r),i.blocks.push([m,w,10.6*v+.6]),u++;let E=Math.abs(p)>Math.abs(x)?p:x,y=(E===p?0:2)+(E>0?1:0);if(h[y]=Math.max(h[y],Math.abs(E)),r&&Math.min(Math.abs(p),Math.abs(x))===51){let S=Math.abs(p)>=Math.abs(x)?0:1,T=S+","+Math.sign(p)+","+Math.sign(x),_=S?x:p;d.set(T,{axis:S,along:_,side:Math.sign(S?p:x)})}}for(let{axis:p,along:x,side:g}of d.values()){let m=(w,A)=>{let v=Math.sign(x)*w,E=g*37.5+A,y=t+(p?E:v),S=n+(p?v:E);return[y,s(y,S)+.17,S]};for(let w=5;w<Math.abs(x);w+=4){let A=m(w,-1.8),v=m(w,1.8),E=m(w+4,1.8),y=m(w+4,-1.8);i.tri(A,v,E,"#ab885f"),i.tri(A,E,y,"#ab885f")}}r&&h.forEach((p,x)=>{let g=(m,w)=>{let A=x%2?m:-m,v=t+(x<2?A:w),E=n+(x<2?w:A);return[v,s(v,E)+.14,E]};for(let m=65;m<p;m+=4){let w=g(m,-5),A=g(m,5),v=g(m+4,5),E=g(m+4,-5),y=["#bc905d","#e2b468","#948b84","#b67542"][e.paving];i.tri(w,A,v,y),i.tri(v,E,w,y)}})}function md(i,e,t,n,s){let r=Math.atan2(t.dx,t.dz),[c,o,l,a,f]=ui(e);for(let u=0;u<t.n;u++)for(let h of[-1,1]){let[d,p]=t.point(36+u*t.step,h*22),x=.78+.12*Math.abs(Math.sin(d+p));if(_n(i,e,d,n(d,p),p,r-h*Math.PI/2,x,s,u===t.n-1&&h===1),i.blocks.push([d,p,10.6*x+.6]),!s)continue;let g=36+u*t.step,m=(y,S)=>{let[T,_]=t.point(g+y,h*S);return[T,n(T,_)+.13,_]},w=m(-2,4),A=m(2,4),v=m(2,16),E=m(-2,16);if(i.tri(w,A,v,"#b79064"),i.tri(w,v,E,"#b79064"),u===0||u===t.n-1){let[y,S,T]=m(-7,8);i.part("cylinder",o,y,S+3,T,.22,6,.22),i.part("ball",f,y,S+6,T,.81,1,.81),i.part("roof",l,y,S+7,T,1,.7,1)}}}function gd(i,e,t,n,s,r,c,o){let{sin:l,cos:a,PI:f,max:u,min:h}=Math,d=2*f,p=s(t,n),x="#f4b23c",g="#ffe985",m="#a05b33",w="#ffeecc",A="#233856",v="#1e8a97",[E,y,S]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][e.style%5]||[A,v,"#f97889"],T=(M,U,P)=>[t+M,p+U,n+P],_=(M,U,P,k,C,V,W,j,K=0)=>i.part(M,U,...T(P,k,C),V,W,j,K),b=(M,U,P)=>i.blocks.push([t+M,n+U,P]),I=(M,U)=>s(t+M,n+U)-p,O=(M,U,P,k,C,V=C,W=C)=>_(c?"round":"ball",M,U,P,k,C,V,W),R=(M,U,P,k=3)=>_("cylinder",M,0,U,0,P,k,P),L=(M,U,P,k,C,V,W,j=0)=>_("box",M,U,P,k,C,V,W,j),F=(M,U,P,k)=>i.bar(M,T(...U),T(...P),k),z=(M,U,P,k)=>i.tri(T(...U),T(...P),T(...k),M);function B(M,U,P,k,C){let V=h(I(U,P)-6,k-3);_("cliff",M,U,(k+V)/2,P,C,k-V,C),b(U,P,C+.9)}function N(M,U,P,k,C=0,V=0,W=0,j=d){let K=c?32:12,ee=c?6:3;function H(J,te){let fe=W+(j-W)*J/K,Y=d*te/ee,ae=P+k*a(Y),le=a(fe)*ae,ve=l(fe)*ae,me=l(Y)*k,we=ve*a(V)-me*l(V),de=ve*l(V)+me*a(V);return[le*a(C)-de*l(C),U+we,le*l(C)+de*a(C)]}for(let J=0;J<K;J++)for(let te=0;te<ee;te++){let fe=H(J,te),Y=H(J+1,te+1);z(M,fe,H(J,te+1),Y),z(M,fe,Y,H(J+1,te))}}function D(M,U,P,k,C,V,W){z(V,M,U,C),z(V,U,k,C),z(W,M,C,P),z(W,C,k,P)}switch(o){case"orrery":{B(E,0,0,25,19),R(x,24,20),R(v,29,14,7),O(g,0,82,0,18);for(let M=0;M<3;M++){let U=30+11*M,P=.5*M+.07*e.style,k=M===1?-.8:.39+M*.42;if(N(M===1?y:x,82,U,1.8,P,k),O(M===2?S:y,U*a(P),82,U*l(P),5+M),c){O(w,-U*a(P),82,-U*l(P),3);for(let C=0;C<12;C++){let V=C*d/12;_("ball",M===0?g:x,a(V)*U*a(P)-l(V)*U*l(k)*l(P),82+l(V)*U*a(k),a(V)*U*l(P)+l(V)*U*l(k)*a(P),2,2,2)}}}if(c)for(let M=0;M<8;M++){let U=a(M*f/4)*46,P=l(M*f/4)*46;B(E,U,P,18,4),_("cone",x,U,24,P,5,14,5),O(g,U,32,P,1.8)}break}case"fossil":{for(let M=0;M<8;M++){let U=-49+13*M,P=l(M*.65)*7,k=.68+.44*l(M*.45),C=I(P,U);O(w,P,C+36*k,U,5*k,5*k,10);for(let V of[-1,1]){let W=P+22*V*k,j=I(W,U);b(W,U,3.1);let K=[W,j-3,U],ee=[P+V*28*k,C+21*k,U],H=[P,C+36*k,U];c?(F("#e9cd9d",K,ee,2.65*k),F(w,ee,H,3.3*k),_("ball",w,...ee,4*k,4*k,4*k),_("cone",w,P+4*V,C+42*k,U,3,15*k,3)):(z(w,K,ee,[W-5*V,C+19*k,U+3]),z(w,ee,H,[W-5*V,C+19*k,U+3]))}}O(w,-5,25,52,20,19,17),O("#dbb980",-5,16,64,11,9,13),b(-5,55,17);for(let M of[-1,1])if(O(A,-5+M*10,26,64,6,7,6),F(w,[-5+11*M,35,49],[-5+19*M,62,29],4.5),c)for(let U=0;U<5;U++)_("cone",w,-5+9*M,10,52+U*4,2,9,2);break}case"falls":{let M=["#445c74","#617f83","#526573"];for(let U=-3;U<=3;U++){let P=U*17,k=-30+U*U*3,C=108-U*U*8+l(U*4)*10;if(B(M[(U+3)%3],P,k,C,19),_("cliff","#69af47",P,C,k,16,5,15),c)for(let V=0;V<7;V++){let W=V*d/7,j=P+12*a(W),K=k+12*l(W);_("ball",V%2?"#408146":"#91c940",j,C+3,K,6,6,6),U&&F("#377c4a",[j,C,K],[j+2,C-23*r(),K+5],1)}}for(let[U,P,k]of[[109,-14,8],[69,-1,15],[34,10,20]]){let C=U>90?68:U>40?33:2;if(C>2&&(L("#416273",0,C/2,P-4,k*2+11,C,28),b(0,P,15)),L("#4bbad8",0,(U+C)/2,P,k*2,U-C,6),c)for(let V=-5;V<=5;V++){let W=V*k*.2;L(V%2?"#85ecfa":"#b9fbff",W,(U+C)/2,P+3.2,.5+r(),U-C,.8),_("ball","#e4ffff",W,C+1,P+5,4,r()*6+1,5)}}_("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let M of[-1,1])if(B(E,18*M,0,28,11),F(x,[M*18,21,0],[M*48,81,0],6),F(g,[M*48,81,0],[M*30,108,0],5),O(y,M*30,108,0,8),c)for(let U=1;U<7;U++){let P=35+U*7,k=M*(25+U*3.5);D([k,P,0],[k+10*M,P+14,1],[k+7*M,P,0],[k+18*M,P+20,0],[k+9*M,P+6,3],w,S)}if(L(m,0,86,0,88,5,6),L(x,0,22,0,47,10,11),c)for(let M=-8;M<=8;M++){let U=M*4;F(g,[U,22+u(0,Math.abs(U)-17)*2,0],[U,89,0],.44),_("ball",y,U,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let M=o==="icegate",U=M?"#70bfdc":"#cea279",P=M?"#d5ffff":"#f9dca1";N(U,40,39,7,0,0,0,f),N(P,40,45,2,0,0,0,f);for(let k of[-1,1])if(B(U,39*k,0,43,10),L(P,39*k,40,0,22,5,23),B(U,58*k,-14,60,8),_("cone",P,58*k,77,-14,9,35,9),c)for(let C=0;C<7;C++){let V=k*(24+C*5),W=15+C*3,j=I(V,W)+8+r()*37;B(U,V,W,j,4),_(M?"cone":"box",P,V,j+2,W,7,M?25:5,7),M||_("ball","#699755",V,j+6,W,5,2,5)}if(M){N("#affaff",49,16,1.6);for(let k=0;k<6;k++)F(w,[0,49,0],[a(k*f/3)*19,49+l(k*f/3)*19,0],1.4)}else if(O(g,0,80,0,10),N(x,80,15,2),c)for(let k=0;k<11;k++){let C=k*f/10;F(x,[a(C)*16,80+l(C)*16,0],[a(C)*28,80+l(C)*28,0],1.6)}break}case"orchid":case"lotus":{let M=o==="orchid",U=M?88:24;B("#317953",0,0,U,M?7:13);for(let P=0;P<18;P++){let k=P*2.4,C=P%3,V=63-C*15,W=U-16+C*9,j=(K,ee,H)=>[K*a(k+H),ee,K*l(k+H)];if(D([0,W,0],j(V*.66,W+10,-.48),j(V*.66,W+10,.48),j(V,W+18+C*11,0),j(V*.64,W+3,0),C===0?"#429b69":S,C===0?"#207052":C===1?"#d24b86":w),c&&C!==0){let K=j(12+r()*9,U+20+r()*14,0);F(x,[0,U,0],K,.82),O(g,...K,2.6)}if(M&&C===0){let K=j(45,W+10,0),ee=j(45,W-23,0);F("#68a558",K,ee,.9),O(y,...ee,4,8,4)}}O(x,0,U+5,0,15,12,15),O(g,0,U+23,0,9,14,9);break}case"windmill":{B(w,0,0,72,21),R(E,71,21),_("cone",y,0,84,0,22,28,22),R(x,46,23,4),O(x,0,99,0,3),O(m,0,62,22,6);let M=i.rotor=new i.constructor;for(let U=0;U<4;U++){let P=U*f/2+.4+e.style*.22,k=(C,V)=>[C*a(P)-V*l(P),C*l(P)+V*a(P),0];M.bar(m,k(1,0),k(52,0),1.6);for(let C=0;C<6;C++){let V=10+7*C,W=C===4?S:w;M.tri(k(V,0),k(V+7,0),k(V,12),W),M.tri(k(V+7,0),k(V+7,12),k(V,12),W),c&&M.bar(x,k(V,0),k(V,12),.4)}}if(c)for(let U=0;U<16;U++){let P=U*f/8;L(E,l(P)*18,56,a(P)*18,4,7,1,P),L(g,l(P)*18.6,56,a(P)*18.6,2,5,1,P),_("cylinder",m,l(P)*22,49,a(P)*22,.52,6,.52)}break}case"forge":{B("#582c3a",0,0,32,28),R("#fa5825",32,29),L(A,0,42,0,61,18,29),L("#713944",0,51,0,65,3,32);for(let M of[-1,1])z(A,[30*M,35,15],[30*M,52,15],[54*M,52,0]),z(A,[30*M,35,-15],[30*M,52,-15],[54*M,52,0]),z("#fb8447",[30*M,52,15],[30*M,52,-15],[54*M,52,0]),B("#532b3e",M*43,-22,68,11),_("cone","#ff6c24",43*M,83,-22,8,38,8);if(L("#441c36",0,71,0,26,28,27),L(x,0,72,0,28,9,29),F(m,[0,77,0],[45,119,0],5),O(x,45,119,0,7),c)for(let M=0;M<42;M++){let U=r()*d,P=23+r()*32;_("ball",M%2?g:"#ff6827",a(U)*P,30+r()*47,l(U)*P,1.5,2.4,1.5)}break}case"nautilus":{B("#ed8564",0,0,27,21);let M=c?56:19;for(let U=0;U<M;U++){let P=U/M,k=-P*2.22*d,C=6+42*P*P,V=6+19*P,W=a(k)*C,j=54+l(k)*C;O(U%2?w:S,W,j,0,V,V,V*1.19),c&&U%4===0&&F(x,[W,j,0],[W+a(k)*V*1.4,j+l(k)*V*1.4,0],2)}if(O("#dcffff",0,54,14,10),c)for(let U=0;U<14;U++){let P=U*d/14,k=a(P)*43,C=l(P)*31;O(U%2?y:"#ffa080",k,I(k,C)+1,C,6,6+r()*11,5)}break}case"kites":{for(let M=-1;M<=1;M++){let U=M*19,P=M*33,k=115-M*M*37+M*7,C=M===0?S:M===1?y:v;B(m,U-21,P,k,2.6),O(x,U-21,k,P,4),O(C,U+9,k-8,P,24,11,10);for(let V of[-1,1])if(z(C,[U+20,k-8,P],[U+49,k-8+V*18,P],[U+39,k-8,P+3]),z(x,[U+6,k-8,P+V*7],[U+18,k-11,P+V*6],[U+24,k-16,P+V*18]),O(w,U-4,k-6,P+V*8,4),O(A,U-5,k-6,P+V*10,2.5),c)for(let W=0;W<5;W++)F(W%2?w:x,[U+7+W*4,k-2,P+V*6],[U+4+W*4,k-9,P+V*9],1);c&&F(x,[U-21,k,P],[U-14,k-8,P],.7)}break}case"hourglass":{B(E,0,0,12,33),R(x,13,36),R(E,100,36,7),R(x,96,36);let M=c?30:10;for(let U=0;U<M;U++){let P=U*d/M,k=(U+1)*d/M;z(U%2?"#ffbe53":g,[0,51,0],[a(P)*26,94,l(P)*26],[a(k)*26,94,l(k)*26]),c&&_("ball",x,a(P)*32,104,l(P)*32,2,4,2)}_("cone",x,0,27,0,27,30,27),F(g,[0,37,0],[0,56,0],1.5);for(let U=0;U<6;U++){let P=U*d/6;F(m,[a(P)*31,12,l(P)*31],[a(P)*31,102,l(P)*31],3.5),O(y,a(P)*31,108,l(P)*31,5)}_("cone",E,0,110,0,25,15,25),O(g,0,120,0,5);break}case"moth":{B(E,0,0,44,9),O(A,0,62,0,7,29,7),O(x,0,87,0,9);for(let M of[-1,1]){F(x,[0,85,0],[M*16,109,0],1.3),O(g,M*16,109,0,3);for(let U of[-1,1]){let P=(C,V,W)=>[M*C,66+U*V,W],k=51+17*U;if(D(P(0,0,0),P(25,55,-5),P(k,6,-7),P(k,49,-15),P(k*.66,20,9),E,y),D(P(8,5,2),P(27,43,1),P(k-8,10,0),P(k-3,41,-10),P(k*.66,20,11),S,x),O(E,...P(k*.66,20,12),9,10,4),O(y,...P(k*.66,20,15),6,7,3),c)for(let C=0;C<6;C++)_("ball",g,...P(k*C/8,7*C,-1),2,2,2)}}break}}}var{sin:pe,cos:Se,sqrt:Cf,hypot:Ei,atan2:N5,pow:xd,abs:Ye,max:Xt,min:qn,PI:ln}=Math,qt=2*ln,ii=(...i)=>new Q(...i),Sn=i=>new Ee(i),hg={box:new Es,ball:new Zr(1,0),round:new Zr(1,1),cylinder:new Bi(1,1,1,10),cone:new Yr(1,1,9),roof:new Yr(1,1,4,1,!1,ln/4),cliff:new Bi(.79,1,1,8)},Er=new jr({vertexColors:!0,flatShading:!0,side:In}),Sr=Er.clone();Sr.flatShading=!1;var fo={value:0},lo={value:ii(0,-1e4,0)},us=Er.clone(),Ga={value:ii()};us.onBeforeCompile=i=>{i.uniforms.guard=lo,i.uniforms.focus=Ga,i.uniforms.brushMap=Ar,i.uniforms.clock=fo,i.vertexShader=`varying vec3 surface;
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
 `)};function ug(){let e=new Uint8Array(262144),t=rand(854),n=Float32Array.from({length:256*256},()=>t());for(let r=0;r<256;r++)for(let c=0;c<256;c++){let o=4*(r*256+c);for(let l=0;l<4;l++){let a=8<<l,f=c*a/256,u=r*a/256,h=Math.floor(f),d=Math.floor(u),p=(A,v)=>n[(A+a)%a+(v+a)%a*256+l*64],x=f-h,g=u-d,m=x*x*(3-2*x),w=g*g*(3-2*g);e[o+l]=255*((1-w)*((1-m)*p(h,d)+m*p(h+1,d))+w*((1-m)*p(h,d+1)+m*p(h+1,d+1)))}}let s=new lr(e,256,256);return s.magFilter=Dn,s.minFilter=Bn,s.wrapS=s.wrapT=jn,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var Ar=ug(),Rf=Er.clone();Rf.onBeforeCompile=i=>{us.onBeforeCompile(i),i.uniforms.grain=Ar,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var Pf=new lr(new Uint8Array(4),1,1);Pf.needsUpdate=!0;Sr.onBeforeCompile=function(i){i.uniforms.grain=Ar,i.uniforms.routes={value:this.userData.routes||Pf},i.uniforms.cell={value:this.userData.cell||new Je},i.uniforms.clock=fo,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var Tr=Qe?Zu({watch:lo,focus:Ga,wind:fo,grain:Ar,blankRoad:Pf}):null;Qe&&(us.onBeforeCompile=Tr.built(),Rf.onBeforeCompile=Tr.cliffs,Sr.onBeforeCompile=Tr.land);var Qt=new Zt,dg=ii(0,1,0),ka=ii(),Mf=new Map;function cn(i){return i.isColor?i:(Mf.has(i)||Mf.set(i,Sn(i)),Mf.get(i))}var Tn=class{constructor(){this.p=[],this.c=[],this.m=[]}push(e,t,n,s){this.p.push(e,t,n),this.c.push(s.r,s.g,s.b),Qe&&this.m.push(s.mat??Lu(s))}tri(e,t,n,s){let r=cn(s);for(let c of[e,t,n])this.push(...c,r)}part(e,t,n,s,r,c,o,l,a=0){let f=hg[e],u=f.index,h=f.attributes.position,d=cn(t);Qt.position.set(n,s,r),Qt.scale.set(c,o,l),typeof a=="number"?Qt.rotation.set(0,a,0):Qt.quaternion.copy(a),Qt.updateMatrix();let p=u?u.count:h.count;for(let x=0;x<p;x++)ka.fromBufferAttribute(h,u?u.getX(x):x).applyMatrix4(Qt.matrix),this.push(ka.x,ka.y,ka.z,d)}bar(e,t,n,s){let r=ii(...n).sub(ii(...t)),c=r.length();this.part("cylinder",e,(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2,s,c,s,new Tt().setFromUnitVectors(dg,r.normalize()))}finish(e=Er){let t=new Lt;t.setAttribute("position",new ht(this.p,3)),t.setAttribute("color",new ht(this.c,3)),Qe&&t.setAttribute("mat",new ht(this.m,1)),this.sprays&&(Qe||t.setAttribute("leafOffset",new Bt(Xu(this),4)),t.setAttribute("uv",new Bt(Wu(this),2)),e=mf(e)),t.computeVertexNormals();let n=new bt(t,e);return n.castShadow=n.receiveShadow=!0,n}},Ef=class extends jr{onBeforeCompile(e){e.fragmentShader=e.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eyeDir=normalize(vViewPosition);
   float grazing=1.-abs(dot(normal,eyeDir));
   float upLight=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
   vec3 sheen=mix(vec3(.54,.77,1.),vec3(1.,.87,.59),upLight);
   outgoingLight+=sheen*grazing*grazing*(.08+.32*upLight)*(reflectedLight.indirectDiffuse+.35*reflectedLight.directDiffuse);
   #include <opaque_fragment>`)}},bd=new Ef({vertexColors:!0,side:In}),Xn=class extends Tn{finish(e=bd){let t=super.finish(e),n=t.geometry,s=n.attributes.position.array,r=n.attributes.normal.array,c=f=>Math.imul(Math.round(s[f]*5e3),73856093)^Math.imul(Math.round(s[f+1]*5e3),19349663)^Math.imul(Math.round(s[f+2]*5e3),83492791),o=new Int32Array(s.length/3),l=new Map,a=r.slice();for(let f=0;f<s.length;f+=3){let u=c(f);o[f/3]=l.get(u)??-1,l.set(u,f)}for(let f=0;f<r.length;f+=3){let u=0,h=0,d=0;for(let x=l.get(c(f));x>=0;x=o[x/3])Ye(s[f]-s[x])+Ye(s[f+1]-s[x+1])+Ye(s[f+2]-s[x+2])>5e-4||a[f]*a[x]+a[f+1]*a[x+1]+a[f+2]*a[x+2]<.54||(u+=a[x],h+=a[x+1],d+=a[x+2]);let p=1/(Cf(u*u+h*h+d*d)||1);r[f]=u*p,r[f+1]=h*p,r[f+2]=d*p}return t}},et=i=>(i=Xt(0,qn(1,i)),i*i*(3-2*i)),Va=384,ti=12;function wf(i,e,t){let n=i.id*.932,s=e*.0046+n,r=t*.0041-n,c=pe(1.4*s+pe(r*1.7))*Se(r-.7*pe(s)),o=pe(s*.47+r*.51)+Se(r*.68-s*.22)+c*.7,l=pe(.014*e+n)*Se(t*.012)+.5*Se(e*.022-t*.018),a=pe(.008*e+.003*t+n)+pe(t*.009+n),f=et((o+.3)*.49),u=et((Ei(e,t)-120)/410),h;switch(i.relief){case"grassland":h=27+20*pe(s*.69)+14*Se(r*.98)+9*c;break;case"estuary":h=8+11*f+4*a;break;case"badlands":h=164*et((o-.3)*2.2)+57*et((o-1.1)*3)+34*c;break;case"glacier":h=64*f+93*et((Ye(pe(s*.54+r*.26))-.5)*3);break;case"ravine":h=142*et(Ye(pe(.55*s+.25*pe(r)))*1.5)+26*c;break;case"kopjes":h=21*f+144*et((o-1.32)*2.7);break;case"cordillera":h=64*f+45*(et(o+1.2)+et(o+.2)+et(o-.8))+86*Ye(a);break;case"limestone":h=90*f+40*et((a-.4)*1.7);break;case"alpine":h=(i.type==="ridge"?640:360)*f*f+68*Ye(a);break;case"karst":h=240*et((o-.94)*1.9)+60*f+46*c;break;case"table":h=125*et((o+.58)*2.1)+98*et((o-1.12)*1.6);break;case"crater":h=260*xd(Xt(0,1-Ye(Ei(e/i.w,t/i.h)-.36+.045*c)*5.7),2)+52*f;break;case"terrace":h=43*(et(o*2+2.3)+et(o*2+.3)+et(o*2-1.7))+21*c;break;case"lagoon":h=30*f+80*et(o-1.12);break;case"dunes":h=31*(1+pe(r*2.8+pe(2*s)))+86*f;break;default:h=130*f+42*c}let d=Qn(i,e,t),p=Ye(pe(s*1.63+c+.4*a));return h+=d.dark*(58*p*p-17+14*l)+d.red*92*xd(p,6)+d.magic*(32+29*c+18*a),i.alien&&(h*=i.alien==="stone"||i.alien==="skaari"?.54:.77),21+Xt(0,h+12)*u+5*l+(i.type==="sky"?i.alien?190:305:0)}function If(i,e,t,n){if(n<0)return Xt(-6,n*.16);let s=qn(i.type==="sky"?535:305,qn(i.w,i.h)*.59),r=wf(i,e,t),c=0,o=0;for(let a of i.districts){if(Ye(a.x-e)>324||Ye(a.z-t)>324)continue;if(a.kind==="ward"){let h=e-a.x,d=t-a.z,p=Math.max(Math.abs(h*a.dz-d*a.dx),Math.abs(h*a.dx+d*a.dz)-a.end/2);if(p<145){a.level??=wf(i,a.x,a.z);let x=et((145-p)/86);c*=et((p-59)/50),r+=(a.level-r)*x}continue}let f=a.kind==="capital"?Xt(Ye(a.x-e),Ye(a.z-t)):Ei(a.x-e,a.z-t);if(a.kind==="port"){if(f<145)return qn(5,n*.1)+r*et((f-130)/194)*et((n-42)/305);r*=et((f-130)/194);continue}if(f>=324)continue;a.level===void 0&&(a.level=wf(i,a.x,a.z));let u=a.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(et((t-a.z-32)/10)-et((a.z-t-32)/10)):0;if(a.kind==="town"||a.kind==="farm"||a.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let h=Ye(e-a.x),d=Ye(t-a.z),p=a.kind==="center",x=qn(i.w,i.h)<900,g=p?Xt(h-(i.type==="canal"?185:160),d-191):a.kind==="farm"?Xt(h,d)-96:Xt(Xt(h,d)-(x?76:150),qn(h,d)-73),m=et(1-g/(x?44:87))*et((n-8)/62);m>c&&(a.bench??=a.level*et((coastDistance(i,a.x,a.z)-42)/s),c=m,o=a.bench+u)}if(i.type==="sky"&&["harp","kites","falls"].includes(a.kind)){let h=Xt(Ye(e-a.x)-73,Ye(t-a.z-54)-127),d=et(1-h/92)*et((n-8)/94);d>c&&(a.bench??=a.level*et((coastDistance(i,a.x,a.z)-42)/s),c=d,o=a.bench)}r+=(a.level+u-r)*et((324-f)/(a.kind==="capital"?110:155))}let l=r*et((n-42)/s);return qn(5,n*.126)+l+(o-l)*c}function en(i,e,t,n){let s=Math.floor(e/ti)*ti,r=Math.floor(t/ti)*ti,c=(e-s)/ti,o=(t-r)/ti,l=(h,d)=>If(i,h,d,coastDistance(i,h,d)),a=l(s,r),f=l(s+ti,r+ti),u=c>o?l(s+ti,r):l(s,r+ti);return n&&(n[0]=(c>o?u-a:f-u)/ti,n[1]=(c>o?f-u:u-a)/ti),Xt(.08,a*(1-Xt(c,o))+f*qn(c,o)+Ye(c-o)*u)}function Ba(i,e,t){if(!i)return 0;if(quay(i,e-i.x,t-i.y))return 2.45;let n=en(i,e-i.x,t-i.y);if(i.type==="ridge")for(let s of pg)s!==i&&Ye(e-s.x)<1.25*s.w&&Ye(t-s.y)<1.25*s.h&&coastDistance(s,e-s.x,t-s.y)>=0&&(n=Xt(n,en(s,e-s.x,t-s.y)));return n}var pg=worlds.filter(i=>i.type==="ridge"),mg={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function gg(i,e,t,n){let s=n?32:8,r=s+1,c=Va/s,o=e*Va,l=t*Va,a=[],f=[],u=[],h=[],[d,p,x]=mg[i.biome].map(cn),g=cn(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),m=new Ee,w=-10;for(let y=0;y<=s;y++)for(let S=0;S<=s;S++){let T=o+S*c,_=l+y*c,b=coastDistance(i,T,_),I=If(i,T,_,b);w=Xt(w,I);let O=.5+.27*pe(T*.013+i.id)*Se(_*.011)+.19*pe(T*.024-_*.018);m.copy(d).lerp(p,O).lerp(x,et((I-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&m.lerp(cn("#e8faff"),et((I-322)/84));let R=Qn(i,T,_);if(m.lerp(R.stone,R.power*(.24+.23*O)).multiplyScalar(1-.67*R.dark),R.red>.01&&m.lerp(R.glow,.3*R.red*et((pe(T*.031+pe(.019*_)+_*.023)-.88)*9)),m.lerp(g,1-et((b-32)/41)),a.push(T,I,_),f.push(m.r,m.g,m.b),u.push(b,i.paving+(Qe?Wa(i)?8:Df(i)?16:0:0)),S&&y){let L=S+y*r;h.push(L-r-1,L-1,L,L,L-r,L-r-1)}}if(w<=0)return null;for(let y=0;y<s;y++)for(let[S,T]of[[y,1],[y*r,r],[s*r+y,1],[y*r+s,r]]){let _=a.length/3;for(let b of[S,S+T])a.push(a[3*b],a[3*b+1]-110,a[3*b+2]),f.push(...f.slice(b*3,b*3+3)),u.push(u[b*2],u[b*2+1]);h.push(S,S+T,_,_,_+1,S+T)}let A=new Lt;for(let[y,S,T]of[["position",a,3],["color",f,3],["uv",u,2]])A.setAttribute(y,new ht(S,T));A.setIndex(h),A.computeVertexNormals();let v=Sr;if(i.roads.length&&roadDistance(i,o+192,l+192)<281){let y=document.createElement("canvas");y.width=y.height=n?384:96;let S=y.getContext("2d");S.scale(y.width/384,y.width/384),S.translate(-o,-l),S.lineWidth=11,S.strokeStyle="white",drawRoutes(S,i),v=Sr.clone(),v.onBeforeCompile=Sr.onBeforeCompile;let T=new os(y);T.flipY=!1,v.userData={routes:T,cell:new Je(o,l)}}let E=new bt(A,v);return E.receiveShadow=n,E}function Md(i,e,t,n,s,r){let c=e+2*s,o=t+14*s;Qe?(i.bar("#854728",[e,t-1,n],[e-.3*s,t+6*s,n],.78*s),i.bar("#a76735",[e-.3*s,t+6*s,n],[c,o,n],.61*s)):ni(i,"#974625",[[e,t-1,n],[e-.48*s,t+s,n],[e-.7*s,t+5*s,n],[e+.2*s,t+9*s,n],[c,o,n]],[1.53*s,1.04*s,.74*s,.62*s,.48*s],7);for(let l=0;l<10;l++){let a=l*2.4,f=(7+r()*5)*s,u=(l%2?1:3.6)*s,h=[c+Se(a)*f*.54,o+u,n+pe(a)*f*.54],d=[c+Se(a)*f,o+u-3.8*s,n+pe(a)*f];for(let p of[-1,1]){let x=[h[0]-pe(a)*p*1.7*s,h[1]-1.3*s,h[2]+Se(a)*p*1.7*s],g=p>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([c,o,n],h,x,g),i.tri(x,h,d,g);for(let m=1;m<8;m++){let w=m/8,A=p*s*(1.2+1.45*pe(w*ln)),v=(E,y,S)=>[c+Se(a)*E*f-pe(a)*y,o+u*pe(E*ln)-S*s+E*(u-3.8*s),n+pe(a)*E*f+Se(a)*y];i.tri(v(w-.09,0,0),v(w+.09,0,0),v(w+.16,A,2+pe(m)*.5),g)}}}for(let l=0;l<3;l++)i.part("ball","#904027",c+Se(l*2)*s,o-s,n+pe(l*2)*s,s,s,s)}function Sf(i,e,t,n,s,r){let[c,,o,l]=ui(e);i.blocks.push([t,s,7*r+1]);let a=(f,u,h,d,p,x,g,m)=>i.part(f,u,t+h*r,n+d*r,s+p*r,x*r,g*r,m*r);for(let f=0;f<5;f++)a("cylinder",f%2?l:c,0,3+f*7,0,7-f*.6,7.1,7-f*.6);a("cylinder","#253847",0,35,0,7,2,7),a("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let f=0;f<qt;f+=ln/4)a("cylinder","#283549",4*Se(f),39,4*pe(f),.28,7,.28);a("cone",o,0,46,0,6.7,7,6.7),a("cylinder","#614027",0,51,0,.23,8,.23),i.tri([t,n+55*r,s],[t+11*r,n+53*r,s],[t,n+50*r,s],"#f43822");for(let f=0;f<3;f++)a("box","#244055",0,3+f*14,6.9-f*1.18,2,4,1)}function xg(i,e,t,n,s,r){switch(e.type){case"town":case"palm":Sf(i,e,t,n,s,e.id===0?1.28:1);break;case"canal":i.blocks.push([t,s,49]);for(let c=0;c<4;c++){let o=48-c*10,l=n+c*12;i.part("cylinder","#e6b572",t,l+4,s,o,13,o),i.part("cylinder","#fff2cd",t,l+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",t,l+11,s,o,.6,o);for(let a=0;a<qt;a+=ln/4)i.bar("#51cfee",[t+Se(a)*o,l+11,s+pe(a)*o],[t+Se(a)*(o+6),l-2,s+pe(a)*(o+6)],2.8)}for(let c=0;c<3;c++){let o=48-c*10;for(let l=0;l<qt;l+=ln/16){let a=t+pe(l+.1)*o,f=s+Se(l+.1)*o;i.part("cylinder","#d08a55",a,n+c*12+4,f,1.15,10,1.15),i.part("ball","#ffeea3",a,n+c*12+10,f,1.6,1.5,1.6)}}for(let c=ln/8;c<qt;c+=ln/4){let o=t+pe(c)*51,l=s+Se(c)*51;i.part("cylinder","#ffdfad",o,n+5,l,5,21,5),i.part("cylinder","#7a4b36",o,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,l,6,10,6),i.part("ball","#ffcd49",o,n+25,l,1,1,1)}Sf(i,e,t,n+47,s,.74);break;case"volcano":{i.blocks.push([t,s,76]);let c=[];for(let o=0;o<7;o++){let l=[];for(let a=0;a<36;a++){let f=a*qt/36+.039*pe(a+o),u=[76,58,41,31,24,15,0][o]*(1+.083*Se(f*7)+.076*pe(f*5+o*.61));l.push([t+pe(f)*u,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+Se(f)*u])}c.push(l)}for(let o=1;o<7;o++)for(let l=0;l<36;l++){let a=(l+1)%36,f=c[o-1][l],u=c[o-1][a],h=c[o][a],d=c[o][l],p=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(f,u,d,p),o<6&&i.tri(u,h,d,p),o<5&&l%9===3){let x=(g,m,w)=>[g[0]+(m[0]-g[0])*w,g[1]+.85,g[2]+(m[2]-g[2])*w];i.bar("#fc531f",x(f,u,.5),x(d,h,.5),.92),i.bar("#ffb938",x(f,u,.5),x(d,h,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",t+o*o*.68,n+87+8*o,s+pe(o)*7,8+o,10+o,9+o);break}case"pine":Sf(i,e,t,n,s,1.18);break;case"snow":case"ridge":{let c=e.type==="snow";for(let o=0;o<6;o++){let l=t+(o?Se(o*2)*48:0),a=s+(o?pe(o*2)*42:0),f=o?32+r()*61:117;i.blocks.push([l,a,24]),i.part("cliff",c?"#7694ae":"#954438",l,n+f*.42-12,a,23,f+27,23,o),i.part("cliff",c?"#e2ffff":"#dc7741",l,n+f*.92,a,19,9,19,o),!o&&c&&_n(i,e,l,n+f*.92+5,a,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([t,s,11]);let c=e.name==="Tanglewood",o=e.name==="Giantfoot",l=e.name==="Lost Orchard",a=c?"#372238":o?"#683929":"#654032",f=c?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],u=["clump:"+(c?"aspen":l?"blossom":o?"pine":"oak"),c?"#e8a58a":l?"#ffd9d2":o?"#c6dcd4":"#d3e2bd"],h=(m,w,A,v,E)=>Qe?(i.photo??=[]).push([u[0],...m,[w/25,A/19,v/25],E,u[1]]):ps(i,f,...m,w,A,v,E,!0,l),d=[t,n-5,s],p=[t-3,n+34,s+1],x=[t+5,n+54,s-2];i.bar(a,d,p,9),i.bar(a,p,x,6);for(let m=0;m<10;m++){let w=m*2.4+e.id,A=Se(w),v=pe(w),E=o?35-m*2:32+6*pe(m*7),y=c?48+pe(m)*15:o?44+m*6:55+m*3,S=[t+A*13,n+6,s+v*13],T=[t+A*E*.64,n+y-15,s+v*E*.64],_=[t+A*E,n+y,s+v*E];if(i.bar(a,[t,n+19,s],S,4),i.bar(a,S,[t+A*30,n-6,s+v*30],2.5),i.bar(a,m<4?p:x,T,3.7),i.bar(a,T,_,2.4),h(_,25,o?10:16,23,w),c||!o&&m%2===0){let b=[_[0]+v*9,_[1]-22-m,_[2]-A*9];i.bar(a,_,b,.44),i.part("round",c?"#ff6d39":"#fff490",...b,1.3,3,1.3)}}let g=[t-6,n+(o?109:c?71:91),s];i.bar(a,x,g,4),h(g,o?15:32,19,28,e.id);break}default:_n(i,e,t,n,s,0,3.4,!0,!0),i.blocks.push([t,s,36])}}function vg(i,e,t,n,s,r,c){if(Qe){for(let h=0;h<253;h++)r();(i.photo??=[]).push(["blossom",e,t,n,s*(.6+.12*Math.abs(pe(e*3.1+n))),e*1.7+n]);return}let o="#5f3240",l=(r()-.5)*7*s,a=[e+l*.81,t+7*s,n-1],f=[e+l*.35,t+10*s,n],u=["#bd567f","#fd92ae","#ffced4","#fff3de"];ni(i,o,[[e,t-2,n],[e,t+.55,n],a,f],[1.86*s,1.33*s,.91*s,.56*s],9);for(let h=0;h<6;h++){let d=h*2.4,p=Se(d)*s*5,x=pe(d)*s*5,g=e+l+p,m=t+(11+r()*5)*s,w=n+x,A=[g-.36*p,m-3*s,w-.26*x];ni(i,o,[h%2?a:f,A,[g,m,w]],[.72*s,.47*s,.12*s]),ps(i,u,g,m,w,s*6.4,s*4.8,s*6,d,!0,!0);for(let v=0;v<41;v++){let E=v*2.4,y=2+r()*4;v<3&&ps(i,u,g+Se(E)*y,m-1.75+pe(v*7),w+pe(E)*y,3.15,2.82,3.1,E,!1,!0)}}}function yg(i,e,t,n,s){for(let r of[-1,1]){let c=e+r*9*s;i.part("cylinder","#c83224",c,t+8*s,n,s,22*s,s),i.part("cylinder","#282444",c,t+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",c-r*2.6*s,t+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[c,t+19*s,n],[e+r*15*s,t+20.5*s,n],.86*s),i.blocks.push([c,n,1+s])}i.part("box","#c93223",e,t+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",e,t+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",e,t+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",e,t+16*s,n,2.3*s,3.9*s,1.4*s)}function _g(i,e,t,n,s,r){i.blocks.push([e,n,s*13]);for(let c=0;c<r;c++){let o=s*(16-c*1.45),l=t+c*s*11;i.part("box","#ffdfaa",e,l+4*s,n,o*1.45,s*10,o*1.45);for(let a of[-1,1])for(let f=-2;f<=2;f++)i.part("box","#8d2323",e+f*o*.34,l+4*s,n+a*o*.73,s,10*s,s),i.part("box","#772536",e+a*o*.73,l+4*s,n+f*o*.34,s,10*s,s),f<2&&i.part("box","#ffa53a",e+(f+.5)*o*.34,l+4*s,n+a*o*.74,o*.21,s*4,s);for(let a of[-1,1]){i.part("box","#aa2c23",e,l+8*s,n+a*o*.84,2*o,1.3*s,s);for(let f of[-1,1])i.bar("#205169",[e+a*o*.72,l+10*s,n+f*o*.72],[e+a*o*1.05,l+13*s,n+f*o*1.05],s*.95)}i.part("roof","#193951",e,l+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",e,l+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",e,t+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function Af(i,e,t,n,s,r){i.part("cliff",r,e,t+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",e,t+s*.94,n,s*.16,s*.27,s*.16)}function wd(i,e,t,n,s,r){let c=r()>.5?"#ff6350":"#fd74ae";i.bar(c,[e,t-1,n],[e,t+8*s,n],s);for(let o=0;o<5;o++){let l=o*2.4,a=e+Se(l)*4*s,f=n+pe(l)*4*s;i.bar(c,[e,t+(o+1)*s,n],[a,t+(o+3)*s,f],s*.68),i.bar(c,[a,t+(o+3)*s,f],[a,t+(o+7)*s,f],s*.65),i.part("ball","#ffdf98",a,t+(o+7)*s,f,s,s,s)}}function vd(i,e,t,n,s,r){i.part("cliff","#fff1bf",e,t+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",e,t+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",e,t+14*s,n,8.2*s,4*s,8.2*s);for(let c=0;c<6;c++)i.part("ball","#fff399",e+5*s*Se(c),t+16.6*s,n+5*s*pe(c),1.2*s,s,1.2*s)}function bg(i,e,t,n,s,r,c){let o=e.type;if(o==="sakura"){if(e.culture==="han"?(_n(i,e,t,n,s,0,2.45,c,!0),i.blocks.push([t,s,26])):_g(i,t,n,s,1.2+e.style*.17,5),e.culture==="edo")for(let[l,a]of[[8,31],[-6,-6],[0,-41]])yg(i,l,en(e,l,a),a,1);if(c)for(let l of[-1,1])for(let a=0;a<8;a++){let f=49-a*12,u=8*pe(.04*f)+l*(10+r()*3),h=en(e,u,f);i.part("box","#654353",u,h+2,f,.75,6,.75),i.part("box","#ffad46",u,h+5,f,1.7,2,1.7),i.part("roof","#224055",u,h+6.6,f,2.1,1.4,2.1),a%3===0&&vg(i,u+17*l,h,f,1.12,r,!0)}}else if(o==="sky"){_n(i,e,t,n,s,0,1.55,c,!0),i.blocks.push([t,s,17]);for(let l=0;l<16;l++){let a=l*qt/16,f=t+Se(a)*29,u=s+pe(a)*29,h=l%4?24:37;i.part("cylinder","#fff1cb",f,n+h/2-4,u,2.6,h+8,2.6),i.part("cylinder","#d79842",f,n+h,u,3.4,3,3.4),i.part("cone","#158b9b",f,n+h+8,u,4,15,4)}for(let l=0;l<50;l++){let[a,f]=e.points[l*2];i.part("round","#fff7ed",a*.74,279,f*.74,45,19,41)}i.part("round","#ffc452",t,n+92,s,15,15,15)}else if(o==="spore"){vd(i,t,n,s,5,r),i.blocks.push([t,s,11]);for(let l=0;l<6;l++)vd(i,t+Se(l)*40,n,s+pe(l)*40,1.7+r(),r)}else if(o==="coral"){for(let l=0;l<8;l++){let a=l*qt/8,f=t+Se(a)*32,u=s+pe(a)*32;wd(i,f,n,u,2.1,r),i.part("cylinder","#e6c087",f,n+8,u,4,20,4)}i.part("round","#ffefcc",t,n+25,s,13,13,13)}else if(o==="crystal")for(let l=0;l<13;l++){let a=t+pe(l*2.4)*l*4,f=s+Se(l*2.4)*l*4,u=100-l*6;Af(i,a,n-3,f,u,l%2?"#69bbda":"#9473da"),i.blocks.push([a,f,u*.18])}else return!1;return!0}var ds=Er.clone();ds.onBeforeCompile=i=>{i.uniforms.breeze=fo,i.uniforms.washMap=Ar,i.uniforms.guard=lo,i.uniforms.focus=Ga,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};Qe&&(ds.onBeforeCompile=Tr.greens());var hs=ds.clone();Qe&&(hs.onBeforeCompile=Tr.greens(!0),hs.customProgramCacheKey=()=>"photo-sprigs",hs.map=Qu,hs.alphaTest=.42);var Wa=i=>i.cold||["snow","crystal"].includes(i.type)||i.biome==="snow"||i.biome==="crystal",Df=i=>!Wa(i)&&(i.dry||["cactus","desert","ridge","volcano"].includes(i.type)||["cactus","desert","mesa","savanna"].includes(i.biome)),co=Qe?hs.clone():null;Qe&&(co.alphaTest=0,co.onBeforeCompile=hs.onBeforeCompile,co.customProgramCacheKey=()=>"solid-plant");var Mg=[.62,.58,.2],wg=[.36,.6,.56];function Sg(i,e,t,n=!1){let s=e*77+i.length*13+5;if(["palm","desert","canal"].includes(i))return Ra("palm",s,t,e);if(["bamboo","spore","cactus"].includes(i))return Ra(i,s,t,e);if(i==="sakura")return bn("blossom",s,t,{size:.86,tint:["#ffffff","#fff4f6","#ffd9e0"][e%3]});if(i==="pine"||i==="snow"||i==="tundra")return bn("pine",s,t,{size:i==="snow"?.8:.9,snow:i==="snow"||n,tint:["#d8e4d0","#e6efdc","#c9dcd6","#f0e2c4","#cfe0d2"][e]});if(i==="cypress")return bn("column",s,t,{size:.86,tint:"#a9bb9a"});if(i==="savanna")return bn("spread",s,t,{size:.92,tint:Mg,dye:!0,flat:.36});if(i==="marsh")return bn("spread",s,t,{size:.72,marsh:!0,tint:"#b9cbb0"});if(i==="cloudwood")return bn("oak",s,t,{size:1.28,tint:"#b4cdb0"});if(i==="sky")return bn("ash",s,t,{size:.9,tint:"#d5f0dc"});if(["town","forest"].includes(i)){let r=i==="forest"?1.32:.88;return bn(e===2?"aspen":e%2?"ash":"oak",s,t,{size:r,tint:["#dfe9cf","#e2efd2","#ffffff","#f2f5d6","#cfe3d4"][e]})}return null}function Sd(i,e,t){let n=new Map;for(let s of e.photo||[])n.has(s[0])||n.set(s[0],[]),n.get(s[0]).push(s);for(let[s,r]of n){let c="planted:"+s+t;fs.has(c)||fs.set(c,s==="coconut"?Ra("palm",34,t):s==="rush"?Na(rand(552),{habitat:"bog",tall:1.08}):s==="dune"?Na(rand(231),{habitat:"meadow",dye:!0,tint:[.78,.66,.32],tall:.82}):s.startsWith("clump:")?ed(s.slice(6),t,r[0][6]):bn(s,21,t,{tint:"#fff2f5"}));let o=new Xr(fs.get(c),s==="coconut"?co:hs,r.length);r.forEach(([,l,a,f,u,h],d)=>{Qt.position.set(l,a,f),Qt.rotation.set(0,h,0),Array.isArray(u)?Qt.scale.set(...u):Qt.scale.setScalar(u),Qt.updateMatrix(),o.setMatrixAt(d,Qt.matrix)}),o.instanceColor=new As(new Float32Array(r.length*3),3),o.castShadow=o.receiveShadow=t,i.add(o)}}function Tg(i,e){let t=Wa(i),n=Df(i),s=i.biome==="prairie",r=i.biome==="marsh",c=t?"frost":n?"scrub":s?"meadow":r?"bog":["palm","coral","canal"].includes(i.biome)?"palm":e===1?"fern":"bush",o=n||t||e===2?null:i.type==="sakura"?"#ffd4da":["#f0c65c","#fff6da","#e78560","#b68ce4","#eed382"][i.style];return Na(rand(571+i.style+e*701),{habitat:e?c:"",flower:o,dye:t||n||s,tint:t?[.66,.62,.52]:n||s?[.8,.58,.24]:r?"#c5d3a0":"#e9f2c4",tall:s?1.34:t?.68:n?.88:.96})}var fs=new Map;function ni(i,e,t,n,s=6){let r=cn(e),c=r.clone().lerp(Sn("#d4884e"),.23),o=t.map((l,a)=>{let f=ii(...t[qn(a+1,t.length-1)]).sub(ii(...t[Xt(0,a-1)])).normalize(),u=ii(0,0,1).cross(f).normalize(),h=f.clone().cross(u);return Array.from({length:s},(d,p)=>{let x=p*qt/s;return[ii(...l).addScaledVector(u,n[a]*Se(x)).addScaledVector(h,n[a]*pe(x)).toArray(),r.clone().lerp(c,(.5+.5*Se(x+.6))**2)]})});for(let l=1;l<o.length;l++)for(let a=0;a<s;a++){let f=(a+1)%s,u=o[l-1],h=o[l];for(let[d,p]of[u[a],u[f],h[a],h[a],u[f],h[f]])i.push(...d,p)}}function ps(i,e,t,n,s,r,c,o,l,a,f=!1){let[u,h,d,p]=e.map(cn),x=(r+o)*.5;if(no(i,t,n,s,l,2.42*x,2.22*c,u,d,f),!!a)for(let g=0;g<6;g++){let m=l+g*qt/6,w=Se(m),A=pe(m),v=pe(g*4+l),E=.64+.08*v,y=g%2===0;no(i,t+r*E*w,n+c*((y?.36:-.24)+v*.18),s+o*E*A,m+ln/2,(1.31+.19*v)*x,c*(1.25-.24*v),y?h:u,y?p:d,f)}}function Eg(i,e,t,n,s,r){let c=r?"#602e46":"#503344",o=[1.42,t*.41,.35],l=[-.52,t*.68,.6];if(ni(i,c,[[0,-3,0],[0,.45,0],o,l,[0,t+4,0]],[2.6,1.74,1.15,.84,.36],s?9:5),s)for(let a=0;a<5;a++){let f=a*2.4;ni(i,c,[[.86,3.7,0],[1.9*Se(f),.67,1.9*pe(f)],[4.6*Se(f),-.55,4.6*pe(f)]],[.74,.66,.07],5)}for(let a=0;a<7;a++){let f=a*2.4+n*.74,u=Se(f),h=pe(f),d=a===0?1:5.9+1.64*pe(a*5+n),p=u*d,x=h*d,g=t+(a===0?6:1.6+3*pe(f*1.4)),m=[p*.79-h,g-4.1,x*.77+u];a&&ni(i,c,[a%2?o:l,m,[p,g,x]],[.81,.51,.17],s?6:3),ps(i,e,p,g,x,6.55,5.35,5.82,f,s,r),s&&a%2&&(ni(i,c,[m,[p-3.6*h,g-1,x+3.6*u]],[.39,.11],4),ps(i,e,p-4*h,g-1.44,x+4*u,3.53,2.98,3.62,f+3,!1,r))}}function Ag(i,e,t,n){let s=new Tn,r=i==="snow",c=i==="sakura",o=i==="spore",l=r||i==="pine",a=i==="volcano"||i==="ridge";if(i==="bamboo")for(let f=0;f<(n?6:3);f++){let u=pe(f*2.4)*3,h=Se(f*2.4)*3,d=16+8*t();if(s.part("cliff",f%2?"#447832":"#6a9d48",u,d/2-1,h,.49,d+2,.49),n)for(let p=2;p<d;p+=4)s.part("cylinder","#b5c360",u,p,h,.54,.23,.54);for(let p=0;p<9;p++){let x=p*2.4,g=d-p*.88;s.tri([u,g,h],[u+5*Se(x),g+1.8,h+5*pe(x)],[u+1.9*Se(x)-pe(x),g+1.9,h+1.9*pe(x)+Se(x)],p%2?"#87b736":"#268259")}}else if(i==="tundra"||i==="mesa"){let f=i==="tundra";for(let u=0;u<4;u++){let h=(f?4:18)*(1-u*.19);s.part("cliff",f?"#71b4db":"#b74629",u*2,h*.39,pe(u)*3,3,h,3,u),s.part("cliff",f?"#effbff":"#f78d51",u*2,h*.89,pe(u)*3,2.56,h*.18,2.6,u)}}else if(i==="cypress"){ni(s,"#643b26",[[0,-2,0],[0,1,0],[.4,11,0]],[1.23,.9,.46]);let f=["#103e47","#186451","#42934b","#94ca52"];for(let u=0;u<5;u++){let h=3.65-.16*(u-1)**2;ps(s,f,.54*pe(u*2),7+u*4.18,.36*Se(u),h,4.88-u*.26,h,u*1.8,n)}}else if(i==="prairie")for(let f=0;f<9;f++){let u=Se(f*2.4)*2,h=pe(f*2.4)*2,d=1+t()*3;s.tri([u-.25,-1,h],[u+.25,-1,h+.3],[u+1,d,h],"#bb8c29"),s.part("ball","#ffda78",u+1,d,h,.25,.96,.29)}else if(["savanna","marsh","cloudwood"].includes(i)){let f=i==="marsh",u=i==="cloudwood",h=f?9:u?25:16,d=f?["#124a45","#197758","#55b262","#abcd5b"]:u?["#133c49","#216858","#459458","#acd462"]:["#77451b","#978028","#caa337","#fbdb63"],p=[2,h*.66,0];ni(s,"#613437",[[0,-3,0],[0,3,0],p,[1,h,0]],[3,1.97,1.36,.69],n?9:5);for(let x=0;x<6;x++){let g=x*2.4,m=Se(g)*7,w=pe(g)*7,A=h+1.5*pe(g*3);ni(s,"#744732",[p,[m*.74,A-3,w*.77],[m,A,w]],[.95,.64,.21],n?6:3),f&&ni(s,"#6f4529",[[1,6,0],[m*.48,3,w*.48],[m*.64,-2,w*.64]],[.9,.67,.22],4),ps(s,d,m,A+1,w,7.4,u?8.9:3.6,7,g,n),n&&u&&s.bar("#497236",[m,A,w],[m+1,A-3-t()*12,w+2],.18)}}else if(a){let f=i==="volcano"?"#47324b":"#9c392d";if(s.part("cliff",f,0,3,0,6,14,5,.6),s.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let u=0;u<6;u++)s.part("ball","#562738",Se(u)*5,1,pe(u)*5,2,4*t(),3)}else if(i==="crystal"){if(Af(s,0,-2,0,25,e%2?"#7851c6":"#328caf"),n)for(let f=0;f<5;f++)Af(s,Se(f)*4,-2,pe(f)*4,7+t()*9,f%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(s.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let f of[-1,1])s.bar("#379851",[0,4+f,0],[4*f,6+f,0],1),s.bar("#61b356",[4*f,6+f,0],[4*f,11+f,0],1),s.part("round","#fd5866",4*f,11+f,0,1.1,.92,1.25)}else if(i==="coral"&&n)wd(s,0,0,0,1.5,t);else if(o){let f=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][e];if(s.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),s.part(n?"round":"ball",f,0,14,0,8,4.9,8),n){s.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let u=0;u<16;u++){let h=u*2.4,d=2+t()*5;s.part("ball","#ffedc3",Se(h)*d,14+4.85*Cf(1-d*d/64),pe(h)*d,1,.45,1)}}}else if(l){let f=r?"#265174":["#135750","#21755e","#32587e","#b04925","#156162"][e];ni(s,"#633831",[[0,-2,0],[0,1,0],[.29,12,0],[0,26,0]],[1.66,1.08,.66,.19]);let u=cn(f),h=u.clone().lerp(Sn("#99ce69"),.31);for(let d=0;d<5;d++){let p=7.35-d*1.31,x=6+4.2*d,g=n?9:5;no(s,0,x+1,0,d*2.4,2.14*p,9,u,r?Sn("#f1fcff"):h);for(let m=0;m<g;m++){let w=m*qt/g+d*2.4,A=p*(.79+.1*pe(14*m+d));if(no(s,A*Se(w),x-.78+.66*pe(m*2+d),A*pe(w),w+ln/2,p*(n?.94:1.26),4.88-d*.42,r?Sn("#7695aa"):u,r?Sn("#fffaff"):h),n){let v=(_,b,I)=>[A*b*Se(w+_),x+I,A*b*pe(w+_)],E=v(0,0,5),y=v(0,1,-1),S=v(-.36,.74,.06),T=v(.36,.74,.06);s.tri(E,S,y,r?"#e9f9ff":f),s.tri(E,y,T,r?"#b3d8e9":f)}}}}else if(["palm","canal","desert"].includes(i))Md(s,0,0,0,1.35,t);else{let f=c?[["#ac405f","#ff809e","#ffc0cf","#fff0e6"],["#a7497a","#ff90ae","#ffe2ea","#fff7db"],["#a83921","#fd603b","#ffb34c","#ffdf7f"]][e%3]:i==="sky"?["#1d5984","#1aa9a9","#72e5c1","#e0ffe2"]:i==="coral"?["#7741af","#ce4785","#fa8591","#ffc49f"]:[["#114c51","#2e8b56","#80bb3b","#c2df55"],["#154954","#19766b","#4ab86e","#99de70"],["#903929","#e16321","#ffa932","#ffe679"],["#154050","#38894c","#6eb631","#bcdc57"],["#20406a","#1a7176","#55b485","#b6ee75"]][e];Eg(s,f,i==="forest"?26:14,e,n,c)}return s.finish(ds).geometry}function Cg(i,e){let t=new Tn,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),c=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let a=e()*6-3,f=e()*6-3,u=.32+e()*.84;t.tri([a-.17,-.4,f],[a+.21,-.32,f+.08],[a+.42,u,f+.24],l%4?c:o)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let a=0;a<3;a++){let f=a*.66,u=1.32-e()*.64,h=pe(a);for(let d=0;d<5;d++){let p=d*qt/5;t.tri([f,u,h],[f+Se(p)*.48,u+.35,h+pe(p)*.48],[f+Se(p+1)*.5,u+.22,h+pe(p+1)*.5],a===0?"#fffbe1":l)}t.tri([f-.12,u+.12,h],[f+.17,u+.12,h+.08],[f,u+.37,h+.14],"#ffd749")}}for(let l=0;l<5;l++){let a=e()*6-3,f=e()*6-3,u=e()*qt,h=.13+e()*.32;if(l<2||r||s)t.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",a,.04,f,h,h*.61,h*.81,u);else{let d=Se(u)*h,p=pe(u)*h,x=n?"#ffaec5":i.wet?"#99be42":"#de9a43";t.tri([a-d,.06,f-p],[a+p*.5,.12,f-d*.5],[a+d,.06,f+p],x),t.tri([a-d,.06,f-p],[a-p*.5,.07,f+d*.5],[a+d,.06,f+p],x)}}return t.finish(ds).geometry}function Rg(i,e){let t=new Tn,n=i==="thorn",s=i==="candy",r=n?"#352136":s?"#975349":"#384478",c=[[0,-2,0],[-1,6,1],[2,10,-1],[1,15,0],[-2,20,1]];for(let o=1;o<5;o++)t.bar(r,c[o-1],c[o],2.1-o*.36);for(let o=0;o<7;o++){let l=o*2.4,a=11+o*1.82,f=c[1+Math.floor(o/2)],u=[Se(l)*6,a-3,pe(l)*6],h=[Se(l)*8,a,pe(l)*8];if(t.bar(r,f,u,.78),t.bar(r,u,h,.44),n)t.bar(r,u,[u[0]*1.56,a-2,u[2]*1.56],.27),t.part("cone",r,h[0],a+2,h[2],.52,5,.52),e&&(t.bar("#443842",h,[h[0],a-4,h[2]],.08),t.part("ball","#ffb879",h[0],a-4,h[2],.46,.94,.46));else{let d=s?[["#ae3567","#e466a3","#ff98bf","#ffe3df"],["#c77942","#e9ad61","#ffe29a","#fffacd"],["#207680","#44bdba","#77edcd","#caffd9"]][o%3]:o%2?["#205097","#328db8","#5cd3df","#bdfcce"]:["#37357d","#5d50ad","#897cec","#e0b8ff"];if(ps(t,d,h[0],a,h[2],5.9,s?5:3.37,5.8,l,e,s),e)for(let p=0;p<3;p++){let x=h[0]+p-1,g=h[2]+2*pe(p),m=a-3-p;t.bar("#9fdfdf",[x,a,g],[x,m,g],.095),t.part("ball","#fff4a4",x,m,g,.42,.83,.42)}}}return t.finish(ds).geometry}function yd(i,e,t,n){let s=n===3,r=s?48:144,c=Qe&&s?[]:null,o=c?Math.floor(rand(1441+e*47131+t*7919+i.id*941)()*3):0,l=rand(31201*i.id+Math.imul(196613,e)+72577*t+2026),a=[],f=[],u=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),h=s?u||i.type==="snow"?33:115:u?7:i.type==="forest"?30:16;for(let E=0;E<h;E++){let y=(e+l())*r,S=(t+l())*r,T=.65+l()*.86,_=l()*qt,b=pe(y*.015+i.id)*Se(S*.012)+.41*pe(S*.027+y*.023);if(b<-.53||coastDistance(i,y,S)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&Ye(y)>26&&Ye(y)<171&&Ye(S)<181||roadDistance(i,y,S)<(s?5.5:15)||i.districts.some(F=>{let z=y-F.x,B=S-F.z;if(F.kind==="ward")return Ye(z*F.dz-B*F.dx)<40&&Ye(z*F.dx+B*F.dz)<F.end/2+23;if(!s&&F.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&Ye(y)<183&&Ye(S)<189)return!0;if(F.kind==="capital")return Ye(z)<212&&Ye(B)<212||Ye(z)<46&&B>0&&B<320;if(F.kind==="town"||F.kind==="port"){let N=F.kind==="town"?148:122;if(Ye(z)<N&&Ye(B)<70||Ye(B)<N&&Ye(z)<70)return!0}return["port","manor","farm"].includes(F.kind)?Ye(z)<94&&Ye(B)<106:s?F.kind==="town"&&Ye(z)<69&&Ye(B)<69:z*z+B*B<(F.kind==="town"?100:120)**2||Ye(z)<34&&B>0&&B<211}))continue;let O=n===0?If(i,y,S,coastDistance(i,y,S)):en(i,y,S,c);Qt.position.set(y,O,S),Qt.rotation.set(0,_,0);let R=T*(s?.91:1.02+.42*b);Qt.scale.set(R,R*(s?1:1.1+.25*pe(y)),R);let L=Qn(i,y,S);if(f.push(L.dark,L.magic,L.play),Qt.scale.y*=1+.32*L.magic+.29*L.dark,Qt.updateMatrix(),c){let F=Qt.matrix.elements;F[1]=F[0]*c[0]+F[2]*c[1],F[9]=F[8]*c[0]+F[10]*c[1]}a.push(...Qt.matrix.elements)}if(!a.length)return null;let d=Qn(i,(e+.5)*r,(t+.5)*r),p=!s&&rand(Math.imul(e,187169)+Math.imul(t,281947)+i.id*7919+89611)()<d.power*.78,x=d.play>.48?"candy":d.dark>.39?"thorn":"gem",g=Qe&&Wa(i),m=Qe&&Df(i),w=c?i.biome+":"+i.style+":under"+o+":"+g+":"+m:p?x+n+(g?"ice":m?"dry":""):i.biome+":"+i.style+":"+n+(g?"ice":m?"dry":"");if(Qe&&!fs.has(w)){let E=n===2,y=p&&g&&x!=="thorn"?bn("pine",61,E,{size:.86,snow:!0,tint:"#c9dcd8"}):p?x==="thorn"?bn("bare",91,E,{size:.95}):x==="candy"?bn("blossom",37,E,{size:1.05}):m?bn("spread",53,E,{size:.8,tint:[.5,.56,.36],dye:!0,flat:.42}):bn("ash",53,E,{size:.95,tint:wg,dye:!0}):s?Tg(i,o):Sg(i.biome,i.style,E,g);y&&fs.set(w,y)}fs.has(w)||fs.set(w,p?Rg(x,n===2):s?Cg(i,rand(571)):Ag(i.biome,i.style,rand(159+i.style),n===2));let A=fs.get(w),v=new Xr(A,A.userData.solidPlant?co:A.userData.photo?hs:A.attributes.uv?mf(ds):ds,a.length/16);return v.instanceMatrix.array.set(a),v.instanceColor=new As(new Float32Array(f),3),v.castShadow=n===2,v.receiveShadow=n>=2,v}function Pg(i){let e=[],t=new Tn,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,c,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let f=0;f<l;f++){let u=f*2.4+i.id*.37,h=.21+n()*.61,d=Se(u)*i.w*h,p=pe(u)*i.h*h;f||(d=-qn(451,i.w*.23),p=-qn(874,i.h*.31));let x=coastDistance(i,d,p);if(x<270||i.sites.some(I=>Ei(d-I.x,p-I.z)<450)||roadDistance(i,d,p)<360)continue;let g=qn(x*.95,(f?185+n()*416:526)*(i.relief==="dunes"?.48:1)),m=i.type==="volcano"&&f%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(f+i.id)%5],w=s||i.biome==="tundra"||m==="horn"&&g>470&&i.relief==="cordillera",A=qn(roadDistance(i,d,p)*.74,x*.72,...i.sites.map(I=>(Ei(d-I.x,p-I.z)-(I.kind==="capital"?275:165))*.72),g*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[m]),v=n()*qt,E=n()*.44-.22,y=n()*qt,S=en(i,d,p)+g*.9,T={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[m],_=[],b=18;e.push([d,p,A*(m==="spine"?.36:.68)+2]);for(let I=0;I<T.length;I++){let O=[],R=[0,.15,.36,.56,.75,.9,.97,1][I];for(let L=0;L<b;L++){let F=L*qt/b,z=.14*pe(5*F+v+R)+.095*Se(8*F-2*R)+.11*pe(3*F+v),B=T[I]*(.94+z+.05*n()),N=A*(B*Se(F)+R*E),D=A*B*pe(F)*(m==="spine"?.5:.87),M=d+N*Se(y)-D*pe(y),U=p+D*Se(y)+N*pe(y),P=S-g*(1-R)*.93;I?I<7&&(P+=g*((n()-.5)*.072+.09*z+.038*pe(4*F+v))):P=Math.min(P,en(i,M,U))-32,m==="caldera"&&I>5&&(P-=g*(I===6?.17:.26)),O.push([M,P,U])}if(I===1)for(let[L,,F]of O)e.push([d+.89*(L-d),p+.89*(F-p),A*.25+2]);_.push(O)}for(let I=1;I<_.length;I++)for(let O=0;O<b;O++){let R=(O+1)%b,L=_[I-1][O],F=_[I-1][R],z=_[I][R],B=_[I][O],N=I/7,D=.5+.5*Se(5*O+v),M=cn(r).clone().lerp(cn(c),.24+.46*N+.25*D);m==="mesa"&&M.multiplyScalar(I%2?.97:.71),w?M.lerp(cn("#f1f9ff"),et((N-.53+.23*Se(3*O+v))*3.8)):m==="caldera"&&I>5?M.lerp(cn("#ff6225"),I===7?.94:.35):m!=="horn"&&m!=="spine"&&M.lerp(cn(o),et((N-.72)*3.9)*.84),t.tri(L,B,F,M),I<7&&t.tri(F,B,z,M)}}if(!t.p.length)return null;let a=t.finish(Rf);return a.userData.blocks=e,a.castShadow=!1,a}function Tf(i,e,t,n,s){let[r,c,o]=s.alien?["#323349","#424659","#93724b"]:[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,a=l?52:26,f=130/a,u=l?2:s.paving===0?1:6,h=12/u;for(let d=0;d<2;d++){let p=(x,g)=>{let m=e+(d?x:g),w=t+(d?g:x);return[m,n(m,w)+.105,w]};for(let x=-a/2;x<a/2;x++){let g=x*f;if(!(d&&Ye(g+f/2)<5))for(let m=0;m<u;m++){let w=m*h-6,A=u>2&&(m===0||m===u-1)?o:(m+x)%3?r:c,v=g+f-(l?.15:.04),E=p(g,w),y=p(v,w),S=p(v,w+h-.04),T=p(g,w+h-.04);i.tri(E,y,S,A),i.tri(S,T,E,A)}}}}function Ig(i,e,t,n){let s=new Tn,r=rand(i.id*7919+t*3517+6931),c=(l,a)=>en(i,l,a);if(s.blocks=[],e.kind==="center"){let l=i.id?0:-24,a=i.id?0:-74,f=c(l,a);if(i.alien?_u(s,i,l,f,a):bg(s,i,l,f,a,r,n)||xg(s,i,l,f,a,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(_n(s,i,60,c(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let u=i.type==="sakura"?2:3;for(let h of[-1,1])for(let d=0;d<u;d++){let p=h*(87+(i.type==="canal"?24:0)),x=(d-1)*119;coastDistance(i,p,x)<134||(Oa(s,i,p,x,c,rand(32191+i.id*179+d*691+h),n),n&&Tf(s,p,x,c,i))}}if(i.type==="sakura"&&n)for(let u=0;u<2;u++){let h=37-36*u;for(let d=-10;d<10;d++){let p=d*2,x=f+22+.032*p*p;if(s.bar("#623944",[p,x,h],[p+2,f+22+.032*(p+2)**2,h],.083),d%2===0){s.part("round",d%4?"#f73929":"#ff9d30",p,x-1.3,h,.8,1.17,.8);for(let g of[-1,1])s.part("cylinder","#722934",p,x-1.3+g,h,.45,.33,.45);s.part("cone","#ffc960",p,x-2.86,h,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(e.kind)?fd(s,i,e,c,r,n,Oa,Tf):e.kind==="ward"?md(s,i,e,c,n):e.kind==="town"?(Oa(s,i,e.x,e.z,c,r,n),n&&Tf(s,e.x,e.z,c,i)):gd(s,i,e.x,e.z,c,r,n,e.kind);let o=s.finish(us);if(o.userData.blocks=s.blocks,Qe&&Sd(o,s,n),e.kind==="port"){o.userData.fleet=[];for(let l of[-1,1]){let a=new Tn;if(!Ou(a,i,e,l))continue;let f=a.finish(us);f.castShadow=n,o.add(f),o.userData.fleet.push(f)}}if(s.rotor){let l=s.rotor.finish(us);l.position.set(e.x,c(e.x,e.z)+62,e.z+24),l.castShadow=n,o.add(l),o.userData.rotor=l}return o.castShadow=o.receiveShadow=n,o}function Dg(i,e,t){let n=new Tn,s=rand(Math.imul(e,32179)+Math.imul(t,91081)+i.id*359381),r=i.cold,c=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":c?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let a=0;a<96;a++){let f=(e+s())*144,u=(t+s())*144,h=coastDistance(i,f,u);if(h<1||h>68||i.port&&Ye(f-i.port.x)<26&&Ye(u-i.port.shore)<130||roadDistance(i,f,u)<14)continue;let d=en(i,f,u),p=Qn(i,f,u),x=pe(f*.044+i.id)+Se(u*.059);if(x>.73||r&&s()<.37){let g=.45+s()*1.34;for(let m=0;m<5;m++){let w=f+pe(m*2.4)*m*g,A=u+Se(m*2.4)*m*g,v=en(i,w,A),E=(2.1-.39*m)*g;n.part("ball",m%2?"#807976":o,w,v-.16,A,E,.58*E,.74*E,m),r&&n.part("ball","#e5faff",w,v+.19*E,A,E*.95,.46*E,.72*E,m)}}else if(h>27&&!r&&!c){if(h>42&&s()<.15&&["palm","coral"].includes(i.biome))if(Qe){(n.photo??=[]).push(["coconut",f,d,u,.56,x*4]);for(let m=0;m<10;m++)s()}else Md(n,f,d,u,.72,s);Qe&&(n.photo??=[]).push([i.wet?"rush":"dune",f,d,u,.82+x*.09,f+u]);let g=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let m=0;m<22;m++){let w=m*2.4,A=f+2.8*pe(w)*s(),v=u+2.8*Se(w)*s(),E=d+1+s()*2.2;Qe||n.tri([A-.26,d-.52,v],[A+.21,d-.5,v+.15],[A+2*pe(w),E,v+Se(w)],m%4?g:"#ead88b")}if(p.magic>.38)for(let m=0;m<3;m++)n.part("ball",p.glow,f+pe(m*3)*2,d+2.16,u+Se(m*3)*2,.46,.44,.42)}else if(h>10&&!r&&s()<.16)n.bar("#9a7550",[f-3,d+.04,u-1],[f+3,d+.19,u+1],.43),n.bar("#bb9465",[f,d+.21,u],[f-1,d+.54,u+2],.25);else if(h<26&&!r){let g=s()<.5?"#ff8958":"#ffd8bd";for(let m=0;m<5;m++){let w=m*qt/5;n.tri([f-.19*Se(w),d+.1,u+.19*pe(w)],[f+.19*Se(w),d+.12,u-.19*pe(w)],[f+pe(w)*.85,d+.11,u+Se(w)*.85],g)}n.part("ball",g,f,d+.09,u,.33,.18,.33)}}if(!n.p.length&&!n.photo)return null;let l=n.finish(us);return Qe&&Sd(l,n,!1),l.castShadow=!1,l}function Lg(i,e){let t=new Map,n=-1e6,s=0;function r(o){o&&(i.remove(o),o.isInstancedMesh?o.dispose():o.traverse(l=>{l.material.userData.routes&&(l.material.userData.routes.dispose(),l.material.dispose()),l.isInstancedMesh?l.dispose():l.geometry.dispose()}))}function c(o,l,a=!1){if(!(!a&&Ei(n-o,s-l)<20)){n=o,s=l;for(let f of worlds){let m=function(y,S){if(!x.has(y)){let T=S();x.set(y,T),T&&(T.position.set(f.x,0,f.y),i.add(T))}return g.add(y),x.get(y)},A=function(y,S,T){let _=Math.floor((u-S)/y),b=Math.floor((u+S)/y),I=Math.floor((h-S)/y),O=Math.floor((h+S)/y);for(let R=_;R<=b;R++)for(let L=I;L<=O;L++){let F=(R+.5)*y,z=(L+.5)*y,B=Ei(F-u,z-h);B>S||Ye(F)>1.25*f.w+y||Ye(z)>1.25*f.h+y||T(R,L,B)}},u=o-f.x,h=l-f.y,d=t.get(f);if(Ye(u)>1.25*f.w+2900||Ye(h)>1.25*f.h+2900){if(d){for(let y of d.parts.values())r(y);t.delete(f)}continue}planRoads(f);let p=d||{parts:new Map,blocks:[]},x=p.parts,g=new Set;p.rotors=[],p.fleet=[],p.blocks=[],t.set(f,p);let w=m("p",()=>Pg(f));if(w)for(let y of w.userData.blocks)Ye(u-y[0])<510&&Ye(h-y[1])<510&&p.blocks.push(y);for(let y=0;y<f.districts.length;y++){let S=f.districts[y],T=Ei(u-S.x,h-S.z);if(T>(S.kind==="ward"?1320:2300))continue;let _=T<(S.kind==="capital"?525:390),b=m("s"+y+":"+_,()=>Ig(f,S,y,_));_&&p.blocks.push(...b.userData.blocks),b.userData.fleet&&p.fleet.push(...b.userData.fleet),b.userData.rotor&&p.rotors.push(b.userData.rotor)}A(Va,2620,(y,S,T)=>{let _=T<645;m("g"+y+":"+S+":"+_,()=>gg(f,y,S,_))});let v=e.mode==="lite",E=e.mode==="ultra";A(144,v?650:E?1030:870,(y,S,T)=>{let _=T<(v?105:E?225:160)?2:0;m("t"+y+":"+S+":"+_,()=>yd(f,y,S,_))}),Ye(coastDistance(f,u,h))<510&&A(144,335,(y,S)=>m("beach"+y+":"+S,()=>Dg(f,y,S))),A(48,v?74:E?142:113,(y,S)=>m("f"+y+":"+S,()=>yd(f,y,S,3)));for(let[y,S]of x)g.has(y)||(r(S),x.delete(y))}}}return{nearby:t,stream:c}}var Ug=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function Ng(i){let e=new lt,t=[],n=new Xn;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let v of[-1,1]){n.part("round","#10263d",v*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",v*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[v*2,0,-5],[v*4,2,-10],.57);let E=new Xn;E.tri([0,0,-6],[17*v,.4,1],[0,0,6],"#25a8b7"),E.tri([0,0,-6],[17*v,.4,1],[13*v,.5,-3],"#ffb23e"),E.tri([0,0,6],[17*v,.4,1],[7*v,.2,6],"#154771");for(let S=0;S<5;S++)E.part("ball","#ffe69e",(3+2*S)*v,.11*S,-2+.5*S,.63,.26,1.2);let y=E.finish();y.position.x=1.4*v,e.add(y),t.push(y)}e.add(n.finish()),i.add(e);let s=new lt,r=new Xn,c=new Xn;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let v of[-1,1])for(let E of[-1,1])r.part("cliff","#318579",4*v,3,2.35*E,1.63,8,1.54);for(let v=0;v<8;v++)r.part("ball","#47a085",6+v*1.85,7-v*.45,0,3,3-v*.32,3-v*.32),r.part("cone","#ff945f",v*2,12-v*.85,0,1.6-v*.14,4-v*.25,1);c.bar("#47a085",[0,0,0],[-4,15,0],2),c.part("round","#5fc9a6",-6,15,0,4.5,3,3),c.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let v of[-1,1])c.part("round","#173345",-6.7,15.7,v*2.73,.64,.84,.45),c.part("ball","#fffafa",-6.95,16.02,v*3.05,.24,.3,.2),c.bar("#ffc86c",[-5,17,v],[-3,20,3*v],.63);let o=c.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let l=bd.clone();for(let v of[s,e])v.traverse(E=>{E.isMesh&&(E.material=l)});let a=rand(4841),f=430,u=new Lt,h=new Bt(new Float32Array(3*f),3),d=Array.from({length:f},()=>[a()*86,a()*48,a()*86]);u.setAttribute("position",h);let p=new qr(u,new fr({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));p.material.onBeforeCompile=v=>{v.fragmentShader=v.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},p.frustumCulled=!1,i.add(p);let x={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},g=(v,E)=>v-E*Math.floor(v/E)-E*.5,m=-9999,w=0,A=!1;return(v,E,y,S,T,_,b)=>{let I=_.power*b;l.color.setRGB(1,1,1).lerp(_.stone,.73*I),l.emissive.copy(_.glow).multiplyScalar(.057*I);let O=E?.type;if(s.visible=["pine","forest","spore","cactus"].includes(O),s.visible){let M=v*.21,U=22+4*Se(M),P=103+4*pe(M);s.position.set(E.x+U,en(E,U,P),E.y+P),s.rotation.y=.28+.15*pe(M),o.rotation.z=.24+.36*pe(v*.8),o.rotation.x=.17*Se(M)}Ei(y-m,T-w)>330&&(m=y,w=T,A=!E);let R=v*.19,L=m+pe(R)*84,F=w-(A?142:34)-Se(R)*56,z=islandAt(L,F),B=1-et((Ei(L-y,F-T)-58)/48),N=A?4+8*pe(2*R)+B*(S+52):S+55+13*pe(R);if(e.position.set(L,Xt(N,z?en(z,L-z.x,F-z.y)+35:0),F),e.rotation.set(.09*Se(2*R),-ln/2-R,.17*pe(R),"YXZ"),t[0].rotation.z=pe(v*2)*.39,t[1].rotation.z=-t[0].rotation.z,p.visible=!!x[O]||I>.015,!p.visible)return;p.material.opacity=x[O]?.84:I*.83,p.material.size=.33+.24*_.magic*b,p.material.color.setHex(x[O]||16772524).lerp(_.glow,I);let D=["snow","sakura","sky","crystal"].includes(O);for(let M=0;M<f;M++){let[U,P,k]=d[M],C=1.2+I*3.4;h.setXYZ(M,y+g(U-y+pe(v+M)*C+v*2,86),S+14+g(P-S+v*(D?-3:2)+I*pe(v*.81+M)*3,48),T+g(k-T+Se(v+M)*C,86))}h.needsUpdate=!0}}var Ha=`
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
`,Fg=Ha+`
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
}`,_d=Qe?{sky:ju(Ha),sea:Ju(Ha)}:null,zg=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Og=Ha+`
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
}`,ao={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function kg(i){let e=new Lt,t=[],n=rand(52);for(let c=0;c<1100;c++){let o=n()*120,l=n()*75,a=n()*120;t.push(o,l,a,o,l,a)}e.setAttribute("position",new ht(t,3));let s={clock:{value:0},force:{value:0}},r=new la(e,new nn({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(c,o)=>{r.visible=o>.01,s.clock.value=c,s.force.value=o}}window.makeVista=function(i){let e=new sa({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Qe?Gl:ga;let t=new rs,n=new un(61,1,.34,6500);t.fog=new ra(13494772,57e-5);let s=new ma(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new ua(16776703,10205642,1.85),c=new pa(16762497,0,47,1.5);t.add(s,s.target,r,c);let o={value:0},l={value:0},a=Ng(t),f={value:0},u=(Qe?Nu:qu)(e,t,n,o,l,f),h=Sn(Qe?12833757:13494772),d=Sn(Qe?14722434:16755322),p=Sn(Qe?2503247:3690377),x=new Ee,g=Sn(16772816),m=Sn(9555967),w=Sn(16750417),A=kg(t),v={grain:Ar,surfaces:lf,reliefs:ff,cloudRoll:Yu(rand(819)),solar:{value:ii()},luna:{value:ii()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:Sn(16777215)},t:{value:0},dusk:o,night:l,horizonTint:{value:Sn(16777215)},zenith:{value:Sn(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:ao.clear[4]}},E=new bt(new fa(5260,42,24),new nn({side:dn,vertexShader:Ug,fragmentShader:Qe?_d.sky:Fg,uniforms:v,depthWrite:!1})),y=new bt(new bi(2,2,96,96),new nn({vertexShader:zg,fragmentShader:Qe?_d.sea:Og,uniforms:v}));y.frustumCulled=!1,y.rotation.x=-ln/2,t.add(E,y);let S=rand(905),T=new Lt,_=[];for(let ae=0;ae<120;ae++)_.push((S()<.5?1:-1)*(1+S()*2),S(),S());T.setAttribute("position",new ht(_,3));let b=new qr(T,new fr({size:.56,color:15466495,transparent:!0,opacity:.82}));b.frustumCulled=!1,t.add(b);let I=ud(Xn,{Group:lt}),O=dd(Tn,{Group:lt});t.add(I.group,O),Qe&&O.traverse(ae=>{ae.isMesh&&ae.geometry.attributes.mat&&(ae.material=Er.clone(),ae.material.onBeforeCompile=Tr.built(!0),ae.material.customProgramCacheKey=()=>"real-boat")});let R=new Tn;for(let ae=0;ae<4;ae++){let le=ae*1.53+.32,ve=pe(le)*781,me=Se(le)*781,we=125+ae*20;R.part("ball","#776355",ve,we,me,58,32,49),R.part("cylinder","#88bd4a",ve,we+20,me,44,7,44);for(let de=0;de<7;de++)R.part("round","#fffdfa",ve+Se(de)*31,we-9,me+pe(de)*31,26,12,24),R.part("cone","#317b4c",ve+Se(de)*26,we+33,me+pe(de)*26,8,26,8);R.part("cylinder","#ffdf9d",ve,we+38,me,10,31,10),R.part("cone","#198287",ve,we+66,me,13,29,13)}let L=R.finish();t.add(L);let F=new Tn;for(let ae=0;ae<45;ae++){let le=ae*2.4,ve=69+S()*270,me=38+S()*117,we=pe(le)*ve,de=Se(le)*ve;F.part("round",ae%3?"#ff6b32":"#ffb44e",we,me,de,1.65,2.7,1.65),F.part("cylinder","#77333d",we,me-2,de,1.27,.42,1.27),F.part("ball","#fff3ad",we,me-2.3,de,.74,.85,.74),F.part("box","#e34530",we,me-3.61,de,.25,2,.13)}let z=F.finish(us);z.castShadow=!1,t.add(z);let B=[];for(let ae=0;ae<9;ae++){let le=new lt;for(let ve of[-1,1]){let me=new Tn;me.tri([0,0,0],[ve*2,.5,0],[0,0,1.1],"#fffefa"),me.tri([ve*2,.5,0],[ve*3.4,.22,.6],[0,0,1.1],"#fffbec"),le.add(me.finish())}B.push(le),t.add(le)}let N={mode:"balanced"},{nearby:D,stream:M}=Lg(t,N),U=bu(t,Tn,en),P=nd(t,Xn,en),k=ad(t,Xn,en,worlds,climateAt),C=Gu(t,Xn,en,worlds),V=Bu(t,Xn,en),W=ld(t,Xn,en),j=sd(Xn,t,en,D),K=ln,ee=1,H=0,J=0,te=0;function fe(){let ae=N.mode==="lite",le=N.mode==="ultra",ve=ae?82e4:le?4e6:185e4;ee=Math.min(le?Xt(1.35,devicePixelRatio||1):devicePixelRatio||1,ae?.87:le?2.35:1.55,Cf(ve/(innerWidth*innerHeight))),e.setPixelRatio(ee),e.setSize(innerWidth,innerHeight,!1),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}fe(),addEventListener("resize",fe);function Y(ae,le,ve,me,we){let de=player.x,Z=player.y,G=ae/1e3,re=Ba(le,de,Z),{weather:xe,strength:ye,offshore:ge,coast:Ne}=le?{weather:le.weather,strength:1}:climateAt(de,Z),[Ae,Le,at,be,Ue]=ao[xe]||ao.clear,ke=be*ye,We=xe==="aurora"?ye:0,Ie=Se(G*qt/360),qe=l.value=et((.08-Ie)*2.3),je=o.value=et(1-Ye(Ie-.08)*2.1),mt=G*qt/360,ie=v.solar.value.set(.47-.38*pe(mt),.41*Ie+.044,-.88).normalize(),Ce=v.luna.value.set(-.36+.4*pe(mt),-.42*Ie+.03,-.9).normalize();s.intensity=(2.32-qe*1.16)*(1-ke*.61),s.color.copy(g).lerp(w,je).lerp(m,qe),r.intensity=1.91-.97*qe-.31*je,r.color.setHex(16776703).lerp(m,qe).lerp(cn(Ae),ye*.25),t.fog.color.copy(h).lerp(cn(Ae),ye).lerp(d,je*.91).lerp(p,qe*.94),t.fog.density=ao.clear[4]+(Ue-ao.clear[4])*ye;let X=le||Ne,$=X?Qn(X,de-X.x,Z-X.y):eo,ne=le?1:1-et(ge/650),ce=$.dark*ne,_e=$.magic*ne,Pe=$.power*ne;c.position.set(de,re+6,Z),c.intensity=(3+41*qe)*ce,a(G,le,de,re,Z,$,ne),v.gloom.value=ce,v.spell.value=_e,v.joy.value=$.play*ne,v.ember.value=$.red*ne,v.realmSky.value.copy($.sky).lerp(cn(9413557),Qe?.45:0).multiplyScalar(1-.83*qe).convertLinearToSRGB(),(Qe?t.fog.color.lerp(x.copy($.fog).lerp(cn(11451590),.5),Pe*.72):t.fog.color.lerp($.fog,Pe*.89)).multiplyScalar(1-Pe*.66*qe),t.fog.density+=$.mist*ne,s.intensity*=1-.63*ce+.17*_e,s.color.lerp($.glow,Pe*.31),r.color.lerp($.fog,Pe*.48),r.intensity*=1-.41*ce+.15*_e,v.horizonTint.value.copy(t.fog.color).convertLinearToSRGB(),v.zenith.value.copy(cn(Le)).multiplyScalar(1-qe*.92).convertLinearToSRGB(),v.fogfall.value=t.fog.density,v.veil.value=ye*at,v.storm.value=ke,v.t.value=G,v.curtain.value=We*(.56+.44*qe),v.bow.value=(1-ce)*(xe==="bloom"||xe==="rain"?ye:0)*(1-qe),f.value=X?.alien?ne:0,f.value&&(gu(X.alien,ne,t,r,s,v,qe),v.horizonTint.value.copy(t.fog.color).convertLinearToSRGB(),v.fogfall.value=t.fog.density),A(G,ke),M(de,Z),lo.value.y=-1e4,V(G,le,de,Z,N.mode,lo.value),Y.visitor=C.update(G,le,de,Z,N.mode),k(G,le,de,re,Z),P(G,le,de,Z),Y.action=U(G,le,de,Z);for(let Fe of D.values())Fe.fleet.forEach((ct,kt)=>ct.position.y=.26*pe(G*1.6+kt*2));j(G,le,de,Z,$,N.mode),W(G,le,de,Z,qe,dir,ge);for(let Fe of D.values())for(let ct of Fe.rotors)ct.rotation.z=G*.44;y.position.set(de,0,Z),E.position.set(de,re,Z),L.position.set(de,Xt(re+40,le?.type==="sky"?525:154)+pe(G*.3)*6,Z),z.visible=!!le&&["spore","sakura","town"].includes(le.type),z.visible&&z.position.set(le.x+pe(G*.13)*21,23+pe(G*.31)*7,le.y+Se(G*.11)*19),L.visible=le?.type==="sky"||xe==="bloom"&&ye>.45,s.target.position.set(de,re,Z),s.position.copy(ie).lerp(Ce,qe),s.position.y=Xt(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let Fe=0;Fe<B.length;Fe++){let ct=B[Fe],kt=G*.11+Fe*.74;ct.position.set(de+pe(kt)*(90+12*Fe),38+re+pe(Fe*5)*12,Z+Se(kt)*131),ct.rotation.y=kt,ct.children[0].rotation.z=pe(G*4+Fe)*.4,ct.children[1].rotation.z=-ct.children[0].rotation.z}fo.value=G,I.group.userData.tick(G,walking,gait),O.userData.tick(G,walking),(walking||dir===-ln/2)&&(K=ln/2-dir),I.group.visible=!!le&&!we,O.visible=!le&&!we,I.group.position.set(de,re+(walking?.19*Ye(pe(gait)):0),Z),I.group.rotation.y=K;for(let Fe=0;Fe<2;Fe++){let ct=walking?pe(gait+Fe*ln):0;I.legs[Fe].rotation.x=ct*.69,I.arms[Fe].rotation.x=-ct*.52}let Xe=pe(de*.086+Z*.044+G*1.45)+.57*Se(de*.14-Z*.094-G*1.93);O.position.set(de,.16+Xe*(.26+.23*ke),Z),O.rotation.set(.03*pe(G),K,.055*pe(1.5*G),"YXZ");let Me=(le?25:42)/zoom,ze=le?5.5:9;if(b.visible=walking&&!le,b.visible){b.position.set(de,0,Z),b.rotation.y=K;let Fe=T.attributes.position;for(let ct=0;ct<120;ct++){let kt=(_[ct*3+2]+G*1.3)%1;Fe.setXYZ(ct,_[ct*3]*(1+kt*1.9),.15+_[ct*3+1]*(1-kt),-3-23*kt)}Fe.needsUpdate=!0}if(we)n.position.set(de,re+ze,Z),n.lookAt(de+pe(ve),re+ze+Math.tan(.28-me),Z-Se(ve));else{let Fe=de-pe(ve)*Me*Se(me),ct=Z+Se(ve)*Me*Se(me),kt=islandAt(Fe,ct);n.position.set(Fe,Xt(re+ze+pe(me)*Me,2+Ba(kt,Fe,ct)),ct),n.lookAt(de,re+ze+Me*.173,Z)}Ga.value.set(de,re+3,Z),u();let Oe=ae-H;H=ae,Oe>0&&Oe<2e3&&(te+=Oe,++J===25&&(N.mode!=="ultra"&&te/25>32&&ee>.77&&(ee*=.83,e.setPixelRatio(ee)),te=J=0))}return Y.grade=(ae,le,ve,me,we)=>Math.abs(Ba(ae,le+me*10,ve+we*10)-Ba(ae,le,ve))*.1,Y.landAt=ae=>{let le=islandAt(ae.x,ae.y);if(!le)return;M(ae.x,ae.y,!0);let ve=D.get(le).blocks.slice();if(le.type==="ridge"){for(let[we,de]of D)if(we!==le&&we.type==="ridge")for(let[Z,G,re]of de.blocks)ve.push([Z+we.x-le.x,G+we.y-le.y,re])}let me=(we,de)=>!ve.some(([Z,G,re])=>(we-le.x-Z)**2+(de-le.y-G)**2<re*re);if(!me(ae.x,ae.y))for(let we=3;we<Xt(le.w,le.h);we+=3)for(let de=0;de<36;de++){let Z=ae.x+pe(de*qt/36)*we,G=ae.y+Se(de*qt/36)*we;if(me(Z,G)&&islandAt(Z,G)===le){ae.x=Z,ae.y=G;return}}},Y.blocked=(ae,le)=>{let ve=islandAt(ae,le),me=D.get(ve);if(!me)return!1;function we(de,Z){return Z.blocks.some(([G,re,xe])=>{let ye=de.x+G,ge=de.y+re,Ne=(ae-ye)**2+(le-ge)**2;return Ne<xe*xe&&Ne<(player.x-ye)**2+(player.y-ge)**2})}if(we(ve,me))return!0;if(ve.type==="ridge"){for(let[de,Z]of D)if(de!==ve&&de.type==="ridge"&&we(de,Z))return!0}return!1},Y.legend=Fa,Y.sightings=k.sites,Y.quality=ae=>{if(!["lite","balanced","ultra"].includes(ae)||ae===N.mode)return;N.mode=ae,te=J=0,cf.value=ae==="lite"?0:1;let le=ae==="ultra"?2048:ae==="lite"?512:1024;s.shadow.mapSize.set(le,le),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),e.shadowMap.enabled=ae!=="lite",fe(),M(player.x,player.y,!0)},Y.operate=U.activate,Y.skySpecies=vf,Y.visitors=C,Y.population=ae=>[ku(ae),Fa(ae)].filter(Boolean).join(" \xB7 "),Y.realm=Qn,Y.routeNames=Pu,Y};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
