/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var hp=0,I0=1,up=2;var gl=1,ph=2,Fs=3,ur=0,Jn=1,on=2,fr=0,Ro=1,Kc=2,L0=3,D0=4,dp=5,Gr=100,pp=101,mp=102,gp=103,xp=104,vp=200,yp=201,bp=202,_p=203,Z1=204,J1=205,Mp=206,wp=207,Sp=208,Tp=209,Ep=210,Ap=211,Cp=212,Rp=213,Pp=214,$1=0,Q1=1,K1=2,Do=3,tf=4,ef=5,nf=6,sf=7,mh=0,Ip=1,Lp=2,hr=0,Dp=1,Up=2,kp=3,Np=4,zp=5,Fp=6,Op=7,U0="attached",Bp="detached",Zu=300,Uo=301,ko=302,rf=303,of=304,xl=306,Xi=1e3,qr=1001,af=1002,ki=1003,Vp=1004;var yc=1005;var Mi=1006,p1=1007;var Ui=1008;var Hs=1009,Ju=1010,$u=1011,Ha=1012,gh=1013,as=1014,os=1015,ja=1016,xh=1017,vh=1018,No=1020,Qu=35902,Ku=1021,td=1022,Wi=1023,ed=1024,nd=1025,Po=1026,zo=1027,yh=1028,bh=1029,id=1030,_h=1031;var Mh=1033,Yc=33776,Zc=33777,Jc=33778,$c=33779,cf=35840,lf=35841,ff=35842,hf=35843,uf=36196,df=37492,pf=37496,mf=37808,gf=37809,xf=37810,vf=37811,yf=37812,bf=37813,_f=37814,Mf=37815,wf=37816,Sf=37817,Tf=37818,Ef=37819,Af=37820,Cf=37821,Qc=36492,Rf=36494,Pf=36495,sd=36283,If=36284,Lf=36285,Df=36286;var tl=2300,Uf=2301,m1=2302,k0=2400,N0=2401,z0=2402;var Hp=3200,Gp=3201;var wh=0,Wp=1,lr="",Nn="srgb",Zo="srgb-linear",vl="linear",He="srgb";var uo=7680;var F0=519,Xp=512,qp=513,jp=514,rd=515,Yp=516,Zp=517,Jp=518,$p=519,O0=35044;var B0="300 es",Bs=2e3,el=2001,dr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var g1=Math.PI/180,kf=180/Math.PI;function Jo(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]+"-"+jn[t&255]+jn[t>>8&255]+"-"+jn[t>>16&15|64]+jn[t>>24&255]+"-"+jn[e&63|128]+jn[e>>8&255]+"-"+jn[e>>16&255]+jn[e>>24&255]+jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]).toLowerCase()}function bi(i,t,e){return Math.max(t,Math.min(e,i))}function Qp(i,t){return(i%t+t)%t}function x1(i,t,e){return(1-e)*i+e*t}function Pa(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function yi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ie=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pe=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],d=n[5],p=n[8],g=s[0],_=s[3],m=s[6],A=s[1],v=s[4],x=s[7],b=s[2],y=s[5],M=s[8];return r[0]=a*g+o*A+l*b,r[3]=a*_+o*v+l*y,r[6]=a*m+o*x+l*M,r[1]=c*g+h*A+f*b,r[4]=c*_+h*v+f*y,r[7]=c*m+h*x+f*M,r[2]=u*g+d*A+p*b,r[5]=u*_+d*v+p*y,r[8]=u*m+d*x+p*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,d=c*r-a*l,p=e*f+n*u+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return t[0]=f*g,t[1]=(s*c-h*n)*g,t[2]=(o*n-s*a)*g,t[3]=u*g,t[4]=(h*e-s*l)*g,t[5]=(s*r-o*e)*g,t[6]=d*g,t[7]=(n*l-c*e)*g,t[8]=(a*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(v1.makeScale(t,e)),this}rotate(t){return this.premultiply(v1.makeRotation(-t)),this}translate(t,e){return this.premultiply(v1.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},v1=new pe;function od(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function nl(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Kp(){let i=nl("canvas");return i.style.display="block",i}var V0={};function Oa(i){i in V0||(V0[i]=!0,console.warn(i))}function t3(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function e3(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function n3(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ee={enabled:!0,workingColorSpace:Zo,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===He&&(i.r=Vs(i.r),i.g=Vs(i.g),i.b=Vs(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===He&&(i.r=Io(i.r),i.g=Io(i.g),i.b=Io(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===lr?vl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Vs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Io(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var H0=[.64,.33,.3,.6,.15,.06],G0=[.2126,.7152,.0722],W0=[.3127,.329],X0=new pe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),q0=new pe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ee.define({[Zo]:{primaries:H0,whitePoint:W0,transfer:vl,toXYZ:X0,fromXYZ:q0,luminanceCoefficients:G0,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:H0,whitePoint:W0,transfer:He,toXYZ:X0,fromXYZ:q0,luminanceCoefficients:G0,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}});var po,Nf=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{po===void 0&&(po=nl("canvas")),po.width=t.width,po.height=t.height;let n=po.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=po}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=nl("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Vs(e[n]/255)*255):e[n]=Vs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},i3=0,il=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i3++}),this.uuid=Jo(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(y1(s[a].image)):r.push(y1(s[a]))}else r=y1(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function y1(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Nf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var s3=0,$n=class i extends dr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qr,s=qr,r=Mi,a=Ui,o=Wi,l=Hs,c=i.DEFAULT_ANISOTROPY,h=lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:s3++}),this.uuid=Jo(),this.name="",this.source=new il(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case qr:t.x=t.x<0?0:1;break;case af:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case qr:t.y=t.y<0?0:1;break;case af:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=Zu;$n.DEFAULT_ANISOTROPY=1;var Ue=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],p=l[9],g=l[2],_=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-g)<.01&&Math.abs(p-_)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+g)<.1&&Math.abs(p+_)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(d+1)/2,b=(m+1)/2,y=(h+u)/4,M=(f+g)/4,S=(p+_)/4;return v>x&&v>b?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=y/n,r=M/n):x>b?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=y/s,r=S/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=M/r,s=S/r),this.set(n,s,r,e),this}let A=Math.sqrt((_-p)*(_-p)+(f-g)*(f-g)+(u-h)*(u-h));return Math.abs(A)<.001&&(A=1),this.x=(_-p)/A,this.y=(f-g)/A,this.z=(u-h)/A,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},zf=class extends dr{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ue(0,0,t,e),this.scissorTest=!1,this.viewport=new Ue(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $n(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new il(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ni=class extends zf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fo=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ki,this.minFilter=ki,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ff=class extends $n{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ki,this.minFilter=ki,this.wrapR=qr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],d=r[a+1],p=r[a+2],g=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=g;return}if(f!==g||l!==u||c!==d||h!==p){let _=1-o,m=l*u+c*d+h*p+f*g,A=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){let b=Math.sqrt(v),y=Math.atan2(b,m*A);_=Math.sin(_*y)/b,o=Math.sin(o*y)/b}let x=o*A;if(l=l*_+u*x,c=c*_+d*x,h=h*_+p*x,f=f*_+g*x,_===1-o){let b=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=b,c*=b,h*=b,f*=b}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*f+l*d-c*u,t[e+1]=l*p+h*u+c*f-o*d,t[e+2]=c*p+h*d+o*u-l*f,t[e+3]=h*p-o*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"YXZ":this._x=u*h*f+c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"ZXY":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f-u*d*p;break;case"ZYX":this._x=u*h*f-c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f+u*d*p;break;case"YZX":this._x=u*h*f+c*d*p,this._y=c*d*f+u*h*p,this._z=c*h*p-u*d*f,this._w=c*h*f-u*d*p;break;case"XZY":this._x=u*h*f-c*d*p,this._y=c*d*f-u*h*p,this._z=c*h*p+u*d*f,this._w=c*h*f+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=n+o+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>f){let d=2*Math.sqrt(1+n-o-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>f){let d=2*Math.sqrt(1+o-n-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(bi(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=n*f+this._x*u,this._y=s*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},st=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(j0.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(j0.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return b1.copy(this).projectOnVector(t),this.sub(b1)}reflect(t){return this.sub(b1.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(bi(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},b1=new st,j0=new ye,_s=class{constructor(t=new st(1/0,1/0,1/0),e=new st(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(is.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(is.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=is.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,is):is.fromBufferAttribute(r,a),is.applyMatrix4(t.matrixWorld),this.expandByPoint(is);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),bc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bc.copy(n.boundingBox)),bc.applyMatrix4(t.matrixWorld),this.union(bc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,is),is.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ia),_c.subVectors(this.max,Ia),mo.subVectors(t.a,Ia),go.subVectors(t.b,Ia),xo.subVectors(t.c,Ia),ir.subVectors(go,mo),sr.subVectors(xo,go),Nr.subVectors(mo,xo);let e=[0,-ir.z,ir.y,0,-sr.z,sr.y,0,-Nr.z,Nr.y,ir.z,0,-ir.x,sr.z,0,-sr.x,Nr.z,0,-Nr.x,-ir.y,ir.x,0,-sr.y,sr.x,0,-Nr.y,Nr.x,0];return!_1(e,mo,go,xo,_c)||(e=[1,0,0,0,1,0,0,0,1],!_1(e,mo,go,xo,_c))?!1:(Mc.crossVectors(ir,sr),e=[Mc.x,Mc.y,Mc.z],_1(e,mo,go,xo,_c))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,is).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(is).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ds=[new st,new st,new st,new st,new st,new st,new st,new st],is=new st,bc=new _s,mo=new st,go=new st,xo=new st,ir=new st,sr=new st,Nr=new st,Ia=new st,_c=new st,Mc=new st,zr=new st;function _1(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zr.fromArray(i,r);let o=s.x*Math.abs(zr.x)+s.y*Math.abs(zr.y)+s.z*Math.abs(zr.z),l=t.dot(zr),c=e.dot(zr),h=n.dot(zr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var r3=new _s,La=new st,M1=new st,cs=class{constructor(t=new st,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):r3.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;La.subVectors(t,this.center);let e=La.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(La,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(M1.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(La.copy(t.center).add(M1)),this.expandByPoint(La.copy(t.center).sub(M1))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Us=new st,w1=new st,wc=new st,rr=new st,S1=new st,Sc=new st,T1=new st,Oo=class{constructor(t=new st,e=new st(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Us.copy(this.origin).addScaledVector(this.direction,e),Us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){w1.copy(t).add(e).multiplyScalar(.5),wc.copy(e).sub(t).normalize(),rr.copy(this.origin).sub(w1);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wc),o=rr.dot(this.direction),l=-rr.dot(wc),c=rr.lengthSq(),h=Math.abs(1-a*a),f,u,d,p;if(h>0)if(f=a*l-o,u=a*o-l,p=r*h,f>=0)if(u>=-p)if(u<=p){let g=1/h;f*=g,u*=g,d=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;else u<=-p?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=p?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),d=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(w1).addScaledVector(wc,u),d}intersectSphere(t,e){Us.subVectors(t.center,this.origin);let n=Us.dot(this.direction),s=Us.dot(Us)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Us)!==null}intersectTriangle(t,e,n,s,r){S1.subVectors(e,t),Sc.subVectors(n,t),T1.crossVectors(S1,Sc);let a=this.direction.dot(T1),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;rr.subVectors(this.origin,t);let l=o*this.direction.dot(Sc.crossVectors(rr,Sc));if(l<0)return null;let c=o*this.direction.dot(S1.cross(rr));if(c<0||l+c>a)return null;let h=-o*rr.dot(T1);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Me=class i{constructor(t,e,n,s,r,a,o,l,c,h,f,u,d,p,g,_){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,g,_)}set(t,e,n,s,r,a,o,l,c,h,f,u,d,p,g,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=p,m[11]=g,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/vo.setFromMatrixColumn(t,0).length(),r=1/vo.setFromMatrixColumn(t,1).length(),a=1/vo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,p=o*h,g=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+p*c,e[5]=u-g*c,e[9]=-o*l,e[2]=g-u*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u+g*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=g+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,p=c*h,g=c*f;e[0]=u-g*o,e[4]=-a*f,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=g-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,d=a*f,p=o*h,g=o*f;e[0]=l*h,e[4]=p*c-d,e[8]=u*c+g,e[1]=l*f,e[5]=g*c+u,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=g-u*f,e[8]=p*f+d,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*f+p,e[10]=u-g*f}else if(t.order==="XZY"){let u=a*l,d=a*c,p=o*l,g=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+g,e[5]=a*h,e[9]=d*f-p,e[2]=p*f-d,e[6]=o*h,e[10]=g*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(o3,t,a3)}lookAt(t,e,n){let s=this.elements;return Li.subVectors(t,e),Li.lengthSq()===0&&(Li.z=1),Li.normalize(),or.crossVectors(n,Li),or.lengthSq()===0&&(Math.abs(n.z)===1?Li.x+=1e-4:Li.z+=1e-4,Li.normalize(),or.crossVectors(n,Li)),or.normalize(),Tc.crossVectors(Li,or),s[0]=or.x,s[4]=Tc.x,s[8]=Li.x,s[1]=or.y,s[5]=Tc.y,s[9]=Li.y,s[2]=or.z,s[6]=Tc.z,s[10]=Li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],d=n[13],p=n[2],g=n[6],_=n[10],m=n[14],A=n[3],v=n[7],x=n[11],b=n[15],y=s[0],M=s[4],S=s[8],w=s[12],E=s[1],P=s[5],F=s[9],T=s[13],L=s[2],I=s[6],D=s[10],V=s[14],N=s[3],k=s[7],C=s[11],O=s[15];return r[0]=a*y+o*E+l*L+c*N,r[4]=a*M+o*P+l*I+c*k,r[8]=a*S+o*F+l*D+c*C,r[12]=a*w+o*T+l*V+c*O,r[1]=h*y+f*E+u*L+d*N,r[5]=h*M+f*P+u*I+d*k,r[9]=h*S+f*F+u*D+d*C,r[13]=h*w+f*T+u*V+d*O,r[2]=p*y+g*E+_*L+m*N,r[6]=p*M+g*P+_*I+m*k,r[10]=p*S+g*F+_*D+m*C,r[14]=p*w+g*T+_*V+m*O,r[3]=A*y+v*E+x*L+b*N,r[7]=A*M+v*P+x*I+b*k,r[11]=A*S+v*F+x*D+b*C,r[15]=A*w+v*T+x*V+b*O,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],p=t[3],g=t[7],_=t[11],m=t[15];return p*(+r*l*f-s*c*f-r*o*u+n*c*u+s*o*d-n*l*d)+g*(+e*l*d-e*c*u+r*a*u-s*a*d+s*c*h-r*l*h)+_*(+e*c*f-e*o*d-r*a*f+n*a*d+r*o*h-n*c*h)+m*(-s*o*h-e*l*f+e*o*u+s*a*f-n*a*u+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],p=t[12],g=t[13],_=t[14],m=t[15],A=f*_*c-g*u*c+g*l*d-o*_*d-f*l*m+o*u*m,v=p*u*c-h*_*c-p*l*d+a*_*d+h*l*m-a*u*m,x=h*g*c-p*f*c+p*o*d-a*g*d-h*o*m+a*f*m,b=p*f*l-h*g*l-p*o*u+a*g*u+h*o*_-a*f*_,y=e*A+n*v+s*x+r*b;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let M=1/y;return t[0]=A*M,t[1]=(g*u*r-f*_*r-g*s*d+n*_*d+f*s*m-n*u*m)*M,t[2]=(o*_*r-g*l*r+g*s*c-n*_*c-o*s*m+n*l*m)*M,t[3]=(f*l*r-o*u*r-f*s*c+n*u*c+o*s*d-n*l*d)*M,t[4]=v*M,t[5]=(h*_*r-p*u*r+p*s*d-e*_*d-h*s*m+e*u*m)*M,t[6]=(p*l*r-a*_*r-p*s*c+e*_*c+a*s*m-e*l*m)*M,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*d+e*l*d)*M,t[8]=x*M,t[9]=(p*f*r-h*g*r-p*n*d+e*g*d+h*n*m-e*f*m)*M,t[10]=(a*g*r-p*o*r+p*n*c-e*g*c-a*n*m+e*o*m)*M,t[11]=(h*o*r-a*f*r-h*n*c+e*f*c+a*n*d-e*o*d)*M,t[12]=b*M,t[13]=(h*g*s-p*f*s+p*n*u-e*g*u-h*n*_+e*f*_)*M,t[14]=(p*o*s-a*g*s-p*n*l+e*g*l+a*n*_-e*o*_)*M,t[15]=(a*f*s-h*o*s+h*n*l-e*f*l-a*n*u+e*o*u)*M,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,d=r*h,p=r*f,g=a*h,_=a*f,m=o*f,A=l*c,v=l*h,x=l*f,b=n.x,y=n.y,M=n.z;return s[0]=(1-(g+m))*b,s[1]=(d+x)*b,s[2]=(p-v)*b,s[3]=0,s[4]=(d-x)*y,s[5]=(1-(u+m))*y,s[6]=(_+A)*y,s[7]=0,s[8]=(p+v)*M,s[9]=(_-A)*M,s[10]=(1-(u+g))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=vo.set(s[0],s[1],s[2]).length(),a=vo.set(s[4],s[5],s[6]).length(),o=vo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ss.copy(this);let c=1/r,h=1/a,f=1/o;return ss.elements[0]*=c,ss.elements[1]*=c,ss.elements[2]*=c,ss.elements[4]*=h,ss.elements[5]*=h,ss.elements[6]*=h,ss.elements[8]*=f,ss.elements[9]*=f,ss.elements[10]*=f,e.setFromRotationMatrix(ss),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Bs){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),f=(e+t)/(e-t),u=(n+s)/(n-s),d,p;if(o===Bs)d=-(a+r)/(a-r),p=-2*a*r/(a-r);else if(o===el)d=-a/(a-r),p=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Bs){let l=this.elements,c=1/(e-t),h=1/(n-s),f=1/(a-r),u=(e+t)*c,d=(n+s)*h,p,g;if(o===Bs)p=(a+r)*f,g=-2*f;else if(o===el)p=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=g,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vo=new st,ss=new Me,o3=new st(0,0,0),a3=new st(1,1,1),or=new st,Tc=new st,Li=new st,Y0=new Me,Z0=new ye,dn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(bi(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-bi(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(bi(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-bi(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(bi(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-bi(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Y0.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Y0,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Z0.setFromEuler(this),this.setFromQuaternion(Z0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var sl=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},c3=0,J0=new st,yo=new ye,ks=new Me,Ec=new st,Da=new st,l3=new st,f3=new ye,$0=new st(1,0,0),Q0=new st(0,1,0),K0=new st(0,0,1),tu={type:"added"},h3={type:"removed"},bo={type:"childadded",child:null},E1={type:"childremoved",child:null},mn=class i extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c3++}),this.uuid=Jo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new st,e=new dn,n=new ye,s=new st(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Me},normalMatrix:{value:new pe}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yo.setFromAxisAngle(t,e),this.quaternion.multiply(yo),this}rotateOnWorldAxis(t,e){return yo.setFromAxisAngle(t,e),this.quaternion.premultiply(yo),this}rotateX(t){return this.rotateOnAxis($0,t)}rotateY(t){return this.rotateOnAxis(Q0,t)}rotateZ(t){return this.rotateOnAxis(K0,t)}translateOnAxis(t,e){return J0.copy(t).applyQuaternion(this.quaternion),this.position.add(J0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($0,t)}translateY(t){return this.translateOnAxis(Q0,t)}translateZ(t){return this.translateOnAxis(K0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ks.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ec.copy(t):Ec.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ks.lookAt(Da,Ec,this.up):ks.lookAt(Ec,Da,this.up),this.quaternion.setFromRotationMatrix(ks),s&&(ks.extractRotation(s.matrixWorld),yo.setFromRotationMatrix(ks),this.quaternion.premultiply(yo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tu),bo.child=t,this.dispatchEvent(bo),bo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(h3),E1.child=t,this.dispatchEvent(E1),E1.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ks.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ks.multiply(t.parent.matrixWorld)),t.applyMatrix4(ks),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tu),bo.child=t,this.dispatchEvent(bo),bo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,t,l3),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Da,f3,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};mn.DEFAULT_UP=new st(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var rs=new st,Ns=new st,A1=new st,zs=new st,_o=new st,Mo=new st,eu=new st,C1=new st,R1=new st,P1=new st,I1=new Ue,L1=new Ue,D1=new Ue,Wr=class i{constructor(t=new st,e=new st,n=new st){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),rs.subVectors(t,e),s.cross(rs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){rs.subVectors(s,e),Ns.subVectors(n,e),A1.subVectors(t,e);let a=rs.dot(rs),o=rs.dot(Ns),l=rs.dot(A1),c=Ns.dot(Ns),h=Ns.dot(A1),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-o*h)*u,p=(a*h-o*l)*u;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,zs)===null?!1:zs.x>=0&&zs.y>=0&&zs.x+zs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,zs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,zs.x),l.addScaledVector(a,zs.y),l.addScaledVector(o,zs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return I1.setScalar(0),L1.setScalar(0),D1.setScalar(0),I1.fromBufferAttribute(t,e),L1.fromBufferAttribute(t,n),D1.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(I1,r.x),a.addScaledVector(L1,r.y),a.addScaledVector(D1,r.z),a}static isFrontFacing(t,e,n,s){return rs.subVectors(n,e),Ns.subVectors(t,e),rs.cross(Ns).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return rs.subVectors(this.c,this.b),Ns.subVectors(this.a,this.b),rs.cross(Ns).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;_o.subVectors(s,n),Mo.subVectors(r,n),C1.subVectors(t,n);let l=_o.dot(C1),c=Mo.dot(C1);if(l<=0&&c<=0)return e.copy(n);R1.subVectors(t,s);let h=_o.dot(R1),f=Mo.dot(R1);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(_o,a);P1.subVectors(t,r);let d=_o.dot(P1),p=Mo.dot(P1);if(p>=0&&d<=p)return e.copy(r);let g=d*c-l*p;if(g<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(Mo,o);let _=h*p-d*f;if(_<=0&&f-h>=0&&d-p>=0)return eu.subVectors(r,s),o=(f-h)/(f-h+(d-p)),e.copy(s).addScaledVector(eu,o);let m=1/(_+g+u);return a=g*m,o=u*m,e.copy(n).addScaledVector(_o,a).addScaledVector(Mo,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ad={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ar={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function U1(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Et=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ee.workingColorSpace){if(t=Qp(t,1),e=bi(e,0,1),n=bi(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=U1(a,r,t+1/3),this.g=U1(a,r,t),this.b=U1(a,r,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=ad[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}copyLinearToSRGB(t){return this.r=Io(t.r),this.g=Io(t.g),this.b=Io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return Ee.fromWorkingColorSpace(Yn.copy(this),t),Math.round(bi(Yn.r*255,0,255))*65536+Math.round(bi(Yn.g*255,0,255))*256+Math.round(bi(Yn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(Yn.copy(this),e);let n=Yn.r,s=Yn.g,r=Yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=Nn){Ee.fromWorkingColorSpace(Yn.copy(this),t);let e=Yn.r,n=Yn.g,s=Yn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ar),this.setHSL(ar.h+t,ar.s+e,ar.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ar),t.getHSL(Ac);let n=x1(ar.h,Ac.h,e),s=x1(ar.s,Ac.s,e),r=x1(ar.l,Ac.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Et;Et.NAMES=ad;var u3=0,Ms=class extends dr{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u3++}),this.uuid=Jo(),this.name="",this.blending=Ro,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Z1,this.blendDst=J1,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Et(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=F0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ro&&(n.blending=this.blending),this.side!==ur&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Z1&&(n.blendSrc=this.blendSrc),this.blendDst!==J1&&(n.blendDst=this.blendDst),this.blendEquation!==Gr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Do&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==F0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==uo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==uo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==uo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},zi=class extends Ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var wn=new st,Cc=new ie,sn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=O0,this.updateRanges=[],this.gpuType=os,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cc.fromBufferAttribute(this,e),Cc.applyMatrix3(t),this.setXY(e,Cc.x,Cc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix3(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Pa(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=yi(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Pa(e,this.array)),e}setX(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Pa(e,this.array)),e}setY(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Pa(e,this.array)),e}setZ(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Pa(e,this.array)),e}setW(t,e){return this.normalized&&(e=yi(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=yi(e,this.array),n=yi(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=yi(e,this.array),n=yi(n,this.array),s=yi(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=yi(e,this.array),n=yi(n,this.array),s=yi(s,this.array),r=yi(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==O0&&(t.usage=this.usage),t}};var pr=class extends sn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var rl=class extends sn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends sn{constructor(t,e,n){super(new Float32Array(t),e,n)}},d3=0,Gi=new Me,k1=new mn,wo=new st,Di=new _s,Ua=new _s,kn=new st,Pe=class i extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d3++}),this.uuid=Jo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(od(t)?rl:pr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Gi.makeRotationFromQuaternion(t),this.applyMatrix4(Gi),this}rotateX(t){return Gi.makeRotationX(t),this.applyMatrix4(Gi),this}rotateY(t){return Gi.makeRotationY(t),this.applyMatrix4(Gi),this}rotateZ(t){return Gi.makeRotationZ(t),this.applyMatrix4(Gi),this}translate(t,e,n){return Gi.makeTranslation(t,e,n),this.applyMatrix4(Gi),this}scale(t,e,n){return Gi.makeScale(t,e,n),this.applyMatrix4(Gi),this}lookAt(t){return k1.lookAt(t),k1.updateMatrix(),this.applyMatrix4(k1.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wo).negate(),this.translate(wo.x,wo.y,wo.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new st(-1/0,-1/0,-1/0),new st(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Di.setFromBufferAttribute(r),this.morphTargetsRelative?(kn.addVectors(this.boundingBox.min,Di.min),this.boundingBox.expandByPoint(kn),kn.addVectors(this.boundingBox.max,Di.max),this.boundingBox.expandByPoint(kn)):(this.boundingBox.expandByPoint(Di.min),this.boundingBox.expandByPoint(Di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new st,1/0);return}if(t){let n=this.boundingSphere.center;if(Di.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ua.setFromBufferAttribute(o),this.morphTargetsRelative?(kn.addVectors(Di.min,Ua.min),Di.expandByPoint(kn),kn.addVectors(Di.max,Ua.max),Di.expandByPoint(kn)):(Di.expandByPoint(Ua.min),Di.expandByPoint(Ua.max))}Di.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)kn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kn.fromBufferAttribute(o,c),l&&(wo.fromBufferAttribute(t,c),kn.add(wo)),s=Math.max(s,n.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let S=0;S<n.count;S++)o[S]=new st,l[S]=new st;let c=new st,h=new st,f=new st,u=new ie,d=new ie,p=new ie,g=new st,_=new st;function m(S,w,E){c.fromBufferAttribute(n,S),h.fromBufferAttribute(n,w),f.fromBufferAttribute(n,E),u.fromBufferAttribute(r,S),d.fromBufferAttribute(r,w),p.fromBufferAttribute(r,E),h.sub(c),f.sub(c),d.sub(u),p.sub(u);let P=1/(d.x*p.y-p.x*d.y);isFinite(P)&&(g.copy(h).multiplyScalar(p.y).addScaledVector(f,-d.y).multiplyScalar(P),_.copy(f).multiplyScalar(d.x).addScaledVector(h,-p.x).multiplyScalar(P),o[S].add(g),o[w].add(g),o[E].add(g),l[S].add(_),l[w].add(_),l[E].add(_))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let S=0,w=A.length;S<w;++S){let E=A[S],P=E.start,F=E.count;for(let T=P,L=P+F;T<L;T+=3)m(t.getX(T+0),t.getX(T+1),t.getX(T+2))}let v=new st,x=new st,b=new st,y=new st;function M(S){b.fromBufferAttribute(s,S),y.copy(b);let w=o[S];v.copy(w),v.sub(b.multiplyScalar(b.dot(w))).normalize(),x.crossVectors(y,w);let P=x.dot(l[S])<0?-1:1;a.setXYZW(S,v.x,v.y,v.z,P)}for(let S=0,w=A.length;S<w;++S){let E=A[S],P=E.start,F=E.count;for(let T=P,L=P+F;T<L;T+=3)M(t.getX(T+0)),M(t.getX(T+1)),M(t.getX(T+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new sn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);let s=new st,r=new st,a=new st,o=new st,l=new st,c=new st,h=new st,f=new st;if(t)for(let u=0,d=t.count;u<d;u+=3){let p=t.getX(u+0),g=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,g),a.fromBufferAttribute(e,_),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)kn.fromBufferAttribute(t,e),kn.normalize(),t.setXYZ(e,kn.x,kn.y,kn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),d=0,p=0;for(let g=0,_=l.length;g<_;g++){o.isInterleavedBufferAttribute?d=l[g]*o.data.stride+o.offset:d=l[g]*h;for(let m=0;m<h;m++)u[p++]=c[d++]}return new sn(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nu=new Me,Fr=new Oo,Rc=new cs,iu=new st,Pc=new st,Ic=new st,Lc=new st,N1=new st,Dc=new st,su=new st,Uc=new st,le=class extends mn{constructor(t=new Pe,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Dc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(N1.fromBufferAttribute(f,t),a?Dc.addScaledVector(N1,h):Dc.addScaledVector(N1.sub(e),h))}e.add(Dc)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rc.copy(n.boundingSphere),Rc.applyMatrix4(r),Fr.copy(t.ray).recast(t.near),!(Rc.containsPoint(Fr.origin)===!1&&(Fr.intersectSphere(Rc,iu)===null||Fr.origin.distanceToSquared(iu)>(t.far-t.near)**2))&&(nu.copy(r).invert(),Fr.copy(t.ray).applyMatrix4(nu),!(n.boundingBox!==null&&Fr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let _=u[p],m=a[_.materialIndex],A=Math.max(_.start,d.start),v=Math.min(o.count,Math.min(_.start+_.count,d.start+d.count));for(let x=A,b=v;x<b;x+=3){let y=o.getX(x),M=o.getX(x+1),S=o.getX(x+2);s=kc(this,m,t,n,c,h,f,y,M,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(o.count,d.start+d.count);for(let _=p,m=g;_<m;_+=3){let A=o.getX(_),v=o.getX(_+1),x=o.getX(_+2);s=kc(this,a,t,n,c,h,f,A,v,x),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,g=u.length;p<g;p++){let _=u[p],m=a[_.materialIndex],A=Math.max(_.start,d.start),v=Math.min(l.count,Math.min(_.start+_.count,d.start+d.count));for(let x=A,b=v;x<b;x+=3){let y=x,M=x+1,S=x+2;s=kc(this,m,t,n,c,h,f,y,M,S),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),g=Math.min(l.count,d.start+d.count);for(let _=p,m=g;_<m;_+=3){let A=_,v=_+1,x=_+2;s=kc(this,a,t,n,c,h,f,A,v,x),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function p3(i,t,e,n,s,r,a,o){let l;if(t.side===Jn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ur,o),l===null)return null;Uc.copy(o),Uc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Uc);return c<e.near||c>e.far?null:{distance:c,point:Uc.clone(),object:i}}function kc(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Pc),i.getVertexPosition(l,Ic),i.getVertexPosition(c,Lc);let h=p3(i,t,e,n,Pc,Ic,Lc,su);if(h){let f=new st;Wr.getBarycoord(su,Pc,Ic,Lc,f),s&&(h.uv=Wr.getInterpolatedAttribute(s,o,l,c,f,new ie)),r&&(h.uv1=Wr.getInterpolatedAttribute(r,o,l,c,f,new ie)),a&&(h.normal=Wr.getInterpolatedAttribute(a,o,l,c,f,new st),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new st,materialIndex:0};Wr.getNormal(Pc,Ic,Lc,u.normal),h.face=u,h.barycoord=f}return h}var jr=class i extends Pe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2));function p(g,_,m,A,v,x,b,y,M,S,w){let E=x/M,P=b/S,F=x/2,T=b/2,L=y/2,I=M+1,D=S+1,V=0,N=0,k=new st;for(let C=0;C<D;C++){let O=C*P-T;for(let z=0;z<I;z++){let U=z*E-F;k[g]=U*A,k[_]=O*v,k[m]=L,c.push(k.x,k.y,k.z),k[g]=0,k[_]=0,k[m]=y>0?1:-1,h.push(k.x,k.y,k.z),f.push(z/M),f.push(1-C/S),V+=1}}for(let C=0;C<S;C++)for(let O=0;O<M;O++){let z=u+O+I*C,U=u+O+I*(C+1),R=u+(O+1)+I*(C+1),H=u+(O+1)+I*C;l.push(z,U,H),l.push(U,R,H),N+=6}o.addGroup(d,N,w),d+=N,u+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Bo(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ai(i){let t={};for(let e=0;e<i.length;e++){let n=Bo(i[e]);for(let s in n)t[s]=n[s]}return t}function m3(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ee.workingColorSpace}var g3={clone:Bo,merge:ai},x3=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v3=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x3,this.fragmentShader=v3,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bo(t.uniforms),this.uniformsGroups=m3(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},mr=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=Bs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},cr=new st,ru=new ie,ou=new ie,Zn=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=kf*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(g1*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return kf*2*Math.atan(Math.tan(g1*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cr.x,cr.y).multiplyScalar(-t/cr.z),cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(cr.x,cr.y).multiplyScalar(-t/cr.z)}getViewSize(t,e){return this.getViewBounds(t,ru,ou),e.subVectors(ou,ru)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(g1*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},So=-90,To=1,Of=class extends mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zn(So,To,t,e);s.layers=this.layers,this.add(s);let r=new Zn(So,To,t,e);r.layers=this.layers,this.add(r);let a=new Zn(So,To,t,e);a.layers=this.layers,this.add(a);let o=new Zn(So,To,t,e);o.layers=this.layers,this.add(o);let l=new Zn(So,To,t,e);l.layers=this.layers,this.add(l);let c=new Zn(So,To,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Bs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===el)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ol=class extends $n{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Uo,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bf=class extends Ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ol(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new jr(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Bo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:fr});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===Ui&&(e.minFilter=Mi),new Of(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},z1=new st,y3=new st,b3=new pe,Os=class{constructor(t=new st(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=z1.subVectors(n,e).cross(y3.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(z1),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||b3.getNormalMatrix(t),s=this.coplanarPoint(z1).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Or=new cs,Nc=new st,Ga=class{constructor(t=new Os,e=new Os,n=new Os,s=new Os,r=new Os,a=new Os){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Bs){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],f=s[6],u=s[7],d=s[8],p=s[9],g=s[10],_=s[11],m=s[12],A=s[13],v=s[14],x=s[15];if(n[0].setComponents(l-r,u-c,_-d,x-m).normalize(),n[1].setComponents(l+r,u+c,_+d,x+m).normalize(),n[2].setComponents(l+a,u+h,_+p,x+A).normalize(),n[3].setComponents(l-a,u-h,_-p,x-A).normalize(),n[4].setComponents(l-o,u-f,_-g,x-v).normalize(),e===Bs)n[5].setComponents(l+o,u+f,_+g,x+v).normalize();else if(e===el)n[5].setComponents(o,f,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Or.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Or.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Or)}intersectsSprite(t){return Or.center.set(0,0,0),Or.radius=.7071067811865476,Or.applyMatrix4(t.matrixWorld),this.intersectsSphere(Or)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Nc.x=s.normal.x>0?t.max.x:t.min.x,Nc.y=s.normal.y>0?t.max.y:t.min.y,Nc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Nc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ld(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function _3(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((d,p)=>d.start-p.start);let u=0;for(let d=1;d<f.length;d++){let p=f[u],g=f[d];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++u,f[u]=g)}f.length=u+1;for(let d=0,p=f.length;d<p;d++){let g=f[d];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ws=class i extends Pe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,u=e/l,d=[],p=[],g=[],_=[];for(let m=0;m<h;m++){let A=m*u-a;for(let v=0;v<c;v++){let x=v*f-r;p.push(x,-A,0),g.push(0,0,1),_.push(v/o),_.push(1-m/l)}}for(let m=0;m<l;m++)for(let A=0;A<o;A++){let v=A+c*m,x=A+c*(m+1),b=A+1+c*(m+1),y=A+1+c*m;d.push(v,x,y),d.push(x,b,y)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(g,3)),this.setAttribute("uv",new Qt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},M3=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,w3=`#ifdef USE_ALPHAHASH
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
#endif`,S3=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T3=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E3=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A3=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C3=`#ifdef USE_AOMAP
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
#endif`,R3=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P3=`#ifdef USE_BATCHING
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
#endif`,I3=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L3=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,D3=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,U3=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,k3=`#ifdef USE_IRIDESCENCE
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
#endif`,N3=`#ifdef USE_BUMPMAP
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
#endif`,z3=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,F3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,O3=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,B3=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V3=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,H3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G3=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W3=`#if defined( USE_COLOR_ALPHA )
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
#endif`,X3=`#define PI 3.141592653589793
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
} // validated`,q3=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,j3=`vec3 transformedNormal = objectNormal;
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
#endif`,Y3=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z3=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,J3=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$3=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q3="gl_FragColor = linearToOutputTexel( gl_FragColor );",K3=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,tm=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nm=`#ifdef USE_ENVMAP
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
#endif`,im=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,sm=`#ifdef USE_ENVMAP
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
#endif`,rm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,am=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lm=`#ifdef USE_GRADIENTMAP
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
}`,fm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#endif`,pm=`#ifdef USE_ENVMAP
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
#endif`,mm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ym=`PhysicalMaterial material;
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
#endif`,bm=`struct PhysicalMaterial {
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
}`,_m=`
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
#endif`,Mm=`#if defined( RE_IndirectDiffuse )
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
#endif`,wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Tm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Em=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Am=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Im=`#if defined( USE_POINTS_UV )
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
#endif`,Lm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Dm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Um=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,km=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zm=`#ifdef USE_MORPHTARGETS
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
#endif`,Fm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Om=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wm=`#ifdef USE_NORMALMAP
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
#endif`,Xm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ym=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Jm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Km=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,t4=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,e4=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n4=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s4=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r4=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,o4=`float getShadowMask() {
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
}`,a4=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,c4=`#ifdef USE_SKINNING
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
#endif`,l4=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f4=`#ifdef USE_SKINNING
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
#endif`,h4=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u4=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d4=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p4=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m4=`#ifdef USE_TRANSMISSION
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
#endif`,g4=`#ifdef USE_TRANSMISSION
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
#endif`,x4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y4=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b4=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,_4=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M4=`uniform sampler2D t2D;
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
}`,w4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S4=`#ifdef ENVMAP_TYPE_CUBE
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
}`,T4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,E4=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A4=`#include <common>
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
}`,C4=`#if DEPTH_PACKING == 3200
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
}`,R4=`#define DISTANCE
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
}`,P4=`#define DISTANCE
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
}`,I4=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,L4=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D4=`uniform float scale;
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
}`,U4=`uniform vec3 diffuse;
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
}`,k4=`#include <common>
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
}`,N4=`uniform vec3 diffuse;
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
}`,z4=`#define LAMBERT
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
}`,F4=`#define LAMBERT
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
}`,O4=`#define MATCAP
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
}`,B4=`#define MATCAP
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
}`,V4=`#define NORMAL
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
}`,H4=`#define NORMAL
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
}`,G4=`#define PHONG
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
}`,W4=`#define PHONG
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
}`,X4=`#define STANDARD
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
}`,q4=`#define STANDARD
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
}`,j4=`#define TOON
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
}`,Y4=`#define TOON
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
}`,Z4=`uniform float size;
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
}`,J4=`uniform vec3 diffuse;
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
}`,$4=`#include <common>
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
}`,Q4=`uniform vec3 color;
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
}`,K4=`uniform float rotation;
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
}`,t5=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:M3,alphahash_pars_fragment:w3,alphamap_fragment:S3,alphamap_pars_fragment:T3,alphatest_fragment:E3,alphatest_pars_fragment:A3,aomap_fragment:C3,aomap_pars_fragment:R3,batching_pars_vertex:P3,batching_vertex:I3,begin_vertex:L3,beginnormal_vertex:D3,bsdfs:U3,iridescence_fragment:k3,bumpmap_pars_fragment:N3,clipping_planes_fragment:z3,clipping_planes_pars_fragment:F3,clipping_planes_pars_vertex:O3,clipping_planes_vertex:B3,color_fragment:V3,color_pars_fragment:H3,color_pars_vertex:G3,color_vertex:W3,common:X3,cube_uv_reflection_fragment:q3,defaultnormal_vertex:j3,displacementmap_pars_vertex:Y3,displacementmap_vertex:Z3,emissivemap_fragment:J3,emissivemap_pars_fragment:$3,colorspace_fragment:Q3,colorspace_pars_fragment:K3,envmap_fragment:tm,envmap_common_pars_fragment:em,envmap_pars_fragment:nm,envmap_pars_vertex:im,envmap_physical_pars_fragment:pm,envmap_vertex:sm,fog_vertex:rm,fog_pars_vertex:om,fog_fragment:am,fog_pars_fragment:cm,gradientmap_pars_fragment:lm,lightmap_pars_fragment:fm,lights_lambert_fragment:hm,lights_lambert_pars_fragment:um,lights_pars_begin:dm,lights_toon_fragment:mm,lights_toon_pars_fragment:gm,lights_phong_fragment:xm,lights_phong_pars_fragment:vm,lights_physical_fragment:ym,lights_physical_pars_fragment:bm,lights_fragment_begin:_m,lights_fragment_maps:Mm,lights_fragment_end:wm,logdepthbuf_fragment:Sm,logdepthbuf_pars_fragment:Tm,logdepthbuf_pars_vertex:Em,logdepthbuf_vertex:Am,map_fragment:Cm,map_pars_fragment:Rm,map_particle_fragment:Pm,map_particle_pars_fragment:Im,metalnessmap_fragment:Lm,metalnessmap_pars_fragment:Dm,morphinstance_vertex:Um,morphcolor_vertex:km,morphnormal_vertex:Nm,morphtarget_pars_vertex:zm,morphtarget_vertex:Fm,normal_fragment_begin:Om,normal_fragment_maps:Bm,normal_pars_fragment:Vm,normal_pars_vertex:Hm,normal_vertex:Gm,normalmap_pars_fragment:Wm,clearcoat_normal_fragment_begin:Xm,clearcoat_normal_fragment_maps:qm,clearcoat_pars_fragment:jm,iridescence_pars_fragment:Ym,opaque_fragment:Zm,packing:Jm,premultiplied_alpha_fragment:$m,project_vertex:Qm,dithering_fragment:Km,dithering_pars_fragment:t4,roughnessmap_fragment:e4,roughnessmap_pars_fragment:n4,shadowmap_pars_fragment:i4,shadowmap_pars_vertex:s4,shadowmap_vertex:r4,shadowmask_pars_fragment:o4,skinbase_vertex:a4,skinning_pars_vertex:c4,skinning_vertex:l4,skinnormal_vertex:f4,specularmap_fragment:h4,specularmap_pars_fragment:u4,tonemapping_fragment:d4,tonemapping_pars_fragment:p4,transmission_fragment:m4,transmission_pars_fragment:g4,uv_pars_fragment:x4,uv_pars_vertex:v4,uv_vertex:y4,worldpos_vertex:b4,background_vert:_4,background_frag:M4,backgroundCube_vert:w4,backgroundCube_frag:S4,cube_vert:T4,cube_frag:E4,depth_vert:A4,depth_frag:C4,distanceRGBA_vert:R4,distanceRGBA_frag:P4,equirect_vert:I4,equirect_frag:L4,linedashed_vert:D4,linedashed_frag:U4,meshbasic_vert:k4,meshbasic_frag:N4,meshlambert_vert:z4,meshlambert_frag:F4,meshmatcap_vert:O4,meshmatcap_frag:B4,meshnormal_vert:V4,meshnormal_frag:H4,meshphong_vert:G4,meshphong_frag:W4,meshphysical_vert:X4,meshphysical_frag:q4,meshtoon_vert:j4,meshtoon_frag:Y4,points_vert:Z4,points_frag:J4,shadow_vert:$4,shadow_frag:Q4,sprite_vert:K4,sprite_frag:t5},Ot={common:{diffuse:{value:new Et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pe}},envmap:{envMap:{value:null},envMapRotation:{value:new pe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pe},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0},uvTransform:{value:new pe}},sprite:{diffuse:{value:new Et(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pe},alphaMap:{value:null},alphaMapTransform:{value:new pe},alphaTest:{value:0}}},_i={basic:{uniforms:ai([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:ai([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Et(0)}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:ai([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new Et(0)},specular:{value:new Et(1118481)},shininess:{value:30}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:ai([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new Et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:ai([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new Et(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:ai([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:ai([Ot.points,Ot.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:ai([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:ai([Ot.common,Ot.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:ai([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:ai([Ot.sprite,Ot.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new pe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pe}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distanceRGBA:{uniforms:ai([Ot.common,Ot.displacementmap,{referencePosition:{value:new st},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distanceRGBA_vert,fragmentShader:ce.distanceRGBA_frag},shadow:{uniforms:ai([Ot.lights,Ot.fog,{color:{value:new Et(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};_i.physical={uniforms:ai([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pe},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pe},sheen:{value:0},sheenColor:{value:new Et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pe},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pe},attenuationDistance:{value:0},attenuationColor:{value:new Et(0)},specularColor:{value:new Et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pe},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pe}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var zc={r:0,b:0,g:0},Br=new dn,e5=new Me;function n5(i,t,e,n,s,r,a){let o=new Et(0),l=r===!0?0:1,c,h,f=null,u=0,d=null;function p(A){let v=A.isScene===!0?A.background:null;return v&&v.isTexture&&(v=(A.backgroundBlurriness>0?e:t).get(v)),v}function g(A){let v=!1,x=p(A);x===null?m(o,l):x&&x.isColor&&(m(x,1),v=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,v){let x=p(v);x&&(x.isCubeTexture||x.mapping===xl)?(h===void 0&&(h=new le(new jr(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Bo(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Br.copy(v.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(e5.makeRotationFromEuler(Br)),h.material.toneMapped=Ee.getTransfer(x.colorSpace)!==He,(f!==x||u!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new le(new ws(2,2),new zn({name:"BackgroundMaterial",uniforms:Bo(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(x.colorSpace)!==He,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(f!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function m(A,v){A.getRGB(zc,cd(i)),n.buffers.color.setClear(zc.r,zc.g,zc.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(A,v=1){o.set(A),l=v,m(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,m(o,l)},render:g,addToRenderList:_}}function i5(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(E,P,F,T,L){let I=!1,D=f(T,F,P);r!==D&&(r=D,c(r.object)),I=d(E,T,F,L),I&&p(E,T,F,L),L!==null&&t.update(L,i.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,x(E,P,F,T),L!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function f(E,P,F){let T=F.wireframe===!0,L=n[E.id];L===void 0&&(L={},n[E.id]=L);let I=L[P.id];I===void 0&&(I={},L[P.id]=I);let D=I[T];return D===void 0&&(D=u(l()),I[T]=D),D}function u(E){let P=[],F=[],T=[];for(let L=0;L<e;L++)P[L]=0,F[L]=0,T[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:F,attributeDivisors:T,object:E,attributes:{},index:null}}function d(E,P,F,T){let L=r.attributes,I=P.attributes,D=0,V=F.getAttributes();for(let N in V)if(V[N].location>=0){let C=L[N],O=I[N];if(O===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(O=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(O=E.instanceColor)),C===void 0||C.attribute!==O||O&&C.data!==O.data)return!0;D++}return r.attributesNum!==D||r.index!==T}function p(E,P,F,T){let L={},I=P.attributes,D=0,V=F.getAttributes();for(let N in V)if(V[N].location>=0){let C=I[N];C===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(C=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(C=E.instanceColor));let O={};O.attribute=C,C&&C.data&&(O.data=C.data),L[N]=O,D++}r.attributes=L,r.attributesNum=D,r.index=T}function g(){let E=r.newAttributes;for(let P=0,F=E.length;P<F;P++)E[P]=0}function _(E){m(E,0)}function m(E,P){let F=r.newAttributes,T=r.enabledAttributes,L=r.attributeDivisors;F[E]=1,T[E]===0&&(i.enableVertexAttribArray(E),T[E]=1),L[E]!==P&&(i.vertexAttribDivisor(E,P),L[E]=P)}function A(){let E=r.newAttributes,P=r.enabledAttributes;for(let F=0,T=P.length;F<T;F++)P[F]!==E[F]&&(i.disableVertexAttribArray(F),P[F]=0)}function v(E,P,F,T,L,I,D){D===!0?i.vertexAttribIPointer(E,P,F,L,I):i.vertexAttribPointer(E,P,F,T,L,I)}function x(E,P,F,T){g();let L=T.attributes,I=F.getAttributes(),D=P.defaultAttributeValues;for(let V in I){let N=I[V];if(N.location>=0){let k=L[V];if(k===void 0&&(V==="instanceMatrix"&&E.instanceMatrix&&(k=E.instanceMatrix),V==="instanceColor"&&E.instanceColor&&(k=E.instanceColor)),k!==void 0){let C=k.normalized,O=k.itemSize,z=t.get(k);if(z===void 0)continue;let U=z.buffer,R=z.type,H=z.bytesPerElement,W=R===i.INT||R===i.UNSIGNED_INT||k.gpuType===gh;if(k.isInterleavedBufferAttribute){let Y=k.data,J=Y.stride,$=k.offset;if(Y.isInstancedInterleavedBuffer){for(let B=0;B<N.locationSize;B++)m(N.location+B,Y.meshPerAttribute);E.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let B=0;B<N.locationSize;B++)_(N.location+B);i.bindBuffer(i.ARRAY_BUFFER,U);for(let B=0;B<N.locationSize;B++)v(N.location+B,O/N.locationSize,R,C,J*H,($+O/N.locationSize*B)*H,W)}else{if(k.isInstancedBufferAttribute){for(let Y=0;Y<N.locationSize;Y++)m(N.location+Y,k.meshPerAttribute);E.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Y=0;Y<N.locationSize;Y++)_(N.location+Y);i.bindBuffer(i.ARRAY_BUFFER,U);for(let Y=0;Y<N.locationSize;Y++)v(N.location+Y,O/N.locationSize,R,C,O*H,O/N.locationSize*Y*H,W)}}else if(D!==void 0){let C=D[V];if(C!==void 0)switch(C.length){case 2:i.vertexAttrib2fv(N.location,C);break;case 3:i.vertexAttrib3fv(N.location,C);break;case 4:i.vertexAttrib4fv(N.location,C);break;default:i.vertexAttrib1fv(N.location,C)}}}}A()}function b(){S();for(let E in n){let P=n[E];for(let F in P){let T=P[F];for(let L in T)h(T[L].object),delete T[L];delete P[F]}delete n[E]}}function y(E){if(n[E.id]===void 0)return;let P=n[E.id];for(let F in P){let T=P[F];for(let L in T)h(T[L].object),delete T[L];delete P[F]}delete n[E.id]}function M(E){for(let P in n){let F=n[P];if(F[E.id]===void 0)continue;let T=F[E.id];for(let L in T)h(T[L].object),delete T[L];delete F[E.id]}}function S(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:S,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:y,releaseStatesOfProgram:M,initAttributes:g,enableAttribute:_,disableUnusedAttributes:A}}function s5(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,f){f!==0&&(i.drawArraysInstanced(n,c,h,f),e.update(h,n,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,f);let d=0;for(let p=0;p<f;p++)d+=h[p];e.update(d,n,1)}function l(c,h,f,u){if(f===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let p=0;p<c.length;p++)a(c[p],h[p],u[p]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g]*u[g];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function r5(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==Wi&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let S=M===ja&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==Hs&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&M!==os&&!S)}function l(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),A=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=p>0,y=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:A,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:b,maxSamples:y}}function o5(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Os,o=new pe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||n!==0||s;return s=u,n=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let p=f.clippingPlanes,g=f.clipIntersection,_=f.clipShadows,m=i.get(f);if(!s||p===null||p.length===0||r&&!_)r?h(null):c();else{let A=r?0:n,v=A*4,x=m.clippingState||null;l.value=x,x=h(p,u,v,d);for(let b=0;b!==v;++b)x[b]=e[b];m.clippingState=x,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,u,d,p){let g=f!==null?f.length:0,_=null;if(g!==0){if(_=l.value,p!==!0||_===null){let m=d+g*4,A=u.matrixWorldInverse;o.getNormalMatrix(A),(_===null||_.length<m)&&(_=new Float32Array(m));for(let v=0,x=d;v!==g;++v,x+=4)a.copy(f[v]).applyMatrix4(A,o),a.normal.toArray(_,x),_[x+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,_}}function a5(i){let t=new WeakMap;function e(a,o){return o===rf?a.mapping=Uo:o===of&&(a.mapping=ko),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===rf||o===of)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Bf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vo=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Co=4,au=[.125,.215,.35,.446,.526,.582],Xr=20,F1=new Vo,cu=new Et,O1=null,B1=0,V1=0,H1=!1,Hr=(1+Math.sqrt(5))/2,Eo=1/Hr,lu=[new st(-Hr,Eo,0),new st(Hr,Eo,0),new st(-Eo,0,Hr),new st(Eo,0,Hr),new st(0,Hr,-Eo),new st(0,Hr,Eo),new st(-1,1,-1),new st(1,1,-1),new st(-1,1,1),new st(1,1,1)],al=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){O1=this._renderer.getRenderTarget(),B1=this._renderer.getActiveCubeFace(),V1=this._renderer.getActiveMipmapLevel(),H1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(O1,B1,V1),this._renderer.xr.enabled=H1,t.scissorTest=!1,Fc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Uo||t.mapping===ko?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),O1=this._renderer.getRenderTarget(),B1=this._renderer.getActiveCubeFace(),V1=this._renderer.getActiveMipmapLevel(),H1=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Mi,minFilter:Mi,generateMipmaps:!1,type:ja,format:Wi,colorSpace:Zo,depthBuffer:!1},s=fu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fu(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=c5(r)),this._blurMaterial=l5(r,t,e)}return s}_compileMaterial(t){let e=new le(this._lodPlanes[0],t);this._renderer.compile(e,F1)}_sceneToCubeUV(t,e,n,s){let o=new Zn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(cu),h.toneMapping=hr,h.autoClear=!1;let d=new zi({name:"PMREM.Background",side:Jn,depthWrite:!1,depthTest:!1}),p=new le(new jr,d),g=!1,_=t.background;_?_.isColor&&(d.color.copy(_),t.background=null,g=!0):(d.color.copy(cu),g=!0);for(let m=0;m<6;m++){let A=m%3;A===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):A===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let v=this._cubeSize;Fc(s,A*v,m>2?v:0,v,v),h.setRenderTarget(s),g&&h.render(p,o),h.render(t,o)}p.geometry.dispose(),p.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Uo||t.mapping===ko;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=hu());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new le(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Fc(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,F1)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=lu[(s-r-1)%lu.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new le(this._lodPlanes[s],c),u=c.uniforms,d=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Xr-1),g=r/p,_=isFinite(r)?1+Math.floor(h*g):Xr;_>Xr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${_} samples when the maximum is set to ${Xr}`);let m=[],A=0;for(let M=0;M<Xr;++M){let S=M/g,w=Math.exp(-S*S/2);m.push(w),M===0?A+=w:M<_&&(A+=2*w)}for(let M=0;M<m.length;M++)m[M]=m[M]/A;u.envMap.value=t.texture,u.samples.value=_,u.weights.value=m,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=p,u.mipInt.value=v-n;let x=this._sizeLods[s],b=3*x*(s>v-Co?s-v+Co:0),y=4*(this._cubeSize-x);Fc(e,b,y,3*x,2*x),l.setRenderTarget(e),l.render(f,F1)}};function c5(i){let t=[],e=[],n=[],s=i,r=i-Co+1+au.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Co?l=au[a-i+Co-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],d=6,p=6,g=3,_=2,m=1,A=new Float32Array(g*p*d),v=new Float32Array(_*p*d),x=new Float32Array(m*p*d);for(let y=0;y<d;y++){let M=y%3*2/3-1,S=y>2?0:-1,w=[M,S,0,M+2/3,S,0,M+2/3,S+1,0,M,S,0,M+2/3,S+1,0,M,S+1,0];A.set(w,g*p*y),v.set(u,_*p*y);let E=[y,y,y,y,y,y];x.set(E,m*p*y)}let b=new Pe;b.setAttribute("position",new sn(A,g)),b.setAttribute("uv",new sn(v,_)),b.setAttribute("faceIndex",new sn(x,m)),t.push(b),s>Co&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function fu(i,t,e){let n=new Ni(i,t,e);return n.texture.mapping=xl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Fc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function l5(i,t,e){let n=new Float32Array(Xr),s=new st(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function hu(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Sh(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function uu(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Sh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function Sh(){return`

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
	`}function f5(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===rf||l===of,h=l===Uo||l===ko;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new al(i)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new al(i)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function h5(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function u5(i,t,e,n){let s={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);for(let p in u.morphAttributes){let g=u.morphAttributes[p];for(let _=0,m=g.length;_<m;_++)t.remove(g[_])}u.removeEventListener("dispose",a),delete s[u.id];let d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let p in u)t.update(u[p],i.ARRAY_BUFFER);let d=f.morphAttributes;for(let p in d){let g=d[p];for(let _=0,m=g.length;_<m;_++)t.update(g[_],i.ARRAY_BUFFER)}}function c(f){let u=[],d=f.index,p=f.attributes.position,g=0;if(d!==null){let A=d.array;g=d.version;for(let v=0,x=A.length;v<x;v+=3){let b=A[v+0],y=A[v+1],M=A[v+2];u.push(b,y,y,M,M,b)}}else if(p!==void 0){let A=p.array;g=p.version;for(let v=0,x=A.length/3-1;v<x;v+=3){let b=v+0,y=v+1,M=v+2;u.push(b,y,y,M,M,b)}}else return;let _=new(od(u)?rl:pr)(u,1);_.version=g;let m=r.get(f);m&&t.remove(m),r.set(f,_)}function h(f){let u=r.get(f);if(u){let d=f.index;d!==null&&u.version<d.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function d5(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,u*a,p),e.update(d,n,p))}function h(u,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];e.update(_,n,1)}function f(u,d,p,g){if(p===0)return;let _=t.get("WEBGL_multi_draw");if(_===null)for(let m=0;m<u.length;m++)c(u[m]/a,d[m],g[m]);else{_.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,g,0,p);let m=0;for(let A=0;A<p;A++)m+=d[A]*g[A];e.update(m,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function p5(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function m5(i,t,e){let n=new WeakMap,s=new Ue;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let w=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",w)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],A=o.morphAttributes.color||[],v=0;d===!0&&(v=1),p===!0&&(v=2),g===!0&&(v=3);let x=o.attributes.position.count*v,b=1;x>t.maxTextureSize&&(b=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let y=new Float32Array(x*b*4*f),M=new Fo(y,x,b,f);M.type=os,M.needsUpdate=!0;let S=v*4;for(let E=0;E<f;E++){let P=_[E],F=m[E],T=A[E],L=x*b*4*E;for(let I=0;I<P.count;I++){let D=I*S;d===!0&&(s.fromBufferAttribute(P,I),y[L+D+0]=s.x,y[L+D+1]=s.y,y[L+D+2]=s.z,y[L+D+3]=0),p===!0&&(s.fromBufferAttribute(F,I),y[L+D+4]=s.x,y[L+D+5]=s.y,y[L+D+6]=s.z,y[L+D+7]=0),g===!0&&(s.fromBufferAttribute(T,I),y[L+D+8]=s.x,y[L+D+9]=s.y,y[L+D+10]=s.z,y[L+D+11]=T.itemSize===4?s.w:1)}}u={count:f,texture:M,size:new ie(x,b)},n.set(o,u),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let g=0;g<c.length;g++)d+=c[g];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function g5(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,f=t.get(l,h);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return f}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var gr=class extends $n{constructor(t,e,n,s,r,a,o,l,c,h=Po){if(h!==Po&&h!==zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Po&&(n=as),n===void 0&&h===zo&&(n=No),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ki,this.minFilter=l!==void 0?l:ki,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},fd=new $n,du=new gr(1,1),hd=new Fo,ud=new Ff,dd=new ol,pu=[],mu=[],gu=new Float32Array(16),xu=new Float32Array(9),vu=new Float32Array(4);function $o(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pu[s];if(r===void 0&&(r=new Float32Array(s),pu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function An(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yl(i,t){let e=mu[t];e===void 0&&(e=new Int32Array(t),mu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function x5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function v5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function y5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(An(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function b5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function _5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),Cn(e,n)}}function M5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,n))return;xu.set(n),i.uniformMatrix3fv(this.addr,!1,xu),Cn(e,n)}}function w5(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(An(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(An(e,n))return;gu.set(n),i.uniformMatrix4fv(this.addr,!1,gu),Cn(e,n)}}function S5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function T5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function E5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function A5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function C5(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function R5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(An(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function P5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(An(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function I5(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(An(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function L5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(du.compareFunction=rd,r=du):r=fd,e.setTexture2D(t||r,s)}function D5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ud,s)}function U5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||dd,s)}function k5(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hd,s)}function N5(i){switch(i){case 5126:return x5;case 35664:return v5;case 35665:return y5;case 35666:return b5;case 35674:return _5;case 35675:return M5;case 35676:return w5;case 5124:case 35670:return S5;case 35667:case 35671:return T5;case 35668:case 35672:return E5;case 35669:case 35673:return A5;case 5125:return C5;case 36294:return R5;case 36295:return P5;case 36296:return I5;case 35678:case 36198:case 36298:case 36306:case 35682:return L5;case 35679:case 36299:case 36307:return D5;case 35680:case 36300:case 36308:case 36293:return U5;case 36289:case 36303:case 36311:case 36292:return k5}}function z5(i,t){i.uniform1fv(this.addr,t)}function F5(i,t){let e=$o(t,this.size,2);i.uniform2fv(this.addr,e)}function O5(i,t){let e=$o(t,this.size,3);i.uniform3fv(this.addr,e)}function B5(i,t){let e=$o(t,this.size,4);i.uniform4fv(this.addr,e)}function V5(i,t){let e=$o(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function H5(i,t){let e=$o(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function G5(i,t){let e=$o(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function W5(i,t){i.uniform1iv(this.addr,t)}function X5(i,t){i.uniform2iv(this.addr,t)}function q5(i,t){i.uniform3iv(this.addr,t)}function j5(i,t){i.uniform4iv(this.addr,t)}function Y5(i,t){i.uniform1uiv(this.addr,t)}function Z5(i,t){i.uniform2uiv(this.addr,t)}function J5(i,t){i.uniform3uiv(this.addr,t)}function $5(i,t){i.uniform4uiv(this.addr,t)}function Q5(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||fd,r[a])}function K5(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ud,r[a])}function tg(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||dd,r[a])}function eg(i,t,e){let n=this.cache,s=t.length,r=yl(e,s);An(n,r)||(i.uniform1iv(this.addr,r),Cn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||hd,r[a])}function ng(i){switch(i){case 5126:return z5;case 35664:return F5;case 35665:return O5;case 35666:return B5;case 35674:return V5;case 35675:return H5;case 35676:return G5;case 5124:case 35670:return W5;case 35667:case 35671:return X5;case 35668:case 35672:return q5;case 35669:case 35673:return j5;case 5125:return Y5;case 36294:return Z5;case 36295:return J5;case 36296:return $5;case 35678:case 36198:case 36298:case 36306:case 35682:return Q5;case 35679:case 36299:case 36307:return K5;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}var Vf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=N5(e.type)}},Hf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ng(e.type)}},Gf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},G1=/(\w+)(\])?(\[|\.)?/g;function yu(i,t){i.seq.push(t),i.map[t.id]=t}function ig(i,t,e){let n=i.name,s=n.length;for(G1.lastIndex=0;;){let r=G1.exec(n),a=G1.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yu(e,c===void 0?new Vf(o,i,t):new Hf(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new Gf(o),yu(e,f)),e=f}}}var Lo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ig(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function bu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var sg=37297,rg=0;function og(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var _u=new pe;function ag(i){Ee._getMatrix(_u,Ee.workingColorSpace,i);let t=`mat3( ${_u.elements.map(e=>e.toFixed(4))} )`;switch(Ee.getTransfer(i)){case vl:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Mu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+og(i.getShaderSource(t),a)}else return s}function cg(i,t){let e=ag(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function lg(i,t){let e;switch(t){case Dp:e="Linear";break;case Up:e="Reinhard";break;case kp:e="Cineon";break;case Np:e="ACESFilmic";break;case Fp:e="AgX";break;case Op:e="Neutral";break;case zp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Oc=new st;function fg(){Ee.getLuminanceCoefficients(Oc);let i=Oc.x.toFixed(4),t=Oc.y.toFixed(4),e=Oc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function ug(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function dg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ba(i){return i!==""}function wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Su(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wf(i){return i.replace(pg,gg)}var mg=new Map;function gg(i,t){let e=ce[t];if(e===void 0){let n=mg.get(t);if(n!==void 0)e=ce[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Wf(e)}var xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Tu(i){return i.replace(xg,vg)}function vg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Eu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function yg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ph?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fs&&(t="SHADOWMAP_TYPE_VSM"),t}function bg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Uo:case ko:t="ENVMAP_TYPE_CUBE";break;case xl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function _g(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ko:t="ENVMAP_MODE_REFRACTION";break}return t}function Mg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case mh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ip:t="ENVMAP_BLENDING_MIX";break;case Lp:t="ENVMAP_BLENDING_ADD";break}return t}function wg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Sg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=yg(e),c=bg(e),h=_g(e),f=Mg(e),u=wg(e),d=hg(e),p=ug(r),g=s.createProgram(),_,m,A=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ba).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Ba).join(`
`),m.length>0&&(m+=`
`)):(_=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),m=[Eu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hr?"#define TONE_MAPPING":"",e.toneMapping!==hr?ce.tonemapping_pars_fragment:"",e.toneMapping!==hr?lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,cg("linearToOutputTexel",e.outputColorSpace),fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),a=Wf(a),a=wu(a,e),a=Su(a,e),o=Wf(o),o=wu(o,e),o=Su(o,e),a=Tu(a),o=Tu(o),e.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===B0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===B0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=A+_+a,x=A+m+o,b=bu(s,s.VERTEX_SHADER,v),y=bu(s,s.FRAGMENT_SHADER,x);s.attachShader(g,b),s.attachShader(g,y),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(P){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(g).trim(),T=s.getShaderInfoLog(b).trim(),L=s.getShaderInfoLog(y).trim(),I=!0,D=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(I=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,b,y);else{let V=Mu(s,b,"vertex"),N=Mu(s,y,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+F+`
`+V+`
`+N)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(T===""||L==="")&&(D=!1);D&&(P.diagnostics={runnable:I,programLog:F,vertexShader:{log:T,prefix:_},fragmentShader:{log:L,prefix:m}})}s.deleteShader(b),s.deleteShader(y),S=new Lo(s,g),w=dg(s,g)}let S;this.getUniforms=function(){return S===void 0&&M(this),S};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(g,sg)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=rg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=y,this}var Tg=0,Xf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new qf(t),e.set(t,n)),n}},qf=class{constructor(t){this.id=Tg++,this.code=t,this.usedTimes=0}};function Eg(i,t,e,n,s,r,a){let o=new sl,l=new Xf,c=new Set,h=[],f=s.logarithmicDepthBuffer,u=s.vertexTextures,d=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function _(w,E,P,F,T){let L=F.fog,I=T.geometry,D=w.isMeshStandardMaterial?F.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||D),N=V&&V.mapping===xl?V.image.height:null,k=p[w.type];w.precision!==null&&(d=s.getMaxPrecision(w.precision),d!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",d,"instead."));let C=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,O=C!==void 0?C.length:0,z=0;I.morphAttributes.position!==void 0&&(z=1),I.morphAttributes.normal!==void 0&&(z=2),I.morphAttributes.color!==void 0&&(z=3);let U,R,H,W;if(k){let Lt=_i[k];U=Lt.vertexShader,R=Lt.fragmentShader}else U=w.vertexShader,R=w.fragmentShader,l.update(w),H=l.getVertexShaderID(w),W=l.getFragmentShaderID(w);let Y=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),$=T.isInstancedMesh===!0,B=T.isBatchedMesh===!0,X=!!w.map,Q=!!w.matcap,j=!!V,G=!!w.aoMap,nt=!!w.lightMap,lt=!!w.bumpMap,ot=!!w.normalMap,tt=!!w.displacementMap,it=!!w.emissiveMap,ft=!!w.metalnessMap,Z=!!w.roughnessMap,q=w.anisotropy>0,at=w.clearcoat>0,ht=w.dispersion>0,dt=w.iridescence>0,ut=w.sheen>0,_t=w.transmission>0,bt=q&&!!w.anisotropyMap,At=at&&!!w.clearcoatMap,gt=at&&!!w.clearcoatNormalMap,pt=at&&!!w.clearcoatRoughnessMap,Tt=dt&&!!w.iridescenceMap,It=dt&&!!w.iridescenceThicknessMap,Dt=ut&&!!w.sheenColorMap,Pt=ut&&!!w.sheenRoughnessMap,kt=!!w.specularMap,Ft=!!w.specularColorMap,Wt=!!w.specularIntensityMap,ct=_t&&!!w.transmissionMap,Mt=_t&&!!w.thicknessMap,K=!!w.gradientMap,rt=!!w.alphaMap,mt=w.alphaTest>0,yt=!!w.alphaHash,Ct=!!w.extensions,Nt=hr;w.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Nt=i.toneMapping);let Gt={shaderID:k,shaderType:w.type,shaderName:w.name,vertexShader:U,fragmentShader:R,defines:w.defines,customVertexShaderID:H,customFragmentShaderID:W,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:d,batching:B,batchingColor:B&&T._colorsTexture!==null,instancing:$,instancingColor:$&&T.instanceColor!==null,instancingMorph:$&&T.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Zo,alphaToCoverage:!!w.alphaToCoverage,map:X,matcap:Q,envMap:j,envMapMode:j&&V.mapping,envMapCubeUVHeight:N,aoMap:G,lightMap:nt,bumpMap:lt,normalMap:ot,displacementMap:u&&tt,emissiveMap:it,normalMapObjectSpace:ot&&w.normalMapType===Wp,normalMapTangentSpace:ot&&w.normalMapType===wh,metalnessMap:ft,roughnessMap:Z,anisotropy:q,anisotropyMap:bt,clearcoat:at,clearcoatMap:At,clearcoatNormalMap:gt,clearcoatRoughnessMap:pt,dispersion:ht,iridescence:dt,iridescenceMap:Tt,iridescenceThicknessMap:It,sheen:ut,sheenColorMap:Dt,sheenRoughnessMap:Pt,specularMap:kt,specularColorMap:Ft,specularIntensityMap:Wt,transmission:_t,transmissionMap:ct,thicknessMap:Mt,gradientMap:K,opaque:w.transparent===!1&&w.blending===Ro&&w.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:yt,combine:w.combine,mapUv:X&&g(w.map.channel),aoMapUv:G&&g(w.aoMap.channel),lightMapUv:nt&&g(w.lightMap.channel),bumpMapUv:lt&&g(w.bumpMap.channel),normalMapUv:ot&&g(w.normalMap.channel),displacementMapUv:tt&&g(w.displacementMap.channel),emissiveMapUv:it&&g(w.emissiveMap.channel),metalnessMapUv:ft&&g(w.metalnessMap.channel),roughnessMapUv:Z&&g(w.roughnessMap.channel),anisotropyMapUv:bt&&g(w.anisotropyMap.channel),clearcoatMapUv:At&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:gt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:It&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&g(w.sheenRoughnessMap.channel),specularMapUv:kt&&g(w.specularMap.channel),specularColorMapUv:Ft&&g(w.specularColorMap.channel),specularIntensityMapUv:Wt&&g(w.specularIntensityMap.channel),transmissionMapUv:ct&&g(w.transmissionMap.channel),thicknessMapUv:Mt&&g(w.thicknessMap.channel),alphaMapUv:rt&&g(w.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ot||q),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!I.attributes.uv&&(X||rt),fog:!!L,useFog:w.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:J,skinning:T.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:z,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:Nt,decodeVideoTexture:X&&w.map.isVideoTexture===!0&&Ee.getTransfer(w.map.colorSpace)===He,decodeVideoTextureEmissive:it&&w.emissiveMap.isVideoTexture===!0&&Ee.getTransfer(w.emissiveMap.colorSpace)===He,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===on,flipSided:w.side===Jn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ct&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ct&&w.extensions.multiDraw===!0||B)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function m(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let P in w.defines)E.push(P),E.push(w.defines[P]);return w.isRawShaderMaterial===!1&&(A(E,w),v(E,w),E.push(i.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function A(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function v(w,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let E=p[w.type],P;if(E){let F=_i[E];P=g3.clone(F.uniforms)}else P=w.uniforms;return P}function b(w,E){let P;for(let F=0,T=h.length;F<T;F++){let L=h[F];if(L.cacheKey===E){P=L,++P.usedTimes;break}}return P===void 0&&(P=new Sg(i,E,w,r),h.push(P)),P}function y(w){if(--w.usedTimes===0){let E=h.indexOf(w);h[E]=h[h.length-1],h.pop(),w.destroy()}}function M(w){l.remove(w)}function S(){l.dispose()}return{getParameters:_,getProgramCacheKey:m,getUniforms:x,acquireProgram:b,releaseProgram:y,releaseShaderCache:M,programs:h,dispose:S}}function Ag(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Cg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Au(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f,u,d,p,g,_){let m=i[t];return m===void 0?(m={id:f.id,object:f,geometry:u,material:d,groupOrder:p,renderOrder:f.renderOrder,z:g,group:_},i[t]=m):(m.id=f.id,m.object=f,m.geometry=u,m.material=d,m.groupOrder=p,m.renderOrder=f.renderOrder,m.z=g,m.group=_),t++,m}function o(f,u,d,p,g,_){let m=a(f,u,d,p,g,_);d.transmission>0?n.push(m):d.transparent===!0?s.push(m):e.push(m)}function l(f,u,d,p,g,_){let m=a(f,u,d,p,g,_);d.transmission>0?n.unshift(m):d.transparent===!0?s.unshift(m):e.unshift(m)}function c(f,u){e.length>1&&e.sort(f||Cg),n.length>1&&n.sort(u||Au),s.length>1&&s.sort(u||Au)}function h(){for(let f=t,u=i.length;f<u;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Rg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Cu,i.set(n,[a])):s>=r.length?(a=new Cu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Pg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new st,color:new Et};break;case"SpotLight":e={position:new st,direction:new st,color:new Et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new st,color:new Et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new st,skyColor:new Et,groundColor:new Et};break;case"RectAreaLight":e={color:new Et,position:new st,halfWidth:new st,halfHeight:new st};break}return i[t.id]=e,e}}}function Ig(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lg=0;function Dg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ug(i){let t=new Pg,e=Ig(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new st);let s=new st,r=new Me,a=new Me;function o(c){let h=0,f=0,u=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let d=0,p=0,g=0,_=0,m=0,A=0,v=0,x=0,b=0,y=0,M=0;c.sort(Dg);for(let w=0,E=c.length;w<E;w++){let P=c[w],F=P.color,T=P.intensity,L=P.distance,I=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=F.r*T,f+=F.g*T,u+=F.b*T;else if(P.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(P.sh.coefficients[D],T);M++}else if(P.isDirectionalLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let V=P.shadow,N=e.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.directionalShadow[d]=N,n.directionalShadowMap[d]=I,n.directionalShadowMatrix[d]=P.shadow.matrix,A++}n.directional[d]=D,d++}else if(P.isSpotLight){let D=t.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(F).multiplyScalar(T),D.distance=L,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[g]=D;let V=P.shadow;if(P.map&&(n.spotLightMap[b]=P.map,b++,V.updateMatrices(P),P.castShadow&&y++),n.spotLightMatrix[g]=V.matrix,P.castShadow){let N=e.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,n.spotShadow[g]=N,n.spotShadowMap[g]=I,x++}g++}else if(P.isRectAreaLight){let D=t.get(P);D.color.copy(F).multiplyScalar(T),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[_]=D,_++}else if(P.isPointLight){let D=t.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let V=P.shadow,N=e.get(P);N.shadowIntensity=V.intensity,N.shadowBias=V.bias,N.shadowNormalBias=V.normalBias,N.shadowRadius=V.radius,N.shadowMapSize=V.mapSize,N.shadowCameraNear=V.camera.near,N.shadowCameraFar=V.camera.far,n.pointShadow[p]=N,n.pointShadowMap[p]=I,n.pointShadowMatrix[p]=P.shadow.matrix,v++}n.point[p]=D,p++}else if(P.isHemisphereLight){let D=t.get(P);D.skyColor.copy(P.color).multiplyScalar(T),D.groundColor.copy(P.groundColor).multiplyScalar(T),n.hemi[m]=D,m++}}_>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let S=n.hash;(S.directionalLength!==d||S.pointLength!==p||S.spotLength!==g||S.rectAreaLength!==_||S.hemiLength!==m||S.numDirectionalShadows!==A||S.numPointShadows!==v||S.numSpotShadows!==x||S.numSpotMaps!==b||S.numLightProbes!==M)&&(n.directional.length=d,n.spot.length=g,n.rectArea.length=_,n.point.length=p,n.hemi.length=m,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=A,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+b-y,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=y,n.numLightProbes=M,S.directionalLength=d,S.pointLength=p,S.spotLength=g,S.rectAreaLength=_,S.hemiLength=m,S.numDirectionalShadows=A,S.numPointShadows=v,S.numSpotShadows=x,S.numSpotMaps=b,S.numLightProbes=M,n.version=Lg++)}function l(c,h){let f=0,u=0,d=0,p=0,g=0,_=h.matrixWorldInverse;for(let m=0,A=c.length;m<A;m++){let v=c[m];if(v.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(_),f++}else if(v.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(_),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(_),d++}else if(v.isRectAreaLight){let x=n.rectArea[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(_),a.identity(),r.copy(v.matrixWorld),r.premultiply(_),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),p++}else if(v.isPointLight){let x=n.point[u];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(_),u++}else if(v.isHemisphereLight){let x=n.hemi[g];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(_),g++}}}return{setup:o,setupView:l,state:n}}function Ru(i){let t=new Ug(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function kg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ru(i),t.set(s,[o])):r>=a.length?(o=new Ru(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var jf=class extends Ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yf=class extends Ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ng=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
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
}`;function Fg(i,t,e){let n=new Ga,s=new ie,r=new ie,a=new Ue,o=new jf({depthPacking:Gp}),l=new Yf,c={},h=e.maxTextureSize,f={[ur]:Jn,[Jn]:ur,[on]:on},u=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Ng,fragmentShader:zg}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let p=new Pe;p.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new le(p,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let m=this.type;this.render=function(y,M,S){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||y.length===0)return;let w=i.getRenderTarget(),E=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),F=i.state;F.setBlending(fr),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let T=m!==Fs&&this.type===Fs,L=m===Fs&&this.type!==Fs;for(let I=0,D=y.length;I<D;I++){let V=y[I],N=V.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let k=N.getFrameExtents();if(s.multiply(k),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,N.mapSize.y=r.y)),N.map===null||T===!0||L===!0){let O=this.type!==Fs?{minFilter:ki,magFilter:ki}:{};N.map!==null&&N.map.dispose(),N.map=new Ni(s.x,s.y,O),N.map.texture.name=V.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();let C=N.getViewportCount();for(let O=0;O<C;O++){let z=N.getViewport(O);a.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),F.viewport(a),N.updateMatrices(V,O),n=N.getFrustum(),x(M,S,N.camera,V,this.type)}N.isPointLightShadow!==!0&&this.type===Fs&&A(N,S),N.needsUpdate=!1}m=this.type,_.needsUpdate=!1,i.setRenderTarget(w,E,P)};function A(y,M){let S=t.update(g);u.defines.VSM_SAMPLES!==y.blurSamples&&(u.defines.VSM_SAMPLES=y.blurSamples,d.defines.VSM_SAMPLES=y.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),y.mapPass===null&&(y.mapPass=new Ni(s.x,s.y)),u.uniforms.shadow_pass.value=y.map.texture,u.uniforms.resolution.value=y.mapSize,u.uniforms.radius.value=y.radius,i.setRenderTarget(y.mapPass),i.clear(),i.renderBufferDirect(M,null,S,u,g,null),d.uniforms.shadow_pass.value=y.mapPass.texture,d.uniforms.resolution.value=y.mapSize,d.uniforms.radius.value=y.radius,i.setRenderTarget(y.map),i.clear(),i.renderBufferDirect(M,null,S,d,g,null)}function v(y,M,S,w){let E=null,P=S.isPointLight===!0?y.customDistanceMaterial:y.customDepthMaterial;if(P!==void 0)E=P;else if(E=S.isPointLight===!0?l:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0){let F=E.uuid,T=M.uuid,L=c[F];L===void 0&&(L={},c[F]=L);let I=L[T];I===void 0&&(I=E.clone(),L[T]=I,M.addEventListener("dispose",b)),E=I}if(E.visible=M.visible,E.wireframe=M.wireframe,w===Fs?E.side=M.shadowSide!==null?M.shadowSide:M.side:E.side=M.shadowSide!==null?M.shadowSide:f[M.side],E.alphaMap=M.alphaMap,E.alphaTest=M.alphaTest,E.map=M.map,E.clipShadows=M.clipShadows,E.clippingPlanes=M.clippingPlanes,E.clipIntersection=M.clipIntersection,E.displacementMap=M.displacementMap,E.displacementScale=M.displacementScale,E.displacementBias=M.displacementBias,E.wireframeLinewidth=M.wireframeLinewidth,E.linewidth=M.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let F=i.properties.get(E);F.light=S}return E}function x(y,M,S,w,E){if(y.visible===!1)return;if(y.layers.test(M.layers)&&(y.isMesh||y.isLine||y.isPoints)&&(y.castShadow||y.receiveShadow&&E===Fs)&&(!y.frustumCulled||n.intersectsObject(y))){y.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,y.matrixWorld);let T=t.update(y),L=y.material;if(Array.isArray(L)){let I=T.groups;for(let D=0,V=I.length;D<V;D++){let N=I[D],k=L[N.materialIndex];if(k&&k.visible){let C=v(y,k,w,E);y.onBeforeShadow(i,y,M,S,T,C,N),i.renderBufferDirect(S,null,T,C,y,N),y.onAfterShadow(i,y,M,S,T,C,N)}}}else if(L.visible){let I=v(y,L,w,E);y.onBeforeShadow(i,y,M,S,T,I,null),i.renderBufferDirect(S,null,T,I,y,null),y.onAfterShadow(i,y,M,S,T,I,null)}}let F=y.children;for(let T=0,L=F.length;T<L;T++)x(F[T],M,S,w,E)}function b(y){y.target.removeEventListener("dispose",b);for(let S in c){let w=c[S],E=y.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}var Og={[$1]:Q1,[K1]:nf,[tf]:sf,[Do]:ef,[Q1]:$1,[nf]:K1,[sf]:tf,[ef]:Do};function Bg(i,t){function e(){let ct=!1,Mt=new Ue,K=null,rt=new Ue(0,0,0,0);return{setMask:function(mt){K!==mt&&!ct&&(i.colorMask(mt,mt,mt,mt),K=mt)},setLocked:function(mt){ct=mt},setClear:function(mt,yt,Ct,Nt,Gt){Gt===!0&&(mt*=Nt,yt*=Nt,Ct*=Nt),Mt.set(mt,yt,Ct,Nt),rt.equals(Mt)===!1&&(i.clearColor(mt,yt,Ct,Nt),rt.copy(Mt))},reset:function(){ct=!1,K=null,rt.set(-1,0,0,0)}}}function n(){let ct=!1,Mt=!1,K=null,rt=null,mt=null;return{setReversed:function(yt){if(Mt!==yt){let Ct=t.get("EXT_clip_control");Mt?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT);let Nt=mt;mt=null,this.setClear(Nt)}Mt=yt},getReversed:function(){return Mt},setTest:function(yt){yt?Y(i.DEPTH_TEST):J(i.DEPTH_TEST)},setMask:function(yt){K!==yt&&!ct&&(i.depthMask(yt),K=yt)},setFunc:function(yt){if(Mt&&(yt=Og[yt]),rt!==yt){switch(yt){case $1:i.depthFunc(i.NEVER);break;case Q1:i.depthFunc(i.ALWAYS);break;case K1:i.depthFunc(i.LESS);break;case Do:i.depthFunc(i.LEQUAL);break;case tf:i.depthFunc(i.EQUAL);break;case ef:i.depthFunc(i.GEQUAL);break;case nf:i.depthFunc(i.GREATER);break;case sf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}rt=yt}},setLocked:function(yt){ct=yt},setClear:function(yt){mt!==yt&&(Mt&&(yt=1-yt),i.clearDepth(yt),mt=yt)},reset:function(){ct=!1,K=null,rt=null,mt=null,Mt=!1}}}function s(){let ct=!1,Mt=null,K=null,rt=null,mt=null,yt=null,Ct=null,Nt=null,Gt=null;return{setTest:function(Lt){ct||(Lt?Y(i.STENCIL_TEST):J(i.STENCIL_TEST))},setMask:function(Lt){Mt!==Lt&&!ct&&(i.stencilMask(Lt),Mt=Lt)},setFunc:function(Lt,qt,Xt){(K!==Lt||rt!==qt||mt!==Xt)&&(i.stencilFunc(Lt,qt,Xt),K=Lt,rt=qt,mt=Xt)},setOp:function(Lt,qt,Xt){(yt!==Lt||Ct!==qt||Nt!==Xt)&&(i.stencilOp(Lt,qt,Xt),yt=Lt,Ct=qt,Nt=Xt)},setLocked:function(Lt){ct=Lt},setClear:function(Lt){Gt!==Lt&&(i.clearStencil(Lt),Gt=Lt)},reset:function(){ct=!1,Mt=null,K=null,rt=null,mt=null,yt=null,Ct=null,Nt=null,Gt=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,d=[],p=null,g=!1,_=null,m=null,A=null,v=null,x=null,b=null,y=null,M=new Et(0,0,0),S=0,w=!1,E=null,P=null,F=null,T=null,L=null,I=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,V=0,N=i.getParameter(i.VERSION);N.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=V>=1):N.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=V>=2);let k=null,C={},O=i.getParameter(i.SCISSOR_BOX),z=i.getParameter(i.VIEWPORT),U=new Ue().fromArray(O),R=new Ue().fromArray(z);function H(ct,Mt,K,rt){let mt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(ct,yt),i.texParameteri(ct,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(ct,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ct=0;Ct<K;Ct++)ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,rt,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(Mt+Ct,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return yt}let W={};W[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Y(i.DEPTH_TEST),a.setFunc(Do),lt(!1),ot(I0),Y(i.CULL_FACE),G(fr);function Y(ct){h[ct]!==!0&&(i.enable(ct),h[ct]=!0)}function J(ct){h[ct]!==!1&&(i.disable(ct),h[ct]=!1)}function $(ct,Mt){return f[ct]!==Mt?(i.bindFramebuffer(ct,Mt),f[ct]=Mt,ct===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Mt),ct===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function B(ct,Mt){let K=d,rt=!1;if(ct){K=u.get(Mt),K===void 0&&(K=[],u.set(Mt,K));let mt=ct.textures;if(K.length!==mt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ct=mt.length;yt<Ct;yt++)K[yt]=i.COLOR_ATTACHMENT0+yt;K.length=mt.length,rt=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,rt=!0);rt&&i.drawBuffers(K)}function X(ct){return p!==ct?(i.useProgram(ct),p=ct,!0):!1}let Q={[Gr]:i.FUNC_ADD,[pp]:i.FUNC_SUBTRACT,[mp]:i.FUNC_REVERSE_SUBTRACT};Q[gp]=i.MIN,Q[xp]=i.MAX;let j={[vp]:i.ZERO,[yp]:i.ONE,[bp]:i.SRC_COLOR,[Z1]:i.SRC_ALPHA,[Ep]:i.SRC_ALPHA_SATURATE,[Sp]:i.DST_COLOR,[Mp]:i.DST_ALPHA,[_p]:i.ONE_MINUS_SRC_COLOR,[J1]:i.ONE_MINUS_SRC_ALPHA,[Tp]:i.ONE_MINUS_DST_COLOR,[wp]:i.ONE_MINUS_DST_ALPHA,[Ap]:i.CONSTANT_COLOR,[Cp]:i.ONE_MINUS_CONSTANT_COLOR,[Rp]:i.CONSTANT_ALPHA,[Pp]:i.ONE_MINUS_CONSTANT_ALPHA};function G(ct,Mt,K,rt,mt,yt,Ct,Nt,Gt,Lt){if(ct===fr){g===!0&&(J(i.BLEND),g=!1);return}if(g===!1&&(Y(i.BLEND),g=!0),ct!==dp){if(ct!==_||Lt!==w){if((m!==Gr||x!==Gr)&&(i.blendEquation(i.FUNC_ADD),m=Gr,x=Gr),Lt)switch(ct){case Ro:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.ONE,i.ONE);break;case L0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case D0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",ct);break}else switch(ct){case Ro:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case L0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case D0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",ct);break}A=null,v=null,b=null,y=null,M.set(0,0,0),S=0,_=ct,w=Lt}return}mt=mt||Mt,yt=yt||K,Ct=Ct||rt,(Mt!==m||mt!==x)&&(i.blendEquationSeparate(Q[Mt],Q[mt]),m=Mt,x=mt),(K!==A||rt!==v||yt!==b||Ct!==y)&&(i.blendFuncSeparate(j[K],j[rt],j[yt],j[Ct]),A=K,v=rt,b=yt,y=Ct),(Nt.equals(M)===!1||Gt!==S)&&(i.blendColor(Nt.r,Nt.g,Nt.b,Gt),M.copy(Nt),S=Gt),_=ct,w=!1}function nt(ct,Mt){ct.side===on?J(i.CULL_FACE):Y(i.CULL_FACE);let K=ct.side===Jn;Mt&&(K=!K),lt(K),ct.blending===Ro&&ct.transparent===!1?G(fr):G(ct.blending,ct.blendEquation,ct.blendSrc,ct.blendDst,ct.blendEquationAlpha,ct.blendSrcAlpha,ct.blendDstAlpha,ct.blendColor,ct.blendAlpha,ct.premultipliedAlpha),a.setFunc(ct.depthFunc),a.setTest(ct.depthTest),a.setMask(ct.depthWrite),r.setMask(ct.colorWrite);let rt=ct.stencilWrite;o.setTest(rt),rt&&(o.setMask(ct.stencilWriteMask),o.setFunc(ct.stencilFunc,ct.stencilRef,ct.stencilFuncMask),o.setOp(ct.stencilFail,ct.stencilZFail,ct.stencilZPass)),it(ct.polygonOffset,ct.polygonOffsetFactor,ct.polygonOffsetUnits),ct.alphaToCoverage===!0?Y(i.SAMPLE_ALPHA_TO_COVERAGE):J(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(ct){E!==ct&&(ct?i.frontFace(i.CW):i.frontFace(i.CCW),E=ct)}function ot(ct){ct!==hp?(Y(i.CULL_FACE),ct!==P&&(ct===I0?i.cullFace(i.BACK):ct===up?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):J(i.CULL_FACE),P=ct}function tt(ct){ct!==F&&(D&&i.lineWidth(ct),F=ct)}function it(ct,Mt,K){ct?(Y(i.POLYGON_OFFSET_FILL),(T!==Mt||L!==K)&&(i.polygonOffset(Mt,K),T=Mt,L=K)):J(i.POLYGON_OFFSET_FILL)}function ft(ct){ct?Y(i.SCISSOR_TEST):J(i.SCISSOR_TEST)}function Z(ct){ct===void 0&&(ct=i.TEXTURE0+I-1),k!==ct&&(i.activeTexture(ct),k=ct)}function q(ct,Mt,K){K===void 0&&(k===null?K=i.TEXTURE0+I-1:K=k);let rt=C[K];rt===void 0&&(rt={type:void 0,texture:void 0},C[K]=rt),(rt.type!==ct||rt.texture!==Mt)&&(k!==K&&(i.activeTexture(K),k=K),i.bindTexture(ct,Mt||W[ct]),rt.type=ct,rt.texture=Mt)}function at(){let ct=C[k];ct!==void 0&&ct.type!==void 0&&(i.bindTexture(ct.type,null),ct.type=void 0,ct.texture=void 0)}function ht(){try{i.compressedTexImage2D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function ut(){try{i.texSubImage2D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function _t(){try{i.texSubImage3D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function At(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function gt(){try{i.texStorage2D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function pt(){try{i.texStorage3D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function It(){try{i.texImage3D.apply(i,arguments)}catch(ct){console.error("THREE.WebGLState:",ct)}}function Dt(ct){U.equals(ct)===!1&&(i.scissor(ct.x,ct.y,ct.z,ct.w),U.copy(ct))}function Pt(ct){R.equals(ct)===!1&&(i.viewport(ct.x,ct.y,ct.z,ct.w),R.copy(ct))}function kt(ct,Mt){let K=c.get(Mt);K===void 0&&(K=new WeakMap,c.set(Mt,K));let rt=K.get(ct);rt===void 0&&(rt=i.getUniformBlockIndex(Mt,ct.name),K.set(ct,rt))}function Ft(ct,Mt){let rt=c.get(Mt).get(ct);l.get(Mt)!==rt&&(i.uniformBlockBinding(Mt,rt,ct.__bindingPointIndex),l.set(Mt,rt))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,C={},f={},u=new WeakMap,d=[],p=null,g=!1,_=null,m=null,A=null,v=null,x=null,b=null,y=null,M=new Et(0,0,0),S=0,w=!1,E=null,P=null,F=null,T=null,L=null,U.set(0,0,i.canvas.width,i.canvas.height),R.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Y,disable:J,bindFramebuffer:$,drawBuffers:B,useProgram:X,setBlending:G,setMaterial:nt,setFlipSided:lt,setCullFace:ot,setLineWidth:tt,setPolygonOffset:it,setScissorTest:ft,activeTexture:Z,bindTexture:q,unbindTexture:at,compressedTexImage2D:ht,compressedTexImage3D:dt,texImage2D:Tt,texImage3D:It,updateUBOMapping:kt,uniformBlockBinding:Ft,texStorage2D:gt,texStorage3D:pt,texSubImage2D:ut,texSubImage3D:_t,compressedTexSubImage2D:bt,compressedTexSubImage3D:At,scissor:Dt,viewport:Pt,reset:Wt}}function Pu(i,t,e,n){let s=Vg(n);switch(e){case Ku:return i*t;case ed:return i*t;case nd:return i*t*2;case yh:return i*t/s.components*s.byteLength;case bh:return i*t/s.components*s.byteLength;case id:return i*t*2/s.components*s.byteLength;case _h:return i*t*2/s.components*s.byteLength;case td:return i*t*3/s.components*s.byteLength;case Wi:return i*t*4/s.components*s.byteLength;case Mh:return i*t*4/s.components*s.byteLength;case Yc:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Jc:case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lf:case hf:return Math.max(i,16)*Math.max(t,8)/4;case cf:case ff:return Math.max(i,8)*Math.max(t,8)/2;case uf:case df:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gf:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case xf:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vf:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yf:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _f:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Mf:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Sf:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Tf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ef:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Af:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qc:case Rf:case Pf:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sd:case If:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lf:case Df:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vg(i){switch(i){case Hs:case Ju:return{byteLength:1,components:1};case Ha:case $u:case ja:return{byteLength:2,components:1};case xh:case vh:return{byteLength:2,components:4};case as:case gh:case os:return{byteLength:4,components:1};case Qu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Hg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,f,u=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(Z,q){return d?new OffscreenCanvas(Z,q):nl("canvas")}function g(Z,q,at){let ht=1,dt=ft(Z);if((dt.width>at||dt.height>at)&&(ht=at/Math.max(dt.width,dt.height)),ht<1)if(typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&Z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&Z instanceof ImageBitmap||typeof VideoFrame<"u"&&Z instanceof VideoFrame){let ut=Math.floor(ht*dt.width),_t=Math.floor(ht*dt.height);f===void 0&&(f=p(ut,_t));let bt=q?p(ut,_t):f;return bt.width=ut,bt.height=_t,bt.getContext("2d").drawImage(Z,0,0,ut,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+ut+"x"+_t+")."),bt}else return"data"in Z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),Z;return Z}function _(Z){return Z.generateMipmaps}function m(Z){i.generateMipmap(Z)}function A(Z){return Z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:Z.isWebGL3DRenderTarget?i.TEXTURE_3D:Z.isWebGLArrayRenderTarget||Z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(Z,q,at,ht,dt=!1){if(Z!==null){if(i[Z]!==void 0)return i[Z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+Z+"'")}let ut=q;if(q===i.RED&&(at===i.FLOAT&&(ut=i.R32F),at===i.HALF_FLOAT&&(ut=i.R16F),at===i.UNSIGNED_BYTE&&(ut=i.R8)),q===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(ut=i.R8UI),at===i.UNSIGNED_SHORT&&(ut=i.R16UI),at===i.UNSIGNED_INT&&(ut=i.R32UI),at===i.BYTE&&(ut=i.R8I),at===i.SHORT&&(ut=i.R16I),at===i.INT&&(ut=i.R32I)),q===i.RG&&(at===i.FLOAT&&(ut=i.RG32F),at===i.HALF_FLOAT&&(ut=i.RG16F),at===i.UNSIGNED_BYTE&&(ut=i.RG8)),q===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(ut=i.RG8UI),at===i.UNSIGNED_SHORT&&(ut=i.RG16UI),at===i.UNSIGNED_INT&&(ut=i.RG32UI),at===i.BYTE&&(ut=i.RG8I),at===i.SHORT&&(ut=i.RG16I),at===i.INT&&(ut=i.RG32I)),q===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),at===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),at===i.UNSIGNED_INT&&(ut=i.RGB32UI),at===i.BYTE&&(ut=i.RGB8I),at===i.SHORT&&(ut=i.RGB16I),at===i.INT&&(ut=i.RGB32I)),q===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),at===i.UNSIGNED_INT&&(ut=i.RGBA32UI),at===i.BYTE&&(ut=i.RGBA8I),at===i.SHORT&&(ut=i.RGBA16I),at===i.INT&&(ut=i.RGBA32I)),q===i.RGB&&at===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),q===i.RGBA){let _t=dt?vl:Ee.getTransfer(ht);at===i.FLOAT&&(ut=i.RGBA32F),at===i.HALF_FLOAT&&(ut=i.RGBA16F),at===i.UNSIGNED_BYTE&&(ut=_t===He?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function x(Z,q){let at;return Z?q===null||q===as||q===No?at=i.DEPTH24_STENCIL8:q===os?at=i.DEPTH32F_STENCIL8:q===Ha&&(at=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):q===null||q===as||q===No?at=i.DEPTH_COMPONENT24:q===os?at=i.DEPTH_COMPONENT32F:q===Ha&&(at=i.DEPTH_COMPONENT16),at}function b(Z,q){return _(Z)===!0||Z.isFramebufferTexture&&Z.minFilter!==ki&&Z.minFilter!==Mi?Math.log2(Math.max(q.width,q.height))+1:Z.mipmaps!==void 0&&Z.mipmaps.length>0?Z.mipmaps.length:Z.isCompressedTexture&&Array.isArray(Z.image)?q.mipmaps.length:1}function y(Z){let q=Z.target;q.removeEventListener("dispose",y),S(q),q.isVideoTexture&&h.delete(q)}function M(Z){let q=Z.target;q.removeEventListener("dispose",M),E(q)}function S(Z){let q=n.get(Z);if(q.__webglInit===void 0)return;let at=Z.source,ht=u.get(at);if(ht){let dt=ht[q.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&w(Z),Object.keys(ht).length===0&&u.delete(at)}n.remove(Z)}function w(Z){let q=n.get(Z);i.deleteTexture(q.__webglTexture);let at=Z.source,ht=u.get(at);delete ht[q.__cacheKey],a.memory.textures--}function E(Z){let q=n.get(Z);if(Z.depthTexture&&(Z.depthTexture.dispose(),n.remove(Z.depthTexture)),Z.isWebGLCubeRenderTarget)for(let ht=0;ht<6;ht++){if(Array.isArray(q.__webglFramebuffer[ht]))for(let dt=0;dt<q.__webglFramebuffer[ht].length;dt++)i.deleteFramebuffer(q.__webglFramebuffer[ht][dt]);else i.deleteFramebuffer(q.__webglFramebuffer[ht]);q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer[ht])}else{if(Array.isArray(q.__webglFramebuffer))for(let ht=0;ht<q.__webglFramebuffer.length;ht++)i.deleteFramebuffer(q.__webglFramebuffer[ht]);else i.deleteFramebuffer(q.__webglFramebuffer);if(q.__webglDepthbuffer&&i.deleteRenderbuffer(q.__webglDepthbuffer),q.__webglMultisampledFramebuffer&&i.deleteFramebuffer(q.__webglMultisampledFramebuffer),q.__webglColorRenderbuffer)for(let ht=0;ht<q.__webglColorRenderbuffer.length;ht++)q.__webglColorRenderbuffer[ht]&&i.deleteRenderbuffer(q.__webglColorRenderbuffer[ht]);q.__webglDepthRenderbuffer&&i.deleteRenderbuffer(q.__webglDepthRenderbuffer)}let at=Z.textures;for(let ht=0,dt=at.length;ht<dt;ht++){let ut=n.get(at[ht]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),a.memory.textures--),n.remove(at[ht])}n.remove(Z)}let P=0;function F(){P=0}function T(){let Z=P;return Z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+Z+" texture units while this GPU supports only "+s.maxTextures),P+=1,Z}function L(Z){let q=[];return q.push(Z.wrapS),q.push(Z.wrapT),q.push(Z.wrapR||0),q.push(Z.magFilter),q.push(Z.minFilter),q.push(Z.anisotropy),q.push(Z.internalFormat),q.push(Z.format),q.push(Z.type),q.push(Z.generateMipmaps),q.push(Z.premultiplyAlpha),q.push(Z.flipY),q.push(Z.unpackAlignment),q.push(Z.colorSpace),q.join()}function I(Z,q){let at=n.get(Z);if(Z.isVideoTexture&&tt(Z),Z.isRenderTargetTexture===!1&&Z.version>0&&at.__version!==Z.version){let ht=Z.image;if(ht===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ht.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(at,Z,q);return}}e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+q)}function D(Z,q){let at=n.get(Z);if(Z.version>0&&at.__version!==Z.version){R(at,Z,q);return}e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+q)}function V(Z,q){let at=n.get(Z);if(Z.version>0&&at.__version!==Z.version){R(at,Z,q);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+q)}function N(Z,q){let at=n.get(Z);if(Z.version>0&&at.__version!==Z.version){H(at,Z,q);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+q)}let k={[Xi]:i.REPEAT,[qr]:i.CLAMP_TO_EDGE,[af]:i.MIRRORED_REPEAT},C={[ki]:i.NEAREST,[Vp]:i.NEAREST_MIPMAP_NEAREST,[yc]:i.NEAREST_MIPMAP_LINEAR,[Mi]:i.LINEAR,[p1]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},O={[Xp]:i.NEVER,[$p]:i.ALWAYS,[qp]:i.LESS,[rd]:i.LEQUAL,[jp]:i.EQUAL,[Jp]:i.GEQUAL,[Yp]:i.GREATER,[Zp]:i.NOTEQUAL};function z(Z,q){if(q.type===os&&t.has("OES_texture_float_linear")===!1&&(q.magFilter===Mi||q.magFilter===p1||q.magFilter===yc||q.magFilter===Ui||q.minFilter===Mi||q.minFilter===p1||q.minFilter===yc||q.minFilter===Ui)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(Z,i.TEXTURE_WRAP_S,k[q.wrapS]),i.texParameteri(Z,i.TEXTURE_WRAP_T,k[q.wrapT]),(Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(Z,i.TEXTURE_WRAP_R,k[q.wrapR]),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,C[q.magFilter]),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,C[q.minFilter]),q.compareFunction&&(i.texParameteri(Z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(Z,i.TEXTURE_COMPARE_FUNC,O[q.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(q.magFilter===ki||q.minFilter!==yc&&q.minFilter!==Ui||q.type===os&&t.has("OES_texture_float_linear")===!1)return;if(q.anisotropy>1||n.get(q).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(Z,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(q.anisotropy,s.getMaxAnisotropy())),n.get(q).__currentAnisotropy=q.anisotropy}}}function U(Z,q){let at=!1;Z.__webglInit===void 0&&(Z.__webglInit=!0,q.addEventListener("dispose",y));let ht=q.source,dt=u.get(ht);dt===void 0&&(dt={},u.set(ht,dt));let ut=L(q);if(ut!==Z.__cacheKey){dt[ut]===void 0&&(dt[ut]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,at=!0),dt[ut].usedTimes++;let _t=dt[Z.__cacheKey];_t!==void 0&&(dt[Z.__cacheKey].usedTimes--,_t.usedTimes===0&&w(q)),Z.__cacheKey=ut,Z.__webglTexture=dt[ut].texture}return at}function R(Z,q,at){let ht=i.TEXTURE_2D;(q.isDataArrayTexture||q.isCompressedArrayTexture)&&(ht=i.TEXTURE_2D_ARRAY),q.isData3DTexture&&(ht=i.TEXTURE_3D);let dt=U(Z,q),ut=q.source;e.bindTexture(ht,Z.__webglTexture,i.TEXTURE0+at);let _t=n.get(ut);if(ut.version!==_t.__version||dt===!0){e.activeTexture(i.TEXTURE0+at);let bt=Ee.getPrimaries(Ee.workingColorSpace),At=q.colorSpace===lr?null:Ee.getPrimaries(q.colorSpace),gt=q.colorSpace===lr||bt===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,q.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,q.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let pt=g(q.image,!1,s.maxTextureSize);pt=it(q,pt);let Tt=r.convert(q.format,q.colorSpace),It=r.convert(q.type),Dt=v(q.internalFormat,Tt,It,q.colorSpace,q.isVideoTexture);z(ht,q);let Pt,kt=q.mipmaps,Ft=q.isVideoTexture!==!0,Wt=_t.__version===void 0||dt===!0,ct=ut.dataReady,Mt=b(q,pt);if(q.isDepthTexture)Dt=x(q.format===zo,q.type),Wt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,Dt,pt.width,pt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,pt.width,pt.height,0,Tt,It,null));else if(q.isDataTexture)if(kt.length>0){Ft&&Wt&&e.texStorage2D(i.TEXTURE_2D,Mt,Dt,kt[0].width,kt[0].height);for(let K=0,rt=kt.length;K<rt;K++)Pt=kt[K],Ft?ct&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Pt.width,Pt.height,Tt,It,Pt.data):e.texImage2D(i.TEXTURE_2D,K,Dt,Pt.width,Pt.height,0,Tt,It,Pt.data);q.generateMipmaps=!1}else Ft?(Wt&&e.texStorage2D(i.TEXTURE_2D,Mt,Dt,pt.width,pt.height),ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt.width,pt.height,Tt,It,pt.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,pt.width,pt.height,0,Tt,It,pt.data);else if(q.isCompressedTexture)if(q.isCompressedArrayTexture){Ft&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Dt,kt[0].width,kt[0].height,pt.depth);for(let K=0,rt=kt.length;K<rt;K++)if(Pt=kt[K],q.format!==Wi)if(Tt!==null)if(Ft){if(ct)if(q.layerUpdates.size>0){let mt=Pu(Pt.width,Pt.height,q.format,q.type);for(let yt of q.layerUpdates){let Ct=Pt.data.subarray(yt*mt/Pt.data.BYTES_PER_ELEMENT,(yt+1)*mt/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,yt,Pt.width,Pt.height,1,Tt,Ct)}q.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Pt.width,Pt.height,pt.depth,Tt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Dt,Pt.width,Pt.height,pt.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Pt.width,Pt.height,pt.depth,Tt,It,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Dt,Pt.width,Pt.height,pt.depth,0,Tt,It,Pt.data)}else{Ft&&Wt&&e.texStorage2D(i.TEXTURE_2D,Mt,Dt,kt[0].width,kt[0].height);for(let K=0,rt=kt.length;K<rt;K++)Pt=kt[K],q.format!==Wi?Tt!==null?Ft?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Pt.width,Pt.height,Tt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Dt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?ct&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Pt.width,Pt.height,Tt,It,Pt.data):e.texImage2D(i.TEXTURE_2D,K,Dt,Pt.width,Pt.height,0,Tt,It,Pt.data)}else if(q.isDataArrayTexture)if(Ft){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Dt,pt.width,pt.height,pt.depth),ct)if(q.layerUpdates.size>0){let K=Pu(pt.width,pt.height,q.format,q.type);for(let rt of q.layerUpdates){let mt=pt.data.subarray(rt*K/pt.data.BYTES_PER_ELEMENT,(rt+1)*K/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,rt,pt.width,pt.height,1,Tt,It,mt)}q.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Tt,It,pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,pt.width,pt.height,pt.depth,0,Tt,It,pt.data);else if(q.isData3DTexture)Ft?(Wt&&e.texStorage3D(i.TEXTURE_3D,Mt,Dt,pt.width,pt.height,pt.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Tt,It,pt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,pt.width,pt.height,pt.depth,0,Tt,It,pt.data);else if(q.isFramebufferTexture){if(Wt)if(Ft)e.texStorage2D(i.TEXTURE_2D,Mt,Dt,pt.width,pt.height);else{let K=pt.width,rt=pt.height;for(let mt=0;mt<Mt;mt++)e.texImage2D(i.TEXTURE_2D,mt,Dt,K,rt,0,Tt,It,null),K>>=1,rt>>=1}}else if(kt.length>0){if(Ft&&Wt){let K=ft(kt[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Dt,K.width,K.height)}for(let K=0,rt=kt.length;K<rt;K++)Pt=kt[K],Ft?ct&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Tt,It,Pt):e.texImage2D(i.TEXTURE_2D,K,Dt,Tt,It,Pt);q.generateMipmaps=!1}else if(Ft){if(Wt){let K=ft(pt);e.texStorage2D(i.TEXTURE_2D,Mt,Dt,K.width,K.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,It,pt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,Tt,It,pt);_(q)&&m(ht),_t.__version=ut.version,q.onUpdate&&q.onUpdate(q)}Z.__version=q.version}function H(Z,q,at){if(q.image.length!==6)return;let ht=U(Z,q),dt=q.source;e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+at);let ut=n.get(dt);if(dt.version!==ut.__version||ht===!0){e.activeTexture(i.TEXTURE0+at);let _t=Ee.getPrimaries(Ee.workingColorSpace),bt=q.colorSpace===lr?null:Ee.getPrimaries(q.colorSpace),At=q.colorSpace===lr||_t===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,q.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,q.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let gt=q.isCompressedTexture||q.image[0].isCompressedTexture,pt=q.image[0]&&q.image[0].isDataTexture,Tt=[];for(let rt=0;rt<6;rt++)!gt&&!pt?Tt[rt]=g(q.image[rt],!0,s.maxCubemapSize):Tt[rt]=pt?q.image[rt].image:q.image[rt],Tt[rt]=it(q,Tt[rt]);let It=Tt[0],Dt=r.convert(q.format,q.colorSpace),Pt=r.convert(q.type),kt=v(q.internalFormat,Dt,Pt,q.colorSpace),Ft=q.isVideoTexture!==!0,Wt=ut.__version===void 0||ht===!0,ct=dt.dataReady,Mt=b(q,It);z(i.TEXTURE_CUBE_MAP,q);let K;if(gt){Ft&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,kt,It.width,It.height);for(let rt=0;rt<6;rt++){K=Tt[rt].mipmaps;for(let mt=0;mt<K.length;mt++){let yt=K[mt];q.format!==Wi?Dt!==null?Ft?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt,0,0,yt.width,yt.height,Dt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt,kt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt,0,0,yt.width,yt.height,Dt,Pt,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt,kt,yt.width,yt.height,0,Dt,Pt,yt.data)}}}else{if(K=q.mipmaps,Ft&&Wt){K.length>0&&Mt++;let rt=ft(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,kt,rt.width,rt.height)}for(let rt=0;rt<6;rt++)if(pt){Ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Tt[rt].width,Tt[rt].height,Dt,Pt,Tt[rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,kt,Tt[rt].width,Tt[rt].height,0,Dt,Pt,Tt[rt].data);for(let mt=0;mt<K.length;mt++){let Ct=K[mt].image[rt].image;Ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt+1,0,0,Ct.width,Ct.height,Dt,Pt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt+1,kt,Ct.width,Ct.height,0,Dt,Pt,Ct.data)}}else{Ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,0,0,Dt,Pt,Tt[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0,kt,Dt,Pt,Tt[rt]);for(let mt=0;mt<K.length;mt++){let yt=K[mt];Ft?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt+1,0,0,Dt,Pt,yt.image[rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,mt+1,kt,Dt,Pt,yt.image[rt])}}}_(q)&&m(i.TEXTURE_CUBE_MAP),ut.__version=dt.version,q.onUpdate&&q.onUpdate(q)}Z.__version=q.version}function W(Z,q,at,ht,dt,ut){let _t=r.convert(at.format,at.colorSpace),bt=r.convert(at.type),At=v(at.internalFormat,_t,bt,at.colorSpace),gt=n.get(q),pt=n.get(at);if(pt.__renderTarget=q,!gt.__hasExternalTextures){let Tt=Math.max(1,q.width>>ut),It=Math.max(1,q.height>>ut);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,ut,At,Tt,It,q.depth,0,_t,bt,null):e.texImage2D(dt,ut,At,Tt,It,0,_t,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,Z),ot(q)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,dt,pt.__webglTexture,0,lt(q)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ht,dt,pt.__webglTexture,ut),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(Z,q,at){if(i.bindRenderbuffer(i.RENDERBUFFER,Z),q.depthBuffer){let ht=q.depthTexture,dt=ht&&ht.isDepthTexture?ht.type:null,ut=x(q.stencilBuffer,dt),_t=q.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=lt(q);ot(q)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,ut,q.width,q.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,ut,q.width,q.height):i.renderbufferStorage(i.RENDERBUFFER,ut,q.width,q.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,Z)}else{let ht=q.textures;for(let dt=0;dt<ht.length;dt++){let ut=ht[dt],_t=r.convert(ut.format,ut.colorSpace),bt=r.convert(ut.type),At=v(ut.internalFormat,_t,bt,ut.colorSpace),gt=lt(q);at&&ot(q)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,At,q.width,q.height):ot(q)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,At,q.width,q.height):i.renderbufferStorage(i.RENDERBUFFER,At,q.width,q.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(Z,q){if(q&&q.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,Z),!(q.depthTexture&&q.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ht=n.get(q.depthTexture);ht.__renderTarget=q,(!ht.__webglTexture||q.depthTexture.image.width!==q.width||q.depthTexture.image.height!==q.height)&&(q.depthTexture.image.width=q.width,q.depthTexture.image.height=q.height,q.depthTexture.needsUpdate=!0),I(q.depthTexture,0);let dt=ht.__webglTexture,ut=lt(q);if(q.depthTexture.format===Po)ot(q)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,dt,0);else if(q.depthTexture.format===zo)ot(q)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,dt,0);else throw new Error("Unknown depthTexture format")}function $(Z){let q=n.get(Z),at=Z.isWebGLCubeRenderTarget===!0;if(q.__boundDepthTexture!==Z.depthTexture){let ht=Z.depthTexture;if(q.__depthDisposeCallback&&q.__depthDisposeCallback(),ht){let dt=()=>{delete q.__boundDepthTexture,delete q.__depthDisposeCallback,ht.removeEventListener("dispose",dt)};ht.addEventListener("dispose",dt),q.__depthDisposeCallback=dt}q.__boundDepthTexture=ht}if(Z.depthTexture&&!q.__autoAllocateDepthBuffer){if(at)throw new Error("target.depthTexture not supported in Cube render targets");J(q.__webglFramebuffer,Z)}else if(at){q.__webglDepthbuffer=[];for(let ht=0;ht<6;ht++)if(e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer[ht]),q.__webglDepthbuffer[ht]===void 0)q.__webglDepthbuffer[ht]=i.createRenderbuffer(),Y(q.__webglDepthbuffer[ht],Z,!1);else{let dt=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=q.__webglDepthbuffer[ht];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,ut)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),q.__webglDepthbuffer===void 0)q.__webglDepthbuffer=i.createRenderbuffer(),Y(q.__webglDepthbuffer,Z,!1);else{let ht=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=q.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ht,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function B(Z,q,at){let ht=n.get(Z);q!==void 0&&W(ht.__webglFramebuffer,Z,Z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&$(Z)}function X(Z){let q=Z.texture,at=n.get(Z),ht=n.get(q);Z.addEventListener("dispose",M);let dt=Z.textures,ut=Z.isWebGLCubeRenderTarget===!0,_t=dt.length>1;if(_t||(ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture()),ht.__version=q.version,a.memory.textures++),ut){at.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(q.mipmaps&&q.mipmaps.length>0){at.__webglFramebuffer[bt]=[];for(let At=0;At<q.mipmaps.length;At++)at.__webglFramebuffer[bt][At]=i.createFramebuffer()}else at.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(q.mipmaps&&q.mipmaps.length>0){at.__webglFramebuffer=[];for(let bt=0;bt<q.mipmaps.length;bt++)at.__webglFramebuffer[bt]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(_t)for(let bt=0,At=dt.length;bt<At;bt++){let gt=n.get(dt[bt]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(Z.samples>0&&ot(Z)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let bt=0;bt<dt.length;bt++){let At=dt[bt];at.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[bt]);let gt=r.convert(At.format,At.colorSpace),pt=r.convert(At.type),Tt=v(At.internalFormat,gt,pt,At.colorSpace,Z.isXRRenderTarget===!0),It=lt(Z);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,Tt,Z.width,Z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,at.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),Z.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),Y(at.__webglDepthRenderbuffer,Z,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture),z(i.TEXTURE_CUBE_MAP,q);for(let bt=0;bt<6;bt++)if(q.mipmaps&&q.mipmaps.length>0)for(let At=0;At<q.mipmaps.length;At++)W(at.__webglFramebuffer[bt][At],Z,q,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,At);else W(at.__webglFramebuffer[bt],Z,q,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);_(q)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let bt=0,At=dt.length;bt<At;bt++){let gt=dt[bt],pt=n.get(gt);e.bindTexture(i.TEXTURE_2D,pt.__webglTexture),z(i.TEXTURE_2D,gt),W(at.__webglFramebuffer,Z,gt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),_(gt)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((Z.isWebGL3DRenderTarget||Z.isWebGLArrayRenderTarget)&&(bt=Z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,ht.__webglTexture),z(bt,q),q.mipmaps&&q.mipmaps.length>0)for(let At=0;At<q.mipmaps.length;At++)W(at.__webglFramebuffer[At],Z,q,i.COLOR_ATTACHMENT0,bt,At);else W(at.__webglFramebuffer,Z,q,i.COLOR_ATTACHMENT0,bt,0);_(q)&&m(bt),e.unbindTexture()}Z.depthBuffer&&$(Z)}function Q(Z){let q=Z.textures;for(let at=0,ht=q.length;at<ht;at++){let dt=q[at];if(_(dt)){let ut=A(Z),_t=n.get(dt).__webglTexture;e.bindTexture(ut,_t),m(ut),e.unbindTexture()}}}let j=[],G=[];function nt(Z){if(Z.samples>0){if(ot(Z)===!1){let q=Z.textures,at=Z.width,ht=Z.height,dt=i.COLOR_BUFFER_BIT,ut=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(Z),bt=q.length>1;if(bt)for(let At=0;At<q.length;At++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let At=0;At<q.length;At++){if(Z.resolveDepthBuffer&&(Z.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),Z.stencilBuffer&&Z.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[At]);let gt=n.get(q[At]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,gt,0)}i.blitFramebuffer(0,0,at,ht,0,0,at,ht,dt,i.NEAREST),l===!0&&(j.length=0,G.length=0,j.push(i.COLOR_ATTACHMENT0+At),Z.depthBuffer&&Z.resolveDepthBuffer===!1&&(j.push(ut),G.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,G)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,j))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let At=0;At<q.length;At++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,_t.__webglColorRenderbuffer[At]);let gt=n.get(q[At]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.TEXTURE_2D,gt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(Z.depthBuffer&&Z.resolveDepthBuffer===!1&&l){let q=Z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[q])}}}function lt(Z){return Math.min(s.maxSamples,Z.samples)}function ot(Z){let q=n.get(Z);return Z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&q.__useRenderToTexture!==!1}function tt(Z){let q=a.render.frame;h.get(Z)!==q&&(h.set(Z,q),Z.update())}function it(Z,q){let at=Z.colorSpace,ht=Z.format,dt=Z.type;return Z.isCompressedTexture===!0||Z.isVideoTexture===!0||at!==Zo&&at!==lr&&(Ee.getTransfer(at)===He?(ht!==Wi||dt!==Hs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",at)),q}function ft(Z){return typeof HTMLImageElement<"u"&&Z instanceof HTMLImageElement?(c.width=Z.naturalWidth||Z.width,c.height=Z.naturalHeight||Z.height):typeof VideoFrame<"u"&&Z instanceof VideoFrame?(c.width=Z.displayWidth,c.height=Z.displayHeight):(c.width=Z.width,c.height=Z.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=F,this.setTexture2D=I,this.setTexture2DArray=D,this.setTexture3D=V,this.setTextureCube=N,this.rebindTextures=B,this.setupRenderTarget=X,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=nt,this.setupDepthRenderbuffer=$,this.setupFrameBufferTexture=W,this.useMultisampledRTT=ot}function Gg(i,t){function e(n,s=lr){let r,a=Ee.getTransfer(s);if(n===Hs)return i.UNSIGNED_BYTE;if(n===xh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===vh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ju)return i.BYTE;if(n===$u)return i.SHORT;if(n===Ha)return i.UNSIGNED_SHORT;if(n===gh)return i.INT;if(n===as)return i.UNSIGNED_INT;if(n===os)return i.FLOAT;if(n===ja)return i.HALF_FLOAT;if(n===Ku)return i.ALPHA;if(n===td)return i.RGB;if(n===Wi)return i.RGBA;if(n===ed)return i.LUMINANCE;if(n===nd)return i.LUMINANCE_ALPHA;if(n===Po)return i.DEPTH_COMPONENT;if(n===zo)return i.DEPTH_STENCIL;if(n===yh)return i.RED;if(n===bh)return i.RED_INTEGER;if(n===id)return i.RG;if(n===_h)return i.RG_INTEGER;if(n===Mh)return i.RGBA_INTEGER;if(n===Yc||n===Zc||n===Jc||n===$c)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Yc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Jc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===$c)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Yc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Zc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Jc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===$c)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cf||n===lf||n===ff||n===hf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===lf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ff)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===hf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===uf||n===df||n===pf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===uf||n===df)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===mf||n===gf||n===xf||n===vf||n===yf||n===bf||n===_f||n===Mf||n===wf||n===Sf||n===Tf||n===Ef||n===Af||n===Cf)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===mf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_f)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Mf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Sf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ef)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Af)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cf)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qc||n===Rf||n===Pf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Qc)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Rf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sd||n===If||n===Lf||n===Df)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===If)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Lf)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Df)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===No?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Zf=class extends Zn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},jt=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wg={type:"move"},Va=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new st,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new st),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new st,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new st),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let g of t.hand.values()){let _=e.getJointPose(g,n),m=this._getHandJoint(c,g);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,p=.005;c.inputState.pinching&&u>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Wg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qg=`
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

}`,Jf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new $n,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new zn({vertexShader:Xg,fragmentShader:qg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new ws(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$f=class extends dr{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,p=null,g=new Jf,_=e.getContextAttributes(),m=null,A=null,v=[],x=[],b=new ie,y=null,M=new Zn;M.viewport=new Ue;let S=new Zn;S.viewport=new Ue;let w=[M,S],E=new Zf,P=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let H=v[R];return H===void 0&&(H=new Va,v[R]=H),H.getTargetRaySpace()},this.getControllerGrip=function(R){let H=v[R];return H===void 0&&(H=new Va,v[R]=H),H.getGripSpace()},this.getHand=function(R){let H=v[R];return H===void 0&&(H=new Va,v[R]=H),H.getHandSpace()};function T(R){let H=x.indexOf(R.inputSource);if(H===-1)return;let W=v[H];W!==void 0&&(W.update(R.inputSource,R.frame,c||a),W.dispatchEvent({type:R.type,data:R.inputSource}))}function L(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",I);for(let R=0;R<v.length;R++){let H=x[R];H!==null&&(x[R]=null,v[R].disconnect(H))}P=null,F=null,g.reset(),t.setRenderTarget(m),d=null,u=null,f=null,s=null,A=null,U.stop(),n.isPresenting=!1,t.setPixelRatio(y),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){r=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){o=R,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(R){c=R},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(R){if(s=R,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",L),s.addEventListener("inputsourceschange",I),_.xrCompatible!==!0&&await e.makeXRCompatible(),y=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0){let H={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),A=new Ni(d.framebufferWidth,d.framebufferHeight,{format:Wi,type:Hs,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil})}else{let H=null,W=null,Y=null;_.depth&&(Y=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=_.stencil?zo:Po,W=_.stencil?No:as);let J={colorFormat:e.RGBA8,depthFormat:Y,scaleFactor:r};f=new XRWebGLBinding(s,e),u=f.createProjectionLayer(J),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new Ni(u.textureWidth,u.textureHeight,{format:Wi,type:Hs,depthTexture:new gr(u.textureWidth,u.textureHeight,W,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),U.setContext(s),U.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function I(R){for(let H=0;H<R.removed.length;H++){let W=R.removed[H],Y=x.indexOf(W);Y>=0&&(x[Y]=null,v[Y].disconnect(W))}for(let H=0;H<R.added.length;H++){let W=R.added[H],Y=x.indexOf(W);if(Y===-1){for(let $=0;$<v.length;$++)if($>=x.length){x.push(W),Y=$;break}else if(x[$]===null){x[$]=W,Y=$;break}if(Y===-1)break}let J=v[Y];J&&J.connect(W)}}let D=new st,V=new st;function N(R,H,W){D.setFromMatrixPosition(H.matrixWorld),V.setFromMatrixPosition(W.matrixWorld);let Y=D.distanceTo(V),J=H.projectionMatrix.elements,$=W.projectionMatrix.elements,B=J[14]/(J[10]-1),X=J[14]/(J[10]+1),Q=(J[9]+1)/J[5],j=(J[9]-1)/J[5],G=(J[8]-1)/J[0],nt=($[8]+1)/$[0],lt=B*G,ot=B*nt,tt=Y/(-G+nt),it=tt*-G;if(H.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(it),R.translateZ(tt),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),J[10]===-1)R.projectionMatrix.copy(H.projectionMatrix),R.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let ft=B+tt,Z=X+tt,q=lt-it,at=ot+(Y-it),ht=Q*X/Z*ft,dt=j*X/Z*ft;R.projectionMatrix.makePerspective(q,at,ht,dt,ft,Z),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function k(R,H){H===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(H.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(s===null)return;let H=R.near,W=R.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(W=g.depthFar)),E.near=S.near=M.near=H,E.far=S.far=M.far=W,(P!==E.near||F!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),P=E.near,F=E.far),M.layers.mask=R.layers.mask|2,S.layers.mask=R.layers.mask|4,E.layers.mask=M.layers.mask|S.layers.mask;let Y=R.parent,J=E.cameras;k(E,Y);for(let $=0;$<J.length;$++)k(J[$],Y);J.length===2?N(E,M,S):E.projectionMatrix.copy(M.projectionMatrix),C(R,E,Y)};function C(R,H,W){W===null?R.matrix.copy(H.matrixWorld):(R.matrix.copy(W.matrixWorld),R.matrix.invert(),R.matrix.multiply(H.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(H.projectionMatrix),R.projectionMatrixInverse.copy(H.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=kf*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(R){l=R,u!==null&&(u.fixedFoveation=R),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=R)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)};let O=null;function z(R,H){if(h=H.getViewerPose(c||a),p=H,h!==null){let W=h.views;d!==null&&(t.setRenderTargetFramebuffer(A,d.framebuffer),t.setRenderTarget(A));let Y=!1;W.length!==E.cameras.length&&(E.cameras.length=0,Y=!0);for(let $=0;$<W.length;$++){let B=W[$],X=null;if(d!==null)X=d.getViewport(B);else{let j=f.getViewSubImage(u,B);X=j.viewport,$===0&&(t.setRenderTargetTextures(A,j.colorTexture,u.ignoreDepthValues?void 0:j.depthStencilTexture),t.setRenderTarget(A))}let Q=w[$];Q===void 0&&(Q=new Zn,Q.layers.enable($),Q.viewport=new Ue,w[$]=Q),Q.matrix.fromArray(B.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(B.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(X.x,X.y,X.width,X.height),$===0&&(E.matrix.copy(Q.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),Y===!0&&E.cameras.push(Q)}let J=s.enabledFeatures;if(J&&J.includes("depth-sensing")){let $=f.getDepthInformation(W[0]);$&&$.isValid&&$.texture&&g.init(t,$,s.renderState)}}for(let W=0;W<v.length;W++){let Y=x[W],J=v[W];Y!==null&&J!==void 0&&J.update(Y,H,c||a)}O&&O(R,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),p=null}let U=new ld;U.setAnimationLoop(z),this.setAnimationLoop=function(R){O=R},this.dispose=function(){}}},Vr=new dn,jg=new Me;function Yg(i,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function n(_,m){m.color.getRGB(_.fogColor.value,cd(i)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function s(_,m,A,v,x){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(_,m):m.isMeshToonMaterial?(r(_,m),f(_,m)):m.isMeshPhongMaterial?(r(_,m),h(_,m)):m.isMeshStandardMaterial?(r(_,m),u(_,m),m.isMeshPhysicalMaterial&&d(_,m,x)):m.isMeshMatcapMaterial?(r(_,m),p(_,m)):m.isMeshDepthMaterial?r(_,m):m.isMeshDistanceMaterial?(r(_,m),g(_,m)):m.isMeshNormalMaterial?r(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&o(_,m)):m.isPointsMaterial?l(_,m,A,v):m.isSpriteMaterial?c(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===Jn&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===Jn&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let A=t.get(m),v=A.envMap,x=A.envMapRotation;v&&(_.envMap.value=v,Vr.copy(x),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),_.envMapRotation.value.setFromMatrix4(jg.makeRotationFromEuler(Vr)),_.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function o(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function l(_,m,A,v){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*A,_.scale.value=v*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function c(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function f(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function u(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function d(_,m,A){_.ior.value=m.ior,m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Jn&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],_.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=A.texture,_.transmissionSamplerSize.value.set(A.width,A.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function p(_,m){m.matcap&&(_.matcap.value=m.matcap)}function g(_,m){let A=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(A.matrixWorld),_.nearDistance.value=A.shadow.camera.near,_.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Zg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,v){let x=v.program;n.uniformBlockBinding(A,x)}function c(A,v){let x=s[A.id];x===void 0&&(p(A),x=h(A),s[A.id]=x,A.addEventListener("dispose",_));let b=v.program;n.updateUBOMapping(A,b);let y=t.render.frame;r[A.id]!==y&&(u(A),r[A.id]=y)}function h(A){let v=f();A.__bindingPointIndex=v;let x=i.createBuffer(),b=A.__size,y=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,b,y),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function f(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(A){let v=s[A.id],x=A.uniforms,b=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let y=0,M=x.length;y<M;y++){let S=Array.isArray(x[y])?x[y]:[x[y]];for(let w=0,E=S.length;w<E;w++){let P=S[w];if(d(P,y,w,b)===!0){let F=P.__offset,T=Array.isArray(P.value)?P.value:[P.value],L=0;for(let I=0;I<T.length;I++){let D=T[I],V=g(D);typeof D=="number"||typeof D=="boolean"?(P.__data[0]=D,i.bufferSubData(i.UNIFORM_BUFFER,F+L,P.__data)):D.isMatrix3?(P.__data[0]=D.elements[0],P.__data[1]=D.elements[1],P.__data[2]=D.elements[2],P.__data[3]=0,P.__data[4]=D.elements[3],P.__data[5]=D.elements[4],P.__data[6]=D.elements[5],P.__data[7]=0,P.__data[8]=D.elements[6],P.__data[9]=D.elements[7],P.__data[10]=D.elements[8],P.__data[11]=0):(D.toArray(P.__data,L),L+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(A,v,x,b){let y=A.value,M=v+"_"+x;if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:b[M]=y.clone(),!0;{let S=b[M];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return b[M]=y,!0}else if(S.equals(y)===!1)return S.copy(y),!0}return!1}function p(A){let v=A.uniforms,x=0,b=16;for(let M=0,S=v.length;M<S;M++){let w=Array.isArray(v[M])?v[M]:[v[M]];for(let E=0,P=w.length;E<P;E++){let F=w[E],T=Array.isArray(F.value)?F.value:[F.value];for(let L=0,I=T.length;L<I;L++){let D=T[L],V=g(D),N=x%b,k=N%V.boundary,C=N+k;x+=k,C!==0&&b-C<V.storage&&(x+=b-C),F.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=x,x+=V.storage}}}let y=x%b;return y>0&&(x+=b-y),A.__size=x,A.__cache={},this}function g(A){let v={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(v.boundary=4,v.storage=4):A.isVector2?(v.boundary=8,v.storage=8):A.isVector3||A.isColor?(v.boundary=16,v.storage=12):A.isVector4?(v.boundary=16,v.storage=16):A.isMatrix3?(v.boundary=48,v.storage=48):A.isMatrix4?(v.boundary=64,v.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),v}function _(A){let v=A.target;v.removeEventListener("dispose",_);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function m(){for(let A in s)i.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Ho=class{constructor(t={}){let{canvas:e=Kp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let p=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,A=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Nn,this.toneMapping=hr,this.toneMappingExposure=1;let x=this,b=!1,y=0,M=0,S=null,w=-1,E=null,P=new Ue,F=new Ue,T=null,L=new Et(0),I=0,D=e.width,V=e.height,N=1,k=null,C=null,O=new Ue(0,0,D,V),z=new Ue(0,0,D,V),U=!1,R=new Ga,H=!1,W=!1,Y=new Me,J=new Me,$=new st,B=new Ue,X={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function j(){return S===null?N:1}let G=n;function nt(et,xt){return e.getContext(et,xt)}try{let et={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",rt,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),G===null){let xt="webgl2";if(G=nt(xt,et),G===null)throw nt(xt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(et){throw console.error("THREE.WebGLRenderer: "+et.message),et}let lt,ot,tt,it,ft,Z,q,at,ht,dt,ut,_t,bt,At,gt,pt,Tt,It,Dt,Pt,kt,Ft,Wt,ct;function Mt(){lt=new h5(G),lt.init(),Ft=new Gg(G,lt),ot=new r5(G,lt,t,Ft),tt=new Bg(G,lt),ot.reverseDepthBuffer&&u&&tt.buffers.depth.setReversed(!0),it=new p5(G),ft=new Ag,Z=new Hg(G,lt,tt,ft,ot,Ft,it),q=new a5(x),at=new f5(x),ht=new _3(G),Wt=new i5(G,ht),dt=new u5(G,ht,it,Wt),ut=new g5(G,dt,ht,it),Dt=new m5(G,ot,Z),pt=new o5(ft),_t=new Eg(x,q,at,lt,ot,Wt,pt),bt=new Yg(x,ft),At=new Rg,gt=new kg(lt),It=new n5(x,q,at,tt,ut,d,l),Tt=new Fg(x,ut,ot),ct=new Zg(G,it,ot,tt),Pt=new s5(G,lt,it),kt=new d5(G,lt,it),it.programs=_t.programs,x.capabilities=ot,x.extensions=lt,x.properties=ft,x.renderLists=At,x.shadowMap=Tt,x.state=tt,x.info=it}Mt();let K=new $f(x,G);this.xr=K,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let et=lt.get("WEBGL_lose_context");et&&et.loseContext()},this.forceContextRestore=function(){let et=lt.get("WEBGL_lose_context");et&&et.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(et){et!==void 0&&(N=et,this.setSize(D,V,!1))},this.getSize=function(et){return et.set(D,V)},this.setSize=function(et,xt,wt=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=et,V=xt,e.width=Math.floor(et*N),e.height=Math.floor(xt*N),wt===!0&&(e.style.width=et+"px",e.style.height=xt+"px"),this.setViewport(0,0,et,xt)},this.getDrawingBufferSize=function(et){return et.set(D*N,V*N).floor()},this.setDrawingBufferSize=function(et,xt,wt){D=et,V=xt,N=wt,e.width=Math.floor(et*wt),e.height=Math.floor(xt*wt),this.setViewport(0,0,et,xt)},this.getCurrentViewport=function(et){return et.copy(P)},this.getViewport=function(et){return et.copy(O)},this.setViewport=function(et,xt,wt,St){et.isVector4?O.set(et.x,et.y,et.z,et.w):O.set(et,xt,wt,St),tt.viewport(P.copy(O).multiplyScalar(N).round())},this.getScissor=function(et){return et.copy(z)},this.setScissor=function(et,xt,wt,St){et.isVector4?z.set(et.x,et.y,et.z,et.w):z.set(et,xt,wt,St),tt.scissor(F.copy(z).multiplyScalar(N).round())},this.getScissorTest=function(){return U},this.setScissorTest=function(et){tt.setScissorTest(U=et)},this.setOpaqueSort=function(et){k=et},this.setTransparentSort=function(et){C=et},this.getClearColor=function(et){return et.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(et=!0,xt=!0,wt=!0){let St=0;if(et){let vt=!1;if(S!==null){let zt=S.texture.format;vt=zt===Mh||zt===_h||zt===bh}if(vt){let zt=S.texture.type,Vt=zt===Hs||zt===as||zt===Ha||zt===No||zt===xh||zt===vh,Yt=It.getClearColor(),Zt=It.getClearAlpha(),ae=Yt.r,de=Yt.g,Jt=Yt.b;Vt?(p[0]=ae,p[1]=de,p[2]=Jt,p[3]=Zt,G.clearBufferuiv(G.COLOR,0,p)):(g[0]=ae,g[1]=de,g[2]=Jt,g[3]=Zt,G.clearBufferiv(G.COLOR,0,g))}else St|=G.COLOR_BUFFER_BIT}xt&&(St|=G.DEPTH_BUFFER_BIT),wt&&(St|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(St)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",rt,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),At.dispose(),gt.dispose(),ft.dispose(),q.dispose(),at.dispose(),ut.dispose(),Wt.dispose(),ct.dispose(),_t.dispose(),K.dispose(),K.removeEventListener("sessionstart",ue),K.removeEventListener("sessionend",ri),oi.stop()};function rt(et){et.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let et=it.autoReset,xt=Tt.enabled,wt=Tt.autoUpdate,St=Tt.needsUpdate,vt=Tt.type;Mt(),it.autoReset=et,Tt.enabled=xt,Tt.autoUpdate=wt,Tt.needsUpdate=St,Tt.type=vt}function yt(et){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",et.statusMessage)}function Ct(et){let xt=et.target;xt.removeEventListener("dispose",Ct),Nt(xt)}function Nt(et){Gt(et),ft.remove(et)}function Gt(et){let xt=ft.get(et).programs;xt!==void 0&&(xt.forEach(function(wt){_t.releaseProgram(wt)}),et.isShaderMaterial&&_t.releaseShaderCache(et))}this.renderBufferDirect=function(et,xt,wt,St,vt,zt){xt===null&&(xt=X);let Vt=vt.isMesh&&vt.matrixWorld.determinant()<0,Yt=cp(et,xt,wt,St,vt);tt.setMaterial(St,Vt);let Zt=wt.index,ae=1;if(St.wireframe===!0){if(Zt=dt.getWireframeAttribute(wt),Zt===void 0)return;ae=2}let de=wt.drawRange,Jt=wt.attributes.position,Re=de.start*ae,Ye=(de.start+de.count)*ae;zt!==null&&(Re=Math.max(Re,zt.start*ae),Ye=Math.min(Ye,(zt.start+zt.count)*ae)),Zt!==null?(Re=Math.max(Re,0),Ye=Math.min(Ye,Zt.count)):Jt!=null&&(Re=Math.max(Re,0),Ye=Math.min(Ye,Jt.count));let Qe=Ye-Re;if(Qe<0||Qe===1/0)return;Wt.setup(vt,St,Yt,wt,Zt);let vi,ze=Pt;if(Zt!==null&&(vi=ht.get(Zt),ze=kt,ze.setIndex(vi)),vt.isMesh)St.wireframe===!0?(tt.setLineWidth(St.wireframeLinewidth*j()),ze.setMode(G.LINES)):ze.setMode(G.TRIANGLES);else if(vt.isLine){let $t=St.linewidth;$t===void 0&&($t=1),tt.setLineWidth($t*j()),vt.isLineSegments?ze.setMode(G.LINES):vt.isLineLoop?ze.setMode(G.LINE_LOOP):ze.setMode(G.LINE_STRIP)}else vt.isPoints?ze.setMode(G.POINTS):vt.isSprite&&ze.setMode(G.TRIANGLES);if(vt.isBatchedMesh)if(vt._multiDrawInstances!==null)ze.renderMultiDrawInstances(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount,vt._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))ze.renderMultiDraw(vt._multiDrawStarts,vt._multiDrawCounts,vt._multiDrawCount);else{let $t=vt._multiDrawStarts,Ls=vt._multiDrawCounts,Fe=vt._multiDrawCount,ns=Zt?ht.get(Zt).bytesPerElement:1,ho=ft.get(St).currentProgram.getUniforms();for(let Ii=0;Ii<Fe;Ii++)ho.setValue(G,"_gl_DrawID",Ii),ze.render($t[Ii]/ns,Ls[Ii])}else if(vt.isInstancedMesh)ze.renderInstances(Re,Qe,vt.count);else if(wt.isInstancedBufferGeometry){let $t=wt._maxInstanceCount!==void 0?wt._maxInstanceCount:1/0,Ls=Math.min(wt.instanceCount,$t);ze.renderInstances(Re,Qe,Ls)}else ze.render(Re,Qe)};function Lt(et,xt,wt){et.transparent===!0&&et.side===on&&et.forceSinglePass===!1?(et.side=Jn,et.needsUpdate=!0,vc(et,xt,wt),et.side=ur,et.needsUpdate=!0,vc(et,xt,wt),et.side=on):vc(et,xt,wt)}this.compile=function(et,xt,wt=null){wt===null&&(wt=et),m=gt.get(wt),m.init(xt),v.push(m),wt.traverseVisible(function(vt){vt.isLight&&vt.layers.test(xt.layers)&&(m.pushLight(vt),vt.castShadow&&m.pushShadow(vt))}),et!==wt&&et.traverseVisible(function(vt){vt.isLight&&vt.layers.test(xt.layers)&&(m.pushLight(vt),vt.castShadow&&m.pushShadow(vt))}),m.setupLights();let St=new Set;return et.traverse(function(vt){if(!(vt.isMesh||vt.isPoints||vt.isLine||vt.isSprite))return;let zt=vt.material;if(zt)if(Array.isArray(zt))for(let Vt=0;Vt<zt.length;Vt++){let Yt=zt[Vt];Lt(Yt,wt,vt),St.add(Yt)}else Lt(zt,wt,vt),St.add(zt)}),v.pop(),m=null,St},this.compileAsync=function(et,xt,wt=null){let St=this.compile(et,xt,wt);return new Promise(vt=>{function zt(){if(St.forEach(function(Vt){ft.get(Vt).currentProgram.isReady()&&St.delete(Vt)}),St.size===0){vt(et);return}setTimeout(zt,10)}lt.get("KHR_parallel_shader_compile")!==null?zt():setTimeout(zt,10)})};let qt=null;function Xt(et){qt&&qt(et)}function ue(){oi.stop()}function ri(){oi.start()}let oi=new ld;oi.setAnimationLoop(Xt),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(et){qt=et,K.setAnimationLoop(et),et===null?oi.stop():oi.start()},K.addEventListener("sessionstart",ue),K.addEventListener("sessionend",ri),this.render=function(et,xt){if(xt!==void 0&&xt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(et.matrixWorldAutoUpdate===!0&&et.updateMatrixWorld(),xt.parent===null&&xt.matrixWorldAutoUpdate===!0&&xt.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(xt),xt=K.getCamera()),et.isScene===!0&&et.onBeforeRender(x,et,xt,S),m=gt.get(et,v.length),m.init(xt),v.push(m),J.multiplyMatrices(xt.projectionMatrix,xt.matrixWorldInverse),R.setFromProjectionMatrix(J),W=this.localClippingEnabled,H=pt.init(this.clippingPlanes,W),_=At.get(et,A.length),_.init(),A.push(_),K.enabled===!0&&K.isPresenting===!0){let zt=x.xr.getDepthSensingMesh();zt!==null&&tr(zt,xt,-1/0,x.sortObjects)}tr(et,xt,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(k,C),Q=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Q&&It.addToRenderList(_,et),this.info.render.frame++,H===!0&&pt.beginShadows();let wt=m.state.shadowsArray;Tt.render(wt,et,xt),H===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();let St=_.opaque,vt=_.transmissive;if(m.setupLights(),xt.isArrayCamera){let zt=xt.cameras;if(vt.length>0)for(let Vt=0,Yt=zt.length;Vt<Yt;Vt++){let Zt=zt[Vt];Ce(St,vt,et,Zt)}Q&&It.render(et);for(let Vt=0,Yt=zt.length;Vt<Yt;Vt++){let Zt=zt[Vt];fo(_,et,Zt,Zt.viewport)}}else vt.length>0&&Ce(St,vt,et,xt),Q&&It.render(et),fo(_,et,xt);S!==null&&(Z.updateMultisampleRenderTarget(S),Z.updateRenderTargetMipmap(S)),et.isScene===!0&&et.onAfterRender(x,et,xt),Wt.resetDefaultState(),w=-1,E=null,v.pop(),v.length>0?(m=v[v.length-1],H===!0&&pt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,A.pop(),A.length>0?_=A[A.length-1]:_=null};function tr(et,xt,wt,St){if(et.visible===!1)return;if(et.layers.test(xt.layers)){if(et.isGroup)wt=et.renderOrder;else if(et.isLOD)et.autoUpdate===!0&&et.update(xt);else if(et.isLight)m.pushLight(et),et.castShadow&&m.pushShadow(et);else if(et.isSprite){if(!et.frustumCulled||R.intersectsSprite(et)){St&&B.setFromMatrixPosition(et.matrixWorld).applyMatrix4(J);let Vt=ut.update(et),Yt=et.material;Yt.visible&&_.push(et,Vt,Yt,wt,B.z,null)}}else if((et.isMesh||et.isLine||et.isPoints)&&(!et.frustumCulled||R.intersectsObject(et))){let Vt=ut.update(et),Yt=et.material;if(St&&(et.boundingSphere!==void 0?(et.boundingSphere===null&&et.computeBoundingSphere(),B.copy(et.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),B.copy(Vt.boundingSphere.center)),B.applyMatrix4(et.matrixWorld).applyMatrix4(J)),Array.isArray(Yt)){let Zt=Vt.groups;for(let ae=0,de=Zt.length;ae<de;ae++){let Jt=Zt[ae],Re=Yt[Jt.materialIndex];Re&&Re.visible&&_.push(et,Vt,Re,wt,B.z,Jt)}}else Yt.visible&&_.push(et,Vt,Yt,wt,B.z,null)}}let zt=et.children;for(let Vt=0,Yt=zt.length;Vt<Yt;Vt++)tr(zt[Vt],xt,wt,St)}function fo(et,xt,wt,St){let vt=et.opaque,zt=et.transmissive,Vt=et.transparent;m.setupLightsView(wt),H===!0&&pt.setGlobalState(x.clippingPlanes,wt),St&&tt.viewport(P.copy(St)),vt.length>0&&Ve(vt,xt,wt),zt.length>0&&Ve(zt,xt,wt),Vt.length>0&&Ve(Vt,xt,wt),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Ce(et,xt,wt,St){if((wt.isScene===!0?wt.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[St.id]===void 0&&(m.state.transmissionRenderTarget[St.id]=new Ni(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?ja:Hs,minFilter:Ui,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ee.workingColorSpace}));let zt=m.state.transmissionRenderTarget[St.id],Vt=St.viewport||P;zt.setSize(Vt.z,Vt.w);let Yt=x.getRenderTarget();x.setRenderTarget(zt),x.getClearColor(L),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear(),Q&&It.render(wt);let Zt=x.toneMapping;x.toneMapping=hr;let ae=St.viewport;if(St.viewport!==void 0&&(St.viewport=void 0),m.setupLightsView(St),H===!0&&pt.setGlobalState(x.clippingPlanes,St),Ve(et,wt,St),Z.updateMultisampleRenderTarget(zt),Z.updateRenderTargetMipmap(zt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let de=!1;for(let Jt=0,Re=xt.length;Jt<Re;Jt++){let Ye=xt[Jt],Qe=Ye.object,vi=Ye.geometry,ze=Ye.material,$t=Ye.group;if(ze.side===on&&Qe.layers.test(St.layers)){let Ls=ze.side;ze.side=Jn,ze.needsUpdate=!0,xi(Qe,wt,St,vi,ze,$t),ze.side=Ls,ze.needsUpdate=!0,de=!0}}de===!0&&(Z.updateMultisampleRenderTarget(zt),Z.updateRenderTargetMipmap(zt))}x.setRenderTarget(Yt),x.setClearColor(L,I),ae!==void 0&&(St.viewport=ae),x.toneMapping=Zt}function Ve(et,xt,wt){let St=xt.isScene===!0?xt.overrideMaterial:null;for(let vt=0,zt=et.length;vt<zt;vt++){let Vt=et[vt],Yt=Vt.object,Zt=Vt.geometry,ae=St===null?Vt.material:St,de=Vt.group;Yt.layers.test(wt.layers)&&xi(Yt,xt,wt,Zt,ae,de)}}function xi(et,xt,wt,St,vt,zt){et.onBeforeRender(x,xt,wt,St,vt,zt),et.modelViewMatrix.multiplyMatrices(wt.matrixWorldInverse,et.matrixWorld),et.normalMatrix.getNormalMatrix(et.modelViewMatrix),vt.onBeforeRender(x,xt,wt,St,et,zt),vt.transparent===!0&&vt.side===on&&vt.forceSinglePass===!1?(vt.side=Jn,vt.needsUpdate=!0,x.renderBufferDirect(wt,xt,St,vt,et,zt),vt.side=ur,vt.needsUpdate=!0,x.renderBufferDirect(wt,xt,St,vt,et,zt),vt.side=on):x.renderBufferDirect(wt,xt,St,vt,et,zt),et.onAfterRender(x,xt,wt,St,vt,zt)}function vc(et,xt,wt){xt.isScene!==!0&&(xt=X);let St=ft.get(et),vt=m.state.lights,zt=m.state.shadowsArray,Vt=vt.state.version,Yt=_t.getParameters(et,vt.state,zt,xt,wt),Zt=_t.getProgramCacheKey(Yt),ae=St.programs;St.environment=et.isMeshStandardMaterial?xt.environment:null,St.fog=xt.fog,St.envMap=(et.isMeshStandardMaterial?at:q).get(et.envMap||St.environment),St.envMapRotation=St.environment!==null&&et.envMap===null?xt.environmentRotation:et.envMapRotation,ae===void 0&&(et.addEventListener("dispose",Ct),ae=new Map,St.programs=ae);let de=ae.get(Zt);if(de!==void 0){if(St.currentProgram===de&&St.lightsStateVersion===Vt)return R0(et,Yt),de}else Yt.uniforms=_t.getUniforms(et),et.onBeforeCompile(Yt,x),de=_t.acquireProgram(Yt,Zt),ae.set(Zt,de),St.uniforms=Yt.uniforms;let Jt=St.uniforms;return(!et.isShaderMaterial&&!et.isRawShaderMaterial||et.clipping===!0)&&(Jt.clippingPlanes=pt.uniform),R0(et,Yt),St.needsLights=fp(et),St.lightsStateVersion=Vt,St.needsLights&&(Jt.ambientLightColor.value=vt.state.ambient,Jt.lightProbe.value=vt.state.probe,Jt.directionalLights.value=vt.state.directional,Jt.directionalLightShadows.value=vt.state.directionalShadow,Jt.spotLights.value=vt.state.spot,Jt.spotLightShadows.value=vt.state.spotShadow,Jt.rectAreaLights.value=vt.state.rectArea,Jt.ltc_1.value=vt.state.rectAreaLTC1,Jt.ltc_2.value=vt.state.rectAreaLTC2,Jt.pointLights.value=vt.state.point,Jt.pointLightShadows.value=vt.state.pointShadow,Jt.hemisphereLights.value=vt.state.hemi,Jt.directionalShadowMap.value=vt.state.directionalShadowMap,Jt.directionalShadowMatrix.value=vt.state.directionalShadowMatrix,Jt.spotShadowMap.value=vt.state.spotShadowMap,Jt.spotLightMatrix.value=vt.state.spotLightMatrix,Jt.spotLightMap.value=vt.state.spotLightMap,Jt.pointShadowMap.value=vt.state.pointShadowMap,Jt.pointShadowMatrix.value=vt.state.pointShadowMatrix),St.currentProgram=de,St.uniformsList=null,de}function C0(et){if(et.uniformsList===null){let xt=et.currentProgram.getUniforms();et.uniformsList=Lo.seqWithValue(xt.seq,et.uniforms)}return et.uniformsList}function R0(et,xt){let wt=ft.get(et);wt.outputColorSpace=xt.outputColorSpace,wt.batching=xt.batching,wt.batchingColor=xt.batchingColor,wt.instancing=xt.instancing,wt.instancingColor=xt.instancingColor,wt.instancingMorph=xt.instancingMorph,wt.skinning=xt.skinning,wt.morphTargets=xt.morphTargets,wt.morphNormals=xt.morphNormals,wt.morphColors=xt.morphColors,wt.morphTargetsCount=xt.morphTargetsCount,wt.numClippingPlanes=xt.numClippingPlanes,wt.numIntersection=xt.numClipIntersection,wt.vertexAlphas=xt.vertexAlphas,wt.vertexTangents=xt.vertexTangents,wt.toneMapping=xt.toneMapping}function cp(et,xt,wt,St,vt){xt.isScene!==!0&&(xt=X),Z.resetTextureUnits();let zt=xt.fog,Vt=St.isMeshStandardMaterial?xt.environment:null,Yt=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Zo,Zt=(St.isMeshStandardMaterial?at:q).get(St.envMap||Vt),ae=St.vertexColors===!0&&!!wt.attributes.color&&wt.attributes.color.itemSize===4,de=!!wt.attributes.tangent&&(!!St.normalMap||St.anisotropy>0),Jt=!!wt.morphAttributes.position,Re=!!wt.morphAttributes.normal,Ye=!!wt.morphAttributes.color,Qe=hr;St.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Qe=x.toneMapping);let vi=wt.morphAttributes.position||wt.morphAttributes.normal||wt.morphAttributes.color,ze=vi!==void 0?vi.length:0,$t=ft.get(St),Ls=m.state.lights;if(H===!0&&(W===!0||et!==E)){let Hi=et===E&&St.id===w;pt.setState(St,et,Hi)}let Fe=!1;St.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==Ls.state.version||$t.outputColorSpace!==Yt||vt.isBatchedMesh&&$t.batching===!1||!vt.isBatchedMesh&&$t.batching===!0||vt.isBatchedMesh&&$t.batchingColor===!0&&vt.colorTexture===null||vt.isBatchedMesh&&$t.batchingColor===!1&&vt.colorTexture!==null||vt.isInstancedMesh&&$t.instancing===!1||!vt.isInstancedMesh&&$t.instancing===!0||vt.isSkinnedMesh&&$t.skinning===!1||!vt.isSkinnedMesh&&$t.skinning===!0||vt.isInstancedMesh&&$t.instancingColor===!0&&vt.instanceColor===null||vt.isInstancedMesh&&$t.instancingColor===!1&&vt.instanceColor!==null||vt.isInstancedMesh&&$t.instancingMorph===!0&&vt.morphTexture===null||vt.isInstancedMesh&&$t.instancingMorph===!1&&vt.morphTexture!==null||$t.envMap!==Zt||St.fog===!0&&$t.fog!==zt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==pt.numPlanes||$t.numIntersection!==pt.numIntersection)||$t.vertexAlphas!==ae||$t.vertexTangents!==de||$t.morphTargets!==Jt||$t.morphNormals!==Re||$t.morphColors!==Ye||$t.toneMapping!==Qe||$t.morphTargetsCount!==ze)&&(Fe=!0):(Fe=!0,$t.__version=St.version);let ns=$t.currentProgram;Fe===!0&&(ns=vc(St,xt,vt));let ho=!1,Ii=!1,Ca=!1,Ke=ns.getUniforms(),bs=$t.uniforms;if(tt.useProgram(ns.program)&&(ho=!0,Ii=!0,Ca=!0),St.id!==w&&(w=St.id,Ii=!0),ho||E!==et){tt.buffers.depth.getReversed()?(Y.copy(et.projectionMatrix),e3(Y),n3(Y),Ke.setValue(G,"projectionMatrix",Y)):Ke.setValue(G,"projectionMatrix",et.projectionMatrix),Ke.setValue(G,"viewMatrix",et.matrixWorldInverse);let er=Ke.map.cameraPosition;er!==void 0&&er.setValue(G,$.setFromMatrixPosition(et.matrixWorld)),ot.logarithmicDepthBuffer&&Ke.setValue(G,"logDepthBufFC",2/(Math.log(et.far+1)/Math.LN2)),(St.isMeshPhongMaterial||St.isMeshToonMaterial||St.isMeshLambertMaterial||St.isMeshBasicMaterial||St.isMeshStandardMaterial||St.isShaderMaterial)&&Ke.setValue(G,"isOrthographic",et.isOrthographicCamera===!0),E!==et&&(E=et,Ii=!0,Ca=!0)}if(vt.isSkinnedMesh){Ke.setOptional(G,vt,"bindMatrix"),Ke.setOptional(G,vt,"bindMatrixInverse");let Hi=vt.skeleton;Hi&&(Hi.boneTexture===null&&Hi.computeBoneTexture(),Ke.setValue(G,"boneTexture",Hi.boneTexture,Z))}vt.isBatchedMesh&&(Ke.setOptional(G,vt,"batchingTexture"),Ke.setValue(G,"batchingTexture",vt._matricesTexture,Z),Ke.setOptional(G,vt,"batchingIdTexture"),Ke.setValue(G,"batchingIdTexture",vt._indirectTexture,Z),Ke.setOptional(G,vt,"batchingColorTexture"),vt._colorsTexture!==null&&Ke.setValue(G,"batchingColorTexture",vt._colorsTexture,Z));let Ra=wt.morphAttributes;if((Ra.position!==void 0||Ra.normal!==void 0||Ra.color!==void 0)&&Dt.update(vt,wt,ns),(Ii||$t.receiveShadow!==vt.receiveShadow)&&($t.receiveShadow=vt.receiveShadow,Ke.setValue(G,"receiveShadow",vt.receiveShadow)),St.isMeshGouraudMaterial&&St.envMap!==null&&(bs.envMap.value=Zt,bs.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),St.isMeshStandardMaterial&&St.envMap===null&&xt.environment!==null&&(bs.envMapIntensity.value=xt.environmentIntensity),Ii&&(Ke.setValue(G,"toneMappingExposure",x.toneMappingExposure),$t.needsLights&&lp(bs,Ca),zt&&St.fog===!0&&bt.refreshFogUniforms(bs,zt),bt.refreshMaterialUniforms(bs,St,N,V,m.state.transmissionRenderTarget[et.id]),Lo.upload(G,C0($t),bs,Z)),St.isShaderMaterial&&St.uniformsNeedUpdate===!0&&(Lo.upload(G,C0($t),bs,Z),St.uniformsNeedUpdate=!1),St.isSpriteMaterial&&Ke.setValue(G,"center",vt.center),Ke.setValue(G,"modelViewMatrix",vt.modelViewMatrix),Ke.setValue(G,"normalMatrix",vt.normalMatrix),Ke.setValue(G,"modelMatrix",vt.matrixWorld),St.isShaderMaterial||St.isRawShaderMaterial){let Hi=St.uniformsGroups;for(let er=0,nr=Hi.length;er<nr;er++){let P0=Hi[er];ct.update(P0,ns),ct.bind(P0,ns)}}return ns}function lp(et,xt){et.ambientLightColor.needsUpdate=xt,et.lightProbe.needsUpdate=xt,et.directionalLights.needsUpdate=xt,et.directionalLightShadows.needsUpdate=xt,et.pointLights.needsUpdate=xt,et.pointLightShadows.needsUpdate=xt,et.spotLights.needsUpdate=xt,et.spotLightShadows.needsUpdate=xt,et.rectAreaLights.needsUpdate=xt,et.hemisphereLights.needsUpdate=xt}function fp(et){return et.isMeshLambertMaterial||et.isMeshToonMaterial||et.isMeshPhongMaterial||et.isMeshStandardMaterial||et.isShadowMaterial||et.isShaderMaterial&&et.lights===!0}this.getActiveCubeFace=function(){return y},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(et,xt,wt){ft.get(et.texture).__webglTexture=xt,ft.get(et.depthTexture).__webglTexture=wt;let St=ft.get(et);St.__hasExternalTextures=!0,St.__autoAllocateDepthBuffer=wt===void 0,St.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),St.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(et,xt){let wt=ft.get(et);wt.__webglFramebuffer=xt,wt.__useDefaultFramebuffer=xt===void 0},this.setRenderTarget=function(et,xt=0,wt=0){S=et,y=xt,M=wt;let St=!0,vt=null,zt=!1,Vt=!1;if(et){let Zt=ft.get(et);if(Zt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(G.FRAMEBUFFER,null),St=!1;else if(Zt.__webglFramebuffer===void 0)Z.setupRenderTarget(et);else if(Zt.__hasExternalTextures)Z.rebindTextures(et,ft.get(et.texture).__webglTexture,ft.get(et.depthTexture).__webglTexture);else if(et.depthBuffer){let Jt=et.depthTexture;if(Zt.__boundDepthTexture!==Jt){if(Jt!==null&&ft.has(Jt)&&(et.width!==Jt.image.width||et.height!==Jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Z.setupDepthRenderbuffer(et)}}let ae=et.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Vt=!0);let de=ft.get(et).__webglFramebuffer;et.isWebGLCubeRenderTarget?(Array.isArray(de[xt])?vt=de[xt][wt]:vt=de[xt],zt=!0):et.samples>0&&Z.useMultisampledRTT(et)===!1?vt=ft.get(et).__webglMultisampledFramebuffer:Array.isArray(de)?vt=de[wt]:vt=de,P.copy(et.viewport),F.copy(et.scissor),T=et.scissorTest}else P.copy(O).multiplyScalar(N).floor(),F.copy(z).multiplyScalar(N).floor(),T=U;if(tt.bindFramebuffer(G.FRAMEBUFFER,vt)&&St&&tt.drawBuffers(et,vt),tt.viewport(P),tt.scissor(F),tt.setScissorTest(T),zt){let Zt=ft.get(et.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Zt.__webglTexture,wt)}else if(Vt){let Zt=ft.get(et.texture),ae=xt||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Zt.__webglTexture,wt||0,ae)}w=-1},this.readRenderTargetPixels=function(et,xt,wt,St,vt,zt,Vt){if(!(et&&et.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=ft.get(et).__webglFramebuffer;if(et.isWebGLCubeRenderTarget&&Vt!==void 0&&(Yt=Yt[Vt]),Yt){tt.bindFramebuffer(G.FRAMEBUFFER,Yt);try{let Zt=et.texture,ae=Zt.format,de=Zt.type;if(!ot.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(de)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}xt>=0&&xt<=et.width-St&&wt>=0&&wt<=et.height-vt&&G.readPixels(xt,wt,St,vt,Ft.convert(ae),Ft.convert(de),zt)}finally{let Zt=S!==null?ft.get(S).__webglFramebuffer:null;tt.bindFramebuffer(G.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(et,xt,wt,St,vt,zt,Vt){if(!(et&&et.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=ft.get(et).__webglFramebuffer;if(et.isWebGLCubeRenderTarget&&Vt!==void 0&&(Yt=Yt[Vt]),Yt){let Zt=et.texture,ae=Zt.format,de=Zt.type;if(!ot.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(de))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(xt>=0&&xt<=et.width-St&&wt>=0&&wt<=et.height-vt){tt.bindFramebuffer(G.FRAMEBUFFER,Yt);let Jt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Jt),G.bufferData(G.PIXEL_PACK_BUFFER,zt.byteLength,G.STREAM_READ),G.readPixels(xt,wt,St,vt,Ft.convert(ae),Ft.convert(de),0);let Re=S!==null?ft.get(S).__webglFramebuffer:null;tt.bindFramebuffer(G.FRAMEBUFFER,Re);let Ye=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await t3(G,Ye,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Jt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,zt),G.deleteBuffer(Jt),G.deleteSync(Ye),zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(et,xt=null,wt=0){et.isTexture!==!0&&(Oa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),xt=arguments[0]||null,et=arguments[1]);let St=Math.pow(2,-wt),vt=Math.floor(et.image.width*St),zt=Math.floor(et.image.height*St),Vt=xt!==null?xt.x:0,Yt=xt!==null?xt.y:0;Z.setTexture2D(et,0),G.copyTexSubImage2D(G.TEXTURE_2D,wt,0,0,Vt,Yt,vt,zt),tt.unbindTexture()},this.copyTextureToTexture=function(et,xt,wt=null,St=null,vt=0){et.isTexture!==!0&&(Oa("WebGLRenderer: copyTextureToTexture function signature has changed."),St=arguments[0]||null,et=arguments[1],xt=arguments[2],vt=arguments[3]||0,wt=null);let zt,Vt,Yt,Zt,ae,de,Jt,Re,Ye,Qe=et.isCompressedTexture?et.mipmaps[vt]:et.image;wt!==null?(zt=wt.max.x-wt.min.x,Vt=wt.max.y-wt.min.y,Yt=wt.isBox3?wt.max.z-wt.min.z:1,Zt=wt.min.x,ae=wt.min.y,de=wt.isBox3?wt.min.z:0):(zt=Qe.width,Vt=Qe.height,Yt=Qe.depth||1,Zt=0,ae=0,de=0),St!==null?(Jt=St.x,Re=St.y,Ye=St.z):(Jt=0,Re=0,Ye=0);let vi=Ft.convert(xt.format),ze=Ft.convert(xt.type),$t;xt.isData3DTexture?(Z.setTexture3D(xt,0),$t=G.TEXTURE_3D):xt.isDataArrayTexture||xt.isCompressedArrayTexture?(Z.setTexture2DArray(xt,0),$t=G.TEXTURE_2D_ARRAY):(Z.setTexture2D(xt,0),$t=G.TEXTURE_2D),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,xt.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,xt.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,xt.unpackAlignment);let Ls=G.getParameter(G.UNPACK_ROW_LENGTH),Fe=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ns=G.getParameter(G.UNPACK_SKIP_PIXELS),ho=G.getParameter(G.UNPACK_SKIP_ROWS),Ii=G.getParameter(G.UNPACK_SKIP_IMAGES);G.pixelStorei(G.UNPACK_ROW_LENGTH,Qe.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Qe.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Zt),G.pixelStorei(G.UNPACK_SKIP_ROWS,ae),G.pixelStorei(G.UNPACK_SKIP_IMAGES,de);let Ca=et.isDataArrayTexture||et.isData3DTexture,Ke=xt.isDataArrayTexture||xt.isData3DTexture;if(et.isRenderTargetTexture||et.isDepthTexture){let bs=ft.get(et),Ra=ft.get(xt),Hi=ft.get(bs.__renderTarget),er=ft.get(Ra.__renderTarget);tt.bindFramebuffer(G.READ_FRAMEBUFFER,Hi.__webglFramebuffer),tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,er.__webglFramebuffer);for(let nr=0;nr<Yt;nr++)Ca&&G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ft.get(et).__webglTexture,vt,de+nr),et.isDepthTexture?(Ke&&G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ft.get(xt).__webglTexture,vt,Ye+nr),G.blitFramebuffer(Zt,ae,zt,Vt,Jt,Re,zt,Vt,G.DEPTH_BUFFER_BIT,G.NEAREST)):Ke?G.copyTexSubImage3D($t,vt,Jt,Re,Ye+nr,Zt,ae,zt,Vt):G.copyTexSubImage2D($t,vt,Jt,Re,Ye+nr,Zt,ae,zt,Vt);tt.bindFramebuffer(G.READ_FRAMEBUFFER,null),tt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Ke?et.isDataTexture||et.isData3DTexture?G.texSubImage3D($t,vt,Jt,Re,Ye,zt,Vt,Yt,vi,ze,Qe.data):xt.isCompressedArrayTexture?G.compressedTexSubImage3D($t,vt,Jt,Re,Ye,zt,Vt,Yt,vi,Qe.data):G.texSubImage3D($t,vt,Jt,Re,Ye,zt,Vt,Yt,vi,ze,Qe):et.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,vt,Jt,Re,zt,Vt,vi,ze,Qe.data):et.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,vt,Jt,Re,Qe.width,Qe.height,vi,Qe.data):G.texSubImage2D(G.TEXTURE_2D,vt,Jt,Re,zt,Vt,vi,ze,Qe);G.pixelStorei(G.UNPACK_ROW_LENGTH,Ls),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Fe),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ns),G.pixelStorei(G.UNPACK_SKIP_ROWS,ho),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Ii),vt===0&&xt.generateMipmaps&&G.generateMipmap($t),tt.unbindTexture()},this.copyTextureToTexture3D=function(et,xt,wt=null,St=null,vt=0){return et.isTexture!==!0&&(Oa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),wt=arguments[0]||null,St=arguments[1]||null,et=arguments[2],xt=arguments[3],vt=arguments[4]||0),Oa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(et,xt,wt,St,vt)},this.initRenderTarget=function(et){ft.get(et).__webglFramebuffer===void 0&&Z.setupRenderTarget(et)},this.initTexture=function(et){et.isCubeTexture?Z.setTextureCube(et,0):et.isData3DTexture?Z.setTexture3D(et,0):et.isDataArrayTexture||et.isCompressedArrayTexture?Z.setTexture2DArray(et,0):Z.setTexture2D(et,0),tt.unbindTexture()},this.resetState=function(){y=0,M=0,S=null,tt.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Bs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ee._getUnpackColorSpace()}},cl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Et(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ss=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Bc=new st,Iu=new st,ll=class extends mn{constructor(){super(),this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(t){super.copy(t,!1);let e=t.levels;for(let n=0,s=e.length;n<s;n++){let r=e[n];this.addLevel(r.object.clone(),r.distance,r.hysteresis)}return this.autoUpdate=t.autoUpdate,this}addLevel(t,e=0,n=0){e=Math.abs(e);let s=this.levels,r;for(r=0;r<s.length&&!(e<s[r].distance);r++);return s.splice(r,0,{distance:e,hysteresis:n,object:t}),this.add(t),this}removeLevel(t){let e=this.levels;for(let n=0;n<e.length;n++)if(e[n].distance===t){let s=e.splice(n,1);return this.remove(s[0].object),!0}return!1}getCurrentLevel(){return this._currentLevel}getObjectForDistance(t){let e=this.levels;if(e.length>0){let n,s;for(n=1,s=e.length;n<s;n++){let r=e[n].distance;if(e[n].object.visible&&(r-=r*e[n].hysteresis),t<r)break}return e[n-1].object}return null}raycast(t,e){if(this.levels.length>0){Bc.setFromMatrixPosition(this.matrixWorld);let s=t.ray.origin.distanceTo(Bc);this.getObjectForDistance(s).raycast(t,e)}}update(t){let e=this.levels;if(e.length>1){Bc.setFromMatrixPosition(t.matrixWorld),Iu.setFromMatrixPosition(this.matrixWorld);let n=Bc.distanceTo(Iu)/t.zoom;e[0].object.visible=!0;let s,r;for(s=1,r=e.length;s<r;s++){let a=e[s].distance;if(e[s].object.visible&&(a-=a*e[s].hysteresis),n>=a)e[s-1].object.visible=!1,e[s].object.visible=!0;else break}for(this._currentLevel=s-1;s<r;s++)e[s].object.visible=!1}}toJSON(t){let e=super.toJSON(t);this.autoUpdate===!1&&(e.object.autoUpdate=!1),e.object.levels=[];let n=this.levels;for(let s=0,r=n.length;s<r;s++){let a=n[s];e.object.levels.push({object:a.object.uuid,distance:a.distance,hysteresis:a.hysteresis})}return e}},Lu=new st,Du=new Ue,Uu=new Ue,Jg=new st,ku=new Me,Vc=new st,W1=new cs,Nu=new Me,X1=new Oo,Go=class extends le{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=U0,this.bindMatrix=new Me,this.bindMatrixInverse=new Me,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new _s),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vc),this.boundingBox.expandByPoint(Vc)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new cs),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Vc),this.boundingSphere.expandByPoint(Vc)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),W1.copy(this.boundingSphere),W1.applyMatrix4(s),t.ray.intersectsSphere(W1)!==!1&&(Nu.copy(s).invert(),X1.copy(t.ray).applyMatrix4(Nu),!(this.boundingBox!==null&&X1.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,X1)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Ue,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===U0?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Bp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;Du.fromBufferAttribute(s.attributes.skinIndex,t),Uu.fromBufferAttribute(s.attributes.skinWeight,t),Lu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=Uu.getComponent(r);if(a!==0){let o=Du.getComponent(r);ku.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Jg.copy(Lu).applyMatrix4(ku),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},Yr=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zr=class extends $n{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ki,h=ki,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},zu=new Me,$g=new Me,Wo=class i{constructor(t=[],e=[]){this.uuid=Jo(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Me)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Me;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:$g;zu.multiplyMatrices(o,e[r]),zu.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Zr(e,t,t,Wi,os);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Yr),this.bones.push(a),this.boneInverses.push(new Me().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},Jr=class extends sn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ao=new Me,Fu=new Me,Hc=[],Ou=new _s,Qg=new Me,ka=new le,Na=new cs,Wa=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Jr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _s),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ao),Ou.copy(t.boundingBox).applyMatrix4(Ao),this.boundingBox.union(Ou)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ao),Na.copy(t.boundingSphere).applyMatrix4(Ao),this.boundingSphere.union(Na)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(ka.geometry=this.geometry,ka.material=this.material,ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Na.copy(this.boundingSphere),Na.applyMatrix4(n),t.ray.intersectsSphere(Na)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ao),Fu.multiplyMatrices(n,Ao),ka.matrixWorld=Fu,ka.raycast(t,Hc);for(let a=0,o=Hc.length;a<o;a++){let l=Hc[a];l.instanceId=r,l.object=this,e.push(l)}Hc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Jr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zr(new Float32Array(s*this.count),s,this.count,yh,os));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Qf=class extends Ms{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},fl=new st,hl=new st,Bu=new Me,za=new Oo,Gc=new cs,q1=new st,Vu=new st,Kf=class extends mn{constructor(t=new Pe,e=new Qf){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)fl.fromBufferAttribute(e,s-1),hl.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=fl.distanceTo(hl);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gc.copy(n.boundingSphere),Gc.applyMatrix4(s),Gc.radius+=r,t.ray.intersectsSphere(Gc)===!1)return;Bu.copy(s).invert(),za.copy(t.ray).applyMatrix4(Bu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=d,_=p-1;g<_;g+=c){let m=h.getX(g),A=h.getX(g+1),v=Wc(this,t,za,l,m,A);v&&e.push(v)}if(this.isLineLoop){let g=h.getX(p-1),_=h.getX(d),m=Wc(this,t,za,l,g,_);m&&e.push(m)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,_=p-1;g<_;g+=c){let m=Wc(this,t,za,l,g,g+1);m&&e.push(m)}if(this.isLineLoop){let g=Wc(this,t,za,l,p-1,d);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Wc(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(fl.fromBufferAttribute(a,s),hl.fromBufferAttribute(a,r),e.distanceSqToSegment(fl,hl,q1,Vu)>n)return;q1.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(q1);if(!(l<t.near||l>t.far))return{distance:l,point:Vu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Hu=new st,Gu=new st,ul=class extends Kf{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Hu.fromBufferAttribute(e,s),Gu.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Hu.distanceTo(Gu);t.setAttribute("lineDistance",new Qt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var xr=class extends Ms{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Wu=new Me,th=new Oo,Xc=new cs,qc=new st,$r=class extends mn{constructor(t=new Pe,e=new xr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xc.copy(n.boundingSphere),Xc.applyMatrix4(s),Xc.radius+=r,t.ray.intersectsSphere(Xc)===!1)return;Wu.copy(s).invert(),th.copy(t.ray).applyMatrix4(Wu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let p=u,g=d;p<g;p++){let _=c.getX(p);qc.fromBufferAttribute(f,_),Xu(qc,_,l,s,t,e,this)}}else{let u=Math.max(0,a.start),d=Math.min(f.count,a.start+a.count);for(let p=u,g=d;p<g;p++)qc.fromBufferAttribute(f,p),Xu(qc,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Xu(i,t,e,n,s,r,a){let o=th.distanceSqToPoint(i);if(o<e){let l=new st;th.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Fi=class extends $n{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Qr=class i extends Pe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new st,h=new ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=n+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},qi=class i extends Pe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],p=0,g=[],_=n/2,m=0;A(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(u,3)),this.setAttribute("uv",new Qt(d,2));function A(){let x=new st,b=new st,y=0,M=(e-t)/n;for(let S=0;S<=r;S++){let w=[],E=S/r,P=E*(e-t)+t;for(let F=0;F<=s;F++){let T=F/s,L=T*l+o,I=Math.sin(L),D=Math.cos(L);b.x=P*I,b.y=-E*n+_,b.z=P*D,f.push(b.x,b.y,b.z),x.set(I,M,D).normalize(),u.push(x.x,x.y,x.z),d.push(T,1-E),w.push(p++)}g.push(w)}for(let S=0;S<s;S++)for(let w=0;w<r;w++){let E=g[w][S],P=g[w+1][S],F=g[w+1][S+1],T=g[w][S+1];(t>0||w!==0)&&(h.push(E,P,T),y+=3),(e>0||w!==r-1)&&(h.push(P,F,T),y+=3)}c.addGroup(m,y,0),m+=y}function v(x){let b=p,y=new ie,M=new st,S=0,w=x===!0?t:e,E=x===!0?1:-1;for(let F=1;F<=s;F++)f.push(0,_*E,0),u.push(0,E,0),d.push(.5,.5),p++;let P=p;for(let F=0;F<=s;F++){let L=F/s*l+o,I=Math.cos(L),D=Math.sin(L);M.x=w*D,M.y=_*E,M.z=w*I,f.push(M.x,M.y,M.z),u.push(0,E,0),y.x=I*.5+.5,y.y=D*.5*E+.5,d.push(y.x,y.y),p++}for(let F=0;F<s;F++){let T=b+F,L=P+F;x===!0?h.push(L,L+1,T):h.push(L+1,L,T),S+=3}c.addGroup(m,S,x===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xa=class i extends qi{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},eh=class i extends Pe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(A){let v=new st,x=new st,b=new st;for(let y=0;y<e.length;y+=3)d(e[y+0],v),d(e[y+1],x),d(e[y+2],b),l(v,x,b,A)}function l(A,v,x,b){let y=b+1,M=[];for(let S=0;S<=y;S++){M[S]=[];let w=A.clone().lerp(x,S/y),E=v.clone().lerp(x,S/y),P=y-S;for(let F=0;F<=P;F++)F===0&&S===y?M[S][F]=w:M[S][F]=w.clone().lerp(E,F/P)}for(let S=0;S<y;S++)for(let w=0;w<2*(y-S)-1;w++){let E=Math.floor(w/2);w%2===0?(u(M[S][E+1]),u(M[S+1][E]),u(M[S][E])):(u(M[S][E+1]),u(M[S+1][E+1]),u(M[S+1][E]))}}function c(A){let v=new st;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(A),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let A=new st;for(let v=0;v<r.length;v+=3){A.x=r[v+0],A.y=r[v+1],A.z=r[v+2];let x=_(A)/2/Math.PI+.5,b=m(A)/Math.PI+.5;a.push(x,1-b)}p(),f()}function f(){for(let A=0;A<a.length;A+=6){let v=a[A+0],x=a[A+2],b=a[A+4],y=Math.max(v,x,b),M=Math.min(v,x,b);y>.9&&M<.1&&(v<.2&&(a[A+0]+=1),x<.2&&(a[A+2]+=1),b<.2&&(a[A+4]+=1))}}function u(A){r.push(A.x,A.y,A.z)}function d(A,v){let x=A*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function p(){let A=new st,v=new st,x=new st,b=new st,y=new ie,M=new ie,S=new ie;for(let w=0,E=0;w<r.length;w+=9,E+=6){A.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),y.set(a[E+0],a[E+1]),M.set(a[E+2],a[E+3]),S.set(a[E+4],a[E+5]),b.copy(A).add(v).add(x).divideScalar(3);let P=_(b);g(y,E+0,A,P),g(M,E+2,v,P),g(S,E+4,x,P)}}function g(A,v,x,b){b<0&&A.x===1&&(a[v]=A.x-1),x.x===0&&x.z===0&&(a[v]=b/2/Math.PI+.5)}function _(A){return Math.atan2(A.z,-A.x)}function m(A){return Math.atan2(-A.y,Math.sqrt(A.x*A.x+A.z*A.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var vr=class i extends eh{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var yr=class i extends Pe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new st,p=new ie;for(let g=0;g<=s;g++){for(let _=0;_<=n;_++){let m=r+_/n*a;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),p.x=(d.x/e+1)/2,p.y=(d.y/e+1)/2,h.push(p.x,p.y)}f+=u}for(let g=0;g<s;g++){let _=g*(n+1);for(let m=0;m<n;m++){let A=m+_,v=A,x=A+n+1,b=A+n+2,y=A+1;o.push(v,x,y),o.push(x,b,y)}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var dl=class i extends Pe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new st,u=new st,d=[],p=[],g=[],_=[];for(let m=0;m<=n;m++){let A=[],v=m/n,x=0;m===0&&a===0?x=.5/e:m===n&&l===Math.PI&&(x=-.5/e);for(let b=0;b<=e;b++){let y=b/e;f.x=-t*Math.cos(s+y*r)*Math.sin(a+v*o),f.y=t*Math.cos(a+v*o),f.z=t*Math.sin(s+y*r)*Math.sin(a+v*o),p.push(f.x,f.y,f.z),u.copy(f).normalize(),g.push(u.x,u.y,u.z),_.push(y+x,1-v),A.push(c++)}h.push(A)}for(let m=0;m<n;m++)for(let A=0;A<e;A++){let v=h[m][A+1],x=h[m][A],b=h[m+1][A],y=h[m+1][A+1];(m!==0||a>0)&&d.push(v,x,y),(m!==n-1||l<Math.PI)&&d.push(x,b,y)}this.setIndex(d),this.setAttribute("position",new Qt(p,3)),this.setAttribute("normal",new Qt(g,3)),this.setAttribute("uv",new Qt(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kr=class extends Ms{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Gs=class extends Ms{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wh,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function jc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Kg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Xo=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nh=class extends Xo{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:k0,endingEnd:k0}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case N0:r=t,o=2*e-n;break;case z0:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case N0:a=t,l=2*n-e;break;case z0:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),g=p*p,_=g*p,m=-u*_+2*u*g-u*p,A=(1+u)*_+(-1.5-2*u)*g+(-.5+u)*p+1,v=(-1-d)*_+(1.5+d)*g+.5*p,x=d*_-d*g;for(let b=0;b!==o;++b)r[b]=m*a[h+b]+A*a[c+b]+v*a[l+b]+x*a[f+b];return r}},ih=class extends Xo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},sh=class extends Xo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ls=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jc(e,this.TimeBufferType),this.values=jc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jc(t.times,Array),values:jc(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nh(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case tl:e=this.InterpolantFactoryMethodDiscrete;break;case Uf:e=this.InterpolantFactoryMethodLinear;break;case m1:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tl;case this.InterpolantFactoryMethodLinear:return Uf;case this.InterpolantFactoryMethodSmooth:return m1}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Kg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===m1,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,u=f-n,d=f+n;for(let p=0;p!==n;++p){let g=e[f+p];if(g!==e[u+p]||g!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,u=a*n;for(let d=0;d!==n;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ls.prototype.TimeBufferType=Float32Array;ls.prototype.ValueBufferType=Float32Array;ls.prototype.DefaultInterpolation=Uf;var to=class extends ls{constructor(t,e,n){super(t,e,n)}};to.prototype.ValueTypeName="bool";to.prototype.ValueBufferType=Array;to.prototype.DefaultInterpolation=tl;to.prototype.InterpolantFactoryMethodLinear=void 0;to.prototype.InterpolantFactoryMethodSmooth=void 0;var rh=class extends ls{};rh.prototype.ValueTypeName="color";var oh=class extends ls{};oh.prototype.ValueTypeName="number";var ah=class extends Xo{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ye.slerpFlat(r,0,a,c-o,a,c,l);return r}},pl=class extends ls{InterpolantFactoryMethodLinear(t){return new ah(this.times,this.values,this.getValueSize(),t)}};pl.prototype.ValueTypeName="quaternion";pl.prototype.InterpolantFactoryMethodSmooth=void 0;var eo=class extends ls{constructor(t,e,n){super(t,e,n)}};eo.prototype.ValueTypeName="string";eo.prototype.ValueBufferType=Array;eo.prototype.DefaultInterpolation=tl;eo.prototype.InterpolantFactoryMethodLinear=void 0;eo.prototype.InterpolantFactoryMethodSmooth=void 0;var ch=class extends ls{};ch.prototype.ValueTypeName="vector";var lh=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],p=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null}}},t6=new lh,fh=class{constructor(t){this.manager=t!==void 0?t:t6,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};fh.DEFAULT_MATERIAL_NAME="__DEFAULT";var qa=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},qo=class extends qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},j1=new Me,qu=new st,ju=new st,ml=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ga,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new Ue(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;qu.setFromMatrixPosition(t.matrixWorld),e.position.copy(qu),ju.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ju),e.updateMatrixWorld(),j1.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(j1),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(j1)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Yu=new Me,Fa=new st,Y1=new st,hh=class extends ml{constructor(){super(new Zn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new Ue(2,1,1,1),new Ue(0,1,1,1),new Ue(3,1,1,1),new Ue(1,1,1,1),new Ue(3,0,1,1),new Ue(1,0,1,1)],this._cubeDirections=[new st(1,0,0),new st(-1,0,0),new st(0,0,1),new st(0,0,-1),new st(0,1,0),new st(0,-1,0)],this._cubeUps=[new st(0,1,0),new st(0,1,0),new st(0,1,0),new st(0,1,0),new st(0,0,1),new st(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Fa.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fa),Y1.copy(n.position),Y1.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Y1),n.updateMatrixWorld(),s.makeTranslation(-Fa.x,-Fa.y,-Fa.z),Yu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yu)}},jo=class extends qa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},uh=class extends ml{constructor(){super(new Vo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yo=class extends qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Th="\\[\\]\\.:\\/",e6=new RegExp("["+Th+"]","g"),Eh="[^"+Th+"]",n6="[^"+Th.replace("\\.","")+"]",i6=/((?:WC+[\/:])*)/.source.replace("WC",Eh),s6=/(WCOD+)?/.source.replace("WCOD",n6),r6=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Eh),o6=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Eh),a6=new RegExp("^"+i6+s6+r6+o6+"$"),c6=["material","materials","bones","map"],dh=class{constructor(t,e,n){let s=n||nn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},nn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(e6,"")}static parseTrackName(t){let e=a6.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);c6.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=dh;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _7=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var{PI:Qn,cos:Rn,sin:We,abs:Ah,max:w7}=Math,Fn=2*Qn,pd="#e69842",bl="#ffdc89",_l="#ffefd8",md="#5de8db",l6="#a4bcff",gd="#fd6040",no=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ya=(i,t)=>new Et(i).multiplyScalar(t);function xd(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(f="silk",u="head")=>i.part(f,u);function a(f,u,d,p){let g;for(let _=0;_<=u;_++){let m=_/u,A=[];for(let v=0;v<=f;v++){let x=v/f;if(A.push([d(x,m),p(x,m)]),v&&_){let b=g[v-1],y=g[v],M=A[v],S=A[v-1];i.quad(b[0],y[0],M[0],S[0],[b[1],y[1],M[1],S[1]])}}g=A}}function o([f,u,d],p,g,_=p,m=p,A=7){a(A,4,(v,x)=>[f+p*We(x*Qn)*We(v*Fn),u-_*Rn(x*Qn),d+m*We(x*Qn)*Rn(v*Fn)],(v,x)=>Ya(g,.45+.77*x))}function l(f,u,d,p,g){let _=new st(...u).sub(new st(...f)).normalize(),m=new st(0,0,1).cross(_).normalize(),A=_.clone().cross(m);a(6,1,(v,x)=>{let b=new st(...no(f,u,x)),y=d+(p-d)*x;return b.addScaledVector(m,y*Rn(v*Fn)).addScaledVector(A,y*We(v*Fn)).toArray()},(v,x)=>Ya(g,.74+.35*x))}function c(f,u,d,p,g,_=0){let m=Math.atan2(u[1]-f[1],u[0]-f[0]);a(n?2:4,n?5:8,(A,v)=>{let[x,b,y]=no(f,u,v),M=A*2-1,S=d*M*(.045+We(v*Qn)**.76)+_*We(v*Qn);return[x-S*We(m),b+S*Rn(m),y+.049*We(v*Qn)-.043*Ah(M)]},(A,v)=>new Et(p).lerp(new Et(g),v*v).multiplyScalar(.72+.37*A+.15*(A===.5)))}let h=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),a(26,2,(u,d)=>{let p=Fn*u,g=.491+.02*d;return[h*g*We(p),5.956+.1*Rn(p)+.074*d+.021*We(p)**2,(g+.018+.023*Rn(p))*Rn(p)-.019]},(u,d)=>d===.5?bl:pd),o([0,6.039,.531],.079,pd,.103,.033),o([0,6.042,.554],.053,e==="gem"?md:"#368aba",.081,.031)),e==="plume")for(let f of[-1,1]){r();for(let u=0;u<3;u++)c([f*.344,5.983,.239],[f*(.809-.095*u),6.287+.171*u,-.029],.071,l6,_l,f*.033);r("silk","chest");for(let u=0;u<2;u++){let d=u?7:9;for(let p=0;p<d;p++){let g=p/(d-1),_=[f*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*u],m=[f*((u?1.489:1.941)-.826*g+.293*We(Qn*g)),(u?3.551:2.96)+2.227*g,-1.66-.228*g-.158*u];c(_,m,u?.163:.217,u?"#447bb4":"#6296d8",u?"#fffce7":"#ceffff",f*.169)}}r("metal","chest"),o([f*.403,4.542,-.379],.144,bl,.187,.104)}if(e==="grove"){let f=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let u of[-1,1]){let d=[u*.263,6.137,-.042],p=[u*.523,6.496,-.128],g=[u*.396,6.875,-.168],_=[u*.889,6.593,-.116];r("suede"),l(d,p,.117,.071,"#734236"),l(p,g,.076,.019,"#984c34"),l(p,_,.058,.016,"#995439"),l(p,[u*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,A]of[g,_,p].entries()){r();for(let v=-1;v<2;v++){let x=.918+v*1.013+.17*We(2.6*m+s);c(A,[A[0]+u*.261*Rn(x),A[1]+.239*We(x),A[2]+v*.099],.093,"#19604c",f,.039*u)}(m===1||m===2)&&(r("metal"),l(A,[A[0],A[1]-.14,A[2]],.009,.008,bl),o([A[0],A[1]-.168,A[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let f=-2;f<=2;f++){let u=Ah(f),d=.138-.014*u,p=[f*.129,5.994,.107-.063*u],g=[f*.308,6.971-.173*u,.163-.134*u],_=m=>{let A=no(p,g,.675);return[A[0]+d*Rn(Fn*m/6),A[1]-f*.021*Rn(Fn*m/6),A[2]+d*We(Fn*m/6)]};for(let m=0;m<6;m++){let A=u===1?["#2574a0",md,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],v=_(m),x=_(m+1),b=y=>no(y,p,.968);i.quad(b(v),b(x),x,v,[A[0],A[0],A[m%2+1],A[1]]),i.tri(v,x,g,[A[1],A[(m+1)%3],A[2]])}}}if(e==="moss"){r("suede");let f=t.b?.id%2?"#df4958":"#6851bf",u=(g,_,m)=>[_*We(g),m+.039*We(4*g)*_+.097*_*We(g),.929*_*Rn(g)-.054],d=(g,_)=>{let m=Qn*_*.5;return u(Fn*g,.904*We(m),6.058+.531*Rn(m)+.088*We(Qn*_))},p=n?24:38;a(p,8,d,(g,_)=>Ya(f,.789+.32*Rn(_*Qn)+.069*Rn(9*Fn*g))),a(p*2,3,(g,_)=>u(Fn*g,.902-.569*_,6.058+.022*We(_*Qn)+.061*_),(g,_)=>Ya(_l,.61+.173*Rn(p*Fn*g)-.22*_)),a(p,2,(g,_)=>u(Fn*g,.901+.013*We(_*Qn),6.056+.052*_),()=>_l);for(let g=0;g<12;g++){let _=g*.382%1,m=.394+.462*((.62*g+.21)%1),A=.066+.021*Rn(g*5);a(8,1,(v,x)=>{let[b,y,M]=d(_+x*.19*A*We(v*Fn),m+x*.888*A*Rn(v*Fn));return[b*1.008,y+.021-.009*x,M*1.008]},()=>_l)}}if(e==="reef"){let f=(u,d,p,g)=>no(no(u,d,g),no(d,p,g),g);for(let u of[-1,1]){let d=(p,g)=>f([u*.361,5.498+.251*p,.024],[u*(.669+.174*p),5.337+.517*p,.057],[u*(.773+.148*p),5.416+.837*p,-.38],g);r(),a(16,5,(p,g)=>d(p,g*(1-.141*Ah(We(4*Qn*p)))),(p,g)=>new Et(t.skin).lerp(new Et(gd),g).multiplyScalar(.88+.18*Rn(8*Qn*p))),r("metal");for(let p=0;p<=4;p++)for(let g=0;g<3;g++)l(d(p/4,g/3),d(p/4,(g+1)/3),.017-.004*g,.013-.004*g,bl)}r();for(let u=0;u<5;u++)c([0,6.03,.34-u*.161],[0,6.563+.18*We(u*.879),.137-u*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),a(12,9,(u,d)=>{let p=.207-.147*d;return[p*Rn(Fn*u),3.144+.19*d+.161*We(d*Qn)+p*We(Fn*u),-.166-1.164*d]},(u,d)=>Ya(t.skin,.8+.21*We(Fn*u))),r("silk","hips");for(let u of[-1,1])c([0,3.35,-1.266],[u*.592,3.64,-1.714],.176,t.skin,gd,-.156*u)}}var{sin:Ws,cos:Za,PI:wl}=Math,Ml=2*wl;function vd(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",a=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!a&&!o)return;let l="#432621",c="#7d4931",h="#b28b56",f="#8c5b36",u="#244649";i.part("leather","chest");let d=(g,_,m,A,v,x,b)=>[g+A*Ws(b),_+v,m+x*Za(b)],p=(g,_,m,A)=>{let v=_(0),x=m(0);for(let b=1;b<=g;b++){let y=_(b/g*Ml),M=m(b/g*Ml);i.quad(v,x,M,y,typeof A=="function"?A(b):A),v=y,x=M}};if(r){let g=(m,A=0)=>v=>d(0,3.34,-.526-.056*m,.316+.115*m+A,m*.873,.212+.046*m+A,v);i.part("suede","chest");let _=t.plain?7:17;for(let m=0;m<_;m++){let A=(v,x)=>b=>g(v,.005*Ws(b*9+wl*m)+x)(b);p(26,A(m/_,0),A((m+.76)/_,.006),m%2?"#916137":"#8a5e3e"),p(26,A((m+.76)/_,.006),A((m+1)/_,-.001),"#7b563d")}for(let m=0;m<11;m++){let A=m*Ml/11,v=(x,b)=>g(x,.018)(A+b);i.quad(v(.02,-.035),v(.02,.035),v(.992,.026),v(.992,-.026),"#805032")}for(let m of[0,.07,.88,.955])p(24,g(m,.017),g(m+.052,.021),m===.88?l:h);p(24,g(.995,.023),g(1,-.029),f),p(24,g(.984),()=>[0,4.17,-.59],"#553021"),p(24,g(.006),()=>[0,3.34,-.525],c);for(let m=0;m<16;m++){let A=m*2.4,v=-.647+.176*Ws(A),x=.322*Za(A),b=(M,S)=>[x*(.74+M*M*.92)+S*.078*Ws(M*wl),4.18+(.355+.151*Ws(7*m))*M,v-.223*M*M+.074*Math.abs(S)*Ws(M*wl)],y=["#3e6437","#6a7936","#80914c"][m%3];for(let M=0;M<4;M++)for(let S of[-1,1])i.quad(b(M/4,S),b(M/4,0),b((M+1)/4,0),b((M+1)/4,S),S>0?y:new Et(y).multiplyScalar(.66));if(!t.plain&&m%3===1){let[M,S,w]=b(1,0);for(let E=0;E<5;E++){let P=E*Ml/5,F=(T,L)=>[M+T*.087*Ws(P+L),S+T*.087*Za(P+L),w-T*.041];i.quad(F(0,0),F(.73,-.71),F(1,0),F(.73,.71),m%2?"#d59743":"#e6d4af")}}}}else{let g=(_,m,A,v,x,b)=>{let y=(M,S,w)=>[M*m,v+S*_,x+w*A];for(let M of[-1,1])i.quad(y(M,-1,-1),y(M,-1,1),y(M,1,1),y(M,1,-1),b),i.quad(y(-1,M,-1),y(-1,M,1),y(1,M,1),y(1,M,-1),b),i.quad(y(-1,-1,M),y(-1,1,M),y(1,1,M),y(1,-1,M),b)};g(.452,.45,.225,3.833,-.592,o?u:c),g(.209,.463,.256,4.085,-.592,o?"#214455":l);for(let _ of[3.5,3.86,4.18])g(.028,.461,.262,_,-.59,h);for(let _=0;_<(o?3:1);_++){let m=o?.091:.184,A=v=>x=>[v,4.27+m+(_-1)*m*.65+m*Za(x),-.547-_*m*1.51+m*Ws(x)];p(12,A(-.531),A(.531),o?"#ffdba0":u);for(let v of[-1,1])p(12,A(v*.531),x=>A(v*.534)(0),h),p(12,A(v*.296),x=>{let[b,y,M]=A(.36*v)(x);return[b,y+.014*Za(x),M+.014*Ws(x)]},l)}}}var f6=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function yd(){let i=[],t=[],e=[],n=[],s=[],r=[],a=[],o=[],l=new Map,c=new Map,h=0,f="",u=(m,A="")=>{h=Math.max(0,f6.indexOf(m)),f=A};function d(m,A){let v=A;v.isColor||(l.has(v)||l.set(v,new Et(v)),v=l.get(v));let x=m[0],b=m[1],y=m[2],M=m[3]??0,S=m[4]??0,w=Math.imul(Math.round(x*1e5),73856093)^Math.imul(Math.round(b*1e5),19349663)^Math.imul(Math.round(y*1e5),83492791),E=c.get(w)??-1;for(let F=E;F>=0;F=o[F]){let T=F*3;if(r[F]===h&&a[F]===f&&t[T]===v.r&&t[T+1]===v.g&&t[T+2]===v.b&&s[F*2]===M&&s[F*2+1]===S&&Math.abs(x-i[T])+Math.abs(b-i[T+1])+Math.abs(y-i[T+2])<1e-5)return F}let P=i.length/3;return c.set(w,P),o.push(E),i.push(x,b,y),t.push(v.r,v.g,v.b),s.push(M,S),r.push(h),a.push(f),P}let p=(m,A,v,x)=>{let[b,y,M]=Array.isArray(x)?x:[x,x,x];n.push(d(m,b),d(A,y),d(v,M))},g=(m,A,v,x,b)=>{Array.isArray(b)?(p(m,A,v,b),p(m,v,x,[b[0],b[2],b[3]])):(p(m,A,v,b),p(m,v,x,b))};function _(){let m=new Pe;m.setAttribute("position",new Qt(i,3)),m.setAttribute("color",new Qt(t,3)),m.setAttribute("uv",new Qt(s,2)),m.setAttribute("finishId",new Qt(r,1)),m.setIndex(n),m.computeVertexNormals();let A=m.attributes.normal.array;for(let v of c.values())for(let x=v;x>=0;x=o[x]){let b=3*x,y=0,M=0,S=0;for(let E=v;E>=0;E=o[E]){let P=3*E;a[x]!==a[E]||Math.abs(i[b]-i[P])+Math.abs(i[b+1]-i[P+1])+Math.abs(i[b+2]-i[P+2])>2e-5||A[b]*A[P]+A[b+1]*A[P+1]+A[b+2]*A[P+2]<.48||(y+=A[P],M+=A[P+1],S+=A[P+2])}let w=1/(Math.hypot(y,M,S)||1);e[b]=y*w,e[b+1]=M*w,e[b+2]=S*w}return A.set(e),m.userData.bones=a,m}return{part:u,tri:p,quad:g,finish:_}}function bd(i){let t=new Gs({side:on,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"oils-2",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:vn,cos:xe,sin:ee,min:br,max:wi,abs:an}=Math,gn=2*vn,Ch=new Map;function Ut(i,t=1){return typeof i=="string"&&(Ch.has(i)||Ch.set(i,new Et(i)),i=Ch.get(i)),t===1?i:i.clone().multiplyScalar(t)}var qs=(i,t,e)=>i+(t-i)*e,Rh=(i,t,e)=>i.map((n,s)=>qs(n,t[s],e)),Sl="#211b1b",Ze="#b48b54",Tl="#e0bd83",h6="#dbc99f",xn="#472920",Sn="#694130",Xs="#191a27",io="#34384f",Qo="#596078",Ph="#1d5156",hs="#915b34",Ko="#291c20",u6=[["#61343a","#633d2e","#dcb782"],["#27585c","#272e3e","#b09e79"],["#49354b","#214044","#b88049"],["#243658","#302638","#997854"],["#7e4636","#443431","#c9a572"],["#434f36","#523326","#c9a777"]];function _d(i,t){let{hero:e,job:n,female:s,skin:r,seed:a=0,plain:o,kind:l,b:c}=t,h=e||n==="watch",f=n==="trader",u=f&&c.culture==="roma",d=n==="gardener",p=d||n==="artisan"||n==="porter",g=(p||n==="sailor")&&!t.rugged,_=l==="plume"||l==="reef",m=n==="envoy"||n==="scholar",[A,v,x]=e?[io,Ph,Ze]:h?["#414757","#592a29",Ze]:d?["#777640","#50432c","#b3a060"]:u?["#33505b","#412735","#c6a96b"]:f?["#264347","#523650","#c3a679"]:u6[(a+t.i+c.id)%6],b=t.guest?.coat?new Et(t.guest.coat).lerp(new Et(A),.51):A,y=e?36:o?14:26,M=e?20:o?8:14,S=(U="cloth",R="torso")=>i.part(U,R);function w(U,R,H=0,W=!1,Y=null,J=0){let $=(X,Q,j=0)=>{let[G,nt,lt,ot,,tt=0,it=0,ft=0]=X,Z=j+it*(.74*xe(H*Q+1.7*G)+.32*xe(3*Q-4*G)+.18*ee(5*Q+.9*G)),q=W&&G<2.87&&tt*ee(Q)<0?.88:1;return[tt+(nt+Z)*ee(Q)*q,G+ft*xe(Q)+(Y?Y(Q,G):0),ot+(lt+Z)*xe(Q)]},B;for(let X=0;X<U.length;X++){let Q=U[X],j=U[X-1],G=Array.from({length:R},(nt,lt)=>{let ot=gn*lt/R,tt=xe(H*ot+1.7*Q[0]);return{p:$(Q,ot),v:1+.067*xe(ot-.45)+br(.24,an(Q[6]||0)*7)*tt}});if(B&&j[4])for(let nt=0;nt<R;nt++){let lt=(nt+1)%R,ot=B[nt],tt=B[lt],it=G[lt],ft=G[nt],Z=j[4],q=J&&Q[4]?Ut(Z).clone().lerp(Ut(Q[4]),J):Z;i.quad(ot.p,tt.p,it.p,ft.p,[Ut(Z,.953*ot.v),Ut(Z,.953*tt.v),Ut(q,it.v),Ut(q,ft.v)])}B=G}return(X,Q,j=0)=>{let G=1;for(;G<U.length-1&&U[G][0]<Q;)G++;let nt=U[G-1],lt=U[G],ot=wi(0,br(1,(Q-nt[0])/(lt[0]-nt[0]||1)));return Rh($(nt,X,j),$(lt,X,j),ot)}}function E([U,R,H],W,Y,J,$,B=8,X=4){let Q=(j,G)=>[U+W*xe(G)*ee(j),R+Y*ee(G),H+J*xe(G)*xe(j)];for(let j=0;j<X;j++){let G=vn*(j/X-.5),nt=G+vn/X,lt=Ut($,.67+.54*j/X);for(let ot=0;ot<B;ot++){let tt=gn*ot/B,it=tt+gn/B;j&&i.tri(Q(tt,G),Q(it,G),Q(it,nt),lt),j<X-1&&i.tri(Q(it,nt),Q(tt,nt),Q(tt,G),lt)}}}function P(U,R,H){let W=U(0,0),Y=U(0,1);for(let J=1;J<=R;J++){let $=U(J/R,0),B=U(J/R,1);i.quad(W,$,B,Y,typeof H=="function"?H((J-.5)/R):H),W=$,Y=B}}function F(U,R,H=8){let W=(Y,J)=>U(R*J*ee(Y),R*J*xe(Y));for(let Y=0;Y<H;Y++){let J=gn*Y/H,$=W(J,Y%2?.67:1);i.tri(W(J-vn/H,.298),W(J,0),$,Tl),i.tri($,W(J,0),W(J+vn/H,.298),Ze)}}let T=s?.609:.753,L=s?.451:.477,I=s?.173:.22;S("skin","neck");let D=w([[4.74,T*.589,.231,.013,Ut(r,.68),0,.012,-.075],[4.93,T*.602,.284,.014,Ut(r,.83),0,.011,-.066],[4.987,T*.638,.304,.004,Ut(r,.97),0,.005,-.048],[5.042,T*.519,.284,-.003,Ut(r,1.02),0,.007,-.033],[5.119,I*1.378,I*1.144,-.028,r,0,.006,-.021],[5.199,I*1.121,I*1.067,-.031,Ut(r,.84),0,.007],[5.324,I*1.065,I*1.046,-.027,Ut(r,.77),0,.008],[5.397,I*1.043,I,-.018,Ut(r,.67)],[5.58,I*.656,I*.81,0]],y,4,!1,(U,R)=>-.036*xe(U*4)*wi(0,1-an(R-4.97)*5));if(g)for(let U of[-1,1]){let R=H=>Ut(r,H*.46+.54);for(let[H,W,Y]of[[0,.62,.843],[.62,1,1.09]])P((J,$)=>D(U*(.054+.898*J),4.962+.061*qs(H,W,$)-.028*J*J,.012*ee(vn*J)),9,R(Y)),P((J,$)=>D(U*(.146+.947*J+.208*qs(H,W,$)),4.991+J*.341,.01*ee(vn*J)),9,R(Y+.025))}S(h?"suede":"cloth");let V=h?Xs:Ut(b,.63),N=w([[2.805,.33,.239,-.03,V],[3.09,.5,.301,-.01,V],[3.46,L,.31,-.01,b],[3.651,L+.007,.333,-.02,Ut(b,.55),0,.018],[3.743,L+.061,.387,-.017,Ut(b,.77),0,.021,.027],[3.815,L+.072,.379,-.004,Ut(b,1.15),0,.027,-.013],[3.87,L+.047,.345,.006,Ut(b,.73),0,.026,-.019],[3.937,L+.069,.366,.007,b,0,.028,-.017],[4.029,L+.054,.336,.001,Ut(b,.85),0,.018,-.026],[4.108,T-.112,.344,.012,b,0,.022,-.041],[4.288,T-.059,.366,.024,Ut(b,.877),0,.021,-.002],[4.38,T-.014,.382,.028,b,0,.012,.018],[4.562,T,.406,.031,Ut(b,1.134),0,.009],[4.711,T+.015,.386,.011,b,0,.017,.018],[4.86,T-.01,.328,.01,Ut(b,.88),0,.007],[4.939,T-.109,.274,-.01,b,0,0,g?-.052:0],[4.972,.477,.279,-.018,b,0,0,g?-.114:0],[4.98,.407,.238,-.018,null,0,0,g?-.114:0]],y,6,!1,(U,R)=>ee(U*2+R*4.43)*.116*wi(0,1-an(R-3.872)*2.3),.849);function k(U,R,H,W,Y=.015,J=y){P(($,B)=>U(gn*$,typeof R=="number"?R+B*H:R(gn*$)+B*H,Y),J,W)}function C(U,R,H){let[W,Y,J]=U;E([W,Y,J-.063],R*.944,R*.947,.095,xn,12,5),E(U,R,R,.045,Ze,12,5),E([W,Y,J+.024],R*.834,R*.83,.037,Xs,12,5),F(($,B)=>[W+$,Y+B,J+.064],R*.815),E([W,Y,J+.066],R*.233,R*.239,.022,H)}if(h||f||m)for(let U of[-1,1]){let R=(H,W,Y=.038)=>{let J=3.667+H*1.069,$=.091*wi(0,(H-.729)/.271)+.107*wi(0,1-9*H);return N(U*(W*(.443+.384*H)+.042+.052*H),J,Y+.026*ee(vn*W)-$)};S(h?"leather":"silk");for(let H=0;H<6;H++)P((W,Y)=>R(W,(H+Y)/6),17,h?Ut(U<0?io:A,.81+ee(H*.61)*.32):Ut(b,.782+ee(H*.61)*.28));for(let H of[.022,.926])P((W,Y)=>R(W,H+Y*.052,.057),17,h?Qo:x);if(!o&&(P((H,W)=>R(.052+H*.857,.087+W*.029,.059),15,H=>Ut(h?U>0?Ze:Qo:h6,.74+.26*ee(H*vn))),h&&U===1)){let H=(W,Y)=>R(.591+.11*W,.268+.552*Y,.078);for(let W=0;W<2;W++)P((Y,J)=>H(.076*J+.74*Y+.182*W,.031+.321*Y),4,Ut(Qo,.94))}if(h)for(let H=0;H<3;H++){let W=.151+H*.161;P((Y,J)=>R(W-.066*xe(.5*vn*Y)+J*.029,Y,.061),9,Ut(Xs,1.14)),P((Y,J)=>R(W-.066*xe(.5*vn*Y)+.029+J*.011,Y,.062),9,Ut(Qo,.759)),o||E(R(W+.006,.885,.068),.013,.015,.011,x,5,3)}}if(g){let U=w([[4.903,.506,.351,.009,Ut(v,.71),0,0,-.123],[4.954,.503,.358,.013,v,0,0,-.117],[4.973,.484,.347,.014,x,0,0,-.107],[4.994,.472,.332,.009,Ut(v,1.12),0,0,-.101],[5.006,.453,.326,.003,Ut(v,.57),0,0,-.096],[4.948,.369,.257,-.015,null,0,0,-.092]],y,5,!1,($,B)=>-.027*xe($*4)+.013*xe($*2)-.089*wi(0,-xe($)));k(U,4.936,.012,Sn,.007);let R=($,B,X=0)=>N(-1.243+2.136*$+.219*B,3.557+1.244*$+.093*(1-B),.049+.017*ee(vn*B)+X);S("leather");for(let[$,B,X]of[[0,.076,hs],[.076,.41,Sn],[.41,.924,Sn],[.924,1,hs]])P((Q,j)=>R(Q,qs($,B,j)),25,X);if(!o)for(let $ of[.121,.834])for(let B=0;B<17;B++)P((X,Q)=>R(.091+.884/17*(B+X*.593),$+.031*Q,.012),1,Ut(x,.91));let H=$=>R(1,$),W=$=>[H($),[.535+.166*$,4.946-.05*$,.183],[.491+.158*$,4.976-.034*$,.117],[.476+.152*$,4.989-.028*$,.01],[.449+.154*$,4.964-.026*$,-.131],[.387+.162*$,4.86,-.291],[.308+.142*$,4.52,-.351],[.265+.13*$,4.151,-.51]],Y=W(0),J=W(1);for(let $=1;$<Y.length;$++)for(let[B,X,Q]of[[0,.076,hs],[.076,.41,Sn],[.41,.924,Sn],[.924,1,hs]]){let j=(G,nt)=>G===0?H(nt):Rh(Y[G],J[G],nt);i.quad(j($-1,B),j($,B),j($,X),j($-1,X),Q)}S("metal");for(let $ of[.25,.32,.745,.792])P((B,X)=>R($+.016*X,-.092+1.184*B,.011),4,Ze);if(C(N(-.077,4.556,.019),.089,"#478982"),d){let[$,B,X]=R(.827,.5),Q=(j,G,nt,lt,ot,tt)=>{let it=(ft,Z)=>[$+G*xe(j)*ft-nt*ee(j)*Z,B+G*ee(j)*ft+nt*xe(j)*Z,X+ot-G*.38*xe(j)*ft+lt*ft+.012*(1-an(Z))];for(let ft of[-1,1]){let Z=Ut(tt,ft>0?1:.74);i.quad(it(0,0),it(.51,ft),it(.85,.6*ft),it(.75,0),Z),i.tri(it(.75,0),it(.85,.6*ft),it(1,0),Z)}};S("cloth");for(let j of[.298,1.44,3.76,4.73])Q(j,.213,.056,.024,.043,"#80a054");for(let j=0;j<6;j++)Q(gn*j/6+.25,.135,.053,.046,.058,"#fff1c3");S("metal"),E([$,B,X+.092],.049,.049,.052,"#e5a52e")}S("leather");for(let $ of[-1,1]){let B=(X,Q)=>N(-.077+$*(.023+.44*X+.022*Q),4.556+.288*X+.037*X*X,.021);P(B,12,Ko),o||P((X,Q)=>N(-.077+$*(.025+.44*X+.007*Q),4.556+.288*X+.037*X*X,.028),12,Ze),P((X,Q)=>Rh(B(1,Q),U($*(.697+.033*Q),4.953,.009),X),4,Ko)}}if(h||f||m||t.rugged){S("silk","chest");let U=h&&!e?"#612f36":v,R=w([[4.49,.448,.396,.043,Ut(U,.39),0,.016,-.031],[4.567,.543,.554,.032,Ut(U,.651),0,.012,-.066],[4.643,.593,.584,.033,Ut(U,1.144),0,.018,-.066],[4.696,.616,.541,.032,Ut(U,.719),0,.017,-.059],[4.725,.628,.513,.031,Ut(U,.53),0,.016,-.057],[4.794,.684,.564,.024,Ut(U,.963),0,.014,-.057],[4.856,.731,.557,.024,Ut(U,1.14),0,.025,-.052],[4.895,.699,.507,.019,Ut(U,.812),0,.015,-.048],[4.934,.664,.459,.012,Ut(U,.492),0,.016,-.044],[5.01,.674,.477,.018,Ut(U,1.067),0,.013,-.038],[5.078,.578,.451,0,Ut(U,1.28),0,.017,-.034],[5.15,.474,.378,0,Ut(U,1.061),0,.014,-.023],[5.192,.326,.318,-.009,Ut(U,.638),0,.01,-.017],[5.209,.158,.152,-.027,Ut(U,.488)]],y,6,!1,(W,Y)=>{let J=Math.max(0,1-(Y-4.49)*1.31);return ee(W+.156)*.144*J+.106*ee(W)**4*J+.043*ee(W*2-Y*4.068)+.026*xe(W*3-.387)*J},.89);if(k(R,W=>4.609+.009*ee(4*W),.019,e?"#437e7e":Ut(U,1.49),.011),f){S("leather","chest");for(let W of[4.62,4.827]){let Y=(J,$,B=0)=>R(J-.5,W+.079*$+.022*ee(4*J),.023+B);P(Y,14,Ut(Sn,.86));for(let J of[.045,.843])P(($,B)=>Y($,J+.102*B,.006),14,hs);S("metal","chest");for(let J of[-1,1])E(Y(.5+J*.399,.46,.024),.03,.036,.026,Ze);if(!o){for(let J of[1,-1])P(($,B)=>Y(.5+J*(.074+.024*B),-.16+$*1.31,.022),5,Ze);for(let J of[-.191,1.08])P(($,B)=>Y(.409+.182*$,J+B*.116,.022),4,Ze)}S("leather","chest")}}else S("metal","chest"),C(R(-.44,4.669,.031),e?.168:.139,"#6ab5af")}if((e||f)&&!_){S("cloth","cape");let U=($,B,X=0)=>[($-.5)*((e?1.286:1.227)+.186*B)-.044*B,4.956-.126*(2*$-1)**2-B*((e?2.093:.992)-.31*an($-.5)+.103*ee($*9))+.396*wi(0,1-an($-.5)*9)*B**7,-.325-(e?.923:.456)*B-(f?.05*an($-.5):0)-.023*B*ee($*33+1.74*B)-.063*ee(B*vn)-(.024+.085*B)*xe($*vn*6+B)-X],R="#ffdc91",H="#fff1ba",W="#c38b44",Y="#126d71",J=[0,.16,.32,.49,.62,.78,.82,.86,.916,.954,.98,1];for(let $=0;$<22;$++)for(let B=1;B<J.length;B++){let X=(G,nt)=>U(($+G)/22,J[B-1+nt]),Q=e?B===9?R:B>9||$===0||$===21?Xs:B===8?Ph:Ut(Y,.594+.665*(B/10)+.243*xe(.822*$+J[B])):$===0||$===21?b:B===9?x:B>9?Xs:Ut(v,.54+.43*(B/10)+.12*xe(.822*$)),j=(G,nt)=>Ut(Q,.953-.127*(B===1)+.185*xe(.863*(G+$)+.6*J[B-1+nt]));i.quad(X(0,0),X(0,1),X(1,1),X(1,0),[j(0,0),j(0,1),j(1,1),j(1,0)])}if(e){S("silk","cape");let $=(B,X,Q=.018)=>U(.5+B*.722,.439-X*.521,Q);for(let[B,X,Q]of[[.356,.029,R],[.316,.013,W]])P((j,G)=>$(ee(gn*j)*(B+G*X),xe(gn*j)*(B+G*X)),56,Q);for(let B=0;B<8;B++){let X=B*vn/4,Q=B%2?.313:.508,j=(G,nt)=>$(Q*G*ee(X)+xe(X)*nt*.094,Q*G*xe(X)-ee(X)*nt*.094,.028);for(let G of[-1,1])P((nt,lt)=>j(nt,G*lt*(1-nt)),11,G===1?H:W)}for(let B=0;B<10;B++){let X=B*gn/10,Q=X+gn/10,j=G=>$(.082*ee(G),.082*xe(G),.047);i.tri($(0,0,.064),j(X),j(Q),B<4?"#7dc2ac":"#214051")}for(let B of[-1,1]){let X=(Q,j,G=.016)=>U(.5+B*(.451-Q),j,G);P((Q,j)=>X(j*.011,.091+.84*Q),19,W);for(let[Q,j]of[[.083,.797],[.189,.854]]){let G=(nt,lt)=>X(Q+nt,j+lt,.024);i.tri(G(0,-.094),G(-.051,0),G(0,.063),R),i.tri(G(0,-.094),G(.051,0),G(0,.063),W)}}}}S("leather");let O=w([[3.077,.638,.452,-.017,Ko,0,0,-.026],[3.15,.653,.457,-.011,Ut(Sn,.81),0,.007,-.018],[3.237,.638,.461,-.009,Sn,0,.012,.037],[3.342,.607,.418,-.01,xn,0,.007,.017],[3.471,L+.078,.398,-.004,Ko,0,.008,.006],[3.564,L+.086,.391,-.009,Sn],[3.663,L+.074,.394,-.018,xn,0,.011,.007],[3.703,L+.062,.381,-.012,xn],[3.761,L-.024,.33,-.021]],y,5,!1,null,.744);k(O,U=>3.224-.05*ee(U),.014,Ut(hs,.923),.017),k(O,U=>3.337+.085*ee(U),.176,Sn,.028);for(let U of[3.352,3.479])k(O,R=>U+.085*ee(R),.012,hs,.038);S("metal");let z=(U,R)=>O(U,3.431+R+.081*U,.061);for(let U of[-1,1]){S("leather");for(let R of[.354,1.322])P((H,W)=>O(U*(R+W*.093),3.266+.297*H+.063*U,.049),6,R>1?Sn:xn);S("metal"),P((R,H)=>z(U*(.237+.056*H),-.134+R*.268),6,Ze),P((R,H)=>z((R-.5)*.585,U*(.096+.035*H)),7,Ut(Ze,U===1?1.19:.87));for(let R=0;R<3;R++)E(z(U*(.453+.211*R),0),.024,.026,.02,R===1?Ko:Ze,6,4)}if(P((U,R)=>z(-.24+.282*U,R*.037),4,Tl),e||f||p){S("leather");let U=f?1:-1,R=(H,W,Y=0)=>{let J=2.944+W*.575+.044*H**4*(1-W),$=U*(.789+.297*H+.039*(1-W)),B=Y+.126+.038*ee(W*vn)-.044*H**4-.039*(.5-W)**2;return[(.663+B)*ee($),J+.041*H,(.473+B)*xe($)+.037]};for(let H of[-1,1])P((W,Y)=>R(H,W,-Y*.169),7,H<0?xn:Sn),P((W,Y)=>R(2*W-1,(1+H)*.5,-Y*.169),7,Sn);for(let H=-4;H<4;H++){let W=(J,$)=>R((H+$)/4,J),Y=(J,$,B=0)=>{let X=(H+$)/4;return R(X,.517+.124*X*X+.489*J*(1-.251*X*X),.037-.031*J+B)};P(W,7,Ut(Sn,1-.047*an(H+.5))),P(Y,5,Ut(hs,1-.071*an(H+.5))),P((J,$)=>Y(.069*J,$,.006),2,xn)}P((H,W)=>R(1.007,.118+.69*W,.011-H*.14),6,Ut(xn,.91));for(let H of[-.78,.78])P((W,Y)=>R(H+Y*.034,.055+W*.564,.012),7,xn);if(!o)for(let H=0;H<16;H++)P((W,Y)=>{let J=(H+W*.616)/8-1;return R(J,.593+.107*J*J+.014*Y,.043)},1,Ut(x,.893));P((H,W)=>R((W-.5)*.473,.263+H*.577,.043),6,xn),P((H,W)=>R((W-.5)*.421,.257+H*.133,.053),3,hs),S("metal"),E(R(0,.43,.056),.044,.049,.033,Ze)}for(let U of[-1,1]){let R=U>0?"+":"-",H="leg"+R,W="arm"+R,Y="hand"+R;S("suede",H);let J=g||t.rugged,$=g?"#613a2d":t.draped?"#544352":"#292637",B=J?.246:.206,X=J?.277:.226,Q=w([[.908,.153,.144,.004,Sl,.36*U],[1.117,.162,.181,.009,$,.36*U,.014],[1.301,.171,.185,.03,Ut($,.61),.351*U,.006],[1.363,.198,.242,.051,$,.354*U,.021,.021],[1.435,.198,.227,.055,Ut($,.76),.351*U,.016,-.021],[1.492,B*.944,X,.056,$,.35*U,.022,.013],[1.54,B*.937,X*.818,.087,Ut($,.81),.353*U,.016,.029],[1.637,B,X,.07,Ut($,1.2),.35*U,.018,.022],[1.812,B,X,.055,Ut($,.87),.35*U,.017,-.042],[1.868,B-.009,X,.045,Ut($,.842),.346*U,.016,-.044],[1.935,B+.023,X+.019,.041,$,.347*U,.021,-.054],[1.979,B+.011,X+.025,.041,Ut($,.89),.352*U,.013,-.063],[2.096,B+.027,X+.051,.027,Ut($,1.17),.354*U,.013],[2.356,B+.046,X+.068,-.009,$,.35*U,.017],[2.71,J?.316:.282,J?.339:.295,-.012,Ut($,.78),.334*U,.021],[2.917,.264,.307,-.012,Ut($,.62),.299*U,.013],[3.055,.23,.283,-.011,$,.293*U,.007],[3.184,.234,.296,-.009,$,.265*U],[3.259,.13,.179,0,null,.225*U]],M,5,J,(gt,pt)=>(h?.049:.114)*ee(gt*U+pt*5)*wi(0,1-an(pt-1.884)*2.46),.855);S(e?"suede":"cloth",H);let j=h?-.693:g?-.884:-.727,G=f?1.577:h?2.278:g?2.529:m?2.108:2.47,nt=(gt,pt,Tt=0)=>{let It=qs(j+.037*pt**2,4.211-.081*pt,gt),Dt=(e?.466:f?.203:.109)*gt+.055*ee(7*gt+.795*U),Pt=(h||f?.062:.048)*U*xe(gt*vn*1.68),kt=qs(3.291,G-Dt+Pt+.069*ee(11*gt+.143*U)-.081*an(ee(8*gt-.913)),pt),Ft=Q(U*It,kt,Tt+.076+(g?.082:f?.123:.147)*pt*pt+.022*ee(gt*32));Ft[0]+=U*(.021*pt*pt+.026*ee(gt*19)*pt),Ft[2]+=.031*pt*ee(gt*28+.3*pt);let Wt=br(1,wi(0,(kt-3.077)/.194)),ct=U*(.033+(.619-.107*Wt)*ee(gt*vn)),Mt=(.443-.098*Wt)*xe(gt*vn),K=wi(0,br(1,(kt-2.664)*2.4)),rt=br(1,an(.5-gt)*2)**3,mt=K+(1-K)*rt*wi(0,br(1,(kt-2.476)*3.01));return[qs(Ft[0],ct,mt),kt,qs(Ft[2],Mt+Math.sign(Mt)*Tt,mt)]},lt=e?22:o?9:16,ot=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let gt=0;gt<lt;gt++)for(let pt=1;pt<ot.length;pt++){let Tt=(Pt,kt)=>nt((gt+Pt)/lt,ot[pt-1+kt]),It=pt===7?h||f?x:Ut(b,.71):pt===8?v:gt<lt*.26&&h?Ph:gt<lt*.18&&f?v:b,Dt=(Pt,kt)=>{let Ft=ot[pt-1+kt],Wt=(gt+Pt)/lt*31+1.4*Ft;return Ut(It,.591+.413*ee(1.73*Ft)+.162*xe(Wt)+.123*ee(2.13*Wt))};i.quad(Tt(0,0),Tt(0,1),Tt(1,1),Tt(1,0),[Dt(0,0),Dt(0,1),Dt(1,1),Dt(1,0)])}if(h||f){for(let gt of[.018,.043,.969])P((pt,Tt)=>nt(gt+.01*Tt,pt,.022),14,x);if(!o)for(let gt of[.065,.895]){let pt=(Tt,It,Dt=.024)=>nt(gt+Tt,.748+It,Dt);i.tri(pt(0,-.112),pt(.037,0),pt(0,.078),Tl),i.tri(pt(0,-.112),pt(-.037,0),pt(0,.078),x)}for(let gt=1;gt<lt;gt++){let pt=gt/lt;i.tri(nt(pt-.026,.856,.022),nt(pt,.808,.023),nt(pt+.026,.856,.022),x)}}let tt=h?"#3e2827":g?"#66432e":"#473134",it=g?"#835737":"#704335";S("leather",H);let ft=U*.36,Z=w([[.007,0,0,.129,Sl,ft],[.005,.162,.318,.134,Sl,ft+U*.011],[.051,.177,.343,.143,Sl,ft+U*.012],[.088,.179,.349,.15,Ut(tt,1.35),ft+U*.011],[.117,.175,.345,.146,tt,ft+U*.011],[.173,.17,.332,.138,tt,ft+U*.017],[.225,.161,.28,.097,tt,ft+U*.013],[.252,.16,.241,.062,Ut(tt,.81),ft+U*.006],[.339,.151,.181,.002,tt,ft,.007,.015],[.411,.176,.194,.006,Ut(tt,.68),ft,.016,.018],[.487,.154,.166,-.013,tt,ft,.008,.008],[.622,.16,.162,-.026,tt,ft],[.907,.199,.207,-.021,tt,ft],[1.08,.212,.219,-.009,Ut(tt,.82),ft],[1.182,.218,.228,.007,tt,ft],[1.239,.148,.157,.019,null,ft]],M,5),q=g?hs:Sn,at=w([[.862,.194,.196,-.018,xn,ft],[.893,.234,.231,-.015,Ut(q,.72),ft,.009,-.044],[1.003,.266,.257,-.011,q,ft,.013,-.029],[1.114,.239,.251,.012,Ut(q,.86),ft,.006,.039],[1.233,.269,.282,.023,q,ft,.018,.036],[1.326,.251,.27,.036,xn,ft,.003,.062],[1.343,.146,.139,.019,null,ft]],M,5,!1,(gt,pt)=>.102*ee(gt*U-.48)*(.721+.167*xe(pt*6.51)));if(k(at,1.274,.018,g?Sn:Ze,.017,M),!g){P((gt,pt)=>Z(-.288+pt*.576,.298+.565*gt,.012),8,xn),P((gt,pt)=>Z((gt-.5)*2.953,.168+.072*xe((gt-.5)*3.1)+.014*pt,.012),14,Ut(hs,.972));for(let gt=0;gt<4;gt++)for(let pt of[-1,1])P((Tt,It)=>Z(pt*(Tt-.5)*1.19,.448+.112*gt+.093*Tt+.029*It,.036),7,it),E(Z(pt*.584,.477+.109*gt,.033),.015,.021,.018,Ze,5,3)}if(k(at,gt=>1.068+.054*ee(gt),.067,xn,.022,M),g)for(let gt=0;gt<4;gt++)k(Z,pt=>.498+gt*.091+.059*ee(pt+vn*gt),.051,it,.019+.009*(gt%2),M);if(k(Z,gt=>.272+.041*xe(gt-U*.741),.046,xn,.019,M),E(Z(U*1.027,.339,.033),.032,.033,.039,Ze),S("metal",H),E(at(U*1.19,1.173,.031),.021,.051,.047,Ze),h){let gt=(pt,Tt,It=0)=>{let Dt=Q(1.213*pt,1.324+.524*Tt-.128*(1-an(pt))*(1-Tt)-.073*an(pt)*Tt,It+.038+.046*(1-an(pt))-.017*Tt);return Dt[2]=.057+(.32+.031*ee(Tt*vn)+It)*(1-.619*an(pt)),Dt};for(let pt=-4;pt<4;pt++){P((Tt,It)=>gt((pt+It)/4,Tt),9,an(pt+.5)>3?Qo:io);for(let Tt of[.042,.905])P((It,Dt)=>gt((pt+Dt)/4,Tt+.052*It,.013),2,Ze)}for(let pt of[-1,1])i.tri(gt(pt*.263,.631,.022),gt(0,.881,.022),gt(0,.431,.022),pt<0?x:Tl),E(gt(pt*.777,.511,.02),.018,.021,.016,Ze,6,4)}let ht=g?r:f?b:h?Ut(io,.76):v,dt=p&&g?null:ht;S(g?"skin":"cloth",W);let ut=w([[3.612,.143,.153,.012,ht,U*1.003],[3.756,.174,.173,-.024,ht,U*.973],[3.842,.166,.189,-.068,ht,U*.955],[3.946,.169,.159,-.041,ht,U*.947,.009],[4.059,g?.209:.184,g?.223:.21,-.019,ht,U*.917,.009],[4.247,g?.229:.22,g?.254:.242,-.015,ht,U*.889,.009],[4.389,.207,.218,-.033,ht,U*.849,.008],[4.542,.249,.262,-.029,dt,U*.821],[4.702,.277,.292,-.013,dt,U*.787],[4.816,.244,.257,-.01,dt,U*.753],[4.896,.156,.171,-.03,dt,U*.707],[4.91,.04,.034,-.02,null,U*.674]],M,5);if(p||!g){S("cloth",W);let gt=g?4.344:3.892,pt=f?v:b,Tt=[[0,.008,v],[.031,.054,x],[.074,.067,pt],[.153,.079,pt],[.173,.026,Ut(pt,.61)],[.224,.054,pt],[.316,.036,pt],[.407,.047,pt],[.485,.051,pt],[.536,.045,pt],[.571,.028,pt]];for(let It=1;It<Tt.length;It++)P((Dt,Pt)=>{let[kt,Ft]=Tt[It-1+Pt],Wt=wi(0,-ee(Dt*gn)*U),ct=Ft*(.95-.61*Wt)+.01*ee(18*Dt);return ut(Dt*gn,br(4.902,gt+kt*(g?1.018:1)+.036*xe(gn*Dt)+.042*ee(Dt*gn*U+7*kt)),ct)},M,Tt[It-1][2]);if(g){let It=Dt=>ut(Dt*gn,br(4.902,gt+.581278+.036*xe(gn*Dt)+.042*ee(Dt*gn*U+3.997)),.028*(.95-.61*wi(0,-ee(gn*Dt)*U))+.01*ee(18*Dt));P((Dt,Pt)=>Pt?[U*.641,4.954,-.019]:It(Dt),M,b)}}if(h||f){let gt=f?.342:U===1?.354:.319,pt=f?4.247:U===1?4.351:4.503,Tt=f?5.019:U===1?5.054:5.012;S(f?"silk":"suede",f?W:"pauldron"+R);let It=f?v:Xs,Dt=w([[pt-.03,.224,.257,-.022,Xs,U*.856,.008,.047],[pt,gt+.051,gt+.054,-.023,It,U*.857,.009,.042],[pt+.066,gt+.038,gt+.045,-.02,x,U*.858,.009,.041],[pt+.104,gt+.029,gt+.037,-.02,It,U*.833,.009,.032],[Tt-.249,gt+.056,gt+.051,-.017,Ut(It,1.19),U*.782,.006,.036],[Tt-.129,gt,gt+.018,-.022,f?v:io,U*.726,.014,.026],[Tt-.056,gt*.887,gt*.731,-.014,It,U*.653,.016,.013],[Tt,.238,.226,-.01,It,U*.588],[Tt-.032,.008,.006,-.013,null,U*.558]],M,6,!1,(Pt,kt)=>((f?.143:.102)*xe(Pt+U*1.02)+.04*xe(Pt*2-U*.35))*wi(0,1-(kt-pt)*1.811));if(f){k(Dt,pt+.152,.03,x,.02,M);for(let Pt=0;Pt<M;Pt++){let kt=gn*Pt/M,Ft=(Wt,ct)=>Dt(kt+gn*Wt/M,pt+ct,.03);i.tri(Ft(-.357,.167),Ft(0,.229),Ft(.357,.167),x)}}else{S("suede","pauldron"+R);let Pt=(kt,Ft,Wt=0)=>{let ct=2*kt-1;return Dt(U*(1.143+1.596*ct),qs(pt+.159+.112*an(ct),Tt-.074-.086*ct*ct,Ft),.048+Wt+.048*(1-an(ct)))};for(let kt of[0,1])P((Ft,Wt)=>Pt(Ft,kt,-.113*Wt),18,kt?Xs:xn),P((Ft,Wt)=>Pt(kt,Ft,-.061*Wt),4,Xs);for(let kt=0;kt<5;kt++)P((Ft,Wt)=>Pt(Ft,(kt+Wt)/5),18,Ut(io,.743+kt*.109));if(P((kt,Ft)=>Pt(kt,.822+.146*Ft,.006),18,Ut(Qo,1.25)),S("metal","pauldron"+R),P((kt,Ft)=>Pt(kt,.09*Ft,.013),18,Ut(x,.752)),o||P((kt,Ft)=>Pt(kt,.753+.026*Ft,.012),18,Ut(Ze,.795)),e&&U===1)for(let kt=0;kt<3;kt++){let Ft=.246+.064*kt,Wt=(ct,Mt)=>Pt(Ft+.029*ct,.37+Mt*.137,.014);i.tri(Wt(-1,0),Wt(0,1),Wt(0,-1),x),i.tri(Wt(1,0),Wt(0,1),Wt(0,-1),Ze)}for(let kt=0;kt<3;kt++)E(Dt((.181+.766*kt)*U,pt+.109,.011),.028,.031,.026,Ze,6,3)}}let _t=h?xn:r;S("leather",W);let bt=w([[2.996,.117,.148,.126,Ko,U*1.035],[3.052,.136,.159,.107,Sn,U*1.036],[3.191,.156,.163,.089,tt,U*1.033,.012,.011],[3.257,.159,.164,.061,Sn,U*1.031,.01,-.013],[3.432,.19,.198,.033,tt,U*1.012,.006,.023],[3.569,.21,.209,.013,Sn,U*.995,.012,.052],[3.662,.209,.213,-.007,xn,U*.992,.003,.041],[3.713,.148,.136,-.01,null,U*.99]],M,5);if(e||f){S("suede",W);let gt=(pt,Tt,It=0)=>bt(pt+U*.56,3.157+.437*Tt+.064*an(pt),.028+.036*(1-an(pt))+It);for(let pt=-3;pt<3;pt++)P((Tt,It)=>gt((pt+It)*.269,Tt),5,Ut(e?io:v,1-.15*an(pt+.5)));for(let pt of[.051,.873])P((Tt,It)=>gt((Tt-.5)*1.611,pt+.032*It,.019),6,x);for(let pt of[-1,1])i.tri(gt(pt*.376,.463,.019),gt(0,.678,.02),gt(0,.183,.014),pt===1?x:Ze);S("leather",W)}for(let gt of[3.098,3.503])k(bt,pt=>gt+.062*xe(pt),.074,g?Sn:xn,.023,M);for(let gt=0;gt<3;gt++)E(bt(1.247*U,3.178+gt*.171,.014),.024,.028,.028,Ze,6,3);let At=h;S(At?"leather":"skin",Y),w([[2.704,.071,.127,.16,_t,U*1.035],[2.779,.096,.17,.158,_t,U*1.055],[2.904,.099,.167,.147,_t,U*1.055],[2.999,.1,.133,.13,_t,U*1.041],[3.073,.099,.123,.121,null,U*1.035]],e?10:7),e&&E([U*1.138,2.869,.134],.022,.066,.073,Ze,8,3),S(!At||e?"skin":"leather","fingers"+R);for(let gt=0;gt<4;gt++){let pt=.274-.079*gt,Tt=2.473+.029*an(gt-1)+.023*(gt===3),It=e?r:At?xn:r;w([[Tt,.007,.008,pt+.014,It,U*.928],[Tt+.031,.029,.03,pt+.014,It,U*.946],[Tt+.101,.032,.034,pt+.014,Ut(It,.87),U*1.009],[2.717,.04,.04,pt,At?xn:It,U*1.048],[2.775,.029,.031,pt-.005,null,U*1.049]],e?7:5)}S(At?"leather":"skin",Y),w([[2.636,.01,.012,.309,_t,U*.922],[2.729,.045,.043,.322,_t,U*.935],[2.824,.057,.051,.302,_t,U*.973],[2.936,.051,.065,.231,null,U*1.033]],e?8:6)}}var{sin:ta,cos:El,PI:Al,pow:d6,abs:Ja,exp:Md,sqrt:L7,min:p6,max:wd}=Math,js=(i,t,e)=>new Et(i).lerp(new Et(t),e);function Ih(i){let{hero:t,female:e,job:n,seed:s,youth:r,elder:a}=i,o=!e&&!r,l=(e?.961:t?1.005:1.003+.014*(s%6))*(r?1.018:1),c=o&&(t||a||n!=="gardener"&&s%4===2),h=!t&&["human","dwarf","giant","broad","slender","reach","stride"].includes(i.kind)&&(n==="trader"&&e||n==="scholar"||i.rugged&&s%2===0),f=t||s%2===1?1:-1,u=e?157:t?155:152+(s%4-2)*3;return{square:o,width:l,beard:c,hood:h,side:f,eye:u}}function m6(i,t){let{skin:e,hair:n,iris:s,female:r,youth:a,elder:o,hero:l,seed:c}=i,{beard:h,hood:f,eye:u}=t,d=document.createElement("canvas"),p=l?768:i.plain?192:448;d.width=p,d.height=p*2;let g=d.getContext("2d"),_=(I,D,V)=>"#"+js(I,D,V).getHexString(),m=(I,D)=>"#"+new Et(I).multiplyScalar(D).getHexString(),A=_(e,"#fff0c9",.26),v=_(e,"#ffe8bd",.17),x=_(e,"#a73d31",.54),b=m(_(e,"#662e39",.51),.59),y=_(e,"#b14b3e",.37),M=m(_(b,"#281824",.57),.59),S=_("#190f19",n,.043),w=m(_("#26161a",n,o?.45:.36),.59),E=(I,D,V=1)=>{g.globalAlpha=V,g.fillStyle=I,g.fill(new Path2D(D)),g.globalAlpha=1},P=(I,D,V,N,k,C=1)=>{g.fillStyle=I,g.globalAlpha=C,g.beginPath(),g.ellipse(D,V,N,k,0,0,2*Al),g.fill(),g.globalAlpha=1};function F(I,D,V,N,k,C=1,O=0){g.save(),g.translate(D,V),g.rotate(O),g.scale(N,k);let z=g.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,I),z.addColorStop(1,I+"00"),g.fillStyle=z,g.globalAlpha=C,g.fillRect(-1,-1,2,2),g.restore()}function T(I,D,...V){let N=g.createLinearGradient(0,I,0,D);return V.forEach((k,C)=>N.addColorStop(C/(V.length-1),k)),N}for(let I of[0,1]){g.setTransform(p/1e3,0,0,p/1e3,p*.5,I*p),g.fillStyle=T(93,995,b,e,e,y,e,m(e,.66)),g.fillRect(-500,0,1e3,1e3),F(v,-10,380,306,218,.61),F(b,0,269,399,138,f?.76:.25);for(let V of[-1,1]){let k=function(){return T(-24,30,_(w,n,.21),w,S)};if(g.save(),g.scale(V,1),E(b,"M249 355 L420 398 L425 900 L266 980 L206 883 L258 808 L226 719 L303 655 L318 567 L261 481Z",.36),E(A,"M57 584 L212 560 L292 559 L307 624 L216 662 L142 677 Z",.18),E(x,"M166 722 L294 630 L335 612 L312 662 L239 707 L215 833 Z",.142),F(x,226,645,163,106,.32,-.28),F(v,242,605,83,49,.461,-.25),F(b,180,521,147,95,.72,-.19),F(M,119,505,91,72,.57,-.37),E(b,"M42 424 L81 457 L283 408 L319 463 L249 515 L150 529 L74 515 L53 598 L21 610 Z",.24),E(v,"M91 412 L257 385 L268 407 L151 437 L73 449Z",.33),E(b,"M48 540 L73 611 L80 688 L49 714 L20 689Z",.24),E(x,"M77 690 Q131 725 157 798 L131 762Z",r?.083:.22),F(M,124,800,16,9,.31),g.save(),g.translate(u,520+(o?7:0)),g.scale(r?1.02:1,a?1.24:r?1.16:o?.81:1),g.rotate(r?-.112:l?-.084:.037*ta(c*12)),E(M,"M-93 2 Q-100 -34 -76 -43 Q-30 -58 70 -48 L94 -19 Q39 -48 -34 -36 Z",.51),I)E(S,"M-81 6 Q11 23 87 -10 Q36 43 -81 6"),E(_(y,v,.47),"M-66 -18 Q-31 -38 63 -21 Q21 0 -55 0Z",.68);else{let C="M-81 13 Q-63 -28 -1 -29 Q32 -32 79 -12 Q48 32 -3 31 Q-54 27 -81 13Z";g.save(),g.clip(new Path2D(C)),g.fillStyle=T(-33,31,"#694438","#cead91","#fff1d6","#e0b89c"),g.fillRect(-102,-50,204,100),g.translate(-4,l?-2:3),P("#201724",0,0,35,39),P(T(-32,33,"#120f1e","#15121a",s,_(s,"#f2ca78",.56)),0,0,29,33),P("#120e17",0,-2,16,20);for(let O=0;O<8;O++)P("#ffe8ad",21*El(.5+O*.31),26*ta(.5+O*.31),1.1,2.1,.31);P("#fff5d7",-11*V,-7,5.7,5.7),P("#ffe8b3",13*V,9,2,2,.73),g.restore(),E(S,r?"M-88 16 Q-50 -55 57 -29 L97 -30 L73 -10 Q25 -30 -24 -22 Q-65 -17 -88 16":"M-85 15 Q-55 -41 14 -34 L95 -20 L67 -5 Q27 -30 -24 -23 Q-57 -20 -85 15"),E(M,"M-78 13 Q-4 53 79 -12 Q61 18 34 27 Q-39 46 -78 13",.83)}E(b,"M-80 23 Q-33 57 40 38 L9 51 Q-47 55 -80 23",.72),E(A,"M-45 36 L15 39 L50 29 Q22 56 -45 36",.49),(o||!r&&c%3===0)&&E(b,"M51 31 L119 5 L85 24 L121 27 L73 32 L103 44Z",.71),g.restore();let N=r?.045:l?-.112:i.job==="gardener"?.076:.052;g.translate(149,l?r?439:453:r?437:438+(V===1?9:-3)),g.rotate(N+(l?.032*V:.073*V)),g.scale(r?.907:.98,r?.64:l?1:.96),E(k(),"M-113 -6 Q-60 -13 16 -26 L78 -26 L137 17 L64 1 L-76 28 L-102 27 L-98 17Z"),E(w,"M-108 2 L-60 13 L64 -18 L115 12 L63 3 L-92 33Z"),g.restore()}F(v,-7,598,29,101,.67),E(y,"M-52 665 L-14 647 L51 653 L80 690 L41 719 L10 732 L-26 722 L-75 696Z",.69),E(b,"M-81 692 L-32 676 L17 684 L63 677 L77 692 L14 719 L-13 719Z",.82),E(M,"M-69 696 Q-55 678 -22 703 L-51 697 Z M23 704 Q58 681 72 696 L55 695Z"),F("#ffe4b1",-15,659,38,12,.67),E(b,"M-24 714 L15 719 L15 742 L-3 754 L-16 741Z",.41),g.save(),g.translate(0,793),g.scale(r?.8:h?1:.92,1),g.rotate(l?-.039:r?-.016:.018);let D=_(x,"#762838",r?.55:.32);if(E(D,"M-139 1 L-55 -19 L-18 -23 L0 -17 L24 -23 L73 -16 L133 -4 L34 11 L-50 9 Z",.84),E(_(D,e,.4),"M-111 6 L-47 9 L33 8 L106 1 L53 33 L-43 34Z"),r||i.job==="gardener"?(E("#4b1e25","M-143 -7 Q-64 4 -10 -3 Q74 1 148 -17 Q122 3 7 10 Q-97 11 -143 -7"),F(M,132,-12,21,9,.37,-.35),F(M,-128,-5,18,9,.37,.62)):E("#4a2021","M-145 -5 L-108 0 L-43 -3 L-3 1 L33 -4 L103 -3 L148 -13 L115 1 L42 8 L-6 13 L-47 7 L-125 8Z"),F("#ffce9e",-8,21,59,7,.59),g.restore(),F(M,0,850,98,21,.57),F(v,-9,908,126,66,.57),h||!r&&!a){E(w,"M-460 493 L-305 577 L-275 690 L-153 789 L-146 850 L-42 879 L-24 853 L18 853 L44 874 L135 851 L165 784 L274 700 L307 593 L426 535 L485 1010 L-464 1010Z",h?.83:l?.23:.097);for(let N=0;N<475;N++){let k=333*ta(491.14*N),C=696+292*Ja(El(38.63*N+c));C>878-.42*Ja(k)&&Ja(k)<288&&P(M,k,C,1.2,3.7,.26)}}if(r){for(let V=0;V<19;V++){let N=(141+92*El(V*114))*(V%2?1:-1),k=638+ta(V*24.4)*23;P(b,N,k,3.1,2.8,.33)}l&&P(M,-173,730,6.2,6.1,.73)}l&&(E(b,"M-203 367 L-164 486 L-173 487Z",.84),E(v,"M-212 352 L-193 399 L-172 486 L-187 453Z",.74))}let L=new Fi(d);return L.colorSpace=Nn,L.anisotropy=4,L}function Sd(i,t){let e=Ih(t),{width:n,square:s,eye:r}=e,a=[[0,1,11,-7,0],[26,141,105,-218,0],[109,273,239,-367,0],[218,338,344,-448,0],[303,364,388,-462,0],[379,362,393,-465,0],[421,366,397,-462,0],[453,364,409,-456,0],[481,362,395,-449,11],[503,356,382,-433,18],[523,354,378,-417,29],[546,353,381,-405,43],[571,357,390,-397,52],[607,362,397,-378,76],[633,359,397,-357,94],[655,354,392,-338,109],[673,349,388,-314,111],[689,348,382,-299,89],[708,345,379,-283,44],[723,339,381,-265,19],[744,333,389,-235,6],[774,325,392,-203,0],[789,322,396,-191,0],[799,320,390,-181,0],[817,317,394,-159,0],[845,304,375,-124,0],[875,288,379,-76,0],[918,242,389,-7,0],[966,168,373,108,0],[990,107,346,182,0],[1e3,1,264,257,0]],o={571:[357,388,-397],607:[361,391,-378],633:[360,390,-357],655:[356,388,-336],673:[352,386,-318],689:[348,384,-301],708:[343,382,-281],723:[339,381,-265],744:[333,380,-241],774:[323,379,-206],789:[317,378,-187],799:[312,377,-174],817:[302,375,-149],845:[281,372,-106],875:[252,369,-54],918:[197,362,23],966:[131,344,116],990:[81,316,193]},l=([f,u,d,p,g],_)=>{let m=Al*(2*_-1),A=Math.sign(m)*Al*d6(Ja(m)/Al,1.38),v=p6(1,wd(0,(f-620)/350));!e.beard&&f>570&&f<1e3&&o[f]&&([u,d,p]=o[f]);let x=u*(1+v*(s?e.beard?.021:.029:t.hero?-.222:-.265))*ta(A)*n,b=Ja(x),y=6.225-915e-6*f+(s?0:.062*v**1.19),M=El(A),w=(d+p)*.5+(d-p)*M*.5;if(M>0){let E=(F,T,L,I)=>Md(-(((b-F)/L)**2+((f-T)/I)**2)),P=1-Md(-((M/.47)**2));w+=P*(s?42:26)*ta(A)**2,w+=g*(s?t.job==="gardener"?.76:1:.684)*wd(0,1-(b/(f<648?58:t.job==="gardener"?91:72))**1.42),w+=(s?34:23)*E(61,685,20,24)-14*E(45,697,16,10),w+=(s?23:11)*E(r,450,104,34)-29*E(r,515,101,53),w+=19*E(r,522,69,26)+14*E(226,586,112,81)-8*E(219,733,69,130),w+=(s?13:9)*E(26,771,92,37)+11*E(28,811,86,18),w-=6*E(36,795,93,9),w+=12*E(0,914,101,53)-8*E(0,851,81,24)}return[x*915e-6,y,w*915e-6,.5+(M>0?x:x<0?-449:449)*.001,1-f*.001]},c=t.hero?80:t.plain?28:52;i.part("face","head");let h;for(let f of a){let u=Array.from({length:c+1},(d,p)=>l(f,p/c));if(h)for(let d=0;d<c;d++)i.quad(h[d],u[d],u[d+1],h[d+1],"#ffffff");h=u}return m6(t,e)}var{PI:On,sin:Kt,cos:Ie,abs:us,sqrt:g6,max:Ys,min:Lh}=Math,Je=2*On,ea="#c08a4a",Td="#f3d594";function Si(i,t){return new Et(i).multiplyScalar(t)}function Dh(i,t,e,n,s){let r=1-s;return i.map((a,o)=>r**3*a+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function Ed(i,t){let{hero:e,skin:n,hair:s,female:r,elder:a,seed:o,job:l,east:c}=t,{width:h,side:f,beard:u,hood:d}=Ih(t),p=d&&r,g=p?"#c3b7a7":a?"#958c83":e?r?"#54242c":"#753824":js(s,"#46201b",.26),_=js(g,"#140f1c",p?.34:.45),m=js(g,p?"#fff5ea":e?r?"#b36140":"#e89250":"#bb794f",p?.82:e?.389:.224),A=F=>i.part(F,"head");function v(F,T,L,I){let D;for(let V=0;V<=T;V++){let N=V/T,k=[];for(let C=0;C<=F;C++){let O=C/F;if(k.push([L(O,N),I(O,N)]),D&&C){let z=[D[C-1],D[C],k[C],k[C-1]];i.quad(...z.map(U=>U[0]),z.map(U=>U[1]))}}D=k}}let x=(F,T,L,I,D,V,N,k=12,C=7)=>v(k,C,(O,z)=>[F+I*Kt(On*z)*Kt(Je*O),T-D*Ie(On*z),L+V*Kt(On*z)*Ie(Je*O)],(O,z)=>Si(N,.55+.65*z));function b(F,T,L,I=10,D=5){let V,N;for(let k=0;k<=I;k++){let C=k/I,O=new st(...F(C)),z=typeof T=="function"?T(C):T,U=new st(...F(C+1e-4)).sub(new st(...F(C-1e-4))).normalize();N||(N=us(U.y)<.93?new st(0,1,0):new st(1,0,0));let R=U.clone().cross(N).normalize();N=R.clone().cross(U).normalize();let H=Array.from({length:D},(W,Y)=>O.clone().addScaledVector(R,z*Ie(Y*Je/D)).addScaledVector(N,z*Kt(Y*Je/D)).toArray());if(V)for(let W=0;W<D;W++){let Y=(W+1)%D;i.quad(V[W],H[W],H[Y],V[Y],L)}V=H}}let y=[[-1,-.06,.48],[-.76,.47,.66],[-.46,.76,.96],[-.35,.83,.82],[-.17,.914,1],[.04,1.02,1.04],[.38,.688,.81],[.84,.27,.61],[1,-.12,.52],[.16,-.73,.37]],M=[[-1,-.06,.53],[-.67,.62,.78],[-.28,.91,1.03],[.038,1,.89],[.52,.6,.7],[1,-.13,.54],[.05,-.77,.41]],S=[[-1,-.05,.55],[-.23,.97,1.02],[.59,.51,.78],[1,-.08,.53],[0,-.75,.44]];function w(F,T,L,I,D,V,N=_,k=.54,C=0,O=0){let z=$=>Dh(F,T,L,I,$),U=t.plain||D<.036?S:O&&e?y:M,R=U.length,H=t.plain?4:O?e?11:8:D<.04?5:e?8:6,W=[],Y=new st(...V).normalize(),J=null;for(let $=0;$<=H;$++){let B=$/H,X=new st(...z(B+1e-4)).sub(new st(...z(B-1e-4))).normalize(),Q=Y.clone().cross(X).normalize();J&&(J.dot(Q)<0&&Q.negate(),Q.lerp(J,.58).addScaledVector(X,-.58*J.dot(X)).normalize()),J=Q;let j=Q.clone().applyAxisAngle(X,C*(B-.31)),G=X.clone().cross(j).normalize(),nt=D*(.36+.867*Kt(On*(.174+.826*B)))*(1-B**2.04)*Lh(1,.17+5*B);W.push([new st(...z(B)),j,G,nt])}v(R,H,($,B)=>{let[X,Q,j,G]=W[Math.round(B*H)],[nt,lt]=U[Math.round($*R)%R];return X.clone().addScaledVector(Q,G*nt).addScaledVector(j,G*k*lt).toArray()},($,B)=>{let[X,Q,j]=U[Math.round($*R)%R],G=Ys(0,Q),nt=Ys(0,1-us((B-.36-.12*X+.046*Kt(F[1]*57))*4.1)),lt=us(X+.28)<.2?.21:.035,ot=G*(lt+nt*nt*.28)*(O?1:.49);return Si(js(N,m,ot),j*(.58+.644*Kt(On*(.086+.91*B))))})}for(let F of[-1,1]){A("skin");let T=F*.327*h;if(x(T,5.697,-.012,.062,.114,.068,js(n,"#993d2c",.19),9,5),x(T+F*.023,5.708,.03,.032,.071,.025,js(n,"#6f2827",.53),7,5),b(L=>[T+F*(.015+.026*Kt(L*On)),5.782-.117*L,.042+.013*Ie(L*On)],L=>.015*(1-.6*L),n,6,4),e&&F===-1||r&&!d||l==="sailor"){A("metal");let L=T+F*.017;x(L,5.613,.028,.02,.021,.026,Td,7,4),b(I=>[L+.033*Ie(I*Je),5.565+.052*Kt(I*Je),.028+.023*Ie(I*Je)],.008,ea,12,4),e&&x(L,5.478,.028,.021,.048,.019,"#4dc3b5",7,4)}}A("hair");let E=(F,T)=>{let L=F*Je,I=Ie(L),D=1.671-.71*I+.103*Ys(0,1-us(I)*2)+.031*Kt(5*L),V=T*D,N=.48+.55*Ys(0,-I),k=.5+.5*Ie(L*17+2.3*T+Kt(7*L+T*5)),C=.5+.5*Kt(On*Lh(1,T*1.32)),O=d?0:(.031*k+.022)*C*N*Ys(0,1-us(T-.54)*3.12);return[(.364*h+O)*Kt(L)*Kt(V),5.771+(.517+O)*Ie(V),-.037+(.471+O)*Ie(L)*Kt(V)]};v(e?48:t.plain||d?22:36,10,E,(F,T)=>Si(_,(1.31-.41*T+.143*Kt(Je*17*F+T*3.1))*(.95+.19*Ie(Je*F))));let P=l==="gardener"||!e&&(c||o%5===0);if(!d&&!(e&&r)){for(let T of[-1,1]){w([T*.265,6.039,.198],[T*.353,5.957,.146],[T*.347,5.765,.148],[T*.289,5.664,.178],.078,[T,0,.47],_,.45,-T*.49),w([T*.257,5.982,.211],[T*.346,5.892,.203],[T*.316,5.831,.178],[T*.303,5.732,.217],.036,[T,0,.47],g,.58,-T*.38);for(let L=0;L<3;L++){let I=5.94+L*.077;w([T*(.267-L*.038),I+.01,.212],[T*.458,I+.079,.047],[T*.399,I+.021,-.218],[T*(.215-L*.065),I-.182,-.379],.088,[T,.23,0],L===2?g:_,.49,.39*T,L===2)}for(let L=0;L<4;L++){let I=.134+L*.286,D=Kt(I),V=Ie(I),N=T*D,k=.037*Kt(13*I+T),C=.043*Ie(17*I-T);e?(w([N*.327,5.757,-.396*V],[N*.434,5.604,-.519*V],[N*.264+C,5.481,-.376*V],[N*.266-.039,5.366+.035*L+k,-.286*V],.083,[N,0,-V],_,.328,.525*T),w([N*.244,6.172,-.231*V],[N*.457+C,6.015,-.548*V],[N*.446,5.793+k,-.578*V],[N*.291+.067,5.654+.025*L+k,-.41*V],.117,[N,.248,-V],_,.52,.671*T)):w([N*.259,6.093,-.228*V],[N*.478+C,5.918,-.638*V],[N*.406,5.606,-.518*V],[N*.261+.054,5.391+.039*L+k,-.313*V],.119,[N,.113,-V],_,.478,.596*T,L%2===1)}w([T*.237,6.017,.233],[T*.323,6.027,.251],[T*.406,5.873,.111],[T*.37,5.864,-.12],.069,[T,.153,.619],_,.539,T*.634),e&&w([T*.176,6.067,.216],[T*.221,6.129,.374],[T*.336,5.962,.168],[T*.393,5.936,.05],.089,[T,.153,.613],_,.524,T*.646)}let F=(T,L,I,D,V,N=.55,k=g,C=.21,O=[0,.65,1])=>w(...[T,L,I,D].map(([z,U,R])=>[f*z,U,R]),V,[f*O[0],O[1],O[2]],k,N,f*C,1);if(P){for(let T=-2;T<=2;T++){let L=T*.124,I=.04*T*T-.022*T;w([L,6.018-I*.32,.219-.027*T*T],[L*1.081-.084,6.395-I,.256],[L+.062,6.346-I*.74,-.322],[L*.22,6.072,-.458],.124,[L,1,.16],T===1?_:g,.62,-L*.76,1)}F([-.268,5.896,.147],[-.303,6.162,.329],[-.084,6.144,.415],[.071,6.195,.224],.119,.697,_,-.38),F([-.124,5.987,.279],[-.049,6.206,.356],[.223,6.104,.387],[.357,5.97,.077],.115,.637,g,-.36),F([-.267,5.965,.09],[-.334,6.228,.241],[-.031,6.132,.443],[.183,6.171,.176],.101,.677,g,-.42),F([-.277,5.897,.186],[-.223,6.165,.379],[.013,5.992,.424],[.115,6.025,.335],.079,.581,_,-.57),F([-.162,5.977,.224],[-.153,6.049,.451],[.113,5.977,.394],[.079,5.844,.39],.039,.55,g,.32),t.plain||F([-.183,5.981,.23],[-.045,6.092,.447],[.082,6.053,.399],[.143,6.019,.352],.027,.68,g,-.45)}else{x(0,6.099,-.026,.359,.219,.377,_,14,7);for(let T of[-1,1]){let L=T*f;for(let I=0;I<3;I++){let D=I/2;w([L*(.288-.156*D),5.983+.143*D,.141],[L*(.437-.172*D),6.175+.153*D,-.039],[L*(.363-.14*D),6.012+.23*D,-.359],[L*(.167-.163*D),5.817+.092*D,-.491],.131,[L*(1-D),.41+D,-.48],I===1?g:_,.619,-L*.55,I===1)}w([L*.253,6.125,-.194],[L*.201,6.082,-.482],[L*.006,5.912,-.549],[-L*.149,5.738,-.492],.126,[L*.59,.21,-1],_,.49,-L*.55,1)}F([.104,6.175,.114],[.078,6.397,.127],[-.206,6.316,-.051],[-.245,6.101,-.377],.142,.65,g,.79,[0,1,-.16]),F([-.164,6.116,.246],[-.395,6.23,.247],[-.367,6.128,-.054],[-.411,6.168,-.221],.099,.53,_,.56,[-1,.682,.216]),F([.2,6.019,.186],[.312,6.358,-.015],[-.084,6.358,-.247],[-.317,6.163,-.33],.167,.59,_,.68,[0,1,.2]),F([.213,6.027,.172],[.21,6.415,.13],[-.177,6.329,-.034],[-.349,6.29,-.067],.144,.688,g,-.32,[0,1,.39]),F([.205,6.049,.221],[.072,6.443,.245],[-.27,6.18,.319],[-.458,6.258,.088],.156,.73,g,-.31),F([.167,6.053,.281],[.019,6.301,.372],[-.311,6.126,.302],[-.432,6.176,.168],.097,.63,_,-.24),F([.19,6.078,.281],[.098,6.236,.462],[-.214,6.012,.43],[-.414,6.116,.191],.099,.656,g,-.37),F([.208,6.064,.286],[.111,6.144,.46],[-.157,5.982,.466],[-.312,6.024,.361],.053,.636,_,-.37),F([.149,6.13,.249],[.195,6.007,.448],[-.079,6.066,.493],[-.123,5.926,.427],.046,.6,g,-.51),F([.171,6.081,.232],[.325,6.256,.272],[.359,6.062,.047],[.372,6.035,-.187],.138,.66,_,-.25,[.823,.84,.44]),F([.189,6.038,.198],[.268,6.15,.359],[.399,5.956,.135],[.374,5.941,-.133],.109,.67,g,-.25,[.54,.421,1]),F([.2,6.014,.237],[.264,6.031,.326],[.333,5.908,.166],[.382,5.919,.114],.057,.68,_,.5),t.plain||(F([.056,6.182,.269],[-.171,6.365,.256],[-.377,6.172,.078],[-.412,6.293,-.081],.039,.51,g,.31),F([-.166,6.073,.291],[-.357,6.202,.203],[-.408,6.071,.031],[-.431,6.135,-.138],.06,.53,g,-.42,[-1,.7,.4]),F([.14,6.128,.311],[.003,6.304,.464],[-.117,6.065,.462],[-.33,6.125,.323],.028,.56,g,.12),F([.239,6.11,.186],[.361,6.109,.125],[.386,5.912,-.079],[.332,5.911,-.31],.044,.54,g,-.23,[1,.52,.4]))}if(P||r){x(0,6.056,-.469,.166,.173,.148,_);for(let T=0;T<4;T++){let L=T*On*.5+.219,I=(D,V,N)=>[D*Ie(L)-V*Kt(L),6.049+D*Kt(L)+V*Ie(L),-.46+N];w(I(-.131,-.086,.073),I(-.22,.196,.024),I(.108,.239,-.186),I(.135,-.065,-.097),.11,[-Kt(L),Ie(L),-1],g,.66,.424,1)}A("metal"),b(T=>[.177*Ie(T*Je),6.029+.149*Kt(T*Je),-.389+.063*Kt(T*Je)],.021,ea,16,5),A("hair")}}if(e&&!r){A("silk");let F=(T,L)=>{let I=Je*T,D=Ie(I),V=Kt(I),N=.382+.015*Kt(On*L)+.005*Kt(2*Je*L+.9*V);return[N*V,5.796+.134*D+.093*L+.036*V-.018*Kt(L*On+I*2),-.045+(N+.088)*D]};v(50,7,F,(T,L)=>Si("#992834",.73+.29*Kt(L*Je*1.8+3*Kt(8*T))+.19*L)),b(T=>F(T,.13),.004,"#c46d48",56,4),x(.232,5.734,-.426,.11,.081,.068,"#a02934",10,6);for(let T=0;T<2;T++){let L=I=>Dh([.216,5.732,-.425],[.38,5.657,-.474],[.328+.301*T,5.41+.416*T,-.61],[.468+.18*T,5.212+.309*T,-.48-.19*T],I);v(5,10,(I,D)=>{let[V,N,k]=L(D),C=I-.5;return[V+.105*C,N+C*.123*(T?-1:.33)+.086*C*C*D,k+C*.096+.019*Kt(Je*I+D)]},(I,D)=>Si(T?"#862331":"#a62b32",.81+.29*Ie(I*Je+D*5)))}A("metal"),b(T=>[.268+.059*Kt(T*Je),5.692+.047*Ie(T*Je),-.466+.036*Kt(T*Je)],.013,ea,17,5),A("hair")}if(e&&r){let F="#222435",T="#4b3025",L="#802336";for(let O of[-1,1])w([.197*O,5.978,.226],[.359*O,5.819,.221],[O*.222,5.639,.254],[O*.331,5.367,.319],.07,[O,.21,.65],g,.621,.588*O,1),w([.231*O,5.951,.224],[.37*O,5.819,.196],[O*.251,5.558,.234],[O*.222,5.484,.352],.03,[O,.21,.65],_,.539,.318*O),w([.259*O,5.972,-.117],[.416*O,5.745,-.219],[.304*O,5.446,-.107],[.407*O,5.196,-.201],.141,[O,0,0],g,.55,.73*O,1),w([.221*O,5.95,-.184],[.482*O,5.688,-.312],[.29*O,5.388,-.361],[.474*O,5.256,-.408],.135,[O,0,-.6],_,.54,.554*O,1),w([.243*O,5.928,-.125],[.433*O,5.692,-.124],[.289*O,5.442,-.01],[.366*O,5.241,-.098],.078,[O,.093,.368],g,.58,.627*O,1),w([.294*O,5.815,-.134],[.439*O,5.652,-.241],[.359*O,5.376,-.129],[.471*O,5.277,-.207],.069,[O,0,.077],g,.54,.679*O,1);for(let O=-3;O<=3;O++){let z=.356*O,U=Kt(z),R=Ie(z),H=.12*Kt(17*z);w([.337*U,5.993,-.351*R],[.389*U+H,5.73,-.617*R],[.419*U+.12-H,5.448,-.536*R],[.356*U+.084-H,5.204+.068*Kt(19*z),-.381*R],.131,[U,0,-R],O%2?_:g,.571,.593,1),O%2&&w([U*.325,5.761,-.297*R],[U*.445+.13,5.628,-.627*R],[U*.462+.103,5.431,-.533*R],[U*.412-.065,5.247,-.53*R],.058,[U,0,-R],g,.607,.8,1)}w([-.191,5.997,.236],[-.169,5.872,.461],[.102,6.024,.432],[.183,5.819,.312],.059,[0,0,1],g,.53,-.47,1),w([-.182,5.972,.261],[-.097,5.846,.442],[.073,5.95,.373],[.114,5.818,.379],.024,[0,0,1],_,.66,-.27),A("silk");let I=(O,z,U)=>{let R=Je*O,H=Kt(R),W=Ie(R);return[H*z,5.965+.052*H+.025*W+U,-.044+W*(z+.061)]};v(48,7,(O,z)=>I(O,.371+.018*Kt(On*z),-.049+.19*z+.014*Kt(z*On+Je*O)),(O,z)=>Si(L,.98+.26*Kt(O*9.4+z*12))),v(48,10,(O,z)=>{let U=g6(1-z*z),R=O*Je;return[.393*U*Kt(R),6.017+.369*z+U*(.052*Kt(R)+.025*Ie(R)),-.044+.454*U*Ie(R)]},(O,z)=>Si(F,.61+.77*z));let D=(O,z)=>{let U=O*Je,R=.5+.5*Ie(U*3-.19),H=.354+.355*z+.112*z*(1-R)-.23*z*z*R;return I(O,H,.072-.181*z+.151*z*z+.343*z**2.54*R)};A("leather"),v(72,12,D,(O,z)=>Si(F,.64+.52*z+.22*Ie(O*19))),b(O=>D(O,1),.025,T,84,7),A("silk"),b(O=>D(O,.998),.019,"#b98652",84,6),b(O=>D(O,.91),.006,ea,84,5),A("metal");let[V,N,k]=D(.012,.814);x(V,N,k+.012,.089,.098,.026,ea,10,5),x(V,N,k+.035,.067,.071,.018,"#163b48",10,5);for(let O=0;O<8;O++){let z=(R,H,W)=>[V+H*Kt(R),N+H*Ie(R),k+W],U=O*On/4;i.tri(z(U-.74,.021,.058),z(U+.74,.021,.058),z(U,O%2?.049:.09,.062),O%2?ea:Td)}x(V,N,k+.063,.02,.021,.017,"#34bcba",8,4),A("silk");let C=O=>Dh([-.478,6.02,.047],[-.642,6.57,.09],[-.38,6.607,-.327],[-.612,6.651,-.46],O);v(8,23,(O,z)=>{let[U,R,H]=C(z),W=2*O-1,Y=W*.117*(1-.17*Ie(53*z))*Kt(On*z)**.76;return[U+Y,R-.085*us(Y)*4+.039*Kt(23*z)*Y,H+.62*Y]},(O,z)=>Si(js("#137e84","#7fc6b1",z*z),O<.5?.62:1.03)),b(C,O=>.01*(1-.92*O),"#deba73",21,5)}if(u){let F=(T,L)=>{let I=us(T),D=1-L,V=(.335*D+.216*L+.028*Kt(On*L))*Kt(T*1.54),k=(5.424+.317*I**1.418+.025*Ys(0,1-us(T)*13))*D+(5.221+.218*I**2)*L,C=.036+.326*Ie(1.515*T)+.042*Kt(L*On)-.054*L**3-.087*I*L;return[h*V,k,C]};v(e?36:20,7,(T,L)=>F(2*T-1,L),(T,L)=>Si(_,.79-.39*L+.1*Kt(68*T))),x(0,5.371,.212,.22,.135,.136,_,14,6);for(let T=-4;T<=4;T++){let L=T*.215,I=F(L,0),D=F(L,.37),V=F(L*.948,.767),N=F(L*.812,1);N[1]+=.017*Kt(T*7)+.025*us(L)-.009,V[0]+=.021*Kt(T*7),N[0]*=.743,N[2]-=.017,I[2]-=.021,I[1]+=.008,D[2]+=.013*Kt(T*3.23),w(I,D,V,N,.064+.014*(1-us(L)),[L*1.45,-.1,1-us(L)],_,.487,.31,T%2===0&&e)}for(let T of[-1,1])w([.257*T,5.673,.005],[.341*T,5.548,-.064],[.278*T,5.422,.017],[T*.123,5.301,.223],.122,[T,-.436,0],_,.497,.23),w([.326*T,5.749,.106],[.354*T,5.589,.077],[.313*T,5.441,.209],[T*.112,5.321,.298],.077,[T,0,.431],_,.53,.49*T,1),w([.244*T,5.598,.153],[.312*T,5.535,.244],[.228*T,5.407,.329],[.071*T,5.282,.362],.071,[T,0,.58],_,.473,.453*T),w([.276*T,5.666,.125],[.376*T,5.578,.109],[.311*T,5.418,.256],[T*.134,5.274,.339],.073,[T,0,.433],_,.484,.69*T),w([.299*T,5.61,.186],[.291*T,5.53,.219],[.263*T,5.405,.34],[T*.107,5.286,.352],.059,[T,0,.717],_,.56,.63*T,1),w([.298*T,5.619,.155],[.299*T,5.568,.21],[.267*T,5.456,.292],[T*.231,5.439,.333],.041,[T,0,.7],_,.42,.221*T),w([.001*T,5.555,.355],[.053*T,5.558,.422],[.12*T,5.511,.388],[.204*T,5.474,.316],.047,[0,0,1],_,.661,.39*T,1),w([.009*T,5.548,.353],[.036*T,5.553,.407],[.125*T,5.507,.411],[.172*T,5.452,.329],.023,[0,0,1],_,.533,.56*T)}if(d){for(let I of[-1,1])w([I*.008,6.222,.14],[I*.091,6.045,.434],[I*.265,5.964,.34],[I*.275,5.672,.225],.093,[I*.41,.224,1],g,.607,.29*I,1),w([I*.048,6.154,.115],[I*.047,6.023,.432],[I*.236,5.928,.398],[I*.259,5.729,.259],.064,[I*.31,.29,1],_,.55,.59*I,1),w([I*.216,5.988,.196],[I*.299,5.757,.241],[I*.243,5.448,.271],[I*.346,5.214,.358],.088,[.47*I,0,1],_,.61,-.48*I,1),w([I*.251,5.946,.154],[I*.317,5.632,.297],[I*.236,5.451,.296],[I*.274,5.131+.066*I,.359],.062,[.41*I,0,1],g,.654,.48*I,1),w([I*.172,6.021,.178],[I*.264,5.848,.342],[I*.317,5.718,.345],[I*.234,5.443,.32],.038,[I*.327,0,1],g,.611,.481*I,1),w([I*.038,6.119,.21],[I*.079,6.049,.44],[I*.256,5.909,.397],[I*.247,5.823,.326],.024,[I*.4,.23,1],g,.646,.135);i.part("cloth","neck");let F=t.b?.culture==="roma"?"#412735":"#523650",T=[[4.934,.593,.495,.944],[5.118,.55,.495,1.02],[5.28,.545,.506,1.1],[5.37,.528,.567,1.081],[5.581,.474,.53,.986],[5.818,.457,.547,.923],[5.973,.428,.568,.777],[6.112,.388,.531,.58],[6.212,.33,.449,.353],[6.267,.268,.391,.12],[6.29,.226,.335,0],[6.343,.146,.196,0],[6.371,0,0,0]],L=(I,D,V=0)=>{let N=D*(T.length-1),k=Ys(0,Lh(T.length-2,Math.floor(N))),C=N-k,[O,z,U,R]=T[k].map((J,$)=>J*(1-C)+T[k+1][$]*C),H=R+(Je-2*R)*I,W=Ie(H),Y=(.038*Ie(H*7+D*4)+.021*Kt(H*4-D*5))*(1-D);return D>.9999?[0,6.371+V,-.07]:[(z+Y+V)*Kt(H),O+.024*W-.054*Ys(0,(D-.707)*3.4)*W,-.07+(U+Y+V)*W+.121*Ys(0,W)**3]};v(34,12,L,(I,D)=>Si(F,.58+.51*D+.129*Kt(I*41+4*D)+.09*Ie(I*17-D*6))),v(34,12,(I,D)=>L(I,D,-.039),()=>Si(F,.245));for(let I of[0,1]){let D=(V,N)=>L(I,V*.83333333,N);v(3,18,(V,N)=>D(N,-.04+.041*V),(V,N)=>Si(F,.22+.42*V)),b(V=>D(V,-.013),.027,Si(F,1.41),20,6),i.part("silk","neck"),b(V=>D(V,.022),.008,"#bb8856",20,4),i.part("cloth","neck")}}}var{PI:Pl,sin:Le,cos:Oi,abs:na,max:Nh,min:zh,acos:Ad,atan2:Qa,hypot:Il,floor:x6}=Math,v6=Pl*2,Zs=i=>Nh(0,zh(1,i));function $e(i,t,e){let n=Zs((e-i)/(t-i));return n*n*(3-2*n)}function y6({hero:i,female:t,job:e,kind:n,youth:s,elder:r}){return n==="stride"?{rise:.754*2.784,reach:0}:n==="reach"?{rise:0,reach:1.341}:n!=="human"||s||r?{rise:0,reach:0}:{rise:i?t?.238:.21:t?.185:e==="gardener"?.144:.177,reach:i?.102:t?.071:.095}}function Cd(i,t,e,n){let{rise:s,reach:r}=t,a=n?s*Zs((i-.296)/2.784):s;return i+a-(e?r*Zs((4.52-i)/1.47):0)}function b6(i,t){if(!t.rise&&!t.reach)return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let a=e.getY(r),o=s[r],l=o.startsWith("arm")||o.startsWith("hand")||o.startsWith("fingers"),c=o.startsWith("leg");e.setY(r,Cd(a,t,l,c));let h=c&&a>.296&&a<3.08?1+t.rise/2.784:l&&a>3.05&&a<4.52?1+t.reach/1.47:1;if(h!==1){let f=n.getX(r),u=n.getY(r)/h,d=n.getZ(r),p=1/(Il(f,u,d)||1);n.setXYZ(r,f*p,u*p,d*p)}}}function _6(i,t){let e={},n=[];function s(f,u,d,p,g){let _=e[f]=new Yr;_.name=f;let m=f.startsWith("forearm")||f.startsWith("hand")||f.startsWith("fingers"),A=f.startsWith("shin")||f.startsWith("foot");return _.userData.anchor=new st(d,Cd(p,t,m,A),g),_.position.copy(_.userData.anchor),u&&_.position.sub(u.userData.anchor),(u||i).add(_),_.userData.index=n.length,n.push(_),_}let r=s("hips",null,0,3.08,0),a=s("chest",r,0,3.48,0);s("head",a,0,5.21,0);let o=s("cape",a,0,4.87,-.325),l=s("hem",o,0,4.06,-.68);s("cape-",l,-.323,3.74,-.71),s("cape+",l,.323,3.74,-.71);let c=s("scarf",a,-.36,4.99,-.28);s("tip",c,-.95,4.62,-1.27);for(let f of[-1,1]){let u=f<0?"-":"+",d=s("thigh"+u,r,f*.335,3.08,0),p=s("shin"+u,d,f*.35,1.668,.07);s("foot"+u,p,f*.36,.296,0);let g=s("upper"+u,a,f*.755,4.765,0);s("plate"+u,a,f*.66,4.785,-.014);let _=s("forearm"+u,g,f*.951,3.853,-.06),m=s("hand"+u,_,f*1.035,3.05,.122);s("fingers"+u,m,f*1.048,2.717,.154)}i.updateMatrixWorld(!0);let h=new Wo(n);return i.bind(h),i.geometry.addEventListener("dispose",()=>h.dispose()),e}function M6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,a=new Uint16Array(4*r),o=new Float32Array(4*r),l=0;function c(h,f,u){a[l]=t[h].userData.index,o[l++]=1-u,u>0&&(a[l]=t[f].userData.index,o[l++]=u)}for(let h=0;h<r;h++){l=h*4;let f=s.getX(h),u=s.getY(h),d=s.getZ(h),p=f<0?"-":"+",g=n[h]||(u>5.19?"head":na(f)>.761&&u>2.43?"arm"+p:u<2.96?"leg"+p:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",$e(4.96,5.39,u));break;case"torso":c("hips","chest",$e(3.19,4.01,u));break;case"pauldron-":case"pauldron+":c("plate"+g.slice(-1),null,0);break;case"fingers-":case"fingers+":c("hand"+g.slice(-1),g,$e(2.798,2.705,u));break;case"cape":u>4.56?c("chest","cape",$e(4.88,4.56,u)):u>3.88?c("cape","hem",$e(4.38,3.88,u)):c("hem","cape"+p,$e(3.88,3.09,u)*$e(.04,.53,na(f)));break;case"scarf":d>-.93?c("chest","scarf",$e(-.29,-.93,d)):c("scarf","tip",$e(-.95,-1.97,d));break;case"arm-":case"arm+":{let _=g[3];if(u>4.35){let m=$e(.492,.81,na(f))*$e(5.1,4.58,u);c("chest","upper"+_,Nh(m,$e(4.78,4.4,u)))}else u>3.45?c("upper"+_,"forearm"+_,$e(4.12,3.59,u)):c("forearm"+_,"hand"+_,$e(3.19,2.945,u));break}case"leg-":case"leg+":{let _=g[3];u>2.19?c("hips","thigh"+_,$e(3.154,2.72,u)):u>.82?c("thigh"+_,"shin"+_,$e(1.95,1.386,u)):c("shin"+_,"foot"+_,$e(.52,.214,u));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||p),$e(3.17,2.55,u));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new pr(a,4)),i.setAttribute("skinWeight",new Qt(o,4)),b6(i,e),delete i.userData.bones}var w6=[[0,1.268,0,-.259,-4.96],[.102,.762,0,-.018,-4.96],[.143,.559,0,0,-4.96],[.404,-.736,0,0,-4.96],[.483,-1.128,0,.246,-4.96],[.555,-1.485,0,.655,-4.96],[.618,-1.638,.131,.827,.14],[.729,-.943,.257,.639,12.51],[.855,.53,.17,.014,9.65],[.944,1.265,.102,-.266,3.62],[.977,1.337,.044,-.286,-.56],[1,1.268,0,-.259,-4.96]],S6=[[0,1.209,0,-.116,-19.3],[.048,.282,0,0,-19.3],[.104,-.798,0,.128,-19.3],[.157,-1.821,0,.823,-19.3],[.211,-2.418,.602,1.05,-.96],[.291,-2.309,1.118,1.343,4.15],[.397,-1.655,1.266,1.418,8.32],[.512,-.478,1.124,1.042,10.13],[.63,.514,.897,.461,6.44],[.747,1.339,.681,-.048,5.49],[.852,1.75,.369,-.251,.73],[.919,1.77,.237,-.29,-.57],[.968,1.634,.127,-.195,-7.34],[1,1.209,0,-.116,-19.3]];function T6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],a=r[0]-s[0],o=(i-s[0])/a,l=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*l+o*(1-o)*a*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var Uh=new st(1,0,0),kh=new st(0,0,1),Cl=new st,$a=new ye,Rl=new ye;function E6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:Il(t.y,t.z),lowLen:Il(e.y,e.z),highAngle:Qa(t.z,-t.y),lowAngle:Qa(-e.z,-e.y)}}function A6(i,t,e,n,s,r){let{upLen:a,lowLen:o,highAngle:l,lowAngle:c}=r,h=i["thigh"+t],f=i["shin"+t],u=i["foot"+t],d=n.pitch*s,p=.291*Oi(d)+(d>0?.452:-.184)*Le(d)+n.lift*s;Cl.copy(h.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let g=e*n.lane-Cl.x,_=d>0?.452:-.184,m=Cl.y-p,A=n.z-Cl.z+.291*Le(d)+_*(1-Oi(d)),v=Math.sqrt(g*g+m*m-.025*.025),x=zh(a+o-2e-4,Il(v,A)),b=Qa(g,m)-Qa(e*.025,v),y=Qa(-A,v),M=y-Ad((a*a+x*x-o*o)/(2*a*x))+l,S=y+Ad((o*o+x*x-a*a)/(2*o*x))-c;Rl.setFromAxisAngle(kh,b).multiply($a.setFromAxisAngle(Uh,M)),h.quaternion.copy(i.hips.quaternion).invert().multiply(Rl),f.rotation.x=S-M,Rl.multiply(f.quaternion),u.rotation.set(d,e*n.yaw,0,"YXZ"),u.quaternion.premultiply(Rl.invert())}function C6(i,t,e){let n=new ye,s=new ye,r=new ye,a=new st,o=new st,l=new st(0,1,0);return t?(a.set(-.29,-.701,.586),s.setFromAxisAngle(Uh,-Pl/2).multiply($a.setFromAxisAngle(kh,Pl/2))):(e?a.set(-.401,-.804,.314):a.set(-.776,-.271,.479),s.setFromAxisAngle(Uh,e?-1.583:-2.684).multiply($a.setFromAxisAngle(l,e?-1.46:1.27))),n.setFromUnitVectors(o.copy(i["forearm-"].position).normalize(),a.normalize()),t?a.set(.699,.381,.367):e?a.set(.079,.061,.86):a.set(-.041,.824,.184),o.copy(i["hand-"].position).applyQuaternion(s).normalize(),s.premultiply($a.setFromUnitVectors(o,a.normalize())),s.premultiply($a.copy(n).invert()),r.setFromAxisAngle(kh,t?.206:e?-.105:.087),{upper:n,elbow:s,palm:r}}function Rd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,a=e.job==="trader",o=e.job==="gardener",l=n?.531:o?.448:a?.332:e.job==="neighbor"?.482:.402,c=n?.343:o?.348:a?.355:.394,h=new jt,f=new Go(i,t);h.add(f);let u=y6(e),d=_6(f,u),p=E6(d),g=e.kind==="reach",_=e.kind==="stride";M6(i,d,u),i.computeBoundingSphere(),f.boundingSphere=i.boundingSphere.clone(),f.boundingSphere.radius+=1.42;let{hips:m,chest:A,head:v,scarf:x,tip:b,cape:y,hem:M}=d,S={},w=C6(d,n,a),E=h.userData;E.bones=d,E.stepScale=_?1.42:1,E.ground=0,E.trade=e.job,E.stride={value:0},E.gesture={value:0};let P=0;E.blink={get value(){return P},set value(V){P=Zs(V),t.userData.lids&&(t.userData.lids.value=P),f.morphTargetInfluences&&(f.morphTargetInfluences[0]=P)}};let F=s%2?1:-1,T=n?0:s*1.413;function L(V,N,k,C=0){let O=N/v6,z=O-x6(O),U=1-k,R=V+T,H=Le(R*(n?1.78:a?1.926:1.521)),W=Le(.813*R),Y=$e(.392,.93,W)-$e(-.25,-.87,W),J=F*(.61+.21*Oi(R*1.183))+.55*Le(.734*R-.43),$=Le(N),B=Oi(N+(n?1.306:-.18)),X=n?-Oi(N-.528):-Le(N-.127),Q=Oi(N*2-(n?.967:.51)),j=n?.228+.146*Q:.17+(a?.067:.095)*Q,G=X*k,nt=U*J,lt=.052+.008*H+(a?.007:.013)*(1-zh(1,na(J)));m.position.set((n?.054:a?.079:.105)*G+.113*nt,m.userData.anchor.y-lt*U-j*k*(_?1.24:1),U*(.015*H-.034)+.028*k*Q),m.rotation.set(.011*k*Q,(n?.204:a?.157:.133)*k*B+.127*U*F,-(a?.073:.044)*G-.031*nt,"YXZ");let ot=n?.239:o?.086:a?.011:.043,tt=(n?.482:a?.297:.367)*k*Oi(N+(n?1.504:-.142)),it=(n?.206:.166)*U*F;A.rotation.set(ot*k+(r?.086:0)+.022*H+.019*k*Le(2*N-.21)+.067*C,-tt-it+U*(.057*Le(R*.83)+(n?.146:a?.092:-.125)*C),(a?.112:.091)*G-.006*nt,"YXZ"),v.rotation.set(-ot*k*.843-.018*H+.027*Oi(R*1.26)+(n?.162:a?.103:.031)*C,tt*.594+U*(.192*Y+.046*F-(n?.206:a?.142:-.113)*C),-.039*G+.043*U*Le(R*1.183-.139),"YXZ");let ft=(n?N:V*6)+T;x.rotation.set(.042*Le(V*2.2+T)+k*(.26+.094*Le(ft)),.066*Oi(V*2.81)+k*.14*$,-.072*Le(V*2.52)),b.rotation.set(.119*Le(V*2.6-.82)+k*.226*Le(ft-.93),.077*Le(V*2.33-.83)+k*.15*Oi(ft),.061*W),y.rotation.set(.041+.058*Le(R*1.9)+k*(.302+.087*Le(2*N-.61)),.046*Le(R*1.691)+.102*k*B,.042*G),M.rotation.set(.086+.087*Le(R*1.9-.86)+k*(.167+.142*Le(2*N-1.44)),.078*Le(R*1.67-.58)+.109*k*$,.054*G);for(let Z of[-1,1]){let q=Z<0?"-":"+";d["cape"+q].rotation.set(.117*Le(R*1.92-1.31+Z*.83)+k*.174*Le(2*N-1.923+Z),.108*Le(R*2.04+Z*1.73)+.095*G,Z*.061*Oi(R*1.615));let at=Z<0?z:(z+.5)%1;T6(at,n?S6:w6,S);let ht=Le(Pl*Zs((at-(n?.157:.555))/(n?.843:.445)));S.lane=l*U+k*(c+ht*(n?.065:a?.044:.079)),S.yaw=(n?.178:.127)*U+k*((n?.025:.08)+ht*.122),S.z=S.z*k*E.stepScale+U*F*Z*(n?.242:a?.212:.097),_&&(S.lift*=1.32),A6(d,q,Z,S,k,p);let dt=d["upper"+q],ut=d["forearm"+q],_t=d["hand"+q],bt=-Z*k*Oi(N+(n?1.468:-.215))*(g?.661:1),At=Z<0?Zs(E.gesture.value/2.5):0,gt=At*(2-At)*(g?.836:1),pt=U*(.168+.081*Z*F+.032*Le(R*1.42+Z*.51)),Tt=(n?.879:a?.383:o?.566:.494)*bt,It=(n?.054:a?.144:o?.13:.091)*k,Dt=(n?1.207:a?.318:o?.364:.286)*k,Pt=(n?.233:.045)*$e(.14,.83,bt),kt=g?Nh(a?.097:.042,.067+.016*H+.092*k):(n?.089:a?.051:.071)+.024*H+(o?.101:.043)*k;dt.rotation.set((pt+Tt+It)*(1-gt)-1.08*gt,-Z*(.038+.141*k+.021*W),Z*(kt+.148*gt+Pt),"ZXY"),ut.rotation.set(-U*(.238+.075*F*Z)-Dt+.214*bt-1.061*gt,Z*(.048*U+.081*k),Z*(.024+.042*gt),"XYZ"),_t.rotation.set(.069+U*.049+.071*bt+.121*At+.071*U*Le(R*1.71+Z),-Z*(.108+.143*k+.097*U*Oi(R*1.63+Z)),Z*(.021+.163*At*Le(5.34*V+T))),d["fingers"+q].rotation.z=-Z*(.138+U*(a?.064:n?.172:.12)+.054*H+(n?.91:.211)*k-.108*gt),Z<0&&C>0&&(dt.quaternion.slerp(w.upper,$e(0,.87,C)),ut.quaternion.slerp(w.elbow,$e(.22,1,C)),_t.quaternion.slerp(w.palm,$e(.31,1,C)),_t.rotation.x+=(o?.241*Le(7.22*V):a?.139*Le(3.223*V):.023)*C,d["fingers-"].rotation.z+=C*(n?1.12:-.223)),d["plate"+q].rotation.set(dt.rotation.x*.381,dt.rotation.y*.15,dt.rotation.z*.55)}}E.move=(V,N,k)=>{f.position.y=0,L(V,N,Zs(k/.48))},E.action=(V,N)=>{f.position.y=0,L(V,0,0,Zs(N))};let I=-1,D=0;return E.tick=(V,N,k=0)=>{f.position.y=N?-.19*na(Le(k)):0,E.blink.value=$e(.101,.009,na((V+T)%4.117-3.672));let C=V-I;I<0||C<0||C>.24?D=N?1:0:D=Zs(D+(N?5.48:-6.4)*C),I=V,L(V,k,$e(0,1,D))},L(0,0,0),{group:h,legs:[new jt,new jt],arms:[new jt,new jt]}}function Pd(i=!1){return Fh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#cc8862",hair:"#663522",iris:"#417b77",female:i,rich:!0,look:3,quality:"ultra"})}function Fh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:a,job:o,female:l}=i,c=yd();_d(c,i),vd(c,i);let h=Sd(c,i);Ed(c,i),xd(c,i);let f=c.finish();if(!t&&o==="gardener"){let p=f.userData.bones,g=f.attributes.position;for(let _=0;_<p.length;_++)p[_]==="head"&&g.setY(_,g.getY(_)-.104)}let u=Rd(f,bd(h),i),d=u.group;if(d.userData.trade=o,t){d.scale.set(l?.875:.956,1,l?.961:.99);let p=d.userData.bones.head;p.scale.set((l?.942:.96)/d.scale.x,l?.975:.969,.993),p.position.y-=l?.052:.028}if(!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),g=a==="broad"?1.47:a==="slender"?.83:a==="dwarf"?1.29:l?.91:o==="gardener"?1.008:o==="watch"?1.17:1+.036*(r%5),_=a==="giant"?2.11:a==="dwarf"?.72:1;d.scale.set(g,1,Math.sqrt(g)).multiplyScalar(p*_),d.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:e||a!=="human"?1:l?.982:.961)}return u}var Id="pirate-next.captain.v1",ia={skin:["#f1a574","#ffdbbe","#cc8052","#995536","#603426"],hair:["#492035","#211f30","#ad4826","#f0bb62","#e0e6ed"],coat:["#194479","#87253e","#116354","#693d8c","#322f45"]},R6=["#188691","#eb9147","#76d5ba","#e6aeec","#e4c168"],P6={skin:["Honey","Peach","Bronze","Chestnut","Umber"],hair:["Plum","Ink","Copper","Gold","Silver"],coat:["Ocean","Claret","Jade","Violet","Midnight"]};function I6(){let i;try{i=JSON.parse(localStorage.getItem(Id))}catch{}let t={name:typeof i?.name=="string"?i.name.slice(0,20):"",face:[1,2].includes(i?.face)?i.face:0};for(let e in ia)t[e]=Number.isInteger(i?.[e])&&ia[e][i[e]]?i[e]:0;return t}function Oh(i){i.group.removeFromParent(),i.group.traverse(t=>{t.isMesh&&(t.skeleton?.dispose(),t.geometry.dispose(),t.material.dispose())})}function Ld(i){let t=x=>i({skin:ia.skin[x.skin],hair:ia.hair[x.hair],female:!x.face,seed:x.face===2?17:16,uniform:[ia.coat[x.coat],R6[x.coat]]}),e=I6(),n=t(e);if(typeof document>"u"||!document.getElementById("chart")||document.getElementById("fitHero"))return n;let s=document.createElement("style");s.textContent=`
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
 <div role="alert"></div><div class="row"><button class="cancel">Cancel</button><button class="save">Save</button></div></section>`,document.head.append(s),document.body.append(r,a);let o=a.querySelector("input"),l=a.querySelector("[role=alert]"),c=a.querySelector(".portrait button"),h=a.querySelectorAll("[data-k]"),f,u,d,p,g=new Ss,_=new Yo(16771785,2);_.position.set(4,7,6),g.add(_,new qo(16777215,13294079,1.85));function m(){if(!d)return;let x=p?4.1:2.03,b=p?3.72:5.34,y=x*.8,M=new Vo(-y,y,x,-x,.1,40);M.position.set(0,b,14),u.group.rotation.y=p?-.47:-.18,d.render(g,M)}function A(){for(let x of h)x.querySelectorAll("button").forEach((b,y)=>{let M=f[x.dataset.k]===y;b.setAttribute("aria-pressed",String(M)),b.className==="tone"&&(b.textContent=M?"\u2713":"")});u&&Oh(u),u=t(f),g.add(u.group),m()}for(let x of h){let b=x.dataset.k;(P6[b]||["A","B","C"]).forEach((y,M)=>{let S=document.createElement("button");b==="face"?S.textContent=y:(S.className="tone",S.style.background=ia[b][M],S.title=y),S.setAttribute("aria-label",b+" "+y),S.onclick=()=>{f[b]=M,A()},x.append(S)})}function v(){r.textContent=e.name?"Captain \xB7 "+e.name.slice(0,10):"Captain"}return v(),r.onclick=()=>{f={...e},o.value=e.name,l.textContent="",p=!1,c.textContent="Full view",a.showModal(),c.focus();try{d=new Ho({alpha:!0,antialias:!0}),d.setSize(400,500,!1),c.before(d.domElement)}catch{l.textContent="Preview unavailable. You can still save."}A()},c.onclick=()=>{p=!p,c.textContent=p?"Portrait":"Full view",m()},a.onkeydown=x=>{x.stopPropagation(),x.key==="Enter"&&x.target===o&&o.blur()},a.querySelector(".cancel").onclick=()=>a.close(),a.querySelector(".save").onclick=()=>{f.name=o.value.trim();try{localStorage.setItem(Id,JSON.stringify(f))}catch{l.textContent="Could not save. Check browser storage.";return}let x=n.group.parent;u.group.position.copy(n.group.position),u.group.rotation.copy(n.group.rotation),u.group.visible=n.group.visible,Oh(n),Object.assign(n,u),x?.add(n.group),u=null,e=f,v(),a.close()},a.onclose=()=>{u&&(Oh(u),u=null),d&&(d.domElement.remove(),d.dispose(),d.forceContextLoss(),d=null)},n}var{PI:Kn,cos:Pn,sin:Xe,abs:Bh,max:J7}=Math,Bn=2*Kn,Dd="#e69842",Ll="#ffdc89",Dl="#ffefd8",Ud="#5de8db",L6="#a4bcff",kd="#fd6040",so=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ka=(i,t)=>new Et(i).multiplyScalar(t);function Nd(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(f="silk",u="head")=>i.part(f,u);function a(f,u,d,p){let g;for(let _=0;_<=u;_++){let m=_/u,A=[];for(let v=0;v<=f;v++){let x=v/f;if(A.push([d(x,m),p(x,m)]),v&&_){let b=g[v-1],y=g[v],M=A[v],S=A[v-1];i.quad(b[0],y[0],M[0],S[0],[b[1],y[1],M[1],S[1]])}}g=A}}function o([f,u,d],p,g,_=p,m=p,A=7){a(A,4,(v,x)=>[f+p*Xe(x*Kn)*Xe(v*Bn),u-_*Pn(x*Kn),d+m*Xe(x*Kn)*Pn(v*Bn)],(v,x)=>Ka(g,.45+.77*x))}function l(f,u,d,p,g){let _=new st(...u).sub(new st(...f)).normalize(),m=new st(0,0,1).cross(_).normalize(),A=_.clone().cross(m);a(6,1,(v,x)=>{let b=new st(...so(f,u,x)),y=d+(p-d)*x;return b.addScaledVector(m,y*Pn(v*Bn)).addScaledVector(A,y*Xe(v*Bn)).toArray()},(v,x)=>Ka(g,.74+.35*x))}function c(f,u,d,p,g,_=0){let m=Math.atan2(u[1]-f[1],u[0]-f[0]);a(n?2:4,n?5:8,(A,v)=>{let[x,b,y]=so(f,u,v),M=A*2-1,S=d*M*(.045+Xe(v*Kn)**.76)+_*Xe(v*Kn);return[x-S*Xe(m),b+S*Pn(m),y+.049*Xe(v*Kn)-.043*Bh(M)]},(A,v)=>new Et(p).lerp(new Et(g),v*v).multiplyScalar(.72+.37*A+.15*(A===.5)))}let h=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),a(26,2,(u,d)=>{let p=Bn*u,g=.491+.02*d;return[h*g*Xe(p),5.956+.1*Pn(p)+.074*d+.021*Xe(p)**2,(g+.018+.023*Pn(p))*Pn(p)-.019]},(u,d)=>d===.5?Ll:Dd),o([0,6.039,.531],.079,Dd,.103,.033),o([0,6.042,.554],.053,e==="gem"?Ud:"#368aba",.081,.031)),e==="plume")for(let f of[-1,1]){r();for(let u=0;u<3;u++)c([f*.344,5.983,.239],[f*(.809-.095*u),6.287+.171*u,-.029],.071,L6,Dl,f*.033);r("silk","chest");for(let u=0;u<2;u++){let d=u?7:9;for(let p=0;p<d;p++){let g=p/(d-1),_=[f*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*u],m=[f*((u?1.489:1.941)-.826*g+.293*Xe(Kn*g)),(u?3.551:2.96)+2.227*g,-1.66-.228*g-.158*u];c(_,m,u?.163:.217,u?"#447bb4":"#6296d8",u?"#fffce7":"#ceffff",f*.169)}}r("metal","chest"),o([f*.403,4.542,-.379],.144,Ll,.187,.104)}if(e==="grove"){let f=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let u of[-1,1]){let d=[u*.263,6.137,-.042],p=[u*.523,6.496,-.128],g=[u*.396,6.875,-.168],_=[u*.889,6.593,-.116];r("suede"),l(d,p,.117,.071,"#734236"),l(p,g,.076,.019,"#984c34"),l(p,_,.058,.016,"#995439"),l(p,[u*.711,6.828,-.167],.041,.011,"#ab6340");for(let[m,A]of[g,_,p].entries()){r();for(let v=-1;v<2;v++){let x=.918+v*1.013+.17*Xe(2.6*m+s);c(A,[A[0]+u*.261*Pn(x),A[1]+.239*Xe(x),A[2]+v*.099],.093,"#19604c",f,.039*u)}(m===1||m===2)&&(r("metal"),l(A,[A[0],A[1]-.14,A[2]],.009,.008,Ll),o([A[0],A[1]-.168,A[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let f=-2;f<=2;f++){let u=Bh(f),d=.138-.014*u,p=[f*.129,5.994,.107-.063*u],g=[f*.308,6.971-.173*u,.163-.134*u],_=m=>{let A=so(p,g,.675);return[A[0]+d*Pn(Bn*m/6),A[1]-f*.021*Pn(Bn*m/6),A[2]+d*Xe(Bn*m/6)]};for(let m=0;m<6;m++){let A=u===1?["#2574a0",Ud,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],v=_(m),x=_(m+1),b=y=>so(y,p,.968);i.quad(b(v),b(x),x,v,[A[0],A[0],A[m%2+1],A[1]]),i.tri(v,x,g,[A[1],A[(m+1)%3],A[2]])}}}if(e==="moss"){r("suede");let f=t.b?.id%2?"#df4958":"#6851bf",u=(g,_,m)=>[_*Xe(g),m+.039*Xe(4*g)*_+.097*_*Xe(g),.929*_*Pn(g)-.054],d=(g,_)=>{let m=Kn*_*.5;return u(Bn*g,.904*Xe(m),6.058+.531*Pn(m)+.088*Xe(Kn*_))},p=n?24:38;a(p,8,d,(g,_)=>Ka(f,.789+.32*Pn(_*Kn)+.069*Pn(9*Bn*g))),a(p*2,3,(g,_)=>u(Bn*g,.902-.569*_,6.058+.022*Xe(_*Kn)+.061*_),(g,_)=>Ka(Dl,.61+.173*Pn(p*Bn*g)-.22*_)),a(p,2,(g,_)=>u(Bn*g,.901+.013*Xe(_*Kn),6.056+.052*_),()=>Dl);for(let g=0;g<12;g++){let _=g*.382%1,m=.394+.462*((.62*g+.21)%1),A=.066+.021*Pn(g*5);a(8,1,(v,x)=>{let[b,y,M]=d(_+x*.19*A*Xe(v*Bn),m+x*.888*A*Pn(v*Bn));return[b*1.008,y+.021-.009*x,M*1.008]},()=>Dl)}}if(e==="reef"){let f=(u,d,p,g)=>so(so(u,d,g),so(d,p,g),g);for(let u of[-1,1]){let d=(p,g)=>f([u*.361,5.498+.251*p,.024],[u*(.669+.174*p),5.337+.517*p,.057],[u*(.773+.148*p),5.416+.837*p,-.38],g);r(),a(16,5,(p,g)=>d(p,g*(1-.141*Bh(Xe(4*Kn*p)))),(p,g)=>new Et(t.skin).lerp(new Et(kd),g).multiplyScalar(.88+.18*Pn(8*Kn*p))),r("metal");for(let p=0;p<=4;p++)for(let g=0;g<3;g++)l(d(p/4,g/3),d(p/4,(g+1)/3),.017-.004*g,.013-.004*g,Ll)}r();for(let u=0;u<5;u++)c([0,6.03,.34-u*.161],[0,6.563+.18*Xe(u*.879),.137-u*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),a(12,9,(u,d)=>{let p=.207-.147*d;return[p*Pn(Bn*u),3.144+.19*d+.161*Xe(d*Kn)+p*Xe(Bn*u),-.166-1.164*d]},(u,d)=>Ka(t.skin,.8+.21*Xe(Bn*u))),r("silk","hips");for(let u of[-1,1])c([0,3.35,-1.266],[u*.592,3.64,-1.714],.176,t.skin,kd,-.156*u)}}var{sin:_r,cos:tc,PI:Hh}=Math,Vh=2*Hh;function zd(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",a=e==="porter",o=e==="scholar"||e==="traveler";if(!r&&!a&&!o)return;let l="#49242c",c="#935129",h="#edb75d",f="#cc7837",u="#1a6868";i.part("leather","chest");let d=(g,_,m,A,v,x,b)=>[g+A*_r(b),_+v,m+x*tc(b)],p=(g,_,m,A)=>{let v=_(0),x=m(0);for(let b=1;b<=g;b++){let y=_(b/g*Vh),M=m(b/g*Vh);i.quad(v,x,M,y,typeof A=="function"?A(b):A),v=y,x=M}};if(r){let g=(m,A=0)=>v=>d(0,3.32,-.599,.371+.122*m+A,m*.912,.242+.061*m+A,v);i.part("suede","chest");let _=t.plain?6:13;for(let m=0;m<_;m++)p(20,g(m/_),g((m+1)/_),A=>(m+A)%2?f:"#b55b2c");for(let m of[0,.133,.88,.955])p(20,g(m,.012),g(m+.052,.016),m===.88?l:h);p(20,g(.995),g(1,-.029),f),p(20,g(.984),()=>[0,4.211,-.59],"#553021");for(let m=0;m<16;m++){let A=m*2.4,v=-.647+.176*_r(A),x=.346*tc(A),b=(M,S)=>[x*(.74+M*M*.92)+S*.078*_r(M*Hh),4.18+(.355+.151*_r(7*m))*M,v-.223*M*M+.074*Math.abs(S)*_r(M*Hh)],y=["#3a7b43","#66a13b","#85a04e"][m%3];for(let M=0;M<4;M++)for(let S of[-1,1])i.quad(b(M/4,S),b(M/4,0),b((M+1)/4,0),b((M+1)/4,S),S>0?y:new Et(y).multiplyScalar(.66));if(!t.plain&&m%3===1){let[M,S,w]=b(1,0);for(let E=0;E<5;E++){let P=E*Vh/5,F=(T,L)=>[M+T*.087*_r(P+L),S+T*.087*tc(P+L),w-T*.041];i.quad(F(0,0),F(.73,-.71),F(1,0),F(.73,.71),m%2?"#ffaf30":"#ffe9cc")}}}}else{let g=(_,m,A,v,x,b)=>{let y=(M,S,w)=>[M*m,v+S*_,x+w*A];for(let M of[-1,1])i.quad(y(M,-1,-1),y(M,-1,1),y(M,1,1),y(M,1,-1),b),i.quad(y(-1,M,-1),y(-1,M,1),y(1,M,1),y(1,M,-1),b),i.quad(y(-1,-1,M),y(-1,1,M),y(1,1,M),y(1,-1,M),b)};g(.452,.45,.225,3.833,-.592,o?u:c),g(.209,.463,.256,4.085,-.592,o?"#214455":l);for(let _ of[3.5,3.86,4.18])g(.028,.461,.262,_,-.59,h);for(let _=0;_<(o?3:1);_++){let m=o?.091:.184,A=v=>x=>[v,4.27+m+(_-1)*m*.65+m*tc(x),-.547-_*m*1.51+m*_r(x)];p(12,A(-.531),A(.531),o?"#ffdba0":u);for(let v of[-1,1])p(12,A(v*.531),x=>A(v*.534)(0),h),p(12,A(v*.296),x=>{let[b,y,M]=A(.36*v)(x);return[b,y+.014*tc(x),M+.014*_r(x)]},l)}}}var D6=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function Fd(){let i=[],t=[],e=[],n=[],s=[],r=[],a=[],o=[],l=new Map,c=new Map,h=0,f="",u=(m,A="")=>{h=Math.max(0,D6.indexOf(m)),f=A};function d(m,A){let v=A;v.isColor||(l.has(v)||l.set(v,new Et(v)),v=l.get(v));let x=m[0],b=m[1],y=m[2],M=m[3]??0,S=m[4]??0,w=Math.imul(Math.round(x*1e5),73856093)^Math.imul(Math.round(b*1e5),19349663)^Math.imul(Math.round(y*1e5),83492791),E=c.get(w)??-1;for(let F=E;F>=0;F=o[F]){let T=F*3;if(r[F]===h&&a[F]===f&&t[T]===v.r&&t[T+1]===v.g&&t[T+2]===v.b&&s[F*2]===M&&s[F*2+1]===S&&Math.abs(x-i[T])+Math.abs(b-i[T+1])+Math.abs(y-i[T+2])<1e-5)return F}let P=i.length/3;return c.set(w,P),o.push(E),i.push(x,b,y),t.push(v.r,v.g,v.b),s.push(M,S),r.push(h),a.push(f),P}let p=(m,A,v,x)=>{let[b,y,M]=Array.isArray(x)?x:[x,x,x];n.push(d(m,b),d(A,y),d(v,M))},g=(m,A,v,x,b)=>{Array.isArray(b)?(p(m,A,v,b),p(m,v,x,[b[0],b[2],b[3]])):(p(m,A,v,b),p(m,v,x,b))};function _(){let m=new Pe;m.setAttribute("position",new Qt(i,3)),m.setAttribute("color",new Qt(t,3)),m.setAttribute("uv",new Qt(s,2)),m.setAttribute("finishId",new Qt(r,1)),m.setIndex(n),m.computeVertexNormals();let A=m.attributes.normal.array;for(let v of c.values())for(let x=v;x>=0;x=o[x]){let b=3*x,y=0,M=0,S=0;for(let E=v;E>=0;E=o[E]){let P=3*E;a[x]!==a[E]||Math.abs(i[b]-i[P])+Math.abs(i[b+1]-i[P+1])+Math.abs(i[b+2]-i[P+2])>2e-5||A[b]*A[P]+A[b+1]*A[P+1]+A[b+2]*A[P+2]<.48||(y+=A[P],M+=A[P+1],S+=A[P+2])}let w=1/(Math.hypot(y,M,S)||1);e[b]=y*w,e[b+1]=M*w,e[b+2]=S*w}return A.set(e),m.userData.bones=a,m}return{part:u,tri:p,quad:g,finish:_}}function Od(i){let t=new Gs({side:on,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"enamel-1",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:ci,cos:In,sin:Be,min:ro,max:ec,abs:Ul}=Math,pn=2*ci,Gh=new Map;function re(i,t=1){return typeof i=="string"&&(Gh.has(i)||Gh.set(i,new Et(i)),i=Gh.get(i)),t===1?i:i.clone().multiplyScalar(t)}var ji=(i,t,e)=>i+(t-i)*e,U6=(i,t,e)=>i.map((n,s)=>ji(n,t[s],e)),k6="#fff1d5",Oe="#f5ad4d",sa="#ffea92",Ts="#612d28",ra="#b35a32",Wh="#17152c",oa="#d3203d",Mr="#121a36",Bd="#61e2d2",N6=[["#ba332d","#541d3a","#ffa45a","#ffeecb"],["#216e66","#122b45","#6bc7a5","#f4d8a2"],["#663750","#1f2540","#cd7182","#f3d9aa"],["#333e78","#141933","#799cc9","#f5da96"],["#94411f","#492130","#ffba5d","#fcedcc"],["#375466","#25304a","#a3cbc7","#ffd297"]];function Vd(i,t){let[e,n]=t.uniform||["#194479","#188691"],{hero:s,east:r,job:a,rank:o,female:l,seed:c=0,skin:h,plain:f}=t,u=o>=2,d=a==="gardener"||a==="artisan",p=a==="sailor",g=r||t.draped,_=a==="watch",m=t.rugged,A=g&&a==="trader",v=A&&t.b.culture==="roma",[x,b,y,M]=s?[e,Mr,n,k6]:v?["#117e8b","#16244f","#ecb551","#fff6d6"]:N6[r&&a==="trader"?0:r&&a==="gardener"?1:(c*5+(t.b?.id||0)*3+t.i)%6],S=t.guest?.coat||x,w=_?"#25314c":b,E=s?Ts:g?w:"#4f2c29",P=m?"#e8cab0":u?Oe:M,F=s?32:f?12:20,T=s?18:f?8:12,L=s||!f,I=(j="cloth",G="torso")=>i.part(j,G);function D(j,G,nt=0,lt=!1){let ot=(it,ft,Z=0)=>{let[q,at,ht,dt,,ut=0,_t=0,bt=0]=it,At=Z+_t*(.74*In(nt*ft+1.7*q)+.32*In(3*ft-4*q)+.18*Be(5*ft+.9*q)),gt=lt&&q<2.87&&ut*Be(ft)<0?.88:1;return[ut+(at+At)*Be(ft)*gt,q+bt*In(ft),dt+(ht+At)*In(ft)]},tt;for(let it=0;it<j.length;it++){let ft=j[it],Z=j[it-1],q=Array.from({length:G},(at,ht)=>{let dt=pn*ht/G,ut=In(nt*dt+1.7*ft[0]);return{p:ot(ft,dt),v:1+.067*In(dt-.45)+ro(.24,Ul(ft[6]||0)*7)*ut}});if(tt&&Z[4])for(let at=0;at<G;at++){let ht=(at+1)%G,dt=tt[at],ut=tt[ht],_t=q[ht],bt=q[at],At=Z[4];i.quad(dt.p,ut.p,_t.p,bt.p,[re(At,.978*dt.v),re(At,.978*ut.v),re(At,_t.v),re(At,bt.v)])}tt=q}return(it,ft,Z=0)=>{let q=1;for(;q<j.length-1&&j[q][0]<ft;)q++;let at=j[q-1],ht=j[q],dt=ec(0,ro(1,(ft-at[0])/(ht[0]-at[0]||1)));return U6(ot(at,it,Z),ot(ht,it,Z),dt)}}function V([j,G,nt],lt,ot,tt,it,ft=8,Z=4){let q=(at,ht)=>[j+lt*In(ht)*Be(at),G+ot*Be(ht),nt+tt*In(ht)*In(at)];for(let at=0;at<Z;at++){let ht=ci*(at/Z-.5),dt=ht+ci/Z,ut=re(it,.67+.54*at/Z);for(let _t=0;_t<ft;_t++){let bt=pn*_t/ft,At=bt+pn/ft;at&&i.tri(q(bt,ht),q(At,ht),q(At,dt),ut),at<Z-1&&i.tri(q(At,dt),q(bt,dt),q(bt,ht),ut)}}}function N(j,G,nt){let lt=j(0,0),ot=j(0,1);for(let tt=1;tt<=G;tt++){let it=j(tt/G,0),ft=j(tt/G,1);i.quad(lt,it,ft,ot,typeof nt=="function"?nt((tt-.5)/G):nt),lt=it,ot=ft}}function k(j,G,nt=8){let lt=(ot,tt)=>j(G*tt*Be(ot),G*tt*In(ot));for(let ot=0;ot<nt;ot++){let tt=pn*ot/nt,it=lt(tt,ot%2?.67:1);i.tri(lt(tt-ci/nt,.298),lt(tt,0),it,sa),i.tri(it,lt(tt,0),lt(tt+ci/nt,.298),Oe)}}function C(j,G,nt){if(v){i.quad(j(-G,0),j(0,G),j(G,0),j(0,-G),[Oe,M,Oe,y]);return}for(let lt=0;lt<5;lt++){let ot=pn*lt/5,tt=(it,ft)=>j(G*ft*Be(ot+it),G*ft*In(ot+it));i.quad(tt(-.43,.63),tt(0,0),tt(.43,.63),tt(.08,1),[nt,y,nt,nt])}}I("skin","neck");let O=l?1.04:1.27;D([[4.82,.34,.267,0,re(h,.66)],[5.01,.197*O,.188*O,-.012,re(h,.84)],[5.225,.176*O,.17*O,-.017,re(h,.59)],[5.49,.204*O,.182*O,-.018,re(h,.67)],[5.59,.153*O,.148*O,-.013]],T),I();let z=l?.64:.693,U=l?.432:.494,R=_?.732:.697,H=s?e:S,W=D([[2.864,.263,.167,0,s?"#282549":w],[2.995,.472,.318,-.02,s?"#282549":w],[3.16,.499,.306,-.019,S,0,.008],[3.329,.512,.322,-.016,re(H,.71),0,.011],[3.516,U+.048,.323,-.01,H,0,.009],[3.72,U,.313,-.009,re(H,.8),0,.011],[3.82,U+.038,.342,0,H,0,.016],[3.891,U+.032,.339,.002,re(H,.71),0,.008],[4.085,z-.105,.355,.022,H,0,.014],[4.316,z-.037,.415,.052,H,0,.011],[4.501,z,.44,.05,re(H,1.07),0,.009],[4.708,R,.396,.019,H,0,.008],[4.865,R-.009,.303,-.011,H,0,.003],[4.932,.56,.267,-.01,H],[5.032,.245,.217,-.01,H],[5.066,.16,.15,-.01]],F,7),Y=s?3.95:g?4.075:4.253,J=(j,G)=>.053+(j-Y)*.56+.026*Be(5*j)+G,$=(j,G,nt=.023)=>W(j,G,nt);if(I("silk"),!d){let j=(G,nt)=>{let lt=ji(Y,s?4.774:4.889,G);return $((2*nt-1)*J(lt,0),lt)};for(let G=0;G<6;G++)N((nt,lt)=>j(nt,(G+lt)/6),10,s?M:re(M,.87));for(let G of[-1,1]){let nt=(lt,ot)=>{let tt=ji(Y-.094,s?4.728:4.866,lt);return $(G*J(tt,ot*(.26+.14*Be(ci*lt))),tt,.041+.018*Be(ci*ot))};for(let[lt,ot,tt]of[[0,.18,s?sa:P],[.18,.76,s?n:w],[.76,1,s?Oe:y]])N((it,ft)=>nt(it,ji(lt,ot,ft)),12,tt);if(s||u){I("metal");for(let lt=0;lt<4;lt++){let ot=3.871+lt*.196;V($(G*(.455+.145*lt),ot,.045),.039,.043,.031,Oe,6,3)}I("silk")}}}I("silk");let B=s?oa:g?y:w,X=D([[3.134,.646,.469,-.006,re(B,.62),0,.004,-.028],[3.245,.649,.451,-.006,B,0,.015,-.061],[3.346,.599,.422,-.009,re(B,.72),0,.013,-.027],[3.391,.59,.397,-.013,B,0,.013,.022],[3.515,U+.087,.381,-.012,re(B,.73),0,.009,.024],[3.576,U+.078,.372,-.012,B,0,.016,.017],[3.683,U+.04,.355,-.015,re(B,.86),0,.009,.008],[3.699,U-.005,.311,-.018]],F,8);I(g&&!s?"silk":"leather"),N((j,G)=>X(pn*j,3.39+.169*G-.082*Be(pn*j),.016),F,E);for(let j of[3.383,3.548])N((G,nt)=>X(pn*G,j+.019*nt-.082*Be(pn*G),.028),F,s?ra:Oe);I("metal");let Q=(j,G)=>X(j+.127,3.455+G-.082*Be(j+.127),.047);for(let j of[-1,1])N((G,nt)=>Q(-.243+.486*G,j*(.083+.037*nt)),4,Oe),N((G,nt)=>Q(j*(.19+.053*nt),-.118+.236*G),3,sa);if((g||s)&&V(Q(0,0),.067,.078,.04,s?Bd:oa),g&&!s&&!d){I("silk");let j=(G,nt)=>$(ji(-.715,.717,G)+.231*nt,4.859-1.188*G,.081);for(let[G,nt,lt]of[[0,.22,M],[.22,.88,w],[.88,1,y]])N((ot,tt)=>j(ot,ji(G,nt,tt)),15,lt);if(A){for(let G of[-1,1]){let nt=(lt,ot)=>[G*(.049+lt*.478),3.469+.145*lt+ot*(.088+.094*lt),-.491-.14*Be(lt*ci)+.06*ot*ot];for(let lt=-3;lt<3;lt++)N((ot,tt)=>nt(ot,(lt+tt)/3),5,lt===2?Oe:y);N((lt,ot)=>[G*(.235*lt+.18*ot),3.45-lt*.58,-.525-.11*lt+.047*ot],5,y)}V([0,3.455,-.543],.173,.154,.143,S)}}if(d){I("suede");let j=(G,nt)=>$(nt*(.556+.43*G**2),4.523-.846*G,.033);for(let G=-5;G<5;G++)N((nt,lt)=>j(nt,(G+lt)/5),10,G===-5||G===4?y:M);for(let G of[-1,1])N((lt,ot)=>$(G*(.334+.345*lt+.178*ot),4.499+.405*lt,.029),5,re(M,.8)),V(j(.069,.733*G),.044,.045,.033,Ts,6,3);C((G,nt)=>$(G/.383,4.106+nt,.054),.143,S)}if(!["plume","reef"].includes(t.kind)&&["gardener","porter","scholar","traveler","artisan"].includes(a))for(let j of[-1,1]){let G=(it,ft)=>$(j*(.334+.345*ft+.178*it),4.499+.405*ft,.029),nt=a==="artisan"?.252:.516,lt=it=>[G(it,1),[j*(.403+.081*it),4.957,.171-.041*it],[j*(.405+.081*it),4.992,.084-.026*it],[j*(.409+.081*it),5.006,-.031],[j*(.411+.081*it),4.973,-.133],[j*(.416+.077*it),4.904,-.232],[j*(.388+.071*it),4.709,-.365],[j*(.363+.071*it),4.482,-(nt-.085)],[j*(.349+.071*it),4.138,-nt]],ot=lt(0),tt=lt(1);if(!d){let it=(ft,Z)=>$(j*(.399+.28*ft+.178*Z),4.534+.37*ft,.044);N(it,8,Ts),V(it(.02,.5),.049,.048,.028,Oe,6,4)}for(let it=1;it<ot.length;it++)i.quad(ot[it-1],ot[it],tt[it],tt[it-1],d?re(M,.8):Ts)}if(s){I("leather");let j=(ot,tt,it=0)=>$(ji(-1.204,.916,ot)+.18*tt,4.79-1.181*ot+.068*tt,.114+it);for(let[ot,tt,it]of[[-1,-.812,ra],[-.812,.81,Ts],[.81,1,ra]])N((ft,Z)=>j(ft,ji(ot,tt,Z)),22,it);I("metal");for(let ot of[-1,1])N((tt,it)=>j(.397+.149*tt,ot*(.93+.272*it),.022),4,Oe),N((tt,it)=>j(.471+.073*ot+.024*it,-1.15+2.3*tt,.024),6,sa);for(let ot of[.285,.612,.683,.754])V(j(ot,0,.015),.029,.028,.027,Oe,6,3);I("silk");let G=(ot,tt,it=0)=>[(ot-.5)*(1.28+.18*tt)+.081*tt,4.878-tt*(1.442-.35*In(pn*ot))-.116*In(pn*ot),-.313-.319*tt-.082*Be(tt*ci)-.081*In(ot*ci*6)*tt+.098*(ot-.5)**2-it];for(let ot=0;ot<18;ot++){let tt=[0,.21,.5,.773,.821,.91,.931,.976,1];for(let it=1;it<tt.length;it++){let ft=ot===0||ot===17?Oe:[Mr,e,e,n,Mr,Oe,n,Mr][it-1],Z=(q,at)=>G((ot+q)/18,tt[it-1+at]);i.quad(Z(0,0),Z(1,0),Z(1,1),Z(0,1),ft)}}I("metal");let nt=(ot,tt,it=.039)=>G(.5+ot/1.37,.454-tt/1.61,it);N((ot,tt)=>nt((.36+.019*tt)*Be(ot*pn),(.36+.019*tt)*In(ot*pn)),32,Oe),k(nt,.463),V(nt(0,0,.059),.079,.076,.051,Bd),I("silk","chest");let lt=D([[4.659,.372,.372,.039,"#721837",0,.019,-.093],[4.719,.633,.466,.035,oa,0,.019,-.081],[4.793,.689,.522,.03,"#a40f33",0,.012,-.102],[4.857,.637,.457,.015,oa,0,.024,-.075],[4.944,.582,.411,.009,"#ff4851",0,.017,-.059],[4.995,.492,.357,-.024,"#bd1633",0,.021,-.025],[5.066,.388,.327,-.031,oa,0,.026,-.034],[5.142,.258,.231,-.008,"#9d183c",0,.012,-.01],[5.137,.156,.156,-.013]],F,6);for(let ot of[4.819,4.978])N((tt,it)=>lt(pn*tt,ot+.029*it+.052*Be(pn*tt),.017),F,"#fa5251");V([-.424,4.937,-.343],.213,.183,.235,"#bd1833",12,6),I("metal"),V([.314,4.837,.451],.163,.16,.08,Oe,12,5),V([.314,4.837,.5],.129,.127,.063,Mr,12,5),k((ot,tt)=>[.314+ot,4.837+tt,.569],.104),I("silk","scarf");for(let ot=0;ot<2;ot++){let tt=(it,ft)=>[-.366-it*(ot?.773:1.364)+.127*Be(it*8)+ft*Be(3*it)*.063,4.929-it*(ot?1.15:.63)+Be(it*8+ot*.51)*.169+ft*(.114+.068*it)-.087*it**8*(1-Ul(ft)),-.339-it*(ot?1.543:1.92)+.041*ft*ft];for(let it=-3;it<3;it++)N((ft,Z)=>tt(ft,(it+Z)/3),26,ft=>ft>.88&&ft<.921?Oe:it===2?"#ff5961":ot?"#9d1733":oa)}}else{I("silk");let j=m?P:g?w:y;D([[4.787,.311,.272,.018,j,0,.003,-.059],[4.84,.376,.459,.029,j,0,.009,-.039],[4.918,.425,.402,0,P,0,.007,-.022],[4.972,.39,.343,0,j,0,.005,-.029],[5.065,.284,.267,0,w],[5.084,.146,.138,0]],T,5)}for(let j of[-1,1]){let G=j>0?"+":"-",nt="leg"+G,lt="arm"+G,ot="hand"+G;I("cloth",nt);let tt=g&&!s||p||a==="porter",it=s?"#282549":g?w:re(w,1.34),ft=A?.318:tt?.261:.211,Z=A?.34:tt?.289:.236,q=D([[.908,.153,.144,.004,Wh,.36*j],[1.117,.162,.181,.009,it,.36*j,.014],[1.301,.171,.185,.03,re(it,.61),.351*j,.006],[1.363,.198,.242,.051,it,.354*j,.021,.021],[1.436,.181,.202,.065,re(it,.76),.351*j,.013,-.013],[1.53,ft*.95,Z,.057,it,.35*j,.019],[1.637,ft,Z,.07,re(it,1.2),.35*j,.018,.022],[1.812,ft,Z,.055,it,.35*j,.009],[2.096,ft+.027,Z+.051,.027,re(it,1.17),.354*j,.013],[2.356,ft+.046,Z+.068,-.009,it,.35*j,.017],[2.71,tt?.316:.282,tt?.339:.295,-.012,re(it,.78),.334*j,.021],[2.917,.264,.307,-.012,re(it,.62),.299*j,.013],[3.055,.23,.283,-.011,it,.293*j,.007],[3.184,.234,.296,-.009,it,.265*j],[3.259,.13,.179,0,null,.225*j]],T,7,tt);if(A&&L)for(let ct=0;ct<4;ct++){let Mt=j*(.43+ct*.591);N((K,rt)=>q(Mt+j*(.047*rt+.052*K),1.56+K*1.18,.011),7,re(y,.64))}I(s?"suede":"cloth",nt);let at=s?.093:-.899,ht=s?2.47:v?1.946:A?2.26:d?2.43:u?2.22:2.74,dt=(ct,Mt,K=0)=>{let rt=ji(at+(s?.39:.11)*Mt**2,3.988-.147*Mt,ct),mt=ji(3.291,ht+.109*In(3.63*ct+.64*j)-(s?.438:.098)*ct,Mt),yt=q(j*rt,mt,.067+K+.036*ro(1,ec(0,(mt-2.45)/.25))),Ct=ro(1,ec(0,(mt-3.136)/.155)),Nt=j*(.005+(.624-.094*Ct)*Be(ct*ci)),Gt=(.421-.089*Ct)*In(ct*ci),Lt=ec(0,ro(1,(mt-2.825)*2.22)),qt=ro(1,Ul(.5-ct)*2)**3,Xt=Lt+(1-Lt)*qt*ec(0,ro(1,(mt-2.641)*3.01));return[ji(yt[0],Nt,Xt),mt,ji(yt[2],Gt+Math.sign(Gt)*K,Xt)]},ut=s?19:f?9:14,_t=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let ct=0;ct<ut;ct++)for(let Mt=1;Mt<_t.length;Mt++){let K=(mt,yt)=>dt((ct+mt)/ut,_t[Mt-1+yt]),rt=s?ct===0||Mt===7?Oe:Mt===8?n:Mr:d&&ct<ut*.36?Mt===7?S:M:Mt===7?y:Mt===8?w:S;i.quad(K(0,0),K(0,1),K(1,1),K(1,0),[re(rt,.78),rt,rt,re(rt,.809)])}if(A&&L)for(let ct=0;ct<4;ct++){let Mt=.086+.097*ct,K=.59-.207*Be(ct*1.955);C((rt,mt)=>dt(Mt+rt*.062,K-mt*.113,.027),ct===0?1.06:.72,M)}if(s)for(let ct=0;ct<6;ct++){let Mt=(2+ct*2)/ut;i.tri(dt(Mt-.04,.854,.028),dt(Mt,.681,.028),dt(Mt+.04,.854,.028),ct%2?n:Oe)}I("leather",nt);let bt=s?"#6a3026":_?"#402635":g?"#3c2530":"#63372c",At=s?ra:g?re(M,.69):y,gt=j*.36,pt=D([[.005,.162,.318,.134,Wh,gt+j*.011],[.051,.177,.343,.143,Wh,gt+j*.012],[.088,.179,.349,.15,re(bt,1.35),gt+j*.011],[.117,.175,.345,.146,bt,gt+j*.011],[.173,.17,.332,.138,bt,gt+j*.017],[.225,.161,.28,.097,bt,gt+j*.013],[.252,.16,.241,.062,re(bt,.81),gt+j*.006],[.339,.151,.181,.002,bt,gt,.007,.015],[.411,.176,.194,.006,re(bt,.68),gt,.016,.018],[.487,.154,.166,-.013,bt,gt,.008,.008],[.622,.16,.162,-.026,bt,gt],[.907,.199,.207,-.021,bt,gt],[1.08,.212,.219,-.009,re(bt,.82),gt],[1.182,.218,.228,.007,bt,gt],[1.239,.148,.157,.019,null,gt]],T,5);if(s||u||A){let ct=D([[1.041,.213,.225,-.008,Ts,gt,.003,.044],[1.076,.243,.259,-.014,Oe,gt,.002,.043],[1.107,.247,.26,-.013,bt,gt,.004,.046],[1.25,.232,.249,.009,ra,gt,.004,.042],[1.282,.223,.232,.022,Ts,gt,.004,.038],[1.28,.148,.147,.018,null,gt]],T,5);N((Mt,K)=>ct(pn*Mt,1.184+.026*K,.009),T,ra)}if(d||s||_||p)for(let ct of[-1,1])N((Mt,K)=>pt(pn*Mt*2,.53+Mt*.49+.052*K+ct*.072*Be(4*ci*Mt),ct<0?.012:.024),T*2,At);s&&(I("metal",nt),V(pt(j*1.29,.413,.016),.026,.067,.065,Oe),V(pt(j*1.29,.413,.041),.018,.035,.036,Mr),k((ct,Mt)=>pt(j*(1.52+ct/.185),.885+Mt,.038),.093)),I("cloth",lt);let Tt=s?M:g?S:w,It=A?.296:d?.188:.213,Dt=D(d?[[3.798,.176,.176,-.052,h,j*.966],[3.94,.175,.18,-.053,h,j*.942],[4.029,.18,.188,-.042,re(h,.75),j*.93],[4.067,.191,.196,-.041,w,j*.918,.003],[4.085,.23,.213,-.039,re(M,.86),j*.918,.007,.012],[4.14,.235,.222,-.039,M,j*.912,.012,.022],[4.204,.218,.214,-.039,re(y,.81),j*.902,.009,.013],[4.239,.222,.219,-.037,y,j*.891,.011,-.006],[4.275,.216,.214,-.03,re(S,.71),j*.884,.008],[4.372,.225,.229,-.024,S,j*.857,.012],[4.571,.222,.221,-.021,S,j*.817,.009],[4.709,.237,.253,-.017,S,j*.766,.008],[4.804,.202,.21,-.017,S,j*.71,.007],[4.864,.112,.149,-.019,S,j*.652],[4.895,0,0,-.014,null,j*.611]]:[[3.798,.176,.176,-.052,w,j*.966],[3.83,.192,.194,-.061,w,j*.956],[3.886,It,.211,-.071,g?y:w,j*.95,.012,.035],[3.955,It+.015,.231,-.068,re(Tt,.66),j*.943,.021,.049],[4.036,It+.062,.261,-.057,Tt,j*.934,.026,.058],[4.122,It+.028,.243,-.05,re(Tt,.87),j*.909,.022,.061],[4.269,It+.049,.247,-.041,Tt,j*.881,.02,.027],[4.499,.261,.253,-.028,Tt,j*.832,.018,.013],[4.683,.271,.274,-.019,re(Tt,.86),j*.782,.011],[4.812,.222,.202,-.019,Tt,j*.755,.006],[4.89,.135,.12,-.019,Tt,j*.649],[4.91,0,0,-.019,null,j*.583]],T,6);if(!d)for(let ct of[4.535,4.606])N((Mt,K)=>Dt(pn*Mt,ct+.047*K+.053*Be(pn*Mt*j),.009),T,s?Oe:y);if(s||_){I("leather",lt);let ct=s?Mr:"#344362",Mt=D([[4.521,.265,.256,-.016,ct,j*.835,.001,.023],[4.618,.326,.316,-.018,Oe,j*.805,.002,.031],[4.652,.342,.329,-.019,ct,j*.803,.003,.042],[4.744,.332,.298,-.023,n,j*.783,.003,.052],[4.834,.307,.262,-.031,ct,j*.726,.002,.043],[4.936,.217,.151,-.023,ct,j*.623,.001,.035],[4.963,.023,.043,-.004,null,j*.547]],T,3);I("metal",lt),N((K,rt)=>Mt(K*pn,4.775+.029*rt,.011),T,Oe);for(let K=0;K<9;K++){let rt=j*(.152+.355*K);N((yt,Ct)=>{let Nt=rt+j*(.3*Ct+.028*Be(yt*8)),Gt=.324+(K%2?.026:.044)*Be(ci*yt*.8);return[j*(.8+.032*yt)+Be(Nt)*Gt,4.652-yt*(.082+.155*Be(K*.366))-.046*Be(ci*Ct)*yt,-.019+Gt*In(Nt)]},3,K%2?Oe:sa)}}if(A&&L){I("silk",lt);for(let ct=0;ct<4;ct++)C((Mt,K)=>Dt(j*(.146+.395*ct+Mt*.295),4.251+.096*In(ct*1.83)+K*.079,.028),ct===1?1.23:.79,M)}let Pt=d||p?h:s?n:w;I(d||p?"skin":s?"leather":"cloth",lt);let kt=D([[2.991,.111,.136,.124,w,j*1.039],[3.051,.129,.149,.119,s?Oe:y,j*1.035],[3.112,.129,.147,.106,Pt,j*1.034],[3.346,.141,.16,.069,Pt,j*1.018],[3.56,.173,.184,.003,re(Pt,.88),j*.997],[3.642,.181,.191,-.027,re(Pt,.93),j*.982],[3.71,.171,.183,-.04,re(Pt,.97),j*.972],[3.798,.176,.176,-.052,null,j*.966]],T);if((s||u)&&(I("metal",lt),N((ct,Mt)=>kt(pn*ct,3.597+.067*Mt,.01),T,Oe),N((ct,Mt)=>kt(pn*ct,3.523+.023*Mt,.01),T,Oe),N((ct,Mt)=>kt(j*(.96+.135*Mt),3.117+.481*ct,.012),6,Oe),s))for(let ct=0;ct<3;ct++)V(kt(j*1.55,3.223+ct*.113,.006),.022,.039,.039,sa,6,3);let Ft=s||_,Wt=Ft?Ts:h;I(Ft?"leather":"skin",ot),D([[2.704,.071,.127,.16,Wt,j*1.035],[2.779,.096,.17,.158,Wt,j*1.055],[2.904,.099,.167,.147,Wt,j*1.055],[2.999,.1,.133,.13,Wt,j*1.041],[3.073,.099,.123,.121,null,j*1.035]],s?10:7),s&&V([j*1.138,2.869,.134],.022,.066,.073,Oe,8,3),_||I("skin",ot);for(let ct=0;ct<4;ct++){let Mt=.274-.079*ct,K=2.473+.029*Ul(ct-1)+.023*(ct===3),rt=_?Ts:h;D([[K,.007,.008,Mt+.014,rt,j*.928],[K+.031,.029,.03,Mt+.014,rt,j*.946],[K+.101,.032,.034,Mt+.014,re(rt,.87),j*1.009],[2.717,.04,.04,Mt,Ft?Ts:rt,j*1.048],[2.812,.037,.038,Mt-.005,null,j*1.049]],s?7:5)}D([[2.636,.01,.012,.309,Wt,j*.922],[2.729,.045,.043,.322,Wt,j*.935],[2.824,.057,.051,.302,Wt,j*.973],[2.936,.051,.065,.231,null,j*1.033]],s?8:6)}}var{sin:nc,cos:aa,PI:kl,exp:z6,abs:Xh,min:rx,max:F6,sqrt:ox}=Math;function wr(i,t,e){return new Et(i).lerp(new Et(t),e)}function O6(i){let{hero:t,skin:e,hair:n,female:s,elder:r,youth:a,iris:o,seed:l}=i,c=s&&!t&&(i.job==="trader"||l%3===0),h=document.createElement("canvas"),f=t?768:i.plain?160:320;h.width=f,h.height=f*2;let u=h.getContext("2d"),d=(M,S,w)=>"#"+wr(M,S,w).getHexString(),p=d(e,"#280f20",.72),g=d(e,"#b32239",s?.64:.38),_=d(n,"#210f1e",r?.58:.68),m=(M,S)=>"#"+new Et(M).multiplyScalar(S).getHexString(),A=(M,S)=>{u.fillStyle=M,u.fill(new Path2D(S))};function v(M,S,w,E,P,F=1){u.save(),u.translate(S,w),u.scale(E,P);let T=u.createRadialGradient(0,0,0,0,0,1);T.addColorStop(0,M),T.addColorStop(1,M+"00"),u.globalAlpha=F,u.fillStyle=T,u.fillRect(-1,-1,2,2),u.restore()}let x=(M,S,...w)=>{let E=u.createLinearGradient(0,M,0,S);return w.forEach((P,F)=>E.addColorStop(F/(w.length-1),P)),E};function b(M,S,w,E,P){u.beginPath(),u.ellipse(S,w,E,P,0,0,kl*2),u.fillStyle=M,u.fill()}for(let M=0;M<2;M++){u.setTransform(f/1e3,0,0,f/1080,f/2,M*f),u.fillStyle=x(220,1055,m(e,.58),e,e,m(e,.79)),u.fillRect(-500,0,1e3,1080),v(m(e,1.35),0,665,370,440,.69),v(m(e,.66),0,883,186,85,.39);for(let w of[-1,1]){if(u.save(),u.scale(w,1),v("#d0353b",220,682,160,98,c?.39:s?.3:.2),c&&w>0&&b("#623038",249,655,5,5),v("#ffd59a",185,627,112,37,.16),v("#ffbe95",226,640,71,12,.27),t||!c&&l%4===0)for(let P=0;P<19;P++){let F=92+194*Xh(nc(712*P+w*18)),T=655+38*aa(69*P+w*19)+11*nc(P*4);b(p+"8a",F,T,1.8+P%3,2.5+P%2)}v("#672036",155,514,182,132,.34),v(p,160,527,113,74,.49),v("#fdb078",175,593,115,25,.44),u.translate((c?175:163)+(l%4-2)*3,558+(r?5:c?19:0)),u.scale(a?1.07:c?1.03:s?1:.91,r?.69:c?.745:a?1.16:s?1.04:.83),u.rotate((t?-.023:c?-.115:(l%7-3)*.033)+(r?.09:0));let E="#291525";if(M)A(E,"M-92 17 Q-15 44 97 2 L116 -5 Q54 55 -92 17"),A(p,"M-76 -5 Q-30 13 56 -7 Q0 18 -76 -5");else{let P="M-93 13 C-57 -64 42 -66 99 -23 C79 36 -8 64 -93 13";u.save(),u.clip(new Path2D(P)),u.fillStyle=x(-44,29,"#9c6c75","#f6e1d3","#fff7da"),u.fillRect(-130,-80,260,160),u.translate(-4,t?-1:c?2:6),b("#211325",0,0,49,53);let F=t?"#177780":o;b(x(-43,46,"#171023","#201629",F,d(F,"#ffdd69",.6)),0,0,43,48);for(let T=0;T<15;T++){let L=.32+T*.17;b("#ffe8a049",35*aa(L),39*nc(L),1.6,3)}b("#180f22",0,-4,26,32),v("#fcffe7",-13*w,-15,21,19,.55),b("#fff8e5",-15*w,-15,c?6:9,c?6:9),b("#fff3d4",23*w,17,4,4),u.restore(),A(E,s?"M-96 17 C-57 -74 30 -63 89 -37 Q102 -32 117 -44 L106 -24 L119 -30 L84 -1 L96 -21 C42 -55 -51 -57 -96 17":"M-96 17 C-56 -72 26 -68 110 -35 L87 -7 L95 -22 Q-19 -78 -96 17"),A("#532034","M-52 32 Q38 61 93 -13 Q48 60 -52 32"),A(p+"b5","M-81 -24 Q-31 -86 55 -66 Q-27 -81 -81 -24")}u.restore(),u.save(),u.scale(w,1),u.translate(171,444+(w>0&&t?-14:0)+7*nc(l+3*w)),u.rotate(c?.18:t?.036:r?.12:.055*aa(l)),u.scale(c?.842:.99,c?.74:s?.89:1.53),A(_,"M-110 -2 Q-102 -12 -94 -13 C-23 -34 35 -46 113 9 C29 -25 2 -8 -87 6 L-99 3 L-106 5Z"),r&&(A(p+"aa","M84 141 Q119 132 129 112 Q119 139 84 141"),A(p+"99","M-89 168 Q-29 191 6 172 Q-24 196 -89 168")),u.restore()}if(v("#c3342d",0,709,86,49,.35),v("#ffebbe",-8,696,28,15,.63),A(p+"cf","M-49 723 Q-37 715 -15 733 Q-43 728 -49 723 M14 733 Q46 713 49 725 L35 723 Z"),v("#712234",0,749,43,21,.22),u.save(),u.translate(1,838+l%3*5),u.scale(s?.96:1.13,1),u.rotate(t?-.061:l%2?.038:-.022),c&&(u.rotate(-.064),u.scale(.91,1.21)),t||!c&&l%3===1?(A(g,"M-129 -26 Q-79 -15 -8 -13 Q33 -22 121 -28 Q-8 79 -129 -26"),A("#60172a","M-132 -31 Q-63 -3 127 -31 Q4 46 -132 -31"),A("#fff4dc","M-94 -16 Q-39 -4 91 -20 Q4 24 -94 -16")):(A(g,"M-105 -12 Q-31 -19 -2 -13 Q27 -22 110 -18 Q17 6 -105 -12"),A(g,"M-84 0 Q0 48 79 -6 Q6 15 -84 0"),A("#622131","M-112 -18 Q-53 8 0 -1 Q21 4 117 -23 Q26 24 -112 -18")),v("#ffdeab",6,21,43,7,.53),v(p,-114,-20,14,15,.46),v(p,112,-24,14,15,.45),u.restore(),!s&&!a&&(r||i.job==="gardener"||l%3===2)){let w=d(n,"#2a1320",.46);if(A(w+"bb","M-420 534 Q-333 609 -302 709 Q-250 824 -164 843 Q-116 865 -75 916 L-29 927 L-24 909 L25 910 L36 925 Q151 882 166 840 Q301 760 314 669 L434 491 L480 1080 L-500 1080Z"),r||l%2||i.job==="gardener")for(let E of[-1,1])u.save(),u.scale(E,1),A(w,"M2 791 Q79 759 169 862 Q100 817 39 815 Q23 811 2 791"),u.restore()}}let y=new Fi(h);return y.colorSpace=Nn,y.anisotropy=4,y}function Hd(i,t){let{female:e,hero:n,skin:s,elder:r,seed:a}=t,o=!n&&e&&(t.job==="trader"||a%3===0),l=(o?1.025:e?.976:1.052)*(1+.013*(a%5-2)),c=o?.043:e?0:r?.053:.044,h=[[4,.016,.046,-.09],[35,.19,.164,-.219],[103,.302,.27,-.365],[193,.378,.365,-.454],[329,.414,.41,-.483],[453,.407,.42,-.483],[511,.403,.414,-.474],[554,.397,.408,-.46],[601,.39,.408,-.444],[648,.383,.415,-.417],[680,.376,.415,-.382],[705,.37,.413,-.359],[720,.365,.412,-.342],[742,.355,.409,-.303],[768,.349,.406,-.263],[804,.335,.404,-.218],[842,.31+c*.3,.399,-.183],[891,.276+c*.5,.387,-.111],[938,.226+c*.81,.369,-.042],[984,.164+c,.352,.062],[1023,.082+c,.32,.16],[1041,.002,.253,.25]];i.part("face","head");let f=n?72:t.plain?26:40,u=([d,p,g,_],m)=>{let A=2*kl*(m/f-.5),v=Math.sign(A)*kl*(Xh(A)/kl)**1.34,x=l*p*nc(v),b=6.28-.001*d+(o?265e-6*F6(0,d-854):0),y=(S,w,E,P)=>z6(-(((Xh(x)-S)/E)**2+((d-w)/P)**2)),M=(g+_)*.5+(g-_)*.5*aa(v);return aa(v)>0&&(M+=(o?.04:.02)*y(.205,647,.121,87)-.014*y(.161,551,.09,63)+.012*y(.127,468,.116,50)+.018*y(0,832,.117,55),M+=(o?.049:e?.064:.078)*y(0,696,.061,54)+.047*y(0,604,.043,126)+.018*y(.047,713,.021,25),M-=.008*y(0,903,.088,23)),[x,b,M,.5+(aa(v)>0?x:x<0?-.472:.472),1-d/1080]};for(let d=1;d<h.length;d++)for(let p=0;p<f;p++){let g=(_,m)=>u(h[_],m);i.quad(g(d-1,p),g(d,p),g(d,p+1),g(d-1,p+1),"#ffffff")}return O6(t)}var{PI:Vn,sin:te,cos:Te,abs:Nl,sqrt:fx,max:Gd,min:hx,pow:zl}=Math,qe=2*Vn,Js="#d88937",Sr="#ffe09a";var oo="#ae1636",jh="#152547",qh="#0c8289";function ds(i,t){return new Et(i).multiplyScalar(t)}function Wd(i,t,e,n,s){let r=1-s;return i.map((a,o)=>r**3*a+3*r*r*s*t[o]+3*r*s*s*e[o]+s**3*n[o])}function Xd(i,t){let{hero:e,skin:n,hair:s,female:r,elder:a,seed:o,rugged:l,job:c,east:h}=t,f=["plume","grove","gem","moss","reef"].includes(t.kind),u=!e&&r&&(c==="trader"||o%3===0),d=(u?1.025:r?.976:1.052)*(1+.013*(o%5-2)),p=wr(s,"#190f22",.31),g=wr(s,a?"#fff4e0":"#f09a63",e?.16:.083),_=!f&&(c==="gardener"||c==="sailor"&&h),m=!_&&!f&&r&&!e&&(h||o%2===1),A=e||o%2?1:-1,v=T=>i.part(T,"head");function x(T,L,I,D){let V;for(let N=0;N<=L;N++){let k=N/L,C=[];for(let O=0;O<=T;O++){let z=O/T;if(C.push([I(z,k),D(z,k)]),V&&O){let U=[V[O-1],V[O],C[O],C[O-1]];i.quad(...U.map(R=>R[0]),U.map(R=>R[1]))}}V=C}}let b=(T,L,I,D,V,N,k,C=12,O=7)=>x(C,O,(z,U)=>[T+D*te(Vn*U)*te(qe*z),L-V*Te(Vn*U),I+N*te(Vn*U)*Te(qe*z)],(z,U)=>ds(k,.55+.65*U));function y(T,L,I,D=10,V=5){let N,k;for(let C=0;C<=D;C++){let O=C/D,z=new st(...T(O)),U=typeof L=="function"?L(O):L,R=new st(...T(O+1e-4)).sub(new st(...T(O-1e-4))).normalize();k||(k=Nl(R.y)<.93?new st(0,1,0):new st(1,0,0));let H=R.clone().cross(k).normalize();k=H.clone().cross(R).normalize();let W=Array.from({length:V},(Y,J)=>z.clone().addScaledVector(H,U*Te(J*qe/V)).addScaledVector(k,U*te(J*qe/V)).toArray());if(N)for(let Y=0;Y<V;Y++){let J=(Y+1)%V;i.quad(N[Y],W[Y],W[J],N[J],I)}N=W}}function M(T,L,I,D,V,N,k=p,C=.54,O=0){let z=W=>Wd(T,L,I,D,W),U=e?10:6,R=e?12:t.plain?5:7,H=[];for(let W=0;W<=R;W++){let Y=W/R,J=new st(...z(Y+1e-4)).sub(new st(...z(Y-1e-4))).normalize(),$=new st(...N).cross(J).normalize().applyAxisAngle(J,O*(Y-.3)),B=J.clone().cross($).normalize(),X=V*(.71+.33*te(Vn*Y))*zl(1-Y**2,.87);H.push([new st(...z(Y)),$,B,X])}x(U,R,(W,Y)=>{let[J,$,B,X]=H[Math.round(Y*R)];return J.clone().addScaledVector($,X*te(qe*W)).addScaledVector(B,X*C*Te(qe*W)).toArray()},(W,Y)=>{let J=Gd(0,Te(qe*(W-.033))),$=zl(Gd(0,Te((Y-.414-.095*te(qe*W))*7)),12);return ds(wr(k,g,J*(.088+.44*$+.17*zl(te(3*Vn*W),6))),(.72+.46*J)*(.66+.4*te(Y*Vn)))})}for(let T of[-1,1]){v("skin");let L=T*.392*d;if(b(L,5.61,.012,.077,.126,.091,n,9,6),b(L+T*.036,5.614,.058,.037,.087,.053,wr(n,"#9c3938",.41),8,5),e||r||c==="sailor"){v("metal");let I=L+T*.048;b(I,5.518,.076,.037,.039,.043,Sr,8,4),y(D=>[I+.053*Te(D*qe),5.445+.082*te(D*qe),.085+.025*Te(D*qe)],.01,Js,12,4),b(I,5.345,.082,.032,.058,.032,e?qh:oo,7,4)}}v("hair"),x(e?40:24,10,(T,L)=>{let I=T*qe,D=Te(I),V=1.77-.79*D+.14*te(3*I),N=.015+L*V;return[.477*d*te(I)*te(N),5.756+.581*Te(N),-.044+.55*Te(I)*te(N)]},(T,L)=>ds(p,.7+.46*te(L*Vn)+.15*te(28*qe*T+4*L)));let w=e||r&&!m&&!_&&!f,E=e?17:t.plain?7:11;for(let T=0;T<E;T++){let L=1.266+(qe-2.532)*T/(E-1),I=te(L),D=Te(L),V=te(4.24*T+o),N=w?.46+.113*V+.055*Te(L*3):m?.033:r?.094:-.176+.076*V,k=[.269*I,6.127,.263*D-.056],C=(r?.533:.48)*d;M(k,[C*I,5.765,.61*D-.036],[C*I+.042*V,5.47-N*.63,.556*D-.113],[(.371+N*.24*V)*I+.19*V*N,5.442-N,.53*D-.14-.216*N+.053*V],(e?.135:.154)*d,[I,0,D],T%4===1?s:p,.61,.41*V)}for(let T of[-1,1]){let L=w?.173+T*.093:r?.12:0;M([T*.293,6.117,.209],[T*.47,5.91,.225],[T*.344,5.63,.238],[T*(.342+.034*A),5.567-L,.298],r?.096:.074,[T*.75,0,.68],s,.59,T*.59),r&&M([T*.398,5.937,.209],[T*.451,5.767,.143],[T*.394,5.59,.168],[T*.493,5.51-L,.265],.037,[T*.8,0,.6],p,.58,T*.7)}if(e){for(let T of[-1,1])for(let L=0;L<5;L++){let I=T*(.365+.014*L),D=.056-.083*L;M([I,5.983,D],[I+T*.101,5.718,D-.031],[I+T*.025,5.263,D-.032],[I+T*(.13+.051*L),5.195+.053*te(L*2.51),D-.171],.067,[T,.06,.46],L===2?g:s,.67,T*.964)}for(let T=0;T<8;T++){v(T===6?"metal":"hair");let L=5.741-T*.082,I=-.41-.028*te(T*.8);b(I,L,.247,.043,.065,.043,T===6?Sr:T%2?p:s,8,5)}v("metal"),b(-.394,5.084,.254,.035,.083,.031,qh,9,5),v("hair")}let P=T=>[T[0]*A,T[1],T[2]];function F(T,L,I,D,V,N=p){M(...[T,L,I,D].map(P),V,[0,.18,1],N,.52,-.33*A)}if(u)for(let T=-5;T<=5;T++){let L=T*.207,I=te(L),D=Te(L),V=te(T*1.63);T===-3||T===2||M([.126*I,6.232,.127*D],[.43*I-.065,6.183,.522*D],[.482*I+.023,5.992,.48*D],[.449*I-.041,5.927-.09*I*I+.045*V,.435*D],T===3||T===-2?.135:.098,[I,.119,D],T%3?p:s,.618,.267*V)}else{let T=e?.005:_?.03:0;F([.136,6.18,.219],[.086,6.035,.482],[-.228,6.09,.55],[-.377,5.72+T,.259],.136,s),F([.11,6.153,.26],[.164,5.945,.484],[-.063,5.952,.524],[-.292,5.85+T,.336],.098),F([.172,6.137,.247],[.123,5.966,.427],[.31,5.992,.403],[.407,5.783+T,.18],.121,s),_||(F([.098,6.205,.126],[-.031,6.186,.423],[-.356,6.135,.421],[-.464,5.76,.085],.13),F([.084,6.146,.28],[.19,6.032,.477],[.155,5.975,.473],[.053,5.855,.434],.046,s))}if(m){b(-.044,6.348,-.309,.301,.286,.292,p,18,10);for(let T=0;T<7;T++){let L=T*qe/7,I=te(L),D=Te(L);M([0,6.19,-.32],[.45*I,6.26,.45*D-.32],[.383*I,6.688,.383*D-.32],[0,6.592,-.29],.159,[I,0,D],T%2?s:p,.53,1.35)}v("silk"),b(-.006,6.204,-.314,.351,.086,.355,oo,18,6),v("metal"),y(T=>[-.61+T*1.16,6.37-T*.244,-.29],.018,Js,2);for(let T=0;T<3;T++){let L=-.445+T*.06,I=6.143;y(D=>[L,I-D*(.284+.1*te(T*4)),.101],.006,Sr,2,4),b(L,I-.29-.1*te(T*4),.101,.023,.048,.023,Js,6,4)}for(let T=0;T<3;T++){let L=-.355-.126*T,I=6.084+.142*T,D=.156-.123*T;v("silk");for(let V=0;V<5;V++){let N=V*qe/5+T;b(L+.074*Te(N),I+.084*te(N),D,.069,.071,.042,T===1?"#ffcfb8":"#e13745",7,4)}v("metal"),b(L,I,D+.039,.046,.044,.045,Sr,8,4)}}if(!r&&!t.youth&&(a||c==="gardener"||o%3===2)){v("hair");let T=wr(s,"#361926",.62);for(let L=-4;L<=4;L++){let I=L*.21,D=te(I),V=Te(I);M([.295*D,5.39,.355*V],[.31*D,5.34,.383*V],[.195*D,5.24,.347*V],[.21*D,5.181+.111*D*D+.012*Te(L*2),.218*V],.061,[D,0,V],T,.59,.21*L)}for(let L of[-1,1])M([L*.012,5.491,.407],[L*.051,5.505,.449],[L*.131,5.468,.413],[L*.165,5.427,.379],.034,[0,0,1],T,.56,.119*L)}if(_){v("suede");let T=(L,I)=>{let D=qe*L,V=.012+.96*I;return[V*te(D),6.646-.68*I+.081*Te(D)*I+.012*Te(D*11)*I,V*Te(D)]};x(44,9,T,(L,I)=>ds(I<.16?Js:"#e6b358",.891+.135*te(18*Vn*L)+.21*Te(9*Vn*I)));for(let[L,I,D]of[[1,"#74351f",.023],[.953,"#ffe096",.012],[.57,"#843028",.036],[.52,oo,.024]])y(V=>T(V,L),D,I,38,5)}if(!e&&!f&&!_&&!m&&(t.draped||l||c==="watch"||c==="sailor")){v("silk");let T=c==="watch"?jh:l?"#803941":c==="sailor"?oo:"#c3965c";x(24,9,(L,I)=>{let D=qe*L,V=.513+.049*te(I*Vn)+.018*Te(22*I+D*2)-.479*I**5;return[te(D)*V,5.946+.524*I+.046*te(D*2)*(1-I),Te(D)*V*1.094-.036]},(L,I)=>ds(T,.765+.375*te(22*qe*L/12+22*I)+.26*I)),v("metal"),b(0,6.031,.516,.094,.102,.036,Js,9,5),b(0,6.034,.543,.056,.076,.021,c==="watch"?oo:qh,8,4)}e&&B6(i,v,x,y,b)}function B6(i,t,e,n,s){let r=(h,f,u)=>[h,f-.104*h+.036*u,u],a=(h,f)=>{let u=qe*h,d=.546+.029*te(f*Vn)-.074*f-.442*f**11;return r(d*te(u),6.008+.535*f,d*1.082*Te(u)-.046)};t("suede"),e(54,11,a,(h,f)=>ds(jh,.57+.63*f+.135*te(6*qe*h))),t("silk"),e(54,5,(h,f)=>{let u=h*qe,d=.558+.027*te(f*Vn);return r(d*te(u),5.983+.216*f+.02*te(u*3+2*f),1.109*d*Te(u)-.038)},(h,f)=>ds(oo,.55+.39*f+.24*te(10*f+te(h*qe*3))));let o=(h,f,u=0)=>{let d=h*qe,p=.5+.5*Te(3*d),g=Te(d),_=(1-p)**1.22,m=.23+.54*_,A=.135+.375*_,v=.507+m*te(f*1.72)+.091*te(Vn*f),x=.541+A*te(f*1.76)+.088*te(Vn*f),b=.48+.201*g+.07*te(3*d);return r((v+u)*te(d),6.036-.164*te(f*Vn)+f*f*(p*b-.044)+u*.4,(x+u)*g-.048)};t("leather"),e(84,10,o,(h,f)=>ds(f<.24?"#481e2d":jh,.58+.54*f+.24*Te(3*qe*h))),t("metal");for(let[h,f,u]of[[1,.029,Sr],[.945,.012,Js],[.91,.008,Js]])n(d=>o(d,h,.009),f,u,100,6);for(let h=0;h<68;h++){let f=h/68;if(Te(qe*3*f)<-.45||Nl(te(qe*f))<.19)continue;let u=o(f,.864,.012);s(...u,.012,.016,.012,Sr,5,3)}function l(h,f,u,d){t("metal"),s(h,f,u,.203*d,.212*d,.058*d,Js,22,8),s(h,f,u+.016*d,.187*d,.193*d,.056*d,"#0b4656",22,8);for(let p=0;p<8;p++){let g=p*Vn/4-.086,_=p%2?.131:.239,m=[h+d*_*te(g),f+d*_*Te(g),u+.083*d],A=[h,f,u+.124*d];for(let v of[-1,1]){let x=g+v*.671;i.tri(m,A,[h+d*.063*te(x),f+d*.063*Te(x),u+.078*d],v>0?Sr:Js)}}s(h,f,u+.132*d,.049*d,.049*d,.031*d,oo,10,7)}l(0,6.343,.67,.936);function c(h,f,u,d,p,g,_,m){let A=x=>Wd(h,f,u,d,x),v=(x,b)=>{let[y,M,S]=A(x),w=p*(.025+Nl(te(Vn*x))**.62)*b;return[y+w*Te(m),M+w*te(m)+.04*b*b,S-.062*b*b+.027*te(8*x)]};t("silk");for(let x of[-1,1])for(let b=0;b<31;b++){let y=b/31,M=(b+1)/31,S=.998-.54*zl(Nl(Te(b*2.1+x)),9),w=(P,F)=>v(P*(1-.106*F),x*F),E=wr(g,_,y**1.3);i.quad(w(y,0),w(M,0),w(M,1),w(y,S),[ds(E,1.25),E,ds(E,.74),ds(E,b%3?.89:.58)])}t("metal"),n(x=>{let b=v(x,0);return b[2]+=.01,b},x=>.018*(1-x)+.002,Sr,24,5)}c([-.66,6.233,.245],[-.825,6.846,.28],[-1.125,6.98,.36],[-1.631,6.802,.064],.116,"#7b1343","#f64b3e",-.65),c([-.663,6.187,.238],[-.578,7.09,.081],[-1.02,7.43,.164],[-1.566,7.08,-.09],.188,"#074564","#3cdccc",-.86),l(-.66,6.248,.348,.63)}var{PI:V6,sin:li,cos:$s,abs:Bl,max:Yh,min:Yd,acos:qd,atan2:Vl,hypot:ic,floor:H6}=Math,G6=V6*2,ca=i=>Yh(0,Yd(1,i));function fi(i,t,e){let n=ca((e-i)/(t-i));return n*n*(3-2*n)}var Zd=.754,jd=Zd*(3.08-.296),Jd=1.341,$d=(i,t,e,n)=>t==="stride"?i+(n?jd*ca((i-.296)/2.784):jd):t==="reach"&&e?i-Jd*ca((4.52-i)/1.47):i;function W6(i,t){if(t!=="reach"&&t!=="stride")return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let a=e.getY(r),o=s[r],l=o.startsWith("arm")||o.startsWith("hand"),c=o.startsWith("leg");e.setY(r,$d(a,t,l,c));let h=t==="stride"&&c&&a>.296&&a<3.08?1+Zd:t==="reach"&&l&&a>3.05&&a<4.52?1+Jd/1.47:1;if(h!==1){let f=n.getX(r),u=n.getY(r)/h,d=n.getZ(r),p=1/(ic(f,u,d)||1);n.setXYZ(r,f*p,u*p,d*p)}}}function X6(i,t){let e={},n=[];function s(c,h,f,u,d){let p=e[c]=new Yr;p.name=c;let g=c.startsWith("forearm")||c.startsWith("hand"),_=c.startsWith("shin")||c.startsWith("foot");return p.userData.anchor=new st(f,$d(u,t,g,_),d),p.position.copy(p.userData.anchor),h&&p.position.sub(h.userData.anchor),(h||i).add(p),p.userData.index=n.length,n.push(p),p}let r=s("hips",null,0,3.08,0),a=s("chest",r,0,3.48,0);s("head",a,0,5.21,0);let o=s("scarf",a,-.36,4.99,-.28);s("tip",o,-.95,4.62,-1.27);for(let c of[-1,1]){let h=c<0?"-":"+",f=s("thigh"+h,r,c*.335,3.08,0),u=s("shin"+h,f,c*.35,1.668,.07);s("foot"+h,u,c*.36,.296,0);let d=s("upper"+h,a,c*.755,4.765,0),p=s("forearm"+h,d,c*.951,3.853,-.06);s("hand"+h,p,c*1.035,3.05,.122)}i.updateMatrixWorld(!0);let l=new Wo(n);return i.bind(l),i.geometry.addEventListener("dispose",()=>l.dispose()),e}function q6(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,a=new Uint16Array(4*r),o=new Float32Array(4*r),l=0;function c(h,f,u){a[l]=t[h].userData.index,o[l++]=1-u,u>0&&(a[l]=t[f].userData.index,o[l++]=u)}for(let h=0;h<r;h++){l=h*4;let f=s.getX(h),u=s.getY(h),d=s.getZ(h),p=f<0?"-":"+",g=n[h]||(u>5.19?"head":Bl(f)>.761&&u>2.43?"arm"+p:u<2.96?"leg"+p:"torso");switch(g){case"head":case"eyes":c("head",null,0);break;case"neck":c("chest","head",fi(4.96,5.39,u));break;case"torso":c("hips","chest",fi(3.19,4.01,u));break;case"scarf":d>-.93?c("chest","scarf",fi(-.29,-.93,d)):c("scarf","tip",fi(-.95,-1.97,d));break;case"arm-":case"arm+":{let _=g[3];if(u>4.35){let m=fi(.492,.81,Bl(f))*fi(5.1,4.58,u);c("chest","upper"+_,Yh(m,fi(4.78,4.4,u)))}else u>3.45?c("upper"+_,"forearm"+_,fi(4.12,3.59,u)):c("forearm"+_,"hand"+_,fi(3.19,2.945,u));break}case"leg-":case"leg+":{let _=g[3];u>2.19?c("hips","thigh"+_,fi(3.25,2.72,u)):u>.82?c("thigh"+_,"shin"+_,fi(1.95,1.386,u)):c("shin"+_,"foot"+_,fi(.52,.214,u));break}case"skirt":case"skirt-":case"skirt+":{c("hips","thigh"+(g[5]||p),fi(3.17,2.55,u));break}default:c(g,null,0)}}i.setAttribute("skinIndex",new pr(a,4)),i.setAttribute("skinWeight",new Qt(o,4)),W6(i,e),delete i.userData.bones}var j6=[[0,1.265,0,-.212,-4.96],[.119,.675,0,0,-4.96],[.424,-.838,0,0,-4.96],[.553,-1.478,0,.586,-4.96],[.626,-1.587,.138,.735,1.28],[.748,-.634,.251,.506,12],[.86,.673,.155,-.029,8.9],[.968,1.323,.078,-.248,0],[1,1.265,0,-.212,-4.96]],Y6=[[0,1.126,0,-.126,-19.3],[.054,.084,0,0,-19.3],[.104,-.881,0,.158,-19.3],[.14,-1.576,0,.57,-19.3],[.206,-2.315,.657,.937,0],[.31,-2.254,.976,1.26,5.85],[.46,-.912,.82,.88,9.62],[.62,.675,.579,.326,6.18],[.764,1.371,.462,-.181,2.8],[.927,1.616,.181,-.254,0],[.972,1.501,.098,-.235,-7.83],[1,1.126,0,-.126,-19.3]];function Z6(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],a=r[0]-s[0],o=(i-s[0])/a,l=o*o*(3-2*o);e.z=s[1]+(r[1]-s[1])*l+o*(1-o)*a*((1-o)*s[4]-o*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var J6=new st(1,0,0),$6=new st(0,0,1),Fl=new st,Q6=new ye,Ol=new ye;function K6(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:ic(t.y,t.z),lowLen:ic(e.y,e.z),highAngle:Vl(t.z,-t.y),lowAngle:Vl(-e.z,-e.y)}}function t8(i,t,e,n,s,r,a){let{upLen:o,lowLen:l,highAngle:c,lowAngle:h}=a,f=i["thigh"+t],u=i["shin"+t],d=i["foot"+t],p=n.pitch*s,g=.292*$s(p)+(p>0?.452:-.184)*li(p)+n.lift*s;Fl.copy(f.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let _=e*(.36-r*s)-Fl.x-.025*e,m=p>0?.452:-.184,A=Fl.y-g,v=n.z*s-Fl.z+.292*li(p)+m*(1-$s(p)),x=Yd(o+l-2e-4,ic(_,A,v)),b=Vl(_,A),y=Vl(-v,ic(_,A)),M=y-qd((o*o+x*x-l*l)/(2*o*x))+c,S=y+qd((l*l+x*x-o*o)/(2*l*x))-h;Ol.setFromAxisAngle($6,b).multiply(Q6.setFromAxisAngle(J6,M)),f.quaternion.copy(i.hips.quaternion).invert().multiply(Ol),u.rotation.x=S-M,Ol.multiply(u.quaternion),d.rotation.set(p,e*(.119-.065*s),0,"YXZ"),d.quaternion.premultiply(Ol.invert())}function Qd(i,t,e){let{hero:n,seed:s=0,elder:r}=e,a=n?.087:e.job==="trader"?.012:.067,o=new jt,l=new Go(i,t);o.add(l);let c=X6(l,e.kind),h=K6(c),f=e.kind==="reach",u=e.kind==="stride";q6(i,c,e.kind),i.computeBoundingSphere(),l.boundingSphere=i.boundingSphere.clone(),l.boundingSphere.radius+=1.42;let{hips:d,chest:p,head:g,scarf:_,tip:m}=c,A={},v=o.userData;v.bones=c,v.stepScale=u?1.42:1,v.ground=0,v.trade=e.job,v.stride={value:0},v.gesture={value:0};let x=0;v.blink={get value(){return x},set value(S){x=ca(S),t.userData.lids&&(t.userData.lids.value=x),l.morphTargetInfluences&&(l.morphTargetInfluences[0]=x)}};let b=s%2?1:-1,y=n?0:s*1.413;function M(S,w,E){let P=w/G6,F=P-H6(P),T=1-E,L=li(S*2.43+y),I=li(S*.97+y),D=$s(w+(n?1.354:-.068)),V=li(w),N=E*li(w+(n?1.14:.055)),k=n?.275+.125*$s(w*2-.926):.171+.091*$s(w*2-.511);d.position.set(.054*N+.037*T*b,d.userData.anchor.y-.024*T-k*E*(u?1.24:1),0),d.rotation.set(0,(n?.15:.115)*E*D,.038*N+.019*T*b,"YXZ"),p.rotation.set((n?.158:.032)*E+(r?.07:0)+.012*L,-(n?.393:.318)*E*D+T*(.092*b+.031*I),-.072*N-.024*T*b,"YXZ"),g.rotation.set(-(n?.126:.03)*E-.014*L+.023*$s(S*1.27+y),(n?.174:.156)*E*D+T*(.121*I-.052*b),.032*N+.025*T*li(S*1.6+y),"YXZ");let C=(n?w:S*6)+y;_.rotation.set(.047*li(S*2.2+y)+E*(.224+.068*li(C)),.066*$s(S*2.81)+E*.14*V,-.072*li(S*2.52)),m.rotation.set(.119*li(S*2.6-.82)+E*.226*li(C-.93),.077*li(S*2.33-.83)+E*.15*$s(C),.061*I);for(let O of[-1,1]){let z=O<0?"-":"+";Z6(O<0?F:(F+.5)%1,n?Y6:j6,A),u&&(A.z*=v.stepScale,A.lift*=1.32),t8(c,z,O,A,E,a,h);let U=-O*E*$s(w+(n?1.476:-.153))*(f?.672:1),R=O<0?ca(v.gesture.value/2.5):0,H=R*(2-R)*(f?.836:1),W=n?.955:.278,Y=(n?.817:.518)*U+(n?.346:.119)*E+.049*T,J=n?.156*fi(.19,.84,U):0,$=f?Yh(e.job==="trader"?.061:.014,.021+.015*L+.03*E):.042+.031*L+.061*E;c["upper"+z].rotation.set(Y*(1-H)-1.13*H,-O*(.06+.134*E),O*($+.146*H+J),"ZXY"),c["forearm"+z].rotation.set(-.047*T-W*E+.182*U-1.018*H,O*.04*T,O*(.016+.04*H),"XYZ"),c["hand"+z].rotation.set(.084+.052*U+.121*R,-O*.138,O*(.046*T+.139*R*li(5.34*S+y)))}}return v.move=(S,w,E)=>{l.position.y=0,M(S,w,ca(E/.48))},v.tick=(S,w,E=0)=>{l.position.y=w?-.19*Bl(li(E)):0,v.blink.value=fi(.101,.009,Bl((S+y)%4.117-3.672)),M(S,E,w?1:0)},M(0,0,0),{group:o,legs:[new jt,new jt],arms:[new jt,new jt]}}function Kd(){return Ld(i=>Zh({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#f1a574",hair:"#492035",iris:"#1b9182",female:!0,rich:!0,look:3,quality:"ultra",...i}))}function Zh(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:a,job:o,female:l}=i,c=Fd();Vd(c,i),zd(c,i);let h=Hd(c,i);Xd(c,i),Nd(c,i);let f=c.finish(),u=Qd(f,Od(h),i),d=u.group;if(d.userData.trade=o,!t){let p=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),g=a==="broad"?1.47:a==="slender"?.83:a==="dwarf"?1.29:l?.928:o==="gardener"?1.14:o==="watch"?1.17:1+.036*(r%5),_=a==="giant"?2.11:a==="dwarf"?.72:1;d.scale.set(g,1,Math.sqrt(g)).multiplyScalar(p*_),d.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:1)}return u}var t2=[[214,147,84,214,145,91,257,134,76,258,138,64,168,149,87,168,147,94,123,147,84,123,145,91,129,167,72,79,138,64,80,134,76,92,163,53,89,193,53,127,194,75,168,169,76,168,195,79,208,167,72,210,194,75,245,163,52,248,193,53,265,160,23,271,192,22,267,158,-10,272,190,-12,265,156,-43,272,189,-46,244,155,-74,247,188,-79,210,154,-95,212,188,-101,168,154,-102,168,188,-109,127,154,-95,125,188,-101,93,155,-74,90,188,-79,72,156,-43,65,189,-47,69,158,-10,65,190,-12,72,160,23,66,192,22,61,129,31,62,119,49,63,114,63,58,92,31,59,87,49,61,128,-9,63,127,-48,58,90,-11,72,66,23,72,61,42,79,46,40,82,54,22,73,57,-11,63,68,-11,69,58,-47,58,90,-49,85,127,-84,123,127,-106,168,127,-112,214,127,-106,252,127,-84,274,127,-48,276,128,-9,276,129,31,275,119,48,274,114,63,278,87,49,279,92,31,279,90,-11,279,90,-49,258,90,-92,215,90,-118,168,90,-123,215,73,-121,257,72,-92,277,70,-48,273,68,-11,265,66,23,265,61,42,255,54,22,258,46,40,264,57,-11,268,58,-47,251,60,-89,212,62,-116,168,73,-125,168,62,-120,122,73,-121,124,62,-116,79,72,-92,86,60,-89,60,70,-48,79,90,-92,122,90,-118,270,98,119,270,95,132,277,70,123,277,73,106,253,119,132,253,116,142,212,129,147,212,127,154,210,125,183,250,115,177,268,95,174,246,118,212,208,125,210,168,127,210,168,127,184,168,129,156,168,131,149,129,125,210,127,125,183,125,127,154,125,129,147,84,119,132,84,116,142,67,98,119,87,115,177,91,118,212,107,120,236,135,124,235,101,111,245,75,102,215,69,95,174,67,95,132,60,73,106,60,70,123,68,46,98,59,72,170,65,82,218,96,94,254,134,117,253,168,125,235,202,124,235,168,118,254,132,103,268,95,65,261,64,49,221,60,41,168,65,41,118,71,28,118,72,32,96,67,27,168,72,36,221,101,47,255,131,72,278,132,52,268,168,104,270,168,73,281,168,53,270,206,72,278,205,52,268,205,103,268,203,117,253,230,120,236,236,111,245,241,94,254,242,65,261,236,47,255,265,36,221,273,49,221,270,27,168,272,82,218,262,102,215,278,72,170,277,41,168,266,28,118,272,41,118,269,46,98,265,32,96,124,24,22,81,24,21,85,1,15,129,1,16,168,24,22,168,1,16,213,24,22,208,1,16,255,24,21,252,1,15,82,24,-93,121,24,-122,125,1,-116,89,1,-89,168,1,-121,168,24,-127,212,1,-116,216,24,-122,248,1,-89,255,24,-93,264,1,-49,272,24,-50,261,1,-13,267,24,-10,271,50,-12,274,52,-51,256,55,-92,216,56,-121,168,57,-128,121,56,-121,81,55,-92,62,52,-51,65,24,-50,72,1,-49,70,24,-10,76,1,-13,66,50,-12,77,47,23,82,19,39,259,47,23,254,19,39,275,305,5,276,302,-35,260,301,-40,267,305,-2,275,309,45,260,308,36,251,312,79,238,310,68,212,314,102,206,312,89,168,315,107,168,313,96,125,314,102,131,312,89,86,312,79,99,310,68,62,309,45,77,308,36,62,305,5,70,305,-2,61,302,-35,77,301,-40,86,298,-71,99,299,-71,123,296,-94,131,297,-93,168,294,-107,169,296,-100,214,296,-94,206,297,-93,251,298,-71,238,299,-71,291,194,-3,291,193,-46,289,284,-43,289,287,1,261,281,-83,262,193,-88,220,279,-108,220,193,-116,168,192,-126,168,278,-122,117,193,-116,117,279,-108,75,193,-88,76,281,-83,46,193,-47,48,284,-43,46,194,-3,48,287,1,49,290,45,47,195,41,74,196,81,76,293,84,119,295,110,120,197,108,168,295,115,168,197,114,217,197,108,218,295,110,261,293,84,263,196,81,290,195,41,288,290,45,51,187,-43,51,187,-4,79,186,-80,119,187,-105,168,186,-114,218,187,-104,258,186,-80,286,187,-42,286,187,-4,285,188,35,259,189,71,215,189,95,168,190,100,122,189,95,78,188,71,52,188,35,131,1,-78,126,1,-44,168,1,-77,205,1,-78,211,1,-44,168,1,-44,126,1,-11,168,1,-10,211,1,-11,279,22,169,274,24,118,272,30,222,244,39,261,208,44,277,168,44,279,129,44,277,93,39,261,65,30,222,58,22,169,62,24,118,168,5,97,218,5,97,219,0,122,265,0,123,259,6,96,268,2,173,220,2,172,262,8,223,168,0,122,119,5,97,118,0,122,77,6,96,71,0,123,117,2,172,69,2,173,168,2,172,218,8,221,239,16,257,210,18,264,168,18,267,168,8,221,119,8,221,75,8,223,97,16,257,127,18,264,214,18,41,168,18,41,123,18,41,49,74,100,58,46,91,62,34,89,56,102,114,78,127,128,123,138,143,168,141,145,61,57,47,49,85,56,68,45,46,121,151,99,168,154,102,216,151,99,263,138,84,120,-2,88,73,2,87,168,-2,89,217,-2,88,264,2,87,54,114,70,74,138,84,215,8,45,168,8,45,122,8,45,76,13,44,284,114,70,288,85,56,281,102,114,287,74,100,259,127,128,215,138,143,269,45,46,260,13,44,276,57,47,275,34,89,279,46,91,250,417,81,273,417,44,273,461,44,250,373,81,275,461,0,274,417,0,273,373,44,242,329,73,208,329,96,213,373,104,213,417,104,250,461,81,250,507,42,252,507,0,214,529,45,240,497,71,211,507,81,213,461,104,168,417,104,168,373,104,168,329,104,265,329,39,274,373,0,273,329,-1,265,329,-41,273,373,-44,273,417,-44,273,461,-44,250,507,-42,215,529,0,168,529,0,168,529,45,168,507,81,168,461,104,124,417,104,124,373,104,128,329,96,94,329,73,88,373,81,72,329,39,64,329,-1,65,373,44,88,417,81,124,461,104,127,507,81,124,529,45,123,529,0,124,529,-45,168,529,-45,214,529,-45,211,507,-81,240,497,-71,250,461,-81,250,417,-81,213,461,-104,168,507,-81,127,507,-81,168,461,-104,214,417,-106,250,373,-81,243,329,-75,209,329,-97,215,373,-107,168,417,-108,124,461,-104,98,497,-71,88,507,-42,88,461,-81,123,417,-106,168,373,-108,169,329,-106,129,329,-98,95,329,-75,72,329,-41,63,373,0,65,373,-44,88,373,-81,122,373,-107,88,417,-81,65,417,-44,63,417,0,65,417,44,88,461,81,64,461,44,63,461,0,64,461,-44,86,507,0,88,507,42,98,497,71],[0,1,2,0,2,3,1,0,4,1,4,5,5,4,6,5,6,7,6,4,8,6,8,9,6,9,7,7,9,10,9,8,11,11,8,12,12,8,13,13,8,14,14,8,4,13,14,15,14,4,16,14,16,15,16,4,0,15,16,17,16,0,18,16,18,17,17,18,19,19,18,20,19,20,21,21,20,22,21,22,23,23,22,24,23,24,25,25,24,26,25,26,27,27,26,28,27,28,29,29,28,30,29,30,31,31,30,32,31,32,33,33,32,34,33,34,35,35,34,36,35,36,37,37,36,38,37,38,39,39,38,40,39,40,41,41,40,11,41,11,12,11,40,42,42,40,38,11,42,9,9,42,43,9,43,10,10,43,44,44,43,45,45,43,42,44,45,46,45,42,47,47,42,38,47,38,36,47,36,48,48,36,34,47,48,49,47,49,45,45,49,50,45,50,46,46,50,51,51,50,52,52,50,53,53,50,54,54,50,55,55,50,49,54,55,56,55,49,57,57,49,48,57,48,58,58,48,34,58,34,59,59,34,32,59,32,30,59,30,60,60,30,28,60,28,61,61,28,62,62,28,26,62,26,24,62,24,63,63,24,22,63,22,64,64,22,20,64,20,65,65,20,3,3,20,18,3,18,0,65,3,66,66,3,67,67,3,2,66,67,68,66,68,69,66,69,65,65,69,70,65,70,64,64,70,71,64,71,63,63,71,72,63,72,62,62,72,73,62,73,61,61,73,60,60,73,74,74,73,75,75,73,72,75,72,76,76,72,71,76,71,77,77,71,78,78,71,70,78,70,79,79,70,69,79,69,80,80,69,68,79,80,81,79,81,78,81,80,82,78,81,83,78,83,77,77,83,84,77,84,76,76,84,85,76,85,75,75,85,86,75,86,87,87,86,88,75,87,74,87,88,89,89,88,90,89,90,91,91,90,92,91,92,93,93,92,56,93,56,55,93,55,57,93,57,94,93,94,91,94,57,58,94,58,59,94,59,95,94,95,91,91,95,89,89,95,87,87,95,74,74,95,60,60,95,59,96,97,98,96,98,99,97,96,100,97,100,101,101,100,102,101,102,103,101,103,104,101,104,105,101,105,97,97,105,106,97,106,98,106,105,107,107,105,108,108,105,104,108,104,109,109,104,110,110,104,103,110,103,111,111,103,112,112,103,102,109,110,113,113,110,114,114,110,111,114,111,115,115,111,116,116,111,112,115,116,117,115,117,118,118,117,119,115,118,120,115,120,114,114,120,121,114,121,113,113,121,122,113,122,123,113,123,109,123,122,124,124,122,121,124,121,125,125,121,120,125,120,126,126,120,118,126,118,127,127,118,119,127,119,128,127,128,129,129,128,130,127,129,131,127,131,126,126,131,132,126,132,125,125,132,133,125,133,124,124,133,134,124,134,123,123,134,135,123,135,109,109,135,108,108,135,136,108,136,107,136,135,137,137,135,134,137,134,138,138,134,133,138,133,139,139,133,132,139,132,140,140,132,131,140,131,141,141,131,129,141,129,142,142,129,130,142,130,143,143,130,144,142,143,145,142,145,141,141,145,146,141,146,140,140,146,147,140,147,139,139,147,148,139,148,138,148,147,149,138,148,150,138,150,137,150,148,151,151,148,149,151,149,152,151,152,153,153,152,154,151,153,155,151,155,150,150,155,156,150,156,137,137,156,136,136,156,157,136,157,107,157,156,158,158,156,155,158,155,159,159,155,153,159,153,160,160,153,154,160,154,161,160,161,162,160,162,163,160,163,159,163,162,164,159,163,165,159,165,158,158,165,166,158,166,157,157,166,107,107,166,106,106,166,167,167,166,165,106,167,98,167,165,168,168,165,163,168,163,164,168,164,169,168,169,170,168,170,167,167,170,98,98,170,99,99,170,171,171,170,172,172,170,169,173,174,175,173,175,176,173,176,177,177,176,178,177,178,179,179,178,180,179,180,181,181,180,182,183,184,185,183,185,186,185,184,187,187,184,188,187,188,189,189,188,190,189,190,191,191,190,192,191,192,193,193,192,194,193,194,195,195,194,196,195,196,182,182,196,181,181,196,197,197,196,198,198,196,194,198,194,199,199,194,192,199,192,200,200,192,190,200,190,201,201,190,188,201,188,202,202,188,184,202,184,203,203,184,183,203,183,204,204,183,205,205,183,186,205,186,206,205,206,207,207,206,208,205,207,209,205,209,204,209,207,210,210,207,174,174,207,208,174,208,175,210,174,211,210,211,52,53,210,52,210,53,209,209,53,54,209,54,204,204,54,56,204,56,203,203,56,92,203,92,202,202,92,90,202,90,201,201,90,88,201,88,200,200,88,86,200,86,199,199,86,85,199,85,198,198,85,84,198,84,197,197,84,83,197,83,212,212,83,81,212,81,82,181,197,212,181,212,82,181,82,213,214,215,216,214,216,217,214,217,218,218,217,219,218,219,220,220,219,221,220,221,222,222,221,223,222,223,224,224,223,225,224,225,226,226,225,227,226,227,228,228,227,229,228,229,230,230,229,231,230,231,232,232,231,233,232,233,234,234,233,235,234,235,236,236,235,237,236,237,238,238,237,239,238,239,240,240,239,241,240,241,242,242,241,243,242,243,244,244,243,245,244,245,215,215,245,216,246,247,248,246,248,249,248,247,250,250,247,251,250,251,252,252,251,253,252,253,254,252,254,255,255,254,256,255,256,257,257,256,258,257,258,259,259,258,260,259,260,261,261,260,262,261,262,263,263,262,264,264,262,265,264,265,266,264,266,267,267,266,268,268,266,269,268,269,270,270,269,271,270,271,272,270,272,273,273,272,274,274,272,275,274,275,276,274,276,277,277,276,249,249,276,246,242,252,255,242,255,240,252,242,244,252,244,250,250,244,248,248,244,215,248,215,249,249,215,214,249,214,277,277,214,218,277,218,220,277,220,274,274,220,273,273,220,222,273,222,224,273,224,270,270,224,268,268,224,226,268,226,267,267,226,228,267,228,230,267,230,264,264,230,263,263,230,232,263,232,234,263,234,261,261,234,236,261,236,259,259,236,257,257,236,238,257,238,240,257,240,255,278,260,258,260,278,279,278,258,280,280,258,256,280,256,281,281,256,254,281,254,282,282,254,253,282,253,283,283,253,251,283,251,284,284,251,247,284,247,285,285,247,246,285,246,286,286,246,276,286,276,287,287,276,275,287,275,288,288,275,272,288,272,289,289,272,271,289,271,290,290,271,269,290,269,291,291,269,266,291,266,292,292,266,265,292,265,293,293,265,262,293,262,279,279,262,260,290,291,15,15,291,13,13,291,292,13,292,12,12,292,293,12,293,41,41,293,279,41,279,39,39,279,278,39,278,37,37,278,280,37,280,35,35,280,281,35,281,33,33,281,282,33,282,31,31,282,283,31,283,29,29,283,284,29,284,27,27,284,285,27,285,25,25,285,286,25,286,23,23,286,287,23,287,21,21,287,288,21,288,19,19,288,289,19,289,17,17,289,290,17,290,15,294,186,185,294,185,187,186,294,295,186,295,206,295,294,296,296,294,187,296,187,189,296,189,297,297,189,191,297,191,193,297,193,298,298,193,195,297,298,299,297,299,296,296,299,295,295,299,300,295,300,206,206,300,208,208,300,176,208,176,175,176,300,301,301,300,299,301,299,298,301,298,302,302,298,195,302,195,182,302,182,180,302,180,178,302,178,301,301,178,176,169,164,303,169,303,304,169,304,172,303,164,305,305,164,162,305,162,306,306,162,161,306,161,307,307,161,154,307,154,308,308,154,152,308,152,309,309,152,149,309,149,310,310,149,147,310,147,311,311,147,146,311,146,312,312,146,145,312,145,313,313,145,143,313,143,144,314,315,316,316,315,317,317,315,318,316,317,319,316,319,320,320,319,321,316,320,322,316,322,314,314,322,323,323,322,324,323,324,325,325,324,326,326,324,327,326,327,328,327,324,329,329,324,322,329,322,320,329,320,330,330,320,321,330,321,331,330,331,332,330,332,333,330,333,334,330,334,329,329,334,327,327,334,335,327,335,328,328,335,336,336,335,337,337,335,338,338,335,334,338,334,333,179,181,213,179,213,339,177,179,339,177,339,340,173,177,340,173,340,341,173,341,174,174,341,211,144,325,326,144,326,313,313,326,328,313,328,312,312,328,336,312,336,311,311,336,337,311,337,310,310,337,309,309,337,338,309,338,308,308,338,333,308,333,307,307,333,332,307,332,306,306,332,331,306,331,321,306,321,305,305,321,319,305,319,303,303,319,317,303,317,304,304,317,318,304,318,172,130,128,342,130,342,343,130,343,144,144,343,344,342,128,345,345,128,119,345,119,346,346,119,117,346,117,347,347,117,116,347,116,348,348,116,112,46,51,349,46,349,350,349,51,351,351,51,52,5,7,352,5,352,353,5,353,1,1,353,354,1,354,2,2,354,355,314,323,356,356,323,357,357,323,325,314,356,358,314,358,315,315,358,359,315,359,318,318,359,360,10,44,361,10,361,362,361,44,350,350,44,46,340,339,363,340,363,364,341,340,364,341,364,365,341,365,211,211,365,366,68,67,367,68,367,368,367,67,355,355,67,2,100,96,369,369,96,370,370,96,99,100,369,371,100,371,102,102,371,372,112,372,348,372,112,102,213,82,373,213,373,374,360,359,363,360,363,374,364,363,359,364,359,358,364,358,365,365,358,356,365,356,366,366,356,357,339,213,374,339,374,363,357,344,351,357,351,366,82,80,375,82,375,373,375,80,368,368,80,68,376,360,374,376,374,373,377,376,373,377,373,375,377,375,370,370,375,368,172,318,360,172,360,376,371,369,367,371,367,355,367,369,368,368,369,370,372,371,355,372,355,354,372,354,348,348,354,353,347,348,353,347,353,352,346,347,352,346,352,362,345,346,362,345,362,361,345,361,342,342,361,350,343,342,350,343,350,349,343,349,344,344,349,351,325,144,344,325,344,357,52,211,366,52,366,351,7,10,362,7,362,352,171,172,376,171,376,377,171,377,99,99,377,370,378,379,380,379,378,381,380,379,382,382,379,383,383,379,384,384,379,381,384,381,385,385,381,386,386,381,387,387,381,378,387,378,388,388,378,389,389,378,380,389,380,390,390,380,391,391,380,382,390,391,392,390,392,393,390,393,389,393,392,394,393,394,389,389,394,395,389,395,388,388,395,396,388,396,397,388,397,387,387,397,398,387,398,386,386,398,225,386,225,223,386,223,385,385,223,221,385,221,399,385,399,384,399,221,219,384,399,400,384,400,383,400,399,401,401,399,219,401,219,217,401,217,402,402,217,216,401,402,403,401,403,400,400,403,404,400,404,383,383,404,405,383,405,382,382,405,406,382,406,391,391,406,407,391,407,392,392,407,408,392,408,409,392,409,394,394,409,410,394,410,411,394,411,395,395,411,396,396,411,412,396,412,413,396,413,397,397,413,414,397,414,398,398,414,227,398,227,225,227,414,229,229,414,415,415,414,413,229,415,231,415,413,416,416,413,412,415,416,417,415,417,231,231,417,233,233,417,418,233,418,235,418,417,419,419,417,416,419,416,420,420,416,412,420,412,421,421,412,411,421,411,410,421,410,422,422,410,423,423,410,409,423,409,424,424,409,408,424,408,425,425,408,426,426,408,407,426,407,427,427,407,406,426,427,428,428,427,406,428,406,429,429,406,405,429,405,430,429,430,428,430,405,404,430,404,431,431,404,403,430,431,432,430,432,428,428,432,433,428,433,426,426,433,425,425,433,434,434,433,435,435,433,432,435,432,436,436,432,431,436,431,437,437,431,403,437,403,402,437,402,438,438,402,216,438,216,245,438,245,439,439,245,243,438,439,440,438,440,437,437,440,436,436,440,441,436,441,435,435,441,442,435,442,434,434,442,443,434,443,425,425,443,444,425,444,424,444,443,445,445,443,442,445,442,446,446,442,441,446,441,447,447,441,440,447,440,448,448,440,439,448,439,243,448,243,241,448,241,239,448,239,449,449,239,450,450,239,237,450,237,451,451,237,235,451,235,418,451,418,452,452,418,419,451,452,453,451,453,450,450,453,454,450,454,449,449,454,455,449,455,448,448,455,447,447,455,446,446,455,456,456,455,454,446,456,445,456,454,457,457,454,453,457,453,458,458,453,452,458,452,459,459,452,419,459,419,420,459,420,460,460,420,421,459,460,461,459,461,458,458,461,462,458,462,457,457,462,463,457,463,456,456,463,445,445,463,444,444,463,464,464,463,462,444,464,424,424,464,423,423,464,465,465,464,462,465,462,461,465,461,460,465,460,466,466,460,421,466,421,422,466,422,465,465,422,423]],e2=[[-1209,4796,451,-1215,4848,423,-1190,4811,447,-1237,4859,409,-1246,4844,426,-1232,4793,465,-1166,4724,517,-1192,4713,544,-1147,4757,501,-1233,4504,1648,-1264,4618,1678,-1200,4535,1647,-1232,4638,1676,-1248,4700,1694,-1274,4714,1700,-1285,4676,1708,-1284,4597,1696,-1252,4473,1667,-1171,4544,1671,-1201,4635,1721,-1159,4532,1701,-1208,4643,1695,-1236,4725,1710,-1226,4698,1725,-1241,4463,1696,-1277,4590,1721,-1285,4698,1729,-1252,4595,1740,-1264,4674,1739,-1212,4473,1719,-1247,4710,1739,-1266,4743,1723,-1111,4475,1630,-1022,4408,1614,-1046,4426,1580,-1094,4460,1663,-1145,4462,1601,-1082,4409,1546,-1194,4376,1615,-1095,4286,1585,-1176,4362,1648,-1118,4303,1550,-1143,4376,1677,-1059,4304,1619,-1031,4356,1628,-1110,4418,1680,-1179,4502,1719,-1221,4615,1738,-975,4256,1552,-878,4292,1553,-958,4313,1568,-875,4228,1509,-961,4368,1561,-885,4353,1530,-937,4363,1471,-990,4385,1527,-1023,4365,1490,-981,4358,1405,-1040,4307,1473,-1002,4303,1384,-1110,4357,1537,-1036,4251,1481,-968,4231,1381,-1178,4420,1598,-677,4308,1750,-777,4298,1636,-662,4263,1727,-762,4251,1613,-772,4357,1631,-673,4365,1746,-646,4397,1702,-740,4389,1588,-828,4377,1480,-706,4387,1541,-788,4375,1435,-615,4396,1655,-602,4355,1640,-692,4345,1527,-772,4332,1421,-699,4291,1540,-781,4276,1433,-607,4303,1653,-729,4254,1575,-633,4267,1688,-815,4237,1466,-1105,5212,742,-1104,5114,765,-1068,5129,767,-1140,5198,739,-1136,5266,713,-1154,5242,717,-1109,5265,707,-1077,5229,729,-1039,5146,753,-1042,5154,721,-1080,5239,698,-1117,5286,680,-1103,5239,673,-1126,5272,668,-1065,5153,695,-1095,5138,701,-1131,5224,678,-1156,5275,665,-1166,5248,685,-1154,5206,699,-1118,5121,723,-1174,5255,698,-1155,5288,682,-1037,4905,718,-1058,5020,713,-1001,4922,710,-1026,5036,705,-1084,5004,738,-1067,4889,747,-1088,4999,766,-1072,4885,778,-1121,5112,747,-1070,5004,785,-1053,4892,799,-1009,4910,801,-1031,5020,786,-999,5037,770,-972,4927,782,-1156,5197,722,-1106,4727,778,-1087,4799,784,-1119,4744,733,-1081,4807,752,-1066,4803,809,-1092,4711,835,-1034,4743,853,-1017,4821,813,-976,4840,794,-981,4757,825,-1048,4827,721,-1033,4793,692,-1084,4787,701,-1007,4845,714,-975,4930,741,-1001,5042,733,-992,4720,738,-1029,4738,669,-990,4784,751,-1035,4684,656,-1e3,4664,721,-971,4691,814,-981,4635,796,-1240,4875,436,-1217,4864,425,-1246,4882,406,-1218,4863,442,-1260,4869,420,-1253,4864,447,-1225,4845,488,-1248,4836,495,-1199,4843,472,-1163,4812,527,-1194,4810,557,-1219,4787,577,-1248,4812,484,-1214,4744,568,-1187,4829,455,-1147,4790,506,-1063,4642,658,-1112,4674,589,-1089,4715,577,-1142,4662,614,-1097,4632,675,-1104,4791,607,-1087,4760,584,-1140,4786,637,-1169,4753,656,-1165,4700,642,-1121,4674,704,-978,4849,750,-1062,4587,791,-1098,4658,751,-1072,4615,724,-1091,4630,816,-1018,4594,787,-1033,4623,715,-973,4577,903,-1002,4448,1037,-1015,4535,898,-958,4492,1032,-1062,4526,907,-1051,4438,1054,-962,4634,919,-984,4674,938,-968,4590,1063,-947,4550,1043,-1023,4583,1089,-1088,4628,958,-1072,4542,1102,-1039,4668,955,-1091,4569,934,-1078,4482,1084,-908,4440,1174,-928,4483,1192,-879,4394,1302,-861,4350,1288,-919,4382,1174,-871,4292,1296,-925,4394,1344,-1025,4439,1253,-979,4478,1227,-1007,4331,1217,-1031,4377,1243,-909,4251,1324,-961,4339,1191,-868,4226,1399,-831,4266,1367,-928,4212,1449,-839,4368,1369,-822,4324,1356,-883,4369,1413,-1008,4235,1515,-647,4233,2630,-594,4210,2557,-631,4268,2626,-614,4172,2559,-681,4349,2693,-700,4320,2697,-632,4301,2602,-674,4372,2668,-592,4249,2533,-456,4263,2406,-543,4258,2449,-455,4233,2444,-532,4235,2486,-613,4263,2499,-568,4252,2415,-643,4252,2472,-478,4264,2368,-615,4169,2423,-541,4150,2406,-599,4147,2462,-547,4179,2367,-646,4162,2528,-669,4178,2491,-570,4152,2499,-514,4149,2445,-517,4227,2355,-598,4214,2407,-665,4216,2470,-544,4191,2505,-480,4186,2457,-405,4802,1719,-405,4670,1724,-370,4671,1736,-437,4804,1711,-461,4892,1703,-447,4916,1706,-417,4896,1701,-374,4810,1712,-331,4673,1731,-449,4813,1686,-390,4669,1665,-410,4668,1692,-440,4827,1662,-469,4919,1670,-484,4936,1687,-312,4679,1713,-364,4828,1694,-428,4942,1684,-376,4842,1674,-425,4927,1673,-317,4682,1690,-472,4979,1684,-464,4963,1665,-310,4425,1785,-324,4542,1765,-337,4440,1813,-299,4537,1739,-300,4538,1707,-310,4423,1748,-349,4437,1723,-337,4543,1685,-351,4676,1669,-382,4551,1685,-396,4459,1720,-382,4465,1812,-368,4554,1770,-419,4483,1789,-404,4563,1754,-408,4839,1661,-376,4363,1968,-329,4363,1866,-355,4392,1878,-344,4322,1963,-329,4346,1833,-347,4274,1947,-390,4289,1867,-366,4354,1794,-411,4379,1769,-446,4307,1803,-462,4366,1782,-435,4410,1780,-422,4477,1750,-432,4429,1812,-465,4398,1816,-407,4560,1717,-418,4191,2002,-486,4254,1958,-456,4220,1934,-451,4224,2025,-536,4278,1895,-511,4240,1870,-494,4309,1964,-540,4333,1898,-462,4280,2033,-431,4329,2012,-463,4354,1936,-510,4373,1863,-421,4390,1892,-397,4419,1852,-422,4238,1908,-382,4211,1980,-479,4253,1839,-525,4303,1740,-550,4264,1771,-580,4257,1807,-522,4355,1730,-537,4393,1745,-598,4355,1830,-570,4389,1790,-598,4299,1831,-403,4262,2177,-447,4246,2111,-438,4216,2185,-415,4294,2098,-370,4310,2075,-355,4272,2161,-326,4231,2143,-342,4271,2056,-337,4212,2048,-311,4147,2134,-362,4162,2059,-348,4098,2128,-400,4145,2079,-390,4081,2168,-768,4432,2735,-803,4415,2743,-845,4489,2749,-856,4463,2750,-793,4474,2722,-737,4440,2708,-812,4381,2680,-722,4300,2668,-818,4393,2717,-736,4299,2631,-890,4467,2740,-856,4437,2706,-787,4395,2658,-757,4418,2655,-713,4359,2611,-731,4326,2611,-841,4454,2694,-799,4453,2683,-865,4491,2730,-796,4477,2703,-386,4256,2325,-383,4228,2280,-436,4228,2316,-326,4246,2280,-478,4185,2328,-429,4190,2293,-277,4173,2326,-297,4226,2296,-361,4246,2356,-365,4213,2388,-384,4106,2345,-401,4169,2401,-445,4139,2393,-330,4132,2363,-737,4434,2676,-690,4375,2636,-699,4260,2543,-683,4295,2543,-699,4226,2564,-655,4310,2569,-675,4218,2601,-476,4150,2361,-426,4148,2315,-274,4157,2232,-298,4218,2224,-328,4251,2227,-417,4144,2252,-391,4082,2264,-427,4153,2179,-424,4199,2245,-382,4240,2236,-376,4015,2290,-350,3941,2251,-365,3946,2323,-366,4009,2215,-352,4038,2356,-340,3965,2386,-271,3993,2401,-293,4069,2371,-241,4090,2337,-210,4011,2367,-325,4028,2174,-237,3978,2212,-297,3955,2208,-275,4058,2182,-203,4002,2285,-241,4082,2255,-435,4185,2101],[0,1,2,1,0,3,4,0,5,0,4,3,5,6,7,6,5,0,6,0,8,8,0,2,9,10,11,11,10,12,10,13,12,13,10,14,15,10,16,10,15,14,9,16,10,16,9,17,18,19,20,19,18,21,21,22,23,21,23,19,13,21,12,21,13,22,21,18,11,21,11,12,24,25,17,17,25,16,25,26,15,25,15,16,25,27,28,25,28,26,24,27,25,27,24,29,26,30,31,30,26,28,14,26,31,26,14,15,14,22,13,22,14,31,30,22,31,22,30,23,32,33,34,33,32,35,18,35,32,35,18,20,36,18,32,18,36,11,32,34,37,32,37,36,38,39,40,39,38,41,40,17,38,17,40,24,24,40,29,29,40,42,42,39,43,39,42,40,42,44,45,44,42,43,29,45,46,45,29,42,46,35,20,35,46,45,45,33,35,33,45,44,46,27,29,27,46,47,47,30,28,47,28,27,30,47,23,23,47,19,47,20,19,20,47,46,48,49,50,49,48,51,50,44,43,50,43,48,44,52,33,52,44,50,53,50,49,50,53,52,54,52,53,52,54,55,34,52,55,52,34,33,55,56,37,55,37,34,56,54,57,54,56,55,58,57,59,57,58,56,56,60,37,60,56,58,58,41,60,41,58,61,61,59,62,59,61,58,63,36,37,63,37,60,36,9,11,9,36,63,63,17,9,17,63,38,60,38,63,38,60,41,64,65,66,66,65,67,65,49,51,65,51,67,49,68,53,68,49,65,69,65,64,65,69,68,68,70,71,70,68,69,71,72,53,71,53,68,72,73,74,73,72,71,71,75,73,75,71,70,73,76,77,76,73,75,77,78,74,77,74,73,77,79,80,77,80,78,79,76,81,76,79,77,82,81,83,81,82,79,84,79,82,79,84,80,67,84,82,84,67,51,67,83,66,83,67,82,85,86,87,86,85,88,85,89,90,85,90,88,89,85,91,91,85,92,85,93,92,93,85,87,94,92,93,92,94,95,95,96,91,95,91,92,97,96,95,96,97,98,95,94,99,95,99,97,100,101,99,99,101,97,101,98,97,98,101,102,101,103,102,103,101,104,100,104,101,104,100,105,106,89,107,89,106,90,107,103,106,103,107,102,107,96,98,107,98,102,96,89,91,89,96,107,108,109,110,110,109,111,111,100,99,100,111,109,105,109,112,109,105,100,108,112,109,112,108,113,114,113,115,113,114,112,116,112,114,112,116,105,116,114,86,86,114,117,114,115,118,114,118,117,119,117,118,117,119,120,86,120,87,120,86,117,87,121,93,121,87,120,120,119,122,120,122,121,116,123,105,105,123,104,106,104,123,104,106,103,123,88,90,123,90,106,88,116,86,116,88,123,124,125,126,126,125,127,127,115,113,115,127,125,128,115,125,115,128,118,124,128,125,128,124,129,130,128,129,128,130,131,131,118,128,118,131,119,132,119,131,119,132,122,131,130,133,131,133,132,134,135,136,135,134,137,108,137,134,137,108,110,113,134,127,134,113,108,136,127,134,127,136,126,138,121,122,121,138,139,139,93,121,93,139,94,99,139,111,139,99,94,138,111,139,111,138,110,140,141,135,140,135,142,140,143,141,143,140,144,144,145,146,145,144,140,133,140,142,140,133,145,147,148,149,148,147,150,151,147,149,147,151,152,3,151,149,151,3,4,148,3,149,3,148,1,153,147,152,153,152,154,153,155,150,153,150,147,153,156,155,156,153,157,157,154,158,154,157,153,159,151,4,159,4,5,151,159,152,152,159,154,159,158,154,158,159,160,5,160,159,160,5,7,161,150,155,150,161,148,161,1,148,1,161,2,162,2,161,2,162,8,155,162,161,162,155,156,143,163,164,143,164,165,165,6,8,6,165,164,164,166,7,164,7,6,164,163,167,164,167,166,168,141,169,141,168,135,169,162,156,169,156,168,169,8,162,8,169,165,165,141,143,141,165,169,170,126,136,126,170,171,158,170,157,170,158,171,157,168,156,168,157,170,168,136,135,136,168,170,167,172,166,172,167,173,160,166,172,166,160,7,160,171,158,171,160,172,171,173,126,173,171,172,142,132,133,132,142,174,174,122,132,122,174,138,110,174,137,174,110,138,137,142,135,142,137,174,175,176,177,176,175,178,173,177,176,177,173,167,176,126,173,126,176,124,176,129,124,129,176,178,146,179,180,146,180,144,163,144,180,144,163,143,177,163,180,163,177,167,180,175,177,175,180,179,181,182,183,182,181,184,179,181,183,181,179,146,183,175,179,175,183,185,185,182,186,182,185,183,187,188,189,187,189,190,145,188,187,188,145,133,187,146,145,146,187,181,190,181,187,181,190,184,191,192,193,192,191,194,192,130,129,130,192,194,188,130,194,130,188,133,194,189,188,189,194,191,186,195,185,195,186,196,178,185,195,185,178,175,178,192,129,192,178,195,195,193,192,193,195,196,197,198,199,197,199,200,190,198,197,198,190,189,197,184,190,184,197,201,200,201,197,201,200,202,203,204,57,204,203,205,193,205,191,205,193,204,198,191,205,191,198,189,205,203,199,205,199,198,206,59,207,59,206,62,207,196,186,207,186,206,196,204,193,204,196,207,207,57,204,57,207,59,208,209,202,202,209,201,201,182,184,182,201,209,182,209,186,186,209,206,206,208,62,208,206,209,210,80,84,80,210,211,208,211,210,211,208,202,210,212,62,210,62,208,210,51,212,51,210,84,213,78,214,78,213,74,200,213,214,213,200,199,200,214,202,202,214,211,211,78,80,78,211,214,54,72,215,72,54,53,215,203,57,215,57,54,203,213,199,213,203,215,215,74,213,74,215,72,61,212,216,212,61,62,216,39,41,216,41,61,216,43,39,43,216,48,48,212,51,212,48,216,217,218,219,218,217,220,219,221,222,219,222,217,221,223,224,223,221,219,219,225,223,225,219,218,226,227,228,228,227,229,230,229,227,229,230,225,231,230,227,230,231,232,227,226,233,227,233,231,234,235,236,235,234,237,236,238,239,236,239,234,238,240,220,240,238,236,236,241,240,241,236,235,231,242,243,242,231,233,243,244,232,243,232,231,244,234,239,234,244,243,243,237,234,237,243,242,245,225,218,225,245,229,246,229,245,229,246,228,245,241,246,241,245,240,245,218,220,245,220,240,247,248,249,248,247,250,247,251,250,251,247,252,252,247,253,253,247,254,249,254,247,254,249,255,256,257,258,257,256,259,256,260,259,260,256,261,251,256,250,256,251,261,258,250,256,250,258,248,254,262,263,262,254,255,263,264,253,263,253,254,263,265,266,263,266,264,263,262,267,263,267,265,264,252,253,252,264,268,261,252,268,252,261,251,261,269,260,269,261,268,264,269,268,269,264,266,270,271,272,271,270,273,273,255,271,255,273,262,274,262,273,262,274,267,273,270,275,273,275,274,276,274,275,274,276,277,277,267,274,267,277,278,279,278,277,278,279,257,277,280,279,280,277,276,281,282,283,283,282,284,284,249,248,249,284,282,255,282,271,282,255,249,281,271,282,271,281,272,278,265,267,265,278,285,285,269,266,285,266,265,285,260,269,260,285,259,285,278,257,285,257,259,286,287,288,287,286,289,287,270,272,287,272,288,270,290,275,290,270,287,291,287,289,287,291,290,292,290,291,290,292,293,293,276,275,293,275,290,294,276,293,276,294,280,293,295,294,295,293,292,294,296,297,296,294,295,280,294,297,280,297,298,297,299,283,297,283,298,297,300,299,300,297,296,298,279,280,279,298,301,258,279,301,279,258,257,301,284,248,301,248,258,284,298,283,298,284,301,302,303,304,303,302,305,306,304,303,304,306,307,306,308,309,308,306,303,303,310,308,310,303,305,308,311,312,311,308,310,312,313,309,312,309,308,313,314,300,314,313,312,312,286,314,286,312,311,299,314,315,314,299,300,299,281,283,281,299,315,315,272,281,272,315,288,314,288,315,288,314,286,316,291,317,291,316,292,318,292,316,292,318,295,304,318,316,318,304,307,304,317,302,317,304,316,318,319,295,319,318,320,83,319,320,319,83,81,320,321,66,320,66,83,320,318,307,320,307,321,322,300,296,300,322,323,322,76,75,322,75,323,76,319,81,319,76,322,319,296,295,296,319,322,324,313,325,313,324,309,325,70,69,325,69,324,70,323,75,323,70,325,325,300,323,300,325,313,326,321,307,326,307,306,321,64,66,64,321,326,64,324,69,324,64,326,309,326,306,326,309,324,327,328,329,328,327,330,330,311,310,330,310,328,311,331,286,331,311,330,330,327,332,330,332,331,331,333,334,333,331,332,289,331,334,331,289,286,334,291,289,291,334,335,335,333,336,333,335,334,337,335,336,337,336,338,317,335,337,335,317,291,317,337,302,302,337,339,339,338,340,338,339,337,341,222,221,222,341,342,343,342,341,342,343,344,343,341,345,345,341,346,346,221,224,221,346,341,347,348,349,348,347,350,349,351,352,349,352,347,351,349,344,344,349,342,342,348,222,348,342,349,353,354,355,353,355,356,353,357,358,353,358,354,353,352,357,352,353,347,356,347,353,347,356,350,359,351,344,359,344,343,357,351,359,351,357,352,357,360,358,360,357,359,360,343,345,343,360,359,361,362,363,362,361,364,363,242,233,363,233,361,242,365,237,365,242,363,363,366,365,366,363,362,367,368,369,367,369,370,369,226,228,369,228,370,361,226,369,226,361,233,369,368,364,369,364,361,371,372,373,372,371,374,246,373,372,373,246,241,372,228,246,228,372,370,370,374,367,374,370,372,375,224,376,224,375,346,346,360,345,360,346,375,375,354,358,375,358,360,354,376,355,376,354,375,244,377,232,232,377,378,356,378,377,378,356,355,377,350,356,350,377,379,379,244,239,244,379,377,380,225,230,225,380,223,376,223,380,223,376,224,376,380,355,355,380,378,378,230,232,230,378,380,379,238,381,238,379,239,381,348,350,381,350,379,348,217,222,217,348,381,381,238,220,381,220,217,382,366,383,366,382,365,382,235,237,382,237,365,382,241,235,241,382,373,373,383,371,383,373,382,384,368,367,368,384,385,368,385,364,364,385,386,385,333,332,385,332,386,385,384,336,385,336,333,387,340,388,340,387,389,389,390,329,390,389,387,387,383,366,387,366,390,383,388,371,388,383,387,391,362,364,391,364,386,362,390,366,390,362,391,327,390,391,390,327,329,391,386,332,391,332,327,392,393,394,393,392,395,388,395,392,395,388,340,396,388,392,388,396,371,396,394,397,394,396,392,398,396,397,396,398,399,374,396,399,396,374,371,374,400,367,400,374,399,399,398,401,399,401,400,402,403,404,403,402,405,405,338,336,338,405,402,402,340,338,340,402,395,404,395,402,395,404,393,406,400,401,400,406,407,407,367,400,367,407,384,405,384,407,384,405,336,407,406,403,407,403,405,339,389,408,389,339,340,305,339,408,339,305,302,305,328,310,328,305,408,408,329,328,329,408,389]],n2=[[-1071,4177,4204,-956,4141,4199,-1035,4179,4254,-991,4135,4142,-1098,4210,4167,-1017,4170,4096,-908,4130,4084,-927,4163,4026,-880,4142,4149,-1009,4230,4280,-924,4267,4224,-1004,4291,4280,-930,4200,4227,-856,4209,4179,-849,4282,4168,-953,4300,4186,-992,4292,4137,-1075,4316,4217,-1035,4321,4255,-868,4315,4111,-897,4302,4049,-1097,4268,4179,-1015,4235,4100,-920,4236,4017,-1240,4459,4310,-1182,4365,4251,-1227,4403,4295,-1184,4319,4243,-1208,4457,4314,-1161,4402,4279,-1128,4404,4310,-1206,4480,4345,-1174,4439,4352,-1104,4377,4332,-1200,4434,4364,-1110,4329,4333,-1195,4383,4340,-1134,4291,4313,-1233,4413,4329,-1245,4479,4352,-790,4149,4108,-804,4125,4031,-809,4156,3956,-682,4116,3982,-672,4144,3890,-682,4150,4073,-772,4229,4137,-761,4311,4115,-670,4244,4101,-656,4337,4068,-796,4238,3933,-779,4318,3962,-657,4236,3857,-645,4330,3886,-1163,4291,4274,-646,4364,3976,-514,4368,3927,-507,4328,3828,-527,4341,4030,-375,4363,3886,-388,4334,3996,-366,4319,3779,-549,4136,4040,-542,4097,3940,-528,4125,3837,-394,4072,3902,-381,4101,3791,-402,4114,4009,-765,4341,4040,-515,4224,3799,-370,4208,3748,-398,4227,4039,-541,4240,4069],[0,1,2,1,0,3,3,0,4,3,4,5,5,6,3,6,5,7,3,8,1,8,3,6,9,10,11,10,9,12,9,1,12,1,9,2,12,1,8,12,8,13,13,10,12,10,13,14,15,16,17,15,17,18,11,15,18,15,11,10,15,14,19,14,15,10,16,19,20,19,16,15,21,22,4,4,22,5,21,16,22,16,21,17,22,20,23,20,22,16,22,7,5,7,22,23,24,25,26,26,25,27,25,28,29,28,25,24,25,29,17,25,17,21,21,27,25,27,21,4,30,29,28,30,28,31,30,31,32,30,32,33,33,18,30,18,33,11,30,17,29,17,30,18,34,33,32,33,34,35,35,34,36,35,36,37,37,9,35,9,37,2,11,33,35,11,35,9,38,34,39,34,38,36,31,34,32,34,31,39,31,24,39,24,31,28,38,24,26,24,38,39,6,40,8,40,6,41,41,6,7,41,7,42,42,43,41,43,42,44,41,45,40,45,41,43,46,14,13,14,46,47,40,13,8,13,40,46,46,40,45,46,45,48,48,47,46,47,48,49,42,23,50,23,42,7,50,23,20,50,20,51,51,52,50,52,51,53,50,44,42,44,50,52,36,54,37,54,36,38,54,38,26,54,26,27,0,54,4,4,54,27,54,2,37,2,54,0,53,55,56,53,56,57,58,55,49,55,58,56,59,56,60,60,56,58,59,57,56,57,59,61,43,62,45,62,43,63,63,43,44,63,44,64,64,65,63,65,64,66,67,62,63,67,63,65,68,51,20,68,20,19,19,47,68,47,19,14,55,68,49,49,68,47,55,51,68,51,55,53,52,64,44,64,52,69,53,57,69,53,69,52,70,57,61,57,70,69,64,70,66,70,64,69,62,71,72,71,62,67,71,58,72,58,71,60,72,49,48,49,72,58,62,48,45,48,62,72]];function Jh(i,[t,e],n,s){let r=[];for(let a=0;a<t.length;a+=3)r.push(n(t[a]/1e3,t[a+1]/1e3,t[a+2]/1e3));for(let a=0;a<e.length;a+=3){let o=r[e[a]],l=r[e[a+1]],c=r[e[a+2]];i.tri(o,l,c,s(o,l,c))}}function i2(i,t,e,n,s,r){Jh(i,t2,(a,o,l)=>[t*(a-.169)*1.99,-1.76+o*3.08,l*2.25],(a,o,l)=>{let c=(a[1]+o[1]+l[1])/3+1.76;return c<.14?e:c<.19||c>.89&&c<.96?r:c<.42||c>.64&&c<.87?s:n}),i.part("cylinder",s,0,-.743,0,.27,.19,.274),i.part("cylinder",r,0,-.837,0,.271,.036,.275)}function s2(i,t,e,n,s,r){let a;for(let[o,l,c,h,f]of[[.012,.265,-.27,.51,n],[.097,.32,-.28,.63,n],[.135,.316,-.28,.63,r],[.245,.31,-.265,.61,s],[.345,.275,-.245,.48,s],[.428,.23,-.233,.254,s]]){let u=[];for(let d=0;d<8;d++){let p=Math.PI*d/4;u.push([t+l*Math.cos(p),o,e+(h+c+(h-c)*Math.sin(p))*.5])}for(let d=0;d<8;d++){let p=(d+1)%8;a?(i.tri(a[d],u[d],u[p],f),i.tri(a[d],u[p],a[p],f)):i.tri(u[d],u[p],[t,o,e],n)}a=u}}function Hl(i,t,e,n,s,r,a){Jh(i,e2,(o,l,c)=>[e+(c-2.25)*s*.78,n+(l-3.94)*s,t*(.035-o)*s],(o,l,c)=>o[1]+l[1]+c[1]>3*n+2.45*s?a:r)}function Gl(i,t,e,n,s,r,a){Jh(i,n2,(o,l,c)=>{let h=-o-.39;return s?[t*(.63+h*1.68),3.62+(l-4.07)*3.2+h,2.64+(c-3.91)*1.49-h*3.46]:[e+(c-3.91)*.91-h*.62,n+(l-4.07)*1.84+h*h*.54,t*(.39+h*1.54)]},o=>Math.abs(o[s?0:2])>1.48?a:r)}var ao={velshari:[16624754,3619440,16755540,5864703],lumen:[5470655,462391,16759875,5742591],stone:[13140320,3358818,16755283,5677055],myco:[6567824,592422,16734657,1765119],thal:[1204876,202027,4322047,13981167],skaari:[10996198,4608902,16757084,7462911],arb:[12098421,3360360,16762460,7331071],rem:[8541522,1976125,16731673,9684731],choir:[2571392,462124,16749625,3710975],arch:[8938586,1121596,16757049,5950207]};for(let i in ao)ao[i]=ao[i].map(t=>new Et(t));function r2(i,t,e,n,s,r,a){let[o,l,c,h]=ao[i];e.fog.color.lerp(o,t*.86).multiplyScalar(1-.56*a*t),e.fog.density+=(.00385-e.fog.density)*t,n.color.lerp(h,.47*t),n.intensity*=1-.52*t,s.color.lerp(c,.51*t),s.intensity*=1-.27*t,r.zenith.value.lerp(l.clone().convertLinearToSRGB(),t),r.veil.value+=(.86-r.veil.value)*t}function o2(i,t){let e=i.material,n=e.onBeforeCompile;e.flatShading=!1,e.customProgramCacheKey=()=>"emissary-21",e.onBeforeCompile=s=>{n(s),s.uniforms.sunEdge={value:ao[t][2]},s.uniforms.skyEdge={value:ao[t][3]},s.vertexShader=`varying vec3 shellPoint;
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
  `)}}function a2(i,t,e,n,s){let[,,r,a]=ao[t.alien],o=5+t.id%6,l=(c,h)=>{let f=e+h*Math.cos(c),u=n+h*Math.sin(c);return[f,s(f,u)+.16,u]};for(let c=0;c<o*8;c++){let h=Math.PI*2*c/(o*8),f=Math.PI*2*(c+1)/(o*8),u=(d,p,g)=>{i.tri(l(h,d),l(f,d),l(h,d+p),g),i.tri(l(f,d),l(f,d+p),l(h,d+p),g)};u(4.24,.046,r),u(4.55,.033,a),c%4===0&&i.tri(l(h,4.1),l(f,4.1),l((h+f)/2,c%8===0?3.31:3.81),c%8===0?a:r)}}var{sin:je,cos:cn,PI:$h}=Math,Yi=2*$h,Es="#161431",la="#334563",ps="#fff1c1",Zi="#edac39",As="#ffe890",hi="#4feafe",Wl="#fe4654";var Ji=[-1,1];function Xl(i,t,e,n="balanced"){let s=new i,r=new jt,a=e.alien,o=n==="lite",l=n==="ultra",c=o?4:l?8:5,h=t*2.4,f=[];function u(T=0,L=0,I=0){for(;f.length<s.p.length;)f.push(T,L,I)}let d=(T,L,I,D,V,N=V,k=V)=>s.part("ball",T,L,I,D,V,N,k),p=(T,L,I,D,V,N=V,k=V)=>s.part(o?"ball":"round",T,L,I,D,V,N,k);function g(T,L,I,D,V=D,N=c){let k=new st(...L),C=new st(...I).sub(k).normalize(),O=new st().crossVectors(C,Math.abs(C.y)>.88?new st(1,0,0):new st(0,1,0)).normalize(),z=new st().crossVectors(C,O),U=(W,Y,J)=>W.map(($,B)=>$+J*(O.getComponent(B)*cn(Y)+z.getComponent(B)*je(Y))),R=U(L,0,D),H=U(I,0,V);for(let W=1;W<=N;W++){let Y=U(L,W*Yi/N,D),J=U(I,W*Yi/N,V);s.tri(R,H,Y,T),s.tri(H,J,Y,T),R=Y,H=J}}function _(T,L,I,D=I,V=4){for(let N=1;N<L.length;N++){let k=(D-I)/(L.length-1);g(T,L[N-1],L[N],I+(N-1)*k,I+N*k,V)}}function m(T,L,I=.04,D=o?14:24){for(let V=0;V<D;V++){let N=V*Yi/D,k=(V+1)*Yi/D;s.tri(L(N,-I),L(N,I),L(k,I),T),s.tri(L(N,-I),L(k,I),L(k,-I),T)}}function A(T,L,I,D){d(Es,T,L,I,D,D*1.26,D),d("#ffb243",T*1.055,L,I+D*.36,D*.82,D*.94,D*.84),d(Es,T*1.09,L,I+D,.38*D,.81*D,.36*D),d(ps,T*1.11,L+.39*D,I+1.19*D,.24*D),u(3,L,.18)}let v=[];function x(T,L,I=c+2,D=!1){let V,N=new st(1,0,0),k=L.map(([C,O,z])=>new st(C,O,z));for(let C=0;C<L.length;C++){let[O,z,U,R,H=R,W=T]=L[C],Y=D?new st(0,1,0):k[Math.min(L.length-1,C+1)].clone().sub(k[Math.max(0,C-1)]).normalize();N.addScaledVector(Y,-N.dot(Y)),N.lengthSq()<.001&&N.set(0,0,1).cross(Y),N.normalize();let J=new st().crossVectors(Y,N),$=L[Math.max(0,C-1)],B=L[Math.min(L.length-1,C+1)],X=k[Math.max(0,C-1)].distanceTo(k[Math.min(L.length-1,C+1)])||1,Q=(B[3]-$[3])/X,j=[];for(let G=0;G<I;G++){let nt=Yi*G/I,lt=cn(nt),ot=je(nt),tt=k[C].clone().addScaledVector(N,lt*R).addScaledVector(J,ot*H),it=N.clone().multiplyScalar(lt).addScaledVector(J,ot*R/Math.max(H,.001)).addScaledVector(Y,-Q).normalize();j.push({p:tt.toArray(),normal:it})}if(V){let lt=function(ot,tt,it){s.tri(ot.p,tt.p,it.p,W);for(let{normal:ft}of[ot,tt,it])nt.push(ft.x,ft.y,ft.z)},G=s.p.length,nt=[];for(let ot=0;ot<I;ot++){let tt=(ot+1)%I;L[C-1][3]&&lt(V[ot],V[tt],j[ot]),R&&lt(V[tt],j[tt],j[ot])}v.push([G,nt])}V=j}}function b(T,L,I,D,V,N=0,k=Zi){let C=(R,H)=>L.map((W,Y)=>W+(I[Y]-W)*R+(Y===1?V*4*R*(1-R):0)+(Y===N?H*D:0)),O=L,z=L,U=L;for(let R=1;R<=4;R++){let H=R/4,W=je(H*$h),Y=C(H,W),J=C(H,0),$=C(H,-W);J[2]+=.042*W,R>1&&(s.tri(O,z,J,T),s.tri(z,U,J,k)),R<4&&(s.tri(O,J,Y,T),s.tri(J,U,$,k)),O=Y,z=J,U=$}}let y=0;if(a==="velshari"||a==="skaari"){let T=a==="velshari",L=T?["#4b348d","#584698","#403887"][t%3]:["#283858","#34435c","#253053"][t%3],I=T?"#301559":"#151222",D=T?"#b495fc":"#c68644",V=["#f4432f","#fc5b1a","#b92443"][t%3],N=o?7:l?14:10;x(L,[[0,2.89,-1.96,0],[0,2.93,-1.62,.49,.41],[0,2.99,-.97,.68,.57],[0,3,0,.75,.64],[0,3,.88,.65,.52],[0,3.04,1.41,.43,.38],[0,3.08,1.63,0]],N);let k=T?2.08:2.29;x(T?L:"#b84c24",[[0,2.99,.81,.59],[0,3.43,1.44,.433],[0,3.75,1.664,.346],[0,4.06,1.671,.308],[0,4.52,1.426,.271],[0,4.92,1.341,.262],[0,5.316,1.529,.26],[0,5.56,k-.21,.292],[0,5.7,k,.34]],N);for(let C=0;C<7;C++){let O=3.55+C*.286,z=[1.94,2.014,1.937,1.778,1.633,1.632,1.77][C];x(T?Zi:D,[[0,O+.01,z-.18,.213,.14],[0,O,z,.187,.081],[0,O+.076,z+.045,.133,.046],[0,O+.14,z+.037,0]],5)}x(L,[[0,5.65,k-.58,0],[0,5.73,k-.34,.37,.34],[0,5.76,k,.473,.44],[0,5.72,k+.36,.38,.34],[0,5.61,k+.63,.18,.21],[0,5.58,k+.72,0]],N),x("#b58253",[[0,5.71,k+.29,.36,.23],[0,5.64,k+.63,.31,.212],[0,5.54,k+1.02,.221,.153],[0,5.45,k+1.34,.112,.103],[0,5.35,k+1.41,.068,.096,I],[0,5.14,k+1.45,0,0,I]],8),x(T?I:"#502526",[[0,5.51,k+.28,.32,.16],[0,5.42,k+.65,.3,.105],[0,5.365,k+1.08,.218,.085],[0,5.39,k+1.39,0]],6);for(let C=0;C<6;C++){let O=(T?-.52:.09)+C*(T?.255:.184),z=[(C%2-.5)*.54,5.82+1.73*je(O),k-.24-1.92*cn(O)];b(V,[0,5.81,k-.23],z,.125,.066,1,T?Zi:"#8c2617"),b(Zi,[0,5.91,k-.23],z,.095,.04,0,V)}if(T)d(Zi,0,3.08,1.6,.3,.41,.17),u(),d(hi,0,3.08,1.69,.23,.321,.16),u(0,0,1.25);else{x(L,[[0,2.98,-1,.59],[0,3.09,-2.03,.43],[0,3.18,-3.61,.235],[0,3.24,-4.47,.088]],8);for(let C=0;C<13;C++){let O=1.01-C*.39,z=1.15-C*.053;b(D,[0,3.28,O],[0,3.41+z,O-.45],.128,.09,1,I),C>3&&g(I,[0,3.02+C*.018,O],[0,3.03+C*.018,O-.084],.585-(C-4)*.051)}}u();for(let C of Ji){A(C*.414,5.86,k+.12,.142);for(let z=0;z<4;z++)b(T?"#3264aa":I,[C*.48,5.85,k],[C*.54,5.9-z*.214,k-.87+.097*z],.066,.02,1,T?hi:D);for(let z=0;z<(T?7:17);z++){let U=z/(T?7:17),R=1.34-U*(T?1.6:4.3),H=T?4.37-.85*U:5.73-3.4*U;b(T?"#9e2642":z%2?"#5b3b37":"#cc9063",[C*(.19+.29*U),3.28,R],[C*(.41+.27*U),H,R-1.26],.161,.23,1,z%2?I:D),T||(b(la,[C*.45,3.43,R],[C*(.98-.46*U),H-.8,R-1.68],.214,.213,1,z%3?I:"#b88057"),b("#4279a7",[C*.65,3.32,R],[C*(1.16-.51*U),H-1.42,R-2.11],.198,.12,1,z%2?I:"#75423a"))}if(T&&p("#5f317b",C*.58,3.46,1.14,.281,.283,.324),_(I,[[C*.44,5.99,k-.08],[C*.51,6.04,k+.23],[C*.46,5.98,k+.42]],.056,.025),!T){for(let z=0;z<4;z++)g(ps,[C*(.32-.023*z),5.49,k+.45+.126*z],[C*(.31-.023*z),5.32,k+.5+.126*z],.061,0,3);p(la,C*.67,3.37,.67,.34,.46,.46),d("#778bb4",C*.81,3.48,.64,.25,.37,.38),_(I,[[C*.14,3.51,-.51],[C*.77,3.22,-.51],[C*.7,2.73,-.51],[C*.23,2.39,-.51]],.09);for(let z=0;z<3;z++)m(Zi,(U,R)=>[C*.784,3.13+(.094+R)*je(U),-.74-z*.245+(.094+R)*cn(U)],.033,10)}if(_(T?Zi:I,[[0,3,1.58],[C*.58,3.55,1],[C*.68,3.35,.55],[C*.77,3.01,.44],[C*.6,2.61,.6],[0,2.41,.84]],T?.046:.093),u(),T)for(let z=0;z<(o?8:19);z++)d([hi,"#f682ce",As][z%3],C*(.764-.016*(z%7-2)**2),3+.24*je(z*7),.54-z%7*.286,.051+.025*je(z+1));u(0,0,.73);for(let z of T?[-1,1]:[-1]){let U=T?z*1.12:-.27,R=[C*.66,.148,U-.14];x(L,[[C*.48,2.96,U,T?.292:.428],[C*.58,2.63,U+.064,T?.339:.485],[C*.62,2.24,U+.29,T?.22:.364],[C*.67,1.81,U+.36,T?.158:.216],[C*.69,1.39,U+.11,.142,.14,I],[C*.7,1.02,U-.21,.1],[C*.69,.79,U-.29,.108],[...R,.095]],c+1);for(let H=0;H<5;H++){let W=H*.139;b(T?"#50357d":"#275983",[C*(T?.819:.93),2.948-W,U+W*.4],[C*(T?.85:1.04),2.681-W,U-.722+W*.557],.119,.082,1,H%2?I:D)}d(I,...R,.131,.135,.218);for(let H=-1;H<=1;H++)x(T?I:ps,[[...R,.094],[R[0]+H*.16,.133,U+.105,.068],[R[0]+H*.293,.051,U+.39,0]],4);T||x(Es,[[...R,.083],[C*.49,.32,U-.04,.131],[C*.48,.49,U+.124,.09],[C*.5,.41,U+.31,0]],5),u(C*z,2.66)}let O=[C*1.09,2.62+C*(T?.1:.266),2.53];x(L,[[C*.45,3.38,1.31,.251],[C*.72,3.11,1.61,.169],[C*1.04,2.98,1.78,.19],[...O,.082]],6);for(let z=0;z<5;z++){let U=z*.185;b(T?"#345594":"#30638c",[C*1.166,2.96-.236*U,1.79+U],[C*1.309,2.79-.323*U,.946+U*1.64],.146,.069,1,z%2?I:D)}for(let z=-1;z<=1;z++){let U=O[0]+z*.164,R=O[1]+z*.128;x("#29172a",[[...O,.084],[U,R-.15,2.69,.081],[U,R-.43,2.76,.06],[U,R-.6,2.66,.046],[U,R-.54,2.42,0]],5)}u(T?C*2:0,3.6)}for(let C=-2;C<=2;C++){let O=[0,2.97,T?-1.54:-4.21],z=[C*.472,T?1.38+.48*C:1.81+C*.234,(T?-4.73:-5.85)+C*C*.194],U=T?["#382746","#a03959","#504688","#447dbc","#214b72"][C+2]:I;if(b(U,O,z,T?.158:.074,T?.469:.06,1,T?I:"#ab7252"),b(U,O,z,T?.19:.113,T?.469:.06,0,T?I:"#ab7252"),T){d(Zi,...z,.071,.098,.064);for(let R of Ji)d("#16b7b4",z[0]+R*.074,z[1],z[2],.063,.071,.067)}}u(7)}else if(a==="lumen"||a==="myco"){let T=a==="lumen",L=T?5:5.8,I=T?2.01:2.86,D=T?1.55:1.05,V=T?"#ffab2d":"#ff84b2",N=T?"#508ee1":"#7245ee",k=T?"#142e64":"#481267",C=T?"#6dbaff":"#ef72f8",O=(R,H,W)=>[H*cn(R),W,H*je(R)],z=o?12:l?24:18;y=T?.22:0;let U=[[0,L+D,C],[.31,L+.96*D,N],[.59,L+.81*D,N],[.83,L+.56*D,k],[.97,L+.27*D,k],[1,L,k],[.99,L-.064,C],[.76,L-.19,N],[.44,L-.45,V],[.21,L-.55,ps],[0,L-.63,V]];x(k,U.reverse().map(([R,H,W])=>[0,H,0,R*I,R*I,W]),z,!0),u(0,0,.28),m(C,(R,H)=>O(R,I+.018,L+H),.038,32),p(V,0,L-.51,0,.577,.36,.577),u(0,0,.92),T&&(x(V,[[0,L-.97,0,0],[0,L-.799,0,.565,.565,ps],[0,L-.599,0,1.083],[0,L-.326,0,1.552],[0,L-.14,0,1.764]],z,!0),u(0,0,1.04));for(let R=0;R<z;R++){let H=Yi*R/z,W=Yi/z;if(T){let J=($,B)=>O(H+B*W,1.037*I*je(.265+$*.412),L+1.036*D*cn(.265+$*.412));for(let $=0;$<3;$++){let B=.5*($%2);_("#c38b60",[J($,B),J($+.34,B),J($+1,B+.5)],.018,.017,3),g("#c38b60",J($+.34,B),J($+1,B-.5),.017,.017,3)}u(0,0,.31)}let Y=O(H,I*.59,L-(T?.61:.44));if(_(T?"#704023":"#271032",[[0,L-(T?.96:.71),0],O(H,.49,L-(T?.846:.68)),Y,O(H-.134,I,L-.04)],.092,.022,4),g(k,Y,O(H+.134,I,L-.04),.041,.026,4),u(),d(T?As:hi,...O(H,I*.85,L-.26),.069),d(ps,...Y,.061),u(0,0,1.12),T){let J=R%2===0,$=o?8:14,B=X=>O(H+(J?1:-1)*X*.39,1.45-X/$*.98+.22*je(X*.79),L-.22-X/$*(3.5+.65*cn(4*H)));if(o&&!J)continue;for(let X=0;X<$;X++)g(J?Zi:As,B(X),B(X+1),.022,.018,3),X%4===1&&d(As,...B(X),.047);d(ps,...B($),.074),u(6,H,.63)}else{let J=[O(H,1.69,.045),O(H,.81,.59),O(H+.31,.42,1.26),O(H+.7,.37,2.49),O(H+.71,.55,3.89),Y];x(R%3?k:"#752b72",J.map(($,B)=>[...$,[.04,.24,.19,.15,.114,.064][B]]),4),_("#391548",[J[4],O(H+.53,1.15,4.41),O(H+.44,2.29,5.63)],.085,.023,3),u();for(let $=0;$<4;$++)d($%2?hi:C,...O(H+.37,.45+.26*cn($*2),1.91+$*.92+je(H*3)),.058);u(0,0,.87)}}if(T){for(let R=0;R<3;R++)m(R===0?As:Zi,(H,W)=>O(H,1.14-R*.24+W,4.54-R*.24),.044);g(As,[0,4.52,0],[0,1.35,0],.046,.013);for(let R=0;R<5;R++)d(ps,0,4.19-R*.66,0,.126,.174,.126);u(0,0,.74)}else{x(k,[[0,0,0,1],[0,.81,0,.52],[0,2.76,0,.37],[0,4.34,0,.54],[0,5.4,0,1.13]],10);for(let R=0;R<6;R++){let H=R*Yi/6,W=1.11*cn(H),Y=1.11*je(H),J=.53+.7*(R%2);x(k,[[W,.03,Y,.134],[W,J,Y,.058],[W,J+.12,Y,.54,.54,N],[W,J+.25,Y,.396],[W,J+.354,Y,0]],7)}u(),m(C,(R,H)=>O(R,3.09+H,6.13+.39*cn(R)),.022,36),u(5,6.13,.69)}}else if(a==="stone"||a==="rem"){let k=function(z,U,R,H,W,Y,J){let $=(j,G,nt)=>[z+j*W*cn(H)+G*Y*je(H),U-j*W*je(H)+G*Y*cn(H),R+nt*J],B=$(0,.48,-1.1),X=$(0,.63,-.18),Q=$(0,0,1);for(let j of Ji){let G=$(j,.09,.33),nt=$(j*.92,.28,-.42),lt=$(j*.9,-.11,-.43);s.tri(Q,G,X,j===1?I:L),s.tri(G,nt,X,j===1?I:D),s.tri(X,nt,B,I),s.tri(G,nt,lt,L),s.tri(nt,lt,B,Es)}},T=a==="stone",L=T?"#403736":"#171529",I=T?"#846957":"#464456",D=T?"#c69866":"#838999",V=T?hi:Wl,N=T?2.08:3.92,C=T?1.51:1.14,O=T?1.04:.65;x(L,[[0,N,-2.15,0],[0,N,-1.39,C*.81,O*.68],[0,N,0,C,O],[0,N,1.04,C*.88,O*.85],[0,N,1.66,C*.48,O*.61],[0,N,1.82,0]],10);for(let z=-3;z<=3;z++){let U=z*.52,R=1-.047*z*z;for(let H=-4;H<=4;H++){if(!T&&H%2)continue;let W=H*.35+.106*(z%2);k(je(W)*C*R,N+cn(W)*R*O,z*.52,W,.36,.37,.54)}if(T){let H=N+O*R;g(I,[0,H,U],[0,H+.91-z*z*.053,U-.62],.26,0,5);for(let W of Ji)g(V,[W*.33,H,U],[W*.42,H+.41,U-.32],.096,0,4)}}u();for(let z of Ji)for(let U=-1;U<=1;U++){let R=[z*(T?1.59:2.84-.64*U*U),.075,U*(T?1.94:2.66)],H=[z*(T?1.44:1.98-.42*U*U),T?1.14:3.02,U*(T?1.45:1.96)],W=[z*.71,N-.27,U*.74],Y=[z*(T?1.37:1.49-.46*U*U),T?1.77:2.22,U*(T?1.32:1.58)],J=[z*(T?1.53:2.44-.55*U*U),T?.47:1.78,U*(T?1.64:2.31)];if(T){x(L,[[...W,.43],[...Y,.51],[...H,.352],[...J,.284],[...R,.338]],7);for(let[$,B,X]of[Y,H,J])k($+z*.29,B,X,z*1.22,.464,.346,.454);for(let $=-1;$<=1;$++)g(I,[R[0]+$*.178,.19,R[2]],[R[0]+$*.25,.046,R[2]+.53],.148,0,5)}else{g(L,W,Y,.233,.141),g(I,Y,H,.172,.119),x(la,[[...H,.1],[...H.map(($,B)=>$*.75+J[B]*.25),.224],[...J,.12],[...R,0]],6);for(let $ of[Y,H,J])d(L,...$,.18);for(let $ of[Y,H])d(Wl,$[0]+z*.156,$[1],$[2],.058,.08,.08)}u(z*(U?1:-1),T?1.98:2.28)}if(T){x(L,[[0,2.38,1.1,.81,.58],[0,2.17,1.94,.662,.562],[0,1.94,2.51,.47,.33],[0,1.73,2.95,.25,.18],[0,1.37,3.19,.095],[0,1.06,3.16,0]],8);for(let z=0;z<4;z++)k(0,2.84-z*.24,1.46+z*.437,0,.49-z*.074,.39,.44),g(I,[0,2.84-z*.24,1.46+z*.437],[0,3.56-z*.37,1.05+z*.43],.184,0);for(let z of Ji){x(L,[[z*.29,2,1.86,.319],[z*.41,1.67,2.42,.201],[z*.36,1.19,2.75,.114],[z*.31,.89,2.74,0]],6);for(let U=0;U<3;U++)k(z*(.69-.087*U),2.43-U*.137,1.54+U*.309,z,.26,.31,.343);d(Es,z*.486,2.07,2.39,.141,.126,.243),u(),d(hi,z*.564,2.117,2.47,.081,.068,.124),u(0,0,.87)}}else{_(la,[[0,N+.43,0],[0,5.15,0],[.48,5.39,-.14]],.043);for(let z of Ji)for(let U=0;U<3;U++){let R=z*(.784+U*.125),H=1.08-.51*U;d(la,R,N,H,.294),d(Wl,R+z*.16,N,H+.138,.131)}g(la,[0,N,1.18],[0,N,1.87],.634,.53,12),g(Es,[0,N,1.85],[0,N,1.89],.48,.48,12),m(D,(z,U)=>[(.486+U)*cn(z),N+(.486+U)*je(z),1.89],.03),p("#680620",0,N,1.79,.491,.491,.261),u(),p(Wl,0,N,1.98,.31,.31,.169),d(ps,0,N,2.13,.109),u(0,0,1.3)}}else if(a==="thal"){y=.16;let T=["#26285b","#343269","#263969"][t%3],L="#6c8ac9";x(T,[[0,4.44,-2.21,0],[0,4.52,-1.89,.84,.719],[0,4.48,-.81,1.26,1.124],[0,4.18,0,1.13,.99],[0,3.93,.92,.691,.623],[0,3.54,1.43,.42,.369],[0,3.34,1.79,0]],o?9:14);for(let I of Ji){for(let D=0;D<4;D++){let V=.179+D*.182;_(L,[[I*V,4.63-.378*V,1.13],[I*(V+.13),5.21-.543*V,.068],[I*(V+.24),5.58-.565*V,-.916],[I*(V+.059),5.22-.47*V,-1.84]],.041,.023,3),d(D%2?hi:"#f26eff",I*(V+.24),5.58-.565*V,-.916,.068)}u(0,0,.34),A(I*.549,4.03,1.207,.184),_(L,[[I*.18,3.95,1.539],[I*.664,4.19,1.23],[I*.945,4.26,.736]],.084,.044),u()}for(let I=0;I<8;I++){let D=I*Yi/8+.34,V=1.83-1.41*je(D),N=2.76+.54*cn(D*2),k=(U,R,H=0)=>[U*cn(D+H),R,U*je(D+H)],C=[[0,3.69,0],k(.86,3.44),k(1.63,3.05,.132),k(N,2.01+.71*V,.21),k(N+.69,V+.62,.33),k(N+.77,V+.22,.47),k(N+.48,V,.59),k(N+.05,V+.21,.71),k(N-.16,V+.52,.74)],O=C.map((U,R)=>[...U,[.46,.42,.349,.248,.172,.125,.096,.058,0][R]]),z=[O[0],O[1]];for(let U=1;U<O.length-1;U++)for(let R of[.23,.77])z.push(O[U].map((H,W)=>H*(1-R)+O[U+1][W]*R));z.push(O.at(-1)),x(T,z,c+1);for(let U=1;U<7;U++){let[R,H,W]=C[U],Y=.387-.048*U;d("#d58668",R,H-Y,W,Y*.54,Y*.27,Y*.56),d(U%2?As:hi,R+Y*.78*cn(D+.75),H+Y*.61,W+Y*.78*je(D+.75),.081-.007*U)}u(6,D,.23)}}else if(a==="arb"||a==="arch"){let T=a==="arb",L=T?"#878696":"#437abb",I=T?"#191933":"#275193",D=T?"#cb9754":"#8cefff",V=T?"#505775":"#508dd8";y=T?0:.147;let N=o?8:12;if(x(I,[[0,2.39,0,.481,.384],[0,2.73,0,.56,.417],[0,3.28,0,.441,.357],[0,4.06,0,.817,.53],[0,4.39,0,.93,.43],[0,4.66,0,.427,.28],[0,4.78,0,.201,.177]],N,!0),x(T?Es:L,[[0,4.49,0,.317],[0,5.21,.084,.177],[0,5.66,.16,.24]],8),x(L,[[0,5.29,.402,.043,.072],[0,5.41,.34,.207,.233],[0,5.7,.17,.397,.51],[0,5.91,.126,.459,.569],[0,6.18,.068,.476,.535],[0,6.42,.04,.392,.408],[0,6.584,.014,.226,.239],[0,6.638,0,0]],N,!0),x(T?V:D,[[0,5.66,.68,0],[0,5.84,.679,.071],[0,6.198,.606,.056],[0,6.47,.4,.065],[0,6.67,0,.043],[0,6.46,-.34,0]],5),T){x(I,[[0,.07,0,1.04,.77],[0,1.73,0,.73,.49],[0,2.83,0,.54,.42]],N,!0);for(let k=0;k<12;k++){let C=k*Yi/12;g(k%3===0?D:V,[1.049*cn(C),.124,.774*je(C)],[.553*cn(C),2.76,.425*je(C)],.034,.02,4)}}u(0,0,T?0:.33);for(let k of Ji){for(let z=0;z<5;z++){let U=4.35-.294*z;_(D,[[0,U-.24,.568-z*.036],[k*(.469-.056*z),U,.459-z*.032],[k*(.812-.09*z),U+.064,.104]],.029,.018,3)}if(_(T?Zi:hi,[[k*.627,4.47,.36],[k*.174,4.239,.563],[0,3.762,.509],[0,2.46,.415]],.036),T){for(let z=0;z<3;z++){let U=4.55-z*.306;x(z%2?Es:V,[[k*.392,U-.093,0,.26,.35],[k*.773,U,0,.274,.51],[k*1.052,U+.06,0,.178,.374],[k*1.31,U+.41,.06,0]],7),_(D,[[k*.391,U-.118,.26],[k*.76,U+.053,.51],[k*1.31,U+.41,.06]],.047,.012)}x(Es,[[k*.29,4.47,-.072,.332,.37],[k*.443,4.996,-.172,.151,.373],[k*.55,5.36,-.327,0]],6),_(D,[[k*.185,4.31,.471],[k*.405,4.88,.221],[k*.55,5.36,-.327]],.043,.024),_(D,[[k*.129,5.51,.53],[k*.398,5.77,.432],[k*.617,6.04,-.237]],.02,.063,4),d(V,k*.444,6.019,.058,.114,.262,.304),d("#131322",k*.236,5.892,.568,.207,.163,.121)}u(0,0,T?0:.71),d(T?As:ps,k*.241,5.911,.671,T?.061:.101,.054,.041),u(3,5.911,1.23);let C=T?[k*1.546,2.798+.31*k,.751]:[k*1.996,2.671,.56],O=[k*1.224,3.269,.123];x(I,[[k*.738,4.31,0,.229],[k*.976,4.166,0,.298],[...O,.169],[...C.map((z,U)=>.58*z+.42*O[U]),T?.297:.207],[...C,.142]],7),T&&x(I,[[C[0],1.338,.619,.302,.155],[C[0],C[1],.734,.225]],7),_(D,[[k*.966,4.274,.237],[k*1.28,3.26,.303],[C[0],C[1],.93]],.028,.016),d(L,...C,.173,.234,.16);for(let z=-1;z<=2;z++){let[U,R,H]=C;x(L,[[U+.066*z,R-.061,H+.081,.045],[U+.093*z,R-.249,H+.15,.039],[U+.117*z,R-.33,H+.201,.021]],4)}if(u(0,0,T?0:.531),T){if(k===1){g(Es,[1.55,.07,.77],[1.55,5.39,.77],.069);for(let z of Ji)x(D,[[1.55,4.666,.77,.061],[1.55+z*.319,5.066,.77,.083],[1.55+z*.217,5.466,.77,.067],[1.55+z*.386,5.917,.77,0]],5);u(),d(hi,1.55,5.218,.77,.136,.286,.136)}}else{x(I,[[k*.246,2.62,0,.271],[k*.334,2.18,0,.28],[k*.398,1.541,.12,.17],[k*.444,1.139,0,.204],[k*.516,.318,0,.111]],7),d(L,k*.514,.28,.114,.137,.127,.29),_(hi,[[k*.124,2.479,.221],[k*.51,1.51,.186],[k*.507,.379,.113]],.029,.016,3),u(k,2.59,.69);let z=(U,R)=>[(3.2+R)*cn(U),4.08+k*.946*cn(U)+.43*je(U),(2.95+R)*je(U)];m(Zi,z,.107,40),m("#74523e",(U,R)=>{let H=z(U,.104);return H[1]+=R,H},.096,40);for(let U=0;U<24;U++){let R=U*Yi/24;d(hi,...z(R,.134),.052),U%2===0&&g(D,z(R,.106),z(R,-.274),.028,.018,3)}u(k*5,4.08,.29)}}for(let k=0;k<4;k++)d(hi,0,4.143-k*.458,.556-.032*k,.087,.172,.067);u(0,0,.92)}else if(a==="choir"){y=.224;for(let T of Ji){let L=(I,D)=>{let V=4.98*I+(T<0?$h:0);return[(3.48*I+D)*cn(V),3.79+(3.48*I+D)*je(V)*.79,.51*je(V*2)+.33]};for(let I=0;I<54;I++){let D=I/54,V=(I+1)/54,N=.225*(1-D*.83);s.tri(L(D,N),L(D,-N),L(V,N),"#ff8d2c"),s.tri(L(D,-N),L(V,-N),L(V,N),"#ffdf67")}}u(4,3.79,1.4),p(As,0,3.79,0,.48),p(ps,0,3.79,.242,.313),u(0,0,1.73);for(let T of Ji){let L=o?8:l?18:14,I=o?30:48;for(let D=0;D<L;D++){let V=D%4===0?As:T===1?hi:D%3===0?"#bc59fe":"#387cdf",N=(k,C)=>{let O=Yi*D/L+k*(T===1?4.03:-2.94),z=.141+k*3.38+C;return[z*cn(O),3.79+z*je(O)*.864,z*.37*je(2*O+k*4)]};for(let k=0;k<I;k++){let C=k/I,O=(k+1)/I,z=(D%4===0?.072:.034)*(1-.68*C);s.tri(N(C,z),N(C,-z),N(O,z),V),s.tri(N(O,z),N(C,-z),N(O,-z),V),k%9===0&&d(V,...N(C,.04),.044)}}u(T*4,3.79,1.16)}}else throw Error("Unknown visitor "+a);u();let M=s.finish(),S=M.material.clone();S.flatShading=!1;for(let[T,L]of v)M.geometry.attributes.normal.array.set(L,T);let w={value:0},E={value:0},P={value:0},F={value:0};return M.geometry.setAttribute("motion",new Qt(f,3)),S.onBeforeCompile=T=>{Object.assign(T.uniforms,{stride:w,blink:E,gesture:P,clock:F,drift:{value:y},offset:{value:h}}),T.vertexShader=`attribute vec3 motion; varying float radiance; uniform float stride,blink,gesture,clock,drift,offset;
`+T.vertexShader.replace("#include <begin_vertex>",`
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
  `),T.fragmentShader=`varying float radiance;
`+T.fragmentShader.replace("#include <emissivemap_fragment>",`
   #include <emissivemap_fragment>
   totalEmissiveRadiance+=diffuseColor.rgb*radiance;
  `)},M.material=S,M.castShadow=!1,r.add(M),r.userData={stride:w,gesture:P,clock:F,blink:E,trade:["watch","courier","neighbor","neighbor","artisan","scholar"][t%6]},r.scale.setScalar((a==="choir"?.79:a==="arch"?.89:1)*(.91+.047*(t%4))),r}var fa=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,a,o,l,c,h])=>({name:i,stone:new Et(t),fog:new Et(e),sky:new Et(n),glow:new Et(s),dark:r,magic:a,play:o,red:l,mist:c,speed:h,power:Math.min(1,r+a)})),sc=fa[0],c2=["104","405","210","540","012","074","620","746","081","502","018","041"],e8={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857",132:"047",133:"458",134:"310",135:"164",136:"285",137:"018",138:"548",139:"320",140:"685",141:"458"},Qh=new Map;function n8(i,t,e){if(e===0||i===t)return fa[i];if(e===512)return fa[t];let n=(i*10+t)*513+e;if(Qh.has(n))return Qh.get(n);let s=e/512,r=s*s*(3-2*s),a=fa[i],o=fa[t],l={name:r<.5?a.name:o.name};for(let c of["stone","fog","sky","glow"])l[c]=a[c].clone().lerp(o[c],r);for(let c of["dark","magic","play","red","mist","speed","power"])l[c]=a[c]+(o[c]-a[c])*r;return Qh.set(n,l),l}function l2(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=e8[i.id]||c2[(i.id*7+Math.floor(i.id/5))%c2.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function $i(i,t,e){if(!i?.culture)return sc;let{u:n,v:s,order:r}=i.zones??=l2(i),a=t/i.w,o=e/i.h,l=o*n-a*s,c=a*n+o*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*a*o),h=Math.min(512,Math.round(Math.abs(c)*1100));return n8(r[1],r[c>0?0:2],h)}function f2(i){if(!i.culture)return"";let{order:t}=i.zones??=l2(i);return t.map(e=>fa[e].name).join(" \xB7 ")}var fe=(()=>{try{let i=new URLSearchParams(location.search).get("look");return i?i==="real":localStorage.getItem("pirate-next.look")==="real"}catch{return!1}})(),Kh={value:1},Ti={grass:0,sand:1,rock:2,block:3,leaf:4,wood:5,tile:6,brick:7,sea:8,bark:9},ql=10,Tr=512;function u2(i,t){if(!fe)return{value:null};let e=new Uint8Array(Tr*Tr*4*ql);for(let r=0;r<e.length;r+=4)e.set(t,r);let n=new Fo(e,Tr,Tr,ql);n.wrapS=n.wrapT=Xi,n.magFilter=Mi,n.minFilter=Ui,n.generateMipmaps=!0,n.anisotropy=4,n.needsUpdate=!0;let s=new Image;return s.onload=()=>{let r=document.createElement("canvas");r.width=Tr,r.height=Tr*ql;let a=r.getContext("2d",{willReadFrequently:!0});a.drawImage(s,0,0),e.set(a.getImageData(0,0,Tr,Tr*ql).data),n.needsUpdate=!0},s.src=i,{value:n}}var t0=u2("textures/surface.jpg",[128,128,128,255]),e0=u2("textures/normal.jpg",[128,128,255,255]),ha=`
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
`,rc=i=>{i.uniforms.surfaces=t0,i.uniforms.reliefs=e0},h2={};function d2(i){if(i.mat!==void 0)return i.mat;i.getHSL(h2);let{h:t,s:e,l:n}=h2,s=-1;return i.r>1||i.g>1||t>.07&&t<.17&&e>.85&&n>.55?s=-1:(t<.11||t>.95)&&n<.47&&e>.12&&!(t>.88&&n>.33)||t>.88&&n<.33?s=Ti.wood:t>.19&&t<.47&&e>.25&&n<.62?s=Ti.leaf:e<.22&&n<.6?s=Ti.rock:s=Ti.sand,i.mat=s}var p2=i=>["loft","guild"].includes(i)?Ti.brick:["stone","roma","hellas","khmer","nile","andean","babel","sumer","wind"].includes(i)?Ti.block:["longhouse","fjord","hale","rus","ranch","oar","malay","shelter"].includes(i)?Ti.wood:Ti.sand;function i8(){let i=_i.lambert;i.fragmentShader.includes("filmic(")||(i.fragmentShader=i.fragmentShader.replace("#include <normal_fragment_begin>",`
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
 `))}var s8=`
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
}`;function m2(i,t,e,n,s,r){i8(),i.info.autoReset=!1;let a=new gr(1,1,as),o=new Ni(1,1,{depthTexture:a}),l=new Ss,c=new mr,h=new ie,f=new le(new ws(2,2),new zn({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:h},dusk:n,night:s,other:r,cost:Kh},vertexShader:"varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:s8,depthWrite:!1,depthTest:!1}));return f.frustumCulled=!1,l.add(f),()=>{let{width:u,height:d}=i.domElement;!u||!d||((o.width!==u||o.height!==d)&&(o.setSize(u,d),h.set(1/u,1/d)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(l,c))}}var{PI:Ei,sin:ve,cos:be,floor:r8,abs:n0}=Math,ti=Ei*2,o8={velshari:"f3cd83 583561 244baf d68a37 61f7ff",lumen:"ffe3af a75073 fb9993 ffbe56 fff7c0",stone:"715661 302d43 464055 d98546 6ce4ff",myco:"b782bf 513855 643c99 e891c7 f2adff",thal:"276388 172c49 1070cf e85260 60f7fc",skaari:"7e849d 342e43 35476a c32637 ffc860",arb:"f4edd5 134859 307762 e6af4f 6dffb7",rem:"586377 1a2032 383a52 b03333 ff7048",choir:"64c9e2 373073 3353b6 f8c453 bcffff",arch:"89334b 351d3f 62214c e58041 edb0ff"},g2=Object.fromEntries(Object.entries(o8).map(([i,t])=>[i,t.split(" ").map(e=>"#"+e)])),a8=Object.fromEntries(Object.entries(g2).map(([i,t])=>[i,new Et(t[4]).multiplyScalar(2.2)])),oc=i=>g2[i];function c8(i,t,e,n,s,r){let a=be(s),o=ve(s),l=(x,b,y)=>[t+r*(a*x+o*y),e+r*b,n+r*(a*y-o*x)],c=(x,b,y,M,S,w,E,P,F=0)=>i.part(x,b,...l(y,M,S),r*w,r*E,r*P,s+F),h=(...x)=>c("box",...x);function f(x,b,y,M,S,w=S,E=S){if(S>.74)return c("ball",x,b,y,M,S,w,E);let P=[b,y+w,M],F=[b-S,y-w*.51,M+E],T=[b+S,y-w*.51,M+E],L=[b,y-w*.51,M-E];d(x,P,F,T),d(x,P,T,L),d(x,P,L,F),d(x,L,T,F)}let u=(x,b,y,M,S,w)=>c("cylinder",x,b,y,M,S,w,S),d=(x,b,y,M)=>i.tri(l(...b),l(...y),l(...M),x),p=(x,b,y,M,S)=>{d(x,b,y,M),d(x,b,M,S)};function g(x,[b,y,M],[S,w,E],P){let F=Math.abs(y-w)>Math.abs(b-S),T=(L,I,D,V)=>[L+(F?V:0),I+(F?0:V),D];p(x,T(b,y,M,-P),T(b,y,M,P),T(S,w,E,P),T(S,w,E,-P)),Math.abs(E-M)>Math.abs(w-y)+Math.abs(S-b)?p(x,[b-P,y,M],[b+P,y,M],[S+P,w,E],[S-P,w,E]):p(x,[b,y,M-P],[b,y,M+P],[S,w,E+P],[S,w,E-P])}function _(x,b,y,M,S,w,E,P=0,F=0,T=ti,L=20){let I=(D,V)=>{let N=(S+V)*be(D),k=(w+V)*ve(D);return[b+N*be(P)+k*ve(F)*ve(P),y+k*be(F),M-N*ve(P)+k*ve(F)*be(P)]};for(let D=0;D<L;D++){let V=D*T/L,N=V+T/L;p(x,I(V,E),I(V,-E),I(N,-E),I(N,E))}}function m(x,b,y,M=10,S=0){let w;for(let[E,P,F,T=0,L=0,I=1]of y){let D=[];for(let V=0;V<M;V++){let N=ti*V/M,k=P*(1+S*(ve(3*N+E*.13)+.5*be(5*N-E*.1)));D.push([x+T+k*ve(N),E,b+L+I*k*be(N)])}if(w)for(let V=0;V<M;V++){let N=(V+1)%M;P?p(F,w[V],w[N],D[N],D[V]):d(F,w[V],w[N],D[V])}w=D}}function A(x,b,y,M,S,w,E,P,F,T,L=0,I=!1){let D=(V,N,k=1)=>{let C=S+(w-S)*N/T,O=E+(P-E)*V/F,z=b*k*be(C)*ve(O),U=b*k*ve(C);return[z*be(L)-U*ve(L),x+z*ve(L)+U*be(L),b*k*be(C)*be(O)]};for(let V=0;V<T;V++)for(let N=0;N<F;N++){let k=I?.04:0;p((N+3*V)%5?y:M,D(N,V),D(N+1-k,V),D(N+1-k,V+1-k),D(N,V+1-k)),I&&(N*7+V*3)%4===0&&p(I,D(N+.14,V+.24,1.01),D(N+.33,V+.24,1.01),D(N+.33,V+.35,1.01),D(N+.14,V+.35,1.01))}}function v(x,b,y,M,S,w,E){p(w,[x-M,b,y],[x+M,b,y],[x+M,b+S,y],[x-M,b+S,y]);for(let P=0;P<6;P++){let F=T=>[x+M*be(T),b+S+M*ve(T),y];d(w,[x,b+S,y],F(P*Ei/6),F((P+1)*Ei/6))}E&&_(E,x,b+S,y+.03,M,M,M*.13,0,0,Ei,8)}return{part:c,box:h,post:u,orb:f,tri:d,panel:p,spar:g,halo:_,loft:m,shell:A,arch:v}}function i0(i,t,e,n,s,r,a,o,l=!1,c="house"){let h=t.alien,[f,u,d,p,g]=oc(h),_=a8[h],{part:m,box:A,post:v,orb:x,tri:b,panel:y,spar:M,halo:S,loft:w,shell:E,arch:P}=c8(i,e,n,s,r,a),F=c==="heart",T=c==="shed",L=r8(n0(ve(e*.131+s*.817))*4),I=F?17:T?7:l?14:8+L*1.41,D=F?24:o?10:7,V=[-1,1],N="#fffce4",k="#ffbd55",C=new Et("#ffdb82").multiplyScalar(2.1),O=(R,H,W=0)=>{for(let Y=0;Y<R;Y++){let J=Y*ti/R+W;H(ve(J),be(J),Y,J)}};if(t.wet||h==="thal"){v(u,0,.12,0,8.3,1.07);for(let R of V)for(let H of V)A(u,5*R,-2,5*H,1.65,5,1.65)}else v(u,0,-1.25,0,8,3.7);function z(R,H=T?3:1.72){if(o){A(u,0,2.05,R-1.78,H*2,3.6,3.51);for(let W=0;W<6;W++){let Y=(J,$)=>[H*be(J*Ei/6),3.86+H*ve(J*Ei/6),R-$];y(d,Y(W,0),Y(W+1,0),Y(W+1,3.47),Y(W,3.47))}P(0,.42,R,H,3.44,u,p);for(let W of V)M(p,[W*H,.36,R+.08],[W*H,3.94,R+.08],.22),M(_,[W*.31,1.9,R+.07],[W*.31,3,R+.07],.072);A(f,0,.31,R+.47,H*2+.9,.59,1.66)}}function U(R=5.65){w(0,0,[[.4,R+1.4],[1,R+.5,d],[5.2,R*.81,u],[6.12,R+.4,p],[6.51,R+.4,g],[7,0,d]],D),z(R+.5)}switch(h){case"velshari":{let W=function(J,$,B,X){return[J*B,R+$*B*.2+X,$*B]};U();let R=F?15:I+1,H=F?9:8.25;w(0,0,[[6,4],[7,2,f],[R,1.24,d]],D),m(o?"round":"ball","#198eaa",0,R,0,4,4,4),O(F?37:o?9:4,(J,$,B)=>{let X=1.03*ve(B*2.46),Q=be(X),j=J*Q,G=$*Q,nt=4.73+1.64*n0(be(B*1.9));o&&x(B%2?"#64a978":"#acce86",3.65*j,R+3.65*ve(X),3.65*G,.88,.82,.89),M(B%3?k:_,[3.54*j,R+3.54*ve(X),3.54*G],[nt*j,R+nt*ve(X),nt*G],.18)});let Y=F?64:o?24:16;O(Y,(J,$,B,X)=>{let Q=ve(X+ti/Y),j=be(X+ti/Y),G=(lt,ot)=>W(J,$,lt,ot),nt=(lt,ot)=>W(Q,j,lt,ot);if(y("#6984a9",G(H,-.65),G(H,.65),nt(H,.65),nt(H,-.65)),y("#c2d4ff",G(H,.65),G(H-1,.65),nt(H-1,.65),nt(H,.65)),y(u,G(H,-.65),G(H-1,-.65),nt(H-1,-.65),nt(H,-.65)),o){let lt=ot=>W(ve(X+ti/Y*.68),be(X+ti/Y*.68),H+.07,ot);y(C,G(H+.07,-.4),G(H+.07,.27),lt(.27),lt(-.4))}B%(Y/8)||M("#b4ceff",G(3.7,0),G(H,0),.107)});for(let J of V)(F||l)&&w(J*5.37,-3,[[.45,2],[R*.59,1.2,d],[R+.4,.71,p],[R+1,.91,_],[R+5.4,0,p]],6);if(F)for(let J of V){S("#a2d2ff",J*8,14+J*7,2,3.47,3.47,.051,.24,.35),A(p,J*8,14+J*7,2,2,.8,.89);for(let $ of V)M(f,[J*8,14+J*7,2],[J*8+3.33*$,14+J*7,2-.8*$],.035)}break}case"lumen":{let R=F?18:I+2,H=F?12:8.78;(F||l)&&(E(R-1,H*.73,"#384796","#c080da",.16,1.56,0,ti,F?28:12,F?6:3,0,_),S(C,0,R+.44,0,H*.75,H*.75,.131,0,1.54,ti,36)),w(0,0,[[.46,4.5],[1.6,3,p],[4,1.85,d],[R-3,1.35,f],[R,4,N]],D),z(4.3),m(o?"round":"ball",C,0,R,0,3.6,2.32,3.6);let W=F?36:o?11:5;O(W,(Y,J,$,B)=>{let X=R-4.7+1.85*be(B*3+L),Q=.7+.3*ve(B*7),j=[0,R+1,0];for(let nt=1;nt<=4;nt++){let lt=B+nt*.135,ot=[H*nt*.25*ve(lt),R+1+1.9*ve(Ei*nt*.25)+(X-R-1)*nt*nt/16,H*nt*.25*be(lt)];if(M(N,j,ot,.053),o&&nt<4&&(F||nt===2)&&x([f,d,_][(nt+$)%3],...ot,.67*Q,.95*Q,.67*Q),F||nt===4){let tt=2*Ei/W;M("#ffc3c9",ot,[H*nt*.25*ve(lt+tt),ot[1]+1.85*(be((B+tt)*3+L)-be(B*3+L))*nt*nt/16,H*nt*.25*be(lt+tt)],.031)}j=ot}let G=Math.max(1,X-1.8-n0(be($*4))*6);M(p,j,[j[0]*.97,G,j[2]*.97],.049),o&&x(C,j[0]*.97,G,j[2]*.97,.22,.31,.22)});break}case"skaari":case"stone":{let R=h==="stone",H=F?4:l?3:I>10?2:1,W=5.25,Y=1+H*W,J=R?8.23:7.9,$=5.79;for(let B=0;B<H;B++){let X=1+W*B,Q=J-B*(R?.14:.71),j=$-B*.47;if(w(0,0,[[X-.6,Q,u,0,-1,.68],[X+2.48,Q-.24,B%2?u:d,0,-1,.68],[X+2.82,Q-.09,f,0,-1,.68],[X+W-.57,Q-.6,B%2?d:u,0,-1,.68],[X+W-.55,0,f,0,-1]],8,.042),A(u,0,X+2.17,j-.97,Q*1.52,4.97,2.94),A(f,0,X,j+.38,Q*1.74,.52,2.96),R)for(let G of V){let nt=G*3.52;if(P(nt,X+.32,j+.58,2.26,1.44,"#ff9639","#6e3823"),o){P(nt,X+.32,j+.65,1.65,1,C);for(let lt=-1;lt<=1;lt++)M(u,[nt+lt*1.45,X+.3,j+.71],[nt+lt*1.45,X+3.1,j+.71],.107);M(u,[nt-2.22,X+1.71,j+.74],[nt+2.22,X+1.71,j+.74],.109)}}else{for(let G=-2;G<=2;G++){let nt=Q*.274*G;P(nt,X+.32,j+.58,Q*.105,2.42,G%2?C:"#ff9039")}if(o||l){let G=Q*.61;M(u,[G,X,j+1.65],[G,X+6.74,j+1.65],.105),b(p,[G,X+6.73,j+1.65],[G+2.9,X+5.64,j+1],[G,X+4.76,j+1.65])}}}if(R){for(let X of V)M(u,[X*1,1,7.45],[X*1,Y+4,5.5],.16),M(p,[X*3,Y,1],[-X*.88,Y+5,1],.24);A(p,0,Y+5,1,3,.67,1.23);let B=Y*.69+1.3;A(u,0,B,6.49,1.78,3.22,1.39),A(C,0,B,7.21,1.34,1.26,.14)}else w(0,0,[[Y-.69,J-H*.73],[Y+1,4.39,d,-1,-1],[Y+3+L,0,f,-2,-2]],7,.1);z(7.41,R?1.22:1.39);break}case"myco":{let H=function(W,Y,J,$,B){let X=B?D:8;w(W,Y,[[.32,$*.72],[J*.27,$*.39,u],[J*.61,$*.2,d,.4],[J*.83,$*.43,f],[J*.92,$*.84,d],[J,$,u],[J+.31,$,_],[J+$*.24,$*.66,"#873ed9"],[J+$*.34,0,u]],X,.073),B&&o&&O(F?24:9,(Q,j,G,nt)=>{let lt=[Q*1.92,J*.58,j*1.92],ot=[Q*4.26,J*.84,j*4.26],tt=[Q*8.04,J+.09,j*8.04];M(G%2?p:u,lt,ot,.179),M(u,ot,tt,.18);let it=G%2?_:"#36e6ff";if(M(it,ot,[ve(nt+.28)*7.76,J,be(nt+.28)*7.76],.064),x(it,Q*5.92,J*.9,j*5.92,.21,.45,.21),F){let ft=nt+1.43;M(p,[Q*2,J*.32,j*2],[ve(ft)*2.58,J*.73,be(ft)*2.58],.123),M("#8dfdff",[Q*6.55,1,j*6.55],[Q*2.4,J*.5,j*2.4],.054)}})},R=1.32*I;H(0,0,R,7.8,!0),O(F?6:o?3:2,(W,Y,J)=>{let $=R*(.3+.13*(J%3)),B=F?8:5.38;if(H(W*B,Y*B,$,F?4:2.85,!1),F){let X=(J+.5)*Ei/3+1,Q=[ve(X)*7,$*.86,be(X)*7];M(_,[W*B,$,Y*B],Q,.068),M(_,Q,[ve(X+.524)*B,R*(.3+.13*((J+1)%3)),be(X+.524)*B],.068)}},1),z(5.83);break}case"thal":{let H=function(W,Y,J,$,B){if(w(W,Y,[[0,$],[1,$,"#fa6232"],[2,$*.95,u],[J*.47,$*.66,"#173a51"],[J*.59,$*.57,u],[J*.61,$*.61,f],[J*.86,$*.33,u],[J,$*.22,d],[J+.5,0,p]],B,.106),o&&B>8)for(let X=1;X<=3;X++)O(F?9:3,(Q,j,G)=>{let nt=J*.23*X,lt=$*(1-.19*X),ot=G%2?_:C;x("#2181c5",Q*lt,nt,j*lt,lt*.56,lt*.43,lt*.56),x(ot,Q*lt*1.47,nt+.11,j*lt*1.47,.34,.33,.34)},X*1.1)},R=I*1.42;H(0,-1,R,5.43,D);for(let W of V)H(W*5.34,-2,R*(.6+.19*W),2.93,7);if(o&&O(F?30:14,(W,Y,J,$)=>{if(Y>.93)return;let B=W*7.26,X=Y*7.26,Q=2.45+1.84*ve(J*1.74);M("#f2d9bb",[B,0,X],[B+.39,Q,X],.08),M("#f2d9bb",[B+.39,Q,X],[B+.18,Q+.58,X+.2],.08),x("#ff455d",B+.18,Q+.57,X+.2,.28,.54,.28)}),z(5.12),F)for(let W=0;W<3;W++)S(_,0,R+W*1.35,0,3+W*1.5,3+W*1.5,.067,0,1.43);break}case"arb":{let R=I+4;w(0,0,[[.32,7.7],[2,6.64,p],[6,5.71,"#33415b"],[R*.8,1.76,u],[R,0,f]],D);let H=F?18:o?9:5;O(H,(W,Y,J)=>{let $=R*(J%2?.92:1.4),B=[6.92*W,1,6.92*Y],X=[4.81*W,$*.63,4.81*Y],Q=[6.09*W,$,6.09*Y],j=[X[0]-Y*1.11,X[1],X[2]+W*1.11],G=[X[0]+Y*1.11,X[1],X[2]-W*1.11];b("#29334b",B,j,G),b("#596889",j,G,Q),M(p,B,X,.104),M(p,X,Q,.095),o&&(M("#59cfff",[B[0],2,B[2]],j,.06),x(C,...X,.28,.57,.28))},Ei/H),z(7.17),m(o?"round":"ball",_,0,R,0,3.96,3.96,3.96);for(let W of V)E(R,5.11+W*.55,"#15283a",u,-.18,.18,.21,ti-.4,F?30:14,2,.65*W,o?_:!1);F&&O(6,(W,Y,J)=>{w(8.19*W,8.19*Y,[[1,1.4],[11,.78,u],[12,1.1,p],[12.4,.93,_],[18,0,"#354466"]],6)},Ei/6);break}case"rem":{let R=I*.78;w(0,0,[[.5,6],[R*.49,7.47,"#363645",-.3,0,.86],[R*.78,7.26,f,.55,0,.9],[R*1.19,6.38,d,-.87],[R*1.49,4.58,"#484253",.46],[R*1.62,0,u,2]],D,.143),o&&O(F?18:9,(W,Y,J,$)=>{let B=[W*7.66,1,Y*7.66],X=[W*8.2,R*.68,Y*8.2],Q=[W*5.3+.3,R*1.44,Y*5.3];M(p,B,X,.046),M(p,X,Q,.054),M(p,X,[ve($+ti/(F?18:9))*8.2,R*.68,be($+ti/(F?18:9))*8.2],.057),x(_,...X,.176,.19,.176),x(u,6*W,R*(.69+.38*ve(J*5)),6*Y,1.23,1.76,1.47)});let H=R*1.05+1.33;if(x(u,0,H,6.31,3.01,3.05,1.42),x("#e71c1b",0,H,7.28,2.26,2.24,.93),x(_,0,H,7.94,1.4,1.33,.53),S(p,0,H,7.42,2.66,2.66,.19),z(7.84),F)for(let W=0;W<9;W++)for(let Y=0;Y<3;Y++){let J=W*1.26,$=Y*1.65,B=22+W*.72+Y*1.21;x(u,J,B,$,.76,.5,.62),x(_,J,B,$+.52,.19);for(let X of V)M(f,[J,B,$],[J-.48,B-.58,$+X*.91],.063)}break}case"choir":{let R=I*.47;w(0,0,[[.5,7.56],[R,7.91,d],[R+2,7.26,f],[R+4.34,5.25,"#639dff"],[R+5.56,0,g]],D),z(8);let H=F?9:o?5:3;for(let W=0;W<H;W++){let Y=W*Ei/H,J=I*(.73+.32*be(W*2.44+L)),$=6.93,B=.39*ve(W*1.65+L),X=(G,nt)=>[$*be(G)*be(Y)+nt*ve(Y),R+J*ve(G),-$*be(G)*ve(Y)+nt*be(Y)],Q=F?32:o?12:8,j;for(let G=0;G<=Q;G++){let nt=G*Ei/Q,lt=J*ve(nt)*B,ot=X(nt,lt);G&&M(W%2?_:C,j,ot,F?.21:.11),o&&G%3===0&&x(_,...ot,.19),G&&o&&M("#69beff",X(nt-Ei/Q,lt-.45*be(nt*11)),X(nt,lt+.45*be(nt*11)),.06),j=ot}}if(F){m("round",C,0,R+6,0,1.84,1.94,1.84);for(let W=0;W<7;W++){let Y;for(let J=0;J<29;J++){let $=J*.39,B=J*.19+W*ti/7,X=[$*ve(B),R+6+$*be(B),2*ve(J*.41)];J&&M(W%2?_:C,Y,X,.081),Y=X}}}break}case"arch":{U(5.03);let R=I+2,H=7.51;F&&(S(C,0,8,0,4,4,.21,0,1.54),O(7,(Y,J)=>M("#83b7ff",[Y*4,8,J*4],[Y*1.6,R-6,J*1.6],.067))),m(o?"round":"ball",C,0,R,0,3.78,3.78,3.78);let W=F?36:o?12:8;for(let Y=0;Y<(o?2:1);Y++){let J=H-1.77*Y,$=Y?"#ba4327":"#631f23",B=.81-Y*.39,X=Y?.61:.32;E(R,J,$,Y?"#ea7632":"#461629",-1.52,1.52,B,ti-B,W,F?12:o?7:4,X,o?C:!1);for(let Q of V)E(R,J,$,p,Q*B*.85,Q*1.52,-B,B,F?9:4,F?4:2,X)}S(p,0,R,0,8.92,8.92,.18,.18,1.33),o&&S("#80deff",0,R,0,8.47,8.47,.074,.18,1.33),F&&(S(u,0,R+5,0,11,11,.61,0,1.48,ti,48),S(C,0,R+5,0,11,11,.12,0,1.45,ti,48),O(16,(Y,J)=>M(p,[Y*7,R+1,J*7],[Y*11,R+5,J*11],.079)));break}}}function x2(i,t,e,n,s){i.blocks.push([e,s,23]),i0(i,t,e,n,s,0,2.6,!0,!0,"heart")}var l8={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function ms(i){if(i.alien)return oc(i.alien);if(!i.paint){let t=l8[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function ui(i,t,e,n,s,r,a,o,l=!1,c="house"){if(t.alien)return i0(i,t,e,n,s,r,a,o,l,c);let h=t.culture,f=$i(t,e,s),[u,d,p,g,_]=ms(t).map((B,X)=>{let Q=new Et(B);return X===4?Q.lerp(f.glow,f.power*.88):Q.lerp(f.stone,f.power*(X===1?.14:.42)).multiplyScalar(1-f.dark*.68)});fe&&(u.mat=p2(h),d.mat=Ti.wood,p.mat=Ti.tile);let m="#28253a",A=new Et("#ffb752").lerp(f.glow,f.power).multiplyScalar(1+f.power*.65),v=(...B)=>B.includes(h),{sin:x,cos:b,PI:y}=Math,M=b(r),S=x(r),w=t.wet||v("malay"),E=v("arctic","ger"),P=w?2.35:t.cold?.75:.28,F=(B,X,Q)=>[e+a*(B*M+Q*S),n+a*(X+P),s+a*(Q*M-B*S)],T=(B,X,Q,j,G,nt,lt,ot)=>i.part(B,X,...F(Q,j,G),a*nt,a*lt,a*ot,r),L=(...B)=>T("box",...B),I=(B,X,Q,j,G,nt)=>T("cylinder",B,X,Q,j,G,nt,G),D=(B,X,Q,j)=>i.bar(B,F(...X),F(...Q),a*j),V=(B,X,Q,j)=>i.tri(F(...X),F(...Q),F(...j),B),N=(B,X,Q,j,G)=>{V(B,X,Q,j),V(B,Q,j,G)},k=c==="shed"?1:h==="loft"?l?6:3+t.id%2:v("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||v("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,C=k*8+1,O=(B,X,Q)=>T("roof",Q,0,B+X*.32,0,X*1.38,X*.64,X*1.32),z=(B,X,Q,j=9,G=9)=>{for(let nt of[-1,1])V(u,[-7,B,7*nt],[7,B,7*nt],[0,B+X,7*nt]),N(Q,[j*nt,B,-G],[j*nt,B,G],[0,B+X,-G],[0,B+X,G]),o&&D(d,[j*nt,B,G],[0,B+X,G],.39);L(d,0,B+X,0,.75,.75,G*2+.4)},U=f.dark,R=f.magic,H=f.play,W=.5+.5*x(e*31+s*.37);if(o&&U>.08)for(let B of[-1,1]){let X=6.6*B,Q=Math.min(13,C),j=v("longhouse","arctic","hale")?10.2:8.1,G=U*(4+W*7);D(d,[X,0,j],[X+B*U,Q*.64,j+.35],.36),D(d,[X+B*U,Q*.64,j+.35],[X-.9*B,Q,j],.32),D(d,[X-.9*B,Q,j],[X+2*B*U,Q+G,j+.6],.26),V(d,[X,Q+G*.4,j],[X+B*U,Q+G*.62,j],[X-B*3*U,Q+G*1.13,j]),U>.35&&(D(d,[X,Q,j],[X-B*1.8,Q-2,j+.43],.12),T("ball",A,X-B*1.8,Q-2.5,j+.43,.52*U,1.14*U,.52*U))}if(o&&R>.07){let B=v("longhouse","arctic","hale")?10.45:8.35;for(let X of[-1,1]){let Q=6.4+R*(2+W*4);D(_,[X*3.5,.2,B],[X*3.5,6.4,B],.18),D(_,[X*3.5,6.4,B],[0,Q,B],.19),H>.18&&T("ball",X===1?A:g,X*3.5,7,B,1.16*H,1.48*H,1.16*H)}T("ball",A,0,6.4+R*(2+W*4),B,.85*R,1.65*R,.85*R)}if(w){L(d,0,-.32,0,16,.72,15);for(let B of[-6,0,6])for(let X of[-6,6])L(d,B,-3,X,1,6,1);if(o)for(let B=0;B<4;B++)L(d,0,-.55*B-.32,7.7+B*.78,4.6,.62,.95)}else L(t.cold?"#798da2":d,0,-1.6,0,15.2,3.35,14.2);if(h==="shelter"){for(let B of[-1,1])T("ball",u,5*B,3,0,4,7,8);T("ball",p,0,9,-1,11,5,10),L(m,0,4,-4,11,8,4),o&&(V(g,[-6,0,7],[0,9,4],[1,0,8]),D(d,[6,0,8],[0,10,4],.43),D(d,[-6,0,8],[0,10,4],.43),T("cone",A,3,1.1,6,1.2,2.6,1.2));return}if(E){if(h==="ger"){I(u,0,3.6,0,8,7.2),T("cone",p,0,10,0,8.6,6.5,8.6),I(d,0,13,0,1.9,1.1);for(let B of[1,6.4,7.1])I(B===6.4?g:d,0,B,0,8.15,.45);if(o)for(let B=0;B<12;B++)D(d,[7.9*x(B*y/6),7,7.9*b(B*y/6)],[0,13,0],.1)}else{if(T("round",p,0,.25,0,9.3,10,9.3),o)for(let B=1;B<5;B++)I(u,0,B*1.75,0,9.15*Math.sqrt(1-(B*.17)**2),.31);L(u,0,2.3,7,6.4,4.6,6),T("round",p,0,4,7,3.35,2.1,3.6)}L(d,0,2.8,h==="ger"?8:10,4.6,5.8,.6),L(h==="ger"?_:m,0,2.4,h==="ger"?8.4:10.4,3.4,4.9,.4);return}if(h==="longhouse"){L(u,0,3,0,12,6,20);for(let B=0;B<8;B++){let X=(Q,j)=>[6.3*b(Q*y/8),6+6*x(Q*y/8),j];N(B%2?u:p,X(B,-10),X(B,10),X(B+1,-10),X(B+1,10));for(let Q of[-1,1])V(u,X(B,Q*10),X(B+1,Q*10),[0,6,Q*10]);if(o)for(let Q=-10;Q<=10;Q+=5)D(d,X(B,Q),X(B+1,Q),.18)}L(m,0,3,10,4,6,.5);return}if(h==="hale"){L("#494944",0,-.25,0,16,.84,15);for(let B of[-1,1])for(let X of[-6,0,6])I(d,6*B,4,X,.45,8);if(L(u,0,3,-6,13,6,1),z(6,10,p,10,10),o)for(let B=-9;B<=9;B+=2)for(let X of[-1,1])D(_,[0,16,B],[X*10,5.4,B],.16);return}L(u,0,C/2,0,15,C,14);let Y=t.wet?10.3:9;if(o){L(d,0,.72,0,15.45,1.44,14.44),L(t.cold?"#dee9f5":_,0,1.46,0,15.66,.22,14.67),L(d,0,C-.33,0,15.93,.49,14.83);for(let B=0;B<k;B++){let X=B*8+4;B&&L(d,0,X-4,0,15.4,.55,14.4);for(let Q of[-1,1]){let j=v("loft","white")?4.35:v("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;L(d,Q*4.65,X,7.11,j+.6,4.45,.33),L(f.power>.35?A:t.dry?m:(B+t.id)%2?A:"#6fb5cf",Q*4.65,X,7.34,j,3.9,.19);let G=(tt,it,ft)=>[Q*tt,X+it,ft],nt=(tt,it,ft,Z,q,at)=>N(at,G(tt,Z,it),G(tt,q,it),G(tt,Z,ft),G(tt,q,ft)),lt=j*.56;L(d,Q*7.6,X,0,.4,4.5,j+.5);let ot=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(nt(7.83,-lt,lt,-1.94,1.94,m),nt(7.85,-lt+.15,lt-.15,-1.45,1.81,ot),V(t.dry?"#825943":"#b4d9e2",G(7.88,1.8,-lt+.16),G(7.88,.16,-lt+.16),G(7.88,1.8,lt-.16)),nt(7.91,-.093,.093,-1.93,1.92,d),nt(7.91,-lt,lt,.45,.66,d),j>2&&(L(t.cold?"#f2f4ff":_,Q*7.84,X-2.15,0,1.21,.28,j+1.31),L(d,Q*7.81,X+2.28,0,.96,.43,j+1.1)),B===0&&!t.cold&&!t.dry&&v("edo","han","guild","tudor","paraty","salon","colonial","roma")){L(d,Q*8,X-2.51,0,1.26,.76,j+.53);for(let tt=0;tt<6;tt++){let it=(tt-2.5)*.56,ft=-1.97+x(e+tt)*.24;V(tt%2?"#418457":"#65ad42",G(8.2,-2.12,it-.42),G(8.2,-2.15,it+.41),G(8.65,ft+.59,it)),V(tt%3?"#ff6277":"#ffc358",G(8.73,ft,it-.29),G(8.73,ft+.37,it+.24),G(8.73,ft-.24,it+.17))}}L(d,Q*4,X,-7.15,j,4,.45),j>2&&L(d,Q*4.65,X,7.5,.25,4,.2),v("tudor","guild","edo","han","loft","rus","colonial","salon")&&L(d,Q*7.2,X,7.12,.55,9,.62)}}L(d,0,3.1,7.12,4.7,6.4,.64),L(h==="swahili"?d:g,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&L(p,0,7.35,8.4,13,.45,3.3),t.cold&&(L(_,0,3,8.2,5,6.5,2.4),L(d,0,2.7,9.53,3.6,5.7,.3))}let J=(B,X=p,Q=16)=>L(X,0,B,0,Q,.91,Q-.5),$=(B,X,Q)=>{for(let j=0;j<X;j++){let G=16-j*12/X;L(j%2?Q:u,0,B+2+j*4,0,G,4,G),J(B+4+j*4,j%2?_:d,G+.7)}};switch(h){case"nile":J(C,g),J(C+1,_,17);for(let B of[-1,1]){let X=B*6;L(u,X,C*.52,7.7,4,C+3,3),L(d,X,C+2,7.7,4.5,.7,3.5),l&&(I(_,X,C+6,7.7,.76,9),T("cone",_,X,C+11,7.7,1,2,1))}L(g,0,7,8,9,1,1),T("ball",_,0,8,8,.95,.95,.5);break;case"sumer":if($(C,l?5:2,p),o)for(let B=-2;B<=2;B++)L(d,B*3,C-1,7.6,1,.9,1.45);break;case"babel":J(C,_),J(C-2,g),J(1,_);for(let B=-3;B<=3;B++)L(B%2?p:g,B*2,C+1,6,1.3,2,2);for(let B of[-1,1]){L(p,B*6,C/2+2,7.7,3,C+5,3);for(let X=3;X<C+4;X+=4)T("ball",_,B*6,X,9.24,1,.72,.24)}l&&$(C+2,3,g);break;case"hellas":case"roma":case"salon":J(C,_,18);for(let B of[-7,-3,3,7])I(_,B,C/2,9,.53,C),L(_,B,C-.65,9,1.65,1,1.65),I(_,B,.5,9,.89,.85);if(L(_,0,C,8,18,1.4,5),h==="hellas")z(C+1,4.2,p,9.6,10.4),V(_,[-9,C+1,10.3],[9,C+1,10.3],[0,C+5,10.3]),V(g,[-6,C+1.55,10.4],[6,C+1.55,10.4],[0,C+4.3,10.4]);else if(h==="roma"){if(O(C+1,10,p),o)for(let B of[-5,0,5])T("round",d,B,C-2.6,7.8,2,2.35,.52),T("round",_,B,C-2.9,8,1.53,2,.55);l&&T("round","#28857e",0,C+5,0,6,8,6)}else{L(p,0,C+2,0,14,4,13),O(C+4,8,p);for(let B of[-4,0,4])L(_,B,C+2,6.7,2.3,3,1);l&&T("round",g,0,C+8,0,4,5,4)}break;case"pueblo":J(C,u),L(u,-2,C+3,-2,10,7,10),L(d,-2,C+3,3.2,2.2,3.4,.3);for(let B=-3;B<=3;B++)I(p,B*2,C,7,.38,1.5);if(o){for(let B of[3,5])D(d,[B,0,10],[B,C+3,6.5],.23);for(let B=1;B<10;B++)L(d,4,B,10-B*.29,2.4,.25,.4)}break;case"sahel":J(C,u);for(let B of[-6,-2.5,2.5,6]){L(p,B,C/2,7.3,1.2,C+3,1.8),T("cone",u,B,C+2,7.3,1.15,3,1.15);for(let X=2;X<C;X+=3)L(d,B,X,8.5,.48,.46,2.4)}l&&T("cliff",p,0,C+6,0,4,13,4);break;case"swahili":case"stone":case"wind":J(C,u);for(let B of[-1,1])L(d,B*2.4,3.6,7.7,.7,7.3,.82);if(L(d,0,7.4,7.7,5.8,.8,.8),h==="swahili"){if(o)for(let B of[-1,1])for(let X=1;X<=5;X++)T("ball",_,B*1.25,X,7.88,.14,.14,.17);L(d,0,C,8,16,.8,4);for(let B=-7;B<=7;B++)L(d,B,C+1,9.8,.28,2,.31)}else if(h==="wind"){L(u,3,C+6,0,6,13,5);for(let B=-1;B<=1;B++)L(m,3+1.6*B,C+8,2.6,.98,6,.32);L(d,3,C+12,0,7,1,6),T("round",p,-3,C,0,4,4,4)}else if(T("round",p,0,C,0,7,4.3,6),o)for(let B=1;B<C;B+=1.4)L("#c5ab87",0,B,0,15.08,.14,14.05);break;case"white":for(let B=0;B<=k;B++)L(u,0,B*8+.3,1,16,1,18),T("cylinder",u,5,B*8+.3,7,3.1,1,3.1),B<k&&L("#274b61",0,B*8+5,7.6,14,1.9,.3);L(u,-3,C+1,0,6,3,9);break;case"loft":if(J(C,d),J(C+.8,p,17),o)for(let B=0;B<k;B++){L(d,0,B*8+1,8.4,6,.36,2);for(let X of[-2.6,2.6])D(d,[X,B*8+1,9],[X,(B+1)*8+1,9],.17);D(d,[-2.6,B*8+1,9],[2.6,(B+1)*8+1,9],.25)}if(l||e%3>1){for(let B of[-1,1])for(let X of[-1,1])L(d,2.5*B,C+3,2.5*X,.6,6,.6);I("#995136",0,C+8,0,4,7);for(let B of[5,10])I(d,0,C+B,0,4.2,.44);T("cone",p,0,C+13,0,4.5,3,4.5)}else I(u,4,C+7,-4,1.4,16);break;case"han":case"edo":for(let B=0;B<(h==="han"?2:1)+(l?1:0);B++){let X=C+B*5,Q=Y-B*1.4;B&&L(u,0,X-2,0,1.46*Q,5,1.4*Q),L(d,0,X,0,2*Q,1,2*Q),O(X+.4,Q,p);for(let j of[-1,1])for(let G of[-1,1])V(p,[j*Q,X,G*4],[j*4,X,G*Q],[j*(Q+1),X+(h==="han"?4:2),G*(Q+1)]),o&&L(g,j*.8*Q,X-.65,G*.8*Q,2,1.3,2)}if(o){for(let B of[-1,1])if(T("round",g,B*3,6.5,8.2,.72,1.23,.72),h==="edo")for(let X=0;X<5;X++)L(d,B*(3.2+X*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":$(C,l?5:2,h==="khmer"?p:g);for(let B=-2;B<=2;B++)B&&L(d,B*3.2,C/2,7.6,1,C,1.3),o&&T("ball",_,B*2,C+2,7.3,.95,1.21,.82);T("round",_,0,C+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":z(C,h==="ranch"?4:6,p,9.5,Y),L(p,0,7.5,8.7,17,.68,4.7);for(let B of[-7,-3,3,7])L(h==="paraty"?d:_,B,3.65,10.5,.54,7.4,.54);if(h==="ranch"){if(L(d,5,C+3,-3,2.2,9,2.2),o)for(let B=1;B<9;B++)L(_,0,B,-7.05,15,.12,.14)}else if(h==="paraty"){for(let B of[-1,1])for(let X of[-1,1])L(g,4.65*B+X*1.98,4,7.54,1.1,4.2,.48);J(C,d)}else L(_,-5,C+3,-3,2.4,11,2.4);break;case"andean":z(C,9,p,9.3,Y);for(let B=1;B<9;B+=1.8)L(d,0,B,0,15.2,.14,14.15);for(let B of[-1,1])D(d,[2.35*B,0,8.15],[1.58*B,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":z(C,h==="oar"?5:10,p,10,10);for(let B of[-1,1])D(d,[B*9,C,10],[-B*2,C+(h==="oar"?7:13),10],.44),h==="fjord"&&T("cylinder",g,B*4,5,8,1.8,.6,1.8),h==="oar"&&D(_,[B*7,1,8],[B*4,C+4,9],.32),h==="malay"&&V(g,[B*8,C,10],[0,C+10,10],[B*5,C+9,10]);break;case"rus":if(z(C,10,p),o)for(let B=1;B<C;B+=1.3)L(d,0,B,0,15.5,.38,14.2);l&&(I(_,0,C+10,0,3.4,8),T("round",g,0,C+15,0,5,5,5),T("cone",g,0,C+20,0,4,8,4),I(_,0,C+24,0,.26,5));break;case"tudor":case"guild":z(C,11,p);for(let B of[-1,1])D(d,[7*B,C,7.5],[0,C+9,7.5],.35);if(h==="tudor"){for(let B=-2;B<=2;B++)L(d,2.1*B,C+2,7.4,.55,5,.61);for(let B of[-1,1])D(d,[7*B,8,7.8],[2*B,C,7.8],.34)}else l&&(I(d,0,C+10,0,3,9),T("cone",p,0,C+21,0,4,14,4));break}}var{cos:Ge,sin:Se,PI:ln,hypot:Zx}=Math,Qs="#67412e",yn="#fff0bd",Hn="#efb64d",gs="#292336",jl=["#f04b31","#ffba25","#92bf43","#9e5585"],Yl=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function Bi(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function y2(i,t,e,n,s,r){let[,a,o,l]=ms(t),h=$i(t,e,n).glow.clone().multiplyScalar(1.55);for(let f of[-1,1])for(let u of[-1,1]){let d=e+f*10.7,p=n+u*13.6,g=s(d,p);if(roadDistance(t,d,p)<6||coastDistance(t,d,p)<18)continue;let _=(b,y,M)=>[d+f*b,g+y,p+M],m=(b,y,M,S,w,...E)=>i.part(b,y,..._(M,S,w),...E),A=(b,...y)=>m("box",b,...y);if(t.alien){m("cylinder",a,0,1,0,2.2,2.8,2.2),m("cylinder",l,0,2.45,0,2.45,.32,2.45);for(let b=-1;b<=1;b++){let y=b?3.4:4.25;m(t.alien==="rem"?"box":t.alien==="myco"?"round":"ball",b?o:h,0,y,b*1.45,.78,b?.7:1.44,.78)}i.blocks.push([d,p,2.45]);continue}let v=(t.id+3*f+u+8)%5,x=f===u?l:Yl[v];if(r&&f!==u){for(let b of[-1,1]){m("cliff",a,0,1,b*1.34,1,2.5,1);for(let y of[.35,1.73])m("cylinder",gs,0,y,b*1.34,1.02,.19,1.02)}i.blocks.push([d,p,2.45]);continue}for(let b of[-1,1])i.bar(a,_(-2,0,b*3.6),_(-2,5.8,b*3.6),.15),i.bar(a,_(2,0,b*3.6),_(2,7.3,b*3.6),.17),i.bar(Qs,_(-2,5.8,b*3.6),_(2,7.3,b*3.6),.15);for(let b=0;b<8;b++){let y=b-4,M=b%2?yn:x;Bi(i,_(-2.4,5.7,y),_(2.45,7.51,y),_(2.45,7.51,y+1),_(-2.4,5.7,y+1),M),i.tri(_(-2.4,5.7,y),_(-2.4,5.7,y+1),_(-2.4,5,y+.5),M)}A(a,-.9,.92,0,2.3,2,7);for(let b of[.32,1.91])A(Hn,-2.11,b,0,.15,.12,7.1);for(let b=-1;b<=1;b++){A("#b07642",-1,2.1,b*2.23,2,.42,2.11);let y=jl[(v+b+1)%4];for(let M=0;M<5;M++)m("ball",y,-1+.49*Ge(M*1.57),M===4?2.99:2.53,b*2.23+.5*Se(M*1.57),.41,.39,.4)}m("ball",h,-2.15,4.68,3.61,.52,.77,.52),m("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([d,p,3.97])}for(let f of[-1,1])for(let u of[-1,1]){let d=e+f*11.5,p=n+u*47,g=s(d,p);if(!(roadDistance(t,d,p)<7||coastDistance(t,d,p)<15)){i.part("cliff",a,d,g+1,p,1.8,2.4,1.8),i.part("cylinder",Hn,d,g+2,p,1.61,.15,1.61),r||(i.bar(a,[d,g+1,p],[d,g+9,p],.21),i.part("round",h,d,g+9,p,.81,1.3,.81),i.part("roof",o,d,g+10.4,p,1.41,1,1.41));for(let _=0;_<9;_++){let m=_*2.4,A=d+Ge(m)*1.38,v=p+Se(m)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",A,g+2.4,v,.89,.78,.89),i.part("ball",_%2?yn:jl[t.id%4],A,g+3.15,v,.47,.5,.46)}i.blocks.push([d,p,2.06])}}}function b2(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let c of[-5,0,5])for(let h of[-11,0,11])if(coastDistance(t,s+c,r+h)>-4)return!1;let a=Yl[(t.id+n+1)%5],o=(c,h,f)=>[c+s,h,f+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let c=1;c<l.length;c++){let h=(f,u,d)=>{let[p,g,_]=l[f];return o(g*u*(.73+.27*d),-1.3+d*(_+1.3),p)};for(let f of[-1,1]){for(let u=0;u<4;u++)Bi(i,h(c,f,u/4),h(c-1,f,u/4),h(c-1,f,(u+1)/4),h(c,f,(u+1)/4),[Qs,a,yn,a][u]);i.bar(Hn,h(c,f,1),h(c-1,f,1),.14)}Bi(i,h(c,1,1),h(c,-1,1),h(c-1,-1,1),h(c-1,1,1),"#bf8749")}i.bar(Qs,o(0,1,0),o(0,19,0),.26),i.bar(Qs,o(0,4,-8),o(0,4,7),.17);for(let c of[-1,1]){i.bar(gs,o(0,17,0),o(0,3.3,c*9),.069);for(let h=0;h<6;h++){let f=(u,d)=>o(n*Se(u*ln/6)*1.14,4+u*2.08,c*(.3+d*(6-u)));Bi(i,f(h,0),f(h,1),f(h+1,1),f(h+1,0),h===3||c<0&&h===1?a:yn)}i.bar(Qs,o(0,2.8,c*7),o(-n*7.2,2.5,c*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var v2={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},f8={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function Er(i){return i.alien?i.culture:Object.keys(v2).find(t=>v2[t].includes(i.id))||"human"}function _2(i){return i.alien?i.tradition:f8[Er(i)]||""}var h8=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]],s0={town:["trader","gardener","artisan","porter","scholar","watch"],capital:["watch","envoy","scholar","trader","watch","artisan"],ward:["gardener","porter","artisan","scholar","trader","watch"],farm:["gardener","porter","gardener","trader"],port:["sailor","porter","trader","sailor","watch","artisan"]};function ua(i,t,e,n,s,r,a="balanced"){let o=(Math.abs(Math.round((r?.x||0)*7+(r?.z||0)*17))+e.id*199+t*313)%991,l=s0[r?.kind]||s0.town,c=s?"traveler":t===2||t===3?"neighbor":l[(t+e.id)%l.length],h=!s&&t>0&&(t+e.id)%6===2,f=!s&&t>1&&(t+e.id)%7===4&&!h&&c!=="watch",u=s?2:c==="envoy"?3:c==="scholar"||c==="watch"?2:c==="trader"?1:0,d=["han","edo","chola","khmer","malay"].includes(e.culture),p=["nile","babel","hellas","roma","sahel","sumer","swahili"].includes(e.culture),g=["loft","salon","tudor","colonial","guild","white","stone"].includes(e.culture),_=e.wet||["rain","squall"].includes(e.weather),m=e.cold||["arctic","fjord","rus","ger"].includes(e.culture),[A,v,x,b,y]=ms(e),M=a==="ultra",S=a==="lite",w=n==="centaur",E=n==="reef",P=n==="dwarf",F=n==="giant",T=E?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,L=h8[T][(t+e.id)%6],I=s?.hair||(h?"#d4cfcc":["#4c2932","#201a34","#984132","#e4ac4d","#323f60","#8a5078"][o%6]),D=Yl[(t+e.id)%5],V=["#713321","#b36b32","#e4c5a7"][t%3];if((i.paintedPeople||i.realPeople)&&!w){let K=i.paintedPeople?Zh:Fh,rt=s?!!(s.style%2):(t+e.id)%2===0,mt=h?"#9590a1":s?.hair||["#301e31","#3e2330","#8f4233","#b96b35","#22182c","#301a20"][o%6];return K({hero:!1,i:t,seed:o,job:c,elder:h,youth:f,kind:n,guest:s,rank:u,east:d,draped:p,tailored:g,rain:_,rugged:m,rich:M,plain:S,b:e,base:A,leather:v,tile:x,local:b,edge:y,skin:L,hair:mt,coat:D,iris:e.cold?"#3178a3":t%2?"#33857a":"#9b5437",look:(o+3*t)%7,female:rt,quality:a}).group}let N=new jt,k=new i,C=n==="broad"?1.62:n==="slender"?.68:P?1.25:w||s?1:c==="porter"?1.26:c==="watch"?1.17:[.89,1,1.13,.96,1.24][o%5],O=n==="stride"?4.9:P?1.29:w?2.65:1.8,z=O-1.8+(w?.65:0),U=n==="reach"?2.98:1.4,R=(K,rt,mt,yt,Ct,Nt,Gt,Lt)=>{if(K==="ball"&&Ct>.5&&Nt<.34&&Lt<.17){let qt=Xt=>[mt+Nt*Ge(Xt),yt+z+Gt*Se(Xt),Ct];for(let Xt=0;Xt<6;Xt++)k.tri([mt,yt+z,Ct+Lt],qt(Xt*ln/3),qt((Xt+1)*ln/3),rt)}else k.part(K,rt,mt,yt+z,Ct,Nt,Gt,Lt)},H=(K,rt,mt,yt,Ct=yt)=>{let Nt=[rt[0]+yt,rt[1],rt[2]],Gt=[mt[0]+Ct,mt[1],mt[2]];for(let Lt=1;Lt<=6;Lt++){let qt=yt*Ge(Lt*ln/3),Xt=yt*Se(Lt*ln/3),ue=[rt[0]+qt,rt[1],rt[2]+Xt],ri=[mt[0]+qt*Ct/yt,mt[1],mt[2]+Xt*Ct/yt];k.tri(Nt,ue,Gt,K),k.tri(Gt,ue,ri,K),Nt=ue,Gt=ri}},W=s?.coat||(c==="watch"?x:c==="envoy"?b:[b,Yl[o%5],x,A,"#287780","#754875","#ca4149"][(o+3*t)%7]),Y=c==="porter"?v:p||d?"#262341":["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],J=E?"#205167":I,$=u>=2?y:c==="sailor"?"#f4f3fc":["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],B=E?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",X=(K,rt=8)=>{for(let mt=1;mt<K.length;mt++){let yt=([qt,Xt,ue,,ri=0],oi)=>[Xt*Se(oi),qt+z,ri+ue*Ge(oi)],Ct=K[mt-1],Nt=K[mt],Gt=yt(Ct,0),Lt=yt(Nt,0);for(let qt=1;qt<=rt;qt++){let Xt=2*ln*qt/rt,ue=yt(Ct,Xt),ri=yt(Nt,Xt);k.tri(Gt,ue,Lt,Ct[3]),k.tri(ue,ri,Lt,Ct[3]),Gt=ue,Lt=ri}}},Q=(K,rt,mt,yt)=>k.tri([rt[0],rt[1]+z,rt[2]],[mt[0],mt[1]+z,mt[2]],[yt[0],yt[1]+z,yt[2]],K),j=!P&&!w&&!F&&n!=="moss",G=f?.715:j?.596:w?.69:P?.87:.74,nt=n==="stride"?1.11:j?1.55:w?1:P?1.08:1.32,lt=j?f?.75:.81:w?.92:.96,ot=K=>K<O?K*nt:O*nt+(K-O),tt=s?s.style%7:(o+3*t)%7,it=!P&&!w&&!f&&(p||u===3||tt===1||tt===5||m&&t%2),ft=w?2.1:P?1.65:it?.66:e.cold?1.29:1.5,Z=C*(it?1.21:t%3===1?1.09:.94);X([[ft,Z,.79*C,Y],[ft+.11,Z,.8*C,$],[ft+.19,.98*Z,.79*C,W],[2.05,.85*C,.67*C,W],[2.22,.75*C,.59*C,Y],[2.5,.71*C,.57*C,W],[2.74,.7*C,.56*C,W],[3.23,.93*C,.71*C,W],[3.58,.74*C,.5*C,yn],[3.84,.26,.27]]),n==="broad"&&R("round",W,0,2.88,0,1.54,.91,1.2),R("ball",Hn,0,2.36,.69*C,.21,.17,.12);for(let K=0;K<8;K++){let rt=(mt,yt,Ct)=>[Z*Ct*Se(ln*mt/4),ft+yt,.83*C*Ct*Ge(ln*mt/4)];Q(K%2?$:yn,rt(K,.18,1.01),rt(K+1,.18,1.01),rt(K+.5,it?.51:.31,.946))}if(tt===3||it||d)for(let K of[-1,1])Q(Y,[K*.62*C,3.57,.57*C],[K*.26*C,3.44,.75*C],[-K*.48*C,2.29,.66*C]),Q($,[K*.77*C,2.51,.09*C],[K*.73*C,2.21,.31*C],[0,2.35,.81*C]);R("ball",e.cold?yn:Y,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let K of[-1,1])Q($,[K*.87*C,3.58,.4],[K*.44*C,3.67,.72],[0,3.13,.78*C]),Q(yn,[K*.44*C,3.67,.72],[0,3.55,.79],[0,3.13,.78*C]),Q($,[0,3.22,.79*C],[K*.25,2.77,.77*C],[K*.07,2.87,.8*C]);if(R("ball",Hn,0,3.2,.84*C,.17,.17,.12),s||_||u>=2||tt===4)for(let K of[-1,1]){let rt=(mt,yt)=>[K*(.045+mt*(.86+yt*.44))*C,3.52+z-yt*(s?2.28:1.81)+mt*yt*.32,(-.69-.55*yt+.44*mt*mt+.08*Ge(mt*12))*C];for(let mt=0;mt<6;mt++){let yt=mt/6,Ct=(mt+1)/6;Bi(k,rt(yt,0),rt(Ct,0),rt(Ct,.9),rt(yt,.9),mt%3?W:Y),Bi(k,rt(yt,.9),rt(Ct,.9),rt(Ct,1),rt(yt,1),$),k.tri(rt(yt,.91),rt(Ct,.91),rt((yt+Ct)/2,.74),Hn)}}if(c==="artisan"||c==="gardener"){let K=c==="gardener"?"#fff1bd":v;for(let rt of[-1,1]){let mt=(yt,Ct,Nt)=>[rt*yt*C,Ct+z,Nt*C];Bi(k,mt(0,2.29,.81),mt(.51,2.29,.64),mt(.73,ft+.08,.71),mt(0,ft+.08,.95),K),Bi(k,mt(0,2.96,.81),mt(.3,3.06,.78),mt(.45,2.45,.64),mt(0,2.45,.82),K),k.tri(mt(0,2.09,.89),mt(.5,2.08,.79),mt(.25,1.79,.88),Y)}}else if(u>=2)for(let K of[-1,1]){R("ball",c==="watch"?"#465677":$,K*.89*C,3.48,0,.56,.34,.57);for(let rt=-2;rt<=2;rt++){let mt=(yt,Ct)=>[K*(.88*C+.58*Ge(yt)),Ct,.62*Se(yt)];Q(Hn,mt(rt*.49-.26,3.53),mt(rt*.49+.26,3.53),mt(rt*.49,3.05+.08*Ge(rt*3)))}}else if(!s){let K=c==="porter",rt=C*(_?1.21:.92);R("box",v,0,2.76,-rt,K?1.47:1.16,K?1.56:.83,.67),R("box",$,0,2.96,-rt-.34,K?1.48:1.19,.19,.065),R("ball",Hn,0,2.93,-rt-.41,.14,.16,.072),K&&k.bar(yn,[-.89,3.61+z,-rt],[.89,3.61+z,-rt],.22)}if(d||p||u===3){let K=.84*C;for(let rt of[-1,1]){let mt=(yt,Ct)=>[rt*K*(.24+.24*yt+.29*Ct),2.48+z-Ct*(it?1.65:1.12),C*(.76+.19*Ct-.11*yt)];Bi(k,mt(0,0),mt(1,0),mt(1,.87),mt(0,.97),Y),Bi(k,mt(0,.97),mt(1,.87),mt(1,.91),mt(0,1),$)}}if(M||u===3)for(let K=0;K<7;K++){let rt=(K-3)*.34;R("ball",K%2?y:Hn,.91*C*Se(rt),3.26-.17*Ge(rt),.83*C*Ge(rt),.068,.097,.068)}X([[3.55,.33,.31,L],[4.04,.29,.29,L]]);let q=k.p.length,at=h?"#fff3e3":E?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];X([[3.77,.08,.21,L,.43],[3.94,.49,.54,L,.27],[4.18,.76,.78,L,.126],[4.4,.91,.86,L,.096],[4.74,1,.94,L,.045],[5.16,.94,.88,L],[5.6,.28,.22]],16),X([[3.92,.55,.28,J,-.52],[4.71,1.08,.84,J,-.32],[5.32,1.15,1.07,J,-.13],[5.81,.82,.76,J,-.13],[6.03,0,0,J,-.13]],10);let ht=(K,rt,mt,yt,Ct,Nt,Gt)=>{let Lt=[K-Gt,rt,mt],qt=[K+Gt,rt,mt],Xt=[K+.31*yt,rt+Ct*.34,mt+Nt*.34+(mt>0?.15:-.15)],ue=[K+yt,rt+Ct,mt+Nt];Q(J,Lt,Xt,ue),Q(J,qt,ue,Xt),Q(J,Lt,qt,Xt),Q(at,Lt,[Xt[0],Xt[1]+.09,Xt[2]],Xt)};for(let K=-3;K<=3;K++){let rt=.295*K,mt=-1.22+rt*rt*.6;ht(rt,5.29,mt,tt===2?.43:.2*Se(K),tt===2?-1.94+.6*Math.abs(rt):-1.03+.18*Se(t+K),-.16,.26)}if(tt===1||tt===4)for(let K of tt===1?[1,-1]:[1]){R("ball",J,K*.93,5.26,-.66,.51,.56,.52),R("ball",$,K*.96,4.99,-.76,.46,.19,.45);for(let rt=-1;rt<=1;rt++)ht(K*.99+rt*.19,4.99,-.82,K*(.38+rt*.16),-1.71+.35*rt,-.38,.33)}let dt=f?.125:c==="watch"?-.052:[.012,.083,.057,.101][o%4],ut=f||o%3===1,_t=k.p.length;for(let K of[-1,1]){let rt=(yt,Ct,Nt=0)=>[K*yt,4.53+(Ct-4.53)*(ut?1.18:h?.68:.91)+z,1.004-.5*yt*yt+Nt],mt=c==="watch"?.088:(tt%3-1)*.065;for(let yt=0;yt<6;yt++){let Ct=(Gt,Lt)=>rt(.115+Gt*.092,4.53+mt*Gt/6+Lt*.159*Se(ln*Gt/6),.019);Bi(k,Ct(yt,-1),Ct(yt+1,-1),Ct(yt+1,1),Ct(yt,1),"#fff9ed");let Nt=Gt=>rt(.115+Gt*.092,4.558+mt*Gt/6+.19*Se(ln*Gt/6),.049);Bi(k,Nt(yt),Nt(yt+1),Ct(yt+1,1),Ct(yt,1),gs)}k.tri(rt(.54,4.66,.06),rt(.75,4.639+mt,.04),rt(.65,4.52+mt,.04),gs);for(let[yt,Ct,Nt,Gt,Lt]of[[gs,4.53,.148,.178,.059],[B,4.51,.122,.139,.083],[gs,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let qt=yt==="#ffffff"?.36-K*.052:.36,Xt=ue=>rt(qt+Nt*Ge(ue*ln/4),Ct+Gt*Se(ue*ln/4),Lt);for(let ue=0;ue<8;ue++)k.tri(rt(qt,Ct,Lt+.008),Xt(ue),Xt(ue+1),yt)}}let bt=k.p.length;Q(L,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),Q("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]);for(let K of[-1,1])if(Q("#762e46",[K*.216,4.105+dt,.928],[0,4.11,.945],[0,4.092-.33*dt,.947]),h){Q("#824545",[K*.6,4.38,.827],[K*.81,4.42,.659],[K*.57,4.347,.842]);for(let rt=0;rt<3;rt++)ht(K*(.19+.152*rt),4.098,.924-rt*.085,K*.12,-.64+rt*.14,-.16,.201)}else if(ut)for(let rt=0;rt<3;rt++)R("ball","#ba604b",K*(.32+rt*.083),4.31+.027*Se(rt*2),.934-.037*rt,.029,.024,.018);if(tt===5||tt===6||tt===3)for(let K=-4;K<=4;K++){let rt=K*.348,mt=K%2?.3:-.28,yt=(Ct,Nt)=>[Se(rt+Ct)*(1.13+.19*Nt)+.31*Se(Nt*4+mt)*Nt,5.41-Nt*(tt===3?2.47:3.37)+Nt*mt,-Ge(rt+Ct)*(1.17+.87*Nt)-.3*Nt];for(let Ct=0;Ct<4;Ct++){let Nt=Ct*.25,Gt=Nt+.25;for(let Lt of[-1,1])Bi(k,yt(0,Nt),yt(Lt*.24*(1-Nt*Nt),Nt),yt(Lt*.24*(1-Gt*Gt),Gt),yt(0,Gt),Lt===1&&Ct===1?at:J)}}for(let K of[-1,1]){if(R("ball",L,K*.96,4.44,0,.17,.26,.16),tt%2===0&&R("ball",Hn,K*.995,4.24,.12,.083,.16,.092),Q(J,[K*.14,4.87,.994],[K*.6,4.98-.055*(tt%3),.835],[K*.32,4.955,.967]),R("ball",T===1?"#9d5257":"#e98c82",K*.61,4.275,.73,.132,.064,.053),Q(J,[K*.66,5.36,.65],[K*1.063,5.12,.27],[K*.865,4.24,.59]),Q(J,[K*.66,5.36,.65],[K*.865,4.24,.59],[K*.73,4.81,.76]),E){for(let rt=0;rt<3;rt++){let mt=4.23+z+rt*.26;k.tri([K*.69,mt,.17],[K*1.64,mt+.29+rt*.21,-.36],[K*.71,mt+.39,0],"#ff945b"),R("ball",yn,K*.57,4.36+rt*.12,.64,.057,.042,.047)}R("ball",Hn,K*.84,4.09,0,.13,.23,.13),k.tri([0,2+z,-2.1],[K*1.05,2.4+z,-3.18],[0,2.06+z,-2.93],L)}(F||P||w)&&R("ball",Hn,K*.89,3.55,0,.42,.29,.51)}if(!P&&!F){dt>.08&&Q("#fff0cf",[-.14,4.136,.946],[0,4.101,.956],[.14,4.136,.946]);for(let K=-2;K<=2;K++){let rt=K*.345;ht(rt,5.46,1.017-rt*rt*.57,tt===2?.255:-.16+.04*K,-.53+.14*Ge(K+tt),.066,.29)}}if(n==="plume"){for(let K of[-1,1])for(let rt=0;rt<5;rt++){let mt=K*(1.4+rt*.35),yt=4.6-rt*.44;k.bar(rt%2?yn:"#8acce9",[K*.44,3.21,-.63],[mt,yt,-1.73],.26),k.tri([K*.44,3.21,-.63],[mt,yt,-1.73],[mt+K*.23,yt+.79,-1.98],yn)}R("cylinder",Hn,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let K of[-1,1]){k.bar(Qs,[K*.49,5,0],[K*.91,6.92,-.14],.14),k.bar(Qs,[K*.75,6.09,0],[K*1.54,6.45,0],.11);for(let[rt,mt]of[[.91,6.92],[1.54,6.45],[.48,5.93]])R("round",e.cold?yn:"#80bf53",K*rt,mt,0,.43,.34,.41);R("ball","#fec451",K*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let K=-2;K<=2;K++)R("cone",K%2?"#55f1ed":"#c38bff",K*.38,5.86-.17*Math.abs(K),0,.34,2.1-.3*Math.abs(K),.34);for(let K of[-1,1])R("cliff","#6386b6",K*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){R("round",yn,0,5.38,0,1.77,.31,1.61),R("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let K=0;K<8;K++)R("ball",yn,1.37*Se(K*.785),6.16,1.22*Ge(K*.785),.24,.17,.24)}else if(E)R("cone","#ed6345",0,5.65,0,.43,1.37,.65),R("ball",L,0,2.16,-1.38,.49,.51,1.37);else if(F||P)if(R("round",I,0,3.99,.66,.79,.62,.47),R("ball",L,0,4.26,.97,.23,.17,.19),R("cliff",P?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),R("cylinder",Hn,0,5.17,0,1.12,.15,1.08),F)for(let K of[-1,1])R("cone",yn,K*.85,5.83,0,.24,1.26,.24);else R("ball","#ffdd59",0,5.49,1,.28,.27,.16);else if(m)R("round",W,0,5.56,-.13,1.14,.72,1.05),R("ball",yn,0,6.22,-.13,.32,.35,.31),R("cylinder",yn,0,5.23,0,1.17,.24,1.15);else if(!s&&(d&&(_||t%2)||c==="gardener")){X([[5.14,1.02,1.01,Y],[5.01,2.03,2.03,"#d19546"],[5.27,1.76,1.76,"#ffe398"],[6.18,.08,.08]],12);for(let K=0;K<12;K++){let rt=K*ln/6;Q(v,[0,6.24,0],[2.03*Se(rt),5.08,2.03*Ge(rt)],[2.03*Se(rt+.055),5.08,2.03*Ge(rt+.055)])}}else if(!s&&(p||e.dry)){X([[5.08,1.11,1.09,b],[5.26,1.31,1.26,yn],[5.61,1.36,1.29,A],[6.01,1.04,1.05,yn],[6.31,0,0]],10),R("ball",y,0,5.41,1.29,.24,.27,.097);for(let K of[-1,1])Q(A,[K*.71,5.52,-.94],[K*1.27,5.6,-.36],[K*1.41,3.34,-1.64])}else!s&&g?X([[5.19,1.57,1.53,Y],[5.34,1.58,1.56,gs],[5.36,1.18,1.16,$],[5.62,1.17,1.16,Y],[u>1?6.99:6.22,1.19,1.18,Y],[u>1?7:6.23,0,0]],10):!s&&d?(R("round",J,.03,6.22,-.41,.61,.69,.66),R("cliff",$,0,5.94,-.41,.56,.26,.6),k.bar(Hn,[-1.25,5.73+z,-.49],[1.36,6.26+z,-.43],.066),R("ball","#ff596d",1.34,6.26,-.43,.36,.37,.32)):(t%2||e.dry)&&(R("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),R("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),R("cylinder",W,0,5.41,0,1.18,.16,1.18));if(!s&&(u>=2||M)&&!F&&!P){let K=o%2?1:-1;for(let rt=0;rt<3;rt++){let mt=K*(.96+rt*.18),yt=5.36-rt*.25;R("ball",rt===1?Hn:$,mt,yt,.77,.21,.21,.19),Q($,[mt-.2,yt,.83],[mt+.19,yt,.82],[mt+K*(.79+.26*rt),yt+1.69-rt*.27,.1])}}if(s){let K=s.style%4;for(let rt=-K-1;rt<=K+1;rt++){let mt=rt*.33,yt=.21,Ct=(Gt,Lt)=>[Se(mt+Gt)*(1.15+Lt*.18),5.33+z+Lt,Ge(mt+Gt)*(1.14+Lt*.24)],Nt=Ct(.18,.68+.28*Ge(rt*2)+.14*K);k.tri(Ct(-yt,0),Nt,Ct(0,.23),Hn),k.tri(Ct(0,.23),Nt,Ct(yt,0),W)}R("round",$,0,5.48,1.25,.14,.21,.085)}let At=k.p.length,gt=At;w&&(k.part("round",V,0,2.78,-1.46,1.06,1.08,2.43),k.part("ball",V,0,2.79,-3,1.04,1.14,1.2),k.part("cliff",D,0,3.25,-1.58,1.16,1,1.18),k.part("cylinder",Hn,0,3.49,-1.58,1.17,.12,1.18),k.bar(I,[0,3.06,-3.66],[0,1.23,-4.78],.38));let pt=Array(k.p.length).fill(0);for(let K=_t;K<bt;K+=3)pt[K]=3,pt[K+1]=4.54+z;function Tt(K,rt,mt){for(;pt.length<k.p.length;)pt.push(K,rt,mt)}for(let K of[-1,1]){for(let Lt of w?[0,-3]:[0]){let qt=K*(w?.64:.4*C),Xt=w?V:gs,ue=[qt,O*.53,Lt+.074];H(Xt,[qt,O,Lt],ue,w?.35:.323,w?.24:.216),H(Xt,ue,[qt,.31,Lt],w?.24:.218,.18),w||(H(Qs,[qt,.2,Lt],[qt,.79,Lt],.21,.266),k.part("ball",$,qt,.79,Lt,.283,.082,.286)),w?k.part("ball",gs,qt,.24,Lt+.1,.36,.28,.52):s2(k,qt,Lt,gs,Qs,$),w&&k.part("ball",yn,qt,.68,Lt,.3,.32,.32),Tt(Lt?-K:K,O,Lt)}let rt=-K*C,mt=3.57+z,yt=U*(j?1.34:1.14),Ct=[rt*1.16,mt-yt*.55,-.075],Nt=[rt*1.21,mt-yt,.19];k.part("ball",W,rt*.84,mt-.24,0,.36,.39,.345),H(W,[rt*.82,mt-.16,0],Ct,.336,.224),H(Y,Ct,[rt*1.17,mt-yt*.65,.012],.266,.267),H($,[rt*1.17,mt-yt*.65,.012],[rt*1.177,mt-yt*.7,.04],.27,.274),H(e.cold?W:L,[rt*1.17,mt-yt*.68,.02],Nt,.206,.128);let Gt=e.cold?Y:L;if(k.part("round",Gt,...Nt,.165,.209,.19),!S){let[Lt,qt,Xt]=Nt;H($,[Lt,qt+.19,Xt-.036],[Lt,qt+.26,Xt-.061],.17,.18);for(let ue=0;ue<4;ue++){let ri=Xt-.111+.075*ue;H(Gt,[Lt,qt-.09,ri],[Lt+K*.068,qt-.288+.027*Math.abs(ue-1),ri+.027],.056,.04)}}if(k.part("ball",Gt,Nt[0]+K*.112,Nt[1]-.024,.31,.088,.123,.105),!S&&K===1&&!s){let[Lt,qt,Xt]=Nt;if(c==="neighbor")k.part("ball",jl[(t+e.id)%4],Lt,qt-.18,Xt+.16,.22,.23,.22),k.tri([Lt,qt-.32,Xt+.19],[Lt+.32,qt-.34,Xt+.21],[Lt+.21,qt-.51,Xt+.18],"#8bb649");else if(c==="watch"||c==="scholar")k.bar(v,[Lt,qt-.94,Xt],[Lt,qt+1.42,Xt],.057),k.part("ball",c==="watch"?"#ffcd62":b,Lt,qt+1.54,Xt,.24,.42,.24),k.part("cone",Y,Lt,qt+1.98,Xt,.31,.33,.31);else if(c==="gardener"||c==="trader"){k.part("cliff","#b4703d",Lt,qt-.42,Xt+.38,.47,.58,.44);for(let ue=0;ue<3;ue++)k.part("ball",jl[(ue+t)%4],Lt+Ge(ue*2)*.24,qt-.12,Xt+.38+Se(ue*2)*.24,.18,.19,.18)}else c==="artisan"&&k.part("box",gs,Lt,qt-.21,Xt+.27,.26,.26,.63)}Tt(2*K,mt,0)}let It=3.77+z;for(let K=0;K<k.p.length;K+=3){let rt=K>=q&&K<At;if(w&&K>=gt&&!pt[K])continue;let mt=rt?G:lt;k.p[K]*=mt,k.p[K+2]*=mt,k.p[K+1]=rt?ot(It)+.09+(k.p[K+1]-It)*G:ot(k.p[K+1]),pt[K]&&(pt[K+1]=rt?ot(It)+.09+(pt[K+1]-It)*G:ot(pt[K+1]),pt[K+2]*=mt)}let Dt=k.finish(),Pt=Dt.material.clone(),kt={value:0},Ft={value:0},Wt={value:0};Dt.geometry.setAttribute("hinge",new Qt(pt,3));let ct=Pt.onBeforeCompile;Pt.onBeforeCompile=K=>{ct?.call(Pt,K),K.uniforms.stride=kt,K.uniforms.blink=Ft,K.uniforms.wave=Wt,K.vertexShader=`attribute vec3 hinge; uniform float stride,blink,wave;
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
  `)},Dt.material=Pt,Dt.castShadow=!1,N.add(Dt),N.userData.stride=kt,N.userData.blink=Ft,N.userData.trade=c,N.userData.gesture=Wt;let Mt=s?.88+.048*(t%4):f?.754:h?.89:.927+.038*(o%5);return N.scale.setScalar(Mt*(F?2.13:P?.69:w?1.18:1)),N}function u8(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(Er(i)==="giant"?.5:1)))}function M2(i,t,e,n="balanced"){let s=[],r,a,o;return(l,c,h,f,u=n,d)=>{let p,g=1/0;if(c)for(let y of c.districts){if(!s0[y.kind])continue;let M=h-c.x-y.x,S=f-c.y-y.z,w=y.kind==="capital"?255:174,E=(M*M+S*S)/(w*w);if(E>=1)continue;let P=E*(y===r?.81:1);P<g&&(g=P,p=y)}if(!p){for(let y of s)y.visible=!1;return}if(r!==p||o!==u){for(let y of s)i.remove(y),y.children[0].geometry.dispose(),y.children[0].material.dispose();r=p,o=u,a=Er(c)==="giant",s=[]}let _=p.kind==="ward",m=p.kind==="farm",A=p.kind==="capital",v=u8(c,p),x=Ge(l*ln/180),b=u==="lite"?Math.max(3,Math.ceil(v*.64)):v;for(;s.length<b;){let y=c.alien?Xl(t,s.length,c,u):ua(t,s.length,c,Er(c),null,p,u);c.alien&&o2(y.children[0],c.alien),s.push(y),i.add(y)}for(let y=0;y<b;y++){let M=s[y],S=M.userData,w=S.trade;if(M.visible=y<2||w==="watch"||x>-.12-.085*((y+c.id)%7),!M.visible)continue;let E=w==="neighbor",P=p.kind==="town"&&y>=2&&(w==="trader"||w==="gardener"||w==="artisan"),F=_?p.end/2-3:E?28:m?44:A?94:P?9+Math.floor(y/2)*1.92:y<2?45:y<6?49:p.kind==="port"?48+y*.72:51+Math.floor(y/2)*1.67,T=!E&&(A?y%3!==0:!m&&!_&&!P&&y%2),L=F*ln/4.1,I=E?8:P?7.5:w==="watch"?1.8:3.7,D=((E?2:y)*2.4+1.02+ln/2)/ln,V=l+D*L+Math.floor(D)*I,N=Math.floor(V/(L+I)),k=V-N*(L+I),C=N*ln-ln/2+Math.min(1,k/L)*ln,O=Math.max(0,Math.min(1,(k-L)*3,(L+I-k)*3)),z=E?(y===2?-1:1)*(a?3.15:2.46):P?(y%2?1:-1)*(5.33+.42*O):(a?3:4)*Ge(C),U=F*Se(C);if(p.kind==="town"&&y>0)for(let X=0;X<y;X++){if(!s[X].visible)continue;let Q=s[X].position,j=Q.x-c.x-p.x,G=Q.z-c.y-p.z,nt=U-(T?j:G),lt=z-(T?G:j);if(nt*nt+lt*lt<3.24){let ot=Math.abs(z)>4.5?-Math.sign(z):lt>=0?1:-1;z=Math.max(-5.8,Math.min(5.8,z+ot*(1.8-Math.sqrt(nt*nt+lt*lt))))}}let R=p.x+(T?U:z),H=p.z+(T?z:U);_&&([R,H]=p.point(F+6+U,z)),A&&(T?H+=y%3===1?-24:104:H+=43),m&&(H+=21);let W=c.alien&&y===0&&p.kind==="town";W&&(R=p.x,H=p.z+45);let Y=W?0:Se(5.2*l/M.scale.x+y)*(.11+.37*Math.abs(Ge(C)))*(1-O),J=T?Math.atan2(F*Ge(C),-4*Se(C)):Math.atan2(-4*Se(C),F*Ge(C))+(_?Math.atan2(p.dx,p.dz):0),$=E?-Math.sign(z)*ln/2+(_?Math.atan2(p.dx,p.dz):0):P?Math.sign(z)*ln/2:J+.83;M.position.set(c.x+R,e(c,R,H)+.14,c.y+H),M.rotation.y=J+O*Math.atan2(Se($-J),Ge($-J)),W&&d&&d.copy(M.position),W&&(M.rotation.y=({velshari:1.13,skaari:-1.14,stone:1.04,rem:.39,thal:.23,arb:.22}[c.alien]||0)+.105*Se(.68*l)),M.children[0].position.y=.075*Math.abs(Y),S.stride.value=Y,S.clock&&(S.clock.value=l);let B=E&&u!=="lite"&&Math.abs(Se((l+3)*ln/180))<.43;S.gesture.value=O*(B?.65+1.98*Math.max(0,Se(2*l+y)):E?.66+.49*Se(4*l+y*3):w==="artisan"?.85+.47*Se(l*7):P?1.04+.26*Se(l*3):.44+.16*Se(l*4)),S.blink.value=Math.max(0,.95-Math.abs((l+y*1.37)%(3.36+.31*(y%5))-2.24)*11),S.move?S.move(l,5.2*l/(M.scale.z*(S.stepScale||1))+y,k>=L?0:.48*Math.hypot(Ge(C),(E||P?0:(a?3:4)/F)*Se(C))):M.scale.y=M.scale.x*(1+.012*Ge(4*l+y))}}}var{PI:bn,sin:we,cos:Gn}=Math,Cs=2*bn,me="#ffbe3f",Qi="#fff2a3",Wn="#121733",Ai="#1d4265",r0="#f32c23",ei="#6a3026",Ar="#a1502e",da="#197d85",d8="#fff1c7";function Tn(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function Zl(i,t,e){for(let n=0;n<8;n++){let s=n*bn/4,r=(a,o)=>t(we(a)*e*o,Gn(a)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),Qi),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),me)}}function w2(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let l=a*(o?8:4);for(let c=0;c<s.count;c++){let h=r[c*3],f=r[c*3+1],u=r[c*3+2],d=e?-h/6:(-.58-u)/3,p=we(l-6*d)*d;e?s.setXYZ(c,h,f+.24*p,u+.73*p):s.setXYZ(c,h+.38*p,f+.23*p+(o?.7:0)*d,u)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function S2(i,t){if(i.paintedPeople)return Kd();if(i.realPeople)return Pd();let e=new t.Group,n=new t.Group,s=[],r=[],a=[],o=[];e.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let l=new i,c=new i,h=new i,f=new i,u="#ffb888",d="#d36b55",p="#221b38",g="#493254",_="#956080",m="#15244a",A="#147a8c",v="#40dfd3",x="#d51a40",b="#8d183e",y="#ffefd4";function M(k,C,O=10){let z=([U,R,H,W],Y)=>[R*we(Y*Cs/O),U,W+H*Gn(Y*Cs/O)];for(let U=1;U<C.length;U++)for(let R=0;R<O;R++){let H=C[U-1],W=C[U];Tn(k,z(H,R),z(H,R+1),z(W,R+1),z(W,R),H[4])}}function S(k,C,O,z,U){let R=k.finish();return R.position.set(O,z,U),C.add(R),R}M(l,[[2.43,0,0,0,m],[2.64,.61,.43,0,m],[3,.56,.39,0,Ai],[3.27,.51,.38,0,m],[4.13,.72,.46,0,Ai],[4.48,.79,.39,0,m],[4.6,.31,.27,0,u],[5,.26,.26,0]],12);for(let k of[-1,1]){l.tri([0,3.38,.45],[k*.44,4.49,.4],[0,4.5,.5],y),l.tri([0,3.38,.45],[k*.66,4.11,.3],[k*.44,4.49,.4],A),l.bar(me,[0,3.38,.46],[k*.44,4.49,.41],.034),l.part("round",A,k*.74,4.35,0,.36,.23,.38),l.part("ball",me,k*.74,4.45,.02,.35,.15,.39);for(let W=0;W<3;W++)l.part("ball",me,k*(.18+.09*W),3.49+.2*W,.425,.059,.064,.052);for(let W=-3;W<=3;W++){let Y=W*.46,J=($,B)=>[k*(.74+.356*Gn($)),4.4-B,.38*we($)];l.tri(J(Y-.23,0),J(Y+.23,0),J(Y,.34+.04*Gn(W*bn)),W%2?me:Qi)}let C=new i,O=new i,z=new i,U=new i;M(C,[[-1.72,.168,.16,.08,Wn],[-1.55,.197,.19,.065,m],[-1.26,.19,.202,.034,Ai],[-1.13,.207,.204,.017,m],[-.64,.263,.294,0,m],[-.23,.288,.336,0,Wn],[.12,.217,.22,0]]),i2(O,k,Wn,Ar,ei,me),M(O,[[-.64,.218,.22,0,ei],[-.5,.256,.29,-.028,me],[-.455,.27,.3,-.029,ei],[-.322,.286,.29,-.015,Wn],[-.29,.199,.185,0,m],[.084,.185,.175,0]]),O.part("box",me,k*.196,-1.251,0,.046,.122,.18);for(let W=0;W<4;W++){let Y=-.62-.139*W;O.bar(Ar,[k*.103,Y,.19],[-k*.103,Y-.117,.196],.026)}let R=S(C,e,k*.285,3.38,0);R.rotation.z=k*.034,s.push(R),a.push(S(O,R,0,-1.61,.065)),M(z,[[-1.14,.16,.181,0,Ai],[-1.025,.193,.194,0,Wn],[-.94,.196,.208,0,Ai],[-.89,.23,.23,0,m],[-.54,.211,.216,0,Ai],[-.28,.279,.285,0,m],[0,.25,.25,0,m],[.16,.1,.13,0]]),M(U,[[-1.063,.127,.16,0,ei],[-.824,.123,.153,0,me],[-.793,.14,.165,0,da],[-.439,.211,.203,0,me],[-.398,.22,.209,0,ei],[-.293,.227,.224,0,m],[-.244,.174,.17,0,Ai],[.097,.183,.172,0]]);for(let W=0;W<3;W++)U.part("ball",Qi,k*.18,-.467-.11*W,.042,.04,.046,.045);U.part("round",ei,0,-1.01,0,.146,.203,.194),U.part("ball",me,k*.138,-.989,0,.042,.103,.104);for(let W=0;W<4;W++){let Y=.13-.083*W;U.bar(u,[0,-1.102,Y],[-k*.056,-1.303+.024*Math.abs(W-1),Y+.024],.044)}U.bar(u,[-k*.076,-.953,.126],[-k*.123,-1.114,.191],.069);let H=S(z,n,k*.763,4.332,0);H.rotation.z=k*.113,r.push(H),o.push(S(U,H,0,-1.012,0))}M(l,[[2.79,.65,.48,0,b],[2.96,.662,.5,0,x],[3.15,.6,.48,0,ei],[3.38,.6,.46,0,me],[3.42,.56,.44,0]]),l.part("box",me,.05,3.265,.5,.48,.27,.084),l.part("box",ei,.05,3.265,.56,.31,.132,.06),l.bar(ei,[-.57,4.41,-.39],[.52,3.15,-.41],.105),l.part("box",ei,.55,2.99,-.39,.53,.54,.35,-.36),l.part("box",Ar,.55,3.12,-.41,.56,.29,.4,-.36),l.part("ball",me,.61,3.06,-.61,.076,.08,.053),M(l,[[4.27,.49,.51,0,b],[4.47,.74,.62,0,x],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,b],[4.71,.25,.24,0]]),l.part("ball",x,.46,4.57,-.49,.3,.28,.27),l.part("ball",m,-.26,4.48,.59,.26,.245,.13),Zl(l,(k,C)=>[k-.26,C+4.48,.74],.225);let w=k=>[-.87+.96*k,2.68+1.096*k,-.565-.057*k];for(let[k,C,O,z]of[[0,1,.169,ei],[0,.1,.192,me],[.8,.85,.19,me],[.92,1,.192,me],[1,1.11,.131,y],[1.11,1.16,.132,Qi]])l.bar(z,w(k),w(C),O);l.part("ball",x,-.435,3.16,-.725,.111,.109,.05);for(let k=0;k<16;k++){let C=k/15;l.part("ball",k%2?me:Qi,.16+.51*C,3.211-.142*we(bn*C)+.322*C,.51-.263*C*C,.043,.038,.05)}l.part("round",v,.396,3.106,.48,.061,.116,.065);let E=S(l,n,0,0,0);M(c,[[.03,.08,.1,.36,d],[.17,.36,.36,.29,u],[.41,.638,.568,.16,u],[.8,.765,.702,.07,u],[1.19,.739,.72,.02,u],[1.5,.55,.5,0,p],[1.66,0,0,0]],16),c.part("round",p,0,.964,-.191,.84,.911,.78);let P=(k,C,O=0)=>[k,C,.783-.58*k*k+O];for(let k of[-1,1]){let U=function(R,H,W,Y,J,$){let B=X=>O(R+Gn(X)*W,H+we(X)*Y,J);for(let X=0;X<14;X++)h.tri(O(R,H,J+.012),B(X*Cs/14),B((X+1)*Cs/14),$)};c.part("ball",u,k*.716,.61,.047,.15,.215,.15),c.part("ball",me,k*.79,.437,.12,.088,.096,.086),c.part("cliff",v,k*.79,.28,.12,.065,.21,.072);let C=(R,H,W=0)=>P(k*R,H,W),O=(R,H,W=0)=>C(R,H,W+.021),z=(R,H,W=0)=>O(.108+.417*R,.066*R-.035+(H?.145:-.117)*we(bn*R)**.68,W);for(let R=0;R<10;R++){let H=R/10,W=(R+1)/10;Tn(h,z(H,0),z(W,0),z(W,1),z(H,1),"#fff9eb");let Y=J=>{let $=z(J,1,.083);return $[1]+=.022+.038*J,$};Tn(h,z(H,1,.082),z(W,1,.082),Y(W),Y(H),Wn)}U(.301,.005,.131,.15,.016,Wn),U(.301,-.009,.111,.117,.032,"#007483"),U(.301,-.051,.097,.067,.048,v),U(.301,.034,.062,.094,.061,Wn),U(.3-k*.061,.07,.041,.045,.097,"#fffff5"),U(.348,-.063,.021,.02,.087,Qi),h.tri(O(.399,.13,.082),O(.472,.067,.08),O(.599,.142,.051),Wn),h.tri(O(.429,.119,.083),O(.508,.059,.081),O(.557,.179,.049),Wn),c.tri(C(.101,.969,.014),C(.432,1.065,.013),C(.285,.969,.025),p),c.tri(C(.285,.969,.025),C(.432,1.065,.013),C(.592,1.02,.003),p);for(let R=0;R<3;R++){let H=.38+R*.056;c.tri(C(H,.569,.01),C(H+.029,.616,.011),C(H+.045,.614,.016),"#ec917e")}}c.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],d),c.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let k=0;k<8;k++){let C=(R,H)=>P(.357*R-.174,.365+.063*(2*R-1)**2+.023*R-(1-R)*R*H,-.024),O=k/8,z=(k+1)/8;Tn(c,C(O,0),C(z,0),C(z,.302),C(O,.302),"#7f283d");let U=R=>{let H=C(R,.138);return H[2]+=.014,H};c.tri(C(O,0),C(z,0),U((O+z)/2),y)}function F(k,C,O,z,U,R){let[H,W,Y]=k,J=[H+(C[0]-H)*.39+z,W+(C[1]-W)*.42,Y+(C[2]-Y)*.39+U],$=G=>[J[0]+G*O*U/.22,J[1],J[2]-G*O*z/.22],B=$(-1),X=$(1),Q=[J[0]+z*.43,J[1],J[2]+U*.43];c.tri(k,B,Q,R),c.tri(k,Q,X,p),c.tri(B,C,Q,p),c.tri(Q,C,X,R),c.tri(B,k,X,p),c.tri(B,X,C,p);let j=G=>Q.map((nt,lt)=>nt+(C[lt]-nt)*G+(lt===0?z:lt===2?U:0)*.046);c.tri(B,j(.06),j(.19),_)}for(let k=-5;k<=5;k++){let C=bn+k*.324;F([.68*we(C),1.42,.67*Gn(C)-.13],[1.02*we(C+.19),.13+.23*Gn(k*2),1.05*Gn(C+.19)-.09],.251,.213*we(C),.213*Gn(C),k%3?g:_)}for(let[k,C,O]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])F([k,1.61,.51],[C,O,.86-.88*C*C],.191,.05,.226,g);M(c,[[1.37,.92,.85,0,b],[1.64,.918,.86,0,x],[1.75,.89,.847,0,m],[2.05,.808,.741,0,Wn],[2.16,.04,.04,0]],14);let T=(k,C,O=0)=>{let z=.5+.5*Gn(3*k),U=.73+C*(.94-.47*z);return[U*we(k),1.371+O+.585*C*C*z+.117*we(k),U*Gn(k)]};for(let k=0;k<30;k++){let C=Cs*k/30,O=Cs*(k+1)/30;for(let z of[.5,1])Tn(c,T(C,z-.5),T(O,z-.5),T(O,z),T(C,z),z<1?Ai:Wn);Tn(c,T(C,1),T(O,1),T(O,1,.08),T(C,1,.08),me)}for(let k of[-1,1]){let C=k<0?-1.018:1.209;c.part("round",A,0,1.864,C,.369,.345,.112),Zl(c,(O,z)=>[O,1.864+z,C+k*.128],.348)}for(let k=0;k<30;k++){let C=k*Cs/30,O=(k+1)*Cs/30;Tn(c,T(C,.851,.028),T(O,.851,.028),T(O,.906,.028),T(C,.906,.028),x),k%2===0&&c.tri(T(C,.85,.031),T(O,.85,.031),T((C+O)/2,.72,.031),me)}let L=(k,C)=>[-.69-1.89*k+.206*we(k*bn)+C,1.626+3.19*k-1.97*k*k+C*.887,-.476+.273*we(k*bn)];for(let k=0;k<16;k++){let C=k/16,O=(k+1)/16;c.bar(Qi,L(C,0),L(O,0),.025);for(let z of[-1,1]){let U=.393*z*we(C*bn),R=.393*z*we(O*bn);Tn(c,L(C,0),L(O,0),L(O,R),L(C,k%3?U:U*.39),k>12?y:z<0?A:v),c.tri(L(C,.16*U),L(O,R),L(O,.71*R),z<0?v:y)}}for(let k=0;k<10;k++){let C=(U,R)=>[-.89-1.47*U+.28*we(bn*U)+R*.4,1.72+.52*U+.44*we(bn*U)+R,-.66-.39*U],O=k/10,z=(k+1)/10;Tn(c,C(O,0),C(z,0),C(z,.22*we(bn*z)),C(O,.22*we(bn*O)),k>7?Qi:x),c.tri(C(O,0),C(z,0),C(z,-.14*we(bn*z)),me)}for(let k of[-1,1])for(let C=0;C<4;C++){let O=C*.091;F([k*(.578+O),1.369,.463-O],[k*(.622+O),.496-C*.136,.521-O],.136,k*.064,.12,g)}let I=S(c,E,0,4.718,0),D=S(h,I,0,.768,0);I.scale.set(.717,.722,.721);for(let k of[-1,1]){let C=(z,U)=>[k*(.057+z*(.581+.58*U)+U*.17),2.965-U*(1.59-.36*z),-.59-.54*U+z*z*.616];for(let z=0;z<6;z++){let U=z/6,R=(z+1)/6;for(let[H,W,Y]of[[0,.69,m],[.69,.889,A],[.889,.942,me],[.942,1,Wn]])Tn(f,C(U,H),C(R,H),C(R,W),C(U,W),Y);f.tri(C(U,.69),C(R,.69),C((U+R)/2,.852),v)}let O=(z,U)=>[.46+z*(k===1?2.44:.85),4.558-.82*z+.16*we(z*7)+U*(1-z*.36)-(k<0?.47*z:0),-.59-z*(k===1?2.4:2.93)];for(let z=0;z<14;z++){let U=z/14,R=(z+1)/14;Tn(f,O(U,-.26),O(U,.26),O(R,.26),O(R,-.26),z===12?me:k===1?x:b),Tn(f,O(U,.26),O(U,.31),O(R,.31),O(R,.26),z===12?y:"#ff7151")}}let V=(k,C,O=0)=>[-.655+k*.934-C*(1.32-.61*k)+.13*we(C*bn),4.547-C*(2.77-.63*k+.162*Gn(k*6*bn))-.145*k,-.633-C*(1.61+.22*we(k*bn))+.094*Gn(k*6*bn)*C-O];for(let k=0;k<18;k++){let C=k/18,O=(k+1)/18,z=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let U=1;U<z.length;U++){let R=z[U-1],H=z[U],W=[m,Ai,A][k%3];Tn(f,V(C,R),V(O,R),V(O,H),V(C,H),k===0||k===17?me:U<5?W:U===5?da:U===6?v:U===7?me:Wn)}k%3===0&&f.tri(V(C,.865,.018),V(O,.865,.018),V((C+O)/2,.574,.018),Qi)}Zl(f,(k,C)=>V(.49+.71*k,.424-.37*C,.088),.44),w2(n,f,!1);let N=n.userData.tick;return e.userData.tick=(k,C,O)=>{if(!e.visible)return;N(k,C),D.scale.y=1-.972*Math.max(0,1-Math.abs(k%4.38-3.91)*12),I.rotation.y=(C?.036:.164)*we(k*1.42),I.rotation.z=.039*we(k*1.32)+(C?.045*s[0].rotation.x:0),I.rotation.x=C?.038*we(k*9):.047*we(k*1.84),E.position.y=.029*we(k*2.55);let z=C?O===void 0?s[0].rotation.x/.69:we(O):0,U=.69*Math.abs(z),R=Math.min(1,Math.max(0,(U-.28)/.22)),H=1.61*(1-Gn(U))+1.67*(1-Gn(.31*U))+.046*U+.19*Math.abs(z)*R;n.position.y=.54-H;for(let W=0;W<2;W++){let Y=.69*(W?-z:z);s[W].position.y=3.38-H,a[W].rotation.x=Y<0?-Y*.69:Y*.36,o[W].rotation.x=-.186-(C?.31*Math.max(0,-r[W].rotation.x):.032*we(k*1.93+W))}},{group:e,legs:s,arms:r}}function Jl(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(h,f,u)=>{let[d,p,g]=s[h];return[f*p*(.62+u*.38),-1.3+u*(g+1.3),d]},a=[ei,Ar,ei,Ar,me,Ai,Ai,me];for(let h=0;h<s.length;h++){for(let f of[-1,1])if(h){for(let d=0;d<8;d++)Tn(n,r(h-1,f,d/8),r(h,f,d/8),r(h,f,(d+1)/8),r(h-1,f,(d+1)/8),a[d]);let u=(d,p)=>{let g=r(d,f,1);return g[1]+=p,g};n.bar(Ai,u(h-1,0),u(h-1,1.02),.127),n.bar(Ar,u(h-1,1),u(h,1),.145),n.bar(me,u(h-1,.5),u(h,.5),.053)}if(h)Tn(n,r(h-1,-1,1),r(h-1,1,1),r(h,1,1),r(h,-1,1),h%2?"#ce8044":"#b96935");else for(let f=0;f<8;f++)Tn(n,r(0,-1,f/8),r(0,1,f/8),r(0,1,(f+1)/8),r(0,-1,(f+1)/8),a[f])}n.part("box",Ai,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",me,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",da,0,5.93,-6.58,4.02,1.36,3.47);for(let h of[-1,1]){for(let f of[.88,1.71])n.part("box",Qi,h*f,4.04,-8.59,.67,1.21,.12),n.part("box",me,h*f,4.03,-8.68,.78,.093,.08),n.part("box",Qi,h*2.36,4.05,-7+1.57*(f-1.3),.09,1.14,.84);n.part("box",me,h*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",ei,h*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",h*2.75,6,-7.88,.5,.63,.5),n.part("cone",Wn,h*2.75,6.57,-7.88,.58,.54,.58),n.bar(me,[0,1.31,-8.75],[h*2.1,2.37,-8.75],.12);for(let f=1;f<6;f++){let[u,d,p]=r(f,h,.75);n.part("round",me,u,d,p,.16,.29,.29),n.part("round",Wn,u+h*.09,d,p,.14,.2,.2)}}n.part("round",da,0,2.36,-8.77,.96,.98,.15),Zl(n,(h,f)=>[h,2.36+f,-8.97],.95),n.bar(Ar,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",me,0,5.31,10.76,.83,.94,1.6);for(let h of[-1,1]){n.part("ball",Wn,h*.67,5.56,11.32,.18,.24,.25);for(let f=0;f<3;f++)n.tri([h*.41,5.5,10.31],[h*(2.94-f*.54),7.3-.47*f,8.56-f*.44],[h*.48,4.79,10.45-f*.4],f%2?me:Qi)}n.part("cylinder",ei,0,9.62,0,.25,16.8,.25),n.bar(Ar,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let h of[-1,1]){n.bar(ei,[h*5.02,14.41,0],[h*3.28,2.17,-4.56],.068),n.bar(me,[h*5,14.41,0],[0,16.57,0],.071);for(let f=0;f<8;f++){let u=f/8,d=(f+1)/8,p=m=>[h*3.37*m,15.75-m*13.35,4.86*m],g=p(u),_=p(d);n.bar(Wn,g,_,.061),n.tri(g,_,[g[0]+h*.44,g[1]-.9,g[2]-.99],f%2?me:r0)}}let o=(h,f,u=0)=>[h,f,.36+2.34*we((f-5.44)*bn/9)-u];for(let h=0;h<18;h++){let f=5.44+.5*h;for(let[u,d]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let p=h===1||h===16?me:h===0||h===17||u!==-4.21?da:d8;Tn(n,o(u,f),o(d,f),o(d,f+.5),o(u,f+.5),p)}}let l=(h,f)=>o(f*we(h),9.95+Gn(h)*f,.112);for(let h=0;h<32;h++){let f=Cs*h/32,u=Cs*(h+1)/32;Tn(n,l(f,2.09),l(u,2.09),l(u,2.44),l(f,2.44),r0)}for(let h=0;h<8;h++){let f=h*bn/4;for(let u of[-1,1]){let d=(_,m)=>o(_*we(f)+m*Gn(f),9.95+_*Gn(f)-m*we(f),.26),p=h%2?1.99:3.31,g=u<0?Ai:da;n.tri(d(0,0),d(.79,u*.49),d(.79,0),g),Tn(n,d(.79,0),d(.79,u*.49),d(.5*p+.395,u*.245),d(.5*p+.395,0),g),n.tri(d(.5*p+.395,u*.245),d(.5*p+.395,0),d(p,0),g)}}n.part("ball",me,0,17.98,0,.34,.34,.34),e.add(n.finish());let c=new i;for(let h=0;h<10;h++){let f=h/10,u=f+.1,d=(p,g)=>[-6*p,16.63+g*(.95-.32*p)+.16*we(5*p),0];Tn(c,d(f,-1),d(u,-1),d(u,1),d(f,1),h===2?me:r0)}return w2(e,c,!0),e}var{sin:oe,cos:Ht,PI:ac,max:cc}=Math,di=ac*2,$l={hound:{legs:4,h:1.9,body:[.75,.8,1.6],head:.62,snout:1,ears:1,tail:1,c:["#4f5566","#2d3140","#e8d36b"]},boar:{legs:4,h:1.5,body:[1.1,1.1,1.7],head:.8,snout:.7,tusks:1,c:["#6d4331","#3c2622","#ffd9a0"]},cat:{legs:4,h:1.9,body:[.8,.75,2],head:.68,ears:1,tail:2,c:["#c9823a","#5d3520","#9df08a"]},bull:{legs:4,h:2.7,body:[1.5,1.6,2.3],head:1,snout:.6,horns:1,c:["#5a3f3a","#2b2024","#ff9a4a"]},stag:{legs:4,h:3,body:[.9,1,1.7],head:.62,snout:.8,horns:2,c:["#9a6b45","#5a3a26","#e9f6ff"]},rat:{legs:4,h:.8,body:[.6,.6,1.1],head:.42,snout:1,ears:1,tail:2,c:["#6c6470","#3c3742","#ff8f7a"]},lizard:{legs:4,h:1.1,body:[1,.65,2.4],head:.8,snout:1.1,tail:3,fins:1,c:["#4f8a5c","#2c4f45","#ffd34a"]},crab:{legs:6,h:1.1,body:[1.9,.8,1.3],head:0,claws:1,stalks:1,c:["#d4573c","#8f2f2c","#fff0c0"]},spider:{legs:8,h:1.7,body:[1.1,.9,1.3],head:.7,c:["#3b3344","#221c2c","#ff5964"]},beetle:{legs:6,h:.9,body:[1.2,1,1.6],head:.6,horns:1,c:["#2f6a78","#173842","#b8ff8a"]},crow:{wings:2.3,fly:4,body:[.55,.55,1],head:.42,snout:1,c:["#2a2b3c","#15161f","#ffcf5a"]},moth:{wings:2.8,fly:4,body:[.4,.45,.9],head:.34,stalks:1,c:["#cdb7e6","#8169a8","#fff"]},bat:{wings:2.4,fly:4.4,body:[.45,.5,.6],head:.42,ears:1,c:["#4a3550","#2b2033","#ff7a6a"]},wasp:{wings:1.6,fly:3.6,body:[.5,.5,1.1],head:.4,tail:1,c:["#f2b632","#3a2a1c","#ff6a4a"]},ray:{wings:3,fly:3,body:[.9,.3,1.4],head:.3,tail:2,c:["#3f77a8","#22456b","#c6fbff"]},jelly:{bell:1,fly:3.4,c:["#8fe3ff","#d98cff","#fff"]},wisp:{orb:1,fly:3,c:["#ffe9a0","#ffb14a","#fff"]},slack:{ghost:1,c:["#cfd8dd","#8b98a6","#10151f"]},drowned:{ghost:1,c:["#7fa79c","#3f5f60","#ffeea0"]},shade:{ghost:1,c:["#2a2440","#15112a","#ff5a6a"]},bride:{ghost:1,veil:1,c:["#efe9f7","#b9add0","#4a2f66"]},golem:{golem:1,c:["#85808c","#5b5765","#ffb14a"]},brass:{golem:1,c:["#c08c3c","#7a5526","#8af0ff"]},ice:{golem:1,c:["#a9def2","#6da9c9","#ffffff"]},scarecrow:{golem:1,thin:1,hat:1,c:["#b9975a","#6b4a2c","#ff8a3a"]},puppet:{golem:1,thin:1,c:["#d9b48a","#8a3f4a","#222"]},mossman:{golem:1,c:["#5f8f4a","#3b5a35","#ffe27a"]},snake:{coils:9,c:["#5e9a4a","#2f5a34","#ffd34a"]},eel:{coils:9,c:["#3f5f86","#1f3353","#d7ff8a"]},worm:{coils:8,c:["#c98f6a","#8a5a44","#ffe0c0"]},slime:{blob:1,c:["#7fcf7a","#4f9a5c","#103018"]},cap:{blob:1,cap:1,c:["#f4e6cc","#c0425c","#2a1a20"]},urchin:{blob:1,spikes:1,c:["#5c3f78","#2f2142","#ffb0d0"]},fin:{fin:1,c:["#4a6378","#2b3d50","#fff"]},serpent:{hump:6,c:["#2f8a78","#17504e","#ffe06a"]},leviathan:{hump:5,big:1,c:["#4a4668","#282543","#ff7a5a"]},arms:{arms:7,c:["#a8455c","#6b2440","#ffe0b0"]},whale:{whale:1,c:["#4d6d8c","#c9dbe6","#111"]},maw:{maw:1,c:["#0f3c52","#0a2536","#c8fbff"]}},_n=(i,t,e)=>"#"+new Et(i).lerp(new Et(t),e).getHexString(),pa=(i,t,e)=>new st(i,t,e),ge=(i,t,e,n,s=8)=>{let r=t.map(c=>pa(...c)),a=pa(1,0,0),o=pa(0,0,1),l=r.map((c,h)=>{let f=r[Math.min(r.length-1,h+1)].clone().sub(r[cc(0,h-1)]).normalize(),u=f.clone().cross(Math.abs(f.x)>.9?o:a).normalize(),d=u.clone().cross(f).normalize(),p=Array.isArray(e[h])?e[h]:[e[h],e[h]];return Array.from({length:s},(g,_)=>{let m=_/s*di;return c.clone().addScaledVector(d,oe(m)*p[0]).addScaledVector(u,Ht(m)*p[1]).toArray()})});for(let c=0;c<l.length-1;c++)for(let h=0;h<s;h++){let f=(h+1)%s,u=typeof n=="string"?n:n(c,(h+.5)/s*di),d=l[c],p=l[c+1];i.tri(d[h],p[h],p[f],u),i.tri(d[h],p[f],d[f],u)}},ke=(i,t,e,n,s)=>{let r=pa(...n).sub(pa(...e)),a=r.length();i.part("cone",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new ye().setFromUnitVectors(pa(0,1,0),r.normalize()))},T2=(i,t)=>function(e,n,s,r){let a=$l[e],o=n||a.c[0],l=s||a.c[1],c=r||a.c[2],h=new jt,f=new i,u=[],d=_n(o,"#fff2dc",a.legs===4?.2:.35),p=_n(l,"#05060c",.45),g="#f3e8cf",_=(v,x)=>Ht(x)>.55?l:Ht(x)<-.6?d:o,m=(v,x,b,y)=>{let M=new i;y(M);let S=M.finish();return S.position.set(v,x,b),h.add(S),u.push(S),S},A=(v,x,b,y,M,S,w=1)=>{v.part("ball",p,x*b,y,M-S*.15,S*1.3,S*1.15,S*.9),v.part("ball",c,x*b,y,M+S*.25,S*.85,S*.75,S*.7),v.part("ball","#0b0a10",x*b*.97,y,M+S*.85,S*.2,S*.5,S*.18),w&&v.tri([x*(b-S*1.3),y+S*.35,M+S*1.1],[x*(b+S*1.6),y+S*1.5,M+S*.5],[x*(b-S*.6),y+S*1.7,M-S*.2],l)};if(a.legs===4){let[v,x,b]=a.body,y=a.h,M=a.head,S=b+M*.5,w=y+x*.45,E={hound:.5,cat:.6,rat:.85,stag:.62,boar:.95,bull:.78,lizard:.9}[e]||.7,P={hound:.25,boar:.45,bull:.55}[e]||.08;ge(f,[[0,y+.12*x,-b*1.02],[0,y+.1*x,-b*.78],[0,y+.14*x,-b*.25],[0,y,b*.25],[0,y+.12*x,b*.66],[0,y+.32*x,b*.98],[0,w,S]],[[.2*v,.25*x],[.82*v,.84*x],[E*v,E*x],[.98*v,1.02*x],[.88*v,(.92+P*.5)*x],[M*.78,M*.85],[M*.6,M*.6]],_,10);let F=a.snout||.35,T=S+M*(.55+1.25*F);ge(f,[[0,w+.1*M,S-M*.8],[0,w+.2*M,S-M*.2],[0,w+.16*M,S+M*.45],[0,w-.02*M,S+M*(.5+.6*F)],[0,w-.08*M,T]],[[.55*M,.6*M],[.92*M,.84*M],[.7*M,.6*M],[.42*M,.32*M],[.24*M,.18*M]],(I,D)=>I>2&&Ht(D)>.4?p:Ht(D)>.5?l:o),ge(f,[[0,w-.34*M,S],[0,w-.52*M,S+M*(.4+.5*F)],[0,w-.5*M,T-M*.12]],[[.5*M,.22*M],[.34*M,.15*M],[.16*M,.09*M]],(I,D)=>Ht(D)>.3?"#7a2a34":l),f.part("ball",p,0,w+.02*M,T,.14*M,.12*M,.12*M);for(let I of[-1,1]){if(A(f,I,M*.5,w+.34*M,S+M*.5,M*.2,!["stag","rat"].includes(e)),F>.5||e==="cat")for(let D of[.05,.32,.6]){let V=T-M*(.1+D*F),N=D<.1?.1:.06;ke(f,g,[I*M*(.16+.2*D),w-.2*M,V],[I*M*(.15+.2*D),w-(D<.1?.62:.42)*M,V],N*M),ke(f,g,[I*M*(.12+.2*D),w-.5*M,V-.12*M],[I*M*(.13+.2*D),w-.24*M,V-.12*M],N*.8*M)}if(a.ears){let D=e==="rat"?1.25:1;f.tri([I*M*.25,w+.85*M,S-.1*M],[I*M*.85,w+.55*M,S-.35*M],[I*M*.72*D,w+1.75*M,S-.55*M],l),f.tri([I*M*.33,w+.85*M,S-.04*M],[I*M*.78,w+.6*M,S-.26*M],[I*M*.69*D,w+1.55*M,S-.46*M],e==="rat"?"#d99a94":p)}if(a.tusks){let D=[I*M*.38,w-.4*M,T-.3*M];for(let[V,N,k,C]of[[.72,-.3,.02,.14],[.86,.12,.12,.1],[.74,.5,.02,.05]]){let O=[I*M*V,w+N*M,T+k*M];f.bar(g,D,O,C*M),D=O}}if(e==="bull"){let D=[I*M*.6,w+.62*M,S];for(let[V,N,k,C]of[[1.25,.66,.1,.22],[1.75,1,.45,.16],[1.8,1.5,.85,.09]]){let O=[I*M*V,w+N*M,S+k*M];f.bar(D[0]===I*M*.6?"#4b3a34":g,D,O,C*M),D=O}ke(f,g,D,[D[0]-I*.1,D[1]+.35*M,D[2]+.3*M],.09*M)}if(e==="stag"){let D=(V,N,k)=>[I*M*V,w+N*M,S+k*M];f.bar(g,D(.35,.75,-.1),D(.9,1.7,-.5),.1),f.bar(g,D(.9,1.7,-.5),D(1.25,2.8,-.35),.085),f.bar(g,D(1.25,2.8,-.35),D(.95,4,0),.06);for(let[V,N]of[[[.6,1.2,-.28],[.8,1.7,.7]],[[1,2,-.47],[1.9,2.5,.1]],[[1.25,2.8,-.35],[2.1,3.6,-.4]],[[1.12,3.4,-.18],[1.5,4.4,.1]]])ke(f,g,D(...V),D(...N),.08),f.part("ball",c,I*M*N[0],w+N[1]*M,S+N[2]*M,.09,.09,.09)}}if(e==="hound")for(let I=0;I<9;I++){let D=b*.95-I*b*.2,V=y+x*(1.02-.04*I)-(I===5||I===6?.2*x:0);ke(f,I%2?p:l,[0,V-.15,D],[0,V+.62-.045*I,D-.42],.17)}if(e==="hound")for(let I of[-1,1])for(let D=0;D<4;D++)f.bar(_n(o,g,.25),[I*v*.5,y+x*.62,b*(.3-.2*D)],[I*v*(.93-.09*D),y-x*.1,b*(.22-.2*D)],.05);if(e==="boar")for(let I=0;I<11;I++){let D=b*.95-I*b*.15,V=y+x*(1.18-.04*Math.abs(I-3));ke(f,I%2?p:"#8a5a3e",[(I%3-1)*.1,V-.3,D],[(I%3-1)*.2,V+.45,D-.3],.13)}if(e==="bull"){f.part("round",l,0,y+x*.85,b*.35,v*.72,x*.55,b*.42),f.part("round",p,0,w-.1*M,S-.35*M,M*.95,M*1.05,M*.5);for(let I=0;I<5;I++)f.bar("#d8a83c",[.2*M*oe(I*1.05-2.1),w-.42*M-.2*M*(1-Ht(I*1.05-2.1)),T+.1],[.2*M*oe(I*1.05-1.05),w-.42*M-.2*M*(1-Ht(I*1.05-1.05)),T+.1],.04)}if(e==="stag")for(let I=0;I<8;I++){let D=I/8*di;ke(f,d,[M*.7*oe(D),y+.45*x+M*.6*Ht(D),b*.92],[M*1.15*oe(D),y+.1*x+M*.95*Ht(D),b*.72],.2)}if(e==="cat")for(let I of[-1,1]){for(let D=0;D<5;D++)f.bar(p,[I*v*.2,y+x*(D===2?.82:.98),b*(.5-.28*D)],[I*v*(D===2?.68:.9),y+x*.15,b*(.42-.28*D)],.055);ke(f,g,[I*M*.24,w-.15*M,S+M*.72],[I*M*.26,w-1.02*M,S+M*.68],.11*M)}if(e==="lizard"){for(let I=0;I<9;I++){let D=b*.9-I*b*.24,V=.75-.05*Math.abs(I-3);f.tri([0,y+x*.8,D+.22],[0,y+x*.75,D-.3],[0,y+x+V*.8,D-.22],I%2?c:_n(c,l,.4))}for(let I of[-1,1])for(let D=0;D<4;D++)f.tri([I*M*.55,w+.5*M-.3*M*D,S-.35*M],[I*M*.55,w+.2*M-.3*M*D,S-.35*M],[I*M*1.55,w+.9*M-.55*M*D,S-.75*M],D%2?l:_n(c,o,.5))}if(a.tail){let D=a.tail,V=[],N=[];for(let k=0;k<=6;k++){let C=k/6,O=[0,1.35,1.9,2.6][D];V.push([e==="cat"||e==="rat"?.35*oe(C*4):0,y+(D===1?.95*C*C+.1:e==="cat"?-.35*oe(C*3)+.7*C*C*C:-(y-.25)*.8*C*C),-b*.9-O*C]),N.push((D===3?.5*x+.1:.2)*(1-C)+.035)}ge(f,V,N,(k,C)=>e==="rat"?"#c98d88":e==="cat"&&k%2?p:Ht(C)>.3?l:o,6)}let L=y-x*.2;for(let I of[-1,1])for(let D=0;D<2;D++){let V=b*.72*(1-2*D),N=cc(.6,x)*(e==="stag"?.75:1);m(I*v*.62,L,V,k=>{let C=D?1:0;if(ge(k,[[0,.3*x,0],[0,-.12*L,C*.08],[0,-.42*L,C*.2-.04],[0,-.66*L,-C*.22],[0,-.9*L,.02]],[[.3*N,.42*N],[.29*N,.4*N],[.17*N,.22*N],[.11*N,.14*N],[.13*N,.15*N]],(O,z)=>O>2||Ht(z)<-.5?l:o,7),e==="stag"||e==="bull"||e==="boar")k.part("box",p,0,-L+.12,.08,.36*N,.24,.42*N);else{k.part("ball",l,0,-L+.14,.12,.26*N,.16,.34*N);for(let O of[-.14,0,.14])ke(k,g,[O*N,-L+.14,.36*N],[O*1.25*N,-L+.02,.62*N],.055*N)}})}}else if(a.legs){let[v,x,b]=a.body,y=a.h,M=a.head;if(e==="spider"){ge(f,[[0,y+.5,-b*.15],[0,y+.85,-b*.55],[0,y+1.05,-b*1.2],[0,y+.75,-b*1.9],[0,y+.35,-b*2.25]],[[.35,.3],[1,.85],[1.35,1.15],[.9,.8],[.12,.12]],(w,E)=>Ht(E)>.85?c:Ht(E)>.2?l:o,10),f.part("round",o,0,y+.15,b*.25,v*.85,x*.62,b*.62),f.part("round",l,0,y+.2,b+.15,M,M*.8,M*.8);for(let[w,E,P,F]of[[.2,.42,.86,.17],[.5,.5,.66,.12],[.25,.72,.62,.11],[.62,.28,.55,.09]])for(let T of[-1,1])f.part("ball",c,T*w,y+E,b+P,F,F,F);for(let w of[-1,1])f.bar(p,[w*.25,y,b+.75],[w*.32,y-.3,b+1.05],.13),ke(f,g,[w*.32,y-.25,b+1.05],[w*.15,y-.95,b+.95],.1);for(let w=0;w<9;w++){let E=w*2.4;ke(f,p,[oe(E)*.9,y+1.2+.4*Ht(E),-b*(.7+.12*w)],[oe(E)*1.6,y+1.9+.5*Ht(E),-b*(.85+.12*w)],.05)}}else if(e==="crab"){ge(f,[[0,y+.05,-b*1.02],[0,y+.2,-b*.7],[0,y+.25,0],[0,y+.18,b*.65],[0,y+.02,b]],[[v*.5,x*.3],[v*.92,x*.8],[v*1.12,x*1.05],[v*.95,x*.75],[v*.55,x*.28]],(w,E)=>Ht(E)<-.1?d:w%2?l:o,12);for(let w=0;w<9;w++){let E=(w-4)*.33;ke(f,g,[v*1.02*oe(E),y+.35+.45*Ht(E),-.1],[v*1.35*oe(E),y+.6+1.05*Ht(E),-.45],.16)}for(let[w,E]of[[.5,.35],[-.7,-.2],[-.2,.55]])f.part("cone","#e9e2d2",w,y+x*1.1,E,.22,.3,.22);for(let w of[-1,1])f.bar(p,[w*.12,y-.1,b*1.02],[w*.3,y-.42,b*1.12],.07)}else{ge(f,[[0,y+.05,-b*1.05],[0,y+.3,-b*.6],[0,y+.35,0],[0,y+.2,b*.55]],[[.2,.2],[v*.95,x*.85],[v*1.05,x],[v*.75,x*.6]],(E,P)=>Ht(P)>.93||Ht(P)<-.2?p:E%2?o:_n(o,c,.18),14),f.part("round",l,0,y+.15,b*.75,v*.72,x*.6,.5),f.part("round",o,0,y+.1,b+.3,M*.85,M*.65,M*.8);let w=[0,y+.45,b+.55];for(let[E,P,F]of[[.95,.85,.16],[1.55,.95,.12]]){let T=[0,y+E,b+P];f.bar(p,w,T,F),w=T}for(let E of[-1,1])ke(f,p,w,[E*.45,y+2.1,b+1.15],.11);for(let E of[-1,1])ke(f,p,[E*.25,y,b+.8],[E*.12,y-.05,b+1.45],.1),f.part("ball",c,E*M*.6,y+.25,b+.65,.14,.14,.12)}if(a.stalks)for(let w of[-1,1])f.bar(o,[w*.5,y+x*.6,b*.8],[w*.6,y+x+.7,b],.1),f.part("ball",c,w*.6,y+x+.8,b,.24,.24,.24),f.part("ball","#0b0a10",w*.6,y+x+.8,b+.18,.08,.16,.1);let S=a.legs/2;for(let w of[-1,1])for(let E=0;E<S;E++){let P=b*.72*(1-2*E/(S-1)),F=(E-(S-1)/2)*-.42,T=e==="spider"?1.25:.5,L=e==="spider"?1.9:1.4;m(w*v*.8,y,P,I=>{let D=[w*v*.85,T,F],V=[w*v*L,-y,F*1.9];ge(I,[[0,0,0],[D[0]*.5,T*.62,D[2]*.5],D],[.13,.19,.12],o,6),ge(I,[D,[(D[0]+V[0])/2+w*.12,(D[1]+V[1])/2+.2,(D[2]+V[2])/2],V],[.13,.11,.02],N=>N?p:l,6)})}if(a.claws)for(let w of[-1,1])m(w*v*.9,y,b*.8,E=>{ge(E,[[0,0,0],[w*.55,.1,.35],[w*.75,.25,.95]],[.18,.24,.2],l,7),E.part("round",o,w*.78,.38,1.55,.56,.5,.72),ge(E,[[w*.95,.5,1.9],[w*1.05,.66,2.45],[w*.72,.55,2.95]],[.3,.22,.03],P=>P?g:o,7),ge(E,[[w*.55,.2,1.95],[w*.4,.12,2.4],[w*.62,.22,2.8]],[.22,.15,.03],P=>P?g:l,7);for(let P=0;P<3;P++)E.part("cone",g,w*(.72+.03*P),.42,2.1+.24*P,.07,.2,.07)})}else if(a.wings){let[v,x,b]=a.body,y=a.head,M=a.wings;if(ge(f,[[0,0,-b*1.05],[0,0,-b*.5],[0,.03,b*.2],[0,.12,b*.8],[0,.18,b+.1]],[[v*.15,x*.15],[v*.75,x*.7],[v,x],[v*.7,x*.75],[y*.6,y*.6]],(S,w)=>e==="wasp"||e==="moth"?S%2?l:o:_(S,w),9),e!=="ray"&&f.part("round",o,0,.2,b+.15,y,y*.95,y),e==="crow"){ge(f,[[0,.16,b+.45],[0,.1,b+.85],[0,-.08,b+1.25]],[.17,.12,.02],"#e2a63a",6);for(let S of[-1,0,1])f.tri([S*.1-.08,0,-b*.8],[S*.1+.08,0,-b*.8],[S*.42,-.05,-b*1.9],S?l:o);for(let S=0;S<4;S++)ke(f,l,[0,.45+.05*S,b+.2-.15*S],[0,.85-.03*S,b-.15-.2*S],.09)}if(e==="wasp"){ke(f,p,[0,0,-b],[0,-.35,-b-1],.11);for(let S of[-1,1]){ke(f,p,[S*.2,0,b+.4],[S*.05,-.1,b+.85],.08),f.bar(p,[S*.12,.5,b+.3],[S*.4,.95,b+.75],.035);for(let w of[.4,0,-.4])f.bar(p,[S*.3,-.3,w],[S*.55,-1,w-.2],.04)}}if(e==="bat")for(let S of[-1,1])ke(f,g,[S*.12,.02,b+.5],[S*.12,-.25,b+.52],.05),f.tri([S*.08,.5,b+.15],[S*.42,.35,b+.05],[S*.5,1.35,b-.05],l),f.tri([S*.14,.52,b+.19],[S*.38,.42,b+.12],[S*.46,1.15,b+.02],"#c0707a");if(e==="moth")for(let S=0;S<9;S++)f.part("ball",d,.36*oe(S*.7),.2+.3*Ht(S*.7),b*.75,.16,.16,.16);if(e==="ray"){ge(f,[[0,0,-b*.9],[.1,.05,-b*1.7],[-.1,0,-b*2.6]],[.13,.08,.02],l,6);for(let S of[-1,1])ke(f,o,[S*.4,0,b*.9],[S*.62,-.1,b*1.5],.13)}for(let S of[-1,1]){if(f.part("ball",c,S*(e==="ray"?.6:y*.6),.3,e==="ray"?b*.6:b+.1+y*.6,e==="wasp"||e==="moth"?.2:.14,e==="wasp"?.26:.14,.13),a.stalks)for(let w=0;w<4;w++)f.bar(l,[S*(.1+.12*w),.4+.18*w,b+.2+.14*w],[S*(.22+.12*w),.58+.18*w,b+.34+.14*w],.035),f.bar(l,[S*(.2+.12*w),.55+.18*w,b+.32+.14*w],[S*(.45+.1*w),.6+.18*w,b+.3+.14*w],.02);m(S*v*.6,.1,0,w=>{if(e==="crow"){let E=[S*M*.62,.18,.42];w.tri([0,0,b*.8],E,[0,0,-b*.7],o),w.tri(E,[S*M*.5,.05,-b*.9],[0,0,-b*.7],l);for(let P=0;P<6;P++){let F=.1+P*.3;w.tri([E[0]-S*.09*P,.16,E[2]-.16*P],[E[0]-S*(.09*P+.14),.14,E[2]-.16*P-.22],[S*(M*.62+Ht(F)*M*.5-.08*P),.12,E[2]+.25-oe(F)*M*.62],P%2?o:l)}}else if(e==="bat"){let E=[S*M,.35,-.1],P=[E,[S*M*.86,.05,-b*2.1],[S*M*.5,0,-b*2.2],[S*M*.16,0,-b*1.4]],F=[S*M*.42,.42,.55],T=[[S*M*.82,.1,-b*1],[S*M*.62,.05,-b*1.55],[S*M*.3,.02,-b*1.4]];w.bar(l,[0,0,.2],F,.07);for(let L of P)w.bar(l,F,L,.035);for(let L=0;L<3;L++)w.tri(F,P[L],T[L],o),w.tri(F,T[L],P[L+1],_n(o,c,.12));w.tri(F,P[3],[0,0,.2],o),ke(w,g,F,[F[0]+S*.05,F[1]+.35,F[2]+.2],.05)}else if(e==="moth")w.tri([0,0,b*.7],[S*M*.9,.3,b*1.3],[0,0,-.1],o),w.tri([S*M*.9,.3,b*1.3],[S*M*.95,.2,-.15],[0,0,-.1],_n(o,l,.4)),w.tri([0,0,0],[S*M*.72,.1,-.3],[S*M*.6,.02,-b*1.9],l),w.tri([0,0,0],[S*M*.6,.02,-b*1.9],[S*.2,0,-b*1.1],o),w.part("ball",p,S*M*.62,.23,.35,.36,.05,.36),w.part("ball",c,S*M*.62,.26,.35,.22,.06,.22),w.part("ball",c,S*M*.42,.06,-.75,.16,.05,.16);else if(e==="wasp")w.tri([0,.1,.25],[S*M*1.15,.35,.15],[S*M*.85,.2,-.55],"#dfeaf2"),w.tri([0,.1,.25],[S*M*.85,.2,-.55],[0,.05,-.1],"#b9cbd8"),w.tri([0,.05,-.1],[S*M*.75,.15,-.6],[S*M*.4,.05,-1],"#cfdde6");else{let E=[S*M,.25,-.25];w.tri([0,0,b*.95],[S*M*.5,.15,b*.65],[0,0,-b*.7],o),w.tri([S*M*.5,.15,b*.65],E,[S*M*.42,.06,-b*.55],_n(o,l,.35)),w.tri([S*M*.5,.15,b*.65],[S*M*.42,.06,-b*.55],[0,0,-b*.7],l);for(let[P,F]of[[.35,.25],[.55,0],[.3,-.3]])w.part("ball",c,S*M*P,.16,F,.12,.04,.12)}})}h.userData.fly=a.fly}else if(a.ghost){let v=(y,M)=>y<2?Ht(M*5+y)>0?p:l:Ht(M*3)>.4?l:o,x=e==="shade",b=x?.72:1;if(ge(f,a.veil?[[0,.1,-.3],[0,.9,-.12],[0,2.1,0],[0,3.1,0],[0,4.1,0],[0,4.65,.05]]:[[.1,.55,-.15],[-.05,1.2,-.05],[.08,2.1,0],[0,3.1,0],[0,4.1,-.05],[0,4.6,.05]],a.veil?[[2.2,2.4],[1.75,1.8],[1.05,1],[.55,.45],[.75,.5],[.25,.25]]:[[1.05*b,.9*b],[.82*b,.72*b],[.72*b,.6*b],[.68*b,.5*b],[.95*b,.55*b],[.3,.3]],a.veil?(y,M)=>Ht(M*7)>0?o:_n(o,l,.45):v,12),e==="slack"){ge(f,[[0,4.4,-.1],[0,5,-.22],[0,5.75,-.12],[0,6.15,.3]],[[.62,.55],[.78,.7],[.62,.66],[.08,.1]],(y,M)=>Ht(M)<-.35?p:o,12),f.part("ball","#07080d",0,5.15,.38,.5,.62,.32),f.part("ball",c,0,5.02,.62,.2,.34,.12);for(let y=0;y<5;y++)f.bar(_n(l,"#fff",.3),[-.5+.25*y,4.05-.1*(y%2),.5],[-.42+.25*y,2.6-.3*(y%3),.62],.045)}else if(e==="drowned"){f.part("round",o,0,5.2,.05,.6,.74,.6),f.part("ball","#0a1a1c",0,4.92,.52,.24,.34,.16);for(let y of[-1,1])f.part("ball","#0a1a1c",y*.24,5.35,.5,.18,.2,.14),f.part("ball",c,y*.24,5.35,.6,.08,.09,.08);for(let y=0;y<11;y++){let M=1.35+y*.36;ge(f,[[.5*oe(M),5.65,.5*Ht(M)],[.72*oe(M),4.9,.7*Ht(M)],[.8*oe(M+.2),4-.5*(y%3),.75*Ht(M+.2)]],[.13,.1,.02],y%2?"#2f6a4a":"#1f4a3c",5)}for(let y=0;y<7;y++)f.part("round",y%2?"#8a5a3a":"#5f4030",.95*oe(-1.3+y*.42),4.35-.42*y,.7*Ht(-1.3+y*.42),.18,.13,.12);for(let[y,M]of[[.4,3.6],[-.3,2.7],[.35,2]])f.part("cone","#dcd6c4",y,M,.55,.16,.16,.16)}else if(e==="shade"){ge(f,[[0,4.5,.02],[0,5,.05],[0,5.7,.02],[0,6.1,-.1]],[[.22,.24],[.42,.46],[.5,.5],[.1,.12]],o,10);for(let y of[-1,1]){f.tri([y*.1,5.28,.56],[y*.46,5.62,.4],[y*.16,5.42,.58],c);let M=[y*.35,5.85,0];for(let S of[[y*.8,6.5,-.15],[y*.75,7.2,.05]])f.bar(o,M,S,.09),M=S;ke(f,o,M,[y*.4,7.75,.25],.09);for(let S=0;S<3;S++)ke(f,o,[y*.75,4.15-.25*S,-.1],[y*(1.5-.2*S),4.75-.35*S,-.5],.12)}for(let y=0;y<6;y++)f.tri([-.27+.09*y,5.02,.5],[-.18+.09*y,5.02,.5],[-.225+.09*y,4.84,.53],c)}else{f.part("round","#e9e2ee",0,5.2,.05,.52,.7,.52);for(let y of[-1,1])f.part("ball",c,y*.2,5.25,.48,.13,.2,.1);f.bar(c,[-.14,4.88,.5],[.16,4.92,.5],.03),ge(f,[[0,6,-.05],[0,5.6,-.3],[0,4.6,-.62],[0,3.1,-1],[0,1.4,-1.7],[0,.15,-2.8]],[[.12,.12],[.72,.45],[1,.42],[1.15,.36],[1.35,.3],[1.6,.12]],(y,M)=>Ht(M*6)>.2?o:_n(o,l,.3),12);for(let y=0;y<8;y++)f.part("ball",y%2?"#7a3050":"#caa8b8",.6*oe(y*.79),5.85+.04*(y%2),.55*Ht(y*.79),.17,.15,.17);for(let y=0;y<4;y++)f.part("ball",y%2?"#7a3050":"#caa8b8",-.2+.14*y,3.4+.1*(y%2),.75,.17,.17,.15)}for(let y of[-1,1])m(y*.8*(x?.85:1),4.1,0,M=>{let S=x?1.25:1;ge(M,[[0,.1,0],[y*.16,-.8*S,.35],[y*.22,-1.7*S,.85],[y*.3,-2.3*S,1.25]],[a.veil?.3:.24,a.veil?.24:.2,.14,.12],w=>w>1?_n(o,l,.6):o,7);for(let w=0;w<4;w++)ke(M,e==="slack"?l:x?o:d,[y*(.3+.08*(w-1.5)),-2.25*S,1.25],[y*(.32+.2*(w-1.5)),-2.95*S,1.55+.1*(w%2)],.06)});for(let y=0;y<6;y++)m(oe(y*di/6)*.7,.9,Ht(y*di/6)*.5,M=>{let S=y*di/6;M.tri([-.2*Ht(S),.45,.2*oe(S)],[.2*Ht(S),.45,-.2*oe(S)],[oe(S)*.45,-.9,Ht(S)*.45],y%2?l:p)});h.userData.drift=1}else if(a.golem){let v=a.thin?.62:1.15,x=!a.thin&&e!=="brass";if(a.thin)f.part("cliff",o,0,3.1,0,v*1.1,2.2,v*.8),f.part("box",l,0,1.95,0,v*1.5,.5,v*1.1),f.part("round",o,0,4.75,.1,.6,.7,.6);else if(e==="brass"){f.part("cylinder",o,0,3.1,0,1.35,2.1,1.1),f.part("cylinder",l,0,2.15,0,1.45,.25,1.2),f.part("cylinder",l,0,4.05,0,1.45,.25,1.2),f.part("cylinder",l,.75,5,-.6,.22,1.6,.22),f.part("cylinder",o,0,4.75,.15,.8,.95,.75),f.part("ball",l,0,5.35,.15,.8,.35,.75);for(let b of[-.3,0,.3])f.part("box",l,b,4.45,.85,.12,.3,.1);f.part("round",c,0,3.2,1,.45,.45,.2);for(let b=0;b<8;b++)f.part("ball","#ffe2a0",1.4*oe(b*di/8),4.05,1.15*Ht(b*di/8),.1,.1,.1)}else if(f.part("round",o,0,3.35,-.05,1.65,1.2,1.15),f.part("round",l,.35,2.35,.1,1.1,.8,.95),f.part("round",o,-.75,4,-.2,.9,.75,.85),f.part("round",l,.85,4.05,-.15,.8,.7,.8),f.part("cliff",o,0,4.85,.25,.72,.95,.7),f.part("box",l,0,5.2,.55,1.35,.3,.6),e==="ice")for(let b=0;b<7;b++)f.part("cone",b%2?c:o,-1.2+.4*b,4.6+.5*oe(b*2),-.7,.24,1.6+.5*Ht(b*3),.24,.2*(b-3));else if(e==="mossman"){for(let b=0;b<11;b++)f.part("ball",b%3?"#7fb85a":"#a5d06a",1.5*oe(b*2.4),2.6+.24*b,.95*Ht(b*2.4)-.1,.42,.24,.42);f.bar("#6b4a2c",[-.3,5.2,.1],[-.8,6.5,-.2],.1),f.bar("#6b4a2c",[.3,5.2,.1],[.9,6.3,-.2],.1),f.part("ball","#8fc46a",-.8,6.6,-.2,.4,.3,.4),f.part("ball","#8fc46a",.9,6.4,-.2,.35,.28,.35)}else{for(let b=0;b<5;b++)f.part("cliff",b%2?l:o,-1+.5*b,4.6+.3*oe(b*2),-.75,.35,.8+.4*(b%2),.35,b);f.part("box",c,0,3.4,1.08,.14,1,.1),f.part("box",c,.25,3.6,1.08,.5,.12,.1)}for(let b of[-1,1])f.part("ball",c,b*.27,a.thin?4.85:4.9,a.thin?.6:.92,.16,.15,.1),m(b*v*1.25,3.9,0,y=>{y.bar(l,[0,0,0],[b*.25,-1.4,.1],.3*v),x?(y.part("round",o,b*.12,-.5,0,.55,.7,.55),y.part("round",o,b*.35,-1.95,.2,.78,.82,.78),y.part("cliff",l,b*.7,-2.2,.55,.25,.5,.25)):y.part(a.thin?"ball":"cylinder",o,b*.3,-1.9,.2,.5*v,.55*v,.5*v)}),m(b*v*.6,1.8,0,y=>{y.bar(l,[0,0,0],[0,-1.4,0],.32*v),y.part(x?"round":"box",o,0,-1.5,.15,(x?.62:.75)*v,.45,(x?.75:1)*v)});if(a.hat){f.part("cylinder",l,0,5.35,.1,1.2,.12,1.2),f.part("cone",l,0,5.9,.1,.65,1.2,.65);for(let b=0;b<7;b++)f.part("box","#e0c070",.7*oe(b*.9),1.4,.5*Ht(b*.9),.07,.8,.07,b);f.part("box","#3a241c",0,4.6,.62,.5,.07,.06)}}else if(a.coils){let v=(x,b,y)=>Ht(b)<-.35?d:e==="worm"?x?l:o:Ht(b)>.7?y%2?c:p:(x+y)%2?o:l;for(let x=0;x<a.coils;x++){let b=cc(.12,.64-.055*x),y=cc(.05,.64-.055*(x+1));m(0,.6,-x*.8,M=>{if(ge(M,[[0,0,.5],[0,.02,.1],[0,0,-.5]],[[b*.96,b*.88],[b*(e==="worm"?1.14:1.04),b*(e==="worm"?1.06:.95)],[y,y*.92]],(S,w)=>v(S,w,x),9),e==="eel"&&x&&M.tri([0,b*.7,.45],[0,b*.6,-.5],[0,b+.5,-.35],x%2?c:l),!x&&e==="worm"){ge(M,[[0,.1,.4],[0,.3,.95],[0,.42,1.3]],[.66,.86,.7],S=>S?l:o,12),M.part("ball","#3a0d18",0,.42,1.22,.62,.62,.16);for(let S=0;S<12;S++){let w=S/12*di;ke(M,g,[.62*oe(w),.42+.62*Ht(w),1.28],[.24*oe(w),.42+.24*Ht(w),1.5],.1)}}else if(!x){if(e==="snake")for(let S of[-1,1])M.tri([S*.25,.95,.1],[S*1.25,.75,-.05],[S*.45,-.45,.15],l),M.tri([S*.35,.8,.16],[S*1,.66,.02],[S*.5,-.1,.2],c);ge(M,[[0,.2,.2],[0,.42,.55],[0,.45,.95],[0,.36,1.4],[0,.3,1.62]],[[.5,.42],[.66,.42],[.58,.34],[.36,.22],[.14,.1]],(S,w)=>Ht(w)>.2?S%2?o:l:o,9),ge(M,[[0,.12,.5],[0,0,1],[0,.02,1.45]],[[.46,.16],[.38,.12],[.12,.06]],(S,w)=>Ht(w)>.2?"#a03a4a":d,8);for(let S of[-1,1])if(A(M,S,.4,.62,1,.15),ke(M,g,[S*.2,.26,1.4],[S*.17,-.16,1.46],.06),e==="eel")for(let w=0;w<4;w++)ke(M,g,[S*(.34-.06*w),.04,.95+.14*w],[S*(.36-.06*w),.3,1+.14*w],.04);if(e==="snake"){M.bar("#d2354a",[0,.08,1.4],[0,.02,1.95],.035);for(let S of[-1,1])M.bar("#d2354a",[0,.02,1.95],[S*.14,.08,2.2],.025)}else M.bar(l,[0,.75,.9],[0,1.35,1.4],.035),M.part("ball",c,0,1.35,1.5,.15,.15,.15)}})}h.userData.coil=1}else if(a.blob){if(e==="slime"){ge(f,[[0,.02,0],[0,.35,0],[0,1,0],[0,1.65,0],[0,2.05,0]],[1.45,1.35,1.12,.72,.08],v=>v<1?l:v>2?d:o,12);for(let[v,x,b,y]of[[.45,.7,.75,.16],[-.6,1.2,.35,.12],[.1,1.6,.35,.1]])f.part("ball",d,v,x,b,y,y,y);ge(f,[[-.45,.72,1.12],[0,.58,1.27],[.45,.72,1.12]],[.03,.11,.03],c,6),f.part("box",g,-.12,.42,.95,.1,.5,.08),f.part("ball",l,1.35,.15,.6,.3,.17,.3),f.part("ball",l,-1.3,.12,-.7,.22,.13,.22)}else f.part("round",o,0,1,0,1.15,1,1.15);if(a.cap){ge(f,[[0,1.6,0],[0,1.75,0],[0,2.25,0],[0,2.85,0],[0,3.1,0]],[1.1,2,1.75,.95,.08],v=>v?l:d,14);for(let v=0;v<8;v++){let x=v*2.4,b=v/8;f.part("ball","#fff4dc",oe(x)*(1.75-1.1*b),2.15+.75*b,Ht(x)*(1.75-1.1*b),.3-.12*b,.15,.3-.12*b)}for(let v of[-1,1])f.part("ball",l,v*.62,.85,.88,.18,.12,.1);ge(f,[[-.2,.85,1.07],[0,.78,1.12],[.2,.85,1.07]],[.02,.05,.02],c,5)}if(a.spikes)for(let v=0;v<26;v++){let x=v*2.4,b=1-v/13,y=Math.sqrt(cc(0,1-b*b));ke(f,v%3?l:_n(l,c,.45),[y*Ht(x)*.9,1+b*.9,y*oe(x)*.9],[2.15*y*Ht(x),1+2.15*b,2.15*y*oe(x)],.13)}for(let v of[-1,1])f.part("ball",c,v*.4,1.25,.95,.19,.26,.14),f.part("ball","#fff",v*.4+.06,1.35,1.07,.06,.07,.04);h.userData.hop=1}else if(a.bell){ge(f,[[0,-.05,0],[0,.15,0],[0,.7,0],[0,1.2,0],[0,1.45,0]],[1.25,1.42,1.25,.7,.06],(v,x)=>v<1?l:Ht(x*7)>.2?o:_n(o,"#ffffff",.4),14),f.part("round",c,0,.5,0,.5,.42,.5);for(let v=0;v<14;v++)f.part("ball",v%2?c:l,1.32*oe(v*di/14),0,1.32*Ht(v*di/14),.13,.16,.13);for(let v=0;v<7;v++)m(oe(v*.9)*.8,0,Ht(v*.9)*.8,x=>ge(x,[[0,.1,0],[.16,-.7,.05],[-.14,-1.5,0],[.1,-2.4,.1]],[v%2?.16:.08,v%2?.14:.07,.07,.015],v%2?o:l,5));h.userData.fly=a.fly}else if(a.orb){let v=new le(new vr(.62,1),new zi({color:o}));h.add(v);let x=new le(new vr(1.25,1),t(l,.35));h.add(x),h.userData.fly=a.fly}else if(a.fin){f.tri([0,0,2],[0,5,-1],[0,0,-2],o),f.tri([.4,0,0],[0,5,-1],[0,0,-2],l),f.part("round",o,0,-1.4,0,1.7,1.6,5),f.tri([0,0,-6],[0,2.4,-7.6],[0,0,-7],l);for(let v of[-1,1])f.part("ball",a.c[2],v*1,-.5,3.7,.2,.2,.2)}else if(a.hump){let v=a.big?2:1,x=(b,y)=>Ht(y)<-.45?d:Ht(y)>.72?p:b%2?o:l;for(let b=0;b<a.hump;b++)m(0,0,-b*7*v,y=>{let M=(1.75-.2*b)*v,S=[],w=[];for(let E=0;E<=8;E++){let P=E/8*ac;S.push([0,(-2.2+4.6*oe(P)*(1-.07*b))*v,Ht(P)*3.1*v]),w.push([M,M*1.05])}ge(y,S,w,x,9);for(let E=1;E<8;E++){let P=E/8*ac,F=(-2.2+4.6*oe(P)*(1-.07*b))*v,T=Ht(P)*3.1*v,L=M*.9;y.tri([0,F+L*oe(P),T+L*Ht(P)+.5*v],[0,F+L*oe(P),T+L*Ht(P)-.5*v],[0,F+(L+1.5*v)*oe(P),T+(L+1.2*v)*Ht(P)-.5*v],E%2?c:_n(c,l,.5))}a.big&&b===1&&(y.bar("#6b4a34",[.6,3.2,0],[2.6,12,-1.5],.4),y.bar("#6b4a34",[-.4,9.2,-1.6],[4.6,8.2,-.6],.22),y.tri([.4,9,-1.5],[4.2,8.1,-.7],[2,4.6,-.6],"#cfc4a8"))});m(0,0,6*v,b=>{let y=[],M=[];for(let S=0;S<=8;S++){let w=S/8;y.push([0,(-3+11.2*w)*v,(-3.4+3.4*oe(w*2.6)+.6*w)*v*.9]),M.push([(1.95-.7*w)*v,(1.95-.7*w)*v])}ge(b,y,M,x,10);for(let S=1;S<8;S++){let w=S/8,E=(-3+11.2*w)*v,P=(-3.4+3.4*oe(w*2.6)+.6*w)*v*.9-(1.8-.7*w)*v;b.tri([0,E-.7*v,P+.2],[0,E+.7*v,P+.2],[0,E+.7*v,P-1.7*v],S%2?c:_n(c,l,.5))}ge(b,[[0,8.1*v,-1.4*v],[0,8.9*v,-.2*v],[0,9*v,1.6*v],[0,8.5*v,3.4*v],[0,8.25*v,4.9*v]],[[1.1*v,1*v],[2*v,1.45*v],[1.75*v,1.1*v],[1.15*v,.7*v],[.55*v,.35*v]],(S,w)=>Ht(w)>.5?l:o,10),ge(b,[[0,7.7*v,-.6*v],[0,6.7*v,1.6*v],[0,6.35*v,3.2*v],[0,6.4*v,4.4*v]],[[1.4*v,.7*v],[1.35*v,.42*v],[.95*v,.32*v],[.35*v,.18*v]],(S,w)=>Ht(w)>.2?"#8f2c3a":d,9);for(let S of[-1,1]){if(A(b,S,1.45*v,9.45*v,1.5*v,.48*v),a.big)for(let[E,P,F]of[[1.6,9.1,.4],[1.05,9.2,2.6]])b.part("ball",c,S*E*v,P*v,F*v,.26*v,.24*v,.24*v);for(let E=0;E<6;E++){let P=(1.7+.52*E)*v,F=S*(1.35-.17*E)*v;ke(b,g,[F,8.15*v,P],[F*.96,(E===4?6.8:7.45)*v,P+.1*v],.17*v),ke(b,g,[F*.8,6.65*v,P-.2*v],[F*.82,7.3*v,P-.15*v],.13*v)}let w=[S*1.1*v,10*v,-.3*v];for(let[E,P,F,T]of[[1.6,11.2,-1.1,.36],[1.9,12.4,-1.4,.24]]){let L=[S*E*v,P*v,F*v];b.bar(a.big?g:c,w,L,T*v),w=L}ke(b,a.big?g:c,w,[S*1.7*v,13.6*v,-1*v],.24*v);for(let E=0;E<4;E++)b.tri([S*1.3*v,(9.2-.55*E)*v,-.3*v],[S*1.2*v,(8.6-.55*E)*v,-.5*v],[S*(3.9-.35*E)*v,(10.2-1.15*E)*v,-1.7*v],E%2?c:_n(o,c,.35));a.big||ge(b,[[S*.5*v,8.2*v,4.7*v],[S*1.7*v,7.4*v,5.4*v],[S*2.3*v,5.8*v,5*v]],[.12*v,.08*v,.02],c,5)}a.big&&(b.bar(l,[0,10.1*v,.4*v],[0,12*v,3.2*v],.11*v),b.bar(l,[0,12*v,3.2*v],[0,11*v,5.4*v],.09*v),b.part("ball","#ffe9a8",0,10.7*v,5.6*v,.5*v,.55*v,.5*v))})}else if(a.arms){for(let v=0;v<a.arms;v++)m(oe(v*di/a.arms)*8,0,Ht(v*di/a.arms)*8,x=>{let b=[],y=[],M=v*di/a.arms,S=-oe(M),w=-Ht(M);for(let E=0;E<=11;E++){let P=E/11,F=P>.6?(P-.6)*2.5:0;b.push([1.6*oe(E*.55+v)+S*F*F*3.2,-3+17.5*P-F*F*F*3.4,.96*Ht(E*.55+v)+w*F*F*3.2]),y.push(1.35*(1-P)**.8+.05)}ge(x,b,y,(E,P)=>E%3===0?l:o,8);for(let E=1;E<10;E++)for(let P of[-1,1]){let F=b[E],T=y[E];x.part("cylinder",c,F[0]+S*T*.85+w*P*T*.42,F[1],F[2]+w*T*.85-S*P*T*.42,T*.32,T*.32,T*.32)}});ge(f,[[0,-4,0],[0,-1,0],[0,2.2,-.6],[0,5.2,-1.8],[0,7,-3.2]],[5.2,5.2,4.3,2.6,.4],(v,x)=>Ht(x*5+v)>.6?l:o,12);for(let v of[-1,1])A(f,v,2.3,2,3.6,1.05),f.bar(p,[v*.2,-.4,4.9],[v*1.3,.2,4.7],.2);ke(f,"#2b2028",[0,.9,4.2],[0,-.7,5.7],.75)}else if(a.whale){ge(f,[[0,.6,-13],[0,.4,-9.5],[0,.1,-4],[0,0,2],[0,.1,7.5],[0,-.2,11.5],[0,-.5,13.2]],[[.6,.6],[2,1.8],[4.4,3.3],[5.1,3.8],[4.7,3.5],[3.1,2.4],[1,.9]],(v,x)=>Ht(x)<-.25?oe(x*22)>0?l:_n(l,o,.25):o,18),m(0,.4,-12,v=>{for(let x of[-1,1])v.tri([0,0,.6],[x*6.4,1.4,-5],[0,.4,-2.8],o),v.tri([0,0,.6],[x*3.6,1,-1.4],[x*6.4,1.4,-5],_n(o,l,.15))});for(let v of[-1,1])f.part("ball","#e8eef2",v*4.35,.3,8.4,.42,.42,.42),f.part("ball","#111",v*4.55,.3,8.5,.3,.32,.32),f.tri([v*4.2,-1.4,4.5],[v*9.5,-3.4,1],[v*4.1,-1.6,1.4],o),ge(f,[[v*4.4,-.6,9],[v*3.3,-.9,11.4],[0,-1.1,13.1]],[.12,.14,.12],_n(o,"#05060c",.4),5);for(let v=0;v<13;v++)f.part("cone","#e9e6da",3.2*oe(v*2.1),3.1+.5*Ht(v*1.7),6.5-v*.9,.35,.4,.35);f.tri([0,3.2,-3.4],[0,2.6,-6.6],[0,5,-6.2],l)}else if(a.maw){for(let x=0;x<5;x++){let b=26-x*5,y=new le(new yr(b-2.6,b,40,1,0,di*.82),t(x%2?c:"#6fd6ea",.35));y.rotation.x=-ac/2,y.position.y=.5-.1*x,h.add(y),u.push(y)}let v=new le(new Qr(8,30),new zi({color:l}));v.rotation.x=-ac/2,v.position.y=.35,h.add(v),h.userData.spin=1}if(f.p.length){let v=f.finish();h.add(v),h.userData.body=v}return{group:h,moving:u,o:a}};var{sin:tn,cos:o0,PI:Ki,abs:lc,max:Cr,min:Ql,hypot:p8}=Math,a0=Ki*2,c0={chest:"box #7a3f22 0 .8 0 1.7 1.2 1.1;box #a35a2c 0 1.65 0 1.8 .5 1.2;box #ffc64f 0 1.2 .6 1.9 .22 .1;box #ffc64f 0 1.25 .66 .4 .6 .1;box #ffc64f -.7 1.2 0 .16 1.5 1.24;box #ffc64f .7 1.2 0 .16 1.5 1.24",crate:"box #a9713f 0 .9 0 1.8 1.8 1.8;box #6f4426 0 1.75 0 1.95 .2 1.95;box #6f4426 0 .1 0 1.95 .2 1.95;box #6f4426 .85 .9 .92 .2 1.8 .1;box #6f4426 -.85 .9 .92 .2 1.8 .1",barrel:"cylinder #9a5a2e 0 1.1 0 .85 2.1 .85;cylinder #333c4c 0 1.7 0 .9 .18 .9;cylinder #333c4c 0 .5 0 .9 .18 .9;cylinder T 0 2.17 0 .7 .1 .7",bell:"cylinder #5d3823 -1.6 2.4 0 .18 4.8 .18;cylinder #5d3823 1.6 2.4 0 .18 4.8 .18;box #7b4a2b 0 4.8 0 4 .3 .4;cone T 0 3.7 0 1.05 1.5 1.05;cylinder T 0 2.95 0 1.15 .25 1.15;ball #473028 0 2.7 0 .27 .4 .27",beacon:"cliff #746c70 0 1 0 1.3 2 1.3;cylinder #3c3f4c 0 2.2 0 1.15 .5 1.15;cylinder #6b3a22 0 2.5 0 .8 .3 .8",lit:"cliff #746c70 0 1 0 1.3 2 1.3;cylinder #3c3f4c 0 2.2 0 1.15 .5 1.15;cone #ff8a2b 0 3.6 0 .85 2.4 .85;cone #ffe07a 0 3.3 0 .5 1.6 .5",stone:"cliff #8d8b93 0 2 0 1.15 4 .75;box T 0 2.5 .62 .16 1.9 .16;box T 0 2.9 .62 .8 .16 .16;box T .24 2 .62 .6 .14 .16",lamp:"cylinder #39343f 0 2 0 .13 4 .13;box #2c2b38 0 4.15 0 .95 .16 .95;ball T 0 4.8 0 .52 .62 .52;cone #2c2b38 0 5.6 0 .72 .5 .72",strand:"cylinder T 0 .3 0 1.25 .25 1.25;cylinder U 0 .6 0 1.05 .25 1.05;cylinder T 0 .9 0 .85 .25 .85;ball #fffbe0 0 1.9 0 .3 .3 .3;ball T .7 2.6 .2 .14 .14 .14;ball U -.6 3 -.3 .12 .12 .12",buoy:"cylinder T 0 .4 0 2.2 1.3 2.2;cone #f7ecd2 0 2.6 0 1.6 3.6 1.6;cylinder T 0 2.8 0 1 .7 1;ball #ffe27a 0 4.8 0 .55 .55 .55",door:"cliff #54505e -2.3 2.6 0 1.1 5.4 1.5;cliff #54505e 2.3 2.6 0 1.1 5.4 1.5;box #615c6c 0 5.5 0 6 1.3 2.2;box #0b0a14 0 2.4 0 3.6 4.9 1.1;ball T 0 5.6 1.15 .4 .4 .2",sign:"cylinder #6a4427 0 1.5 0 .14 3 .14;box #b98a53 0 2.6 .1 2.2 1 .14;box #6a4427 0 2.8 .2 1.5 .12 .06;box #6a4427 -.2 2.45 .2 1.1 .12 .06",flower:"cylinder #3a8a4d 0 .8 0 .07 1.6 .07;ball T .35 1.75 0 .34 .2 .34;ball T -.35 1.75 0 .34 .2 .34;ball T 0 1.75 .35 .34 .2 .34;ball T 0 1.75 -.35 .34 .2 .34;ball U 0 1.85 0 .24 .24 .24",book:"box T 0 .3 0 1.2 .3 .9;box #fff3d6 .04 .3 .04 1.18 .2 .86;box U -.5 .47 0 .14 .04 .92",egg:"round T 0 .8 0 .62 .85 .62;ball U .3 1.1 .45 .16 .16 .1;ball U -.3 .6 .5 .18 .14 .1",cage:"cylinder #394150 0 .15 0 1.5 .3 1.5;cylinder #394150 0 3.6 0 1.5 .25 1.5;cone #394150 0 4.2 0 1.4 1 1.4;"+[0,1,2,3,4,5,6,7].map(i=>`cylinder #7e8798 ${(1.35*tn(i*a0/8)).toFixed(2)} 1.9 ${(1.35*o0(i*a0/8)).toFixed(2)} .08 3.4 .08`).join(";"),lever:"box #5a5563 0 .4 0 1.4 .8 1;cylinder #cfd6df .4 1.7 0 .11 2.2 .11 .4;ball T .4 2.9 0 .3 .3 .3",flag:"cylinder #7b5733 0 2.6 0 .1 5.2 .1;box T .95 4.4 0 1.8 1.2 .08;box U .95 4.4 .05 .5 .5 .06",mirror:"cylinder #7c5a35 0 .9 0 .18 1.8 .18;box #c99c4a 0 3.1 0 2 2.6 .2;box #d8f6ff 0 3.1 .13 1.7 2.3 .06;box T .3 3.4 .17 .2 1.2 .02 .3",net:"box #d8c292 0 1.5 0 3.4 .08 .08;box #d8c292 0 .8 0 3.4 .08 .08;box #d8c292 0 .2 0 3.4 .08 .08;box #d8c292 -1.2 .8 0 .08 1.6 .08;box #d8c292 0 .8 0 .08 1.6 .08;box #d8c292 1.2 .8 0 .08 1.6 .08",kite:"cylinder #7b5733 0 1.6 0 .05 3 .05;box T 0 2.1 .05 1.5 1.5 .05;box U 0 2.1 .1 .5 .5 .03;ball U 0 .2 0 .17 .17 .17",drum:"cylinder T 0 1 0 1.2 1.8 1.2;cylinder #ffeccb 0 1.95 0 1.25 .15 1.25;cylinder U 0 1.75 0 1.28 .16 1.28;cylinder U 0 .25 0 1.28 .16 1.28",statue:"box #8e8a92 0 .5 0 2 1 2;cliff #a29da6 0 2.7 0 .75 3.4 .6;round #aaa6ae 0 5 0 .6 .75 .6;box T 0 5.05 .5 .7 .12 .2;cylinder #a29da6 .9 3.6 .3 .2 2.2 .2 .5",clock:"box #6a4025 0 2 0 1.3 4 .9;cylinder #f7ecd2 0 3.2 .3 .5 .5 .5;box #222 0 3.35 .82 .07 .5 .04;box #222 .13 3.2 .82 .3 .07 .04;cone #6a4025 0 4.4 0 1.1 .9 1.1",jar:"round T 0 .9 0 .8 .9 .8;cylinder T 0 1.75 0 .4 .5 .4;cylinder U 0 2 0 .48 .14 .48",mushroom:"cylinder #f4e6cc 0 .7 0 .28 1.4 .28;round T 0 1.5 0 1 .55 1;ball U .4 1.8 .4 .16 .12 .16;ball U -.4 1.85 .2 .13 .1 .13",feather:"box T 0 .9 0 .4 1.6 .05 .2;cylinder U 0 .8 0 .04 1.9 .04",fish:"round T 0 .9 0 .4 .35 .9;cone U 0 .9 -1 .5 .6 .2;ball #111 .28 1 .5 .08 .08 .08;ball #111 -.28 1 .5 .08 .08 .08",shell:"cone T 0 .6 0 .8 1.2 .8 .4;cylinder U 0 .3 0 .85 .15 .85;ball #fff4e0 0 .35 .6 .35 .3 .3",key:"cylinder T 0 1 0 .1 1.4 .1;ball T 0 1.9 0 .4 .4 .12;box T .25 .5 0 .5 .14 .1;box T .2 .8 0 .4 .14 .1",letter:"box #fff6df 0 .5 0 1.2 .06 .8;ball T 0 .56 0 .17 .06 .17",mask:"round T 0 1.4 0 .75 .95 .3;box #17131f -.28 1.55 .28 .26 .16 .1;box #17131f .28 1.55 .28 .26 .16 .1;box U 0 .95 .28 .5 .1 .1",anchor:"cylinder #3f4a5a 0 2.2 0 .2 3.6 .2;cylinder #3f4a5a 0 3.4 0 1 .18 .18;box #3f4a5a 0 .5 0 2.4 .35 .35;cone #3f4a5a 1.2 .9 0 .35 .9 .35;cone #3f4a5a -1.2 .9 0 .35 .9 .35;ball T 0 4.2 0 .35 .35 .12",gem:"ball T 0 1 0 .6 .9 .6;ball U .45 .5 .2 .25 .4 .25;ball U -.4 .5 -.2 .25 .35 .25",fire:"cylinder #6b4227 0 .2 0 1 .3 .3 .5;cylinder #6b4227 0 .2 0 .3 .3 1 .2;cone #ff7a2b 0 1.4 0 .75 2.2 .75;cone #ffe07a 0 1.1 0 .42 1.4 .42",cart:"box #8d5a30 0 1.5 0 2.4 .9 3.6;cylinder #5b3820 1.35 .9 -.9 .9 .9 .2;cylinder #5b3820 -1.35 .9 -.9 .9 .9 .2;box T 0 2.2 0 2.1 .7 3.1",boat:"box #7d4a28 0 .5 0 2.2 .9 6;cone #7d4a28 0 .5 3.6 1.1 1.5 .45;box #b98048 0 1 0 2.4 .2 6.1;box T 0 1.2 -1 2 .15 .7;box T 0 1.2 1.2 2 .15 .7",wreck:"box #4c382e 0 .8 0 7 1.6 15 .1;cylinder #3a2b25 1 5 2 .4 11 .4 .2;cylinder #3a2b25 -1 3.5 -4 .35 7 .35;box #bfae91 1 7.5 2 5 3 .1 .3;box #6a4d3a 0 1.8 3 6.4 .3 6 .12;cylinder #2f2521 3.4 2 0 .25 4 .25;cylinder #2f2521 -3.4 2 3 .25 4 .25;cylinder #2f2521 3.4 1.7 -4 .25 3.4 .25",raft:"cylinder #8a6238 0 .4 0 2.6 .5 2.6;box #b98a53 0 .8 0 3.6 .2 4.2;cylinder #6a4427 0 2.8 0 .12 4 .12;box T .7 3.8 0 1.4 1.3 .06",crown:"cylinder T 0 .6 0 .7 .6 .7;cone T .5 1.1 0 .2 .7 .2;cone T -.5 1.1 0 .2 .7 .2;cone T 0 1.1 .5 .2 .7 .2;cone T 0 1.1 -.5 .2 .7 .2;ball U 0 .7 .7 .16 .16 .12",lyre:"cylinder T -.6 1.4 0 .12 2.4 .12 .1;cylinder T .6 1.4 0 .12 2.4 .12 .1;box T 0 2.5 0 1.5 .16 .16;round U 0 .4 0 .9 .5 .4;box #fff 0 1.5 0 .03 2.1 .03;box #fff .25 1.5 0 .03 2.1 .03;box #fff -.25 1.5 0 .03 2.1 .03",pod:"round T 0 1.2 0 1 1.4 1;ball U 0 2.5 0 .3 .5 .3;cone #3a8a4d 0 .1 0 1.2 .4 1.2",gear:"cylinder T 0 .5 0 1.1 .35 1.1;box T 0 .5 0 2.7 .3 .5;box T 0 .5 0 .5 .3 2.7;box T 0 .5 0 2.1 .3 2.1 .78;cylinder U 0 .7 0 .35 .3 .35",grave:"box #8b8a93 0 1.3 0 1.5 2.6 .4;ball #8b8a93 0 2.6 0 .75 .6 .2;box T 0 1.7 .24 .8 .12 .05;box T 0 1.4 .24 .6 .1 .05",table:"box #8d5a30 0 1.6 0 3 .2 2;cylinder #6a4025 1.2 .8 .7 .12 1.6 .12;cylinder #6a4025 -1.2 .8 .7 .12 1.6 .12;cylinder #6a4025 1.2 .8 -.7 .12 1.6 .12;cylinder #6a4025 -1.2 .8 -.7 .12 1.6 .12;ball T .5 1.9 0 .3 .3 .3;cylinder U -.6 1.85 .2 .4 .12 .4",seed:"round T 0 .5 0 .4 .55 .4;cone U 0 1.1 0 .14 .5 .14",bones:"cylinder #efe6d0 0 .3 0 .15 2 .15 1;round #efe6d0 .9 .5 .4 .5 .45 .55;box #17131f 1 .55 .85 .15 .15 .1;cylinder #efe6d0 -.6 .2 .5 .12 1.4 .12;box #efe6d0 -.4 .2 -.5 1.3 .15 .15 .6",rope:"cylinder T 0 .15 0 1.1 .22 1.1;cylinder #cfae72 0 .4 0 .95 .22 .95;cylinder T 0 .62 0 .8 .2 .8",tomb:"box #77737f 0 .8 0 2.4 1.6 4.4;box #8f8b98 0 1.75 0 2.7 .3 4.7;box T 0 1.95 0 .4 .1 3;box T 0 1.95 .8 1.4 .1 .3",shard:"cone T 0 1.6 0 .7 3.2 .7;cone U .8 .9 .3 .4 1.8 .4 .3;cone T -.7 .7 -.3 .35 1.4 .35",post:"cylinder #6a4427 0 1.6 0 .3 3.2 .3;cylinder T 0 2.6 0 .36 .3 .36",knot:"round T 0 3 0 1.1 .7 1.1;cylinder U 0 1.4 0 .3 2.9 .3;cylinder T .9 3.4 0 .25 1.8 .25 .5;cylinder T -.9 2.6 0 .25 1.8 .25 .5",bridge:"box #9a6b3f 0 .3 0 4 .3 9;cylinder #6a4427 1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 4 .15 2.4 .15;cylinder #6a4427 1.9 1.4 -4 .15 2.4 .15;cylinder #6a4427 -1.9 1.4 -4 .15 2.4 .15",ball:"round #22242e 0 0 0 .7 .7 .7",bolt:"cone T 0 0 0 .22 1.2 .22",spit:"ball T 0 0 0 .5 .5 .5;ball U .2 .2 .2 .28 .28 .28",crateSea:"box #a9713f 0 .4 0 2.4 1.6 2.4;box #6f4426 0 1.2 0 2.6 .2 2.6;box T 0 .7 1.25 .8 .8 .1",bottle:"cylinder #7fd6a8 0 .6 0 .4 1 .4;cylinder #7fd6a8 0 1.3 0 .17 .5 .17;ball #7b5733 0 1.6 0 .18 .18 .18;box #fff6df 0 .6 .3 .3 .6 .2",spire:"cone #5f7f92 0 4 0 3.4 12 3.4;cone #86a9b8 1.8 2 1.2 1.8 7 1.8;cone #4b6677 -1.9 1.5 -.8 1.7 6 1.7",berg:"cliff #cfeefa 0 3 0 6 9 5;ball #f3fcff 1 8 0 4 3 4;ball #a7d8ea -3 1 2 3 4 3",mine:"round #353846 0 .6 0 1.5 1.5 1.5;cone T 0 2.3 0 .3 .8 .3;cone T 1.7 .8 0 .3 .5 .3;cone T -1.7 .8 0 .3 .5 .3"},m8=[...Object.keys(c0),...Object.keys($l)];function E2(i,t,e,n,s,r){let a=(B,X)=>new zi({color:B,transparent:!0,opacity:X,depthWrite:!1,blending:Kc,side:on,fog:!1}),o=(...B)=>new st(...B),l=new Map,c=new jt;i.add(c);function h(B,X="#ffd257",Q="#ff7a4a"){let j=new e;for(let nt of c0[B].split(";")){let[lt,ot,...tt]=nt.trim().split(/\s+/),it=tt.map(Number);j.part(lt,ot==="T"?X:ot==="U"?Q:ot.length===4?"#"+[...ot.slice(1)].map(ft=>ft+ft).join(""):ot,it[0],it[1],it[2],it[3],it[4],it[5],it[6]||0)}let G=new jt;return G.add(j.finish()),{group:G}}let f=T2(t,a);class u extends e{part(X,Q,...j){super.part(X,u.map(Q),...j)}tri(X,Q,j,G){super.tri(X,Q,j,typeof G=="string"?u.map(G):G)}}let d={company:{"#fff1c7":"#e9eef0","#f32c23":"#5a7f86","#1d4265":"#dfe5e4","#197d85":"#8fa9ab","#a1502e":"#c9cfcc","#6a3026":"#7d8f92","#ffbe3f":"#c7d2d2","#fff2a3":"#fbffff"},raider:{"#fff1c7":"#3a2f3c","#f32c23":"#e0752c","#1d4265":"#5b2733","#197d85":"#7a3340","#a1502e":"#4a3229","#ffbe3f":"#d8b06a"},ghost:{"#fff1c7":"#8fb7b2","#f32c23":"#3f6a6c","#1d4265":"#38545a","#197d85":"#5d8a88","#a1502e":"#4c6462","#6a3026":"#33474a","#ffbe3f":"#a5d8c8","#ce8044":"#5b7a76","#b96935":"#4c6865"},trader:{"#fff1c7":"#f6d79a","#f32c23":"#2f8a5a","#1d4265":"#8a4a2c","#197d85":"#c98a3a"},crown:{"#fff1c7":"#7a2036","#f32c23":"#ffd257","#1d4265":"#2a1d3a","#197d85":"#a83246"}};function p(B){return u.map=X=>d[B]?.[X]||X,{group:Jl(u,{Group:jt}),ship:!0}}let g=(()=>{let B=new e;return B.part("box","#dfe9f2",0,0,1.7,.09,.34,3),B.part("cone","#dfe9f2",0,.1,3.3,.05,.7,.17),B.part("box","#ffc64f",0,0,.15,.6,.5,.14),B.part("cylinder","#6a3026",0,0,-.3,.12,.12,.8),B})(),_=()=>{let B=g.finish();return B.castShadow=!1,B};function m(B){let X=B.look||{},Q=X.home||{id:3,culture:"colonial",tradition:"",biome:""},j=X.seed??7,G;try{G=Q.alien&&!X.body&&!X.coat?Xl(t,j%7,Q,"balanced"):ua(t,j,Q,X.body||"human",X.coat?{coat:X.coat,hair:X.hair||"#33262c",style:X.style??j}:null,X.job?{kind:X.job,x:j*3,z:j}:{kind:"town",x:j*3,z:j},"balanced")}catch(lt){console.warn("person",lt),G=ua(t,1,Q,"human",null,{kind:"town",x:0,z:0},"lite")}let nt=new jt;if(nt.add(G),X.armed){let lt=_();lt.position.set(1.15,2.9,.4),lt.rotation.x=-.5,nt.add(lt),nt.userData.sword=lt}return{group:nt,person:G}}function A(B){if(B.kind==="person")return m(B);if(B.kind==="ship")return p(B.tint);if(B.kind==="beam"){let X=new le(new qi(1.5,2.2,90,14,1,!0),a(B.tint||"#ffe08a",.3));X.position.y=45;let Q=new le(new yr(3.2,4,30),a(B.tint||"#ffe08a",.8));Q.rotation.x=-Ki/2,Q.position.y=.35;let j=new jt;return j.add(X,Q),{group:j,beam:X,ring:Q}}if(B.kind==="mark"){let X=new le(new yr(.93,1,48),new zi({color:B.tint||"#ff4a30",transparent:!0,opacity:.9,depthWrite:!1,depthTest:!1,side:on,fog:!1})),Q=new le(new Qr(1,34),new zi({color:B.tint||"#ff4a30",transparent:!0,opacity:.26,depthWrite:!1,depthTest:!1,side:on,fog:!1}));X.rotation.x=Q.rotation.x=-Ki/2,X.position.y=Q.position.y=.4;let j=new jt;return j.add(X,Q),j.renderOrder=3,X.renderOrder=Q.renderOrder=3,{group:j,mark:Q}}if(B.kind==="cone"){let X=new le(new Qr(1,20,Ki/2-(B.arc||.5),(B.arc||.5)*2),new zi({color:B.tint||"#ffd24a",transparent:!0,opacity:.28,depthWrite:!1,side:on,fog:!1}));X.rotation.x=-Ki/2,X.rotation.z=Ki,X.position.y=.5;let Q=new jt,j=new jt;return X.scale.y=-1,j.add(X),Q.add(j),{group:Q}}if(B.kind==="line"){let X=new le(new qi(.2,.2,1,6),new zi({color:B.tint||"#ffe08a"})),Q=new jt;return Q.add(X),{group:Q,line:X}}return c0[B.kind]?h(B.kind,B.tint,B.tint2):$l[B.kind]?f(B.kind,B.tint,B.tint2,B.eye):(console.warn("Unknown actor",B.kind),h("crate"))}function v(B){c.remove(B.group),B.group.traverse(X=>{if(X.isMesh&&(X.geometry.dispose(),B.person&&!X.parent.userData.sword&&X!==B.group.userData.sword)){X.skeleton?.dispose();for(let Q of[].concat(X.material))Q.map?.dispose(),Q.dispose()}})}let x=(B,X)=>n(s(B,X),B,X),b=null,y=()=>typeof Play<"u"&&Play.on?Play.me():null;function M(B,X,Q){let j=new Set;for(let G of B){j.add(G.id);let nt=l.get(G.id),lt=G.kind+(G.tint||"")+(G.look?.seed??"")+(G.look?.coat||"");nt&&nt.key!==lt&&(v(nt),l.delete(G.id),nt=null),nt||(nt=A(G),nt.key=lt,l.set(G.id,nt),c.add(nt.group),nt.seen=X);let ot=nt.group,tt=(G.size||1)*(G.grow??1),it=G.wind||0,ft=G.move||0,q=(G.y!=null?G.y:b?0:Cr(0,(Q||x)(G.x,G.z)))+(G.lift||0),at=X+(G.id.length*1.7+G.x*.01);if(nt.ship&&(q+=.4*tn(at*1.4)),nt.group.userData.fly&&(q+=nt.group.userData.fly*tt+.5*tn(at*2.2)-it*1.4*tt),ot.userData.drift&&(q+=.25+.2*tn(at*1.7)),ot.userData.hop&&(q+=ft*lc(tn(at*6))*1.2*tt),G.sink&&(q-=G.sink),ot.position.set(G.x,q,G.z),ot.rotation.set(G.tilt||0,G.rot||0,nt.ship?.05*tn(at):G.roll||0,"YXZ"),ot.scale.set(tt*(1+.25*(G.hurt||0)),tt*(1-.22*(G.hurt||0)+it*.1),tt*(1+.25*(G.hurt||0))),ot.visible=!G.hidden,nt.person){let dt=nt.person.userData;dt.move&&dt.move(at,at*8,ft*.48),dt.gesture&&(dt.gesture.value=it?1.6+it:G.talk?.7+.5*tn(X*4):.3),dt.blink&&(dt.blink.value=Cr(0,.95-lc(at%4-2)*11));let ut=ot.userData.sword;ut&&(ut.rotation.x=-.5-it*1.5+(G.swing||0)*2.1,ut.rotation.y=(G.swing||0)*.8)}if(nt.beam){let dt=y(),ut=dt?Cr(.12,Ql(1,(p8(dt.x-G.x,dt.z-G.z)-16)/60)):1;nt.beam.material.opacity=(.2+.1*tn(X*3))*ut,nt.ring.scale.setScalar(1+.2*tn(X*3)),nt.beam.visible=!b}if(nt.mark&&(ot.scale.set(G.size,1,G.size),nt.mark.scale.setScalar(Cr(.02,G.fill||0))),G.kind==="cone"&&ot.scale.set(G.size,1,G.size),nt.line){let dt=o(G.x,q,G.z),ut=o(G.x2,(G.y2??Cr(0,x(G.x2,G.z2)))+(G.lift||0),G.z2),_t=ut.clone().sub(dt),bt=_t.length();ot.rotation.set(0,0,0),ot.scale.set(1,1,1),nt.line.position.copy(_t).multiplyScalar(.5),nt.line.scale.set(G.size||1,bt,G.size||1),nt.line.quaternion.setFromUnitVectors(o(0,1,0),_t.normalize())}let ht=nt.moving;if(ht){let dt=ot.userData;dt.coil?ht.forEach((ut,_t)=>{ut.position.x=.55*tn(at*5-_t*.9)*(.3+ft),ut.position.y=.6+(_t===0?it*1.8:_t===1?it*1:0)}):nt.o.hump?ht.forEach((ut,_t)=>{_t<ht.length-1?ut.position.y=(nt.o.big?1.4:.7)*(1.4*tn(at*2-_t*1.1)-1.2):(ut.position.y=-1+1.2*tn(at*1.6)+it*3,ut.rotation.x=it*.5)}):nt.o.arms?ht.forEach((ut,_t)=>{ut.rotation.x=.25*tn(at*1.5+_t)+it*.3,ut.rotation.z=.25*o0(at*1.3+_t*2)}):dt.spin?ht.forEach((ut,_t)=>{ut.rotation.z=-X*(1+.5*_t)}):nt.o.wings?ht.forEach((ut,_t)=>{ut.rotation.z=(_t%2?1:-1)*(.2+.65*tn(at*(nt.o.wings>2.5?7:13))-it*.4)}):nt.o.golem?ht.forEach((ut,_t)=>{let bt=_t%2===0,At=_t<2?1:-1;ut.rotation.x=bt?-it*2.4+ft*.6*tn(at*6)*At:ft*.7*tn(at*6)*-At}):nt.o.whale?ht.forEach(ut=>{ut.rotation.x=.3*tn(at*1.4)}):nt.o.ghost?ht.forEach((ut,_t)=>{ut.rotation.x=_t<2?-.35-it*1.5+.2*tn(at*2+_t):.3*tn(at*2.6+_t)}):nt.o.bell?ht.forEach((ut,_t)=>{ut.rotation.x=.3*tn(at*2+_t)}):ht.forEach((ut,_t)=>{ut.rotation.x=ft*.75*tn(at*9+_t*Ki*(_t%2?1:.5)+(_t>=ht.length/2?Ki:0))-(nt.o.claws&&_t>=ht.length-2?it*.9:0)})}G.fade!=null&&G.fade<1&&(ot.visible=ot.visible&&G.fade>.05),G.dead&&(ot.rotation.z=Ql(1.5,G.dead*3))}for(let[G,nt]of l)j.has(G)||(v(nt),l.delete(G))}let S=260,w=new Float32Array(S*3),E=new Float32Array(S*3),P=[];for(let B=0;B<S;B++)w[B*3+1]=-9999,P.push({life:0,v:o()});let F=new Pe;F.setAttribute("position",new sn(w,3)),F.setAttribute("color",new sn(E,3));let T=new $r(F,new xr({size:.8,vertexColors:!0,transparent:!0,opacity:.95,depthWrite:!1}));T.frustumCulled=!1,i.add(T);let L=0,I=0,D=new Et;function V(B,X,Q,j,G,nt=9,lt=8,ot=.7){D.set(G);for(let tt=0;tt<j;tt++){let it=L=(L+1)%S,ft=P[it],Z=Math.random()*a0,q=nt*(.3+Math.random()*.8);ft.life=ot*(.6+Math.random()*.6),ft.v.set(o0(Z)*q,lt*(.3+Math.random()),tn(Z)*q),w[it*3]=B,w[it*3+1]=X,w[it*3+2]=Q,E[it*3]=D.r,E[it*3+1]=D.g,E[it*3+2]=D.b}}let N=[];function k(B,X,Q,j="#eaffff",G=1,nt=3){let lt=new le(new yr(3.4*G,6.4*G,22,1,Ki/2-1.05,2.1),a(j,.75));lt.rotation.set(-Ki/2,0,0);let ot=new jt;lt.scale.y=-1,lt.rotation.z=Ki,ot.add(lt),ot.rotation.set(.12,Q,.25*(Math.random()-.5),"YXZ"),ot.position.set(B,(b?0:x(B,X))+nt,X),c.add(ot),N.push({g:ot,m:lt,t:.2})}let C=_();C.visible=!1,C.scale.setScalar(1.05);let O,z;function U(){z!==r.group&&(z=r.group,O=z.userData.bones,(O?.["hand+"]||z).add(C),O?.["hand+"]&&C.position.set(.03,-.2,.1))}function R(B,X){if(U(),C.visible=B,!B)return;let Q=Cr(0,Ql(1,X)),j=tn(Q*Ki);O?.["hand+"]?(C.rotation.set(Q?-.1:.75,0,0),Q&&(O["upper+"].rotation.set(-1.5-.5*j,.9-2.3*Q,.25,"YXZ"),O["forearm+"].rotation.set(-.25*(1-Q),0,0),O.chest.rotation.y+=.5-Q)):(C.position.set(1.05-1.7*Q,2.95+.6*j,.45+.9*j),C.rotation.set(Q?.1:-.62,Q?1.5-3*Q:.12,0,"YXZ"))}function H(B){let X=Ql(.05,Cr(0,B-I));I=B;for(let Q=0;Q<S;Q++){let j=P[Q];if(!(j.life<=0)){if(j.life-=X,j.life<=0){w[Q*3+1]=-9999;continue}j.v.y-=22*X,w[Q*3]+=j.v.x*X,w[Q*3+1]+=j.v.y*X,w[Q*3+2]+=j.v.z*X}}F.attributes.position.needsUpdate=!0,F.attributes.color.needsUpdate=!0;for(let Q=N.length;Q--;){let j=N[Q];j.t-=X,j.m.material.opacity=Cr(0,j.t*3.6),j.t<=0&&(c.remove(j.g),j.m.geometry.dispose(),j.m.material.dispose(),N.splice(Q,1))}}let W={cave:["#4b4a58","#6a6474","#3a3947","#ffb35c"],mine:["#5b4a40","#7a5f4a","#3f342f","#ffc26a"],crypt:["#57586a","#72748a","#3c3d4e","#8fc7ff"],hold:["#5b3b28","#7d5233","#3c281e","#ffcf86"],temple:["#8a744e","#b0925c","#5e4f38","#ffe08a"],ice:["#7fb4cf","#c1e6f3","#5d8fae","#dffaff"],root:["#4a5a3a","#6d7a45","#33412c","#c9ff8a"],lava:["#4a3034","#6a3d38","#2d1f26","#ff7a3a"],library:["#6a4530","#8d5f3d","#45302a","#ffd9a0"],reef:["#3b6f7c","#5fa3a0","#28505e","#8affea"],slack:["#8d949c","#b4bbc1","#6c737c","#e8f4ff"],dream:["#6a4f8c","#9a74bd","#46356b","#ffc0f5"]},Y={cave:[["bones"],["mushroom","#8a7fc0","#fff"],["shard","#7a8fb0","#a8bcd8",.6],["stone","#6f8aa8","",.6]],mine:[["cart","#c98a3a"],["gear","#8f7a5a","#5a4a3a",.8],["crate"],["barrel","#5a4030"],["shard","#e0a04a","#ffd98a",.5]],crypt:[["tomb","#8fa4c8","",.7],["grave","#5a6478"],["bones"],["jar","#7f8aa8","#4a5268"],["lamp","#8fc7ff","",.8]],hold:[["barrel","#8a4a2a"],["crate"],["rope","#b89a5f"],["chest"],["net"],["anchor","#6a7888","",.7]],temple:[["statue","#ffd257","",.9],["jar","#c98a4a","#ffe0a0"],["statue","#8fd8c8","",.8],["book","#a5713c","#ffd257"],["stone","#ffd98a","",.7]],ice:[["shard","#cfeefa","#8fc8e8",.9],["shard","#a8d8f0","#ffffff",.6],["bones"],["boat","#b98048","",.5]],root:[["mushroom","#c4486a","#fff"],["mushroom","#e0a13c","#fff",1.3],["flower","#c9ff8a","#ffe08a"],["seed","#c98a3a","#8fc46a",1.4],["bones"]],lava:[["shard","#ff7a3a","#ffc06a",.7],["shard","#5a3a40","#ff8a4a",.9],["bones"],["stone","#ff8a3a","",.6]],library:[["table","#ffd9a0","#c9905a"],["book","#b0413e","#ffd257",1.4],["book","#3d6d8c","#fff",1.4],["letter","#c4182b","",1.2],["clock","","",.8],["lamp","#ffd9a0","",.7]],reef:[["shell","#ffb8a0","#fff",1.4],["shard","#ff8aa0","#ffc0c8",.7],["shard","#5fd8c8","#b0fff0",.7],["anchor","#4a6a78","",.8],["chest"],["jar","#6fa8a0","#d8c8a0"]],slack:[["boat","#8d949c","",.7],["clock","","",.9],["chest"],["sign"],["cage","","",.7],["grave","#aab2ba"]],dream:[["mushroom","#ff8ac4","#fff",1.6],["clock","","",1.1],["egg","#c0f0ff","#ff9ad0",1.4],["flower","#ffd0f0","#ffe98a",1.6],["mirror","#ffc0f5","",.9]]};function J(B,X,Q){$();let[j,G,nt,lt]=W[X]||W.cave,ot=new e,tt=new jt,it=(Z,q)=>(B[q]?.[Z]??"#")==="#";for(let Z=-1;Z<=B.length;Z++)for(let q=-1;q<=B[0].length;q++){let at=q*Q,ht=Z*Q;if(it(q,Z)){let dt=!1;for(let _t=-1;_t<2;_t++)for(let bt=-1;bt<2;bt++)it(q+_t,Z+bt)||(dt=!0);if(!dt)continue;let ut=X==="hold"||X==="library"||X==="temple"?7:6+2.6*lc(tn(q*3.1+Z*5.7));if(ot.part("box",(q+Z)%2?j:G,at,ut/2,ht,Q,ut,Q),X!=="hold"&&X!=="library"&&X!=="temple"&&ot.part("cliff",(q*3+Z)%2?G:j,at,ut*.45,ht,Q*.68,ut*.95,Q*.68,q+Z),X==="library")for(let _t=0;_t<3;_t++)ot.part("box",["#b0413e","#3d6d8c","#d9a441","#4f8a5c"][lc(q+Z+_t)%4],at,1.4+_t*2.1,ht,Q*1.02,1.5,Q*1.02)}else{let dt=(bt,At)=>"#"+new Et(bt).multiplyScalar(At).getHexString(),ut=bt=>lc(tn(q*12.9+Z*78.2+bt*37.7)*43758.5)%1;if(X==="hold")for(let bt=0;bt<5;bt++)ot.part("box",dt(nt,1.15+.35*ut(bt)),at+(bt-2)*Q/5,-.5,ht,Q/5-.14,1,Q);else for(let bt=0;bt<4;bt++)ot.part("box",dt(nt,1.12+.3*ut(bt)),at+(bt%2-.5)*Q/2,-.5+.05*ut(bt+4),ht+((bt>>1)-.5)*Q/2,Q/2-.12,1,Q/2-.12);ot.part("box",dt(nt,.6),at,-.62,ht,Q,1,Q);let _t=Y[X]||Y.cave;for(let[bt,At]of[[1,0],[-1,0],[0,1],[0,-1]])if(it(q+bt,Z+At)&&ut(bt*3+At*7+9)<.5&&B[Z][q]!=="*"){let gt=_t[Math.floor(ut(bt+At*5+2)*_t.length)],pt=h(gt[0],gt[1]||void 0,gt[2]||void 0).group,Tt=ut(bt-At+5)-.5;pt.position.set(at+bt*4.6+At*Tt*6,0,ht+At*4.6+bt*Tt*6),pt.rotation.y=Math.atan2(-bt,-At)+Tt,pt.scale.setScalar((gt[3]||1)*(1.2+.6*ut(bt+11))),tt.add(pt)}}}tt.add(ot.finish());let ft=[];for(let Z=0;Z<B.length;Z++)for(let q=0;q<B[0].length;q++)if(B[Z][q]==="*"){let at=h("lamp",lt).group;if(at.position.set(q*Q,0,Z*Q),tt.add(at),ft.length<5){let ht=new jo(lt,420,70,1.6);ht.position.set(q*Q,5.6,Z*Q),tt.add(ht),ft.push(ht)}}i.add(tt),b={g:tt,lamps:ft,theme:X,color:new Et(W[X]?.[2]||"#22222c").multiplyScalar(.35),lampc:lt}}function $(){b&&(i.remove(b.g),b.g.traverse(B=>{B.isMesh&&B.geometry.dispose()}),b=null)}return{sync:M,tick:H,burst:V,slash:k,sword:R,enter:J,leave:$,height:x,get below(){return b},group:c,points:T,kinds:m8}}var{sin:se,cos:Ne,PI:co,hypot:g8,min:x8,max:l9}=Math,Ci=co*2,v8={velshari:"Unfurl the magsail",lumen:"Flash the light lattice",stone:"Launch an ore capsule",myco:"Awaken the spore pod",thal:"Send a sonar pulse",skaari:"Signal a flyby",arb:"Energize the force cage",rem:"Assemble a probe",choir:"Call a stellar flare",arch:"Run a forecast"};function A2(i,t,e){let n,s,r=-20,a=0,o=(l,c,h,f)=>{let u=c?.alien&&c.sites.find(m=>m.kind==="farm"),d=u?g8(h-c.x-u.x,f-c.y-u.z):1/0;if(s&&(c!==n||d>360)&&(i.remove(s.root),s.root.traverse(m=>{m.geometry&&m.geometry.dispose()}),n=s=null),d>360)return"";s||(n=c,r=-20,s=y8(t,c.alien),s.root.position.set(c.x+u.x,e(c,u.x,u.z),c.y+u.z),i.add(s.root)),a=l;let p=l-r,g=p>=0&&p<6,_=g?p/6:l%18/18;return s.tick(_,l,g?se(co*_):0),d<94?v8[c.alien]:""};return o.activate=()=>{s&&(r=a)},o}function y8(i,t){let e=new jt,n=new i,s=new i,r=new i,[a,o,l,c,h]=oc(t),f=new Et(h).multiplyScalar(2.8),u=new Et("#ffbb48").multiplyScalar(2.5),d=new Et("#48ebff").multiplyScalar(2.6),p=(S,w,E,P,F,T,L=T,I=T)=>S.part("round",w,E,P,F,T,L,I),g=(S,w,E,P,F,T,L,I,D=0)=>S.part("box",w,E,P,F,T,L,I,D);function _(S,w,E,P,F=40){for(let T=0;T<F;T++){let L=Ci*T/F,I=Ci*(T+1)/F;S.tri(E(L,-P),E(L,P),E(I,P),w),S.tri(E(L,-P),E(I,P),E(I,-P),w)}}let m=(S,w,E,P,F=E)=>_(S,w,(T,L)=>[(E+L)*Ne(T),P+(F+L)*se(T),0],.31),A=(S,w,E,P)=>_(S,w,(F,T)=>[(E+T)*Ne(F),P,(E+T)*se(F)],.48),v=S=>{let w=S.finish();return w.castShadow=!1,e.add(w),w},x=(S,w,E,P,F=1)=>{S.position.set(w,E,P),S.scale.setScalar(F)},b;for(let S of[-1,1])for(let w of[-16,18]){let E=S*17;n.part("cylinder",o,E,1,w,3,4,3);for(let P=0;P<6;P++){let F=Ci*P/6,T=Ne(F),L=se(F);n.bar(a,[E+3.2*T,.25,w+3.2*L],[E+1.48*T,4.4,w+1.48*L],.29),n.bar(c,[E+1.48*T,4.4,w+1.48*L],[E+.43*T,6.2,w+.43*L],.11)}n.part("cylinder",c,E,3,w,3.3,.7,3.3),p(n,f,E,4.2,w,1.25,1.8,1.25)}switch(t){case"velshari":for(let S of[18.7,19.4,19.7])_(s,S>19?d:c,(w,E)=>[(S+E)*Ne(w),(S+E)*se(w)*.68,.38*se(6*w)],.068,88);m(s,d,19,0,11),m(s,c,18.4,0,10.5);for(let S=0;S<12;S++){let w=S*Ci/12;s.bar(c,[0,0,5],[19*Ne(w),11*se(w),0],.09)}p(s,c,0,0,5,6,1.8,2.8);for(let S=-2;S<=2;S++)g(s,l,2*S,.6,7,1.6,1.7,1.5);r.part("cone",d,0,0,0,2.2,6,2.2),b=(S,w,E,P,F)=>{x(S,6*se(E*Ci),22+3*se(P),-2,1+.25*F),S.rotation.y=.63*se(E*Ci),x(w,0,9,13,1+.5*F),w.rotation.y=P};break;case"lumen":for(let S=0;S<16;S++){let w=S*Ci/16;s.bar(c,[0,0,0],[10*Ne(w),4,10*se(w)],.059),s.bar(a,[0,7,0],[10*Ne(w),4,10*se(w)],.079)}for(let S=-5;S<=5;S++){let w=(E,P)=>[E*2,P+E*E*.15,Ne(E*.3)*3];s.tri(w(S,0),w(S+1,0),[0,9,0],S%2?a:"#fffce9"),p(r,S%2?u:f,2*S,1.7*Ne(S),0,1.15),S<5&&r.bar(c,[2*S,1.7*Ne(S),0],[2*S+2,1.7*Ne(S+1),0],.2)}for(let S of[-1,1])p(s,c,4*S,-1,0,1.9,2.6,1.9);b=(S,w,E,P,F)=>{x(S,0,14+23*E*E,-3,1-.64*E**8),S.rotation.z=.16*se(P),x(w,0,8,3,1+.2*F),w.rotation.y=.22*se(P)};break;case"stone":for(let S of[-1,1]){for(let w=0;w<10;w++){let E=-15+w*3,P=6+(E+16)*24/29;n.bar(l,[E,0,S*2],[E,P,S*2],.31),n.bar(c,[E,P-1,S*2],[E+3,0,S*2],.13)}n.bar(o,[-16,6,S*2],[13,30,S*2],1);for(let w=0;w<12;w++)p(n,d,-16+2.6*w,6.8+2.15*w,S*2,.57);n.bar(c,[S*13,0,0],[S*13,18+S*10.76,0],1.1)}p(s,u,0,0,0,3.4,1.4,1.4),s.part("cylinder",a,0,0,0,1.6,1,1.6);for(let S=0;S<6;S++)r.part("cone",d,Ne(S)*3,1,se(S)*3,1.7,6+S%3,1.7);b=(S,w,E,P,F)=>{let T=E*E;x(S,-16+50*T,7+41.38*T,0,1-T**6),S.rotation.z=.692,x(w,12,6,11,1+.23*F),w.rotation.y=P*.4};break;case"myco":for(let S=0;S<12;S++){let w=14*Ne(S*2.4),E=10*se(S*2.4);for(let P=0;P<5;P++){let F=T=>[w*T/5,.45+.23*se(T*1.7+S),E*T/5+se(T*1.6+S)];s.bar(c,F(P),F(P+1),.12),s.bar(f,F(P),[F(P)[0]+se(P),.4,F(P)[2]+1.1],.049)}s.bar("#ffe1ac",[0,0,0],[w,1,E],.28),s.bar(a,[w,0,E],[w,5+S%4,E],.5),p(s,S%2?l:f,w,5+S%4,E,2.2,1.2,2.2),r.part("ball",f,.6*w,S,.6*E,.42,.6,.42)}for(let S of[-1,1])p(n,c,S*3,4,0,3,4,5);b=(S,w,E,P,F)=>{x(S,0,.4,0,.2+.85*se(co*E)),x(w,0,6+E*17,0,1+.3*F),w.rotation.y=P};break;case"thal":for(let S=0;S<3;S++){let w=S*Ci/3;n.bar(l,[Ne(w)*7,0,se(w)*7],[Ne(w)*4,11,se(w)*4],.9)}for(let S=0;S<8;S++)_(n,S%2?d:c,(w,E)=>[(5.4+E)*Ne(w)*Ne(S*.39),12+(5.4+E)*se(w),(5.4+E)*Ne(w)*se(S*.39)],.063);p(n,l,0,12,0,5),m(n,f,5.6,12);for(let S of[s,r])m(S,d,14,0),A(S,f,14,0);b=(S,w,E,P,F)=>{for(let[T,L]of[[S,0],[w,.5]]){let I=(3*E+L)%1;x(T,0,12,3+15*I,.19+I),T.rotation.y=.36*se(P)}};break;case"skaari":for(let S of[-1,1]){for(let w=-5;w<=5;w++){let E=3.16-.043*w*w;g(s,w===-2?"#be3737":"#8a99ba",w*1.9,0,E*S,1.76,2.52,.52),g(s,d,w*1.9,.55,(E+.3)*S,.72,.21,.16)}for(let w=0;w<4;w++)s.part("cone",w%2?u:"#d05531",-11-w,0,S*2,1-.21*w,1.2,1-.21*w)}p(s,o,0,0,0,13,2.4,3),g(s,c,-2,1,0,13,2,6),g(s,d,1,2,2,26,.56,.7);for(let S of[-1,1])s.tri([7,0,0],[-11,0,10*S],[-6,0,0],a),p(s,u,-11,0,S*2,3,1,1);p(r,d,0,0,0,5,.47,.47),b=(S,w,E,P,F)=>{let T=50*E-25;x(S,T,22+2*se(P),0),S.rotation.x=.3*se(P),x(w,T+14+33*E,24+2*se(P),2,E<.6?1:.04)};break;case"arb":for(let S=0;S<8;S++)_(r,S%2?u:c,(w,E)=>[(5.35+S*.43+E)*Ne(w),.16*se(4*w+S),(5.35+S*.43+E)*se(w)],.114,68);m(n,u,5.33,18),p(n,"#09061d",0,18,0,5.1);for(let S=0;S<6;S++){let w=S*Ci/6;g(s,o,13*Ne(w),13*se(w),0,3.6,3.6,3.6),g(s,f,13*Ne(w),13*se(w),1.9,2,.61,.34)}m(s,f,13,0),A(r,u,8,0),A(r,f,6.2,0),b=(S,w,E,P,F)=>{x(S,0,18,0,1-.27*F),S.rotation.z=E*Ci,x(w,0,18,0),w.rotation.set(.32,0,P*.46)};break;case"rem":for(let S=0;S<18;S++){let w=S*Ci/18;g(s,o,4*Ne(w),2*se(w*3),4*se(w),2,3,2,w),p(r,f,8*Ne(w),3*se(w*3),8*se(w),.55)}for(let S of[-1,1])for(let w=-1;w<=1;w++)s.bar(a,[3*S,0,w*2],[S*8,-4,w*6],.48),s.bar(o,[S*8,-4,w*6],[S*9,-9,w*7],.39);for(let S=-4;S<=4;S++)for(let w=-2;w<=2;w++)S*S+w*w<18&&g(s,(S+w)%4?"#576477":f,S*.93,w*.97,4.4-.088*S*S,.81,.86,.62);p(s,f,0,1,5,1.4),b=(S,w,E,P,F)=>{x(S,0,10+E**4*24,0,x8(1,.12+2*E)),x(w,0,12,0,1.7-E),w.rotation.y=P*2,S.rotation.y=.41*se(P)};break;case"choir":for(let S=0;S<9;S++)_(s,S%3?"#ff721c":u,(w,E)=>[(8+S*.67+E)*Ne(w),(7+.58*S+E)*se(w)+.5*se(6*w+S*.41),se(w*2+S*.53)*5],.12,72);p(n,u,0,16,0,6.8);for(let S=-4;S<=4;S++)g(n,l,4*S,29-S*S*.28,-3,3.1,4,1,.15*S);for(let S of[-1,1])_(s,u,(w,E)=>[12*Ne(w)+E,8*se(w)+2*se(6*w+S)+E,2*Ne(6*w+S)],.45,84);p(r,d,0,0,0,1.7),b=(S,w,E,P,F)=>{x(S,0,18,0,1+.41*F),S.rotation.z=P*.34,x(w,12*Ne(E*Ci),18+9*se(E*Ci),3)};break;case"arch":for(let S=0;S<6;S++){let w=E=>[Ne(E*co/3)*4,0,se(E*co/3)*4];s.tri(w(S),w(S+1),[0,8,0],S%2?c:u),s.tri(w(S+1),w(S),[0,-8,0],S%2?"#dc8030":u),p(r,S%2?h:d,12*Ne(S*co/3),12*se(S*co/3),0,1.3)}for(let S=0;S<3;S++){let w=S*1.047;_(r,u,(E,P)=>[(13+P)*Ne(E),(13+P)*se(E)*Ne(w),(13+P)*se(E)*se(w)],.097,64)}m(r,f,12,0),A(r,c,15,0),b=(S,w,E,P,F)=>{x(S,0,17+2*se(P),0,1+.28*F),S.rotation.y=P,x(w,0,17,0),w.rotation.set(.3,E*Ci,P*.27)};break}v(n);let y=v(s),M=v(r);return{root:e,tick:(S,w,E)=>b(y,M,S,w,E)}}var{sin:ts,cos:Rr,PI:Kl,hypot:fc,atan2:l0}=Math,b8=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]],_8=["I dye silk twice. Once in tea, once in morning light.","Hold still. There\u2019s a very rare pollinator on your hat.","First one past the harbor wall buys the other a kite!","I can hear a cracked pearl before I see it.","Letters fly faster when you leave out the apologies.","This watch runs a minute fast. I like having time to spare.","A forest can fit in that little pocket of yours.","Don\u2019t bring a torch. The moths will show us the way.","You can blow a whole sunset into a bottle here.","Follow my footprints. Especially where they stop.","Hear that echo? That\u2019s our lowest voice warming up.","A good prism splits the light. A great one puts it back.","I keep the first bell I ever cast. Terrible sound.","If the ash falls sideways, start running.","Count the gusts between the banners. That\u2019s tomorrow\u2019s weather.","The canal rises exactly one thumb before the tide turns.","Your footsteps are half a beat ahead. I like it.","This shell still sings the tune my sister taught it.","I\u2019ve drawn this cloud three times. It refuses to sit still.","The violet caps go in the soup. The blue ones get names.","Try this knot. The harder the wind pulls, the tighter it holds.","I found a whole missing year in the tide marks.","One pinch for warmth. Two for courage.","I leave one corner of every mirror unpolished. A little mystery."],M8=new Map([[4,22],[11,9],[26,36],[37,30],[54,47],[63,42],[66,43],[77,67]]),C2=i=>{let t=i.sites.find(e=>e.kind==="town");return{id:i.id,x:i.x+t.x,z:i.y+t.z}},R2=i=>({x:i.x+i.port.x,z:i.y+i.port.shore+i.port.sign*400});function P2(i,t,e,n){let s=b8.map(([b,y,M,S,w,E],P)=>{let F=n[b],T=n[M8.get(b)];return{...C2(F),name:y,role:M,coat:"#"+S,hair:"#"+w,kind:E,style:P,line:_8[P],trip:T&&{away:C2(T),a:R2(F),b:R2(T)}}}),r=n[7],a={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:r.y+r.h*1.6,boat:!0};s.push(a);let o=new Map,l=[a];for(let b of s)b.boat||(o.set(b.id,b),b.trip&&(o.set(b.trip.away.id,b),l.push(b)));function c(b,y){if(b.boat){let I=y*.084;return{x:b.x+66*Rr(I),z:b.z+36*ts(I),yaw:l0(-66*ts(I),36*Rr(I)),sailing:!0,to:7}}let M=b,S=(y+b.style*37)%360;if(b.trip){let{away:I,a:D,b:V}=b.trip;if(S>=90&&S<180||S>=270){let N=S<180,k=S%90/90,C=N?k:1-k;return{x:D.x+(V.x-D.x)*C,z:D.z+(V.z-D.z)*C,yaw:l0(V.x-D.x,V.z-D.z)+(N?0:Kl),sailing:!0,to:N?I.id:b.id}}S>=180&&(M=I)}let w=34+b.style%7*4,E=(y+b.style*7)%w,P=E<5,F=Math.max(0,E-5)/(w-5)*Kl*2+b.style,T=1.1+b.style%4*.4,L=16+b.style%6*2;return{x:M.x+T*Rr(F),z:M.z+L*ts(F),yaw:l0(-T*ts(F),L*Rr(F)),id:M.id,rest:P}}function h(b,y){let M=c(b,A(b,y));return(M.sailing?b.boat?"Off ":"Sailing to ":"")+n[M.to??M.id].name}let f,u,d,p,g,_,m;function A(b,y){if(b!==g||y<_||y>=_+21)return y;let M=y-_;if(M<7)return _;let S=(M-7)/14;return y-7*(1-S)*(1-S)*(1+2*S)}function v(b,y,M=!1){let S=c(b,y),{x:w,z:E,yaw:P,sailing:F}=S,T=F?56:b.kind==="giant"?18:10;return M&&(g=b,_=y),{x:w+(F?33:0),y:E+(F?T:Math.sign(Rr(P)||1)*T),yaw:F?-.53:Rr(P)>=0?0:Kl,pitch:F?.29:b.kind==="dwarf"?.59:b.kind==="giant"?.2:.47}}function x(b,y,M,S,w){f&&(f.visible=!1);let E,P;if(y){if(E=o.get(y.id),!E||typeof Play<"u"&&Play.on&&Play.hides(E.name)||(P=c(E,A(E,b)),P.id!==y.id||fc(M-P.x,S-P.z)>173))return""}else{let T=520;for(let L of l){let I=c(L,A(L,b));if(!I.sailing)continue;let D=fc(M-I.x,S-I.z);D<T&&(T=D,P=I,E=L)}if(!E)return""}let F=!!P.sailing;if((u!==E||F!==d||m!==w)&&(f&&(i.remove(f),f.traverse(T=>{T.isMesh&&T.geometry.dispose()}),p&&p.children[0].material.dispose()),p=E.boat?null:ua(t,12+E.style,n[E.id],E.kind,E,null,w),f=F?w8(t,E.coat):p,F&&p&&(p.position.set(0,4.1,7),f.add(p)),i.add(f),u=E,d=F,m=w),f.visible=!0,f.rotation.y=P.yaw,F?(f.position.set(P.x,.35*ts(1.55*b),P.z),f.rotation.z=.045*ts(b*1.2)):f.position.set(P.x,e(y,P.x-y.x,P.z-y.y)+.12,P.z),p){let T=E===g&&b>=_&&b<_+7;p.userData.gesture.value=T?1.6+.46*ts(b*6):P.rest?.47+.27*ts(b*3+E.style):0,p.userData.stride.value=F||P.rest||T?0:.36*ts(4.4*b)*fc(.14*ts(P.yaw),Rr(P.yaw)),p.userData.blink.value=Math.max(0,1-Math.abs((b+E.style)%4.4-1.21)*13),p.userData.move?.(b,4.4*b,F||P.rest||T?0:.36*fc(.14*ts(P.yaw),Rr(P.yaw)))}return fc(M-P.x,S-P.z)<(F?115:32)?E.name+" \xB7 "+E.role:""}return{list:s,update:x,meet:v,route:c,where:h,get current(){return u}}}function w8(i,t="#eb5943"){let e=new jt,n=new i,s="#ffc64c",r="#182843";for(let a of[-1,1]){n.part("round",r,a*4,1,0,2.2,3,15),n.part("round",s,a*4,2.5,0,2.35,1.4,15.4),n.bar(s,[a*4,3,10],[a*3,7,16],.47);for(let o=0;o<5;o++)n.part("ball","#66ddea",a*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let l=(u,d)=>[a*(.32+d*(10-7*u)),6+18*u,3-7*u+4*ts(u*Kl)*d],c=o/8,h=c+.125,f=o===0||o===7?s:o===4?r:t;n.tri(l(c,0),l(c,1),l(h,1),f),n.tri(l(h,1),l(h,0),l(c,0),f)}}return n.part("box","#9b492e",0,3.65,0,11,.9,18),n.bar(r,[0,3,3],[0,26,-5],.38),n.part("ball",s,0,26,-5,.9,.9,.9),n.tri([0,26,-5],[0,23,-4],[0,25,-15],s),e.add(n.finish()),e}function I2(){let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=rand(52433);t.fillStyle="#fff",t.fillRect(0,1008,16,16);let n=(a,o=0)=>"rgb("+a+","+(a-o)+","+(a-o*.75)+")";function s(a,o,l,c,h,f,u=!1){t.save(),t.translate(a,o),t.rotate(l);let d=(e()-.5)*h*.47;t.beginPath(),t.moveTo(0,0),t.bezierCurveTo(-h*.73,-c*.36,-h*(u?.68:.36),-c*.86,d,-c),t.bezierCurveTo(h*.57,-c*.83,h*.62,-c*.36,0,0),t.fillStyle=n(f-27),t.fill(),t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(d*.32,-c*.51,d,-c),t.bezierCurveTo(h*.57,-c*.83,h*.62,-c*.36,0,0),t.fillStyle=n(f+22,u?5:0),t.fill(),t.restore()}function r(a,o,l,c,h){t.strokeStyle=n(78,14),t.lineWidth=h,t.beginPath(),t.moveTo(a,o),t.lineTo(l,c),t.stroke()}for(let a=0;a<4;a++){if(t.save(),t.translate(a%2*512,Math.floor(a/2)*512),t.beginPath(),t.rect(7,7,498,498),t.clip(),a===3){r(256,512,256,10,7);for(let h of[-1,1])for(let f=0;f<38;f++){let u=(f+e()*.48)/39,d=256,p=494-u*455,g=(46+166*Math.sin(u*3.14)**.7)*(1-.19*e()),_=(1.05-u)*-43-50*u-e()*39,m=d+g*h;t.beginPath(),t.moveTo(d,p+7),t.quadraticCurveTo(d+g*.57*h,p+_*.43,m,p+_),t.quadraticCurveTo(d+g*.56*h,p+_*.45-16,d,p-8),t.fillStyle=n(132+e()*121),t.fill()}t.restore();continue}let o=[],l=a===2,c=a===1;if(l){let h=256,f=510;for(let u=0;u<12;u++){let d=u/12,p=258+13*Math.sin(d*5),g=466-36*u;r(h,f,p,g,10-7*d),h=p,f=g;for(let _ of[-1,1]){let m=194*(.7+.29*e())*(1-d**2.3),A=62*(.62+.58*e()),v=p,x=g;for(let b=1;b<=6;b++){let y=b/6,M=p+_*m*y,S=g-A*(y*.63+y*y*.37)+9*Math.sin(y*3+u);r(v,x,M,S,5-y*3);let w=Math.atan2(M-v,x-S);for(let E=0;E<12;E++){let P=e();o.push([v+(M-v)*P,x+(S-x)*P,w+(E%2?1:-1)*(.24+e()*.94),22+36*e(),5+8*e()])}v=M,x=S}}}}else{let h=[[256,511],[242,408],[267,317],[244,235],[260,149],[233,60]];for(let f=1;f<h.length;f++)r(...h[f-1],...h[f],7-f);for(let f=0;f<10;f++){let[u,d]=h[1+Math.floor(f/2)],p=(f%2?1:-1)*(1.34-.085*f+.27*(e()-.5)),g=(125+e()*91)*(f>=8?.32:1);f>7&&(d+=60);for(let _=0;_<4;_++){let m=u+Math.sin(p+_*.12)*g/4,A=d-Math.cos(p+_*.12)*g/4;r(u,d,m,A,4-_*.8);let v=p+(_%2?1:-1)*(.35+.73*e()),x=27+53*e(),b=m+Math.sin(v)*x,y=A-Math.cos(v)*x;r(m,A,b,y,2.3);for(let M=0;M<5;M++){let S=.15+M*.21;o.push([m+(b-m)*S,A+(y-A)*S,v+(M%2?1:-1)*(M===4?.07:.53+e()*.88),31+25*e(),21+15*e()])}u=m,d=A}}}o.sort((h,f)=>f[1]-h[1]);for(let[h,f,u,d,p]of o){let g=139+82*e()+26*(1-f/512);if(c&&e()<.59){let _=13+12*e();for(let m=0;m<5;m++)s(h,f,u+m*1.257,_,_*.91,g+14,!0);t.fillStyle="#ffc585",t.beginPath(),t.arc(h,f,3,0,6.29),t.fill()}else s(h,f,u,d,p,c?g-41:g)}t.restore()}return i}function ma(i,t,e,n,s,r=[0,0,0],a=1,o=0,l=null,c=!1){let{sin:h,cos:f,PI:u}=Math,d=rand(5384+n*751+o*173),p=e==="sakura"||e==="candy",g=e==="pine"||e==="snow",_=e==="cypress",m=e==="marsh",A=e==="savanna",v=e==="forest"||e==="cloudwood",x=e==="palm"||e==="canal"||e==="desert",b=e==="thorn",y=t(p?"#542c38":x?"#996344":b?"#402f4d":"#593b34"),S=(l||(x?["#134139","#25743e","#7bbf35","#d3e44d"]:p?["#9f3f62","#eb789c","#ffc8d3","#fff4de"]:e==="snow"?["#20435a","#528396","#d3edf4","#fffaff"]:g||_?["#103941","#175c50","#3c9167","#94c968"]:A?["#6d4725","#9c7d22","#deac39","#ffde76"]:e==="sky"||e==="gem"?["#243558","#267794","#46c9bf","#b6ffda"]:e==="bamboo"?["#154637","#488340","#8fbd3c","#d6ec71"]:[["#113a42","#226944","#70af38","#c8df62"],["#123d48","#257755","#52b864","#b7e36e"],["#712f29","#c25922","#ff9c28","#ffdf67"],["#123b44","#357048","#71a83b","#c7dd66"],["#193e53","#116655","#54af79","#bcdf86"]][n%5])).map(t),w=R=>(R=Math.min(2.999,Math.max(0,R)),S[R|0].clone().lerp(S[(R|0)+1],R%1)),E=(R,H,W,Y)=>[R[0]+f(H)*W,R[1]+Y,R[2]+h(H)*W],P=(R,H,W)=>R.map((Y,J)=>Y+(H[J]-Y)*W);function F(R,H){i.push(r[0]+a*R[0],r[1]+a*R[1],r[2]+a*R[2],H)}function T(R,H,W=5){let Y=X=>{let Q=Math.hypot(...X)||1;return X.map(j=>j/Q)},J=([X,Q,j],[G,nt,lt])=>[Q*lt-j*nt,j*G-X*lt,X*nt-Q*G];if(s&&W>=5&&R.length>=5){let X=[],Q=[];for(let j=1;j<R.length;j++){let G=R[j-1],nt=R[j],lt=R[Math.max(0,j-2)],ot=R[Math.min(R.length-1,j+1)];X.push(G,G.map((tt,it)=>(9*(tt+nt[it])-lt[it]-ot[it])/16)),Q.push(H[j-1],.47*H[j-1]+.53*H[j])}R=X.concat([R.at(-1)]),H=Q.concat(H.at(-1))}let $,B=[0,0,1];for(let X=0;X<R.length;X++){let Q=R[X],j=R[Math.max(0,X-1)],G=R[Math.min(X+1,R.length-1)],nt=Y(G.map((tt,it)=>tt-j[it]));Math.abs(nt[2])>.94&&!X&&(B=[1,0,0]);let lt=Y(J(nt,B));B=Y(J(lt,nt));let ot=[];for(let tt=0;tt<W;tt++){let it=tt*2*u/W+.039*X,ft=H[X]*(1+.103*h(tt*13.1+X*.31)),Z=Q.map((at,ht)=>at+ft*(lt[ht]*f(it)+B[ht]*h(it))),q=y.clone().multiplyScalar(.95+.37*f(it+.5)+.32*h(15*tt)+.18*X/R.length);ot.push([Z,q])}if($)for(let tt=0;tt<W;tt++){let it=(tt+1)%W;for(let ft of[$[tt],ot[tt],ot[it],$[tt],ot[it],$[it]])F(...ft)}$=ot}}function L(R,H,W,Y,J,$,B,X,Q=0,j=s?2:1){let G=Q%2*.5,nt=Q>1?0:.5,lt;for(let ot=0;ot<=j;ot++){let tt=ot/j,it=Y*tt+B*4*tt*(1-tt),ft=E(R,H,W*tt,it),Z=[-1,1].map(q=>{let at=$+(tt-.4)*.83*h(H*7),ht=J*(Q<2?.68+.43*h(u*tt):1);return[E(ft,H+u/2,q*ht*.5*f(at),q*ht*.5*h(at)),w(X+.96*tt+.13*q+.18*h(tt*u)),G+(q>0?.5:Q===2?.019:0),nt+tt*.5]});if(lt){let q=i.p.length/3,at=[];for(let[ht,dt,ut,_t]of[lt[0],Z[0],lt[1],lt[1],Z[0],Z[1]])F(ht,dt),at.push(ut,_t);(i.sprays??=[]).push([q,null,at])}lt=Z}}if(c){for(let R=0;R<9;R++){let H=o+R*2.4,W=7+2*h(R*13+o),Y=3+4*f(H*5),J=E([0,0,0],H+.31,W*.52,Y*.42),$=E([0,0,0],H,W,Y);T([[0,0,0],J,$],[.92,.51,.065],4);for(let B=0;B<7;B++)L(B%2?J:$,H+2.4*B,5.7,2.2+3*h(B+R),6.6,.7*f(B+R),.88,.8+.59*h(H*6+B),p?1:0)}return}let I=[0,-2,0],D=[0,.25,0];function V(R){if(s)for(let H=0;H<5;H++){let W=H*2.4+n+.52*d(),Y=R*(1.48+d()*1.25);T([[0,R*(1.88+d()),0],E(D,W,R*.79,.45*R),E(D,W+.17,Y*.73,-.34*R),E(D,W+.29,Y,-1.3*R)],[R*.52,R*.59,R*.41,.19],5)}}if(x){let R=[2.8,15,.36];T([I,D,[-.61,3,0],[-.69,6,.32],[0,10,.68],[1.46,13,.56],R],[1.2,.97,.74,.58,.54,.45,.38],s?9:4);for(let H=0;H<15;H++){let W=H*2.4,Y=10.8-3.6*(H/15)**2+h(H)*1.3;L(R,W,Y,-6.4+H*.96,4.7+d(),h(H)*.42,3.1+d()*1.35,.58+H*.087,3,s?6:3)}for(let H=0;H<3;H++)i.part("ball","#986329",r[0]+(2.8+f(H*2)*.57)*a,r[1]+14.5*a,r[2]+(.36+h(H*2)*.57)*a,.54*a,.75*a,.54*a);return}if(e==="bamboo"){for(let R=0;R<5;R++){let H=R*2.4,W=E(I,H,2.1,0),Y=17+h(R*7)*5,J=E(W,H,2,Y+2),$=[W,P(W,J,.42),P(W,J,.76),J];if(s)for(let B=1;B<4;B++)i.bar("#609348",...$.slice(B-1,B+1),.26);else i.bar("#609348",W,J,.26);for(let B=0;B<(s?10:4);B++)L(P(W,J,.61+.37*B/(s?10:4)),H+B*2.4,4.3,1,2.7,h(B),.66,1.2,2)}return}if(g||_){let R=_?26:28;T([I,D,[.24,5,.1],[-.23,14,0],[.13,21,.2],[0,R,0]],[1.45,1.08,.86,.58,.31,.05],s?8:4),V(.93);let H=_?36:42;for(let W=0;W<H;W++){let Y=(W+.4*h(W*17))/H,J=W*2.4+n+.38*h(W*15),$=[h(Y*5)*.15,(_?3.3:6.1)+Y*(R-(_?4.3:7.1)),.08],B=(_?2.85*(.8+.22*h(Y*4)):7.44)*(1-.88*Y**(_?4:1))*(.91+.13*h(W*17)),X=_?6.5*(1-Y**4):-.41*B+2.13+.66*h(W*9),Q=(e==="snow"?1.12:.37)+.85*Y+.22*h(J),j=_?.84:1;s&&W<33&&T([$,E($,J,B*.51,X*.52-.45),E($,J,B*.91,X*.88)],[.23*(1-Y),.13*(1-Y),.035],3);for(let G of[-1,1])L($,J+G*.19,B*1.19,X,B*(_?1.13:.77)+1,G*j*.59,-.38,Q,2);if(s)for(let G of[-1,1])L(E($,J,B*.43,X*.42-.39),J+G*.65,B*.57,1+X*.58,B*.46+.63,G*.41,.33,Q+.42,2)}return}let N=v?24:m?13:A?15:p?13:16,k=A?1.32:m?.87:1,C=n*1.34+o*.816,O=v?1.78:1.23,z=[I,D,E(D,C,.57,N*.19),E(D,C+.26,1.32,N*.37),E(D,C+1.04,1.24,N*.51),E(D,C+2.06,1.64,N*.68),E(D,C+2.35,2.25,N*.86),E(D,C+2,2.8,N)];T(z,[1.53,1.28,.94,.76,.58,.43,.26,.05].map(R=>R*O),s?13:4),V(O);let U=9;for(let R=0;R<U;R++){let H=R*2.4+C+.44*h(R*81+o),W=R/U,Y=2.32+W*4.66,J=P(z[Y|0],z[(Y|0)+1],Y%1),$=k*(7.8-4*W*W+2.53*h(R*3.7+C)),B=N*(A?.97:.67+.47*W)+1.29*h(R*5.4+C),X=E(J,H-.36*f(R),$*.14,(B-J[1])*.33),Q=E(J,H-.28*h(R*4+1),$*.39,(B-J[1])*(.51+.11*h(R*4+1))),j=E(J,H+.118*f(R*7),$*.71,(B-J[1])*.78),G=E(J,H,$,B-J[1]),nt=O*(.47-.28*W);if(T(s?[J,X,Q,j,G]:[J,j,G],s?[nt*1.07,nt*.78,nt*.51,nt*.31,.045]:[nt,nt*.5,.08],s?5:3),m&&R<4){let lt=P(z[2],z[3],.17+.21*R),ot=E(D,H+.35,3.4+.84*f(R*3),-1.45),tt=E(lt,H-.21,2.9+.44*h(R*3),.26),it=ft=>P(P(lt,tt,ft),P(tt,ot,ft),ft);T([lt,it(.28),it(.54),it(.79),ot],[.64,.47,.35,.27,.15],s?5:3)}for(let lt=-1;lt<=1;lt++){if(b&&!s&&lt!==0)continue;let ot=lt===0?G:lt<0?Q:j,tt=H+lt*(.84+.37*h(R*4.1))+.18*h(R),it=(lt===0?1.57:3.31)+.69*f(10*R+lt),ft=E(ot,tt,it,(lt===0?1.22:B-ot[1])+.75*h(H+lt)),Z=E(P(ot,ft,.52),tt+1.57,.26,.22);if((s||b)&&T([ot,Z,ft],[nt*.33,nt*.16,.012],3),b){for(let dt of[-1,1])T([Z,E(ft,tt+dt,1.45,2.25)],[.14,.02],3);s&&R%2===0&&i.part("ball","#ff994f",...ft,.36,.75,.36);continue}let q=.46+.81*W+.26*f(tt)+.13*h(R*5)+ +p*.23,at=(A?1.23:v?1.19:1)*(.95+.16*h(R*9+lt)),ht=s?6:2;for(let dt=0;dt<ht;dt++){let ut=tt+dt*2.4,_t=h(R*1.72+lt*2.36+dt*6.91),bt=dt%3===1,At=at*(bt?2.67:3.65)*(s?1:1.38),gt=(bt?2.78:.98)+_t*1.39;L(s?dt%2?ft:Z:P(ot,ft,.44),ut,At,gt*(A?.48:1),at*(s?4.35:7.2),.78*f(ut*3+R),.76+.26*_t,q+(bt?.34:0),p?1:0)}if(s&&!A){let dt=E(ft,tt+.87,1.82,1.83+h(H));T([Z,dt],[.118,.012],3),L(dt,tt+.93,2.56,.37+h(R),3.02,.81,.31,q+.5,p?1:0)}if(s&&(m||p||e==="cloudwood")&&lt!==0){let dt=m?3.3:2.2,ut=E(ft,tt,1.44,-.34),_t=E(ut,tt+.26,.75,-dt*.63);T([ft,ut,_t],[.067,.036,.01],3);for(let bt=0;bt<2;bt++){let At=P(ut,_t,bt*.88),gt=tt+(bt-.5)*1.6;L(At,gt,1.36,-dt*(.53+.29*f(R+bt)),1.84,.5*h(bt),.19,q-.07,p?1:0)}}}}}var f0=new WeakMap,S8;function T8(){if(!fe)return new Fi(I2());let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=rand(6451);t.fillStyle="white",t.fillRect(0,448,64,64);function n(r,a,o,l,c,h){t.save(),t.translate(r,a),t.rotate(o),t.fillStyle="rgb("+h+","+h+","+h+")",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(c,-l*.32,1,-l),t.quadraticCurveTo(-c*.82,-l*.64,0,0),t.fill(),t.fillStyle="rgba(255,255,246,.45)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(c,-l*.32,1,-l),t.fill(),t.restore()}function s(){for(let r=0;r<2;r++){t.save(),t.translate(r===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip(),t.strokeStyle="rgb(70,60,52)";let a=[];for(let o=0;o<13;o++){let l=(e()-.5)*2.9,c=52+e()*52,h=128+Math.sin(l)*c,f=160-Math.cos(l)*c;t.lineWidth=2,t.beginPath(),t.moveTo(128,170),t.quadraticCurveTo(128+Math.sin(l)*c*.3,160-c*.6,h,f),t.stroke();for(let u=0;u<44;u++){let d=.25+e()*.85,p=(e()-.5)*34;a.push([128+Math.sin(l)*c*d+p*Math.cos(l),165-Math.cos(l)*c*d+p*Math.sin(l)+(e()-.5)*16,l])}}a.forEach(([o,l,c],h)=>{let f=95+Math.floor(150*h/a.length*(.55+.45*e()));if(r===1){for(let u=0;u<5;u++)n(o,l,h+u*1.257,7+e()*2,6,f+20);t.fillStyle="rgb("+f+","+(f-40)+","+(f-40)+")",t.beginPath(),t.arc(o,l,1.4,0,6.29),t.fill()}else n(o,l,c+(e()-.5)*2.6,10+e()*8,5+e()*3,f)}),t.restore()}}return s(),new Fi(i)}function h0(i){if(!f0.has(i)){let t=i.clone();t.onBeforeCompile=e=>{i.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.x+vMapUv.y>.001)totalEmissiveRadiance+=diffuseColor.rgb*`+(fe?".05":".31")+";")},t.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",t.map=S8??=T8(),t.alphaTest=.39,f0.set(i,t)}return f0.get(i)}function L2(i){let t=new Float32Array(2*i.p.length/3);for(let[e,n,s]of i.sprays)t.set(s||[n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*e);return t}function E8(){let i=_i.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=ce.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var A8=`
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
}`;function D2(i,t,e,n,s,r){E8(),i.info.autoReset=!1;let a=new gr(1,1,as),o=new Ni(1,1,{depthTexture:a}),l=new Ss,c=new mr,h=new ie,f=new zn({uniforms:{picture:{value:o.texture},zMap:{value:a},pixel:{value:h},dusk:n,night:s,other:r},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:A8,depthWrite:!1,depthTest:!1}),u=new le(new ws(2,2),f);return u.frustumCulled=!1,l.add(u),()=>{let{width:d,height:p}=i.domElement;!d||!p||((o.width!==d||o.height!==p)&&(o.setSize(d,p),h.set(1/d,1/p)),i.info.reset(),i.setRenderTarget(o),i.render(t,e),i.setRenderTarget(null),i.render(l,c))}}function U2(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let l=0;l<12;l++){let c=(l+.36*i())*e/12,h=l%3===0?72+i()*54:19+i()*27,f=68+i()*98;for(let u=0;u<18;u++){let d=i()*2-1,p=(1-d*d)*h*(.5+.54*i()),g=14+i()*25+h*.12;r.push([c+f*d,213-p,g*1.21,g]);for(let _=0;_<3;_++)r.push([c+f*d+i()*g*1.6-g*.8,213-p-g*.74,g*.51,g*(.22+i()*.3)])}}function a(l,c,h,f,u){s.fillStyle=u;for(let d of[0,-e,e])l+d+h<0||l+d-h>e||(s.beginPath(),s.ellipse(l+d,c,h,f,-.1,0,Math.PI*2),s.fill())}for(let[l,c,h,f]of r)a(l+1,c-2,h+1,f+1,"#ffff00");for(let[l,c,h,f]of r)a(l,c,h,f,"#ff0000");for(let[l,c,h,f]of r)a(l-4,c+6,h*.96,f*.91,"#db0000");for(let[l,c,h,f]of r)a(l-8,c+15,h*.94,f*.86,"#9b0000");for(let[l,c,h,f]of r)a(l-9,c+21,h*.88,f*.83,"#400000");for(let l=0;l<170;l++)a(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new Fi(t);return o.wrapS=Xi,{value:o}}function k2({watch:i,focus:t,wind:e,grain:n,blankRoad:s}){return{built:(c=!1)=>h=>{h.uniforms.guard=i,h.uniforms.focus=t,h.uniforms.brushMap=n,h.uniforms.clock=e,rc(h),h.vertexShader=`attribute float mat; varying float stuff; varying vec3 surface,own;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;own=position;stuff=mat;`),h.fragmentShader="const bool SOLID="+c+`;
`+ha+`uniform sampler2D brushMap; uniform float clock; uniform vec3 guard,focus; varying float stuff; varying vec3 surface,own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},cliffs:c=>{rc(c),c.uniforms.grain=n,c.vertexShader=`varying vec3 own;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 own=position;`),c.fragmentShader=ha+`uniform sampler2D grain; varying vec3 own;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump*1.2);")},land:function(c){rc(c),c.uniforms.grain=n,c.uniforms.routes={value:this.userData.routes||s},c.uniforms.cell={value:this.userData.cell||new ie},c.uniforms.clock=e,c.vertexShader=`varying vec3 localPos,lie; varying vec2 shore;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 localPos=position; lie=normal; shore=uv;`),c.fragmentShader=ha+`uniform sampler2D grain,routes; uniform vec2 cell; uniform float clock; varying vec3 localPos,lie; varying vec2 shore;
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
 `).replace("#include <normal_fragment_maps>","normal=normalize(normal+mat3(viewMatrix)*photoBump);")},greens:(c=!1)=>h=>{rc(h),h.uniforms.breeze=e,h.uniforms.washMap=n,h.uniforms.guard=i,h.uniforms.focus=t,h.vertexShader=`attribute float mat; varying float stuff; varying vec3 foliage,own,heart,lay,trunk; varying vec3 bend; uniform float breeze;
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
 `),c&&(h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>","if(stuff>9.5&&stuff<12.5){vec4 shotTexel=texture2D(map,vMapUv);diffuseColor*=shotTexel;}")),h.fragmentShader=ha+`uniform sampler2D washMap; varying float stuff; varying vec3 foliage,own,heart,bend,lay,trunk; uniform vec3 guard,focus;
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
  #include <opaque_fragment>`)}}}var N2=i=>i+`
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
}`,z2=i=>i+ha+`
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
}`;var{sin:Mn,cos:F2,PI:Ks}=Math,De=(i,t,e,n=0)=>[i[0]+e*F2(t),i[1]+n,i[2]+e*Mn(t)],O2=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),ga=(i,t=1)=>new Et(i).multiplyScalar(t);function t1(i,t,e,n,s){function r(c,h,f,u,d=13,p=null){let g=new st().subVectors(new st(...h),new st(...c)).cross(new st(...f).sub(new st(...c))).normalize(),_=0;for(let m of[c,h,f])i.push(...m),t.push(g.x,g.y,g.z),p?n.push(...p[_++]):n.push(0,0),e.push(u.r,u.g,u.b),s.push(d)}function a(c,h,f,u=9,d=0){let p;c.forEach(([g,_,m,A,v=1],x)=>{let b=Array.from({length:h},(y,M)=>De([g,_,m],M*2*Ks/h,A*(1+(M%2?d:0))));if(x)for(let y=0;y<h;y++){let M=(y+1)%h,S=ga(f,v*(.91+.09*F2(y*2.4)));r(p[y],b[y],p[M],S,u),r(p[M],b[y],b[M],S,u)}p=b})}function o(c,h,f,u,d,p){let g=O2(c,h,.44);g[1]+=d;let _=De(g,f,u),m=De(g,f,-u),A=c[1]>4?13.1:13;r(c,_,h,p,A,[[0,0],[-1,.44],[0,1]]),r(c,h,m,p.clone().multiplyScalar(.78),A,[[0,0],[0,1],[1,.44]])}function l(c,h,f,u,d,p){let g=(_,m)=>De(De(c,h,_*f,u*_+.54*Mn(Ks*_)),h+Ks/2,d*m*Mn(Ks*_),-.14*Math.abs(m)*Mn(Ks*_));for(let _ of[-1,1]){let m=g(.38,_),A=g(.76,_),v=g(.62,0),x=g(1,0),b=[_,.38],y=[_,.76],M=[0,.62];r(c,m,v,p,13.25,[[0,0],b,M]),r(v,m,A,p,13.25,[M,b,y]),r(v,A,x,p,13.25,[M,y,[0,1]])}}return{tri:r,stem:a,blade:o,rosette:l}}function e1(i,t,e,n){let s=[],r=[],a=[],o=[],l=[],{tri:c,stem:h,blade:f}=t1(s,r,a,o,l),u=t*.37;if(i==="palm"){let p=2.8+1.6*Mn(u),g=[0,-2,0],_=[p,19,1],m=x=>[p*x*x-.72*Mn(Ks*x),19*x,x],A=[[...g,1.68]],v=e?16:4;for(let x=0;x<=v;x++){let b=x/v,y=.99-.45*b+.66*Math.exp(-14*b);e&&x&&A.push([...m(b-.012),y*1.13,.76]),A.push([...m(b),y,1+.16*Mn(23*b)])}h(A,e?8:5,"#937252");for(let x=0;x<14;x++){let b=u+x*2.4,y=13.7-x*.52+Mn(x*19),M=3+x*.65,S=ga(x<3?"#887338":x<9?"#517732":"#89ab42",.85+.15*Mn(x)),w=P=>De(_,b+P*.14,y*P,M*P+14*P*(1-P)-9*P*P),E=e?10:4;for(let P=0;P<E;P++){let F=P/E,T=w(F),L=w((P+1)/E);for(let I of[-1,1]){let D=I*(.35+1.7*Mn((F+.07)*Ks))*(1-.25*F),V=(C,O)=>De(w(C),b+Ks/2,O,-Math.abs(O)*.29),N=V(F,D*.64),k=V((P+1)/E,P===E-1?0:D*.64);if(c(T,N,L,S),c(N,k,L,S),e){let C=V(Math.min(1,F+.16),D*1.38);C[1]-=.6+.42*Mn(x*7+P),c(T,L,C,S.clone().multiplyScalar(.83+.22*Mn(P*17+x)))}}}}if(e)for(let x=0;x<6;x++){let[b,y,M]=De(_,x*2.4,.84,-1.5+.39*Mn(x));h([[b,y-.72,M,.12],[b,y,M,.61],[b,y+.82,M,.23]],6,"#8a7034",13)}}else if(i==="bamboo")for(let p=0;p<(e?6:4);p++){let g=u+p*2.4,_=19+5*Mn(p*7+u),m=v=>De([0,v*_,0],g,2.2+v*v*(1.6+Mn(p))),A=[[...m(-.1),.38]];for(let v=1;v<=10;v++){let x=v*.1,b=.36-.2*x;e&&A.push([...m(x-.009),b*1.28,1.58]),(e||v===5||v===10)&&A.push([...m(x),b,.82])}h(A,e?6:4,p%2?"#83924a":"#566e34",13);for(let v=0;v<(e?9:6);v++){let x=1-v*.067,b=g+2.4*v,y=m(x),M=De(y,b,3.7+Mn(v),1.72);c(De(y,b+1.57,.14),y,M,ga("#606b30"));for(let S=0;S<(e?10:4);S++){let w=b+(S%2?1:-1)*(.53+Mn(S)*.33),E=O2(y,M,.21+.077*S);f(E,De(E,w,2.4+Mn(S+v),.35+Mn(S*5)),w+1.57,e?.22:.41,.53,ga(S%3?"#678935":"#95ad4b"))}}}else if(i==="cactus"){let p="#487953";for(let g=0;g<4;g++){let _=u+g*2.4,m=g?7+g*1.9:16,A=g?.83:1.38,[v,,x]=De([0,0,0],_,g?3.8:0),b=g?[[0,m-6,0,.48],[v*.85,m-5,x*.85,A]]:[[0,-2,0,A]];if(b.push([v,m-3.6,x,A],[v,m,x,A*.91],[v,m+.74*A,x,.56*A],[v,m+A,x,.01]),h(b,e?20:8,p,13,.18),e)for(let y=0;y<6;y++)f([v,m+A,x],De([v,m+A,x],y,.55,.4),y+1.57,.23,.12,ga("#ee8667"))}}else if(i==="spore"){let p=["#ad4536","#754579","#d68841","#b64d65","#557193"][n];for(let g=0;g<(e?4:1);g++){let _=g?.19+.08*Mn(g):1,[m,,A]=De([0,0,0],u+g*2.4,g?5:0),v=([x,b,y])=>[m+_*.92*Mn(x*.16),_*x,A,_*b,y];if(h([[-3,2.6],[1,2.1],[7,1.24],[11,2.22],[13,1.63]].map(v),e?10:6,"#dbc49c",13),h([[11.4,1.4,.6],[12,6.4],[12.8,8.1]].map(v),e?20:9,"#e5c79e",13),h([[12.8,8.1,.63],[14,7.8],[16.3,6.3],[17.8,3.3],[18.1,.01]].map(v),e?20:9,p,13),e)for(let x=0;x<36;x++){let b=x*Ks/18;c(De(v([12.77]),b,8*_),De(v([11.4]),b,1.6*_),De(v([12.77]),b+.06,8*_),ga("#936043"))}}}else return null;for(let p=0;p<l.length;p++)l[p]===13&&(l[p]=12.75);let d=new Pe;for(let[p,g,_]of[["position",s,3],["normal",r,3],["color",a,3],["uv",o,2],["mat",l,1]])d.setAttribute(p,new Qt(g,_));return d.userData.solidPlant=!0,d}var hc=class{m_w=123456789;m_z=987654321;mask=4294967295;constructor(t){this.m_w=123456789+t&this.mask,this.m_z=987654321-t&this.mask}random(t=1,e=0){this.m_z=36969*(this.m_z&65535)+(this.m_z>>16)&this.mask,this.m_w=18e3*(this.m_w&65535)+(this.m_w>>16)&this.mask;let n=(this.m_z<<16)+(this.m_w&65535)>>>0;return n/=4294967296,(t-e)*n+e}};var xa=class{constructor(t=new st,e=new dn,n=0,s=0,r=0,a=0,o=0){this.origin=t.clone(),this.orientation=e.clone(),this.length=n,this.radius=s,this.level=r,this.sectionCount=a,this.segmentCount=o}};var uc={Single:"single",Double:"double"},va={Deciduous:"deciduous",Evergreen:"evergreen"};var dc=class{constructor(){this.seed=0,this.type=va.Deciduous,this.bark={type:"Bark001",maps:{color:null,ao:null,normal:null,roughness:null},tint:16777215,flatShading:!1,textured:!0,textureScale:{x:1,y:1}},this.branch={levels:3,angle:{1:70,2:60,3:60},children:{0:7,1:7,2:5},force:{direction:{x:0,y:1,z:0},strength:.01},gnarliness:{0:.15,1:.2,2:.3,3:.02},length:{0:20,1:20,2:10,3:1},radius:{0:1.5,1:.7,2:.7,3:.7},sections:{0:12,1:10,2:8,3:6},segments:{0:8,1:6,2:4,3:3},start:{1:.4,2:.3,3:.3},taper:{0:.7,1:.7,2:.7,3:.7},twist:{0:0,1:0,2:0,3:0}},this.leaves={type:"oak",map:null,billboard:uc.Double,angle:10,count:1,start:0,size:2.5,sizeVariance:.7,tint:16777215,alphaTest:.5,roundedNormals:!0},this.trellis={enabled:!1,position:{x:0,y:0,z:-2},width:10,height:20,spacing:2,force:{strength:.02,maxDistance:3,falloff:1},cylinderRadius:.05,visible:!0,color:9127187}}copy(t,e=this){for(let n in t)if(t.hasOwnProperty(n)&&e.hasOwnProperty(n)){let s=t[n];s!==null&&typeof s=="object"&&s.constructor===Object?this.copy(s,e[n]):e[n]=s}}};var n1=class extends jt{constructor(t){super(),this.name="Trellis",this.options=t,this.material=null,this.hCylinderGeo=null,this.vCylinderGeo=null}generate(){let t=this.options;this.dispose(),this.material=new Kr({color:t.color,roughness:.8}),this.hCylinderGeo=new qi(t.cylinderRadius,t.cylinderRadius,t.width,8),this.hCylinderGeo.rotateZ(Math.PI/2),this.vCylinderGeo=new qi(t.cylinderRadius,t.cylinderRadius,t.height,8);let e=Math.floor(t.height/t.spacing)+1;for(let s=0;s<e;s++){let r=s*t.spacing,a=new le(this.hCylinderGeo,this.material);a.position.set(t.position.x,t.position.y+r,t.position.z),this.add(a)}let n=Math.floor(t.width/t.spacing)+1;for(let s=0;s<n;s++){let r=-t.width/2+s*t.spacing,a=new le(this.vCylinderGeo,this.material);a.position.set(t.position.x+r,t.position.y+t.height/2,t.position.z),this.add(a)}}getNearestPoint(t){let e=this.options,n=e.position.x,s=e.position.y,r=e.position.z,a=n-e.width/2,o=n+e.width/2,l=s,c=s+e.height,h=Math.max(a,Math.min(o,t.x)),f=Math.max(l,Math.min(c,t.y)),u=Math.round((f-l)/e.spacing)*e.spacing+l,d=Math.max(l,Math.min(c,u)),p=Math.round((h-a)/e.spacing)*e.spacing+a,g=Math.max(a,Math.min(o,p)),_=new st(h,d,r),m=new st(g,f,r),A=t.distanceTo(_),v=t.distanceTo(m);return A<v?_:m}dispose(){this.children.forEach(t=>{t.geometry&&(t.geometry=null)}),this.clear(),this.hCylinderGeo&&(this.hCylinderGeo.dispose(),this.hCylinderGeo=null),this.vCylinderGeo&&(this.vCylinderGeo.dispose(),this.vCylinderGeo=null),this.material&&(this.material.dispose(),this.material=null)}};var i1=class i extends jt{rng;options;branchQueue=[];constructor(t=new dc){super(),this.name="Tree",this.branchesMesh=new le,this.leavesMesh=new le,this.trellisMesh=null,this.lod=null,this.skeleton=null,this.add(this.branchesMesh),this.add(this.leavesMesh),this.options=t}update(t){let e=this.leavesMesh.material.userData.shader;e&&(e.uniforms.uTime.value=t)}loadPreset(t){throw Error("Presets are not bundled")}loadFromJson(t){this.options.copy(t),this.generate()}static defaultLODLevels=[{distance:0,detail:{}},{distance:100,hysteresis:.05,detail:{sectionStride:3,segmentFactor:.75,leafStride:2,leafScale:1.25}},{distance:250,hysteresis:.05,detail:{sectionStride:6,segmentFactor:.4,leafStride:2,leafScale:1.3,billboard:uc.Single}}];generate(){this.#i(),this.#e();let t=this.#n();this.branches=t.branches,this.leaves=t.leaves,this.createBranchesGeometry(),this.createLeavesGeometry(),this.createTrellis()}generateLODs(t=i.defaultLODLevels){this.#i(),this.#e();let e=this.#r(),n=this.#o();this.lod=new ll,this.lod.name="TreeLOD",[...t].sort((r,a)=>(r.distance??0)-(a.distance??0)).forEach((r,a)=>{let o=this.#n(r.detail??{}),l,c;a===0?(this.branches=o.branches,this.leaves=o.leaves,l=this.branchesMesh,c=this.leavesMesh,l.geometry.dispose(),l.material.dispose(),c.geometry.dispose(),c.material.dispose()):(l=new le,c=new le),l.geometry=this.#t(o.branches),l.material=e,c.geometry=this.#t(o.leaves),c.material=n;for(let f of[l,c])f.castShadow=!0,f.receiveShadow=!0;let h=new jt;h.add(l,c),this.lod.addLevel(h,r.distance??0,r.hysteresis??0)}),this.add(this.lod),this.createTrellis()}createGeometry(t={}){this.skeleton||this.#e();let e=this.#n(t);return{branches:this.#t(e.branches),leaves:this.#t(e.leaves)}}#i(){this.lod&&(this.lod.levels.forEach(t=>{for(let e of t.object.children)e===this.branchesMesh||e===this.leavesMesh||e.geometry.dispose()}),this.remove(this.lod),this.lod=null,this.add(this.branchesMesh,this.leavesMesh))}#e(){for(this.skeleton={branches:[],leaves:[]},this.rng=new hc(this.options.seed),this.branchQueue.push(new xa(new st,new dn,this.options.branch.length[0],this.options.branch.radius[0],0,this.options.branch.sections[0],this.options.branch.segments[0]));this.branchQueue.length>0;){let t=this.branchQueue.shift();this.#a(t)}}#n(t={}){let e=Math.max(1,Math.floor(t.sectionStride??1)),n=t.segmentFactor??1,s=Math.max(1,Math.floor(t.leafStride??1)),r=t.leafScale??1,a=t.billboard??this.options.leaves.billboard,o={verts:[],normals:[],indices:[],uvs:[],windFactor:[]},l={verts:[],normals:[],indices:[],uvs:[]};for(let c of this.skeleton.branches)this.#l(o,c,e,n);for(let c=0;c<this.skeleton.leaves.length;c+=s)this.#c(l,this.skeleton.leaves[c],r,a);return{branches:o,leaves:l}}#a(t){let e=t.orientation.clone(),n=t.origin.clone(),s=t.length/t.sectionCount/(this.options.type==="Deciduous"?this.options.branch.levels-1:1),r=[];for(let a=0;a<=t.sectionCount;a++){let o=t.radius;a===t.sectionCount&&t.level===this.options.branch.levels?o=.001:this.options.type===va.Deciduous?o*=1-this.options.branch.taper[t.level]*(a/t.sectionCount):this.options.type===va.Evergreen&&(o*=1-a/t.sectionCount),r.push({origin:n.clone(),orientation:e.clone(),radius:o}),n.add(new st(0,s,0).applyEuler(e));let l=Math.max(1,1/Math.sqrt(o))*this.options.branch.gnarliness[t.level];e.x+=this.rng.random(l,-l),e.z+=this.rng.random(l,-l);let c=new ye().setFromEuler(e),h=new ye().setFromAxisAngle(new st(0,1,0),this.options.branch.twist[t.level]);c.multiply(h);let f=new st(0,1,0).applyQuaternion(c),u=new st().copy(this.options.branch.force.direction).normalize(),d=new st().crossVectors(f,u),p=d.length();if(p>1e-6){d.divideScalar(p);let g=Math.atan2(p,f.dot(u)),_=this.options.branch.force.strength/o,m=Math.max(-g,Math.min(g,_));c.premultiply(new ye().setFromAxisAngle(d,m))}if(this.options.trellis.enabled){let g=this.calculateTrellisForce(n,o);if(g){let _=new ye().setFromUnitVectors(new st(0,1,0),g.direction);c.rotateTowards(_,g.strength)}}e.setFromQuaternion(c)}if(this.skeleton.branches.push({sections:r,segmentCount:t.segmentCount,baseRadius:t.radius}),this.options.type==="deciduous"){let a=r[r.length-1];t.level<this.options.branch.levels?this.branchQueue.push(new xa(a.origin,a.orientation,this.options.branch.length[t.level+1],a.radius,t.level+1,t.sectionCount,t.segmentCount)):this.#s(a.origin,a.orientation)}t.level===this.options.branch.levels?this.generateLeaves(r):t.level<this.options.branch.levels&&this.generateChildBranches(this.options.branch.children[t.level],t.level+1,r)}generateChildBranches(t,e,n){let s=this.rng.random(),r=this.options.branch.start[e],a=(1-r)/t,o=this.shuffledIndices(t);for(let l=0;l<t;l++){let c=r+(l+this.rng.random())*a,h=Math.floor(c*(n.length-1)),f,u;f=n[h],h===n.length-1?u=f:u=n[h+1];let d=(c-h/(n.length-1))/(1/(n.length-1)),p=new st().lerpVectors(f.origin,u.origin,d),g=this.options.branch.radius[e]*((1-d)*f.radius+d*u.radius),_=new ye().setFromEuler(f.orientation),m=new ye().setFromEuler(u.orientation),A=new dn().setFromQuaternion(m.slerp(_,d)),v=this.rng.random(.5,-.5),x=2*Math.PI*(s+(o[l]+v)/t),b=new ye().setFromAxisAngle(new st(1,0,0),this.options.branch.angle[e]/(180/Math.PI)),y=new ye().setFromAxisAngle(new st(0,1,0),x),M=new ye().setFromEuler(A),S=new dn().setFromQuaternion(M.multiply(y.multiply(b))),w=this.options.branch.length[e]*(this.options.type===va.Evergreen?1-c:1);this.branchQueue.push(new xa(p,S,w,g,e,this.options.branch.sections[e],this.options.branch.segments[e]))}}generateLeaves(t){let e=this.rng.random(),n=this.options.leaves.count,s=this.options.leaves.start,r=(1-s)/n,a=this.shuffledIndices(n);for(let o=0;o<n;o++){let l=s+(o+this.rng.random())*r,c=Math.floor(l*(t.length-1)),h,f;h=t[c],c===t.length-1?f=h:f=t[c+1];let u=(l-c/(t.length-1))/(1/(t.length-1)),d=new st().lerpVectors(h.origin,f.origin,u),p=new ye().setFromEuler(h.orientation),g=new ye().setFromEuler(f.orientation),_=new dn().setFromQuaternion(g.slerp(p,u)),m=this.rng.random(.5,-.5),A=2*Math.PI*(e+(a[o]+m)/n),v=new ye().setFromAxisAngle(new st(1,0,0),this.options.leaves.angle/(180/Math.PI)),x=new ye().setFromAxisAngle(new st(0,1,0),A),b=new ye().setFromEuler(_),y=new dn().setFromQuaternion(b.multiply(x.multiply(v)));this.#s(d,y)}}#s(t,e){let n=this.options.leaves.size*(1+this.rng.random(this.options.leaves.sizeVariance,-this.options.leaves.sizeVariance));this.skeleton.leaves.push({origin:t.clone(),orientation:e.clone(),size:n})}#c(t,e,n,s){let r=t.verts.length/3,{origin:a,orientation:o}=e,l=e.size*n,c=l,h=l,f=u=>{let d=[new st(-c/2,h,0),new st(-c/2,0,0),new st(c/2,0,0),new st(c/2,h,0)].map(x=>x.applyEuler(new dn(0,u,0)).applyEuler(o).add(a));t.verts.push(d[0].x,d[0].y,d[0].z,d[1].x,d[1].y,d[1].z,d[2].x,d[2].y,d[2].z,d[3].x,d[3].y,d[3].z);let p=new st(0,0,1).applyEuler(o),g=this.options.leaves.roundedNormals,_=g?new st().copy(p).add(d[0]).sub(a).normalize():p,m=g?new st().copy(p).add(d[1]).sub(a).normalize():p,A=g?new st().copy(p).add(d[2]).sub(a).normalize():p,v=g?new st().copy(p).add(d[3]).sub(a).normalize():p;t.normals.push(_.x,_.y,_.z,m.x,m.y,m.z,A.x,A.y,A.z,v.x,v.y,v.z),t.uvs.push(0,1,0,0,1,0,1,1),t.indices.push(r,r+1,r+2,r,r+2,r+3),r+=4};f(0),s===uc.Double&&f(Math.PI/2)}shuffledIndices(t){let e=Array.from({length:t},(n,s)=>s);for(let n=t-1;n>0;n--){let s=Math.floor(this.rng.random()*(n+1));[e[n],e[s]]=[e[s],e[n]]}return e}#l(t,e,n,s){let{sections:r,segmentCount:a,baseRadius:o}=e,l=Math.max(3,Math.round(a*s)),c=Math.max(1,Math.round(o*this.options.bark.textureScale.x)),h=[];for(let m=0;m<r.length;m+=n)h.push(r[m]);(r.length-1)%n!==0&&h.push(r[r.length-1]);let f=t.verts.length/3;for(let m=0;m<h.length;m++){let A=h[m],v;for(let x=0;x<l;x++){let b=2*Math.PI*x/l,y=new st(Math.cos(b),0,Math.sin(b)).multiplyScalar(A.radius).applyEuler(A.orientation).add(A.origin),M=new st(Math.cos(b),0,Math.sin(b)).applyEuler(A.orientation).normalize(),S=new ie(x/l*c,m%2===0?0:1);t.verts.push(...Object.values(y)),t.normals.push(...Object.values(M)),t.uvs.push(...Object.values(S)),x===0&&(v={vertex:y,normal:M,uv:S})}t.verts.push(...Object.values(v.vertex)),t.normals.push(...Object.values(v.normal)),t.uvs.push(c,v.uv.y)}let u,d,p,g,_=l+1;for(let m=0;m<h.length-1;m++)for(let A=0;A<l;A++)u=f+m*_+A,d=f+m*_+(A+1),p=u+_,g=d+_,t.indices.push(u,p,d,d,p,g)}#t(t){let e=new Pe;return e.setAttribute("position",new sn(new Float32Array(t.verts),3)),e.setAttribute("normal",new sn(new Float32Array(t.normals),3)),e.setAttribute("uv",new sn(new Float32Array(t.uvs),2)),e.setIndex(new sn(new Uint16Array(t.indices),1)),e.computeBoundingSphere(),e}#r(){let t=new Kr({name:"branches",flatShading:this.options.bark.flatShading,color:new Et(this.options.bark.tint),metalness:0,roughness:1});if(this.options.bark.textured){let e=this.options.bark.textureScale,n=this.options.bark.maps,s=r=>r?(r.wrapS=Xi,r.wrapT=Xi,r.repeat.x=1,r.repeat.y=1/e.y,r):null;n.color&&(t.map=s(n.color)),n.ao&&(t.aoMap=s(n.ao)),n.normal&&(t.normalMap=s(n.normal)),n.roughness&&(t.roughnessMap=s(n.roughness),t.metalnessMap=t.roughnessMap)}return t}createBranchesGeometry(){this.branchesMesh.geometry.dispose(),this.branchesMesh.geometry=this.#t(this.branches),this.branchesMesh.material.dispose(),this.branchesMesh.material=this.#r(),this.branchesMesh.castShadow=!0,this.branchesMesh.receiveShadow=!0}#o(){let t=new Kr({name:"leaves",map:this.options.leaves.map??null,color:new Et(this.options.leaves.tint),side:on,alphaTest:this.options.leaves.alphaTest,metalness:0,roughness:1,dithering:!0});return t.onBeforeCompile=e=>{e.uniforms.uTime={value:0},e.uniforms.uWindStrength={value:new st(.5,0,.5)},e.uniforms.uWindFrequency={value:.5},e.uniforms.uWindScale={value:70},e.uniforms.uCustomNormals={value:this.options.leaves.roundedNormals},e.vertexShader=`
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
`+e.fragmentShader.replace("#include <normal_fragment_begin>",ce.normal_fragment_begin.replace("normal *= faceDirection;","if (!uCustomNormals) { normal *= faceDirection; }")),Object.defineProperty(t.userData,"shader",{value:e,configurable:!0,enumerable:!1})},t}createLeavesGeometry(){this.leavesMesh.geometry.dispose(),this.leavesMesh.geometry=this.#t(this.leaves),this.leavesMesh.material.dispose(),this.leavesMesh.material=this.#o(),this.leavesMesh.castShadow=!0,this.leavesMesh.receiveShadow=!0}createTrellis(){this.trellisMesh&&(this.remove(this.trellisMesh),this.trellisMesh.dispose(),this.trellisMesh=null),this.options.trellis.enabled&&this.options.trellis.visible&&(this.trellisMesh=new n1(this.options.trellis),this.trellisMesh.generate(),this.add(this.trellisMesh))}getNearestTrellisPoint(t){let e=this.options.trellis,n=e.position.x,s=e.position.y,r=e.position.z,a=n-e.width/2,o=n+e.width/2,l=s,c=s+e.height,h=Math.max(a,Math.min(o,t.x)),f=Math.max(l,Math.min(c,t.y)),u=Math.round((f-l)/e.spacing)*e.spacing+l,d=Math.max(l,Math.min(c,u)),p=Math.round((h-a)/e.spacing)*e.spacing+a,g=Math.max(a,Math.min(o,p)),_=new st(h,d,r),m=new st(g,f,r),A=t.distanceTo(_),v=t.distanceTo(m);return A<v?_:m}calculateTrellisForce(t,e){let n=this.options.trellis,s=this.getNearestTrellisPoint(t),r=t.distanceTo(s);if(r>n.force.maxDistance||r<.001)return null;let a=new st().subVectors(s,t).normalize(),o=1-Math.pow(r/n.force.maxDistance,n.force.falloff),l=n.force.strength*o/e;return{direction:a,strength:l}}get vertexCount(){return(this.branches.verts.length+this.leaves.verts.length)/3}get triangleCount(){return(this.branches.indices.length+this.leaves.indices.length)/3}};var{sin:o1,cos:ya,PI:r1}=Math,B2=(()=>{if(!fe)return null;let i=new $n;i.colorSpace=Nn,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=Ui;{let e=new Image;e.onload=()=>{i.dispose(),i.image=e,i.needsUpdate=!0},e.src="textures/foliage.webp"}let t=document.createElement("canvas");return t.width=t.height=2,i.image=t,i.needsUpdate=!0,i})(),C8={ash:[0,1],aspen:[1,1],oak:[2,1],pine:[0,0],blossom:[1,0],grass:[2,0]},s1=.004,u0=(i,t,e)=>{let[n,s]=C8[i];return[(n+s1+t*(1-2*s1))/3,(s+s1+e*(1-2*s1))/2]},R8={oak:{cell:"oak",h:20,r:1.5,kids:[7,5],ang:[58,52],len:[15,9],start:[.34,.12],gnarl:[.03,.12,.16],leaf:7.4,n:6,up:.012},ash:{cell:"ash",h:25,r:1.2,kids:[8,5],ang:[46,48],len:[13,8],start:[.3,.15],gnarl:[.02,.09,.12],leaf:7.6,n:6,up:.018},aspen:{cell:"aspen",h:24,r:1.05,kids:[8,5],ang:[50,48],len:[11,7.4],start:[.26,.12],gnarl:[.02,.08,.1],leaf:6.6,n:6,up:.016},blossom:{cell:"blossom",h:13.5,r:1.35,kids:[7,6],ang:[62,50],len:[14.5,8.6],start:[.3,.14],gnarl:[.07,.17,.2],leaf:7,n:6,up:.008},spread:{cell:"ash",h:19,r:1.4,kids:[9,6],ang:[70,46],len:[14,7.5],start:[.62,.4],gnarl:[.05,.12,.12],leaf:5.6,n:8,up:.004},column:{cell:"ash",h:30,r:.95,kids:[24,3],ang:[24,30],len:[7,3.6],start:[.1,.1],gnarl:[.01,.05,.08],leaf:5,n:4,up:.05},pine:{cell:"pine",h:34,r:1.05,kids:[46],ang:[104],len:[13.5],start:[.16],gnarl:[.015,.04],leaf:5.2,n:7,up:-.006,evergreen:!0},bare:{cell:null,h:19,r:1.7,kids:[8,5],ang:[58,54],len:[14,9],start:[.3,.1],gnarl:[.12,.28,.3],leaf:0,n:0,up:.004}};function P8(i,t){let e=R8[i],n=new i1,s=n.options,r=e.kids.length,a=(o,l)=>Object.fromEntries([0,1,2,3].map(c=>[c,o[c]??l]));return s.seed=t,s.type=e.evergreen?"evergreen":"deciduous",Object.assign(s.branch,{levels:r,angle:a([0,...e.ang],30),children:a(e.kids,0),gnarliness:a(e.gnarl,.1),length:a([e.h*(e.evergreen?1:r>1?r-1:1),...e.len],2),radius:a(e.evergreen?[e.r,.34]:[e.r,.62,.6],.6),sections:a(e.evergreen?[9,4]:[7,5,3],2),segments:a(e.evergreen?[7,3]:[8,5,3],3),start:a([0,...e.start],.1),taper:a([.62,.6,.7],.7),twist:a([],0)}),s.branch.force.direction={x:0,y:1,z:0},s.branch.force.strength=e.up,Object.assign(s.leaves,{count:e.n,start:e.evergreen?.12:.2,size:e.leaf||1,sizeVariance:.35,angle:e.evergreen?34:46,billboard:"double"}),n.createGeometry({leafStride:1e6}),[n,e]}function pi(i,t,e,{tint:n="#ffffff",size:s=1,snow:r=!1,dye:a=!1,flat:o=0,marsh:l=!1}={}){let[c,h]=P8(i,t),f=c.skeleton.branches,u=f.slice();e?c.skeleton.branches=f.filter(E=>E.baseRadius>.09):c.skeleton.branches=f.filter((E,P)=>P===0||!h.cell&&E.baseRadius>.42);let{branches:d,leaves:p}=c.createGeometry(e?{leafStride:1}:{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:1.91,billboard:"single"});c.skeleton.branches=u;let g=[],_=[],m=[],A=[],v=[],x=Array.isArray(n)?new Et().setRGB(...n):new Et(n),b=h.h*.5,y=E=>o&&E>b?b+(E-b)*o:E,M=E=>o&&E>b?.86:1,S=new Et(i==="bare"?"#4b4038":i==="aspen"?"#a59c8d":"#6d5a4b"),w=(E,P)=>{let F=E.attributes.position,T=E.attributes.normal,L=E.attributes.uv,I=E.index;for(let D=0;D<I.count;D++){let V=I.getX(D),N=F.getY(V);if(g.push(F.getX(V)*s*M(N),y(N)*s-1.2,F.getZ(V)*s*M(N)),v.push(T.getX(V),T.getY(V),T.getZ(V)),P){let k=(Math.imul(V>>2,2654435761)>>>0)/4294967296,C=(.81+.36*k)*(.78+.27*Math.min(1,N/h.h))*(.9+.2*L.getY(V));_.push(x.r*C,x.g*C*(r?1:.96+.08*k),x.b*C),m.push(...u0(h.cell,L.getX(V),L.getY(V))),A.push((r?11:10)+(a?.3:0))}else _.push(S.r,S.g,S.b),m.push(0,0),A.push(Ti.bark)}};if(w(d,!1),h.cell&&w(p,!0),e){let{stem:E}=t1(g,v,_,m,A);for(let P=0;P<7;P++){let F=t+P*2.4,T=h.r*s,L=l?[[4.6,-1,.18],[3.4,2.5,.38],[1.4,4.3,.52],[0,6,.6]]:[[3.1*T,-1,.07],[1.67*T,.22,.34*T],[.62*T,1.06*T,.51*T],[.12*T,2.7*T,.33*T]];E(L.map(([I,D,V])=>[...De([0,D,0],F,I),V]),5,S)}}return d0(g,v,_,m,A)}function d0(i,t,e,n,s){let r=new Pe;for(let[a,o,l]of[["position",i,3],["normal",t,3],["color",e,3],["uv",n,2],["mat",s,1]])r.setAttribute(a,new Qt(o,l));return r.userData.photo=!0,r}function a1(i,{tint:t="#ffffff",tall:e=1,flower:n=null,dye:s=!1,habitat:r=""}={}){let a=[],o=[],l=[],c=[],h=[],f=Array.isArray(t)?new Et().setRGB(...t):new Et(t),u=(A,v,x,b,y,M,S,w=0,E=0)=>{let P=ya(x)*b/2,F=o1(x)*b/2,T=[A-P,E,v-F],L=[A+P,E,v+F],I=[A-P+w,E+y,v-F],D=[A+P+w,E+y,v+F];for(let[V,N,k]of[[T,0,0],[L,1,0],[I,0,1],[I,0,1],[L,1,0],[D,1,1]])a.push(...V),o.push(0,1,0),l.push(S.r,S.g,S.b),c.push(...u0(M,N,k)),h.push(s?12.3:12)};for(let A=0;A<6;A++){let v=(i()-.5)*7,x=(i()-.5)*7,b=(1.16+i()*1.14)*e,y=i()*r1,M=.8+i()*.4,S=f.clone().multiplyScalar(M);u(v,x,y,2.5*e+i(),b,"grass",S,(i()-.5)*.4,-.39),u(v,x,y+1.3,2.3*e+i(),b*.92,"grass",S,(i()-.5)*.4,-.39)}let{tri:d,blade:p,rosette:g}=t1(a,o,l,c,h),_=new Et("#658442"),m=new Et("#c29e5b");if(r==="bog"||r==="meadow"||r==="frost"){let A=r==="frost",v=r==="bog";for(let x=0;x<5;x++){let b=x*2.4,y=De([0,-.25,0],b,i()*1.8),M=(1.8+i()*1.68)*(A?.38:1),S=De(y,b,.36,M),w=v?.095:.055,E=v?_:m;p(y,S,b+1.57,.055,.12,E),p(y,De(y,b,1.04,M*.55),b+1.57,.13,.4,E);let P=De(S,b,-.09,-M*.24);p(P,S,b+1.57,w,.01,v?new Et("#814726"):new Et("#edd397"))}}else if(r==="scrub"||r==="palm"){let A=r==="scrub";for(let v=0;v<9;v++){let x=v*2.4,b=[0,-.17,0],y=.54+1.2*(v/9);g(b,x,1.76-.11*v,y,A?.17:.32,new Et(A?"#9da772":"#69964c").multiplyScalar(.72+.5*i()))}}else if(r==="fern")for(let A=0;A<4;A++){let v=A*2.4,x=1.13+i()*1.15,b=y=>De([0,-.18+x*y*(2.76-2.03*y),0],v,y*x);for(let y=0;y<7;y++){let M=y/7,S=b(M),w=b(M+1/7);d(S,w,De(S,v+1.57,.035),_);for(let E of[-1,1]){let P=De(b(M+.115),v+E*1.13,.39-.046*y,-.09);d(S,b(M+.081),P,new Et(E<0?"#57823b":"#87a74c"),13.25,[[-1,0],[1,0],[0,1]])}}}else if(r==="bush")for(let A=0;A<9;A++){let v=A*2.4;u(1.12*ya(v),1.12*o1(v),v+1.57,2.8,1.84+i()*1.12,A%2?"oak":"ash",new Et("#b7cb97"),.4*ya(v),-.32)}if(n)for(let A=0;A<2;A++){let v=(i()-.5)*4,x=(i()-.5)*4,b=1.42+i()*.76,y=.16+i()*.107,M=new Et(n),S=new Et("#e2ae32"),w=[v,b,x];p([v-.21,-.14,x],w,A,.044,0,_),p([v-.13,b*.48,x],De(w,A,.54,-.4),A+1.57,.15,.18,_);for(let E=0;E<6;E++){let P=E*r1/3+A,F=De(w,P,y*.24,.05);d(w,F,De(w,P+r1/3,y*.24,.05),S);let T=(N,k)=>De(De(w,P,y*N,y*N*(.4+.52*ya(P+A))),P+1.57,y*k),L=T(.72,-.31),I=T(.72,.31),D=T(1,.15),V=T(1,-.15);d(F,L,I,M.clone().multiplyScalar(.8)),d(L,V,D,M),d(L,D,I,M)}}return d0(a,o,l,c,h)}function V2(i,t,e){let n=[],s=[],r=[],a=[],o=[],l=new Et(e),c=t?210:70,h=new ye,f=new dn;for(let u=0;u<c;u++){let d=(u+.5)/c,p=1-1.72*d,g=Math.sqrt(Math.max(0,1-p*p)),_=u*2.39996,m=.62+.38*(u*7%10)/10,A=[ya(_)*g*21*m,p*19*m,o1(_)*g*21*m],v=(t?9.5:16)*(.8+.4*(u*13%7)/7),x=new st(ya(_)*(g+.35),p*.8+.35,o1(_)*(g+.35)).normalize();h.setFromUnitVectors(new st(0,1,0),x);let b=.7+.5*(u*11%9)/9;for(let y=0;y<2;y++){f.set(0,_+y*r1/2,0);let M=new st(1,0,0).applyEuler(f).applyQuaternion(h).multiplyScalar(v/2),S=x.clone().multiplyScalar(v),w=(E,P)=>[A[0]+M.x*E+S.x*P,A[1]+M.y*E+S.y*P,A[2]+M.z*E+S.z*P];for(let[E,P]of[[-1,0],[1,0],[-1,1],[-1,1],[1,0],[1,1]])n.push(...w(E,P)),s.push(x.x,x.y,x.z),r.push(l.r*b,l.g*b,l.b*b),a.push(...u0(i,E*.5+.5,P)),o.push(10)}}return d0(n,s,r,a,o)}var{sin:fn,cos:mi,PI:I8,hypot:L8}=Math,D8={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function H2(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*I8/n;switch(i){case"rise":return[s*19+fn(r)*6,25+14*fn(r),7*mi(r)];case"pair":return[26*fn(r),21+5*mi(r),12*mi(r)];case"glide":return[22*fn(r*.56),23+4*fn(r),9*mi(r*.56)];case"chase":return[36*fn(t*.7-e*.53),23+8*fn(t*1.4-e*1.06),13*mi(t*.7-e*.53)];case"ring":return[25*mi(r),30+17*fn(r),5*fn(2*r)];case"spiral":return[24*mi(r),29+6*s+5*fn(r),11*fn(r)];case"sweep":return[32*fn(t*.53)+s*11,14+15*mi(t*.53)**2+3*s,s*8+8*mi(t*.53)];case"sway":return[14*fn(r),20+7*mi(2*r),8*mi(r)];case"coil":return[21*mi(r),25+13*fn(2*r),12*fn(r)];case"march":return[s*15+14*fn(t*.4),18+2*fn(r*2),s*4+6*mi(t*.4)]}}function U8(i,t){let e=new jt,n=new i,s=(...x)=>x.includes(t),r="#fff2c2",a="#ffb638",o="#193459",l="#19cfc4",c="#ff6152",h={carp:c,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],f=s("lion","wolf","stag"),u=s("finch","heron"),d=s("beetle","dragonfly","bee","moth"),p=(x,...b)=>n.part("round",x,...b),g=(x,...b)=>n.bar(x,...b),_=x=>{let b=x.finish();b.castShadow=!1,e.add(b)},m=f?1.6:u?.85:0,A=f?3:u?2.8:1.8;if(p(h,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(f||u)&&g(h,[1,0,0],[A,m,0],.68),p(h,A,m,0,u?.92:1.27,u?.93:1.23,u?.91:1.33),t==="lion"&&p("#ff792d",2,1.53,0,1.51,2,1.92),f&&p(r,A+1,m-.34,0,.77,.51,.66),u&&g(a,[A+.46,m,0],[t==="heron"?6.5:4.47,m-.14,0],.19),t==="whale"&&p(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){p("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let x=-3;x<=3;x++){let b=[x*.67,-.68,0],y=[x*.75-1,-3-fn(x),fn(x)],M=[x*.86,-6-1.6*mi(x),fn(x)];g(r,b,y,.1),g(a,y,M,.09),p(a,...M,.19,.26,.19)}}if(t==="bee")for(let x of[-1.6,-.45])p(o,x,0,0,.47,1.48,1.52);if(t==="beetle"&&g(a,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let x=0;x<11;x++){let b=(11-x)*.09;p(x%3?h:a,-2-x*.84,fn(x*.68),0,.86,b,b)}for(let x of[-1,1]){let b=x*(u?.74:1.09);if(p(o,A+.51,m+.23,b,.28,.31,.21),p(r,A+.62,m+.32,b*1.11,.085,.09,.09),f){n.part("cone",h,A,m+1,x*.8,.46,1.75,.5);for(let y of[-1,1])g(v(),[y*1.45,-.53,x*.65],[y*2.92,-1.94,x*.68],.32);t==="stag"&&Hl(n,x,A,m+.73,2.61,a,r)}t==="frog"&&p(h,-1.42,.08,1.71*x,1.2,.95,1.05),d&&g(a,[A,.75,x*.54],[A+1.73,2.33,x*1.55],.09),(s("carp","whale")||u)&&(n.tri([-2,0,0],[-5.9,t==="carp"?x*2:0,t==="carp"?0:3*x],[-4,.2,x*.25],t==="carp"?c:h),g(r,[-2,0,0],[-4,.2,x*.25],.28))}function v(){return t==="wolf"?o:h}_(n);for(let x of[-1,1]){let b=new i,y=s("ray","bat","moth")?8:d||u?6.7:4;for(let M=0;M<4;M++){let S=1.85-M*1.18,w=y*(1-M*.12),E=t==="bat"?o:d?r:h,P=[S,.33,.47*x],F=[S-1.65,.2,.43*x],T=[S-(t==="dragonfly"?M:1.7),.53,w*x],L=[S-2.9,.12,(w-1.46)*x];b.tri(P,F,T,E),b.tri(F,L,T,M%2?a:r),b.bar(M%2?r:a,P,T,.075)}_(b)}return e}function G2(i,t,e){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,l,c)=>{let h=discovery(o),f=h?.site;if(!f||L8(l-o.x-f.x,c-o.y-f.z)>385){n&&r();return}let u=D8[h.formation];if(n!==h){r(),n=h;let d=U8(t,h.animal);for(let p=0;p<u;p++){let g=p?d.clone():d;g.scale.setScalar(1.38*(u===1?1.85:u===2?1.24:.93)*(h.animal==="whale"?1.37:1)),i.add(g),s.push(g)}}for(let[d,p]of s.entries()){let[g,_,m]=H2(h.formation,a,d,u),[A,,v]=H2(h.formation,a+.08,d,u),x=f.x+g,b=f.z+(o.name==="Heron Ring"?-76:76)+m;p.position.set(o.x+x,e(o,x,b)+_,o.y+b),p.rotation.set(.15*fn(a+d),Math.atan2(m-v,A-g),.09*mi(a+d),"YXZ");let y=.23+.44*fn(a*(h.animal==="whale"?1.21:3.67)+d);p.children[1].rotation.x=y,p.children[2].rotation.x=-y}}}var k8={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},en="#201d32",hn="#fff1cb",Pr="#ffb436",{sin:Ae,cos:Ln,hypot:pc,PI:xs}=Math;function Xn(i,t,e,n,s,r){let a;for(let[o,l,c,h,f,u]of e){let d=[];for(let p=0;p<n;p++){let g=2*xs*p/n,_=h*Ln(g),m=f*Ae(g);d.push(t==="x"?[o,l+m,c+_]:t==="y"?[o+_,l,c+m]:[o+_,l+m,c])}if(a)for(let p=0;p<n;p++){let g=(p+1)%n,_=r&&Ae((p+.5)*2*xs/n)<-.66?r:u||s;i.tri(a[p],d[p],d[g],_),i.tri(a[p],d[g],a[g],_)}a=d}}function p0(i){return i.name.endsWith(" Ring")?["Lantern koi","Dusk wyvern","Cloud ray","Sun scarab","Petal fox","Dusk wyvern","Lantern koi","Cloud ray","Petal fox","Frost owl"][i.id-80]:i.cold?"Frost owl":i.dry?"Sun scarab":i.biome==="marsh"||i.type==="volcano"||i.type==="spore"?"Dusk wyvern":["coral","canal","palm"].includes(i.type)?"Lantern koi":["sakura","forest","pine"].includes(i.type)||i.biome==="bamboo"?"Petal fox":"Cloud ray"}var N8={"Petal fox":["#ed564b","#ff91aa","#fff1d1"],"Frost owl":["#deffff","#4963b8","#68d6ec"],"Dusk wyvern":["#432c64","#c43566","#ffac5b"],"Sun scarab":["#25516e","#ee9b22","#fff5a5"],"Cloud ray":["#507ee4","#72e7e8","#fff6df"],"Lantern koi":["#ef6331","#ffbb44","#fff5db"]};function z8(i,t,e){let n=new jt,s=new i,r=[new i,new i],a=n.name=p0(t),[o,l,c]=N8[a],h=a==="Frost owl",f=a==="Petal fox",u=a==="Dusk wyvern",d=a==="Cloud ray",p=a==="Lantern koi",g=a==="Sun scarab",_=e==="ultra",m=e==="lite",A=(S,w,E,P,F,T,L)=>s.part("ball",S,w,E,P,F,T,L),v=(S,w,E,P)=>{for(let F=1;F<w.length;F++){let[T,L]=w[F-1],[I,D]=w[F];S.tri(T,L,I,E),S.tri(L,I,D,P)}},x=h||g?.78:1,b=d?.46:g?.73:1;Xn(s,"x",[[-1.63*x,0,0,.016,.016],[-1.19*x,.02,0,.29,.34*b],[-.45*x,.09,0,.66,.63*b],[.36,.09,0,.69,.71*b],[.97,.07,0,.49,.54*b],[1.28,.03,0,.06,.08]],m?6:10,o,c);let y=h?.69:1,M=d?.09:h?.62:.4;if((h||f||u)&&(A(o,y,M,0,.76,.71,.74),A(h?Pr:c,y+.61,M-.18,0,.36,.22,.32),h||A(en,y+.93,M-.11,0,.09,.08,.13)),g){A(Pr,.03,1.25,0,.57,.57,.57),A(c,.04,1.25,0,.49,.46,.59);for(let S=0;S<10;S++){let w=(P,F)=>[.03+F*Ln(P),1.25+F*Ae(P),0],E=S*.2*xs;s.tri(w(E-.17,.49),w(E+.17,.49),w(E,.84),Pr)}}(d||u)&&v(s,Array.from({length:7},(S,w)=>{let E=-1-w*.61,P=.48*Ae(w*.84),F=.21-.028*w;return[[E,P-F,0],[E,P+F,0]]}),o,l);for(let S of[-1,1]){let w=r[+(S>0)],E=S*(h||f||u?.48:.43),P=y+(h?.42:f||u?.38:-.12),F=h?.27:g?.13:.2;if(A(c,P,M,E,F*1.4,F*1.42,F),A(en,P+.06,M,E+S*.081,F,F*1.16,F*.81),A("#ffffff",P+.12,M+.073,E+S*(F*.66+.083),.062,.068,.059),f||h||u){let V=[y-(u?.93:.38),M+(f?1.24:.86),S*.76],N=[y+.32,M+.39,S*.18],k=[y+.24,M+.22,S*.69];s.tri(N,k,V,o),s.tri(k,V,[y-.61,M+.19,S*.16],l),s.tri([y+.32,M+.42,S*.29],[y+.27,M+.33,S*.59],[V[0]+.19,V[1]-.33,S*.63],c)}if(p||f){let V=Array.from({length:7},(N,k)=>{let C=Ae(k*.61)*.74+k*.09,O=-.93-k*.38,z=S*(.16+k*.23),U=.07+Ae(k*xs/6)*(f?.47:.68);return[[O,C+U,z],[O,C-U,z]]});v(s,V.slice(0,5),o,l),v(s,V.slice(4),c,l)}if(p||u||d)for(let V=0;V<(m?2:5);V++)A(V%2?Pr:c,.45-V*.29,.24,S*(.66-V*.04),.083,.113,.091);if(f)for(let V of[-.67,.51])A(o,V,-.41,S*.29,.22,.31,.21),A(hn,V+.19,-.57,S*.29,.27,.16,.2);if(g)for(let V=0;V<3;V++){let N=.54-V*.46;s.tri([N,.1,S*.31],[N-.16,-.28,S*1.01],[N-.33,-.68,S*.68],Pr)}let T=d?3.65:p?1.89:f?1.92:2.78,L=g?.6:h?.88:p?.59:.78,I=m?5:_?13:8,D=(V,N)=>{let k=L*(.55+.68*Ae(V*xs))*(1-V*V);return[(u?.84*Ae(V*xs)-V:d?.55*Ae(V*xs)-V*.49:f?-.74*V:-.41*V*V)+N*k,.13+.48*Ae(V*xs)+.12*N+V*V*(d?.72:.16),S*(.29+T*V)]};for(let V=0;V<I;V++){let N=V/I,k=(V+1)/I,C=D(N,1),O=D(k,1),z=D(N,-1),U=D(k,-1),R=u?o:d||f||g?l:c;w.tri(C,O,z,R),w.tri(O,z,U,l);let H=D((k+N)/2,-1);H[0]-=(h?.78:d?.19:.58)*(.58+Ae(xs*N)),H[2]+=S*(h?.57:.21),w.tri(z,U,H,u?o:V%2?c:l),m||w.tri(C,O,D(k,.78),c),(_||V===3)&&w.tri(D(N,.32),D(k,.09),D(N,-.41),Pr)}}return n.add(s.finish(),r[0].finish(),r[1].finish()),n.userData={base:d?1.14:f?1.07:.96,beat:g?11:f?6:d?1.9:u?2.7:4},n}function W2(i,t,e,n){let[s,r]=t.split(":"),a="#"+r,o=(...m)=>m.includes(s),l=new jt,c=new i,h=[new i,new i],f=(m,...A)=>c.part("ball",m,...A),u=(m,...A)=>c.part(n==="lite"?"ball":"round",m,...A),d=(...m)=>c.bar(...m);if(l.name=s,e){let m=o("ibis","crane","heron"),A=o("hornbill","macaw","puffin"),v=m?1.8:.69,x=o("glowmoth"),b=x?"#6fffe0":o("macaw","jay","roller")?"#1648a0":o("eagle","owl","pigeon")?hn:en;Xn(c,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[v,.31,0,.17,.17]],10,a,hn),u(a,v,.31,0,.39,.36,.35),x||f(A?Pr:m?"#e34928":en,v+.44,.26,0,m||A?.57:.27,A?.29:.11,.15),f(o("macaw")?"#277fe6":a,-.96,0,0,.65,.13,.39);for(let y of[-1,1]){x&&d(en,[v,.48,0],[1.17,.97,.42*y],.027),f(hn,v+.12,.39,.28*y,.21,.17,.09),f(en,v+.14,.39,.34*y,.106,.124,.083),f("#ffffff",v+.18,.43,.41*y,.039,.039,.03),m&&d(en,[-.44,0,.12*y],[-2.1,-.13,.13*y],.045);let M=h[+(y>0)],S=[.46,0,0],w=[-.75,0,0],E=[.25,.25,1.45*y],P=[-.94,.18,1.52*y],F=[-.5,.04,2.65*y];if(x){for(let T of[-1,1])M.part("round",b,T*.67,.05,y*1.16,.89,.13,T>0?1.39:1.07),M.part("ball","#155c80",T*.77,.07,y*1.58,.57,.16,.62),M.part("ball",hn,T*.75,.08,y*1.55,.34,.18,.38);continue}M.tri(S,w,E,a),M.tri(w,P,E,o("macaw")?Pr:a),M.tri(E,P,F,b);for(let T=0;T<6;T++){let L=[-.16-T*.13,.21,y*1.38],I=[-.48-T*.24,.02,y*(2.84-T*.23)],D=[I[0]+.08,.12,I[2]-y*.32];M.tri(L,[L[0]+.29,.24,y*1.53],D,b),M.tri(L,D,I,T%2?b:a),M.tri(L,I,[D[0]-.31,.09,D[2]],b)}}l.scale.setScalar(o("condor","eagle","vulture")?1.33:o("robin","swallow","honeycreeper")?.64:.93)}else{let m=o("elephant","mammoth"),A=o("shellback","pangolin","monitor","tortoise","gecko"),v=o("sheep","alpaca","poodle"),x=o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),b=A?.42:x?1.93:1.29,y=b+(x?1.33:A?.14:.56),M=x?1.38:1.14,S=o("sunhare","snowhare","redpanda")?.63:m?1.52:o("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:o("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;l.scale.setScalar(S);let w=o("panda","fox","raccoon","horse","yak")?en:a,E=o("deer","gazelle","elk","fox","cat","coyote"),P=x||o("goat","ibex","longhorn","sheep","bison","yak","muskox"),F=A?.76:1,T=A?.45:m||v?1.03:E?.66:.83,L=E||o("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),I=E?.635:.79;Xn(c,"x",[[-1.48,b,0,.01,.02],[-1.32,b+.02,0,I*.64,T*.68],[-.99,b+.05,0,I*.94,T],[-.61,b+.05,0,I*.98,T*.9],[-.28,b+.06,0,I*.91,T*.82],[.26,b-.02,0,I,T*.98],[.73,b,0,I,T*1.05],[1.13,b,0,I*.76,T*.78],[1.37,b,0,.04,.03]],n==="lite"?8:n==="ultra"?16:12,a,L?hn:null),A||Xn(c,"y",[[.69,b-T*.38,0,.58,I*.79],[.77,b+.22,0,.66,I*.91],[M-.39,b+(y-b)*.49,0,x?.51:.52,.43],[M-.22,y-.12,0,.4,.4],[M,y+.21,0,.29,.3]],10,a);let D=o("panda","redpanda","gecko","cat","sunhare","snowhare","hare","monkey","fox"),V=P?.34:o("cat","hare","snowhare","sunhare")?.19:.24;Xn(c,"x",[[M-.63,y,0,.025,.025],[M-.48,y+.03,0,.44,.47*F],[M-.22,y+.04,0,.62,.63*F],[M+.13,y+.02,0,.67,.68*F],[M+.37,y-.01,0,.61,.58*F],[M+.54,y-.11,0,.5,.43*F],[M+.72,y-V+.015,0,.35,.27],[M+.92,y-V,0,.26,.19,L?hn:a],[M+1,y-V,0,.02,.02,L?hn:a]],n==="lite"?8:n==="ultra"?16:12,a,L?hn:null),m||u(en,M+.94,y-V+.085,0,.095,.103,.19);for(let N of[-1,1]){for(let O of[-1,1]){let z=h[+(N*O>0)],U=O*(A?1.02:.82),R=N*(A?.66:.39),H=A?.15:m?.32:x?.13:.2,W=m||A?.22:1,Y=($,B,X,Q)=>[U+$*W,b*B,R,X*H,X*H*.87,Q],J=P&&!A?hn:w;Xn(z,"y",[Y(0,1.19,1.06),Y(O<0?-.06:0,.98,x?2.6:1.65),Y(O<0?.08:-.08,.74,x?2.08:1.48),Y(O<0?.12:-.06,.62,1.5),Y(O<0?-.18:.03,.44,1.02),Y(O<0?-.16:.02,.37,1.14,w),Y(-.06,.21,.77,J),Y(-.06,.14,.9,J),[U+.04,.16,R,m?.34:.19,m?.34:.15,en],[U+.06,.02,R,m?.35:.22,m?.34:.17,en],[U+.06,.015,R,.01,.01,en]],7,a)}o("raccoon","panda","badger")&&f(en,M+.27,y+.09,N*.49,.31,.26,.18);let k=o("fox","cat","lion","monitor","gecko")?"#ee9d2e":o("snowhare","dog","redpanda")?"#4abfc3":"#b76b36",C=D?1.31:P?.82:1;if(u(en,M+.43,y+.11,N*.52,.181*C,.223*C,.148),c.tri([M+.57,y+.23,N*.56],[M+.39,y+.31,N*.601],[M+.13,y+.39,N*.665],en),c.tri([M+.31,y+.16,N*.651],[M+.41,y+.32,N*.598],[M+.13,y+.39,N*.665],en),u(k,M+.49,y+.08,N*.599,.143*C,.168*C,.094),f(en,M+.51,y+.12,N*.633,.095*C,.12*C,.083),f("#ffffff",M+.568,y+.183,N*.698,.062,.062,.046),f("#fff4bd",M+.45,y-.003,N*.688,.037,.035,.024),D&&(f("#ed9e83",M+.21,y-.132,N*.639,.13,.068,.049),c.tri([M+.64,y-.25,N*.46],[M+.85,y-.25,N*.33],[M+.6,y-.186,N*.48],en)),P&&!A){let O=[M-.37,y-.01,N*.54];for(let z=0;z<(n==="ultra"?7:4);z++){let U=O[0]-.15*z,R=y-z*(y-b)*.19;c.tri([U,R+.21,N*.22],[U+.12,R-.26,N*.27],[U-.46,R-.36,N*.22],o("horse","donkey")?en:a)}}if(!A&&!m&&(f(hn,M+.39,y-.112,N*.504,.224,.115,.122),c.tri([M+.65,y-.095,N*.525],[M+.12,y-.01,N*.627],[M+.26,y-.21,N*.638],hn)),m)f(a,.78,y,N*.62,.52,.75,.34),d(hn,[1.48,y-.28,N*.41],[2.38,y-.64,N*.52],.12),d(hn,[2.38,y-.64,N*.52],[2.67,y-.36,N*.56],.08);else if(!A)if(o("panda","redpanda","bear"))u(w,M-.17,y+.55,N*.48,.243,.294,.255),f("#945453",M-.01,y+.59,N*.55,.109,.179,.166);else if(o("deer","gazelle","elk","llama","alpaca")){let O=[M-.49,y+.84,N*1.05],z=[M-.19,y+.36,N*.29],U=[M-.15,y+.38,N*.88],R=[M-.26,y+.77,N*.63],H=[M-.54,y+.54,N*.66];c.tri(z,U,R,a),c.tri(U,R,O,a),c.tri(H,O,U,a),c.tri(H,R,O,a),c.tri([M-.14,y+.44,N*.53],[M-.15,y+.45,N*.79],[M-.38,y+.762,N*.959],"#e99583")}else if(o("fox","cat","dog","coyote","horse","donkey","hare")){let O=o("hare")?1.25:o("donkey")?.86:.62,z=[M-.19,y+.38+O*.89,N*.56],U=[M+.1,y+.46,N*.18],R=[M+.05,y+.37,N*.61],H=[M-.38,y+.36,N*.37];c.tri(U,R,z,a),c.tri(R,H,z,w),c.tri(H,U,z,a),c.tri([M+.11,y+.52,N*.27],[M+.09,y+.47,N*.54],[M-.098,y+.38+O*.69,N*.515],"#ee927e")}else f(w,M-.23,y+.48,N*.42,.24,.25,.23);if(o("deer","elk")?Hl(c,N,M,y+.4,o("elk")?1.3:1,"#92613b",hn):o("longhorn","yak","muskox","bison")?Gl(c,N,M,y+.28,!1,hn,en):o("goat","ibex","gazelle")&&d(hn,[M,y+.26,N*.36],[M-.38,y+1.38,N*.67],.12),o("gazelle","deer","longhorn","gecko","monitor","boar"))for(let O=0;O<9;O++){let z=O%2?.43:.19;f(hn,O*.205-1.02,b+T*z,N*I*(.966-.43*z*z),.115,.079,.05)}}if(m&&(d(a,[1.7,y,0],[2,.36,0],.25),d(a,[2,.36,0],[2.49,.47,0],.19)),o("deer","elk","gazelle")&&Xn(c,"x",[[-1.08,b+.34,0,.19,.22],[-1.49,b+.16,0,.24,.18],[-1.66,b-.21,0,.01,.01]],8,a,hn),o("sunhare","snowhare")){for(let N of[-1,1])f(a,M-.13,y+.97,N*.38,.25,.86,.24),f("#fba083",M+.02,y+1,N*.38,.14,.69,.15);f(hn,-1.39,b+.27,0,.49,.51,.49)}if(o("pangolin")){for(let N=-3;N<=3;N++)for(let k of[-1,0,1])c.part("cone",N%2?"#945939":"#d89349",N*.38,b+.77-k*k*.28,k*.51,.42,.82,.46);d(a,[-1,b,0],[-2.8,.38,0],.39)}if(o("glowmoth"))for(let N of[-1,1])f("#30cfbe",.22,.39,N*.87,.93,.19,.89),f("#fff68c",.28,.53,N*1.09,.34,.1,.35),d(en,[.83,.53,0],[1.44,1.13,.45*N],.05);if(o("redpanda")){for(let N of[-1,1])f(hn,M+.21,y+.28,N*.54,.27,.18,.16);for(let N=0;N<7;N++)f(N%2?hn:a,-1.34-N*.27,b+.13*N,0,.39,.37,.37)}if(o("shellback")){f("#008377",-.15,b+.39,0,1.29,.91,.89);for(let N=-1;N<=1;N++)c.part("cone","#ffb47d",N*.5,b+1.29,0,.23,.81,.27)}if(v)for(let N=-1;N<=1;N++)f(a,N*.69,b+.43,0,.74,.76,.91);if(o("panda")){for(let N of[-1,1])for(let k of[-1,1])f(en,.78*k,b*.73,N*.47,.39,.51,.36);Xn(c,"x",[[.34,b,0,.823,.86],[.63,b,0,.84,.93],[.94,b,0,.8,.85]],10,en)}if(o("camel","bison","yak","muskox")&&f(a,o("camel")?-.2:.58,b+.59,0,.82,.83,.74),o("lion")){u("#84391f",.72,y,0,.51,.99,.99);for(let N=0;N<12;N++){let k=N*xs/6;c.tri([1,y+.61*Ln(k-.42),.61*Ae(k-.42)],[1,y+.61*Ln(k+.42),.61*Ae(k+.42)],[.48,y+1.28*Ln(k),1.28*Ae(k)],N%2?"#c25a24":"#89341e")}}if(o("tortoise")){u("#754123",-.17,b+.18,0,1.28,.73,.99);for(let N of[-1,1])for(let k=-1;k<=1;k++)f("#cc943d",k*.61-.19,b+.67-.15*k*k,N*.46,.36,.18,.32)}if(o("horse","donkey")&&d(en,[.24,b+.55,0],[1,y+.36,0],.28),o("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let N=A?.22:o("horse","donkey")?.54:b+1.02,k=[];for(let C=0;C<8;C++){let O=o("raccoon")&&C%2?en:o("fox")&&C>3?hn:o("horse","donkey")?w:a,z=o("fox","raccoon")?.21+.21*Ae(C*.6):.19,U=C===7?.012:C===6?.12:z;k.push([-1.18-C*.23,b+(N-b)*C/7-.31*Ae(C*.5),.17*Ae(C*.7),U,U,O])}Xn(c,"x",k,8,a)}}l.add(c.finish(),h[0].finish(),h[1].finish());let p=l.children[0].material.clone();for(let m of l.children)m.material=p;let g=new i;if(e)for(let m of[-1,1])g.tri([0,0,0],[m*.5,.13,-1.2],[m*.32,0,-3.2],"#a9ffff");else for(let m=-1;m<=1;m++){let A=m*.41;g.tri([A-.13,.12,0],[A+.13,.12,0],[A-.35,.48+.17*Ln(m*3),0],"#ffe39c"),g.part("ball","#fff3c3",A-.35,.5+.17*Ln(m*3),0,.09,.09,.09)}let _=g.finish();return _.material=_.material.clone(),_.position.y=e?0:o("monitor","tortoise","gecko")?.81:o("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,l.add(_),l.userData.base=l.scale.x,l}function X2(i,t,e,n){let s,r=[],a,o=[],l,c,h;function f(g){for(let _ of r){t.remove(_),_.children[3]&&(_.children[0].material.dispose(),_.children[3].material.dispose());for(let m of _.children)m.geometry.dispose()}if(s=g,a=null,o=[],r=g?k8[g.fauna||g.culture].split(" ").map((_,m)=>W2(i,_,m===2,h)):[],g){let _=g.cold?"snowhare:fff7ea":g.dry?"sunhare:f6c777":["coral","palm","canal"].includes(g.type)?"shellback:57b7af":["forest","sakura","pine"].includes(g.type)?"redpanda:de5626":["spore","crystal","sky"].includes(g.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let m of[1,.61]){let A=W2(i,_,_.startsWith("glowmoth"),h);A.userData.base*=m,r.push(A)}}g&&r.push(z8(i,g,h));for(let _ of r)_.visible=!1,t.add(_)}function u(g,_,m){l=_,c=m;let A=Math.round(_/384)*384,v=Math.round(m/384)*384,x=155,b=!1;for(let w of g.districts){let E=pc(_-w.x,m-w.z);E<x&&(A=w.x,v=w.z,x=E,b=w.kind==="town")}if(!b&&x===155&&(pc(A-_,v-m)>155||g.sites.some(w=>pc(A-w.x,v-w.z)<305))){a="empty",o=[];return}let y=A+","+v;if(y===a)return;a=y,o=[];let M=n.get(g)?.blocks||[];for(let w of[-1,1])for(let[E,P]of[[8,w<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let F=A+E*w,T=v+P;if(coastDistance(g,F,T)<10||M.some(([I,D,V])=>(I-F)**2+(D-T)**2<(V+5.5)**2))continue;let L=e(g,F,T);if(!(Math.abs(L-e(g,F+3,T+3))>1.7||Math.abs(L-e(g,F-3,T-3))>1.7)){o[+(w>0)]=[F,T];break}}o[2]=[A,v,b];let S=g.name.endsWith(" Ring");o[5]=S?[4,g.name==="Heron Ring"?-112:112]:[A,v+(b?31:0)];for(let[w,E]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let P=A+w,F=v+E;if(!(coastDistance(g,P,F)<17||M.some(([T,L,I])=>pc(T-P,L-F)<I+10))&&!(Math.abs(e(g,P+5,F)-e(g,P-5,F))>3)){o[3]=[P,F],o[4]=[P+4,F+2];break}}}let d=0,p;return(g,_,m,A,v=sc,x="balanced")=>{d+=Math.min(.25,Math.max(0,g-(p??g)))*v.speed,p=g;let b=d,y=_?.culture?_:null;if((y!==s||x!==h)&&(h=x,f(y)),!y)return;let M=m-y.x,S=A-y.y;(!a||pc(l-M,c-S)>12)&&u(y,M,S);for(let w=0;w<r.length;w++){let E=r[w],P=o[w];if(E.visible=!!P,!P)continue;let[F,T]=P,[L,I,D,V]=E.children;if(w===5){let R=b*.55,H=F+2.6*Ln(R),W=T+8*Ae(R),Y=Ae(E.userData.beat*b),J=e(y,H,W)+7.65+1.09*Ae(2*R)+.16*Y;E.position.set(y.x+H,J,y.y+W),E.rotation.set(.19*Ln(R),Math.atan2(-8*Ln(R),-2.6*Ae(R)),-.095*Ae(2*R),"YXZ");let $=Y*(.31+.24*Ln(1.6*b))-.18;I.rotation.x=$,D.rotation.x=-$,E.scale.setScalar(E.userData.base*(1+.1*v.play));continue}let{dark:N,magic:k,play:C,power:O}=v,z=.5+.5*Ae(2*b+w),U=L.material;if(U.color.setRGB(1,1,1).lerp(v.stone,O*.61),U.emissive&&U.emissive.copy(v.glow).multiplyScalar((.018+.058*z)*O),V.visible=O>.07,V.scale.setScalar(O*(.86+.17*z)),V.material.emissive&&V.material.emissive.copy(v.glow).multiplyScalar(.46+.54*z),E.scale.set(1+C*.21,1+N*.41+C*.12*Ae(b*6),1+C*.21).multiplyScalar(E.userData.base),w===2||E.name==="glowmoth"){let R=b*.38+y.id+w,H=w>2?4:P[2]?6:22,W=F+H*Ae(R),Y=T+(w>2?4:22)*Ln(R);E.position.set(y.x+W,e(y,W,Y)+(w>2?4:P[2]?10:32)+2*Ae(2*R),y.y+Y),E.rotation.set(.16,Math.atan2(22*Ae(R),H*Ln(R)),.04*Ln(R),"YXZ"),I.rotation.x=Ae(7*b)*(.44+.29*Ln(R*3)),D.rotation.x=-I.rotation.x}else{let R=b*(w?.53:.42)+(w>2?w*.3:w*xs)+y.id*.5,H=F+1.84*Ae(R),W=T+2.53*Ln(R),Y=Ae(b*(w?6:5)+w);E.position.set(y.x+H,e(y,H,W),y.y+W),E.rotation.y=Math.atan2(2.53*Ae(R),1.84*Ln(R)),E.position.y+=k*(.46+.42*Ae(b*3+w))+C*Math.abs(Y)*.74,L.position.y=.056*Y*Y,L.rotation.z=.047*Ae(2*R),I.position.x=.18*Y,D.position.x=-I.position.x,I.position.y=.13*Math.max(0,Ln(b*(w?6:5)+w)),D.position.y=.13*Math.max(0,-Ln(b*(w?6:5)+w))}}}}var{sin:_e,cos:Rs,PI:j2,hypot:ba,atan2:m0}=Math,rn="#ffbd35",ni="#fff5cb",gi="#132039",lo="#83ffed",q2="#a52e46",g0={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function c1(i){return Object.keys(g0).find(t=>g0[t].includes(i.id))}var F8={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function O8(i,t){let e=[];for(let[n,s]of Object.entries(F8))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let l=(25+o*37)%100,[c,h]=a.points[l],f=ba(c,h),u=n==="mermaid"?195:390,d=a.x+c*(1+u/f),p=a.y+h*(1+u/f);if(!(t(d,p).offshore<u*.81||e.some(g=>ba(g.x-d,g.z-p)<900))){e.push({id:r,x:d,z:p,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function vs(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function B8(i,t,e){let n=new jt,s=new i,r=(o,...l)=>s.part("round",o,...l),a=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",l=e===22?"#ecab85":"#88472e",c=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let u=0;u<5;u++)r(o,1.12+u*.33,5.28-u*.66,-.53,.66,.94,.69);s.part("cliff",c,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",rn,0,6.63,0,1.28,.22,1.2);for(let u of[-1,1])r(gi,u*.44,5.97,1.21,.16,.232,.093),r(ni,u*.42,6.07,1.28,.061,.061,.05),s.part("cone",rn,u*.73,7.2,.57,.21,1.13,.23),s.bar(c,[u*.78,4.7,0],[u*1.43,3.42,.21],.31),s.bar(l,[u*1.43,3.42,.21],[u*1.56,2,.74],.24),r(lo,u*.99,5.54,.9,.13,.3,.13);for(let u=-2;u<=2;u++)r(rn,u*.35,4.21+.11*Math.abs(u),.84,.14,.14,.14);s.part("ball",lo,0,7.34,.84,.35,.79,.26);for(let u=0;u<7;u++)r(u%2?c:"#36bfc7",-.32*u,2.26-.22*u,.64+u*.68,1.21-u*.12,.81-u*.06,1.04);let h=new i;for(let u of[-1,1])h.tri([-.46,0,0],[u*2.21,1,2.25],[.53,0,.33],lo);let f=vs(n,h);f.position.set(-1.94,1,4.6),a.push(u=>f.rotation.x=_e(u*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(rn,o*4,7.7,8.64,2.35,2.57,1.33),r(gi,o*4,7.7,9.81,.83,1.93,.61),r(ni,o*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",o*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",q2,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let l=new i,c=o*j2/4,h=[0,-4,0];for(let u=1;u<=10;u++){let d=[0,-4+u*2.6,10*_e(u*.33)];l.bar(u%2?q2:"#882957",h,d,3.4-.3*u),l.part("ball","#fa926c",0,d[1],d[2]-3.4+.3*u,1.45-.103*u,1.3-.08*u,.55),h=d}let f=vs(n,l);f.position.set(_e(c)*12,-2,Rs(c)*12),a.push(u=>f.rotation.set(.23*_e(.71*u+o),c,.32*Rs(.88*u+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let l=new i,c=5.2-o*.19;l.part("round","#186875",0,0,0,c,c,4.2),l.part("ball",lo,0,.45,0,c*1.03,c*.8,1.13),l.part("cone",rn,0,c+.9,0,c*.4,4,c*.35);let h=vs(n,l);a.push(f=>h.position.set(4*_e(f+o*.5),13*Math.exp(-o*.3)+4.5*_e(f*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(ni,[o*3,3,-1],[o*6,11,-7],1.12),r(rn,o*4.1,2.24,4.48,1.7,1.4,1.2),r(gi,o*4.2,2.2,5.47,.56,1,.53),r(ni,o*4.23,2.56,5.96,.26,.32,.19),s.bar(rn,[o*3,-1,9],[o*12,-3,14],.39),s.bar(rn,[o*12,-3,14],[o*16,0,11],.24);for(let l=0;l<5;l++)s.tri([o*4,2-l,3],[o*4,4-l,-3],[o*(11-l*.4),6-l*2,-5],l%2?lo:"#0897a5");for(let l=0;l<4;l++)s.part("cone",ni,o*4,-3,l*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(rn,6*o,4,34,1.55,1.68,1.25),r(gi,6.5*o,4,34.4,1.03,1.39,1.12),r(ni,7*o,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",o*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",o*23,0,16-34*l,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let l=_e(o*3)*11,c=Rs(o*1.4)*11,h=22+_e(o)*4;s.bar("#815034",[l,12,c],[l+2,h,c],.83);for(let f=0;f<8;f++)s.tri([l+2,h,c],[l+2+7*Rs(f*.79),h-1,c+7*_e(f*.79)],[l+2+3*Rs(f*.79+.5),h+2,c+3*_e(f*.79+.5)],f%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",l=o?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],l);let c=new i,h=new i;for(let u of[-1,1]){if(s.tri([u*2,0,3],[u*(o?9:6),-.95,-4],[u*2,-1,-3],l),r(o?lo:rn,2.27*u,.23,6.39,.49,.55,.55),r(gi,2.4*u,.26,6.47,.41,.45,.46),r(ni,2.66*u,.43,6.73,.115,.14,.13),o)for(let d=0;d<7;d++){let p=4-d*1.48,g=1.22+.42*_e(d*1.35),_=3.3*Math.sqrt(1-(p/9.75)**2-(g/3)**2);s.part("ball","#9fdcde",u*_,g,p,.14,.24,.46)}if(c.tri([0,0,1],o?[u*6,0,-3]:[0,u*5,-3],[0,0,-2],l),!o)for(let d=0;d<3;d++)s.bar(gi,[u*3.09,.77,d*.6+1],[u*3,-.76,d*.6+1.3],.095);if(o)for(let d=0;d<11;d++)h.part("ball","#c1faff",u*.025*d*d,1.3*d-.087*d*d,_e(d)*.49,.19+d*.026,.53,.22+d*.04)}let f=vs(n,c);if(f.position.z=-12,a.push(u=>{o?f.rotation.x=.5*_e(u):f.rotation.y=.74*_e(u*2.53)}),o){let u=vs(n,h);u.position.set(0,2.55,3),a.push(d=>u.scale.setScalar(Math.max(.001,1.74*_e(d*.79)-.72))),n.scale.setScalar(2.17)}}return vs(n,s),n.userData.tick=o=>{for(let l of a)l(o)},n}function V8(i,t){let e=new jt,n=new i,s=t==="dragon",r=t==="griffin",a=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",l=a?"#ab76e1":s?rn:ni,c=(p,...g)=>n.part("round",p,...g),h=s?"#f89943":r?"#ffd078":"#ffe0da";if(Xn(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,h),Xn(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),Xn(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,a?"#f7d5cc":o],[0,2.25,5.31,.62,.5,a?"#efb7bd":o],[0,2.25,5.47,.05,.03,a?"#efb7bd":o]],14,r?ni:o),r&&(n.part("ball",rn,0,2.57,4.61,.89,.7,1.17),n.part("cone",rn,0,2.19,5.21,.38,1.22,.43)),a){let p=[];for(let g=0;g<=24;g++){let _=.36*(1-g/24)*(g%4===1?.79:1);p.push([0,3.84+g*.12,3.74+g*.031,_,_,g%4===1?ni:g%4===2?"#e68532":rn])}Xn(n,"y",p,8,rn);for(let g of[-1,1])for(let _=0;_<6;_++){let m=3.88-_*.44,A=2.5-_*.364,v=g*(.66-.035*_);Xn(n,"z",[[0,m-.23,A+.43,.45,.38],[v,m,A,.54,.51],[v*1.36,m-.15,A-.55,.51,.45],[v*1.25,m-.57,A-1.05,.42,.34],[v*.91,m-1.06,A-1.33,.26,.26],[v*.89,m-1.4,A-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][_%3],"#6451b1")}}if(!a)for(let p=0;p<6;p++){let g=3.88-p*.58,_=2.56-p*.39,m=a?["#9f6eff","#44b9ed","#f692bb"][p%3]:s?rn:ni;for(let A of[-1,1]){let v=[0,g,_],x=[A*.9,g-.42,_-.12],b=[A*(s?.15:.83),g+(s?.95:-.78),_-(s?1.37:1.83)];n.tri(v,x,b,m),n.tri(x,b,[A*.57,g-1,_+.13],a?"#7249bd":s?"#d84a2b":"#efa951")}}let f=[];for(let p of[-1,1]){if(c(gi,p*.95,3.1,3.83,.26,.37,.29),c(a?"#2094be":rn,p*1.03,3.04,3.93,.194,.272,.211),c(gi,p*1.07,3.12,3.98,.141,.213,.17),c("#ffffff",p*1.137,3.22,4.103,.079,.093,.073),n.tri([p*.67,3.39,4.28],[p*1.21,3.41,3.61],[p*1.36,s?3.88:3.59,3.4],gi),!r){c(gi,p*.43,2.49,5.34,.092,.089,.115);for(let g=0;g<3;g++)n.part("ball",s?rn:lo,p*1.097,2.66+.096*g,3.38-.24*g,.073,.087,.105)}if(s){Gl(n,p,0,0,!0,ni,rn);for(let g=0;g<4;g++)n.tri([p*.93,3-g*.36,2.94],[p*.83,3.56-g*.36,2.16],[p*2.43,3.94-g*.69,1.48],g%2?rn:"#e55736")}Xn(n,"y",[[p*.67,3.49,2.64,.4,.45],[p*.72,4,2.68,.39,.29],[p*.88,4.64,2.61,.22,.21],[p*.99,4.98,2.58,.01,.01]],8,s?ni:o),n.tri([p*.56,3.94,2.98],[p*.94,3.93,2.97],[p*.942,4.78,2.75],s?gi:"#ef9a90");for(let g=0;g<2;g++){let _=new i,m=s?gi:rn;Xn(_,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,g?-.13:.21,.51,.68],[0,-1.16,g?-.11:.33,.396,.44],[0,-1.7,g?.09:-.24,.289,.36],[0,-1.91,g?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,l],[0,-2.94,.048,.33,.33,h],[0,-3.1,.16,.392,.43,m],[0,-3.37,.24,.44,.57,m],[0,-3.38,.23,.02,.02,m]],9,o);let A=vs(e,_);A.position.set(p*.84,-.4,g?1.94:-1.96),f.push(v=>A.rotation.x=a?p*(g?1:-1)*.36*_e(v*3):.91+.12*_e(v*2+g))}if(!a){let g=new i;for(let m=0;m<9;m++){let A=M=>[p*(4+7*_e(M*.26)),1.52*_e(M*.48),3-M*.95],v=M=>[0,0,1.6-.42*M],x=A(m),b=A(m+1);g.tri(v(m),x,v(m+1),o),g.tri(v(m+1),x,b,s?"#da5242":"#90432c"),g.tri(x,[x[0]+p*1.22,x[1]-.15,x[2]-1.17],b,r?ni:rn);let y=[p*3.96,.49,1.17];if(r){let M=[x[0]+p*.91,x[1]-.02,x[2]-.74];g.tri(y,x,M,"#e59a46"),g.tri(y,M,b,m%2?ni:"#ffd99a")}else g.tri(v(m),[x[0]*.72,x[1]*.72+.04,x[2]*.72],v(m+1),"#ee6d35");m%2===0&&g.bar(s?gi:rn,v(m),x,.094)}let _=vs(e,g);_.position.y=.84,f.push(m=>_.rotation.z=p*(.22+.6*_e(m*(s?1.8:2.7))))}}let u=new i;if(a)for(let p=-1;p<=1;p++){let g=.41*p;Xn(u,"y",[[0,.78,0,.36,.43],[g,.57,-.63,.44,.49],[1.4*g,.15,-1.04,.46,.56],[1.56*g,-.74,-1.37,.46,.6],[1.45*g,-1.6,-1.41,.43,.56],[g,-2.18,-1.71,.36,.514],[g,-2.55,-2.22,.26,.33],[1.5*g,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][p+1])}else for(let p=0;p<(s?12:6);p++){let g=.85-p*(s?.052:.09);u.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][p%3]:o,0,a?-p*.51:.19*p,-p*(a?.27:.78),g,g,.98),s&&u.part("cone",rn,0,.19*p+g,-p*.78,.47,1.42,.47)}let d=vs(e,u);return d.position.z=-2.46,vs(e,n),e.userData.tick=p=>{d.rotation.y=.36*_e(p*1.86);for(let g of f)g(p)},e}function H8(i,t){let e=[];for(let s=0;s<14;s++){let r=new jt;for(let a of[-1,1]){let o=new t;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?gi:ni),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],gi),vs(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let l=(s+n)/34,c=Math.floor(l),h=l-c,f=_e(c*517+n)*j2,u=Rs(f),d=_e(f),p=7+Math.floor(8*(.5+.499*_e(c*183+n)));for(let[g,_]of e.entries()){if(_.visible=g<p&&h<.39,!_.visible)continue;let m=(h-.19)*1570-6*g,A=(g%2?1:-1)*(3+g*3)+_e(c+n)*60;_.position.set(r+u*m-d*A,a+36+_e(g*4.2)*6+1.37*_e(s+g),o+d*m+u*A),_.rotation.y=m0(u,d),_.children[0].rotation.z=.66*_e(s*10+g),_.children[1].rotation.z=-_.children[0].rotation.z}}}function Y2(i,t,e,n,s){let r=O8(n,s),a=H8(i,t),o=new Map;function l(d,p=0){let g=d==="mermaid"?d+p:d;if(!o.has(g)){let m=d in g0?V8(t,d):B8(t,d,p);i.add(m),o.set(g,m)}let _=o.get(g);return _.visible=!0,_}let c,h;function f(d,p){let g=Math.floor(d/1500),_=Math.floor(p/1500),m=Math.imul(g,73856093)^Math.imul(_,19349663);if(m!==c){c=m,h=null;let A=Math.abs(Math.sin(m*1e-4)*12345)%1,v=g*1500+750,x=_*1500+750;A<.36&&s(v,x).offshore>480&&!r.some(b=>ba(v-b.x,x-b.z)<1100)&&(h={kind:A<.16?"shark":A<.26?"whale":A<.3?"kraken":A<.34?"serpent":"isleback",x:v,z:x,size:.72+Math.abs(m)%10*.074})}return r.find(A=>ba(A.x-d,A.z-p)<580)||h}function u(d,p,g,_,m){a(d,g,_,m);for(let S of o.values())S.visible=!1;if(p?.culture){let S=c1(p);if(!S)return;let w=p.sites.find(k=>k.kind==="town"&&ba(k.x+p.x-g,k.z+p.y-m)<252);if(!w)return;let E=l(S),P=S==="unicorn",F=S==="dragon",T=d*(P?.39:F?.18:.26)+(P?-.71:p.id*.07),L=P?3.2:F?64:52,I=P?9:38,D=w.x+L*_e(T),V=w.z+(P?20:-22)+I*Rs(T),N=P?1.04:F?2.37:1.74;E.scale.setScalar(N),E.position.set(p.x+D,e(p,D,V)+(P?3.87:F?58+6*_e(T*2):49+4*_e(T*2)),p.y+V),E.rotation.set(0,m0(L*Rs(T),-I*_e(T)),P?0:-.2,"YXZ"),E.userData.tick(d);return}if(p)return;let A=f(g,m);if(!A)return;let v=ba(A.x-g,A.z-m);if(v>560)return;let{kind:x,size:b}=A,y=l(x,A.id),M=d*(x==="shark"?.34:.13);if(x==="mermaid")y.position.set(A.x,.19*_e(d*1.72),A.z),y.rotation.y=.25*_e(d*.71);else{let S=x==="shark"||x==="whale"||x==="serpent";y.scale.setScalar(b*(x==="whale"?2.17:1));let w=S?31*_e(M):0,E=S?12*Rs(M):0;y.position.set(A.x+w,(x==="shark"?-1.45:0)+b*.92*_e(d*1.14)-Math.max(0,v-410)*.35,A.z+E),y.rotation.y=S?m0(31*Rs(M),-12*_e(M)):.29*_e(d*.44)}y.userData.tick(d)}return u.sites=r,u}var{sin:Vi,cos:ys,hypot:G8,PI:Z2}=Math;function J2(i,t,e){function n(A){let v=new t,x=A?"#172238":"#407599",b="#e1fdff";v.part("round",x,0,0,0,1.12,1,3),v.part("round",b,0,-.41,.55,.92,.67,2.43),A||v.part("ball",x,0,-.17,2.99,.49,.29,.86),v.part("ball",x,0,0,-2.47,.59,.48,1.85),v.tri([0,.9,.55],[0,A?3:1.87,-1.14],[0,.71,-1.28],x);for(let y of[-1,1])v.tri([0,0,-3],[y*1.74,0,-4.3],[0,0,-4.14],x),v.tri([y*.8,0,1.1],[y*2,-.65,-.67],[y*.9,-.47,-.47],x),v.part("ball",A?b:"#142336",y*.87,.16,1.77,.105,A?.27:.09,A?.53:.13);return v.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let A of[-1,1])r.tri([0,0,.45],[A*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,A*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),l=new t;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let A of[-1,1]){for(let v=-1;v<=1;v++)l.bar("#cd361c",[A*.42,.34,v*.24],[A*1.22,0,v*.53],.094);l.part("ball","#ff7431",A*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",A*.25,.74,.31,.11,.15,.11)}let c=l.finish();function h(A){let v=new jt,x=["#ff9930","#66edf7","#36253c"][A];for(let b of[-1,1]){let y=new t,M=[.66,.98,1.67][A];y.tri([0,0,.34],[b*M,0,.64],[b*M*.7,0,-.22],x),y.tri([0,0,.36],[b*M*.71,0,-.22],[0,0,-.62],x),y.tri([0,0,.34],[b*M,0,.64],[b*M*.92,0,.83],A===1?"#dafefe":"#372036"),y.part("ball","#272535",0,0,0,.08,.09,A===1?.81:.44),v.add(y.finish())}return v}let f=[h(0),h(1),h(2)],u=[...s,...o,c,...f];for(let A of u)i.add(A),A.visible=!1;let d,p,g,_,m;return(A,v,x,b,y,M,S)=>{for(let N of u)N.visible=!1;if(v?.type==="ridge")return;let w=G8(x-d,b-p);if((v!==g||d===void 0||w>(v?48:168))&&(m=A,d=x,p=b,g=v,_=M),!v){if(S<220)return;let N=7*Math.max(0,1-(A-m)*2,((w||0)-96)/60),k=ys(d*8e-4+p*4e-4)>.32;for(let[C,O]of o.entries()){let z=(A+d*.003+p*.005+100)%8.3-C*.107;if(z>1.28||z<0)continue;let U=23+9*z+C*.8,R=9+6*Vi(C*2.3),H=9.6*z*(1.28-z)-.37-N;O.visible=H>-.64,O.position.set(d+U*ys(_)-R*Vi(_),H,p+U*Vi(_)+R*ys(_)),O.rotation.set(-Math.atan2(9.6*(1.28-2*z),9),Z2/2-_,0,"YXZ")}for(let C=0;C<3;C++){if(C===2?!k:C<2&&k)continue;let O=s[C],z=A*(C===2?.64:1.34)+C*.49,U=34+25*Vi(z*.51)+C*5,R=18*ys(z*.51)-C*7,H=Vi(z)*(C===2?2.7:3.64)-N;H<-.95||(O.position.set(d+U*ys(_)-R*Vi(_),H,p+U*Vi(_)+R*ys(_)),O.rotation.set(-.55*ys(z),Z2/2-_+Math.atan2(18*Vi(z*.51),25*ys(z*.51)),0,"YXZ"),O.visible=!0)}return}let E=d-v.x,P=p-v.y;if(coastDistance(v,E,P)<36){let N=E+5*ys(A*.81),k=P+5*Vi(A*.63);coastDistance(v,N,k)>2&&!quay(v,N,k)&&!v.cold&&(c.visible=!0,c.position.set(v.x+N,e(v,N,k),v.y+k));return}if(v.cold)return;let T=y>.47?2:v.wet?1:0,L=A*(T===2?1.28:.71),I=f[T],D=E+10*Vi(L),V=P+7*ys(L*.71);I.position.set(v.x+D,e(v,D,V)+(T===2?11:2.5)+Vi(L*2),v.y+V),I.visible=!0,I.rotation.y=Math.atan2(10*ys(L),-4.97*Vi(L*.71)),I.children[0].rotation.z=.83*Vi(A*(T===1?36:13)),I.children[1].rotation.z=-I.children[0].rotation.z}}function $2(i,t,e,n,s,r,a,o){let{x:l,z:c}=e,h=e.kind==="capital",f=["forest","pine","snow","crystal"].includes(t.type),u=["han","edo"].includes(t.culture),d=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[p,g,_,m,A]=ms(t),v="#ffbd40",x="#774434",b="#384157",y=(I,D)=>n(l+I,c+D),M=(I,D,V,N,k,C,O)=>i.part("box",I,l+D,V,c+N,k,C,O),S=(I,D,V)=>i.blocks.push([l+I,c+D,V]),w=(I,D,V,N,k,C)=>i.part("cylinder",I,l+D,V,c+N,k,C,k);function E(I,D,V){w(x,I,D+5,V,.28,12),i.tri([l+I,D+11,c+V],[l+I+11,D+9,c+V+2],[l+I,D+5,c+V],"#e43528")}if(e.kind==="port"){a(i,t,l,c,n,s,r),r&&o(i,l,c,n,t);let I=e.shore-c,D=e.sign;M(x,0,1.85,I+26*D,14,1,100);for(let V=-24;V<76;V+=2){let N=I+D*V;if(r&&M(V%4?"#ba814c":"#cf9359",0,2.39,N+1*D,14,.12,1.92),V%12===0)for(let k of[-1,1])w(x,6.8*k,0,N,.73,8),r&&w("#f7d392",6.8*k,3.4,N,.81,.72)}for(let V of[-1,1]){let N=V*24,k=D*86,C=y(N,k);ui(i,t,l+N,C,c+k,-V*Math.PI/2,1.08,r,!1,"shed"),S(N,k,12);for(let O=0;O<4;O++){let z=V*(12+5*(O%2)),U=(101+5*Math.floor(O/2))*D;M("#ce8842",z,y(z,U)+1.8,U,4,4,4),M(x,z,y(z,U)+2,U,4.2,.5,4.2)}E(V*6,4,I+D*72)}return}if(e.kind==="farm"){let I=y(0,-45);if(ui(i,t,l,I,c-45,0,1.36,r,!1,"shed"),S(0,-45,17),t.alien){for(let D of[-39,39])for(let V of[-9,26])ui(i,t,l+D,y(D,V),c+V,-Math.sign(D)*Math.PI/2,.92,r,!1,"shed"),S(D,V,11);return}for(let D of[-1,1]){for(let V=0;V<5;V++){let N=D*(17+V*13);M(f?"#935933":"#ae733f",N,y(N,23)+.08,23,11,.3,96);for(let k=0;k<7;k++){let C=k*14-20,O=y(N,C);if(w(x,N,O+3,C,.85,8),i.part(f?"cone":"ball",f?"#235b49":t.dry?"#71973a":"#5f9c31",l+N,O+8,c+C,5,f?17:5,5),r&&!f)for(let z=-1;z<=1;z++)i.part("ball","#ff7531",l+N+z*2,O+7,c+C+4,.88,.88,.88)}}for(let V of[1,3])M(x,D*44,y(0,75)+V,75,68,.5,.7);for(let V=0;V<=6;V++)M(x,D*(10+V*11),y(0,75)+1.9,75,1,4,1)}return}let P=y(0,0);function F(I,D,V,N){let k=y(I,D);if(w(p,I,k+V/2-2,D,N,V+5),S(I,D,N+.7),w(g,I,k+V,D,N*1.1,3),i.part(d?"round":u?"roof":"cone",_,l+I,k+V+(d?2:N),c+D,N*1.29,N*(d?1.22:2.3),N*1.29),r)for(let C=0;C<8;C++){let O=C*Math.PI/4;i.part("box",b,l+I+Math.sin(O)*N,k+V-7,c+D+Math.cos(O)*N,1.7,6,.75,O)}E(I,k+V+N*(d?1.18:1.88),D)}let T=h?-104:-30,L=h?2.5:1.82;if(ui(i,t,l,y(0,T),c+T,0,L,r,!0),S(0,T,L*10.5),h){for(let I of[-1,1])F(I*43,T,46,11);for(let I of[-1,1]){for(let D of[-24,104]){let V=I*98;a(i,t,l+V,c+D,n,s,r),r&&o(i,l+V,c+D,n,t)}M(p,I*187,P+12,0,8,25,374),M(p,I*100,P+12,187,174,25,8),M(p,I*94,P+12,-187,188,25,8);for(let D=-180;D<=180;D+=8)if(S(I*187,D,6),S(D,-187,6),Math.abs(D)>13&&S(D,187,6),M(g,I*187,P+26,D,9,5,4),I>0)for(let V of[-187,187])M(g,D,P+26,V,4,5,9);for(let D of[-187,187])F(I*187,D,42,13);F(I*22,187,39,12)}if(r)for(let I of[-1,1]){for(let D of[4,21,23])M(g,I*105,P+D,191.1,153,D===21?.64:1.31,.94),M(g,I*191.1,P+D,0,.94,D===21?.64:1.31,362);for(let D=0;D<4;D++){let V=I*(48+D*36);M(g,V,P+10,191,4.7,26,3.5),M(_,V,P+22,191,6,1.38,4.52),M(m,V,P+16,192.95,2.76,9,.46),i.tri([l+V-1.38,P+11.5,c+193.2],[l+V,P+8.44,c+193.2],[l+V+1.38,P+11.5,c+193.2],m);for(let N of[-1,1])i.tri([l+V,P+18,c+193.4],[l+V+N,P+15,c+193.4],[l+V,P+12,c+193.4],N>0?v:A)}}M(m,0,P+24,187,33,14,10),M(v,0,P+25,192,6,7,1)}else for(let I of[-1,1])for(let D=0;D<6;D++){let V=I*26,N=D*12+6;M("#316538",V,y(V,N)+1.6,N,6,3.5,12),i.part("ball","#639642",l+V,y(V,N)+4,c+N,3,4,3)}}function l1(i,t,e,n,s,r,a){let[o,l,c,h,f]=ms(t),u=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),d=[];for(let A of[-1,1])for(let v of[-1,1])d.push([A*24,v*24,v>0?Math.PI:0]),(!u||A===v)&&d.push([A*51,v*(22+4*r()),v>0?Math.PI:0]),!u&&r()>.28&&d.push([A*(22+4*r()),v*51,-A*Math.PI/2]);let p=t.sites.find(A=>A.x===e&&A.z===n&&["port","town"].includes(A.kind)),g=Q2(t);if(p)W8(i,t,e,n,s,a,p);else if(g>.42)for(let A of[-1,1])for(let v of[-1,1]){let x=e+A*50,b=n+v*49;(g>.79||A===v)&&roadDistance(t,x,b)>16&&coastDistance(t,x,b)>30&&d.push([A*50,v*49,v>0?Math.PI:0])}let _=(t.style+Math.floor(r()*d.length))%d.length;for(let[A,[v,x,b]]of d.entries()){let y=e+v,M=n+x,S=A===_?1.05:.87+.13*r();ui(i,t,y,s(y,M),M,b,S,a,A===_),i.blocks.push([y,M,S*10.6+.6])}if(!a)return;let m=Er(t)==="giant"?6:0;p?.kind==="town"&&t.alien&&a2(i,t,e,n+45,s),p&&y2(i,t,e,n,s,u);for(let A of[-1,1]){let v=n+A*35,x=s(e,v);for(let y of[-1,1]){let M=e+13*y,S=s(M,v);i.part("cylinder",l,M,S+7+m/2,v,.45,16+m,.45),i.part("ball",f,M,S+15+m,v,.9,1.41,.9),i.part("roof",c,M,S+16.5+m,v,1.72,1.5,1.72),i.blocks.push([M,v,1.25])}if(u||t.alien)continue;let b=(y,M=0)=>[e-13+y*26,x+14+m-7*y*(1-y)-M,v+.18*M];for(let y=0;y<10;y++)i.bar(l,b(y/10),b((y+1)/10),.1),i.tri(b((y+.1)/10),b((y+.9)/10),b((y+.5)/10,2.7),[h,o,f][y%3])}}function Q2(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function W8(i,t,e,n,s,r,a){let o=a.kind==="town",l=Q2(t),c=Math.round((o?32:17)*l),h=[];for(let p of[1,-1])for(let g of[-1,1])h.push([51*p,51*g,g>0?Math.PI:0]);for(let p=0;p<(o?3:2);p++){let g=78+p*26;for(let _ of[0,1])for(let m of[-1,1])for(let A of[-1,1])!o&&_===1||h.push(_?[A*24,m*g,A*-Math.PI/2]:[m*g,A*24,A>0?Math.PI:0])}if(o)for(let p of[78,104,130])for(let g of[-1,1])for(let _ of[-1,1])h.push([g*p,_*51,_>0?Math.PI:0],[_*51,g*p,-_*Math.PI/2]);let f=0,u=[0,0,0,0],d=new Map;for(let[p,g,_]of h){if(f>=c)break;let m=e+p,A=n+g;if(coastDistance(t,m,A)<32||roadDistance(t,m,A)<17||t.sites.some(M=>M!==a&&Math.hypot(m-M.x,A-M.z)<(M.kind==="capital"?294:180)))continue;let v=s(m,A);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([M,S])=>Math.abs(v-s(m+M,A+S))>2.7))continue;let x=.81+.12*Math.abs(Math.sin(m*71+A));ui(i,t,m,v,A,_,x,r),i.blocks.push([m,A,10.6*x+.6]),f++;let b=Math.abs(p)>Math.abs(g)?p:g,y=(b===p?0:2)+(b>0?1:0);if(u[y]=Math.max(u[y],Math.abs(b)),r&&Math.min(Math.abs(p),Math.abs(g))===51){let M=Math.abs(p)>=Math.abs(g)?0:1,S=M+","+Math.sign(p)+","+Math.sign(g),w=M?g:p;d.set(S,{axis:M,along:w,side:Math.sign(M?p:g)})}}for(let{axis:p,along:g,side:_}of d.values()){let m=(A,v)=>{let x=Math.sign(g)*A,b=_*37.5+v,y=e+(p?b:x),M=n+(p?x:b);return[y,s(y,M)+.17,M]};for(let A=5;A<Math.abs(g);A+=4){let v=m(A,-1.8),x=m(A,1.8),b=m(A+4,1.8),y=m(A+4,-1.8);i.tri(v,x,b,"#ab885f"),i.tri(v,b,y,"#ab885f")}}r&&u.forEach((p,g)=>{let _=(m,A)=>{let v=g%2?m:-m,x=e+(g<2?v:A),b=n+(g<2?A:v);return[x,s(x,b)+.14,b]};for(let m=65;m<p;m+=4){let A=_(m,-5),v=_(m,5),x=_(m+4,5),b=_(m+4,-5),y=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(A,v,x,y),i.tri(x,b,A,y)}})}function K2(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[a,o,l,c,h]=ms(t);for(let f=0;f<e.n;f++)for(let u of[-1,1]){let[d,p]=e.point(36+f*e.step,u*22),g=.78+.12*Math.abs(Math.sin(d+p));if(ui(i,t,d,n(d,p),p,r-u*Math.PI/2,g,s,f===e.n-1&&u===1),i.blocks.push([d,p,10.6*g+.6]),!s)continue;let _=36+f*e.step,m=(y,M)=>{let[S,w]=e.point(_+y,u*M);return[S,n(S,w)+.13,w]},A=m(-2,4),v=m(2,4),x=m(2,16),b=m(-2,16);if(i.tri(A,v,x,"#b79064"),i.tri(A,x,b,"#b79064"),f===0||f===e.n-1){let[y,M,S]=m(-7,8);i.part("cylinder",o,y,M+3,S,.22,6,.22),i.part("ball",h,y,M+6,S,.81,1,.81),i.part("roof",l,y,M+7,S,1,.7,1)}}}function tp(i,t,e,n,s,r,a,o){let{sin:l,cos:c,PI:h,max:f,min:u}=Math,d=2*h,p=s(e,n),g="#f4b23c",_="#ffe985",m="#a05b33",A="#ffeecc",v="#233856",x="#1e8a97",[b,y,M]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[v,x,"#f97889"],S=(C,O,z)=>[e+C,p+O,n+z],w=(C,O,z,U,R,H,W,Y,J=0)=>i.part(C,O,...S(z,U,R),H,W,Y,J),E=(C,O,z)=>i.blocks.push([e+C,n+O,z]),P=(C,O)=>s(e+C,n+O)-p,F=(C,O,z,U,R,H=R,W=R)=>w(a?"round":"ball",C,O,z,U,R,H,W),T=(C,O,z,U=3)=>w("cylinder",C,0,O,0,z,U,z),L=(C,O,z,U,R,H,W,Y=0)=>w("box",C,O,z,U,R,H,W,Y),I=(C,O,z,U)=>i.bar(C,S(...O),S(...z),U),D=(C,O,z,U)=>i.tri(S(...O),S(...z),S(...U),C);function V(C,O,z,U,R){let H=u(P(O,z)-6,U-3);w("cliff",C,O,(U+H)/2,z,R,U-H,R),E(O,z,R+.9)}function N(C,O,z,U,R=0,H=0,W=0,Y=d){let J=a?32:12,$=a?6:3;function B(X,Q){let j=W+(Y-W)*X/J,G=d*Q/$,nt=z+U*c(G),lt=c(j)*nt,ot=l(j)*nt,tt=l(G)*U,it=ot*c(H)-tt*l(H),ft=ot*l(H)+tt*c(H);return[lt*c(R)-ft*l(R),O+it,lt*l(R)+ft*c(R)]}for(let X=0;X<J;X++)for(let Q=0;Q<$;Q++){let j=B(X,Q),G=B(X+1,Q+1);D(C,j,B(X,Q+1),G),D(C,j,G,B(X+1,Q))}}function k(C,O,z,U,R,H,W){D(H,C,O,R),D(H,O,U,R),D(W,C,R,z),D(W,R,U,z)}switch(o){case"orrery":{V(b,0,0,25,19),T(g,24,20),T(x,29,14,7),F(_,0,82,0,18);for(let C=0;C<3;C++){let O=30+11*C,z=.5*C+.07*t.style,U=C===1?-.8:.39+C*.42;if(N(C===1?y:g,82,O,1.8,z,U),F(C===2?M:y,O*c(z),82,O*l(z),5+C),a){F(A,-O*c(z),82,-O*l(z),3);for(let R=0;R<12;R++){let H=R*d/12;w("ball",C===0?_:g,c(H)*O*c(z)-l(H)*O*l(U)*l(z),82+l(H)*O*c(U),c(H)*O*l(z)+l(H)*O*l(U)*c(z),2,2,2)}}}if(a)for(let C=0;C<8;C++){let O=c(C*h/4)*46,z=l(C*h/4)*46;V(b,O,z,18,4),w("cone",g,O,24,z,5,14,5),F(_,O,32,z,1.8)}break}case"fossil":{for(let C=0;C<8;C++){let O=-49+13*C,z=l(C*.65)*7,U=.68+.44*l(C*.45),R=P(z,O);F(A,z,R+36*U,O,5*U,5*U,10);for(let H of[-1,1]){let W=z+22*H*U,Y=P(W,O);E(W,O,3.1);let J=[W,Y-3,O],$=[z+H*28*U,R+21*U,O],B=[z,R+36*U,O];a?(I("#e9cd9d",J,$,2.65*U),I(A,$,B,3.3*U),w("ball",A,...$,4*U,4*U,4*U),w("cone",A,z+4*H,R+42*U,O,3,15*U,3)):(D(A,J,$,[W-5*H,R+19*U,O+3]),D(A,$,B,[W-5*H,R+19*U,O+3]))}}F(A,-5,25,52,20,19,17),F("#dbb980",-5,16,64,11,9,13),E(-5,55,17);for(let C of[-1,1])if(F(v,-5+C*10,26,64,6,7,6),I(A,[-5+11*C,35,49],[-5+19*C,62,29],4.5),a)for(let O=0;O<5;O++)w("cone",A,-5+9*C,10,52+O*4,2,9,2);break}case"falls":{let C=["#445c74","#617f83","#526573"];for(let O=-3;O<=3;O++){let z=O*17,U=-30+O*O*3,R=108-O*O*8+l(O*4)*10;if(V(C[(O+3)%3],z,U,R,19),w("cliff","#69af47",z,R,U,16,5,15),a)for(let H=0;H<7;H++){let W=H*d/7,Y=z+12*c(W),J=U+12*l(W);w("ball",H%2?"#408146":"#91c940",Y,R+3,J,6,6,6),O&&I("#377c4a",[Y,R,J],[Y+2,R-23*r(),J+5],1)}}for(let[O,z,U]of[[109,-14,8],[69,-1,15],[34,10,20]]){let R=O>90?68:O>40?33:2;if(R>2&&(L("#416273",0,R/2,z-4,U*2+11,R,28),E(0,z,15)),L("#4bbad8",0,(O+R)/2,z,U*2,O-R,6),a)for(let H=-5;H<=5;H++){let W=H*U*.2;L(H%2?"#85ecfa":"#b9fbff",W,(O+R)/2,z+3.2,.5+r(),O-R,.8),w("ball","#e4ffff",W,R+1,z+5,4,r()*6+1,5)}}w("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let C of[-1,1])if(V(b,18*C,0,28,11),I(g,[C*18,21,0],[C*48,81,0],6),I(_,[C*48,81,0],[C*30,108,0],5),F(y,C*30,108,0,8),a)for(let O=1;O<7;O++){let z=35+O*7,U=C*(25+O*3.5);k([U,z,0],[U+10*C,z+14,1],[U+7*C,z,0],[U+18*C,z+20,0],[U+9*C,z+6,3],A,M)}if(L(m,0,86,0,88,5,6),L(g,0,22,0,47,10,11),a)for(let C=-8;C<=8;C++){let O=C*4;I(_,[O,22+f(0,Math.abs(O)-17)*2,0],[O,89,0],.44),w("ball",y,O,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let C=o==="icegate",O=C?"#70bfdc":"#cea279",z=C?"#d5ffff":"#f9dca1";N(O,40,39,7,0,0,0,h),N(z,40,45,2,0,0,0,h);for(let U of[-1,1])if(V(O,39*U,0,43,10),L(z,39*U,40,0,22,5,23),V(O,58*U,-14,60,8),w("cone",z,58*U,77,-14,9,35,9),a)for(let R=0;R<7;R++){let H=U*(24+R*5),W=15+R*3,Y=P(H,W)+8+r()*37;V(O,H,W,Y,4),w(C?"cone":"box",z,H,Y+2,W,7,C?25:5,7),C||w("ball","#699755",H,Y+6,W,5,2,5)}if(C){N("#affaff",49,16,1.6);for(let U=0;U<6;U++)I(A,[0,49,0],[c(U*h/3)*19,49+l(U*h/3)*19,0],1.4)}else if(F(_,0,80,0,10),N(g,80,15,2),a)for(let U=0;U<11;U++){let R=U*h/10;I(g,[c(R)*16,80+l(R)*16,0],[c(R)*28,80+l(R)*28,0],1.6)}break}case"orchid":case"lotus":{let C=o==="orchid",O=C?88:24;V("#317953",0,0,O,C?7:13);for(let z=0;z<18;z++){let U=z*2.4,R=z%3,H=63-R*15,W=O-16+R*9,Y=(J,$,B)=>[J*c(U+B),$,J*l(U+B)];if(k([0,W,0],Y(H*.66,W+10,-.48),Y(H*.66,W+10,.48),Y(H,W+18+R*11,0),Y(H*.64,W+3,0),R===0?"#429b69":M,R===0?"#207052":R===1?"#d24b86":A),a&&R!==0){let J=Y(12+r()*9,O+20+r()*14,0);I(g,[0,O,0],J,.82),F(_,...J,2.6)}if(C&&R===0){let J=Y(45,W+10,0),$=Y(45,W-23,0);I("#68a558",J,$,.9),F(y,...$,4,8,4)}}F(g,0,O+5,0,15,12,15),F(_,0,O+23,0,9,14,9);break}case"windmill":{V(A,0,0,72,21),T(b,71,21),w("cone",y,0,84,0,22,28,22),T(g,46,23,4),F(g,0,99,0,3),F(m,0,62,22,6);let C=i.rotor=new i.constructor;for(let O=0;O<4;O++){let z=O*h/2+.4+t.style*.22,U=(R,H)=>[R*c(z)-H*l(z),R*l(z)+H*c(z),0];C.bar(m,U(1,0),U(52,0),1.6);for(let R=0;R<6;R++){let H=10+7*R,W=R===4?M:A;C.tri(U(H,0),U(H+7,0),U(H,12),W),C.tri(U(H+7,0),U(H+7,12),U(H,12),W),a&&C.bar(g,U(H,0),U(H,12),.4)}}if(a)for(let O=0;O<16;O++){let z=O*h/8;L(b,l(z)*18,56,c(z)*18,4,7,1,z),L(_,l(z)*18.6,56,c(z)*18.6,2,5,1,z),w("cylinder",m,l(z)*22,49,c(z)*22,.52,6,.52)}break}case"forge":{V("#582c3a",0,0,32,28),T("#fa5825",32,29),L(v,0,42,0,61,18,29),L("#713944",0,51,0,65,3,32);for(let C of[-1,1])D(v,[30*C,35,15],[30*C,52,15],[54*C,52,0]),D(v,[30*C,35,-15],[30*C,52,-15],[54*C,52,0]),D("#fb8447",[30*C,52,15],[30*C,52,-15],[54*C,52,0]),V("#532b3e",C*43,-22,68,11),w("cone","#ff6c24",43*C,83,-22,8,38,8);if(L("#441c36",0,71,0,26,28,27),L(g,0,72,0,28,9,29),I(m,[0,77,0],[45,119,0],5),F(g,45,119,0,7),a)for(let C=0;C<42;C++){let O=r()*d,z=23+r()*32;w("ball",C%2?_:"#ff6827",c(O)*z,30+r()*47,l(O)*z,1.5,2.4,1.5)}break}case"nautilus":{V("#ed8564",0,0,27,21);let C=a?56:19;for(let O=0;O<C;O++){let z=O/C,U=-z*2.22*d,R=6+42*z*z,H=6+19*z,W=c(U)*R,Y=54+l(U)*R;F(O%2?A:M,W,Y,0,H,H,H*1.19),a&&O%4===0&&I(g,[W,Y,0],[W+c(U)*H*1.4,Y+l(U)*H*1.4,0],2)}if(F("#dcffff",0,54,14,10),a)for(let O=0;O<14;O++){let z=O*d/14,U=c(z)*43,R=l(z)*31;F(O%2?y:"#ffa080",U,P(U,R)+1,R,6,6+r()*11,5)}break}case"kites":{for(let C=-1;C<=1;C++){let O=C*19,z=C*33,U=115-C*C*37+C*7,R=C===0?M:C===1?y:x;V(m,O-21,z,U,2.6),F(g,O-21,U,z,4),F(R,O+9,U-8,z,24,11,10);for(let H of[-1,1])if(D(R,[O+20,U-8,z],[O+49,U-8+H*18,z],[O+39,U-8,z+3]),D(g,[O+6,U-8,z+H*7],[O+18,U-11,z+H*6],[O+24,U-16,z+H*18]),F(A,O-4,U-6,z+H*8,4),F(v,O-5,U-6,z+H*10,2.5),a)for(let W=0;W<5;W++)I(W%2?A:g,[O+7+W*4,U-2,z+H*6],[O+4+W*4,U-9,z+H*9],1);a&&I(g,[O-21,U,z],[O-14,U-8,z],.7)}break}case"hourglass":{V(b,0,0,12,33),T(g,13,36),T(b,100,36,7),T(g,96,36);let C=a?30:10;for(let O=0;O<C;O++){let z=O*d/C,U=(O+1)*d/C;D(O%2?"#ffbe53":_,[0,51,0],[c(z)*26,94,l(z)*26],[c(U)*26,94,l(U)*26]),a&&w("ball",g,c(z)*32,104,l(z)*32,2,4,2)}w("cone",g,0,27,0,27,30,27),I(_,[0,37,0],[0,56,0],1.5);for(let O=0;O<6;O++){let z=O*d/6;I(m,[c(z)*31,12,l(z)*31],[c(z)*31,102,l(z)*31],3.5),F(y,c(z)*31,108,l(z)*31,5)}w("cone",b,0,110,0,25,15,25),F(_,0,120,0,5);break}case"moth":{V(b,0,0,44,9),F(v,0,62,0,7,29,7),F(g,0,87,0,9);for(let C of[-1,1]){I(g,[0,85,0],[C*16,109,0],1.3),F(_,C*16,109,0,3);for(let O of[-1,1]){let z=(R,H,W)=>[C*R,66+O*H,W],U=51+17*O;if(k(z(0,0,0),z(25,55,-5),z(U,6,-7),z(U,49,-15),z(U*.66,20,9),b,y),k(z(8,5,2),z(27,43,1),z(U-8,10,0),z(U-3,41,-10),z(U*.66,20,11),M,g),F(b,...z(U*.66,20,12),9,10,4),F(y,...z(U*.66,20,15),6,7,3),a)for(let R=0;R<6;R++)w("ball",_,...z(U*R/8,7*R,-1),2,2,2)}}break}}}var{sin:Rt,cos:Bt,sqrt:w0,hypot:Is,atan2:Iv,pow:ep,abs:ne,max:un,min:Pi,PI:ii}=Math,qn=2*ii,Ur=(...i)=>new st(...i),Ps=i=>new Et(i),X8={box:new jr,ball:new vr(1,0),round:new vr(1,1),cylinder:new qi(1,1,1,10),cone:new Xa(1,1,9),roof:new Xa(1,1,4,1,!1,ii/4),cliff:new qi(.79,1,1,8)},Ea=new Gs({vertexColors:!0,flatShading:!0,side:on}),Ma=Ea.clone();Ma.flatShading=!1;var Ta={value:0},wa={value:Ur(0,-1e4,0)},Dr=Ea.clone(),xc={value:Ur()};Dr.onBeforeCompile=i=>{i.uniforms.guard=wa,i.uniforms.focus=xc,i.uniforms.brushMap=Aa,i.uniforms.clock=Ta,i.vertexShader=`varying vec3 surface;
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
 `)};function q8(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let l=0;l<4;l++){let c=8<<l,h=a*c/256,f=r*c/256,u=Math.floor(h),d=Math.floor(f),p=(v,x)=>n[(v+c)%c+(x+c)%c*256+l*64],g=h-u,_=f-d,m=g*g*(3-2*g),A=_*_*(3-2*_);t[o+l]=255*((1-A)*((1-m)*p(u,d)+m*p(u+1,d))+A*((1-m)*p(u,d+1)+m*p(u+1,d+1)))}}let s=new Zr(t,256,256);return s.magFilter=Mi,s.minFilter=Ui,s.wrapS=s.wrapT=Xi,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var Aa=q8(),S0=Ea.clone();S0.onBeforeCompile=i=>{Dr.onBeforeCompile(i),i.uniforms.grain=Aa,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var T0=new Zr(new Uint8Array(4),1,1);T0.needsUpdate=!0;Ma.onBeforeCompile=function(i){i.uniforms.grain=Aa,i.uniforms.routes={value:this.userData.routes||T0},i.uniforms.cell={value:this.userData.cell||new ie},i.uniforms.clock=Ta,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var Sa=fe?k2({watch:wa,focus:xc,wind:Ta,grain:Aa,blankRoad:T0}):null;fe&&(Dr.onBeforeCompile=Sa.built(),S0.onBeforeCompile=Sa.cliffs,Ma.onBeforeCompile=Sa.land);var Dn=new mn,j8=Ur(0,1,0),f1=Ur(),x0=new Map;function En(i){return i.isColor?i:(x0.has(i)||x0.set(i,Ps(i)),x0.get(i))}var si=class{constructor(){this.p=[],this.c=[],this.m=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b),fe&&this.m.push(s.mat??d2(s))}tri(t,e,n,s){let r=En(s);for(let a of[t,e,n])this.push(...a,r)}part(t,e,n,s,r,a,o,l,c=0){let h=X8[t],f=h.index,u=h.attributes.position,d=En(e);Dn.position.set(n,s,r),Dn.scale.set(a,o,l),typeof c=="number"?Dn.rotation.set(0,c,0):Dn.quaternion.copy(c),Dn.updateMatrix();let p=f?f.count:u.count;for(let g=0;g<p;g++)f1.fromBufferAttribute(u,f?f.getX(g):g).applyMatrix4(Dn.matrix),this.push(f1.x,f1.y,f1.z,d)}bar(t,e,n,s){let r=Ur(...n).sub(Ur(...e)),a=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new ye().setFromUnitVectors(j8,r.normalize()))}finish(t=Ea){let e=new Pe;e.setAttribute("position",new Qt(this.p,3)),e.setAttribute("color",new Qt(this.c,3)),fe&&e.setAttribute("mat",new Qt(this.m,1)),this.sprays&&(e.setAttribute("uv",new sn(L2(this),2)),t=h0(t)),e.computeVertexNormals();let n=new le(e,t);return n.castShadow=n.receiveShadow=!0,n}},_0=class extends Gs{onBeforeCompile(t){t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`
   vec3 eyeDir=normalize(vViewPosition);
   float grazing=1.-abs(dot(normal,eyeDir));
   float upLight=.5+.5*dot(normal,mat3(viewMatrix)*vec3(0.,1.,0.));
   vec3 sheen=mix(vec3(.54,.77,1.),vec3(1.,.87,.59),upLight);
   outgoingLight+=sheen*grazing*grazing*(.08+.32*upLight)*(reflectedLight.indirectDiffuse+.35*reflectedLight.directDiffuse);
   #include <opaque_fragment>`)}},rp=new _0({vertexColors:!0,side:on}),Ri=class extends si{static paintedPeople=!fe;static realPeople=fe;finish(t=rp){let e=super.finish(t),n=e.geometry,s=n.attributes.position.array,r=n.attributes.normal.array,a=h=>Math.imul(Math.round(s[h]*5e3),73856093)^Math.imul(Math.round(s[h+1]*5e3),19349663)^Math.imul(Math.round(s[h+2]*5e3),83492791),o=new Int32Array(s.length/3),l=new Map,c=r.slice();for(let h=0;h<s.length;h+=3){let f=a(h);o[h/3]=l.get(f)??-1,l.set(f,h)}for(let h=0;h<r.length;h+=3){let f=0,u=0,d=0;for(let g=l.get(a(h));g>=0;g=o[g/3])ne(s[h]-s[g])+ne(s[h+1]-s[g+1])+ne(s[h+2]-s[g+2])>5e-4||c[h]*c[g]+c[h+1]*c[g+1]+c[h+2]*c[g+2]<.54||(f+=c[g],u+=c[g+1],d+=c[g+2]);let p=1/(w0(f*f+u*u+d*d)||1);r[h]=f*p,r[h+1]=u*p,r[h+2]=d*p}return e}},he=i=>(i=un(0,Pi(1,i)),i*i*(3-2*i)),h1=384,es=12;function v0(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,a=Rt(1.4*s+Rt(r*1.7))*Bt(r-.7*Rt(s)),o=Rt(s*.47+r*.51)+Bt(r*.68-s*.22)+a*.7,l=Rt(.014*t+n)*Bt(e*.012)+.5*Bt(t*.022-e*.018),c=Rt(.008*t+.003*e+n)+Rt(e*.009+n),h=he((o+.3)*.49),f=he((Is(t,e)-120)/410),u;switch(i.relief){case"grassland":u=27+20*Rt(s*.69)+14*Bt(r*.98)+9*a;break;case"estuary":u=8+11*h+4*c;break;case"badlands":u=164*he((o-.3)*2.2)+57*he((o-1.1)*3)+34*a;break;case"glacier":u=64*h+93*he((ne(Rt(s*.54+r*.26))-.5)*3);break;case"ravine":u=142*he(ne(Rt(.55*s+.25*Rt(r)))*1.5)+26*a;break;case"kopjes":u=21*h+144*he((o-1.32)*2.7);break;case"cordillera":u=64*h+45*(he(o+1.2)+he(o+.2)+he(o-.8))+86*ne(c);break;case"limestone":u=90*h+40*he((c-.4)*1.7);break;case"alpine":u=(i.type==="ridge"?640:360)*h*h+68*ne(c);break;case"karst":u=240*he((o-.94)*1.9)+60*h+46*a;break;case"table":u=125*he((o+.58)*2.1)+98*he((o-1.12)*1.6);break;case"crater":u=260*ep(un(0,1-ne(Is(t/i.w,e/i.h)-.36+.045*a)*5.7),2)+52*h;break;case"terrace":u=43*(he(o*2+2.3)+he(o*2+.3)+he(o*2-1.7))+21*a;break;case"lagoon":u=30*h+80*he(o-1.12);break;case"dunes":u=31*(1+Rt(r*2.8+Rt(2*s)))+86*h;break;default:u=130*h+42*a}let d=$i(i,t,e),p=ne(Rt(s*1.63+a+.4*c));return u+=d.dark*(58*p*p-17+14*l)+d.red*92*ep(p,6)+d.magic*(32+29*a+18*c),i.alien&&(u*=i.alien==="stone"||i.alien==="skaari"?.54:.77),21+un(0,u+12)*f+5*l+(i.type==="sky"?i.alien?190:305:0)}function E0(i,t,e,n){if(n<0)return un(-6,n*.16);let s=Pi(i.type==="sky"?535:305,Pi(i.w,i.h)*.59),r=v0(i,t,e),a=0,o=0;for(let c of i.districts){if(ne(c.x-t)>324||ne(c.z-e)>324)continue;if(c.kind==="ward"){let u=t-c.x,d=e-c.z,p=Math.max(Math.abs(u*c.dz-d*c.dx),Math.abs(u*c.dx+d*c.dz)-c.end/2);if(p<145){c.level??=v0(i,c.x,c.z);let g=he((145-p)/86);a*=he((p-59)/50),r+=(c.level-r)*g}continue}let h=c.kind==="capital"?un(ne(c.x-t),ne(c.z-e)):Is(c.x-t,c.z-e);if(c.kind==="port"){if(h<145)return Pi(5,n*.1)+r*he((h-130)/194)*he((n-42)/305);r*=he((h-130)/194);continue}if(h>=324)continue;c.level===void 0&&(c.level=v0(i,c.x,c.z));let f=c.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(he((e-c.z-32)/10)-he((c.z-e-32)/10)):0;if(c.kind==="town"||c.kind==="farm"||c.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let u=ne(t-c.x),d=ne(e-c.z),p=c.kind==="center",g=Pi(i.w,i.h)<900,_=p?un(u-(i.type==="canal"?185:160),d-191):c.kind==="farm"?un(u,d)-96:un(un(u,d)-(g?76:150),Pi(u,d)-73),m=he(1-_/(g?44:87))*he((n-8)/62);m>a&&(c.bench??=c.level*he((coastDistance(i,c.x,c.z)-42)/s),a=m,o=c.bench+f)}if(i.type==="sky"&&["harp","kites","falls"].includes(c.kind)){let u=un(ne(t-c.x)-73,ne(e-c.z-54)-127),d=he(1-u/92)*he((n-8)/94);d>a&&(c.bench??=c.level*he((coastDistance(i,c.x,c.z)-42)/s),a=d,o=c.bench)}r+=(c.level+f-r)*he((324-h)/(c.kind==="capital"?110:155))}let l=r*he((n-42)/s);return Pi(5,n*.126)+l+(o-l)*a}function Un(i,t,e,n){let s=Math.floor(t/es)*es,r=Math.floor(e/es)*es,a=(t-s)/es,o=(e-r)/es,l=(u,d)=>E0(i,u,d,coastDistance(i,u,d)),c=l(s,r),h=l(s+es,r+es),f=a>o?l(s+es,r):l(s,r+es);return n&&(n[0]=(a>o?f-c:h-f)/es,n[1]=(a>o?h-f:f-c)/es),un(.08,c*(1-un(a,o))+h*Pi(a,o)+ne(a-o)*f)}function _a(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=Un(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of Y8)s!==i&&ne(t-s.x)<1.25*s.w&&ne(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=un(n,Un(s,t-s.x,e-s.y)));return n}var Y8=worlds.filter(i=>i.type==="ridge"),Z8={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function J8(i,t,e,n){let s=n?32:8,r=s+1,a=h1/s,o=t*h1,l=e*h1,c=[],h=[],f=[],u=[],[d,p,g]=Z8[i.biome].map(En),_=En(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),m=new Et,A=-10;for(let y=0;y<=s;y++)for(let M=0;M<=s;M++){let S=o+M*a,w=l+y*a,E=coastDistance(i,S,w),P=E0(i,S,w,E);A=un(A,P);let F=.5+.27*Rt(S*.013+i.id)*Bt(w*.011)+.19*Rt(S*.024-w*.018);m.copy(d).lerp(p,F).lerp(g,he((P-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&m.lerp(En("#e8faff"),he((P-322)/84));let T=$i(i,S,w);if(m.lerp(T.stone,T.power*(.24+.23*F)).multiplyScalar(1-.67*T.dark),T.red>.01&&m.lerp(T.glow,.3*T.red*he((Rt(S*.031+Rt(.019*w)+w*.023)-.88)*9)),m.lerp(_,1-he((E-32)/41)),c.push(S,P,w),h.push(m.r,m.g,m.b),f.push(E,i.paving+(fe?d1(i)?8:A0(i)?16:0:0)),M&&y){let L=M+y*r;u.push(L-r-1,L-1,L,L,L-r,L-r-1)}}if(A<=0)return null;for(let y=0;y<s;y++)for(let[M,S]of[[y,1],[y*r,r],[s*r+y,1],[y*r+s,r]]){let w=c.length/3;for(let E of[M,M+S])c.push(c[3*E],c[3*E+1]-110,c[3*E+2]),h.push(...h.slice(E*3,E*3+3)),f.push(f[E*2],f[E*2+1]);u.push(M,M+S,w,w,w+1,M+S)}let v=new Pe;for(let[y,M,S]of[["position",c,3],["color",h,3],["uv",f,2]])v.setAttribute(y,new Qt(M,S));v.setIndex(u),v.computeVertexNormals();let x=Ma;if(i.roads.length&&roadDistance(i,o+192,l+192)<281){let y=document.createElement("canvas");y.width=y.height=n?384:96;let M=y.getContext("2d");M.scale(y.width/384,y.width/384),M.translate(-o,-l),M.lineWidth=11,M.strokeStyle="white",drawRoutes(M,i),x=Ma.clone(),x.onBeforeCompile=Ma.onBeforeCompile;let S=new Fi(y);S.flipY=!1,x.userData={routes:S,cell:new ie(o,l)}}let b=new le(v,x);return b.receiveShadow=n,b}function $8(i,t,e,n,s,r){let a=t+2*s,o=e+14*s;if(fe)i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[a,o,n],.61*s);else{ma(i,En,"palm",0,!0,[t,e,n],s,Math.floor(t+n));for(let l=0;l<10;l++)r();return}for(let l=0;l<10;l++){let c=l*2.4,h=(7+r()*5)*s,f=(l%2?1:3.6)*s,u=[a+Bt(c)*h*.54,o+f,n+Rt(c)*h*.54],d=[a+Bt(c)*h,o+f-3.8*s,n+Rt(c)*h];for(let p of[-1,1]){let g=[u[0]-Rt(c)*p*1.7*s,u[1]-1.3*s,u[2]+Bt(c)*p*1.7*s],_=p>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([a,o,n],u,g,_),i.tri(g,u,d,_);for(let m=1;m<8;m++){let A=m/8,v=p*s*(1.2+1.45*Rt(A*ii)),x=(b,y,M)=>[a+Bt(c)*b*h-Rt(c)*y,o+f*Rt(b*ii)-M*s+b*(f-3.8*s),n+Rt(c)*b*h+Bt(c)*y];i.tri(x(A-.09,0,0),x(A+.09,0,0),x(A+.16,v,2+Rt(m)*.5),_)}}}for(let l=0;l<3;l++)i.part("ball","#904027",a+Bt(l*2)*s,o-s,n+Rt(l*2)*s,s,s,s)}function y0(i,t,e,n,s,r){let[a,,o,l]=ms(t);i.blocks.push([e,s,7*r+1]);let c=(h,f,u,d,p,g,_,m)=>i.part(h,f,e+u*r,n+d*r,s+p*r,g*r,_*r,m*r);for(let h=0;h<5;h++)c("cylinder",h%2?l:a,0,3+h*7,0,7-h*.6,7.1,7-h*.6);c("cylinder","#253847",0,35,0,7,2,7),c("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let h=0;h<qn;h+=ii/4)c("cylinder","#283549",4*Bt(h),39,4*Rt(h),.28,7,.28);c("cone",o,0,46,0,6.7,7,6.7),c("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let h=0;h<3;h++)c("box","#244055",0,3+h*14,6.9-h*1.18,2,4,1)}function Q8(i,t,e,n,s,r){switch(t.type){case"town":case"palm":y0(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let a=0;a<4;a++){let o=48-a*10,l=n+a*12;i.part("cylinder","#e6b572",e,l+4,s,o,13,o),i.part("cylinder","#fff2cd",e,l+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,l+11,s,o,.6,o);for(let c=0;c<qn;c+=ii/4)i.bar("#51cfee",[e+Bt(c)*o,l+11,s+Rt(c)*o],[e+Bt(c)*(o+6),l-2,s+Rt(c)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let l=0;l<qn;l+=ii/16){let c=e+Rt(l+.1)*o,h=s+Bt(l+.1)*o;i.part("cylinder","#d08a55",c,n+a*12+4,h,1.15,10,1.15),i.part("ball","#ffeea3",c,n+a*12+10,h,1.6,1.5,1.6)}}for(let a=ii/8;a<qn;a+=ii/4){let o=e+Rt(a)*51,l=s+Bt(a)*51;i.part("cylinder","#ffdfad",o,n+5,l,5,21,5),i.part("cylinder","#7a4b36",o,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,l,6,10,6),i.part("ball","#ffcd49",o,n+25,l,1,1,1)}y0(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let a=[];for(let o=0;o<7;o++){let l=[];for(let c=0;c<36;c++){let h=c*qn/36+.039*Rt(c+o),f=[76,58,41,31,24,15,0][o]*(1+.083*Bt(h*7)+.076*Rt(h*5+o*.61));l.push([e+Rt(h)*f,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+Bt(h)*f])}a.push(l)}for(let o=1;o<7;o++)for(let l=0;l<36;l++){let c=(l+1)%36,h=a[o-1][l],f=a[o-1][c],u=a[o][c],d=a[o][l],p=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(h,f,d,p),o<6&&i.tri(f,u,d,p),o<5&&l%9===3){let g=(_,m,A)=>[_[0]+(m[0]-_[0])*A,_[1]+.85,_[2]+(m[2]-_[2])*A];i.bar("#fc531f",g(h,f,.5),g(d,u,.5),.92),i.bar("#ffb938",g(h,f,.5),g(d,u,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+Rt(o)*7,8+o,10+o,9+o);break}case"pine":y0(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let a=t.type==="snow";for(let o=0;o<6;o++){let l=e+(o?Bt(o*2)*48:0),c=s+(o?Rt(o*2)*42:0),h=o?32+r()*61:117;i.blocks.push([l,c,24]),i.part("cliff",a?"#7694ae":"#954438",l,n+h*.42-12,c,23,h+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",l,n+h*.92,c,19,9,19,o),!o&&a&&ui(i,t,l,n+h*.92+5,c,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let a=t.name==="Tanglewood",o=t.name==="Giantfoot",l=t.name==="Lost Orchard",c=a?"#372238":o?"#683929":"#654032",h=a?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],f=["clump:"+(a?"aspen":l?"blossom":o?"pine":"oak"),a?"#e8a58a":l?"#ffd9d2":o?"#c6dcd4":"#d3e2bd"],u=(m,A,v,x,b)=>fe?(i.photo??=[]).push([f[0],...m,[A/25,v/19,x/25],b,f[1]]):a7(i,h,...m,A,v,x,b,!0,l),d=[e,n-5,s],p=[e-3,n+34,s+1],g=[e+5,n+54,s-2];i.bar(c,d,p,9),i.bar(c,p,g,6);for(let m=0;m<10;m++){let A=m*2.4+t.id,v=Bt(A),x=Rt(A),b=o?35-m*2:32+6*Rt(m*7),y=a?48+Rt(m)*15:o?44+m*6:55+m*3,M=[e+v*13,n+6,s+x*13],S=[e+v*b*.64,n+y-15,s+x*b*.64],w=[e+v*b,n+y,s+x*b];if(i.bar(c,[e,n+19,s],M,4),i.bar(c,M,[e+v*30,n-6,s+x*30],2.5),i.bar(c,m<4?p:g,S,3.7),i.bar(c,S,w,2.4),u(w,25,o?10:16,23,A),a||!o&&m%2===0){let E=[w[0]+x*9,w[1]-22-m,w[2]-v*9];i.bar(c,w,E,.44),i.part("round",a?"#ff6d39":"#fff490",...E,1.3,3,1.3)}}let _=[e-6,n+(o?109:a?71:91),s];i.bar(c,g,_,4),u(_,o?15:32,19,28,t.id);break}default:ui(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function K8(i,t,e,n,s,r,a){if(fe){for(let o=0;o<253;o++)r();(i.photo??=[]).push(["blossom",t,e,n,s*(.6+.12*Math.abs(Rt(t*3.1+n))),t*1.7+n]);return}ma(i,En,"sakura",0,a,[t,e,n],s*.88,Math.floor(100*r()));for(let o=1;o<253;o++)r()}function t7(i,t,e,n,s){for(let r of[-1,1]){let a=t+r*9*s;i.part("cylinder","#c83224",a,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function e7(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),l=e+a*s*11;i.part("box","#ffdfaa",t,l+4*s,n,o*1.45,s*10,o*1.45);for(let c of[-1,1])for(let h=-2;h<=2;h++)i.part("box","#8d2323",t+h*o*.34,l+4*s,n+c*o*.73,s,10*s,s),i.part("box","#772536",t+c*o*.73,l+4*s,n+h*o*.34,s,10*s,s),h<2&&i.part("box","#ffa53a",t+(h+.5)*o*.34,l+4*s,n+c*o*.74,o*.21,s*4,s);for(let c of[-1,1]){i.part("box","#aa2c23",t,l+8*s,n+c*o*.84,2*o,1.3*s,s);for(let h of[-1,1])i.bar("#205169",[t+c*o*.72,l+10*s,n+h*o*.72],[t+c*o*1.05,l+13*s,n+h*o*1.05],s*.95)}i.part("roof","#193951",t,l+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,l+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function M0(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function op(i,t,e,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let l=o*2.4,c=t+Bt(l)*4*s,h=n+Rt(l)*4*s;i.bar(a,[t,e+(o+1)*s,n],[c,e+(o+3)*s,h],s*.68),i.bar(a,[c,e+(o+3)*s,h],[c,e+(o+7)*s,h],s*.65),i.part("ball","#ffdf98",c,e+(o+7)*s,h,s,s,s)}}function np(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",t+5*s*Bt(a),e+16.6*s,n+5*s*Rt(a),1.2*s,s,1.2*s)}function n7(i,t,e,n,s,r,a){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(ui(i,t,e,n,s,0,2.45,a,!0),i.blocks.push([e,s,26])):e7(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[l,c]of[[8,31],[-6,-6],[0,-41]])t7(i,l,Un(t,l,c),c,1);if(a)for(let l of[-1,1])for(let c=0;c<8;c++){let h=49-c*12,f=8*Rt(.04*h)+l*(10+r()*3),u=Un(t,f,h);i.part("box","#654353",f,u+2,h,.75,6,.75),i.part("box","#ffad46",f,u+5,h,1.7,2,1.7),i.part("roof","#224055",f,u+6.6,h,2.1,1.4,2.1),c%3===0&&K8(i,f+17*l,u,h,1.12,r,!0)}}else if(o==="sky"){ui(i,t,e,n,s,0,1.55,a,!0),i.blocks.push([e,s,17]);for(let l=0;l<16;l++){let c=l*qn/16,h=e+Bt(c)*29,f=s+Rt(c)*29,u=l%4?24:37;i.part("cylinder","#fff1cb",h,n+u/2-4,f,2.6,u+8,2.6),i.part("cylinder","#d79842",h,n+u,f,3.4,3,3.4),i.part("cone","#158b9b",h,n+u+8,f,4,15,4)}for(let l=0;l<50;l++){let[c,h]=t.points[l*2];i.part("round","#fff7ed",c*.74,279,h*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){np(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let l=0;l<6;l++)np(i,e+Bt(l)*40,n,s+Rt(l)*40,1.7+r(),r)}else if(o==="coral"){for(let l=0;l<8;l++){let c=l*qn/8,h=e+Bt(c)*32,f=s+Rt(c)*32;op(i,h,n,f,2.1,r),i.part("cylinder","#e6c087",h,n+8,f,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let l=0;l<13;l++){let c=e+Rt(l*2.4)*l*4,h=s+Bt(l*2.4)*l*4,f=100-l*6;M0(i,c,n-3,h,f,l%2?"#69bbda":"#9473da"),i.blocks.push([c,h,f*.18])}else return!1;return!0}var kr=Ea.clone();kr.onBeforeCompile=i=>{i.uniforms.breeze=Ta,i.uniforms.washMap=Aa,i.uniforms.guard=wa,i.uniforms.focus=xc,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};fe&&(kr.onBeforeCompile=Sa.greens());var Lr=kr.clone();fe&&(Lr.onBeforeCompile=Sa.greens(!0),Lr.customProgramCacheKey=()=>"photo-sprigs",Lr.map=B2,Lr.alphaTest=.42);var d1=i=>i.cold||["snow","crystal"].includes(i.type)||i.biome==="snow"||i.biome==="crystal",A0=i=>!d1(i)&&(i.dry||["cactus","desert","ridge","volcano"].includes(i.type)||["cactus","desert","mesa","savanna"].includes(i.biome)),gc=fe?Lr.clone():null;fe&&(gc.alphaTest=0,gc.onBeforeCompile=Lr.onBeforeCompile,gc.customProgramCacheKey=()=>"solid-plant");var i7=[.62,.58,.2],s7=[.36,.6,.56];function r7(i,t,e,n=!1){let s=t*77+i.length*13+5;if(["palm","desert","canal"].includes(i))return e1("palm",s,e,t);if(["bamboo","spore","cactus"].includes(i))return e1(i,s,e,t);if(i==="sakura")return pi("blossom",s,e,{size:.86,tint:["#ffffff","#fff4f6","#ffd9e0"][t%3]});if(i==="pine"||i==="snow"||i==="tundra")return pi("pine",s,e,{size:i==="snow"?.8:.9,snow:i==="snow"||n,tint:["#d8e4d0","#e6efdc","#c9dcd6","#f0e2c4","#cfe0d2"][t]});if(i==="cypress")return pi("column",s,e,{size:.86,tint:"#a9bb9a"});if(i==="savanna")return pi("spread",s,e,{size:.92,tint:i7,dye:!0,flat:.36});if(i==="marsh")return pi("spread",s,e,{size:.72,marsh:!0,tint:"#b9cbb0"});if(i==="cloudwood")return pi("oak",s,e,{size:1.28,tint:"#b4cdb0"});if(i==="sky")return pi("ash",s,e,{size:.9,tint:"#d5f0dc"});if(["town","forest"].includes(i)){let r=i==="forest"?1.32:.88;return pi(t===2?"aspen":t%2?"ash":"oak",s,e,{size:r,tint:["#dfe9cf","#e2efd2","#ffffff","#f2f5d6","#cfe3d4"][t]})}return null}function ap(i,t,e){let n=new Map;for(let s of t.photo||[])n.has(s[0])||n.set(s[0],[]),n.get(s[0]).push(s);for(let[s,r]of n){let a="planted:"+s+e;Ir.has(a)||Ir.set(a,s==="coconut"?e1("palm",34,e):s==="rush"?a1(rand(552),{habitat:"bog",tall:1.08}):s==="dune"?a1(rand(231),{habitat:"meadow",dye:!0,tint:[.78,.66,.32],tall:.82}):s.startsWith("clump:")?V2(s.slice(6),e,r[0][6]):pi(s,21,e,{tint:"#fff2f5"}));let o=new Wa(Ir.get(a),s==="coconut"?gc:Lr,r.length);r.forEach(([,l,c,h,f,u],d)=>{Dn.position.set(l,c,h),Dn.rotation.set(0,u,0),Array.isArray(f)?Dn.scale.set(...f):Dn.scale.setScalar(f),Dn.updateMatrix(),o.setMatrixAt(d,Dn.matrix)}),o.instanceColor=new Jr(new Float32Array(r.length*3),3),o.castShadow=o.receiveShadow=e,i.add(o)}}function o7(i,t){let e=d1(i),n=A0(i),s=i.biome==="prairie",r=i.biome==="marsh",a=e?"frost":n?"scrub":s?"meadow":r?"bog":["palm","coral","canal"].includes(i.biome)?"palm":t===1?"fern":"bush",o=n||e||t===2?null:i.type==="sakura"?"#ffd4da":["#f0c65c","#fff6da","#e78560","#b68ce4","#eed382"][i.style];return a1(rand(571+i.style+t*701),{habitat:t?a:"",flower:o,dye:e||n||s,tint:e?[.66,.62,.52]:n||s?[.8,.58,.24]:r?"#c5d3a0":"#e9f2c4",tall:s?1.34:e?.68:n?.88:.96})}var Ir=new Map;function a7(i,t,e,n,s,r,a,o,l,c,h=!1){ma(i,En,h?"sakura":"forest",0,!0,[e,n,s],r/12,Math.floor(l*51),t,!0)}function c7(i,t,e,n,s=0){let r=new si,a=i==="spore",o=i==="volcano"||i==="ridge";if(i==="tundra"||i==="mesa"){let l=i==="tundra";for(let c=0;c<4;c++){let h=(l?4:18)*(1-c*.19);r.part("cliff",l?"#71b4db":"#b74629",c*2,h*.39,Rt(c)*3,3,h,3,c),r.part("cliff",l?"#effbff":"#f78d51",c*2,h*.89,Rt(c)*3,2.56,h*.18,2.6,c)}}else if(i==="prairie")for(let l=0;l<9;l++){let c=Bt(l*2.4)*2,h=Rt(l*2.4)*2,f=1+e()*3;r.tri([c-.25,-1,h],[c+.25,-1,h+.3],[c+1,f,h],"#bb8c29"),r.part("ball","#ffda78",c+1,f,h,.25,.96,.29)}else if(o){let l=i==="volcano"?"#47324b":"#9c392d";if(r.part("cliff",l,0,3,0,6,14,5,.6),r.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let c=0;c<6;c++)r.part("ball","#562738",Bt(c)*5,1,Rt(c)*5,2,4*e(),3)}else if(i==="crystal"){if(M0(r,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let l=0;l<5;l++)M0(r,Bt(l)*4,-2,Rt(l)*4,7+e()*9,l%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(r.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let l of[-1,1])r.bar("#379851",[0,4+l,0],[4*l,6+l,0],1),r.bar("#61b356",[4*l,6+l,0],[4*l,11+l,0],1),r.part("round","#fd5866",4*l,11+l,0,1.1,.92,1.25)}else if(i==="coral"&&n)op(r,0,0,0,1.5,e);else if(a){let l=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(r.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),r.part(n?"round":"ball",l,0,14,0,8,4.9,8),n){r.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let c=0;c<16;c++){let h=c*2.4,f=2+e()*5;r.part("ball","#ffedc3",Bt(h)*f,14+4.85*w0(1-f*f/64),Rt(h)*f,1,.45,1)}}}else ma(r,En,i,t,n,[0,0,0],1,s);return r.finish(kr).geometry}function l7(i,t){let e=new si,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let c=t()*6-3,h=t()*6-3,f=.32+t()*.84;e.tri([c-.17,-.4,h],[c+.21,-.32,h+.08],[c+.42,f,h+.24],l%4?a:o)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let c=0;c<3;c++){let h=c*.66,f=1.32-t()*.64,u=Rt(c);for(let d=0;d<5;d++){let p=d*qn/5;e.tri([h,f,u],[h+Bt(p)*.48,f+.35,u+Rt(p)*.48],[h+Bt(p+1)*.5,f+.22,u+Rt(p+1)*.5],c===0?"#fffbe1":l)}e.tri([h-.12,f+.12,u],[h+.17,f+.12,u+.08],[h,f+.37,u+.14],"#ffd749")}}for(let l=0;l<5;l++){let c=t()*6-3,h=t()*6-3,f=t()*qn,u=.13+t()*.32;if(l<2||r||s)e.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",c,.04,h,u,u*.61,u*.81,f);else{let d=Bt(f)*u,p=Rt(f)*u,g=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([c-d,.06,h-p],[c+p*.5,.12,h-d*.5],[c+d,.06,h+p],g),e.tri([c-d,.06,h-p],[c-p*.5,.07,h+d*.5],[c+d,.06,h+p],g)}}return e.finish(kr).geometry}function f7(i,t){let e=new si;return ma(e,En,i,0,t),e.finish(kr).geometry}function ip(i,t,e,n){let s=n===3,r=s?48:144,a=fe&&s?[]:null,o=a?Math.floor(rand(1441+t*47131+e*7919+i.id*941)()*3):0,l=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),c=[],h=[],f=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),u=s?f||i.type==="snow"?33:115:f?7:i.type==="forest"?30:16;for(let y=0;y<u;y++){let M=(t+l())*r,S=(e+l())*r,w=.65+l()*.86,E=l()*qn,P=Rt(M*.015+i.id)*Bt(S*.012)+.41*Rt(S*.027+M*.023);if(P<-.53||coastDistance(i,M,S)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&ne(M)>26&&ne(M)<171&&ne(S)<181||roadDistance(i,M,S)<(s?5.5:15)||i.districts.some(D=>{let V=M-D.x,N=S-D.z;if(D.kind==="ward")return ne(V*D.dz-N*D.dx)<40&&ne(V*D.dx+N*D.dz)<D.end/2+23;if(!s&&D.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&ne(M)<183&&ne(S)<189)return!0;if(D.kind==="capital")return ne(V)<212&&ne(N)<212||ne(V)<46&&N>0&&N<320;if(D.kind==="town"||D.kind==="port"){let k=D.kind==="town"?148:122;if(ne(V)<k&&ne(N)<70||ne(N)<k&&ne(V)<70)return!0}return["port","manor","farm"].includes(D.kind)?ne(V)<94&&ne(N)<106:s?D.kind==="town"&&ne(V)<69&&ne(N)<69:V*V+N*N<(D.kind==="town"?100:120)**2||ne(V)<34&&N>0&&N<211}))continue;let T=n===0?E0(i,M,S,coastDistance(i,M,S)):Un(i,M,S,a);Dn.position.set(M,T,S),Dn.rotation.set(0,E,0);let L=w*(s?.91:1.02+.42*P);Dn.scale.set(L,L*(s?1:1.1+.25*Rt(M)),L);let I=$i(i,M,S);if(h.push(I.dark,I.magic,I.play),Dn.scale.y*=1+.32*I.magic+.29*I.dark,Dn.updateMatrix(),a){let D=Dn.matrix.elements;D[1]=D[0]*a[0]+D[2]*a[1],D[9]=D[8]*a[0]+D[10]*a[1]}c.push(...Dn.matrix.elements)}if(!c.length)return null;let d=$i(i,(t+.5)*r,(e+.5)*r),p=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<d.power*.78,g=d.play>.48?"candy":d.dark>.39?"thorn":"gem",_=fe&&d1(i),m=fe&&A0(i),A=fe||s||p||!["forest","town","sakura","sky","savanna","marsh","cloudwood"].includes(i.biome)?0:Math.abs(t*7+e*11+i.id)%3,v=a?i.biome+":"+i.style+":under"+o+":"+_+":"+m:p?g+n+(_?"ice":m?"dry":""):i.biome+":"+i.style+":"+n+":"+A+(_?"ice":m?"dry":"");if(fe&&!Ir.has(v)){let y=n===2,M=p&&_&&g!=="thorn"?pi("pine",61,y,{size:.86,snow:!0,tint:"#c9dcd8"}):p?g==="thorn"?pi("bare",91,y,{size:.95}):g==="candy"?pi("blossom",37,y,{size:1.05}):m?pi("spread",53,y,{size:.8,tint:[.5,.56,.36],dye:!0,flat:.42}):pi("ash",53,y,{size:.95,tint:s7,dye:!0}):s?o7(i,o):r7(i.biome,i.style,y,_);M&&Ir.set(v,M)}Ir.has(v)||Ir.set(v,p?f7(g,n===2):s?l7(i,rand(571)):c7(i.biome,i.style,rand(159+i.style),n===2,A));let x=Ir.get(v),b=new Wa(x,x.userData.solidPlant?gc:x.userData.photo?Lr:x.attributes.uv?h0(kr):kr,c.length/16);return b.instanceMatrix.array.set(c),b.instanceColor=new Jr(new Float32Array(h),3),b.castShadow=n===2,b.receiveShadow=n>=2,b}function h7(i){let t=[],e=new si,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let h=0;h<l;h++){let f=h*2.4+i.id*.37,u=.21+n()*.61,d=Bt(f)*i.w*u,p=Rt(f)*i.h*u;h||(d=-Pi(451,i.w*.23),p=-Pi(874,i.h*.31));let g=coastDistance(i,d,p);if(g<270||i.sites.some(P=>Is(d-P.x,p-P.z)<450)||roadDistance(i,d,p)<360)continue;let _=Pi(g*.95,(h?185+n()*416:526)*(i.relief==="dunes"?.48:1)),m=i.type==="volcano"&&h%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(h+i.id)%5],A=s||i.biome==="tundra"||m==="horn"&&_>470&&i.relief==="cordillera",v=Pi(roadDistance(i,d,p)*.74,g*.72,...i.sites.map(P=>(Is(d-P.x,p-P.z)-(P.kind==="capital"?275:165))*.72),_*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[m]),x=n()*qn,b=n()*.44-.22,y=n()*qn,M=Un(i,d,p)+_*.9,S={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[m],w=[],E=18;t.push([d,p,v*(m==="spine"?.36:.68)+2]);for(let P=0;P<S.length;P++){let F=[],T=[0,.15,.36,.56,.75,.9,.97,1][P];for(let L=0;L<E;L++){let I=L*qn/E,D=.14*Rt(5*I+x+T)+.095*Bt(8*I-2*T)+.11*Rt(3*I+x),V=S[P]*(.94+D+.05*n()),N=v*(V*Bt(I)+T*b),k=v*V*Rt(I)*(m==="spine"?.5:.87),C=d+N*Bt(y)-k*Rt(y),O=p+k*Bt(y)+N*Rt(y),z=M-_*(1-T)*.93;P?P<7&&(z+=_*((n()-.5)*.072+.09*D+.038*Rt(4*I+x))):z=Math.min(z,Un(i,C,O))-32,m==="caldera"&&P>5&&(z-=_*(P===6?.17:.26)),F.push([C,z,O])}if(P===1)for(let[L,,I]of F)t.push([d+.89*(L-d),p+.89*(I-p),v*.25+2]);w.push(F)}for(let P=1;P<w.length;P++)for(let F=0;F<E;F++){let T=(F+1)%E,L=w[P-1][F],I=w[P-1][T],D=w[P][T],V=w[P][F],N=P/7,k=.5+.5*Bt(5*F+x),C=En(r).clone().lerp(En(a),.24+.46*N+.25*k);m==="mesa"&&C.multiplyScalar(P%2?.97:.71),A?C.lerp(En("#f1f9ff"),he((N-.53+.23*Bt(3*F+x))*3.8)):m==="caldera"&&P>5?C.lerp(En("#ff6225"),P===7?.94:.35):m!=="horn"&&m!=="spine"&&C.lerp(En(o),he((N-.72)*3.9)*.84),e.tri(L,V,I,C),P<7&&e.tri(I,V,D,C)}}if(!e.p.length)return null;let c=e.finish(S0);return c.userData.blocks=t,c.castShadow=!1,c}function b0(i,t,e,n,s){let[r,a,o]=s.alien?["#323349","#424659","#93724b"]:[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,c=l?52:26,h=130/c,f=l?2:s.paving===0?1:6,u=12/f;for(let d=0;d<2;d++){let p=(g,_)=>{let m=t+(d?g:_),A=e+(d?_:g);return[m,n(m,A)+.105,A]};for(let g=-c/2;g<c/2;g++){let _=g*h;if(!(d&&ne(_+h/2)<5))for(let m=0;m<f;m++){let A=m*u-6,v=f>2&&(m===0||m===f-1)?o:(m+g)%3?r:a,x=_+h-(l?.15:.04),b=p(_,A),y=p(x,A),M=p(x,A+u-.04),S=p(_,A+u-.04);i.tri(b,y,M,v),i.tri(M,S,b,v)}}}}function u7(i,t,e,n){let s=new si,r=rand(i.id*7919+e*3517+6931),a=(l,c)=>Un(i,l,c);if(s.blocks=[],t.kind==="center"){let l=i.id?0:-24,c=i.id?0:-74,h=a(l,c);if(i.alien?x2(s,i,l,h,c):n7(s,i,l,h,c,r,n)||Q8(s,i,l,h,c,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(ui(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let f=i.type==="sakura"?2:3;for(let u of[-1,1])for(let d=0;d<f;d++){let p=u*(87+(i.type==="canal"?24:0)),g=(d-1)*119;coastDistance(i,p,g)<134||(l1(s,i,p,g,a,rand(32191+i.id*179+d*691+u),n),n&&b0(s,p,g,a,i))}}if(i.type==="sakura"&&n)for(let f=0;f<2;f++){let u=37-36*f;for(let d=-10;d<10;d++){let p=d*2,g=h+22+.032*p*p;if(s.bar("#623944",[p,g,u],[p+2,h+22+.032*(p+2)**2,u],.083),d%2===0){s.part("round",d%4?"#f73929":"#ff9d30",p,g-1.3,u,.8,1.17,.8);for(let _ of[-1,1])s.part("cylinder","#722934",p,g-1.3+_,u,.45,.33,.45);s.part("cone","#ffc960",p,g-2.86,u,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?$2(s,i,t,a,r,n,l1,b0):t.kind==="ward"?K2(s,i,t,a,n):t.kind==="town"?(l1(s,i,t.x,t.z,a,r,n),n&&b0(s,t.x,t.z,a,i)):tp(s,i,t.x,t.z,a,r,n,t.kind);let o=s.finish(Dr);if(o.userData.blocks=s.blocks,fe&&ap(o,s,n),t.kind==="port"){o.userData.fleet=[];for(let l of[-1,1]){let c=new si;if(!b2(c,i,t,l))continue;let h=c.finish(Dr);h.castShadow=n,o.add(h),o.userData.fleet.push(h)}}if(s.rotor){let l=s.rotor.finish(Dr);l.position.set(t.x,a(t.x,t.z)+62,t.z+24),l.castShadow=n,o.add(l),o.userData.rotor=l}return o.castShadow=o.receiveShadow=n,o}function d7(i,t,e){let n=new si,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let c=0;c<96;c++){let h=(t+s())*144,f=(e+s())*144,u=coastDistance(i,h,f);if(u<1||u>68||i.port&&ne(h-i.port.x)<26&&ne(f-i.port.shore)<130||roadDistance(i,h,f)<14)continue;let d=Un(i,h,f),p=$i(i,h,f),g=Rt(h*.044+i.id)+Bt(f*.059);if(g>.73||r&&s()<.37){let _=.45+s()*1.34;for(let m=0;m<5;m++){let A=h+Rt(m*2.4)*m*_,v=f+Bt(m*2.4)*m*_,x=Un(i,A,v),b=(2.1-.39*m)*_;n.part("ball",m%2?"#807976":o,A,x-.16,v,b,.58*b,.74*b,m),r&&n.part("ball","#e5faff",A,x+.19*b,v,b*.95,.46*b,.72*b,m)}}else if(u>27&&!r&&!a){if(u>42&&s()<.15&&["palm","coral"].includes(i.biome))if(fe){(n.photo??=[]).push(["coconut",h,d,f,.56,g*4]);for(let m=0;m<10;m++)s()}else $8(n,h,d,f,.72,s);fe&&(n.photo??=[]).push([i.wet?"rush":"dune",h,d,f,.82+g*.09,h+f]);let _=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let m=0;m<22;m++){let A=m*2.4,v=h+2.8*Rt(A)*s(),x=f+2.8*Bt(A)*s(),b=d+1+s()*2.2;fe||n.tri([v-.26,d-.52,x],[v+.21,d-.5,x+.15],[v+2*Rt(A),b,x+Bt(A)],m%4?_:"#ead88b")}if(p.magic>.38)for(let m=0;m<3;m++)n.part("ball",p.glow,h+Rt(m*3)*2,d+2.16,f+Bt(m*3)*2,.46,.44,.42)}else if(u>10&&!r&&s()<.16)n.bar("#9a7550",[h-3,d+.04,f-1],[h+3,d+.19,f+1],.43),n.bar("#bb9465",[h,d+.21,f],[h-1,d+.54,f+2],.25);else if(u<26&&!r){let _=s()<.5?"#ff8958":"#ffd8bd";for(let m=0;m<5;m++){let A=m*qn/5;n.tri([h-.19*Bt(A),d+.1,f+.19*Rt(A)],[h+.19*Bt(A),d+.12,f-.19*Rt(A)],[h+Rt(A)*.85,d+.11,f+Bt(A)*.85],_)}n.part("ball",_,h,d+.09,f,.33,.18,.33)}}if(!n.p.length&&!n.photo)return null;let l=n.finish(Dr);return fe&&ap(l,n,!1),l.castShadow=!1,l}function p7(i,t){let e=new Map,n=-1e6,s=0;function r(o){o&&(i.remove(o),o.isInstancedMesh?o.dispose():o.traverse(l=>{l.material.userData.routes&&(l.material.userData.routes.dispose(),l.material.dispose()),l.isInstancedMesh?l.dispose():l.geometry.dispose()}))}function a(o,l,c=!1){if(!(!c&&Is(n-o,s-l)<20)){n=o,s=l;for(let h of worlds){let m=function(y,M){if(!g.has(y)){let S=M();g.set(y,S),S&&(S.position.set(h.x,0,h.y),i.add(S))}return _.add(y),g.get(y)},v=function(y,M,S){let w=Math.floor((f-M)/y),E=Math.floor((f+M)/y),P=Math.floor((u-M)/y),F=Math.floor((u+M)/y);for(let T=w;T<=E;T++)for(let L=P;L<=F;L++){let I=(T+.5)*y,D=(L+.5)*y,V=Is(I-f,D-u);V>M||ne(I)>1.25*h.w+y||ne(D)>1.25*h.h+y||S(T,L,V)}},f=o-h.x,u=l-h.y,d=e.get(h);if(ne(f)>1.25*h.w+2900||ne(u)>1.25*h.h+2900){if(d){for(let y of d.parts.values())r(y);e.delete(h)}continue}planRoads(h);let p=d||{parts:new Map,blocks:[]},g=p.parts,_=new Set;p.rotors=[],p.fleet=[],p.blocks=[],e.set(h,p);let A=m("p",()=>h7(h));if(A)for(let y of A.userData.blocks)ne(f-y[0])<510&&ne(u-y[1])<510&&p.blocks.push(y);for(let y=0;y<h.districts.length;y++){let M=h.districts[y],S=Is(f-M.x,u-M.z);if(S>(M.kind==="ward"?1320:2300))continue;let w=S<(M.kind==="capital"?525:390),E=m("s"+y+":"+w,()=>u7(h,M,y,w));w&&p.blocks.push(...E.userData.blocks),E.userData.fleet&&p.fleet.push(...E.userData.fleet),E.userData.rotor&&p.rotors.push(E.userData.rotor)}v(h1,2620,(y,M,S)=>{let w=S<645;m("g"+y+":"+M+":"+w,()=>J8(h,y,M,w))});let x=t.mode==="lite",b=t.mode==="ultra";v(144,x?650:b?1030:870,(y,M,S)=>{let w=S<(x?105:b?225:160)?2:0;m("t"+y+":"+M+":"+w,()=>ip(h,y,M,w))}),ne(coastDistance(h,f,u))<510&&v(144,335,(y,M)=>m("beach"+y+":"+M,()=>d7(h,y,M))),v(48,x?74:b?142:113,(y,M)=>m("f"+y+":"+M,()=>ip(h,y,M,3)));for(let[y,M]of g)_.has(y)||(r(M),g.delete(y))}}}return{nearby:e,stream:a}}var m7=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function g7(i){let t=new jt,e=[],n=new Ri;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let x of[-1,1]){n.part("round","#10263d",x*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",x*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[x*2,0,-5],[x*4,2,-10],.57);let b=new Ri;b.tri([0,0,-6],[17*x,.4,1],[0,0,6],"#25a8b7"),b.tri([0,0,-6],[17*x,.4,1],[13*x,.5,-3],"#ffb23e"),b.tri([0,0,6],[17*x,.4,1],[7*x,.2,6],"#154771");for(let M=0;M<5;M++)b.part("ball","#ffe69e",(3+2*M)*x,.11*M,-2+.5*M,.63,.26,1.2);let y=b.finish();y.position.x=1.4*x,t.add(y),e.push(y)}t.add(n.finish()),i.add(t);let s=new jt,r=new Ri,a=new Ri;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let x of[-1,1])for(let b of[-1,1])r.part("cliff","#318579",4*x,3,2.35*b,1.63,8,1.54);for(let x=0;x<8;x++)r.part("ball","#47a085",6+x*1.85,7-x*.45,0,3,3-x*.32,3-x*.32),r.part("cone","#ff945f",x*2,12-x*.85,0,1.6-x*.14,4-x*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let x of[-1,1])a.part("round","#173345",-6.7,15.7,x*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,x*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,x],[-3,20,3*x],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let l=rp.clone();for(let x of[s,t])x.traverse(b=>{b.isMesh&&(b.material=l)});let c=rand(4841),h=430,f=new Pe,u=new sn(new Float32Array(3*h),3),d=Array.from({length:h},()=>[c()*86,c()*48,c()*86]);f.setAttribute("position",u);let p=new $r(f,new xr({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));p.material.onBeforeCompile=x=>{x.fragmentShader=x.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},p.frustumCulled=!1,i.add(p);let g={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},_=(x,b)=>x-b*Math.floor(x/b)-b*.5,m=-9999,A=0,v=!1;return(x,b,y,M,S,w,E)=>{let P=w.power*E;l.color.setRGB(1,1,1).lerp(w.stone,.73*P),l.emissive.copy(w.glow).multiplyScalar(.057*P);let F=b?.type;if(s.visible=["pine","forest","spore","cactus"].includes(F),s.visible){let C=x*.21,O=22+4*Bt(C),z=103+4*Rt(C);s.position.set(b.x+O,Un(b,O,z),b.y+z),s.rotation.y=.28+.15*Rt(C),o.rotation.z=.24+.36*Rt(x*.8),o.rotation.x=.17*Bt(C)}Is(y-m,S-A)>330&&(m=y,A=S,v=!b);let T=x*.19,L=m+Rt(T)*84,I=A-(v?142:34)-Bt(T)*56,D=islandAt(L,I),V=1-he((Is(L-y,I-S)-58)/48),N=v?4+8*Rt(2*T)+V*(M+52):M+55+13*Rt(T);if(t.position.set(L,un(N,D?Un(D,L-D.x,I-D.y)+35:0),I),t.rotation.set(.09*Bt(2*T),-ii/2-T,.17*Rt(T),"YXZ"),e[0].rotation.z=Rt(x*2)*.39,e[1].rotation.z=-e[0].rotation.z,p.visible=!!g[F]||P>.015,!p.visible)return;p.material.opacity=g[F]?.84:P*.83,p.material.size=.33+.24*w.magic*E,p.material.color.setHex(g[F]||16772524).lerp(w.glow,P);let k=["snow","sakura","sky","crystal"].includes(F);for(let C=0;C<h;C++){let[O,z,U]=d[C],R=1.2+P*3.4;u.setXYZ(C,y+_(O-y+Rt(x+C)*R+x*2,86),M+14+_(z-M+x*(k?-3:2)+P*Rt(x*.81+C)*3,48),S+_(U-S+Bt(x+C)*R,86))}u.needsUpdate=!0}}var u1=`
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
`,x7=u1+`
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
}`,sp=fe?{sky:N2(u1),sea:z2(u1)}:null,v7=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,y7=u1+`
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
}`,mc={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function b7(i){let t=new Pe,e=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,l=n()*75,c=n()*120;e.push(o,l,c,o,l,c)}t.setAttribute("position",new Qt(e,3));let s={clock:{value:0},force:{value:0}},r=new ul(t,new zn({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let t=new Ho({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=fe?ph:gl;let e=new Ss,n=new Zn(61,1,.34,6500);e.fog=new cl(13494772,57e-5);let s=new Yo(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new qo(16776703,10205642,1.85),a=new jo(16762497,0,47,1.5);e.add(s,s.target,r,a);let o={value:0},l={value:0},c=g7(e),h={value:0},f=(fe?m2:D2)(t,e,n,o,l,h),u=Ps(fe?12833757:13494772),d=Ps(fe?14722434:16755322),p=Ps(fe?2503247:3690377),g=new Et,_=Ps(16772816),m=Ps(9555967),A=Ps(16750417),v=b7(e),x={grain:Aa,surfaces:t0,reliefs:e0,cloudRoll:U2(rand(819)),solar:{value:Ur()},luna:{value:Ur()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:Ps(16777215)},t:{value:0},dusk:o,night:l,horizonTint:{value:Ps(16777215)},zenith:{value:Ps(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:mc.clear[4]}},b=new le(new dl(5260,42,24),new zn({side:Jn,vertexShader:m7,fragmentShader:fe?sp.sky:x7,uniforms:x,depthWrite:!1})),y=new le(new ws(2,2,96,96),new zn({vertexShader:v7,fragmentShader:fe?sp.sea:y7,uniforms:x}));y.frustumCulled=!1,y.rotation.x=-ii/2,e.add(b,y);let M=rand(905),S=new Pe,w=[];for(let tt=0;tt<120;tt++)w.push((M()<.5?1:-1)*(1+M()*2),M(),M());S.setAttribute("position",new Qt(w,3));let E=new $r(S,new xr({size:.56,color:15466495,transparent:!0,opacity:.82}));E.frustumCulled=!1,e.add(E);let P=S2(Ri,{Group:jt}),F=Jl(si,{Group:jt});e.add(P.group,F),fe&&F.traverse(tt=>{tt.isMesh&&tt.geometry.attributes.mat&&(tt.material=Ea.clone(),tt.material.onBeforeCompile=Sa.built(!0),tt.material.customProgramCacheKey=()=>"real-boat")});let T=new si;for(let tt=0;tt<4;tt++){let it=tt*1.53+.32,ft=Rt(it)*781,Z=Bt(it)*781,q=125+tt*20;T.part("ball","#776355",ft,q,Z,58,32,49),T.part("cylinder","#88bd4a",ft,q+20,Z,44,7,44);for(let at=0;at<7;at++)T.part("round","#fffdfa",ft+Bt(at)*31,q-9,Z+Rt(at)*31,26,12,24),T.part("cone","#317b4c",ft+Bt(at)*26,q+33,Z+Rt(at)*26,8,26,8);T.part("cylinder","#ffdf9d",ft,q+38,Z,10,31,10),T.part("cone","#198287",ft,q+66,Z,13,29,13)}let L=T.finish();e.add(L);let I=new si;for(let tt=0;tt<45;tt++){let it=tt*2.4,ft=69+M()*270,Z=38+M()*117,q=Rt(it)*ft,at=Bt(it)*ft;I.part("round",tt%3?"#ff6b32":"#ffb44e",q,Z,at,1.65,2.7,1.65),I.part("cylinder","#77333d",q,Z-2,at,1.27,.42,1.27),I.part("ball","#fff3ad",q,Z-2.3,at,.74,.85,.74),I.part("box","#e34530",q,Z-3.61,at,.25,2,.13)}let D=I.finish(Dr);D.castShadow=!1,e.add(D);let V=[];for(let tt=0;tt<9;tt++){let it=new jt;for(let ft of[-1,1]){let Z=new si;Z.tri([0,0,0],[ft*2,.5,0],[0,0,1.1],"#fffefa"),Z.tri([ft*2,.5,0],[ft*3.4,.22,.6],[0,0,1.1],"#fffbec"),it.add(Z.finish())}V.push(it),e.add(it)}let N={mode:"balanced"},{nearby:k,stream:C}=p7(e,N),O=A2(e,si,Un),z=G2(e,Ri,Un),U=Y2(e,Ri,Un,worlds,climateAt),R=P2(e,Ri,Un,worlds),H=M2(e,Ri,Un),W=J2(e,Ri,Un),Y=X2(Ri,e,Un,k),J=E2(e,Ri,si,_a,islandAt,P),$=null;function B(tt,it,ft,Z){let q=tt/1e3,at=Play.cave,ht=at.x,dt=at.z,ut=J.below;if(!$){$=e.children.filter(gt=>gt.visible&&!gt.isLight&&gt!==J.group&&gt!==J.points&&gt!==ut.g&&gt!==P.group&&gt!==s.target);for(let gt of $)gt.visible=!1}e.background=ut.color,e.fog.color.copy(ut.color),e.fog.density=.0085,s.intensity=.35,s.color.copy(m),s.position.set(ht+40,90,dt+60),s.target.position.set(ht,0,dt),r.intensity=at.dark?.28:.85,r.color.set(ut.lampc),a.color.set(16767392),a.position.set(ht,6.5,dt),a.intensity=at.dark?70:120,P.group.userData.tick(q,walking,gait),(walking||Play.facing>Play.time)&&(X=ii/2-dir);let _t=jumpHeight();P.group.visible=!Z,F.visible=!1,E.visible=!1,P.group.position.set(ht,_t+(walking?.19*ne(Rt(gait)):0),dt),P.group.rotation.y=X,Play.pose(q,J);let bt=un(.74,Pi(1.3,ft+.45)),At=30/zoom;Z?(n.position.set(ht,5.5+_t,dt),n.lookAt(ht+Rt(it),5.5+_t+Math.tan(.28-ft),dt-Bt(it))):(n.position.set(ht-Rt(it)*At*Bt(bt),3+Rt(bt)*At,dt+Bt(it)*At*Bt(bt)),n.lookAt(ht+Rt(it)*3,2.5,dt-Bt(it)*3)),wa.value.y=-1e4,xc.value.set(ht,3,dt),o.value=0,l.value=.4,Ta.value=q,f()}ot.stage=J,ot.folk=Er;let X=ii,Q=1,j=0,G=0,nt=0;function lt(){let tt=N.mode==="lite",it=N.mode==="ultra",ft=tt?82e4:it?4e6:185e4;Q=Math.min(it?un(1.35,devicePixelRatio||1):devicePixelRatio||1,tt?.87:it?2.35:1.55,w0(ft/(innerWidth*innerHeight))),t.setPixelRatio(Q),t.setSize(globalThis.pirateViewport?.width||innerWidth,globalThis.pirateViewport?.height||innerHeight,!1),n.aspect=(globalThis.pirateViewport?.width||innerWidth)/(globalThis.pirateViewport?.height||innerHeight),n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}lt(),addEventListener("resize",lt);function ot(tt,it,ft,Z,q){let at=typeof Play<"u"&&Play.on;if(at&&Play.cave&&J.below)return B(tt,ft,Z,q);if($){for(let Ce of $)Ce.visible=!0;$=null,e.background=null,a.color.set(16762497)}let ht=player.x,dt=player.y,ut=tt/1e3,_t=_a(it,ht,dt),{weather:bt,strength:At,offshore:gt,coast:pt}=it?{weather:it.weather,strength:1}:climateAt(ht,dt),[Tt,It,Dt,Pt,kt]=mc[bt]||mc.clear,Ft=Pt*At,Wt=bt==="aurora"?At:0,ct=Bt(ut*qn/360),Mt=l.value=he((.08-ct)*2.3),K=o.value=he(1-ne(ct-.08)*2.1),rt=ut*qn/360,mt=x.solar.value.set(.47-.38*Rt(rt),.41*ct+.044,-.88).normalize(),yt=x.luna.value.set(-.36+.4*Rt(rt),-.42*ct+.03,-.9).normalize();s.intensity=(2.32-Mt*1.16)*(1-Ft*.61),s.color.copy(_).lerp(A,K).lerp(m,Mt),r.intensity=1.91-.97*Mt-.31*K,r.color.setHex(16776703).lerp(m,Mt).lerp(En(Tt),At*.25),e.fog.color.copy(u).lerp(En(Tt),At).lerp(d,K*.91).lerp(p,Mt*.94),e.fog.density=mc.clear[4]+(kt-mc.clear[4])*At;let Ct=it||pt,Nt=Ct?$i(Ct,ht-Ct.x,dt-Ct.y):sc,Gt=it?1:1-he(gt/650),Lt=Nt.dark*Gt,qt=Nt.magic*Gt,Xt=Nt.power*Gt;a.position.set(ht,_t+6,dt),a.intensity=(3+41*Mt)*Lt,c(ut,it,ht,_t,dt,Nt,Gt),x.gloom.value=Lt,x.spell.value=qt,x.joy.value=Nt.play*Gt,x.ember.value=Nt.red*Gt,x.realmSky.value.copy(Nt.sky).lerp(En(9413557),fe?.45:0).multiplyScalar(1-.83*Mt).convertLinearToSRGB(),(fe?e.fog.color.lerp(g.copy(Nt.fog).lerp(En(11451590),.5),Xt*.72):e.fog.color.lerp(Nt.fog,Xt*.89)).multiplyScalar(1-Xt*.66*Mt),e.fog.density+=Nt.mist*Gt,s.intensity*=1-.63*Lt+.17*qt,s.color.lerp(Nt.glow,Xt*.31),r.color.lerp(Nt.fog,Xt*.48),r.intensity*=1-.41*Lt+.15*qt,x.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),x.zenith.value.copy(En(It)).multiplyScalar(1-Mt*.92).convertLinearToSRGB(),x.fogfall.value=e.fog.density,x.veil.value=At*Dt,x.storm.value=Ft,x.t.value=ut,x.curtain.value=Wt*(.56+.44*Mt),x.bow.value=(1-Lt)*(bt==="bloom"||bt==="rain"?At:0)*(1-Mt),h.value=Ct?.alien?Gt:0,h.value&&(r2(Ct.alien,Gt,e,r,s,x,Mt),x.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),x.fogfall.value=e.fog.density),v(ut,Ft),C(ht,dt),wa.value.y=-1e4,H(ut,it,ht,dt,N.mode,wa.value),ot.visitor=R.update(ut,it,ht,dt,N.mode),U(ut,it,ht,_t,dt),z(ut,it,ht,dt),ot.action=O(ut,it,ht,dt);for(let Ce of k.values())Ce.fleet.forEach((Ve,xi)=>Ve.position.y=.26*Rt(ut*1.6+xi*2));Y(ut,it,ht,dt,Nt,N.mode),W(ut,it,ht,dt,Mt,dir,gt);for(let Ce of k.values())for(let Ve of Ce.rotors)Ve.rotation.z=ut*.44;y.position.set(ht,0,dt),b.position.set(ht,_t,dt),L.position.set(ht,un(_t+40,it?.type==="sky"?525:154)+Rt(ut*.3)*6,dt),D.visible=!!it&&["spore","sakura","town"].includes(it.type),D.visible&&D.position.set(it.x+Rt(ut*.13)*21,23+Rt(ut*.31)*7,it.y+Bt(ut*.11)*19),L.visible=it?.type==="sky"||bt==="bloom"&&At>.45,s.target.position.set(ht,_t,dt),s.position.copy(mt).lerp(yt,Mt),s.position.y=un(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let Ce=0;Ce<V.length;Ce++){let Ve=V[Ce],xi=ut*.11+Ce*.74;Ve.position.set(ht+Rt(xi)*(90+12*Ce),38+_t+Rt(Ce*5)*12,dt+Bt(xi)*131),Ve.rotation.y=xi,Ve.children[0].rotation.z=Rt(ut*4+Ce)*.4,Ve.children[1].rotation.z=-Ve.children[0].rotation.z}if(Ta.value=ut,P.group.userData.tick(ut,walking,gait),F.userData.tick(ut,walking),(walking||dir===-ii/2||at&&Play.facing>Play.time)&&(X=ii/2-dir),!walking&&P.group.userData.bones){let Ce=un(0,Bt(X+ft));P.group.userData.bones.head.rotation.x-=Ce*Pi(.21,un(0,Z-.11)*.54)}P.group.visible=!!it&&!q,F.visible=!it&&!q;let ue=it&&typeof jumpHeight=="function"?jumpHeight():0;P.group.position.set(ht,_t+ue+(walking?.19*ne(Rt(gait)):0),dt),P.group.rotation.y=X;for(let Ce=0;Ce<2;Ce++){let Ve=walking?Rt(gait+Ce*ii):0;P.legs[Ce].rotation.x=Ve*.69+ue*(Ce?.15:-.2),P.arms[Ce].rotation.x=-Ve*.52-ue*.26}let ri=Rt(ht*.086+dt*.044+ut*1.45)+.57*Bt(ht*.14-dt*.094-ut*1.93);F.position.set(ht,.16+ri*(.26+.23*Ft),dt),F.rotation.set(.03*Rt(ut),X,.055*Rt(1.5*ut),"YXZ");let oi=(it?25:42)/zoom,tr=it?5.5+ue*(q?1:.32):9;if(E.visible=walking&&!it,E.visible){E.position.set(ht,0,dt),E.rotation.y=X;let Ce=S.attributes.position;for(let Ve=0;Ve<120;Ve++){let xi=(w[Ve*3+2]+ut*1.3)%1;Ce.setXYZ(Ve,w[Ve*3]*(1+xi*1.9),.15+w[Ve*3+1]*(1-xi),-3-23*xi)}Ce.needsUpdate=!0}if(at&&Play.pose(ut,J,{fog:e.fog,light:s,ambient:r,lantern:a,boat:F}),q)n.position.set(ht,_t+tr,dt),n.lookAt(ht+Rt(ft),_t+tr+Math.tan(.28-Z),dt-Bt(ft));else{let Ce=ht-Rt(ft)*oi*Bt(Z),Ve=dt+Bt(ft)*oi*Bt(Z),xi=islandAt(Ce,Ve);n.position.set(Ce,un(_t+tr+Rt(Z)*oi,2+_a(xi,Ce,Ve)),Ve),n.lookAt(ht,_t+tr+oi*.173,dt)}at&&Play.shake>0&&(n.position.x+=(Math.random()-.5)*Play.shake,n.position.y+=(Math.random()-.5)*Play.shake),xc.value.set(ht,_t+3,dt),f();let fo=tt-j;j=tt,fo>0&&fo<2e3&&(nt+=fo,++G===25&&(N.mode!=="ultra"&&nt/25>32&&Q>.77&&(Q*=.83,t.setPixelRatio(Q),f()),nt=G=0))}return ot.grade=(tt,it,ft,Z,q)=>Math.abs(_a(tt,it+Z*10,ft+q*10)-_a(tt,it,ft))*.1,ot.landAt=tt=>{let it=islandAt(tt.x,tt.y);if(!it)return;C(tt.x,tt.y,!0);let ft=k.get(it).blocks.slice();if(it.type==="ridge"){for(let[q,at]of k)if(q!==it&&q.type==="ridge")for(let[ht,dt,ut]of at.blocks)ft.push([ht+q.x-it.x,dt+q.y-it.y,ut])}let Z=(q,at)=>!ft.some(([ht,dt,ut])=>(q-it.x-ht)**2+(at-it.y-dt)**2<ut*ut);if(!Z(tt.x,tt.y))for(let q=3;q<un(it.w,it.h);q+=3)for(let at=0;at<36;at++){let ht=tt.x+Rt(at*qn/36)*q,dt=tt.y+Bt(at*qn/36)*q;if(Z(ht,dt)&&islandAt(ht,dt)===it){tt.x=ht,tt.y=dt;return}}},ot.blocked=(tt,it)=>{let ft=islandAt(tt,it),Z=k.get(ft);if(!Z)return!1;function q(at,ht){return ht.blocks.some(([dt,ut,_t])=>{let bt=at.x+dt,At=at.y+ut,gt=(tt-bt)**2+(it-At)**2;return gt<_t*_t&&gt<(player.x-bt)**2+(player.y-At)**2})}if(q(ft,Z))return!0;if(ft.type==="ridge"){for(let[at,ht]of k)if(at!==ft&&at.type==="ridge"&&q(at,ht))return!0}return!1},ot.free=(tt,it)=>{let ft=islandAt(tt,it),Z=k.get(ft);return!!Z&&!Z.blocks.some(([q,at,ht])=>(tt-ft.x-q)**2+(it-ft.y-at)**2<(ht+1.5)**2)},ot.height=(tt,it)=>_a(islandAt(tt,it),tt,it),ot.legend=c1,ot.sightings=U.sites,ot.quality=tt=>{if(!["lite","balanced","ultra"].includes(tt)||tt===N.mode)return;N.mode=tt,nt=G=0,Kh.value=tt==="lite"?0:1;let it=tt==="ultra"?2048:tt==="lite"?512:1024;s.shadow.mapSize.set(it,it),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null),t.shadowMap.enabled=tt!=="lite",lt(),C(player.x,player.y,!0)},ot.operate=O.activate,ot.skySpecies=p0,ot.visitors=R,ot.population=tt=>[_2(tt),c1(tt)].filter(Boolean).join(" \xB7 "),ot.realm=$i,ot.routeNames=f2,ot};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
