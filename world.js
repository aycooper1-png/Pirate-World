/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var yf=0,el=1,bf=2;var co=1,Mf=2,Wn=3,pi=0,De=1,mn=2,ui=0,ts=1,nl=2,il=3,sl=4,Sf=5,Ei=100,wf=101,Tf=102,Ef=103,Af=104,Cf=200,Rf=201,If=202,Pf=203,sa=204,ra=205,Df=206,Lf=207,Uf=208,Nf=209,Ff=210,Of=211,zf=212,kf=213,Bf=214,oa=0,aa=1,ca=2,ss=3,la=4,ha=5,fa=6,ua=7,Mc=0,Vf=1,Hf=2,di=0,Gf=1,Wf=2,Xf=3,qf=4,Yf=5,Zf=6,Jf=7;var uh=300,rs=301,os=302,da=303,pa=304,lo=306,Ii=1e3,Ri=1001,ma=1002,Je=1003,$f=1004;var rr=1005;var sn=1006,To=1007;var qn=1008;var Jn=1009,dh=1010,ph=1011,Vs=1012,Sc=1013,$n=1014,Cn=1015,Zs=1016,wc=1017,Tc=1018,as=1020,mh=35902,gh=1021,xh=1022,gn=1023,_h=1024,vh=1025,es=1026,cs=1027,Ec=1028,Ac=1029,yh=1030,Cc=1031;var Rc=1033,Dr=33776,Lr=33777,Ur=33778,Nr=33779,ga=35840,xa=35841,_a=35842,va=35843,ya=36196,ba=37492,Ma=37496,Sa=37808,wa=37809,Ta=37810,Ea=37811,Aa=37812,Ca=37813,Ra=37814,Ia=37815,Pa=37816,Da=37817,La=37818,Ua=37819,Na=37820,Fa=37821,Fr=36492,Oa=36494,za=36495,bh=36283,ka=36284,Ba=36285,Va=36286;var Or=2300,Ha=2301,Eo=2302,rl=2400,ol=2401,al=2402;var jf=3200,Kf=3201;var Mh=0,Qf=1,fi="",en="srgb",vs="srgb-linear",ho="linear",oe="srgb";var zi=7680;var cl=519,tu=512,eu=513,nu=514,Sh=515,iu=516,su=517,ru=518,ou=519,ll=35044;var hl="300 es",Yn=2e3,zr=2001,mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ao=Math.PI/180,Ga=180/Math.PI;function Js(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function He(i,t,e){return Math.max(t,Math.min(e,i))}function au(i,t){return(i%t+t)%t}function Co(i,t,e){return(1-e)*i+e*t}function Rs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var $t=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,a,o,h,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,l)}set(t,e,n,s,r,a,o,h,l){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=h,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],h=n[6],l=n[1],c=n[4],d=n[7],f=n[2],u=n[5],g=n[8],x=s[0],m=s[3],p=s[6],y=s[1],v=s[4],_=s[7],E=s[2],M=s[5],w=s[8];return r[0]=a*x+o*y+h*E,r[3]=a*m+o*v+h*M,r[6]=a*p+o*_+h*w,r[1]=l*x+c*y+d*E,r[4]=l*m+c*v+d*M,r[7]=l*p+c*_+d*w,r[2]=f*x+u*y+g*E,r[5]=f*m+u*v+g*M,r[8]=f*p+u*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8];return e*a*c-e*o*l-n*r*c+n*o*h+s*r*l-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],d=c*a-o*l,f=o*h-c*r,u=l*r-a*h,g=e*d+n*f+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(s*l-c*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(c*e-s*h)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(n*h-l*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*a+l*o)+a+t,-s*l,s*h,-s*(-l*a+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ro.makeScale(t,e)),this}rotate(t){return this.premultiply(Ro.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ro.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ro=new Zt;function wh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cu(){let i=kr("canvas");return i.style.display="block",i}var fl={};function zs(i){i in fl||(fl[i]=!0,console.warn(i))}function lu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function hu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function fu(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:vs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(i.r=ns(i.r),i.g=ns(i.g),i.b=ns(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===fi?ho:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ns(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ul=[.64,.33,.3,.6,.15,.06],dl=[.2126,.7152,.0722],pl=[.3127,.329],ml=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gl=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[vs]:{primaries:ul,whitePoint:pl,transfer:ho,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:dl,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:ul,whitePoint:pl,transfer:oe,toXYZ:ml,fromXYZ:gl,luminanceCoefficients:dl,outputColorSpaceConfig:{drawingBufferColorSpace:en}}});var ki,Wa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ki===void 0&&(ki=kr("canvas")),ki.width=t.width,ki.height=t.height;let n=ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Zn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},uu=0,Br=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Js(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Io(s[a].image)):r.push(Io(s[a]))}else r=Io(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Io(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var du=0,Ge=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ri,s=Ri,r=sn,a=qn,o=gn,h=Jn,l=i.DEFAULT_ANISOTROPY,c=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Js(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==uh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ii:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ii:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=uh;Ge.DEFAULT_ANISOTROPY=1;var ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,l=h[0],c=h[4],d=h[8],f=h[1],u=h[5],g=h[9],x=h[2],m=h[6],p=h[10];if(Math.abs(c-f)<.01&&Math.abs(d-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(d+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,_=(u+1)/2,E=(p+1)/2,M=(c+f)/4,w=(d+x)/4,A=(g+m)/4;return v>_&&v>E?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=M/n,r=w/n):_>E?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=M/s,r=A/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=w/r,s=A/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(d-x)*(d-x)+(f-c)*(f-c));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(d-x)/y,this.z=(f-c)/y,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Br(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},xn=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Vr=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Rn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let h=n[s+0],l=n[s+1],c=n[s+2],d=n[s+3],f=r[a+0],u=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=h,t[e+1]=l,t[e+2]=c,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=u,t[e+2]=g,t[e+3]=x;return}if(d!==x||h!==f||l!==u||c!==g){let m=1-o,p=h*f+l*u+c*g+d*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),M=Math.atan2(E,p*y);m=Math.sin(m*M)/E,o=Math.sin(o*M)/E}let _=o*y;if(h=h*m+f*_,l=l*m+u*_,c=c*m+g*_,d=d*m+x*_,m===1-o){let E=1/Math.sqrt(h*h+l*l+c*c+d*d);h*=E,l*=E,c*=E,d*=E}}t[e]=h,t[e+1]=l,t[e+2]=c,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],h=n[s+1],l=n[s+2],c=n[s+3],d=r[a],f=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+c*d+h*u-l*f,t[e+1]=h*g+c*f+l*d-o*u,t[e+2]=l*g+c*u+o*f-h*d,t[e+3]=c*g-o*d-h*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,l=o(n/2),c=o(s/2),d=o(r/2),f=h(n/2),u=h(s/2),g=h(r/2);switch(a){case"XYZ":this._x=f*c*d+l*u*g,this._y=l*u*d-f*c*g,this._z=l*c*g+f*u*d,this._w=l*c*d-f*u*g;break;case"YXZ":this._x=f*c*d+l*u*g,this._y=l*u*d-f*c*g,this._z=l*c*g-f*u*d,this._w=l*c*d+f*u*g;break;case"ZXY":this._x=f*c*d-l*u*g,this._y=l*u*d+f*c*g,this._z=l*c*g+f*u*d,this._w=l*c*d-f*u*g;break;case"ZYX":this._x=f*c*d-l*u*g,this._y=l*u*d+f*c*g,this._z=l*c*g-f*u*d,this._w=l*c*d+f*u*g;break;case"YZX":this._x=f*c*d+l*u*g,this._y=l*u*d+f*c*g,this._z=l*c*g-f*u*d,this._w=l*c*d-f*u*g;break;case"XZY":this._x=f*c*d-l*u*g,this._y=l*u*d-f*c*g,this._z=l*c*g+f*u*d,this._w=l*c*d+f*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],h=e[9],l=e[2],c=e[6],d=e[10],f=n+o+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(c-h)*u,this._y=(r-l)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(c-h)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+l)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-l)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(h+c)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+l)/u,this._y=(h+c)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(He(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,h=e._y,l=e._z,c=e._w;return this._x=n*c+a*o+s*l-r*h,this._y=s*c+a*h+r*o-n*l,this._z=r*c+a*l+n*h-s*o,this._w=a*c-n*o-s*h-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let u=1-e;return this._w=u*a+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}let l=Math.sqrt(h),c=Math.atan2(l,o),d=Math.sin((1-e)*c)/l,f=Math.sin(e*c)/l;return this._w=a*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},J=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,h=t.w,l=2*(a*s-o*n),c=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+h*l+a*d-o*c,this.y=n+h*c+o*l-r*d,this.z=s+h*d+r*c-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(He(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Po=new J,xl=new Rn,jn=class{constructor(t=new J(1/0,1/0,1/0),e=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Is),ar.subVectors(this.max,Is),Bi.subVectors(t.a,Is),Vi.subVectors(t.b,Is),Hi.subVectors(t.c,Is),ri.subVectors(Vi,Bi),oi.subVectors(Hi,Vi),vi.subVectors(Bi,Hi);let e=[0,-ri.z,ri.y,0,-oi.z,oi.y,0,-vi.z,vi.y,ri.z,0,-ri.x,oi.z,0,-oi.x,vi.z,0,-vi.x,-ri.y,ri.x,0,-oi.y,oi.x,0,-vi.y,vi.x,0];return!Do(e,Bi,Vi,Hi,ar)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,Bi,Vi,Hi,ar))?!1:(cr.crossVectors(ri,oi),e=[cr.x,cr.y,cr.z],Do(e,Bi,Vi,Hi,ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(kn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},kn=[new J,new J,new J,new J,new J,new J,new J,new J],un=new J,or=new jn,Bi=new J,Vi=new J,Hi=new J,ri=new J,oi=new J,vi=new J,Is=new J,ar=new J,cr=new J,yi=new J;function Do(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yi.fromArray(i,r);let o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),h=t.dot(yi),l=e.dot(yi),c=n.dot(yi);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var pu=new jn,Ps=new J,Lo=new J,Kn=class{constructor(t=new J,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):pu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);let e=Ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(Lo)),this.expandByPoint(Ps.copy(t.center).sub(Lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bn=new J,Uo=new J,lr=new J,ai=new J,No=new J,hr=new J,Fo=new J,Hs=class{constructor(t=new J,e=new J(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Uo.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),ai.copy(this.origin).sub(Uo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lr),o=ai.dot(this.direction),h=-ai.dot(lr),l=ai.lengthSq(),c=Math.abs(1-a*a),d,f,u,g;if(c>0)if(d=a*h-o,f=a*o-h,g=r*c,d>=0)if(f>=-g)if(f<=g){let x=1/c;d*=x,f*=x,u=d*(d+a*f+2*o)+f*(a*d+f+2*h)+l}else f=r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*h)+l;else f=-r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*h)+l;else f<=-g?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-h),r),u=-d*d+f*(f+2*h)+l):f<=g?(d=0,f=Math.min(Math.max(-r,-h),r),u=f*(f+2*h)+l):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-h),r),u=-d*d+f*(f+2*h)+l);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),u=-d*d+f*(f+2*h)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Uo).addScaledVector(lr,f),u}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);let n=Bn.dot(this.direction),s=Bn.dot(Bn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,h,l=1/this.direction.x,c=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,h=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,h=(t.min.z-f.z)*d),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,n,s,r){No.subVectors(e,t),hr.subVectors(n,t),Fo.crossVectors(No,hr);let a=this.direction.dot(Fo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ai.subVectors(this.origin,t);let h=o*this.direction.dot(hr.crossVectors(ai,hr));if(h<0)return null;let l=o*this.direction.dot(No.cross(ai));if(l<0||h+l>a)return null;let c=-o*ai.dot(Fo);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,a,o,h,l,c,d,f,u,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,l,c,d,f,u,g,x,m)}set(t,e,n,s,r,a,o,h,l,c,d,f,u,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=h,p[2]=l,p[6]=c,p[10]=d,p[14]=f,p[3]=u,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Gi.setFromMatrixColumn(t,0).length(),r=1/Gi.setFromMatrixColumn(t,1).length(),a=1/Gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),l=Math.sin(s),c=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*c,u=a*d,g=o*c,x=o*d;e[0]=h*c,e[4]=-h*d,e[8]=l,e[1]=u+g*l,e[5]=f-x*l,e[9]=-o*h,e[2]=x-f*l,e[6]=g+u*l,e[10]=a*h}else if(t.order==="YXZ"){let f=h*c,u=h*d,g=l*c,x=l*d;e[0]=f+x*o,e[4]=g*o-u,e[8]=a*l,e[1]=a*d,e[5]=a*c,e[9]=-o,e[2]=u*o-g,e[6]=x+f*o,e[10]=a*h}else if(t.order==="ZXY"){let f=h*c,u=h*d,g=l*c,x=l*d;e[0]=f-x*o,e[4]=-a*d,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*c,e[9]=x-f*o,e[2]=-a*l,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let f=a*c,u=a*d,g=o*c,x=o*d;e[0]=h*c,e[4]=g*l-u,e[8]=f*l+x,e[1]=h*d,e[5]=x*l+f,e[9]=u*l-g,e[2]=-l,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let f=a*h,u=a*l,g=o*h,x=o*l;e[0]=h*c,e[4]=x-f*d,e[8]=g*d+u,e[1]=d,e[5]=a*c,e[9]=-o*c,e[2]=-l*c,e[6]=u*d+g,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*h,u=a*l,g=o*h,x=o*l;e[0]=h*c,e[4]=-d,e[8]=l*c,e[1]=f*d+x,e[5]=a*c,e[9]=u*d-g,e[2]=g*d-u,e[6]=o*c,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mu,t,gu)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),ci.crossVectors(n,Ye),ci.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),ci.crossVectors(n,Ye)),ci.normalize(),fr.crossVectors(Ye,ci),s[0]=ci.x,s[4]=fr.x,s[8]=Ye.x,s[1]=ci.y,s[5]=fr.y,s[9]=Ye.y,s[2]=ci.z,s[6]=fr.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],h=n[8],l=n[12],c=n[1],d=n[5],f=n[9],u=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],E=n[15],M=s[0],w=s[4],A=s[8],b=s[12],S=s[1],R=s[5],V=s[9],k=s[13],F=s[2],L=s[6],I=s[10],G=s[14],z=s[3],B=s[7],T=s[11],U=s[15];return r[0]=a*M+o*S+h*F+l*z,r[4]=a*w+o*R+h*L+l*B,r[8]=a*A+o*V+h*I+l*T,r[12]=a*b+o*k+h*G+l*U,r[1]=c*M+d*S+f*F+u*z,r[5]=c*w+d*R+f*L+u*B,r[9]=c*A+d*V+f*I+u*T,r[13]=c*b+d*k+f*G+u*U,r[2]=g*M+x*S+m*F+p*z,r[6]=g*w+x*R+m*L+p*B,r[10]=g*A+x*V+m*I+p*T,r[14]=g*b+x*k+m*G+p*U,r[3]=y*M+v*S+_*F+E*z,r[7]=y*w+v*R+_*L+E*B,r[11]=y*A+v*V+_*I+E*T,r[15]=y*b+v*k+_*G+E*U,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],h=t[9],l=t[13],c=t[2],d=t[6],f=t[10],u=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*h*d-s*l*d-r*o*f+n*l*f+s*o*u-n*h*u)+x*(+e*h*u-e*l*f+r*a*f-s*a*u+s*l*c-r*h*c)+m*(+e*l*d-e*o*u-r*a*d+n*a*u+r*o*c-n*l*c)+p*(-s*o*c-e*h*d+e*o*f+s*a*d-n*a*f+n*h*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],l=t[7],c=t[8],d=t[9],f=t[10],u=t[11],g=t[12],x=t[13],m=t[14],p=t[15],y=d*m*l-x*f*l+x*h*u-o*m*u-d*h*p+o*f*p,v=g*f*l-c*m*l-g*h*u+a*m*u+c*h*p-a*f*p,_=c*x*l-g*d*l+g*o*u-a*x*u-c*o*p+a*d*p,E=g*d*h-c*x*h-g*o*f+a*x*f+c*o*m-a*d*m,M=e*y+n*v+s*_+r*E;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/M;return t[0]=y*w,t[1]=(x*f*r-d*m*r-x*s*u+n*m*u+d*s*p-n*f*p)*w,t[2]=(o*m*r-x*h*r+x*s*l-n*m*l-o*s*p+n*h*p)*w,t[3]=(d*h*r-o*f*r-d*s*l+n*f*l+o*s*u-n*h*u)*w,t[4]=v*w,t[5]=(c*m*r-g*f*r+g*s*u-e*m*u-c*s*p+e*f*p)*w,t[6]=(g*h*r-a*m*r-g*s*l+e*m*l+a*s*p-e*h*p)*w,t[7]=(a*f*r-c*h*r+c*s*l-e*f*l-a*s*u+e*h*u)*w,t[8]=_*w,t[9]=(g*d*r-c*x*r-g*n*u+e*x*u+c*n*p-e*d*p)*w,t[10]=(a*x*r-g*o*r+g*n*l-e*x*l-a*n*p+e*o*p)*w,t[11]=(c*o*r-a*d*r-c*n*l+e*d*l+a*n*u-e*o*u)*w,t[12]=E*w,t[13]=(c*x*s-g*d*s+g*n*f-e*x*f-c*n*m+e*d*m)*w,t[14]=(g*o*s-a*x*s-g*n*h+e*x*h+a*n*m-e*o*m)*w,t[15]=(a*d*s-c*o*s+c*n*h-e*d*h-a*n*f+e*o*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,h=t.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-s*h,l*h+s*o,0,l*o+s*h,c*o+n,c*h-s*a,0,l*h-s*o,c*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,l=r+r,c=a+a,d=o+o,f=r*l,u=r*c,g=r*d,x=a*c,m=a*d,p=o*d,y=h*l,v=h*c,_=h*d,E=n.x,M=n.y,w=n.z;return s[0]=(1-(x+p))*E,s[1]=(u+_)*E,s[2]=(g-v)*E,s[3]=0,s[4]=(u-_)*M,s[5]=(1-(f+p))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(g+v)*w,s[9]=(m-y)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Gi.set(s[0],s[1],s[2]).length(),a=Gi.set(s[4],s[5],s[6]).length(),o=Gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);let l=1/r,c=1/a,d=1/o;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=c,dn.elements[5]*=c,dn.elements[6]*=c,dn.elements[8]*=d,dn.elements[9]*=d,dn.elements[10]*=d,e.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Yn){let h=this.elements,l=2*r/(e-t),c=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),u,g;if(o===Yn)u=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===zr)u=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=l,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=u,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Yn){let h=this.elements,l=1/(e-t),c=1/(n-s),d=1/(a-r),f=(e+t)*l,u=(n+s)*c,g,x;if(o===Yn)g=(a+r)*d,x=-2*d;else if(o===zr)g=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=2*l,h[4]=0,h[8]=0,h[12]=-f,h[1]=0,h[5]=2*c,h[9]=0,h[13]=-u,h[2]=0,h[6]=0,h[10]=x,h[14]=-g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Gi=new J,dn=new le,mu=new J(0,0,0),gu=new J(1,1,1),ci=new J,fr=new J,Ye=new J,_l=new le,vl=new Rn,In=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],h=s[1],l=s[5],c=s[9],d=s[2],f=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(He(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-He(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(He(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-He(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(He(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-He(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _l.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_l,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vl.setFromEuler(this),this.setFromQuaternion(vl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},xu=0,yl=new J,Wi=new Rn,Vn=new le,ur=new J,Ds=new J,_u=new J,vu=new Rn,bl=new J(1,0,0),Ml=new J(0,1,0),Sl=new J(0,0,1),wl={type:"added"},yu={type:"removed"},Xi={type:"childadded",child:null},Oo={type:"childremoved",child:null},be=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new J,e=new In,n=new Rn,s=new J(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Zt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(t,e){return Wi.setFromAxisAngle(t,e),this.quaternion.premultiply(Wi),this}rotateX(t){return this.rotateOnAxis(bl,t)}rotateY(t){return this.rotateOnAxis(Ml,t)}rotateZ(t){return this.rotateOnAxis(Sl,t)}translateOnAxis(t,e){return yl.copy(t).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bl,t)}translateY(t){return this.translateOnAxis(Ml,t)}translateZ(t){return this.translateOnAxis(Sl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Vn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ur.copy(t):ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Vn.lookAt(Ds,ur,this.up):Vn.lookAt(ur,Ds,this.up),this.quaternion.setFromRotationMatrix(Vn),s&&(Vn.extractRotation(s.matrixWorld),Wi.setFromRotationMatrix(Vn),this.quaternion.premultiply(Wi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yu),Oo.child=t,this.dispatchEvent(Oo),Oo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Vn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Vn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Vn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wl),Xi.child=t,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,_u),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,vu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let d=h[l];r(t.shapes,d)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(t.materials,this.material[h]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),l=a(t.textures),c=a(t.images),d=a(t.shapes),f=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};be.DEFAULT_UP=new J(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new J,Hn=new J,zo=new J,Gn=new J,qi=new J,Yi=new J,Tl=new J,ko=new J,Bo=new J,Vo=new J,Ho=new ae,Go=new ae,Wo=new ae,Ai=class i{constructor(t=new J,e=new J,n=new J){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),pn.subVectors(t,e),s.cross(pn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){pn.subVectors(s,e),Hn.subVectors(n,e),zo.subVectors(t,e);let a=pn.dot(pn),o=pn.dot(Hn),h=pn.dot(zo),l=Hn.dot(Hn),c=Hn.dot(zo),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(l*h-o*c)*f,g=(a*c-o*h)*f;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,r,a,o,h){return this.getBarycoord(t,e,n,s,Gn)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Gn.x),h.addScaledVector(a,Gn.y),h.addScaledVector(o,Gn.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ho.setScalar(0),Go.setScalar(0),Wo.setScalar(0),Ho.fromBufferAttribute(t,e),Go.fromBufferAttribute(t,n),Wo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ho,r.x),a.addScaledVector(Go,r.y),a.addScaledVector(Wo,r.z),a}static isFrontFacing(t,e,n,s){return pn.subVectors(n,e),Hn.subVectors(t,e),pn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),pn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;qi.subVectors(s,n),Yi.subVectors(r,n),ko.subVectors(t,n);let h=qi.dot(ko),l=Yi.dot(ko);if(h<=0&&l<=0)return e.copy(n);Bo.subVectors(t,s);let c=qi.dot(Bo),d=Yi.dot(Bo);if(c>=0&&d<=c)return e.copy(s);let f=h*d-c*l;if(f<=0&&h>=0&&c<=0)return a=h/(h-c),e.copy(n).addScaledVector(qi,a);Vo.subVectors(t,r);let u=qi.dot(Vo),g=Yi.dot(Vo);if(g>=0&&u<=g)return e.copy(r);let x=u*l-h*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Yi,o);let m=c*g-u*d;if(m<=0&&d-c>=0&&u-g>=0)return Tl.subVectors(r,s),o=(d-c)/(d-c+(u-g)),e.copy(s).addScaledVector(Tl,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(qi,a).addScaledVector(Yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Th={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},li={h:0,s:0,l:0},dr={h:0,s:0,l:0};function Xo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=en){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=au(t,1),e=He(e,0,1),n=He(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Xo(a,r,t+1/3),this.g=Xo(a,r,t),this.b=Xo(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=en){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=en){let n=Th[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ns(t.r),this.g=ns(t.g),this.b=ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=en){return ee.fromWorkingColorSpace(Ie.copy(this),t),Math.round(He(Ie.r*255,0,255))*65536+Math.round(He(Ie.g*255,0,255))*256+Math.round(He(Ie.b*255,0,255))}getHexString(t=en){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ie.copy(this),e);let n=Ie.r,s=Ie.g,r=Ie.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,l,c=(o+a)/2;if(o===a)h=0,l=0;else{let d=a-o;switch(l=c<=.5?d/(a+o):d/(2-a-o),a){case n:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-n)/d+2;break;case r:h=(n-s)/d+4;break}h/=6}return t.h=h,t.s=l,t.l=c,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ie.copy(this),e),t.r=Ie.r,t.g=Ie.g,t.b=Ie.b,t}getStyle(t=en){ee.fromWorkingColorSpace(Ie.copy(this),t);let e=Ie.r,n=Ie.g,s=Ie.b;return t!==en?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(li),this.setHSL(li.h+t,li.s+e,li.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(li),t.getHSL(dr);let n=Co(li.h,dr.h,e),s=Co(li.s,dr.s,e),r=Co(li.l,dr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ie=new zt;zt.NAMES=Th;var bu=0,Qn=class extends mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bu++}),this.uuid=Js(),this.name="",this.blending=ts,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sa,this.blendDst=ra,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zi,this.stencilZFail=zi,this.stencilZPass=zi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sa&&(n.blendSrc=this.blendSrc),this.blendDst!==ra&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ss&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Gr=class extends Qn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new J,pr=new $t,Fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ll,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pr.fromBufferAttribute(this,e),pr.applyMatrix3(t),this.setXY(e,pr.x,pr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ll&&(t.usage=this.usage),t}};var Wr=class extends Fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xr=class extends Fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends Fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mu=0,tn=new le,qo=new be,Zi=new J,Ze=new jn,Ls=new jn,Te=new J,Ee=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=Js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wh(t)?Xr:Wr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return tn.makeRotationFromQuaternion(t),this.applyMatrix4(tn),this}rotateX(t){return tn.makeRotationX(t),this.applyMatrix4(tn),this}rotateY(t){return tn.makeRotationY(t),this.applyMatrix4(tn),this}rotateZ(t){return tn.makeRotationZ(t),this.applyMatrix4(tn),this}translate(t,e,n){return tn.makeTranslation(t,e,n),this.applyMatrix4(tn),this}scale(t,e,n){return tn.makeScale(t,e,n),this.applyMatrix4(tn),this}lookAt(t){return qo.lookAt(t),qo.updateMatrix(),this.applyMatrix4(qo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zi).negate(),this.translate(Zi.x,Zi.y,Zi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ze.setFromBufferAttribute(r),this.morphTargetsRelative?(Te.addVectors(this.boundingBox.min,Ze.min),this.boundingBox.expandByPoint(Te),Te.addVectors(this.boundingBox.max,Ze.max),this.boundingBox.expandByPoint(Te)):(this.boundingBox.expandByPoint(Ze.min),this.boundingBox.expandByPoint(Ze.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(t){let n=this.boundingSphere.center;if(Ze.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(Te.addVectors(Ze.min,Ls.min),Ze.expandByPoint(Te),Te.addVectors(Ze.max,Ls.max),Ze.expandByPoint(Te)):(Ze.expandByPoint(Ls.min),Ze.expandByPoint(Ls.max))}Ze.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Te.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Te));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)Te.fromBufferAttribute(o,l),h&&(Zi.fromBufferAttribute(t,l),Te.add(Zi)),s=Math.max(s,n.distanceToSquared(Te))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Fe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let A=0;A<n.count;A++)o[A]=new J,h[A]=new J;let l=new J,c=new J,d=new J,f=new $t,u=new $t,g=new $t,x=new J,m=new J;function p(A,b,S){l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,b),d.fromBufferAttribute(n,S),f.fromBufferAttribute(r,A),u.fromBufferAttribute(r,b),g.fromBufferAttribute(r,S),c.sub(l),d.sub(l),u.sub(f),g.sub(f);let R=1/(u.x*g.y-g.x*u.y);isFinite(R)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(d,-u.y).multiplyScalar(R),m.copy(d).multiplyScalar(u.x).addScaledVector(c,-g.x).multiplyScalar(R),o[A].add(x),o[b].add(x),o[S].add(x),h[A].add(m),h[b].add(m),h[S].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let A=0,b=y.length;A<b;++A){let S=y[A],R=S.start,V=S.count;for(let k=R,F=R+V;k<F;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let v=new J,_=new J,E=new J,M=new J;function w(A){E.fromBufferAttribute(s,A),M.copy(E);let b=o[A];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),_.crossVectors(M,b);let R=_.dot(h[A])<0?-1:1;a.setXYZW(A,v.x,v.y,v.z,R)}for(let A=0,b=y.length;A<b;++A){let S=y[A],R=S.start,V=S.count;for(let k=R,F=R+V;k<F;k+=3)w(t.getX(k+0)),w(t.getX(k+1)),w(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let s=new J,r=new J,a=new J,o=new J,h=new J,l=new J,c=new J,d=new J;if(t)for(let f=0,u=t.count;f<u;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),o.fromBufferAttribute(n,g),h.fromBufferAttribute(n,x),l.fromBufferAttribute(n,m),o.add(c),h.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,h.x,h.y,h.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),d.subVectors(s,r),c.cross(d),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Te.fromBufferAttribute(t,e),Te.normalize(),t.setXYZ(e,Te.x,Te.y,Te.z)}toNonIndexed(){function t(o,h){let l=o.array,c=o.itemSize,d=o.normalized,f=new l.constructor(h.length*c),u=0,g=0;for(let x=0,m=h.length;x<m;x++){o.isInterleavedBufferAttribute?u=h[x]*o.data.stride+o.offset:u=h[x]*c;for(let p=0;p<c;p++)f[g++]=l[u++]}return new Fe(f,c,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],l=t(h,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let h=[],l=r[o];for(let c=0,d=l.length;c<d;c++){let f=l[c],u=t(f,n);h.push(u)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(t[l]=h[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let l=n[h];t.data.attributes[h]=l.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let d=0,f=l.length;d<f;d++){let u=l[d];c.push(u.toJSON(t.data))}c.length>0&&(s[h]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let c=s[l];this.setAttribute(l,c.clone(e))}let r=t.morphAttributes;for(let l in r){let c=[],d=r[l];for(let f=0,u=d.length;f<u;f++)c.push(d[f].clone(e));this.morphAttributes[l]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,c=a.length;l<c;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},El=new le,bi=new Hs,mr=new Kn,Al=new J,gr=new J,xr=new J,_r=new J,Yo=new J,vr=new J,Cl=new J,yr=new J,ve=class extends be{constructor(t=new Ee,e=new Gr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){vr.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let c=o[h],d=r[h];c!==0&&(Yo.fromBufferAttribute(d,t),a?vr.addScaledVector(Yo,c):vr.addScaledVector(Yo.sub(e),c))}e.add(vr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mr.copy(n.boundingSphere),mr.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(mr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(mr,Al)===null||bi.origin.distanceToSquared(Al)>(t.far-t.near)**2))&&(El.copy(r).invert(),bi.copy(t.ray).applyMatrix4(El),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,l=r.attributes.uv,c=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,E=v;_<E;_+=3){let M=o.getX(_),w=o.getX(_+1),A=o.getX(_+2);s=br(this,p,t,n,l,c,d,M,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let y=o.getX(m),v=o.getX(m+1),_=o.getX(m+2);s=br(this,a,t,n,l,c,d,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],y=Math.max(m.start,u.start),v=Math.min(h.count,Math.min(m.start+m.count,u.start+u.count));for(let _=y,E=v;_<E;_+=3){let M=_,w=_+1,A=_+2;s=br(this,p,t,n,l,c,d,M,w,A),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),x=Math.min(h.count,u.start+u.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;s=br(this,a,t,n,l,c,d,y,v,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Su(i,t,e,n,s,r,a,o){let h;if(t.side===De?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,t.side===pi,o),h===null)return null;yr.copy(o),yr.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(yr);return l<e.near||l>e.far?null:{distance:l,point:yr.clone(),object:i}}function br(i,t,e,n,s,r,a,o,h,l){i.getVertexPosition(o,gr),i.getVertexPosition(h,xr),i.getVertexPosition(l,_r);let c=Su(i,t,e,n,gr,xr,_r,Cl);if(c){let d=new J;Ai.getBarycoord(Cl,gr,xr,_r,d),s&&(c.uv=Ai.getInterpolatedAttribute(s,o,h,l,d,new $t)),r&&(c.uv1=Ai.getInterpolatedAttribute(r,o,h,l,d,new $t)),a&&(c.normal=Ai.getInterpolatedAttribute(a,o,h,l,d,new J),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:h,c:l,normal:new J,materialIndex:0};Ai.getNormal(gr,xr,_r,f.normal),c.face=f,c.barycoord=d}return c}var Pi=class i extends Ee{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],l=[],c=[],d=[],f=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new ce(l,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(d,2));function g(x,m,p,y,v,_,E,M,w,A,b){let S=_/w,R=E/A,V=_/2,k=E/2,F=M/2,L=w+1,I=A+1,G=0,z=0,B=new J;for(let T=0;T<I;T++){let U=T*R-k;for(let N=0;N<L;N++){let X=N*S-V;B[x]=X*y,B[m]=U*v,B[p]=F,l.push(B.x,B.y,B.z),B[x]=0,B[m]=0,B[p]=M>0?1:-1,c.push(B.x,B.y,B.z),d.push(N/w),d.push(1-T/A),G+=1}}for(let T=0;T<A;T++)for(let U=0;U<w;U++){let N=f+U+L*T,X=f+U+L*(T+1),W=f+(U+1)+L*(T+1),q=f+(U+1)+L*T;h.push(N,X,q),h.push(X,W,q),z+=6}o.addGroup(u,z,b),u+=z,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ne(i){let t={};for(let e=0;e<i.length;e++){let n=ls(i[e]);for(let s in n)t[s]=n[s]}return t}function wu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Eh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Tu={clone:ls,merge:Ne},Eu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Le=class extends Qn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Eu,this.fragmentShader=Au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=wu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},hs=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},hi=new J,Rl=new $t,Il=new $t,Pe=class extends hs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ao*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(Ao*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(hi.x,hi.y).multiplyScalar(-t/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hi.x,hi.y).multiplyScalar(-t/hi.z)}getViewSize(t,e){return this.getViewBounds(t,Rl,Il),e.subVectors(Il,Rl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ao*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/l,s*=a.width/h,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ji=-90,$i=1,Ya=class extends be{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pe(Ji,$i,t,e);s.layers=this.layers,this.add(s);let r=new Pe(Ji,$i,t,e);r.layers=this.layers,this.add(r);let a=new Pe(Ji,$i,t,e);a.layers=this.layers,this.add(a);let o=new Pe(Ji,$i,t,e);o.layers=this.layers,this.add(o);let h=new Pe(Ji,$i,t,e);h.layers=this.layers,this.add(h);let l=new Pe(Ji,$i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,h]=e;for(let l of e)this.remove(l);if(t===Yn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,l,c]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,h),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(d,f,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},qr=class extends Ge{constructor(t,e,n,s,r,a,o,h,l,c){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,s,r,a,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Za=class extends xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Pi(5,5,5),r=new Le({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:De,blending:ui});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===qn&&(e.minFilter=sn),new Ya(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Zo=new J,Cu=new J,Ru=new Zt,Xn=class{constructor(t=new J(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Zo.subVectors(n,e).cross(Cu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Zo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ru.getNormalMatrix(t),s=this.coplanarPoint(Zo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new Kn,Mr=new J,Gs=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Yn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],h=s[3],l=s[4],c=s[5],d=s[6],f=s[7],u=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],v=s[14],_=s[15];if(n[0].setComponents(h-r,f-l,m-u,_-p).normalize(),n[1].setComponents(h+r,f+l,m+u,_+p).normalize(),n[2].setComponents(h+a,f+c,m+g,_+y).normalize(),n[3].setComponents(h-a,f-c,m-g,_-y).normalize(),n[4].setComponents(h-o,f-d,m-x,_-v).normalize(),e===Yn)n[5].setComponents(h+o,f+d,m+x,_+v).normalize();else if(e===zr)n[5].setComponents(o,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Mr.x=s.normal.x>0?t.max.x:t.min.x,Mr.y=s.normal.y>0?t.max.y:t.min.y,Mr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ah(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Iu(i){let t=new WeakMap;function e(o,h){let l=o.array,c=o.usage,d=l.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,l,c),o.onUploadCallback();let u;if(l instanceof Float32Array)u=i.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=i.SHORT;else if(l instanceof Uint32Array)u=i.UNSIGNED_INT;else if(l instanceof Int32Array)u=i.INT;else if(l instanceof Int8Array)u=i.BYTE;else if(l instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,h,l){let c=h.array,d=h.updateRanges;if(i.bindBuffer(l,o),d.length===0)i.bufferSubData(l,0,c);else{d.sort((u,g)=>u.start-g.start);let f=0;for(let u=1;u<d.length;u++){let g=d[f],x=d[u];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,d[f]=x)}d.length=f+1;for(let u=0,g=d.length;u<g;u++){let x=d[u];i.bufferSubData(l,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(i.deleteBuffer(h.buffer),t.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,h));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,h),l.version=o.version}}return{get:s,remove:r,update:a}}var gi=class i extends Ee{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),h=Math.floor(s),l=o+1,c=h+1,d=t/o,f=e/h,u=[],g=[],x=[],m=[];for(let p=0;p<c;p++){let y=p*f-a;for(let v=0;v<l;v++){let _=v*d-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/o),m.push(1-p/h)}}for(let p=0;p<h;p++)for(let y=0;y<o;y++){let v=y+l*p,_=y+l*(p+1),E=y+1+l*(p+1),M=y+1+l*p;u.push(v,_,M),u.push(_,E,M)}this.setIndex(u),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Du=`#ifdef USE_ALPHAHASH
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
#endif`,Lu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Uu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Fu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ou=`#ifdef USE_AOMAP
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
#endif`,zu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ku=`#ifdef USE_BATCHING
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
#endif`,Bu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Wu=`#ifdef USE_IRIDESCENCE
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
#endif`,Xu=`#ifdef USE_BUMPMAP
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
#endif`,qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Yu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$u=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ju=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ku=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Qu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,td=`#define PI 3.141592653589793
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
} // validated`,ed=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,nd=`vec3 transformedNormal = objectNormal;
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
#endif`,id=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,od=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",cd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ld=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fd=`#ifdef USE_ENVMAP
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
#endif`,ud=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dd=`#ifdef USE_ENVMAP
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
#endif`,pd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,md=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,xd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_d=`#ifdef USE_GRADIENTMAP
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
}`,vd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Md=`uniform bool receiveShadow;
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
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,wd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ed=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cd=`PhysicalMaterial material;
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
#endif`,Rd=`struct PhysicalMaterial {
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
}`,Id=`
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
#endif`,Pd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ld=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ud=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Od=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bd=`#if defined( USE_POINTS_UV )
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
#endif`,Vd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qd=`#ifdef USE_MORPHTARGETS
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
#endif`,Yd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$d=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Qd=`#ifdef USE_NORMALMAP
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
#endif`,tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,np=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,op=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mp=`float getShadowMask() {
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
}`,gp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,_p=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vp=`#ifdef USE_SKINNING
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
#endif`,yp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,bp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pp=`uniform sampler2D t2D;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`#include <common>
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
}`,Op=`#if DEPTH_PACKING == 3200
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
}`,zp=`#define DISTANCE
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
}`,kp=`#define DISTANCE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,Yp=`#define LAMBERT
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
}`,Zp=`#define MATCAP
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
}`,Jp=`#define MATCAP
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
}`,$p=`#define NORMAL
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
}`,jp=`#define NORMAL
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
}`,Kp=`#define PHONG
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
}`,Qp=`#define PHONG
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
}`,tm=`#define STANDARD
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
}`,em=`#define STANDARD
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
}`,nm=`#define TOON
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
}`,im=`#define TOON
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
}`,sm=`uniform float size;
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
}`,rm=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,am=`uniform vec3 color;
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
}`,cm=`uniform float rotation;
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
}`,lm=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Pu,alphahash_pars_fragment:Du,alphamap_fragment:Lu,alphamap_pars_fragment:Uu,alphatest_fragment:Nu,alphatest_pars_fragment:Fu,aomap_fragment:Ou,aomap_pars_fragment:zu,batching_pars_vertex:ku,batching_vertex:Bu,begin_vertex:Vu,beginnormal_vertex:Hu,bsdfs:Gu,iridescence_fragment:Wu,bumpmap_pars_fragment:Xu,clipping_planes_fragment:qu,clipping_planes_pars_fragment:Yu,clipping_planes_pars_vertex:Zu,clipping_planes_vertex:Ju,color_fragment:$u,color_pars_fragment:ju,color_pars_vertex:Ku,color_vertex:Qu,common:td,cube_uv_reflection_fragment:ed,defaultnormal_vertex:nd,displacementmap_pars_vertex:id,displacementmap_vertex:sd,emissivemap_fragment:rd,emissivemap_pars_fragment:od,colorspace_fragment:ad,colorspace_pars_fragment:cd,envmap_fragment:ld,envmap_common_pars_fragment:hd,envmap_pars_fragment:fd,envmap_pars_vertex:ud,envmap_physical_pars_fragment:Sd,envmap_vertex:dd,fog_vertex:pd,fog_pars_vertex:md,fog_fragment:gd,fog_pars_fragment:xd,gradientmap_pars_fragment:_d,lightmap_pars_fragment:vd,lights_lambert_fragment:yd,lights_lambert_pars_fragment:bd,lights_pars_begin:Md,lights_toon_fragment:wd,lights_toon_pars_fragment:Td,lights_phong_fragment:Ed,lights_phong_pars_fragment:Ad,lights_physical_fragment:Cd,lights_physical_pars_fragment:Rd,lights_fragment_begin:Id,lights_fragment_maps:Pd,lights_fragment_end:Dd,logdepthbuf_fragment:Ld,logdepthbuf_pars_fragment:Ud,logdepthbuf_pars_vertex:Nd,logdepthbuf_vertex:Fd,map_fragment:Od,map_pars_fragment:zd,map_particle_fragment:kd,map_particle_pars_fragment:Bd,metalnessmap_fragment:Vd,metalnessmap_pars_fragment:Hd,morphinstance_vertex:Gd,morphcolor_vertex:Wd,morphnormal_vertex:Xd,morphtarget_pars_vertex:qd,morphtarget_vertex:Yd,normal_fragment_begin:Zd,normal_fragment_maps:Jd,normal_pars_fragment:$d,normal_pars_vertex:jd,normal_vertex:Kd,normalmap_pars_fragment:Qd,clearcoat_normal_fragment_begin:tp,clearcoat_normal_fragment_maps:ep,clearcoat_pars_fragment:np,iridescence_pars_fragment:ip,opaque_fragment:sp,packing:rp,premultiplied_alpha_fragment:op,project_vertex:ap,dithering_fragment:cp,dithering_pars_fragment:lp,roughnessmap_fragment:hp,roughnessmap_pars_fragment:fp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:dp,shadowmap_vertex:pp,shadowmask_pars_fragment:mp,skinbase_vertex:gp,skinning_pars_vertex:xp,skinning_vertex:_p,skinnormal_vertex:vp,specularmap_fragment:yp,specularmap_pars_fragment:bp,tonemapping_fragment:Mp,tonemapping_pars_fragment:Sp,transmission_fragment:wp,transmission_pars_fragment:Tp,uv_pars_fragment:Ep,uv_pars_vertex:Ap,uv_vertex:Cp,worldpos_vertex:Rp,background_vert:Ip,background_frag:Pp,backgroundCube_vert:Dp,backgroundCube_frag:Lp,cube_vert:Up,cube_frag:Np,depth_vert:Fp,depth_frag:Op,distanceRGBA_vert:zp,distanceRGBA_frag:kp,equirect_vert:Bp,equirect_frag:Vp,linedashed_vert:Hp,linedashed_frag:Gp,meshbasic_vert:Wp,meshbasic_frag:Xp,meshlambert_vert:qp,meshlambert_frag:Yp,meshmatcap_vert:Zp,meshmatcap_frag:Jp,meshnormal_vert:$p,meshnormal_frag:jp,meshphong_vert:Kp,meshphong_frag:Qp,meshphysical_vert:tm,meshphysical_frag:em,meshtoon_vert:nm,meshtoon_frag:im,points_vert:sm,points_frag:rm,shadow_vert:om,shadow_frag:am,sprite_vert:cm,sprite_frag:lm},wt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},nn={basic:{uniforms:Ne([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:Ne([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:Ne([wt.common,wt.specularmap,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:Ne([wt.common,wt.envmap,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.roughnessmap,wt.metalnessmap,wt.fog,wt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:Ne([wt.common,wt.aomap,wt.lightmap,wt.emissivemap,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.gradientmap,wt.fog,wt.lights,{emissive:{value:new zt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:Ne([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,wt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:Ne([wt.points,wt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:Ne([wt.common,wt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:Ne([wt.common,wt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:Ne([wt.common,wt.bumpmap,wt.normalmap,wt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:Ne([wt.sprite,wt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:Ne([wt.common,wt.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:Ne([wt.lights,wt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};nn.physical={uniforms:Ne([nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Sr={r:0,b:0,g:0},Si=new In,hm=new le;function fm(i,t,e,n,s,r,a){let o=new zt(0),h=r===!0?0:1,l,c,d=null,f=0,u=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function x(y){let v=!1,_=g(y);_===null?p(o,h):_&&_.isColor&&(p(_,1),v=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,v){let _=g(v);_&&(_.isCubeTexture||_.mapping===lo)?(c===void 0&&(c=new ve(new Pi(1,1,1),new Le({name:"BackgroundCubeMaterial",uniforms:ls(nn.backgroundCube.uniforms),vertexShader:nn.backgroundCube.vertexShader,fragmentShader:nn.backgroundCube.fragmentShader,side:De,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,M,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Si.copy(v.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),c.material.uniforms.envMap.value=_,c.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hm.makeRotationFromEuler(Si)),c.material.toneMapped=ee.getTransfer(_.colorSpace)!==oe,(d!==_||f!==_.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=_,f=_.version,u=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ve(new gi(2,2),new Le({name:"BackgroundMaterial",uniforms:ls(nn.background.uniforms),vertexShader:nn.background.vertexShader,fragmentShader:nn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=ee.getTransfer(_.colorSpace)!==oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,u=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Sr,Eh(i)),n.buffers.color.setClear(Sr.r,Sr.g,Sr.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(y,v=1){o.set(y),h=v,p(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(y){h=y,p(o,h)},render:x,addToRenderList:m}}function um(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(S,R,V,k,F){let L=!1,I=d(k,V,R);r!==I&&(r=I,l(r.object)),L=u(S,k,V,F),L&&g(S,k,V,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(L||a)&&(a=!1,_(S,R,V,k),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function h(){return i.createVertexArray()}function l(S){return i.bindVertexArray(S)}function c(S){return i.deleteVertexArray(S)}function d(S,R,V){let k=V.wireframe===!0,F=n[S.id];F===void 0&&(F={},n[S.id]=F);let L=F[R.id];L===void 0&&(L={},F[R.id]=L);let I=L[k];return I===void 0&&(I=f(h()),L[k]=I),I}function f(S){let R=[],V=[],k=[];for(let F=0;F<e;F++)R[F]=0,V[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:V,attributeDivisors:k,object:S,attributes:{},index:null}}function u(S,R,V,k){let F=r.attributes,L=R.attributes,I=0,G=V.getAttributes();for(let z in G)if(G[z].location>=0){let T=F[z],U=L[z];if(U===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(U=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(U=S.instanceColor)),T===void 0||T.attribute!==U||U&&T.data!==U.data)return!0;I++}return r.attributesNum!==I||r.index!==k}function g(S,R,V,k){let F={},L=R.attributes,I=0,G=V.getAttributes();for(let z in G)if(G[z].location>=0){let T=L[z];T===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(T=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(T=S.instanceColor));let U={};U.attribute=T,T&&T.data&&(U.data=T.data),F[z]=U,I++}r.attributes=F,r.attributesNum=I,r.index=k}function x(){let S=r.newAttributes;for(let R=0,V=S.length;R<V;R++)S[R]=0}function m(S){p(S,0)}function p(S,R){let V=r.newAttributes,k=r.enabledAttributes,F=r.attributeDivisors;V[S]=1,k[S]===0&&(i.enableVertexAttribArray(S),k[S]=1),F[S]!==R&&(i.vertexAttribDivisor(S,R),F[S]=R)}function y(){let S=r.newAttributes,R=r.enabledAttributes;for(let V=0,k=R.length;V<k;V++)R[V]!==S[V]&&(i.disableVertexAttribArray(V),R[V]=0)}function v(S,R,V,k,F,L,I){I===!0?i.vertexAttribIPointer(S,R,V,F,L):i.vertexAttribPointer(S,R,V,k,F,L)}function _(S,R,V,k){x();let F=k.attributes,L=V.getAttributes(),I=R.defaultAttributeValues;for(let G in L){let z=L[G];if(z.location>=0){let B=F[G];if(B===void 0&&(G==="instanceMatrix"&&S.instanceMatrix&&(B=S.instanceMatrix),G==="instanceColor"&&S.instanceColor&&(B=S.instanceColor)),B!==void 0){let T=B.normalized,U=B.itemSize,N=t.get(B);if(N===void 0)continue;let X=N.buffer,W=N.type,q=N.bytesPerElement,nt=W===i.INT||W===i.UNSIGNED_INT||B.gpuType===Sc;if(B.isInterleavedBufferAttribute){let rt=B.data,ht=rt.stride,_t=B.offset;if(rt.isInstancedInterleavedBuffer){for(let P=0;P<z.locationSize;P++)p(z.location+P,rt.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let P=0;P<z.locationSize;P++)m(z.location+P);i.bindBuffer(i.ARRAY_BUFFER,X);for(let P=0;P<z.locationSize;P++)v(z.location+P,U/z.locationSize,W,T,ht*q,(_t+U/z.locationSize*P)*q,nt)}else{if(B.isInstancedBufferAttribute){for(let rt=0;rt<z.locationSize;rt++)p(z.location+rt,B.meshPerAttribute);S.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let rt=0;rt<z.locationSize;rt++)m(z.location+rt);i.bindBuffer(i.ARRAY_BUFFER,X);for(let rt=0;rt<z.locationSize;rt++)v(z.location+rt,U/z.locationSize,W,T,U*q,U/z.locationSize*rt*q,nt)}}else if(I!==void 0){let T=I[G];if(T!==void 0)switch(T.length){case 2:i.vertexAttrib2fv(z.location,T);break;case 3:i.vertexAttrib3fv(z.location,T);break;case 4:i.vertexAttrib4fv(z.location,T);break;default:i.vertexAttrib1fv(z.location,T)}}}}y()}function E(){A();for(let S in n){let R=n[S];for(let V in R){let k=R[V];for(let F in k)c(k[F].object),delete k[F];delete R[V]}delete n[S]}}function M(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let V in R){let k=R[V];for(let F in k)c(k[F].object),delete k[F];delete R[V]}delete n[S.id]}function w(S){for(let R in n){let V=n[R];if(V[S.id]===void 0)continue;let k=V[S.id];for(let F in k)c(k[F].object),delete k[F];delete V[S.id]}}function A(){b(),a=!0,r!==s&&(r=s,l(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:b,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function dm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let g=0;g<d;g++)u+=c[g];e.update(u,n,1)}function h(l,c,d,f){if(d===0)return;let u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)a(l[g],c[g],f[g]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,c,0,f,0,d);let g=0;for(let x=0;x<d;x++)g+=c[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=h}function pm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==gn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let A=w===Zs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==Jn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Cn&&!A)}function h(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",c=h(l);c!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",c,"instead."),l=c);let d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=g>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:_,vertexTextures:E,maxSamples:M}}function mm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Xn,o=new Zt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||s;return s=f,n=d.length,u},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=c(d,f,0)},this.setState=function(d,f,u){let g=d.clippingPlanes,x=d.clipIntersection,m=d.clipShadows,p=i.get(d);if(!s||g===null||g.length===0||r&&!m)r?c(null):l();else{let y=r?0:n,v=y*4,_=p.clippingState||null;h.value=_,_=c(g,f,v,u);for(let E=0;E!==v;++E)_[E]=e[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(d,f,u,g){let x=d!==null?d.length:0,m=null;if(x!==0){if(m=h.value,g!==!0||m===null){let p=u+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=u;v!==x;++v,_+=4)a.copy(d[v]).applyMatrix4(y,o),a.normal.toArray(m,_),m[_+3]=a.constant}h.value=m,h.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function gm(i){let t=new WeakMap;function e(a,o){return o===da?a.mapping=rs:o===pa&&(a.mapping=os),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===da||o===pa)if(t.has(a)){let h=t.get(a).texture;return e(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let l=new Za(h.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Yr=class extends hs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qi=4,Pl=[.125,.215,.35,.446,.526,.582],Ci=20,Jo=new Yr,Dl=new zt,$o=null,jo=0,Ko=0,Qo=!1,Ti=(1+Math.sqrt(5))/2,ji=1/Ti,Ll=[new J(-Ti,ji,0),new J(Ti,ji,0),new J(-ji,0,Ti),new J(ji,0,Ti),new J(0,Ti,-ji),new J(0,Ti,ji),new J(-1,1,-1),new J(1,1,-1),new J(-1,1,1),new J(1,1,1)],Zr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){$o=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($o,jo,Ko),this._renderer.xr.enabled=Qo,t.scissorTest=!1,wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$o=this._renderer.getRenderTarget(),jo=this._renderer.getActiveCubeFace(),Ko=this._renderer.getActiveMipmapLevel(),Qo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Zs,format:gn,colorSpace:vs,depthBuffer:!1},s=Ul(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ul(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xm(r)),this._blurMaterial=_m(r,t,e)}return s}_compileMaterial(t){let e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,Jo)}_sceneToCubeUV(t,e,n,s){let o=new Pe(90,1,e,n),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,f=c.toneMapping;c.getClearColor(Dl),c.toneMapping=di,c.autoClear=!1;let u=new Gr({name:"PMREM.Background",side:De,depthWrite:!1,depthTest:!1}),g=new ve(new Pi,u),x=!1,m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,x=!0):(u.color.copy(Dl),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,h[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,h[p]),o.lookAt(0,l[p],0)):(o.up.set(0,h[p],0),o.lookAt(0,0,l[p]));let v=this._cubeSize;wr(s,y*v,p>2?v:0,v,v),c.setRenderTarget(s),x&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=d,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===rs||t.mapping===os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let h=this._cubeSize;wr(e,0,0,3*h,2*h),n.setRenderTarget(e),n.render(a,Jo)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ll[(s-r-1)%Ll.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let h=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,d=new ve(this._lodPlanes[s],l),f=l.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ci-1),x=r/g,m=isFinite(r)?1+Math.floor(c*x):Ci;m>Ci&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ci}`);let p=[],y=0;for(let w=0;w<Ci;++w){let A=w/x,b=Math.exp(-A*A/2);p.push(b),w===0?y+=b:w<m&&(y+=2*b)}for(let w=0;w<p.length;w++)p[w]=p[w]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:v}=this;f.dTheta.value=g,f.mipInt.value=v-n;let _=this._sizeLods[s],E=3*_*(s>v-Qi?s-v+Qi:0),M=4*(this._cubeSize-_);wr(e,E,M,3*_,2*_),h.setRenderTarget(e),h.render(d,Jo)}};function xm(i){let t=[],e=[],n=[],s=i,r=i-Qi+1+Pl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let h=1/o;a>i-Qi?h=Pl[a-i+Qi-1]:a===0&&(h=0),n.push(h);let l=1/(o-2),c=-l,d=1+l,f=[c,c,d,c,d,d,c,c,d,d,c,d],u=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*u),v=new Float32Array(m*g*u),_=new Float32Array(p*g*u);for(let M=0;M<u;M++){let w=M%3*2/3-1,A=M>2?0:-1,b=[w,A,0,w+2/3,A,0,w+2/3,A+1,0,w,A,0,w+2/3,A+1,0,w,A+1,0];y.set(b,x*g*M),v.set(f,m*g*M);let S=[M,M,M,M,M,M];_.set(S,p*g*M)}let E=new Ee;E.setAttribute("position",new Fe(y,x)),E.setAttribute("uv",new Fe(v,m)),E.setAttribute("faceIndex",new Fe(_,p)),t.push(E),s>Qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ul(i,t,e){let n=new xn(i,t,e);return n.texture.mapping=lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function _m(i,t,e){let n=new Float32Array(Ci),s=new J(0,1,0);return new Le({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Nl(){return new Le({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ic(),fragmentShader:`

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
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Fl(){return new Le({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function Ic(){return`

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
	`}function vm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let h=o.mapping,l=h===da||h===pa,c=h===rs||h===os;if(l||c){let d=t.get(o),f=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Zr(i)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let u=o.image;return l&&u&&u.height>0||c&&u&&s(u)?(e===null&&(e=new Zr(i)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function s(o){let h=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&h++;return h===l}function r(o){let h=o.target;h.removeEventListener("dispose",r);let l=t.get(h);l!==void 0&&(t.delete(h),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function ym(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function bm(i,t,e,n){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function h(d){let f=d.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let u=d.morphAttributes;for(let g in u){let x=u[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function l(d){let f=[],u=d.index,g=d.attributes.position,x=0;if(u!==null){let y=u.array;x=u.version;for(let v=0,_=y.length;v<_;v+=3){let E=y[v+0],M=y[v+1],w=y[v+2];f.push(E,M,M,w,w,E)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let E=v+0,M=v+1,w=v+2;f.push(E,M,M,w,w,E)}}else return;let m=new(wh(f)?Xr:Wr)(f,1);m.version=x;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function c(d){let f=r.get(d);if(f){let u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:h,getWireframeAttribute:c}}function Mm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function h(f,u){i.drawElements(n,u,r,f*a),e.update(u,n,1)}function l(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),e.update(u,n,g))}function c(f,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function d(f,u,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)l(f[p]/a,u[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=u[y]*x[y];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=l,this.renderMultiDraw=c,this.renderMultiDrawInstances=d}function Sm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wm(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,h){let l=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==d){let b=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],v=0;u===!0&&(v=1),g===!0&&(v=2),x===!0&&(v=3);let _=o.attributes.position.count*v,E=1;_>t.maxTextureSize&&(E=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let M=new Float32Array(_*E*4*d),w=new Vr(M,_,E,d);w.type=Cn,w.needsUpdate=!0;let A=v*4;for(let S=0;S<d;S++){let R=m[S],V=p[S],k=y[S],F=_*E*4*S;for(let L=0;L<R.count;L++){let I=L*A;u===!0&&(s.fromBufferAttribute(R,L),M[F+I+0]=s.x,M[F+I+1]=s.y,M[F+I+2]=s.z,M[F+I+3]=0),g===!0&&(s.fromBufferAttribute(V,L),M[F+I+4]=s.x,M[F+I+5]=s.y,M[F+I+6]=s.z,M[F+I+7]=0),x===!0&&(s.fromBufferAttribute(k,L),M[F+I+8]=s.x,M[F+I+9]=s.y,M[F+I+10]=s.z,M[F+I+11]=k.itemSize===4?s.w:1)}}f={count:d,texture:w,size:new $t(_,E)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<l.length;x++)u+=l[x];let g=o.morphTargetsRelative?1:1-u;h.getUniforms().setValue(i,"morphTargetBaseInfluence",g),h.getUniforms().setValue(i,"morphTargetInfluences",l)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Tm(i,t,e,n){let s=new WeakMap;function r(h){let l=n.render.frame,c=h.geometry,d=t.get(h,c);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==l&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),s.set(h,l))),h.isSkinnedMesh){let f=h.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function a(){s=new WeakMap}function o(h){let l=h.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var fs=class extends Ge{constructor(t,e,n,s,r,a,o,h,l,c=es){if(c!==es&&c!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===es&&(n=$n),n===void 0&&c===cs&&(n=as),super(null,s,r,a,o,h,c,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=h!==void 0?h:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ch=new Ge,Ol=new fs(1,1),Rh=new Vr,Ih=new qa,Ph=new qr,zl=[],kl=[],Bl=new Float32Array(16),Vl=new Float32Array(9),Hl=new Float32Array(4);function ys(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=zl[s];if(r===void 0&&(r=new Float32Array(s),zl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function fo(i,t){let e=kl[t];e===void 0&&(e=new Int32Array(t),kl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function Im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Hl.set(n),i.uniformMatrix2fv(this.addr,!1,Hl),Se(e,n)}}function Pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Vl.set(n),i.uniformMatrix3fv(this.addr,!1,Vl),Se(e,n)}}function Dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Bl.set(n),i.uniformMatrix4fv(this.addr,!1,Bl),Se(e,n)}}function Lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function Fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Om(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function Vm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Ol.compareFunction=Sh,r=Ol):r=Ch,e.setTexture2D(t||r,s)}function Hm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ih,s)}function Gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ph,s)}function Wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rh,s)}function Xm(i){switch(i){case 5126:return Em;case 35664:return Am;case 35665:return Cm;case 35666:return Rm;case 35674:return Im;case 35675:return Pm;case 35676:return Dm;case 5124:case 35670:return Lm;case 35667:case 35671:return Um;case 35668:case 35672:return Nm;case 35669:case 35673:return Fm;case 5125:return Om;case 36294:return zm;case 36295:return km;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Vm;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return Wm}}function qm(i,t){i.uniform1fv(this.addr,t)}function Ym(i,t){let e=ys(t,this.size,2);i.uniform2fv(this.addr,e)}function Zm(i,t){let e=ys(t,this.size,3);i.uniform3fv(this.addr,e)}function Jm(i,t){let e=ys(t,this.size,4);i.uniform4fv(this.addr,e)}function $m(i,t){let e=ys(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jm(i,t){let e=ys(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Km(i,t){let e=ys(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qm(i,t){i.uniform1iv(this.addr,t)}function t0(i,t){i.uniform2iv(this.addr,t)}function e0(i,t){i.uniform3iv(this.addr,t)}function n0(i,t){i.uniform4iv(this.addr,t)}function i0(i,t){i.uniform1uiv(this.addr,t)}function s0(i,t){i.uniform2uiv(this.addr,t)}function r0(i,t){i.uniform3uiv(this.addr,t)}function o0(i,t){i.uniform4uiv(this.addr,t)}function a0(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ch,r[a])}function c0(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ih,r[a])}function l0(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ph,r[a])}function h0(i,t,e){let n=this.cache,s=t.length,r=fo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Rh,r[a])}function f0(i){switch(i){case 5126:return qm;case 35664:return Ym;case 35665:return Zm;case 35666:return Jm;case 35674:return $m;case 35675:return jm;case 35676:return Km;case 5124:case 35670:return Qm;case 35667:case 35671:return t0;case 35668:case 35672:return e0;case 35669:case 35673:return n0;case 5125:return i0;case 36294:return s0;case 36295:return r0;case 36296:return o0;case 35678:case 36198:case 36298:case 36306:case 35682:return a0;case 35679:case 36299:case 36307:return c0;case 35680:case 36300:case 36308:case 36293:return l0;case 36289:case 36303:case 36311:case 36292:return h0}}var Ja=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xm(e.type)}},$a=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=f0(e.type)}},ja=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ta=/(\w+)(\])?(\[|\.)?/g;function Gl(i,t){i.seq.push(t),i.map[t.id]=t}function u0(i,t,e){let n=i.name,s=n.length;for(ta.lastIndex=0;;){let r=ta.exec(n),a=ta.lastIndex,o=r[1],h=r[2]==="]",l=r[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===s){Gl(e,l===void 0?new Ja(o,i,t):new $a(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new ja(o),Gl(e,d)),e=d}}}var is=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);u0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Wl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var d0=37297,p0=0;function m0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Xl=new Zt;function g0(i){ee._getMatrix(Xl,ee.workingColorSpace,i);let t=`mat3( ${Xl.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case ho:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ql(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+m0(i.getShaderSource(t),a)}else return s}function x0(i,t){let e=g0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _0(i,t){let e;switch(t){case Gf:e="Linear";break;case Wf:e="Reinhard";break;case Xf:e="Cineon";break;case qf:e="ACESFilmic";break;case Zf:e="AgX";break;case Jf:e="Neutral";break;case Yf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Tr=new J;function v0(){ee.getLuminanceCoefficients(Tr);let i=Tr.x.toFixed(4),t=Tr.y.toFixed(4),e=Tr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function y0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function b0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ks(i){return i!==""}function Yl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ka(i){return i.replace(S0,T0)}var w0=new Map;function T0(i,t){let e=Xt[t];if(e===void 0){let n=w0.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ka(e)}var E0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Jl(i){return i.replace(E0,A0)}function A0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $l(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function C0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===co?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Mf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wn&&(t="SHADOWMAP_TYPE_VSM"),t}function R0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case os:t="ENVMAP_TYPE_CUBE";break;case lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case os:t="ENVMAP_MODE_REFRACTION";break}return t}function P0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mc:t="ENVMAP_BLENDING_MULTIPLY";break;case Vf:t="ENVMAP_BLENDING_MIX";break;case Hf:t="ENVMAP_BLENDING_ADD";break}return t}function D0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function L0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=C0(e),l=R0(e),c=I0(e),d=P0(e),f=D0(e),u=y0(e),g=b0(r),x=s.createProgram(),m,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ks).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ks).join(`
`),p.length>0&&(p+=`
`)):(m=[$l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),p=[$l(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==di?"#define TONE_MAPPING":"",e.toneMapping!==di?Xt.tonemapping_pars_fragment:"",e.toneMapping!==di?_0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,x0("linearToOutputTexel",e.outputColorSpace),v0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ks).join(`
`)),a=Ka(a),a=Yl(a,e),a=Zl(a,e),o=Ka(o),o=Yl(o,e),o=Zl(o,e),a=Jl(a),o=Jl(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=y+m+a,_=y+p+o,E=Wl(s,s.VERTEX_SHADER,v),M=Wl(s,s.FRAGMENT_SHADER,_);s.attachShader(x,E),s.attachShader(x,M),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(R){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(E).trim(),F=s.getShaderInfoLog(M).trim(),L=!0,I=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,E,M);else{let G=ql(s,E,"vertex"),z=ql(s,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+G+`
`+z)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(k===""||F==="")&&(I=!1);I&&(R.diagnostics={runnable:L,programLog:V,vertexShader:{log:k,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(E),s.deleteShader(M),A=new is(s,x),b=M0(s,x)}let A;this.getUniforms=function(){return A===void 0&&w(this),A};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(x,d0)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=E,this.fragmentShader=M,this}var U0=0,Qa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new tc(t),e.set(t,n)),n}},tc=class{constructor(t){this.id=U0++,this.code=t,this.usedTimes=0}};function N0(i,t,e,n,s,r,a){let o=new Hr,h=new Qa,l=new Set,c=[],d=s.logarithmicDepthBuffer,f=s.vertexTextures,u=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return l.add(b),b===0?"uv":`uv${b}`}function m(b,S,R,V,k){let F=V.fog,L=k.geometry,I=b.isMeshStandardMaterial?V.environment:null,G=(b.isMeshStandardMaterial?e:t).get(b.envMap||I),z=G&&G.mapping===lo?G.image.height:null,B=g[b.type];b.precision!==null&&(u=s.getMaxPrecision(b.precision),u!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",u,"instead."));let T=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,U=T!==void 0?T.length:0,N=0;L.morphAttributes.position!==void 0&&(N=1),L.morphAttributes.normal!==void 0&&(N=2),L.morphAttributes.color!==void 0&&(N=3);let X,W,q,nt;if(B){let qt=nn[B];X=qt.vertexShader,W=qt.fragmentShader}else X=b.vertexShader,W=b.fragmentShader,h.update(b),q=h.getVertexShaderID(b),nt=h.getFragmentShaderID(b);let rt=i.getRenderTarget(),ht=i.state.buffers.depth.getReversed(),_t=k.isInstancedMesh===!0,P=k.isBatchedMesh===!0,Y=!!b.map,Q=!!b.matcap,at=!!G,H=!!b.aoMap,gt=!!b.lightMap,dt=!!b.bumpMap,vt=!!b.normalMap,mt=!!b.displacementMap,Ot=!!b.emissiveMap,Mt=!!b.metalnessMap,O=!!b.roughnessMap,C=b.anisotropy>0,K=b.clearcoat>0,ct=b.dispersion>0,ft=b.iridescence>0,ot=b.sheen>0,It=b.transmission>0,yt=C&&!!b.anisotropyMap,Ct=K&&!!b.clearcoatMap,Kt=K&&!!b.clearcoatNormalMap,ut=K&&!!b.clearcoatRoughnessMap,At=ft&&!!b.iridescenceMap,Ft=ft&&!!b.iridescenceThicknessMap,Bt=ot&&!!b.sheenColorMap,Rt=ot&&!!b.sheenRoughnessMap,jt=!!b.specularMap,Nt=!!b.specularColorMap,te=!!b.specularIntensityMap,Z=It&&!!b.transmissionMap,bt=It&&!!b.thicknessMap,it=!!b.gradientMap,lt=!!b.alphaMap,Tt=b.alphaTest>0,St=!!b.alphaHash,Ht=!!b.extensions,Vt=di;b.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Vt=i.toneMapping);let Jt={shaderID:B,shaderType:b.type,shaderName:b.name,vertexShader:X,fragmentShader:W,defines:b.defines,customVertexShaderID:q,customFragmentShaderID:nt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:u,batching:P,batchingColor:P&&k._colorsTexture!==null,instancing:_t,instancingColor:_t&&k.instanceColor!==null,instancingMorph:_t&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:vs,alphaToCoverage:!!b.alphaToCoverage,map:Y,matcap:Q,envMap:at,envMapMode:at&&G.mapping,envMapCubeUVHeight:z,aoMap:H,lightMap:gt,bumpMap:dt,normalMap:vt,displacementMap:f&&mt,emissiveMap:Ot,normalMapObjectSpace:vt&&b.normalMapType===Qf,normalMapTangentSpace:vt&&b.normalMapType===Mh,metalnessMap:Mt,roughnessMap:O,anisotropy:C,anisotropyMap:yt,clearcoat:K,clearcoatMap:Ct,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ut,dispersion:ct,iridescence:ft,iridescenceMap:At,iridescenceThicknessMap:Ft,sheen:ot,sheenColorMap:Bt,sheenRoughnessMap:Rt,specularMap:jt,specularColorMap:Nt,specularIntensityMap:te,transmission:It,transmissionMap:Z,thicknessMap:bt,gradientMap:it,opaque:b.transparent===!1&&b.blending===ts&&b.alphaToCoverage===!1,alphaMap:lt,alphaTest:Tt,alphaHash:St,combine:b.combine,mapUv:Y&&x(b.map.channel),aoMapUv:H&&x(b.aoMap.channel),lightMapUv:gt&&x(b.lightMap.channel),bumpMapUv:dt&&x(b.bumpMap.channel),normalMapUv:vt&&x(b.normalMap.channel),displacementMapUv:mt&&x(b.displacementMap.channel),emissiveMapUv:Ot&&x(b.emissiveMap.channel),metalnessMapUv:Mt&&x(b.metalnessMap.channel),roughnessMapUv:O&&x(b.roughnessMap.channel),anisotropyMapUv:yt&&x(b.anisotropyMap.channel),clearcoatMapUv:Ct&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ut&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:At&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:Rt&&x(b.sheenRoughnessMap.channel),specularMapUv:jt&&x(b.specularMap.channel),specularColorMapUv:Nt&&x(b.specularColorMap.channel),specularIntensityMapUv:te&&x(b.specularIntensityMap.channel),transmissionMapUv:Z&&x(b.transmissionMap.channel),thicknessMapUv:bt&&x(b.thicknessMap.channel),alphaMapUv:lt&&x(b.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(vt||C),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!L.attributes.uv&&(Y||lt),fog:!!F,useFog:b.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:ht,skinning:k.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:N,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Vt,decodeVideoTexture:Y&&b.map.isVideoTexture===!0&&ee.getTransfer(b.map.colorSpace)===oe,decodeVideoTextureEmissive:Ot&&b.emissiveMap.isVideoTexture===!0&&ee.getTransfer(b.emissiveMap.colorSpace)===oe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mn,flipSided:b.side===De,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ht&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&b.extensions.multiDraw===!0||P)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function p(b){let S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(y(S,b),v(S,b),S.push(i.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function v(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){let S=g[b.type],R;if(S){let V=nn[S];R=Tu.clone(V.uniforms)}else R=b.uniforms;return R}function E(b,S){let R;for(let V=0,k=c.length;V<k;V++){let F=c[V];if(F.cacheKey===S){R=F,++R.usedTimes;break}}return R===void 0&&(R=new L0(i,S,b,r),c.push(R)),R}function M(b){if(--b.usedTimes===0){let S=c.indexOf(b);c[S]=c[c.length-1],c.pop(),b.destroy()}}function w(b){h.remove(b)}function A(){h.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:M,releaseShaderCache:w,programs:c,dispose:A}}function F0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function O0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function jl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kl(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d,f,u,g,x,m){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:g,renderOrder:d.renderOrder,z:x,group:m},i[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=x,p.group=m),t++,p}function o(d,f,u,g,x,m){let p=a(d,f,u,g,x,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function h(d,f,u,g,x,m){let p=a(d,f,u,g,x,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||O0),n.length>1&&n.sort(f||jl),s.length>1&&s.sort(f||jl)}function c(){for(let d=t,f=i.length;d<f;d++){let u=i[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:h,finish:c,sort:l}}function z0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Kl,i.set(n,[a])):s>=r.length?(a=new Kl,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function k0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new J,color:new zt};break;case"SpotLight":e={position:new J,direction:new J,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new J,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new J,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new J,halfWidth:new J,halfHeight:new J};break}return i[t.id]=e,e}}}function B0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var V0=0;function H0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function G0(i){let t=new k0,e=B0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new J);let s=new J,r=new le,a=new le;function o(l){let c=0,d=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let u=0,g=0,x=0,m=0,p=0,y=0,v=0,_=0,E=0,M=0,w=0;l.sort(H0);for(let b=0,S=l.length;b<S;b++){let R=l[b],V=R.color,k=R.intensity,F=R.distance,L=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)c+=V.r*k,d+=V.g*k,f+=V.b*k;else if(R.isLightProbe){for(let I=0;I<9;I++)n.probe[I].addScaledVector(R.sh.coefficients[I],k);w++}else if(R.isDirectionalLight){let I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let G=R.shadow,z=e.get(R);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,n.directionalShadow[u]=z,n.directionalShadowMap[u]=L,n.directionalShadowMatrix[u]=R.shadow.matrix,y++}n.directional[u]=I,u++}else if(R.isSpotLight){let I=t.get(R);I.position.setFromMatrixPosition(R.matrixWorld),I.color.copy(V).multiplyScalar(k),I.distance=F,I.coneCos=Math.cos(R.angle),I.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),I.decay=R.decay,n.spot[x]=I;let G=R.shadow;if(R.map&&(n.spotLightMap[E]=R.map,E++,G.updateMatrices(R),R.castShadow&&M++),n.spotLightMatrix[x]=G.matrix,R.castShadow){let z=e.get(R);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,n.spotShadow[x]=z,n.spotShadowMap[x]=L,_++}x++}else if(R.isRectAreaLight){let I=t.get(R);I.color.copy(V).multiplyScalar(k),I.halfWidth.set(R.width*.5,0,0),I.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=I,m++}else if(R.isPointLight){let I=t.get(R);if(I.color.copy(R.color).multiplyScalar(R.intensity),I.distance=R.distance,I.decay=R.decay,R.castShadow){let G=R.shadow,z=e.get(R);z.shadowIntensity=G.intensity,z.shadowBias=G.bias,z.shadowNormalBias=G.normalBias,z.shadowRadius=G.radius,z.shadowMapSize=G.mapSize,z.shadowCameraNear=G.camera.near,z.shadowCameraFar=G.camera.far,n.pointShadow[g]=z,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=R.shadow.matrix,v++}n.point[g]=I,g++}else if(R.isHemisphereLight){let I=t.get(R);I.skyColor.copy(R.color).multiplyScalar(k),I.groundColor.copy(R.groundColor).multiplyScalar(k),n.hemi[p]=I,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=wt.LTC_FLOAT_1,n.rectAreaLTC2=wt.LTC_FLOAT_2):(n.rectAreaLTC1=wt.LTC_HALF_1,n.rectAreaLTC2=wt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=d,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==u||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==y||A.numPointShadows!==v||A.numSpotShadows!==_||A.numSpotMaps!==E||A.numLightProbes!==w)&&(n.directional.length=u,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=_+E-M,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=w,A.directionalLength=u,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=y,A.numPointShadows=v,A.numSpotShadows=_,A.numSpotMaps=E,A.numLightProbes=w,n.version=V0++)}function h(l,c){let d=0,f=0,u=0,g=0,x=0,m=c.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){let v=l[p];if(v.isDirectionalLight){let _=n.directional[d];_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(v.isSpotLight){let _=n.spot[u];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(v.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(v.width*.5,0,0),_.halfHeight.set(0,v.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(v.matrixWorld),_.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(v.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:h,state:n}}function Ql(i){let t=new G0(i),e=[],n=[];function s(c){l.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function h(c){t.setupView(e,c)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:h,pushLight:r,pushShadow:a}}function W0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Ql(i),t.set(s,[o])):r>=a.length?(o=new Ql(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ec=class extends Qn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nc=class extends Qn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},X0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q0=`uniform sampler2D shadow_pass;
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
}`;function Y0(i,t,e){let n=new Gs,s=new $t,r=new $t,a=new ae,o=new ec({depthPacking:Kf}),h=new nc,l={},c=e.maxTextureSize,d={[pi]:De,[De]:pi,[mn]:mn},f=new Le({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:X0,fragmentShader:q0}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let g=new Ee;g.setAttribute("position",new Fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ve(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=co;let p=this.type;this.render=function(M,w,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let b=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),V=i.state;V.setBlending(ui),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let k=p!==Wn&&this.type===Wn,F=p===Wn&&this.type!==Wn;for(let L=0,I=M.length;L<I;L++){let G=M[L],z=G.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let B=z.getFrameExtents();if(s.multiply(B),r.copy(z.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/B.x),s.x=r.x*B.x,z.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/B.y),s.y=r.y*B.y,z.mapSize.y=r.y)),z.map===null||k===!0||F===!0){let U=this.type!==Wn?{minFilter:Je,magFilter:Je}:{};z.map!==null&&z.map.dispose(),z.map=new xn(s.x,s.y,U),z.map.texture.name=G.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let T=z.getViewportCount();for(let U=0;U<T;U++){let N=z.getViewport(U);a.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),V.viewport(a),z.updateMatrices(G,U),n=z.getFrustum(),_(w,A,z.camera,G,this.type)}z.isPointLightShadow!==!0&&this.type===Wn&&y(z,A),z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,S,R)};function y(M,w){let A=t.update(x);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new xn(s.x,s.y)),f.uniforms.shadow_pass.value=M.map.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(w,null,A,f,x,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value=M.mapSize,u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(w,null,A,u,x,null)}function v(M,w,A,b){let S=null,R=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(R!==void 0)S=R;else if(S=A.isPointLight===!0?h:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let V=S.uuid,k=w.uuid,F=l[V];F===void 0&&(F={},l[V]=F);let L=F[k];L===void 0&&(L=S.clone(),F[k]=L,w.addEventListener("dispose",E)),S=L}if(S.visible=w.visible,S.wireframe=w.wireframe,b===Wn?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:d[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,A.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let V=i.properties.get(S);V.light=A}return S}function _(M,w,A,b,S){if(M.visible===!1)return;if(M.layers.test(w.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===Wn)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let k=t.update(M),F=M.material;if(Array.isArray(F)){let L=k.groups;for(let I=0,G=L.length;I<G;I++){let z=L[I],B=F[z.materialIndex];if(B&&B.visible){let T=v(M,B,b,S);M.onBeforeShadow(i,M,w,A,k,T,z),i.renderBufferDirect(A,null,k,T,M,z),M.onAfterShadow(i,M,w,A,k,T,z)}}}else if(F.visible){let L=v(M,F,b,S);M.onBeforeShadow(i,M,w,A,k,L,null),i.renderBufferDirect(A,null,k,L,M,null),M.onAfterShadow(i,M,w,A,k,L,null)}}let V=M.children;for(let k=0,F=V.length;k<F;k++)_(V[k],w,A,b,S)}function E(M){M.target.removeEventListener("dispose",E);for(let A in l){let b=l[A],S=M.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}var Z0={[oa]:aa,[ca]:fa,[la]:ua,[ss]:ha,[aa]:oa,[fa]:ca,[ua]:la,[ha]:ss};function J0(i,t){function e(){let Z=!1,bt=new ae,it=null,lt=new ae(0,0,0,0);return{setMask:function(Tt){it!==Tt&&!Z&&(i.colorMask(Tt,Tt,Tt,Tt),it=Tt)},setLocked:function(Tt){Z=Tt},setClear:function(Tt,St,Ht,Vt,Jt){Jt===!0&&(Tt*=Vt,St*=Vt,Ht*=Vt),bt.set(Tt,St,Ht,Vt),lt.equals(bt)===!1&&(i.clearColor(Tt,St,Ht,Vt),lt.copy(bt))},reset:function(){Z=!1,it=null,lt.set(-1,0,0,0)}}}function n(){let Z=!1,bt=!1,it=null,lt=null,Tt=null;return{setReversed:function(St){if(bt!==St){let Ht=t.get("EXT_clip_control");bt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);let Vt=Tt;Tt=null,this.setClear(Vt)}bt=St},getReversed:function(){return bt},setTest:function(St){St?rt(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(St){it!==St&&!Z&&(i.depthMask(St),it=St)},setFunc:function(St){if(bt&&(St=Z0[St]),lt!==St){switch(St){case oa:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case ca:i.depthFunc(i.LESS);break;case ss:i.depthFunc(i.LEQUAL);break;case la:i.depthFunc(i.EQUAL);break;case ha:i.depthFunc(i.GEQUAL);break;case fa:i.depthFunc(i.GREATER);break;case ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}lt=St}},setLocked:function(St){Z=St},setClear:function(St){Tt!==St&&(bt&&(St=1-St),i.clearDepth(St),Tt=St)},reset:function(){Z=!1,it=null,lt=null,Tt=null,bt=!1}}}function s(){let Z=!1,bt=null,it=null,lt=null,Tt=null,St=null,Ht=null,Vt=null,Jt=null;return{setTest:function(qt){Z||(qt?rt(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(qt){bt!==qt&&!Z&&(i.stencilMask(qt),bt=qt)},setFunc:function(qt,hn,On){(it!==qt||lt!==hn||Tt!==On)&&(i.stencilFunc(qt,hn,On),it=qt,lt=hn,Tt=On)},setOp:function(qt,hn,On){(St!==qt||Ht!==hn||Vt!==On)&&(i.stencilOp(qt,hn,On),St=qt,Ht=hn,Vt=On)},setLocked:function(qt){Z=qt},setClear:function(qt){Jt!==qt&&(i.clearStencil(qt),Jt=qt)},reset:function(){Z=!1,bt=null,it=null,lt=null,Tt=null,St=null,Ht=null,Vt=null,Jt=null}}}let r=new e,a=new n,o=new s,h=new WeakMap,l=new WeakMap,c={},d={},f=new WeakMap,u=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,E=null,M=null,w=new zt(0,0,0),A=0,b=!1,S=null,R=null,V=null,k=null,F=null,L=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),I=!1,G=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(z)[1]),I=G>=1):z.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),I=G>=2);let B=null,T={},U=i.getParameter(i.SCISSOR_BOX),N=i.getParameter(i.VIEWPORT),X=new ae().fromArray(U),W=new ae().fromArray(N);function q(Z,bt,it,lt){let Tt=new Uint8Array(4),St=i.createTexture();i.bindTexture(Z,St),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<it;Ht++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,lt,0,i.RGBA,i.UNSIGNED_BYTE,Tt):i.texImage2D(bt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Tt);return St}let nt={};nt[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),nt[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),nt[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),nt[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(i.DEPTH_TEST),a.setFunc(ss),dt(!1),vt(el),rt(i.CULL_FACE),H(ui);function rt(Z){c[Z]!==!0&&(i.enable(Z),c[Z]=!0)}function ht(Z){c[Z]!==!1&&(i.disable(Z),c[Z]=!1)}function _t(Z,bt){return d[Z]!==bt?(i.bindFramebuffer(Z,bt),d[Z]=bt,Z===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=bt),Z===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function P(Z,bt){let it=u,lt=!1;if(Z){it=f.get(bt),it===void 0&&(it=[],f.set(bt,it));let Tt=Z.textures;if(it.length!==Tt.length||it[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Ht=Tt.length;St<Ht;St++)it[St]=i.COLOR_ATTACHMENT0+St;it.length=Tt.length,lt=!0}}else it[0]!==i.BACK&&(it[0]=i.BACK,lt=!0);lt&&i.drawBuffers(it)}function Y(Z){return g!==Z?(i.useProgram(Z),g=Z,!0):!1}let Q={[Ei]:i.FUNC_ADD,[wf]:i.FUNC_SUBTRACT,[Tf]:i.FUNC_REVERSE_SUBTRACT};Q[Ef]=i.MIN,Q[Af]=i.MAX;let at={[Cf]:i.ZERO,[Rf]:i.ONE,[If]:i.SRC_COLOR,[sa]:i.SRC_ALPHA,[Ff]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Df]:i.DST_ALPHA,[Pf]:i.ONE_MINUS_SRC_COLOR,[ra]:i.ONE_MINUS_SRC_ALPHA,[Nf]:i.ONE_MINUS_DST_COLOR,[Lf]:i.ONE_MINUS_DST_ALPHA,[Of]:i.CONSTANT_COLOR,[zf]:i.ONE_MINUS_CONSTANT_COLOR,[kf]:i.CONSTANT_ALPHA,[Bf]:i.ONE_MINUS_CONSTANT_ALPHA};function H(Z,bt,it,lt,Tt,St,Ht,Vt,Jt,qt){if(Z===ui){x===!0&&(ht(i.BLEND),x=!1);return}if(x===!1&&(rt(i.BLEND),x=!0),Z!==Sf){if(Z!==m||qt!==b){if((p!==Ei||_!==Ei)&&(i.blendEquation(i.FUNC_ADD),p=Ei,_=Ei),qt)switch(Z){case ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.ONE,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case nl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case il:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}y=null,v=null,E=null,M=null,w.set(0,0,0),A=0,m=Z,b=qt}return}Tt=Tt||bt,St=St||it,Ht=Ht||lt,(bt!==p||Tt!==_)&&(i.blendEquationSeparate(Q[bt],Q[Tt]),p=bt,_=Tt),(it!==y||lt!==v||St!==E||Ht!==M)&&(i.blendFuncSeparate(at[it],at[lt],at[St],at[Ht]),y=it,v=lt,E=St,M=Ht),(Vt.equals(w)===!1||Jt!==A)&&(i.blendColor(Vt.r,Vt.g,Vt.b,Jt),w.copy(Vt),A=Jt),m=Z,b=!1}function gt(Z,bt){Z.side===mn?ht(i.CULL_FACE):rt(i.CULL_FACE);let it=Z.side===De;bt&&(it=!it),dt(it),Z.blending===ts&&Z.transparent===!1?H(ui):H(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),a.setFunc(Z.depthFunc),a.setTest(Z.depthTest),a.setMask(Z.depthWrite),r.setMask(Z.colorWrite);let lt=Z.stencilWrite;o.setTest(lt),lt&&(o.setMask(Z.stencilWriteMask),o.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),o.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Ot(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(Z){S!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),S=Z)}function vt(Z){Z!==yf?(rt(i.CULL_FACE),Z!==R&&(Z===el?i.cullFace(i.BACK):Z===bf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),R=Z}function mt(Z){Z!==V&&(I&&i.lineWidth(Z),V=Z)}function Ot(Z,bt,it){Z?(rt(i.POLYGON_OFFSET_FILL),(k!==bt||F!==it)&&(i.polygonOffset(bt,it),k=bt,F=it)):ht(i.POLYGON_OFFSET_FILL)}function Mt(Z){Z?rt(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function O(Z){Z===void 0&&(Z=i.TEXTURE0+L-1),B!==Z&&(i.activeTexture(Z),B=Z)}function C(Z,bt,it){it===void 0&&(B===null?it=i.TEXTURE0+L-1:it=B);let lt=T[it];lt===void 0&&(lt={type:void 0,texture:void 0},T[it]=lt),(lt.type!==Z||lt.texture!==bt)&&(B!==it&&(i.activeTexture(it),B=it),i.bindTexture(Z,bt||nt[Z]),lt.type=Z,lt.texture=bt)}function K(){let Z=T[B];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ot(){try{i.texSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function yt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ct(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function ut(){try{i.texStorage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function At(){try{i.texImage2D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Bt(Z){X.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),X.copy(Z))}function Rt(Z){W.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),W.copy(Z))}function jt(Z,bt){let it=l.get(bt);it===void 0&&(it=new WeakMap,l.set(bt,it));let lt=it.get(Z);lt===void 0&&(lt=i.getUniformBlockIndex(bt,Z.name),it.set(Z,lt))}function Nt(Z,bt){let lt=l.get(bt).get(Z);h.get(bt)!==lt&&(i.uniformBlockBinding(bt,lt,Z.__bindingPointIndex),h.set(bt,lt))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},B=null,T={},d={},f=new WeakMap,u=[],g=null,x=!1,m=null,p=null,y=null,v=null,_=null,E=null,M=null,w=new zt(0,0,0),A=0,b=!1,S=null,R=null,V=null,k=null,F=null,X.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:ht,bindFramebuffer:_t,drawBuffers:P,useProgram:Y,setBlending:H,setMaterial:gt,setFlipSided:dt,setCullFace:vt,setLineWidth:mt,setPolygonOffset:Ot,setScissorTest:Mt,activeTexture:O,bindTexture:C,unbindTexture:K,compressedTexImage2D:ct,compressedTexImage3D:ft,texImage2D:At,texImage3D:Ft,updateUBOMapping:jt,uniformBlockBinding:Nt,texStorage2D:Kt,texStorage3D:ut,texSubImage2D:ot,texSubImage3D:It,compressedTexSubImage2D:yt,compressedTexSubImage3D:Ct,scissor:Bt,viewport:Rt,reset:te}}function th(i,t,e,n){let s=$0(n);switch(e){case gh:return i*t;case _h:return i*t;case vh:return i*t*2;case Ec:return i*t/s.components*s.byteLength;case Ac:return i*t/s.components*s.byteLength;case yh:return i*t*2/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case xh:return i*t*3/s.components*s.byteLength;case gn:return i*t*4/s.components*s.byteLength;case Rc:return i*t*4/s.components*s.byteLength;case Dr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xa:case va:return Math.max(i,16)*Math.max(t,8)/4;case ga:case _a:return Math.max(i,8)*Math.max(t,8)/2;case ya:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wa:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ea:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Aa:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ca:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case La:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ua:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Na:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fr:case Oa:case za:return Math.ceil(i/4)*Math.ceil(t/4)*16;case bh:case ka:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ba:case Va:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $0(i){switch(i){case Jn:case dh:return{byteLength:1,components:1};case Vs:case ph:case Zs:return{byteLength:2,components:1};case wc:case Tc:return{byteLength:2,components:4};case $n:case Sc:case Cn:return{byteLength:4,components:1};case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function j0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new $t,c=new WeakMap,d,f=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(O,C){return u?new OffscreenCanvas(O,C):kr("canvas")}function x(O,C,K){let ct=1,ft=Mt(O);if((ft.width>K||ft.height>K)&&(ct=K/Math.max(ft.width,ft.height)),ct<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ot=Math.floor(ct*ft.width),It=Math.floor(ct*ft.height);d===void 0&&(d=g(ot,It));let yt=C?g(ot,It):d;return yt.width=ot,yt.height=It,yt.getContext("2d").drawImage(O,0,0,ot,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+It+")."),yt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),O;return O}function m(O){return O.generateMipmaps}function p(O){i.generateMipmap(O)}function y(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(O,C,K,ct,ft=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ot=C;if(C===i.RED&&(K===i.FLOAT&&(ot=i.R32F),K===i.HALF_FLOAT&&(ot=i.R16F),K===i.UNSIGNED_BYTE&&(ot=i.R8)),C===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.R8UI),K===i.UNSIGNED_SHORT&&(ot=i.R16UI),K===i.UNSIGNED_INT&&(ot=i.R32UI),K===i.BYTE&&(ot=i.R8I),K===i.SHORT&&(ot=i.R16I),K===i.INT&&(ot=i.R32I)),C===i.RG&&(K===i.FLOAT&&(ot=i.RG32F),K===i.HALF_FLOAT&&(ot=i.RG16F),K===i.UNSIGNED_BYTE&&(ot=i.RG8)),C===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RG8UI),K===i.UNSIGNED_SHORT&&(ot=i.RG16UI),K===i.UNSIGNED_INT&&(ot=i.RG32UI),K===i.BYTE&&(ot=i.RG8I),K===i.SHORT&&(ot=i.RG16I),K===i.INT&&(ot=i.RG32I)),C===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),K===i.UNSIGNED_INT&&(ot=i.RGB32UI),K===i.BYTE&&(ot=i.RGB8I),K===i.SHORT&&(ot=i.RGB16I),K===i.INT&&(ot=i.RGB32I)),C===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),K===i.UNSIGNED_INT&&(ot=i.RGBA32UI),K===i.BYTE&&(ot=i.RGBA8I),K===i.SHORT&&(ot=i.RGBA16I),K===i.INT&&(ot=i.RGBA32I)),C===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),C===i.RGBA){let It=ft?ho:ee.getTransfer(ct);K===i.FLOAT&&(ot=i.RGBA32F),K===i.HALF_FLOAT&&(ot=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ot=It===oe?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function _(O,C){let K;return O?C===null||C===$n||C===as?K=i.DEPTH24_STENCIL8:C===Cn?K=i.DEPTH32F_STENCIL8:C===Vs&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===$n||C===as?K=i.DEPTH_COMPONENT24:C===Cn?K=i.DEPTH_COMPONENT32F:C===Vs&&(K=i.DEPTH_COMPONENT16),K}function E(O,C){return m(O)===!0||O.isFramebufferTexture&&O.minFilter!==Je&&O.minFilter!==sn?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function M(O){let C=O.target;C.removeEventListener("dispose",M),A(C),C.isVideoTexture&&c.delete(C)}function w(O){let C=O.target;C.removeEventListener("dispose",w),S(C)}function A(O){let C=n.get(O);if(C.__webglInit===void 0)return;let K=O.source,ct=f.get(K);if(ct){let ft=ct[C.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&b(O),Object.keys(ct).length===0&&f.delete(K)}n.remove(O)}function b(O){let C=n.get(O);i.deleteTexture(C.__webglTexture);let K=O.source,ct=f.get(K);delete ct[C.__cacheKey],a.memory.textures--}function S(O){let C=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(C.__webglFramebuffer[ct]))for(let ft=0;ft<C.__webglFramebuffer[ct].length;ft++)i.deleteFramebuffer(C.__webglFramebuffer[ct][ft]);else i.deleteFramebuffer(C.__webglFramebuffer[ct]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[ct])}else{if(Array.isArray(C.__webglFramebuffer))for(let ct=0;ct<C.__webglFramebuffer.length;ct++)i.deleteFramebuffer(C.__webglFramebuffer[ct]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ct=0;ct<C.__webglColorRenderbuffer.length;ct++)C.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[ct]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let K=O.textures;for(let ct=0,ft=K.length;ct<ft;ct++){let ot=n.get(K[ct]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(K[ct])}n.remove(O)}let R=0;function V(){R=0}function k(){let O=R;return O>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+s.maxTextures),R+=1,O}function F(O){let C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function L(O,C){let K=n.get(O);if(O.isVideoTexture&&mt(O),O.isRenderTargetTexture===!1&&O.version>0&&K.__version!==O.version){let ct=O.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(K,O,C);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+C)}function I(O,C){let K=n.get(O);if(O.version>0&&K.__version!==O.version){W(K,O,C);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+C)}function G(O,C){let K=n.get(O);if(O.version>0&&K.__version!==O.version){W(K,O,C);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+C)}function z(O,C){let K=n.get(O);if(O.version>0&&K.__version!==O.version){q(K,O,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+C)}let B={[Ii]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},T={[Je]:i.NEAREST,[$f]:i.NEAREST_MIPMAP_NEAREST,[rr]:i.NEAREST_MIPMAP_LINEAR,[sn]:i.LINEAR,[To]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},U={[tu]:i.NEVER,[ou]:i.ALWAYS,[eu]:i.LESS,[Sh]:i.LEQUAL,[nu]:i.EQUAL,[ru]:i.GEQUAL,[iu]:i.GREATER,[su]:i.NOTEQUAL};function N(O,C){if(C.type===Cn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===sn||C.magFilter===To||C.magFilter===rr||C.magFilter===qn||C.minFilter===sn||C.minFilter===To||C.minFilter===rr||C.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,B[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,B[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,B[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,T[C.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,T[C.minFilter]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,U[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Je||C.minFilter!==rr&&C.minFilter!==qn||C.type===Cn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function X(O,C){let K=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",M));let ct=C.source,ft=f.get(ct);ft===void 0&&(ft={},f.set(ct,ft));let ot=F(C);if(ot!==O.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),ft[ot].usedTimes++;let It=ft[O.__cacheKey];It!==void 0&&(ft[O.__cacheKey].usedTimes--,It.usedTimes===0&&b(C)),O.__cacheKey=ot,O.__webglTexture=ft[ot].texture}return K}function W(O,C,K){let ct=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ct=i.TEXTURE_3D);let ft=X(O,C),ot=C.source;e.bindTexture(ct,O.__webglTexture,i.TEXTURE0+K);let It=n.get(ot);if(ot.version!==It.__version||ft===!0){e.activeTexture(i.TEXTURE0+K);let yt=ee.getPrimaries(ee.workingColorSpace),Ct=C.colorSpace===fi?null:ee.getPrimaries(C.colorSpace),Kt=C.colorSpace===fi||yt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ut=x(C.image,!1,s.maxTextureSize);ut=Ot(C,ut);let At=r.convert(C.format,C.colorSpace),Ft=r.convert(C.type),Bt=v(C.internalFormat,At,Ft,C.colorSpace,C.isVideoTexture);N(ct,C);let Rt,jt=C.mipmaps,Nt=C.isVideoTexture!==!0,te=It.__version===void 0||ft===!0,Z=ot.dataReady,bt=E(C,ut);if(C.isDepthTexture)Bt=_(C.format===cs,C.type),te&&(Nt?e.texStorage2D(i.TEXTURE_2D,1,Bt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,Bt,ut.width,ut.height,0,At,Ft,null));else if(C.isDataTexture)if(jt.length>0){Nt&&te&&e.texStorage2D(i.TEXTURE_2D,bt,Bt,jt[0].width,jt[0].height);for(let it=0,lt=jt.length;it<lt;it++)Rt=jt[it],Nt?Z&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Rt.width,Rt.height,At,Ft,Rt.data):e.texImage2D(i.TEXTURE_2D,it,Bt,Rt.width,Rt.height,0,At,Ft,Rt.data);C.generateMipmaps=!1}else Nt?(te&&e.texStorage2D(i.TEXTURE_2D,bt,Bt,ut.width,ut.height),Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut.width,ut.height,At,Ft,ut.data)):e.texImage2D(i.TEXTURE_2D,0,Bt,ut.width,ut.height,0,At,Ft,ut.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Nt&&te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Bt,jt[0].width,jt[0].height,ut.depth);for(let it=0,lt=jt.length;it<lt;it++)if(Rt=jt[it],C.format!==gn)if(At!==null)if(Nt){if(Z)if(C.layerUpdates.size>0){let Tt=th(Rt.width,Rt.height,C.format,C.type);for(let St of C.layerUpdates){let Ht=Rt.data.subarray(St*Tt/Rt.data.BYTES_PER_ELEMENT,(St+1)*Tt/Rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,St,Rt.width,Rt.height,1,At,Ht)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Rt.width,Rt.height,ut.depth,At,Rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,it,Bt,Rt.width,Rt.height,ut.depth,0,Rt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Nt?Z&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,it,0,0,0,Rt.width,Rt.height,ut.depth,At,Ft,Rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,it,Bt,Rt.width,Rt.height,ut.depth,0,At,Ft,Rt.data)}else{Nt&&te&&e.texStorage2D(i.TEXTURE_2D,bt,Bt,jt[0].width,jt[0].height);for(let it=0,lt=jt.length;it<lt;it++)Rt=jt[it],C.format!==gn?At!==null?Nt?Z&&e.compressedTexSubImage2D(i.TEXTURE_2D,it,0,0,Rt.width,Rt.height,At,Rt.data):e.compressedTexImage2D(i.TEXTURE_2D,it,Bt,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?Z&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,Rt.width,Rt.height,At,Ft,Rt.data):e.texImage2D(i.TEXTURE_2D,it,Bt,Rt.width,Rt.height,0,At,Ft,Rt.data)}else if(C.isDataArrayTexture)if(Nt){if(te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Bt,ut.width,ut.height,ut.depth),Z)if(C.layerUpdates.size>0){let it=th(ut.width,ut.height,C.format,C.type);for(let lt of C.layerUpdates){let Tt=ut.data.subarray(lt*it/ut.data.BYTES_PER_ELEMENT,(lt+1)*it/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,lt,ut.width,ut.height,1,At,Ft,Tt)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,At,Ft,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Bt,ut.width,ut.height,ut.depth,0,At,Ft,ut.data);else if(C.isData3DTexture)Nt?(te&&e.texStorage3D(i.TEXTURE_3D,bt,Bt,ut.width,ut.height,ut.depth),Z&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,At,Ft,ut.data)):e.texImage3D(i.TEXTURE_3D,0,Bt,ut.width,ut.height,ut.depth,0,At,Ft,ut.data);else if(C.isFramebufferTexture){if(te)if(Nt)e.texStorage2D(i.TEXTURE_2D,bt,Bt,ut.width,ut.height);else{let it=ut.width,lt=ut.height;for(let Tt=0;Tt<bt;Tt++)e.texImage2D(i.TEXTURE_2D,Tt,Bt,it,lt,0,At,Ft,null),it>>=1,lt>>=1}}else if(jt.length>0){if(Nt&&te){let it=Mt(jt[0]);e.texStorage2D(i.TEXTURE_2D,bt,Bt,it.width,it.height)}for(let it=0,lt=jt.length;it<lt;it++)Rt=jt[it],Nt?Z&&e.texSubImage2D(i.TEXTURE_2D,it,0,0,At,Ft,Rt):e.texImage2D(i.TEXTURE_2D,it,Bt,At,Ft,Rt);C.generateMipmaps=!1}else if(Nt){if(te){let it=Mt(ut);e.texStorage2D(i.TEXTURE_2D,bt,Bt,it.width,it.height)}Z&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At,Ft,ut)}else e.texImage2D(i.TEXTURE_2D,0,Bt,At,Ft,ut);m(C)&&p(ct),It.__version=ot.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function q(O,C,K){if(C.image.length!==6)return;let ct=X(O,C),ft=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+K);let ot=n.get(ft);if(ft.version!==ot.__version||ct===!0){e.activeTexture(i.TEXTURE0+K);let It=ee.getPrimaries(ee.workingColorSpace),yt=C.colorSpace===fi?null:ee.getPrimaries(C.colorSpace),Ct=C.colorSpace===fi||It===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let Kt=C.isCompressedTexture||C.image[0].isCompressedTexture,ut=C.image[0]&&C.image[0].isDataTexture,At=[];for(let lt=0;lt<6;lt++)!Kt&&!ut?At[lt]=x(C.image[lt],!0,s.maxCubemapSize):At[lt]=ut?C.image[lt].image:C.image[lt],At[lt]=Ot(C,At[lt]);let Ft=At[0],Bt=r.convert(C.format,C.colorSpace),Rt=r.convert(C.type),jt=v(C.internalFormat,Bt,Rt,C.colorSpace),Nt=C.isVideoTexture!==!0,te=ot.__version===void 0||ct===!0,Z=ft.dataReady,bt=E(C,Ft);N(i.TEXTURE_CUBE_MAP,C);let it;if(Kt){Nt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,jt,Ft.width,Ft.height);for(let lt=0;lt<6;lt++){it=At[lt].mipmaps;for(let Tt=0;Tt<it.length;Tt++){let St=it[Tt];C.format!==gn?Bt!==null?Nt?Z&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,0,0,St.width,St.height,Bt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,jt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,0,0,St.width,St.height,Bt,Rt,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt,jt,St.width,St.height,0,Bt,Rt,St.data)}}}else{if(it=C.mipmaps,Nt&&te){it.length>0&&bt++;let lt=Mt(At[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,jt,lt.width,lt.height)}for(let lt=0;lt<6;lt++)if(ut){Nt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,At[lt].width,At[lt].height,Bt,Rt,At[lt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,jt,At[lt].width,At[lt].height,0,Bt,Rt,At[lt].data);for(let Tt=0;Tt<it.length;Tt++){let Ht=it[Tt].image[lt].image;Nt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,0,0,Ht.width,Ht.height,Bt,Rt,Ht.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,jt,Ht.width,Ht.height,0,Bt,Rt,Ht.data)}}else{Nt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,0,0,Bt,Rt,At[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0,jt,Bt,Rt,At[lt]);for(let Tt=0;Tt<it.length;Tt++){let St=it[Tt];Nt?Z&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,0,0,Bt,Rt,St.image[lt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,Tt+1,jt,Bt,Rt,St.image[lt])}}}m(C)&&p(i.TEXTURE_CUBE_MAP),ot.__version=ft.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function nt(O,C,K,ct,ft,ot){let It=r.convert(K.format,K.colorSpace),yt=r.convert(K.type),Ct=v(K.internalFormat,It,yt,K.colorSpace),Kt=n.get(C),ut=n.get(K);if(ut.__renderTarget=C,!Kt.__hasExternalTextures){let At=Math.max(1,C.width>>ot),Ft=Math.max(1,C.height>>ot);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,ot,Ct,At,Ft,C.depth,0,It,yt,null):e.texImage2D(ft,ot,Ct,At,Ft,0,It,yt,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),vt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,ft,ut.__webglTexture,0,dt(C)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,ft,ut.__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(O,C,K){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){let ct=C.depthTexture,ft=ct&&ct.isDepthTexture?ct.type:null,ot=_(C.stencilBuffer,ft),It=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=dt(C);vt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,ot,C.width,C.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,ot,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ot,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,O)}else{let ct=C.textures;for(let ft=0;ft<ct.length;ft++){let ot=ct[ft],It=r.convert(ot.format,ot.colorSpace),yt=r.convert(ot.type),Ct=v(ot.internalFormat,It,yt,ot.colorSpace),Kt=dt(C);K&&vt(C)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Ct,C.width,C.height):vt(C)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,Ct,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(O,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ct=n.get(C.depthTexture);ct.__renderTarget=C,(!ct.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),L(C.depthTexture,0);let ft=ct.__webglTexture,ot=dt(C);if(C.depthTexture.format===es)vt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(C.depthTexture.format===cs)vt(C)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function _t(O){let C=n.get(O),K=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){let ct=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ct){let ft=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ct.removeEventListener("dispose",ft)};ct.addEventListener("dispose",ft),C.__depthDisposeCallback=ft}C.__boundDepthTexture=ct}if(O.depthTexture&&!C.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ht(C.__webglFramebuffer,O)}else if(K){C.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[ct]),C.__webglDepthbuffer[ct]===void 0)C.__webglDepthbuffer[ct]=i.createRenderbuffer(),rt(C.__webglDepthbuffer[ct],O,!1);else{let ft=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=C.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ot),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),rt(C.__webglDepthbuffer,O,!1);else{let ct=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function P(O,C,K){let ct=n.get(O);C!==void 0&&nt(ct.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&_t(O)}function Y(O){let C=O.texture,K=n.get(O),ct=n.get(C);O.addEventListener("dispose",w);let ft=O.textures,ot=O.isWebGLCubeRenderTarget===!0,It=ft.length>1;if(It||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=C.version,a.memory.textures++),ot){K.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer[yt]=[];for(let Ct=0;Ct<C.mipmaps.length;Ct++)K.__webglFramebuffer[yt][Ct]=i.createFramebuffer()}else K.__webglFramebuffer[yt]=i.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){K.__webglFramebuffer=[];for(let yt=0;yt<C.mipmaps.length;yt++)K.__webglFramebuffer[yt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(It)for(let yt=0,Ct=ft.length;yt<Ct;yt++){let Kt=n.get(ft[yt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(O.samples>0&&vt(O)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let yt=0;yt<ft.length;yt++){let Ct=ft[yt];K.__webglColorRenderbuffer[yt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[yt]);let Kt=r.convert(Ct.format,Ct.colorSpace),ut=r.convert(Ct.type),At=v(Ct.internalFormat,Kt,ut,Ct.colorSpace,O.isXRRenderTarget===!0),Ft=dt(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,At,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,K.__webglColorRenderbuffer[yt])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(K.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),N(i.TEXTURE_CUBE_MAP,C);for(let yt=0;yt<6;yt++)if(C.mipmaps&&C.mipmaps.length>0)for(let Ct=0;Ct<C.mipmaps.length;Ct++)nt(K.__webglFramebuffer[yt][Ct],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ct);else nt(K.__webglFramebuffer[yt],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);m(C)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let yt=0,Ct=ft.length;yt<Ct;yt++){let Kt=ft[yt],ut=n.get(Kt);e.bindTexture(i.TEXTURE_2D,ut.__webglTexture),N(i.TEXTURE_2D,Kt),nt(K.__webglFramebuffer,O,Kt,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,0),m(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let yt=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(yt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(yt,ct.__webglTexture),N(yt,C),C.mipmaps&&C.mipmaps.length>0)for(let Ct=0;Ct<C.mipmaps.length;Ct++)nt(K.__webglFramebuffer[Ct],O,C,i.COLOR_ATTACHMENT0,yt,Ct);else nt(K.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,yt,0);m(C)&&p(yt),e.unbindTexture()}O.depthBuffer&&_t(O)}function Q(O){let C=O.textures;for(let K=0,ct=C.length;K<ct;K++){let ft=C[K];if(m(ft)){let ot=y(O),It=n.get(ft).__webglTexture;e.bindTexture(ot,It),p(ot),e.unbindTexture()}}}let at=[],H=[];function gt(O){if(O.samples>0){if(vt(O)===!1){let C=O.textures,K=O.width,ct=O.height,ft=i.COLOR_BUFFER_BIT,ot=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(O),yt=C.length>1;if(yt)for(let Ct=0;Ct<C.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Ct=0;Ct<C.length;Ct++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),yt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let Kt=n.get(C[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,K,ct,0,0,K,ct,ft,i.NEAREST),h===!0&&(at.length=0,H.length=0,at.push(i.COLOR_ATTACHMENT0+Ct),O.depthBuffer&&O.resolveDepthBuffer===!1&&(at.push(ot),H.push(ot),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),yt)for(let Ct=0;Ct<C.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,It.__webglColorRenderbuffer[Ct]);let Kt=n.get(C[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&h){let C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function dt(O){return Math.min(s.maxSamples,O.samples)}function vt(O){let C=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function mt(O){let C=a.render.frame;c.get(O)!==C&&(c.set(O,C),O.update())}function Ot(O,C){let K=O.colorSpace,ct=O.format,ft=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||K!==vs&&K!==fi&&(ee.getTransfer(K)===oe?(ct!==gn||ft!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),C}function Mt(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(l.width=O.naturalWidth||O.width,l.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(l.width=O.displayWidth,l.height=O.displayHeight):(l.width=O.width,l.height=O.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=V,this.setTexture2D=L,this.setTexture2DArray=I,this.setTexture3D=G,this.setTextureCube=z,this.rebindTextures=P,this.setupRenderTarget=Y,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=_t,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=vt}function K0(i,t){function e(n,s=fi){let r,a=ee.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===wc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.BYTE;if(n===ph)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Sc)return i.INT;if(n===$n)return i.UNSIGNED_INT;if(n===Cn)return i.FLOAT;if(n===Zs)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===xh)return i.RGB;if(n===gn)return i.RGBA;if(n===_h)return i.LUMINANCE;if(n===vh)return i.LUMINANCE_ALPHA;if(n===es)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===Ec)return i.RED;if(n===Ac)return i.RED_INTEGER;if(n===yh)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Rc)return i.RGBA_INTEGER;if(n===Dr||n===Lr||n===Ur||n===Nr)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ga||n===xa||n===_a||n===va)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ya||n===ba||n===Ma)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ya||n===ba)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ma)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Sa||n===wa||n===Ta||n===Ea||n===Aa||n===Ca||n===Ra||n===Ia||n===Pa||n===Da||n===La||n===Ua||n===Na||n===Fa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ta)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ea)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Aa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ca)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ra)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ia)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Da)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===La)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ua)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Na)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fr||n===Oa||n===za)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fr)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Oa)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===za)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bh||n===ka||n===Ba||n===Va)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ka)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ba)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Va)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var ic=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},pe=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Q0={type:"move"},Bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=c.position.distanceTo(d.position),u=.02,g=.005;l.inputState.pinching&&f>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Q0)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new pe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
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

}`,sc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Le({vertexShader:tg,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new gi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rc=class extends mi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,l=null,c=null,d=null,f=null,u=null,g=null,x=new sc,m=e.getContextAttributes(),p=null,y=null,v=[],_=[],E=new $t,M=null,w=new Pe;w.viewport=new ae;let A=new Pe;A.viewport=new ae;let b=[w,A],S=new ic,R=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let q=v[W];return q===void 0&&(q=new Bs,v[W]=q),q.getTargetRaySpace()},this.getControllerGrip=function(W){let q=v[W];return q===void 0&&(q=new Bs,v[W]=q),q.getGripSpace()},this.getHand=function(W){let q=v[W];return q===void 0&&(q=new Bs,v[W]=q),q.getHandSpace()};function k(W){let q=_.indexOf(W.inputSource);if(q===-1)return;let nt=v[q];nt!==void 0&&(nt.update(W.inputSource,W.frame,l||a),nt.dispatchEvent({type:W.type,data:W.inputSource}))}function F(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",L);for(let W=0;W<v.length;W++){let q=_[W];q!==null&&(_[W]=null,v[W].disconnect(q))}R=null,V=null,x.reset(),t.setRenderTarget(p),u=null,f=null,d=null,s=null,y=null,X.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",F),s.addEventListener("inputsourceschange",L),m.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(E),s.renderState.layers===void 0){let q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new xn(u.framebufferWidth,u.framebufferHeight,{format:gn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,nt=null,rt=null;m.depth&&(rt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=m.stencil?cs:es,nt=m.stencil?as:$n);let ht={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(ht),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new xn(f.textureWidth,f.textureHeight,{format:gn,type:Jn,depthTexture:new fs(f.textureWidth,f.textureHeight,nt,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await s.requestReferenceSpace(o),X.setContext(s),X.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function L(W){for(let q=0;q<W.removed.length;q++){let nt=W.removed[q],rt=_.indexOf(nt);rt>=0&&(_[rt]=null,v[rt].disconnect(nt))}for(let q=0;q<W.added.length;q++){let nt=W.added[q],rt=_.indexOf(nt);if(rt===-1){for(let _t=0;_t<v.length;_t++)if(_t>=_.length){_.push(nt),rt=_t;break}else if(_[_t]===null){_[_t]=nt,rt=_t;break}if(rt===-1)break}let ht=v[rt];ht&&ht.connect(nt)}}let I=new J,G=new J;function z(W,q,nt){I.setFromMatrixPosition(q.matrixWorld),G.setFromMatrixPosition(nt.matrixWorld);let rt=I.distanceTo(G),ht=q.projectionMatrix.elements,_t=nt.projectionMatrix.elements,P=ht[14]/(ht[10]-1),Y=ht[14]/(ht[10]+1),Q=(ht[9]+1)/ht[5],at=(ht[9]-1)/ht[5],H=(ht[8]-1)/ht[0],gt=(_t[8]+1)/_t[0],dt=P*H,vt=P*gt,mt=rt/(-H+gt),Ot=mt*-H;if(q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Ot),W.translateZ(mt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),ht[10]===-1)W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Mt=P+mt,O=Y+mt,C=dt-Ot,K=vt+(rt-Ot),ct=Q*Y/O*Mt,ft=at*Y/O*Mt;W.projectionMatrix.makePerspective(C,K,ct,ft,Mt,O),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function B(W,q){q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let q=W.near,nt=W.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(nt=x.depthFar)),S.near=A.near=w.near=q,S.far=A.far=w.far=nt,(R!==S.near||V!==S.far)&&(s.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,V=S.far),w.layers.mask=W.layers.mask|2,A.layers.mask=W.layers.mask|4,S.layers.mask=w.layers.mask|A.layers.mask;let rt=W.parent,ht=S.cameras;B(S,rt);for(let _t=0;_t<ht.length;_t++)B(ht[_t],rt);ht.length===2?z(S,w,A):S.projectionMatrix.copy(w.projectionMatrix),T(W,S,rt)};function T(W,q,nt){nt===null?W.matrix.copy(q.matrixWorld):(W.matrix.copy(nt.matrixWorld),W.matrix.invert(),W.matrix.multiply(q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(q.projectionMatrix),W.projectionMatrixInverse.copy(q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ga*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&u===null))return h},this.setFoveation=function(W){h=W,f!==null&&(f.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(S)};let U=null;function N(W,q){if(c=q.getViewerPose(l||a),g=q,c!==null){let nt=c.views;u!==null&&(t.setRenderTargetFramebuffer(y,u.framebuffer),t.setRenderTarget(y));let rt=!1;nt.length!==S.cameras.length&&(S.cameras.length=0,rt=!0);for(let _t=0;_t<nt.length;_t++){let P=nt[_t],Y=null;if(u!==null)Y=u.getViewport(P);else{let at=d.getViewSubImage(f,P);Y=at.viewport,_t===0&&(t.setRenderTargetTextures(y,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(y))}let Q=b[_t];Q===void 0&&(Q=new Pe,Q.layers.enable(_t),Q.viewport=new ae,b[_t]=Q),Q.matrix.fromArray(P.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(P.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Y.x,Y.y,Y.width,Y.height),_t===0&&(S.matrix.copy(Q.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),rt===!0&&S.cameras.push(Q)}let ht=s.enabledFeatures;if(ht&&ht.includes("depth-sensing")){let _t=d.getDepthInformation(nt[0]);_t&&_t.isValid&&_t.texture&&x.init(t,_t,s.renderState)}}for(let nt=0;nt<v.length;nt++){let rt=_[nt],ht=v[nt];rt!==null&&ht!==void 0&&ht.update(rt,q,l||a)}U&&U(W,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let X=new Ah;X.setAnimationLoop(N),this.setAnimationLoop=function(W){U=W},this.dispose=function(){}}},wi=new In,ng=new le;function ig(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Eh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&u(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?h(m,p,y,v):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===De&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===De&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),v=y.envMap,_=y.envMapRotation;v&&(m.envMap.value=v,wi.copy(_),wi.x*=-1,wi.y*=-1,wi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(ng.makeRotationFromEuler(wi)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function h(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===De&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function sg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function l(y,v){let _=s[y.id];_===void 0&&(g(y),_=c(y),s[y.id]=_,y.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(y,E);let M=t.render.frame;r[y.id]!==M&&(f(y),r[y.id]=M)}function c(y){let v=d();y.__bindingPointIndex=v;let _=i.createBuffer(),E=y.__size,M=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,E,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,_),_}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let v=s[y.id],_=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let M=0,w=_.length;M<w;M++){let A=Array.isArray(_[M])?_[M]:[_[M]];for(let b=0,S=A.length;b<S;b++){let R=A[b];if(u(R,M,b,E)===!0){let V=R.__offset,k=Array.isArray(R.value)?R.value:[R.value],F=0;for(let L=0;L<k.length;L++){let I=k[L],G=x(I);typeof I=="number"||typeof I=="boolean"?(R.__data[0]=I,i.bufferSubData(i.UNIFORM_BUFFER,V+F,R.__data)):I.isMatrix3?(R.__data[0]=I.elements[0],R.__data[1]=I.elements[1],R.__data[2]=I.elements[2],R.__data[3]=0,R.__data[4]=I.elements[3],R.__data[5]=I.elements[4],R.__data[6]=I.elements[5],R.__data[7]=0,R.__data[8]=I.elements[6],R.__data[9]=I.elements[7],R.__data[10]=I.elements[8],R.__data[11]=0):(I.toArray(R.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,V,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(y,v,_,E){let M=y.value,w=v+"_"+_;if(E[w]===void 0)return typeof M=="number"||typeof M=="boolean"?E[w]=M:E[w]=M.clone(),!0;{let A=E[w];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return E[w]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function g(y){let v=y.uniforms,_=0,E=16;for(let w=0,A=v.length;w<A;w++){let b=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,R=b.length;S<R;S++){let V=b[S],k=Array.isArray(V.value)?V.value:[V.value];for(let F=0,L=k.length;F<L;F++){let I=k[F],G=x(I),z=_%E,B=z%G.boundary,T=z+B;_+=B,T!==0&&E-T<G.storage&&(_+=E-T),V.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=G.storage}}}let M=_%E;return M>0&&(_+=E-M),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=a.indexOf(v.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:h,update:l,dispose:p}}var Jr=class{constructor(t={}){let{canvas:e=cu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,y=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=en,this.toneMapping=di,this.toneMappingExposure=1;let _=this,E=!1,M=0,w=0,A=null,b=-1,S=null,R=new ae,V=new ae,k=null,F=new zt(0),L=0,I=e.width,G=e.height,z=1,B=null,T=null,U=new ae(0,0,I,G),N=new ae(0,0,I,G),X=!1,W=new Gs,q=!1,nt=!1,rt=new le,ht=new le,_t=new J,P=new ae,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function at(){return A===null?z:1}let H=n;function gt(D,$){return e.getContext(D,$)}try{let D={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",lt,!1),e.addEventListener("webglcontextrestored",Tt,!1),e.addEventListener("webglcontextcreationerror",St,!1),H===null){let $="webgl2";if(H=gt($,D),H===null)throw gt($)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let dt,vt,mt,Ot,Mt,O,C,K,ct,ft,ot,It,yt,Ct,Kt,ut,At,Ft,Bt,Rt,jt,Nt,te,Z;function bt(){dt=new ym(H),dt.init(),Nt=new K0(H,dt),vt=new pm(H,dt,t,Nt),mt=new J0(H,dt),vt.reverseDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),Ot=new Sm(H),Mt=new F0,O=new j0(H,dt,mt,Mt,vt,Nt,Ot),C=new gm(_),K=new vm(_),ct=new Iu(H),te=new um(H,ct),ft=new bm(H,ct,Ot,te),ot=new Tm(H,ft,ct,Ot),Bt=new wm(H,vt,O),ut=new mm(Mt),It=new N0(_,C,K,dt,vt,te,ut),yt=new ig(_,Mt),Ct=new z0,Kt=new W0(dt),Ft=new fm(_,C,K,mt,ot,u,h),At=new Y0(_,ot,vt),Z=new sg(H,Ot,vt,mt),Rt=new dm(H,dt,Ot),jt=new Mm(H,dt,Ot),Ot.programs=It.programs,_.capabilities=vt,_.extensions=dt,_.properties=Mt,_.renderLists=Ct,_.shadowMap=At,_.state=mt,_.info=Ot}bt();let it=new rc(_,H);this.xr=it,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let D=dt.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){let D=dt.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(D){D!==void 0&&(z=D,this.setSize(I,G,!1))},this.getSize=function(D){return D.set(I,G)},this.setSize=function(D,$,tt=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}I=D,G=$,e.width=Math.floor(D*z),e.height=Math.floor($*z),tt===!0&&(e.style.width=D+"px",e.style.height=$+"px"),this.setViewport(0,0,D,$)},this.getDrawingBufferSize=function(D){return D.set(I*z,G*z).floor()},this.setDrawingBufferSize=function(D,$,tt){I=D,G=$,z=tt,e.width=Math.floor(D*tt),e.height=Math.floor($*tt),this.setViewport(0,0,D,$)},this.getCurrentViewport=function(D){return D.copy(R)},this.getViewport=function(D){return D.copy(U)},this.setViewport=function(D,$,tt,et){D.isVector4?U.set(D.x,D.y,D.z,D.w):U.set(D,$,tt,et),mt.viewport(R.copy(U).multiplyScalar(z).round())},this.getScissor=function(D){return D.copy(N)},this.setScissor=function(D,$,tt,et){D.isVector4?N.set(D.x,D.y,D.z,D.w):N.set(D,$,tt,et),mt.scissor(V.copy(N).multiplyScalar(z).round())},this.getScissorTest=function(){return X},this.setScissorTest=function(D){mt.setScissorTest(X=D)},this.setOpaqueSort=function(D){B=D},this.setTransparentSort=function(D){T=D},this.getClearColor=function(D){return D.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(D=!0,$=!0,tt=!0){let et=0;if(D){let j=!1;if(A!==null){let xt=A.texture.format;j=xt===Rc||xt===Cc||xt===Ac}if(j){let xt=A.texture.type,Et=xt===Jn||xt===$n||xt===Vs||xt===as||xt===wc||xt===Tc,Pt=Ft.getClearColor(),Dt=Ft.getClearAlpha(),Gt=Pt.r,Yt=Pt.g,Lt=Pt.b;Et?(g[0]=Gt,g[1]=Yt,g[2]=Lt,g[3]=Dt,H.clearBufferuiv(H.COLOR,0,g)):(x[0]=Gt,x[1]=Yt,x[2]=Lt,x[3]=Dt,H.clearBufferiv(H.COLOR,0,x))}else et|=H.COLOR_BUFFER_BIT}$&&(et|=H.DEPTH_BUFFER_BIT),tt&&(et|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",lt,!1),e.removeEventListener("webglcontextrestored",Tt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Ct.dispose(),Kt.dispose(),Mt.dispose(),C.dispose(),K.dispose(),ot.dispose(),te.dispose(),Z.dispose(),It.dispose(),it.dispose(),it.removeEventListener("sessionstart",Yc),it.removeEventListener("sessionend",Zc),_i.stop()};function lt(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function Tt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let D=Ot.autoReset,$=At.enabled,tt=At.autoUpdate,et=At.needsUpdate,j=At.type;bt(),Ot.autoReset=D,At.enabled=$,At.autoUpdate=tt,At.needsUpdate=et,At.type=j}function St(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Ht(D){let $=D.target;$.removeEventListener("dispose",Ht),Vt($)}function Vt(D){Jt(D),Mt.remove(D)}function Jt(D){let $=Mt.get(D).programs;$!==void 0&&($.forEach(function(tt){It.releaseProgram(tt)}),D.isShaderMaterial&&It.releaseShaderCache(D))}this.renderBufferDirect=function(D,$,tt,et,j,xt){$===null&&($=Y);let Et=j.isMesh&&j.matrixWorld.determinant()<0,Pt=xf(D,$,tt,et,j);mt.setMaterial(et,Et);let Dt=tt.index,Gt=1;if(et.wireframe===!0){if(Dt=ft.getWireframeAttribute(tt),Dt===void 0)return;Gt=2}let Yt=tt.drawRange,Lt=tt.attributes.position,ne=Yt.start*Gt,he=(Yt.start+Yt.count)*Gt;xt!==null&&(ne=Math.max(ne,xt.start*Gt),he=Math.min(he,(xt.start+xt.count)*Gt)),Dt!==null?(ne=Math.max(ne,0),he=Math.min(he,Dt.count)):Lt!=null&&(ne=Math.max(ne,0),he=Math.min(he,Lt.count));let fe=he-ne;if(fe<0||fe===1/0)return;te.setup(j,et,Pt,tt,Dt);let Be,ie=Rt;if(Dt!==null&&(Be=ct.get(Dt),ie=jt,ie.setIndex(Be)),j.isMesh)et.wireframe===!0?(mt.setLineWidth(et.wireframeLinewidth*at()),ie.setMode(H.LINES)):ie.setMode(H.TRIANGLES);else if(j.isLine){let Ut=et.linewidth;Ut===void 0&&(Ut=1),mt.setLineWidth(Ut*at()),j.isLineSegments?ie.setMode(H.LINES):j.isLineLoop?ie.setMode(H.LINE_LOOP):ie.setMode(H.LINE_STRIP)}else j.isPoints?ie.setMode(H.POINTS):j.isSprite&&ie.setMode(H.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)ie.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(dt.get("WEBGL_multi_draw"))ie.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Ut=j._multiDrawStarts,zn=j._multiDrawCounts,se=j._multiDrawCount,fn=Dt?ct.get(Dt).bytesPerElement:1,Oi=Mt.get(et).currentProgram.getUniforms();for(let qe=0;qe<se;qe++)Oi.setValue(H,"_gl_DrawID",qe),ie.render(Ut[qe]/fn,zn[qe])}else if(j.isInstancedMesh)ie.renderInstances(ne,fe,j.count);else if(tt.isInstancedBufferGeometry){let Ut=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,zn=Math.min(tt.instanceCount,Ut);ie.renderInstances(ne,fe,zn)}else ie.render(ne,fe)};function qt(D,$,tt){D.transparent===!0&&D.side===mn&&D.forceSinglePass===!1?(D.side=De,D.needsUpdate=!0,sr(D,$,tt),D.side=pi,D.needsUpdate=!0,sr(D,$,tt),D.side=mn):sr(D,$,tt)}this.compile=function(D,$,tt=null){tt===null&&(tt=D),p=Kt.get(tt),p.init($),v.push(p),tt.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),D!==tt&&D.traverseVisible(function(j){j.isLight&&j.layers.test($.layers)&&(p.pushLight(j),j.castShadow&&p.pushShadow(j))}),p.setupLights();let et=new Set;return D.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let xt=j.material;if(xt)if(Array.isArray(xt))for(let Et=0;Et<xt.length;Et++){let Pt=xt[Et];qt(Pt,tt,j),et.add(Pt)}else qt(xt,tt,j),et.add(xt)}),v.pop(),p=null,et},this.compileAsync=function(D,$,tt=null){let et=this.compile(D,$,tt);return new Promise(j=>{function xt(){if(et.forEach(function(Et){Mt.get(Et).currentProgram.isReady()&&et.delete(Et)}),et.size===0){j(D);return}setTimeout(xt,10)}dt.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let hn=null;function On(D){hn&&hn(D)}function Yc(){_i.stop()}function Zc(){_i.start()}let _i=new Ah;_i.setAnimationLoop(On),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(D){hn=D,it.setAnimationLoop(D),D===null?_i.stop():_i.start()},it.addEventListener("sessionstart",Yc),it.addEventListener("sessionend",Zc),this.render=function(D,$){if($!==void 0&&$.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),$.parent===null&&$.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera($),$=it.getCamera()),D.isScene===!0&&D.onBeforeRender(_,D,$,A),p=Kt.get(D,v.length),p.init($),v.push(p),ht.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),W.setFromProjectionMatrix(ht),nt=this.localClippingEnabled,q=ut.init(this.clippingPlanes,nt),m=Ct.get(D,y.length),m.init(),y.push(m),it.enabled===!0&&it.isPresenting===!0){let xt=_.xr.getDepthSensingMesh();xt!==null&&wo(xt,$,-1/0,_.sortObjects)}wo(D,$,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(B,T),Q=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Q&&Ft.addToRenderList(m,D),this.info.render.frame++,q===!0&&ut.beginShadows();let tt=p.state.shadowsArray;At.render(tt,D,$),q===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset();let et=m.opaque,j=m.transmissive;if(p.setupLights(),$.isArrayCamera){let xt=$.cameras;if(j.length>0)for(let Et=0,Pt=xt.length;Et<Pt;Et++){let Dt=xt[Et];$c(et,j,D,Dt)}Q&&Ft.render(D);for(let Et=0,Pt=xt.length;Et<Pt;Et++){let Dt=xt[Et];Jc(m,D,Dt,Dt.viewport)}}else j.length>0&&$c(et,j,D,$),Q&&Ft.render(D),Jc(m,D,$);A!==null&&(O.updateMultisampleRenderTarget(A),O.updateRenderTargetMipmap(A)),D.isScene===!0&&D.onAfterRender(_,D,$),te.resetDefaultState(),b=-1,S=null,v.pop(),v.length>0?(p=v[v.length-1],q===!0&&ut.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function wo(D,$,tt,et){if(D.visible===!1)return;if(D.layers.test($.layers)){if(D.isGroup)tt=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update($);else if(D.isLight)p.pushLight(D),D.castShadow&&p.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||W.intersectsSprite(D)){et&&P.setFromMatrixPosition(D.matrixWorld).applyMatrix4(ht);let Et=ot.update(D),Pt=D.material;Pt.visible&&m.push(D,Et,Pt,tt,P.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||W.intersectsObject(D))){let Et=ot.update(D),Pt=D.material;if(et&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),P.copy(D.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),P.copy(Et.boundingSphere.center)),P.applyMatrix4(D.matrixWorld).applyMatrix4(ht)),Array.isArray(Pt)){let Dt=Et.groups;for(let Gt=0,Yt=Dt.length;Gt<Yt;Gt++){let Lt=Dt[Gt],ne=Pt[Lt.materialIndex];ne&&ne.visible&&m.push(D,Et,ne,tt,P.z,Lt)}}else Pt.visible&&m.push(D,Et,Pt,tt,P.z,null)}}let xt=D.children;for(let Et=0,Pt=xt.length;Et<Pt;Et++)wo(xt[Et],$,tt,et)}function Jc(D,$,tt,et){let j=D.opaque,xt=D.transmissive,Et=D.transparent;p.setupLightsView(tt),q===!0&&ut.setGlobalState(_.clippingPlanes,tt),et&&mt.viewport(R.copy(et)),j.length>0&&ir(j,$,tt),xt.length>0&&ir(xt,$,tt),Et.length>0&&ir(Et,$,tt),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function $c(D,$,tt,et){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[et.id]===void 0&&(p.state.transmissionRenderTarget[et.id]=new xn(1,1,{generateMipmaps:!0,type:dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float")?Zs:Jn,minFilter:qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let xt=p.state.transmissionRenderTarget[et.id],Et=et.viewport||R;xt.setSize(Et.z,Et.w);let Pt=_.getRenderTarget();_.setRenderTarget(xt),_.getClearColor(F),L=_.getClearAlpha(),L<1&&_.setClearColor(16777215,.5),_.clear(),Q&&Ft.render(tt);let Dt=_.toneMapping;_.toneMapping=di;let Gt=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),p.setupLightsView(et),q===!0&&ut.setGlobalState(_.clippingPlanes,et),ir(D,tt,et),O.updateMultisampleRenderTarget(xt),O.updateRenderTargetMipmap(xt),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Lt=0,ne=$.length;Lt<ne;Lt++){let he=$[Lt],fe=he.object,Be=he.geometry,ie=he.material,Ut=he.group;if(ie.side===mn&&fe.layers.test(et.layers)){let zn=ie.side;ie.side=De,ie.needsUpdate=!0,jc(fe,tt,et,Be,ie,Ut),ie.side=zn,ie.needsUpdate=!0,Yt=!0}}Yt===!0&&(O.updateMultisampleRenderTarget(xt),O.updateRenderTargetMipmap(xt))}_.setRenderTarget(Pt),_.setClearColor(F,L),Gt!==void 0&&(et.viewport=Gt),_.toneMapping=Dt}function ir(D,$,tt){let et=$.isScene===!0?$.overrideMaterial:null;for(let j=0,xt=D.length;j<xt;j++){let Et=D[j],Pt=Et.object,Dt=Et.geometry,Gt=et===null?Et.material:et,Yt=Et.group;Pt.layers.test(tt.layers)&&jc(Pt,$,tt,Dt,Gt,Yt)}}function jc(D,$,tt,et,j,xt){D.onBeforeRender(_,$,tt,et,j,xt),D.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),j.onBeforeRender(_,$,tt,et,D,xt),j.transparent===!0&&j.side===mn&&j.forceSinglePass===!1?(j.side=De,j.needsUpdate=!0,_.renderBufferDirect(tt,$,et,j,D,xt),j.side=pi,j.needsUpdate=!0,_.renderBufferDirect(tt,$,et,j,D,xt),j.side=mn):_.renderBufferDirect(tt,$,et,j,D,xt),D.onAfterRender(_,$,tt,et,j,xt)}function sr(D,$,tt){$.isScene!==!0&&($=Y);let et=Mt.get(D),j=p.state.lights,xt=p.state.shadowsArray,Et=j.state.version,Pt=It.getParameters(D,j.state,xt,$,tt),Dt=It.getProgramCacheKey(Pt),Gt=et.programs;et.environment=D.isMeshStandardMaterial?$.environment:null,et.fog=$.fog,et.envMap=(D.isMeshStandardMaterial?K:C).get(D.envMap||et.environment),et.envMapRotation=et.environment!==null&&D.envMap===null?$.environmentRotation:D.envMapRotation,Gt===void 0&&(D.addEventListener("dispose",Ht),Gt=new Map,et.programs=Gt);let Yt=Gt.get(Dt);if(Yt!==void 0){if(et.currentProgram===Yt&&et.lightsStateVersion===Et)return Qc(D,Pt),Yt}else Pt.uniforms=It.getUniforms(D),D.onBeforeCompile(Pt,_),Yt=It.acquireProgram(Pt,Dt),Gt.set(Dt,Yt),et.uniforms=Pt.uniforms;let Lt=et.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(Lt.clippingPlanes=ut.uniform),Qc(D,Pt),et.needsLights=vf(D),et.lightsStateVersion=Et,et.needsLights&&(Lt.ambientLightColor.value=j.state.ambient,Lt.lightProbe.value=j.state.probe,Lt.directionalLights.value=j.state.directional,Lt.directionalLightShadows.value=j.state.directionalShadow,Lt.spotLights.value=j.state.spot,Lt.spotLightShadows.value=j.state.spotShadow,Lt.rectAreaLights.value=j.state.rectArea,Lt.ltc_1.value=j.state.rectAreaLTC1,Lt.ltc_2.value=j.state.rectAreaLTC2,Lt.pointLights.value=j.state.point,Lt.pointLightShadows.value=j.state.pointShadow,Lt.hemisphereLights.value=j.state.hemi,Lt.directionalShadowMap.value=j.state.directionalShadowMap,Lt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Lt.spotShadowMap.value=j.state.spotShadowMap,Lt.spotLightMatrix.value=j.state.spotLightMatrix,Lt.spotLightMap.value=j.state.spotLightMap,Lt.pointShadowMap.value=j.state.pointShadowMap,Lt.pointShadowMatrix.value=j.state.pointShadowMatrix),et.currentProgram=Yt,et.uniformsList=null,Yt}function Kc(D){if(D.uniformsList===null){let $=D.currentProgram.getUniforms();D.uniformsList=is.seqWithValue($.seq,D.uniforms)}return D.uniformsList}function Qc(D,$){let tt=Mt.get(D);tt.outputColorSpace=$.outputColorSpace,tt.batching=$.batching,tt.batchingColor=$.batchingColor,tt.instancing=$.instancing,tt.instancingColor=$.instancingColor,tt.instancingMorph=$.instancingMorph,tt.skinning=$.skinning,tt.morphTargets=$.morphTargets,tt.morphNormals=$.morphNormals,tt.morphColors=$.morphColors,tt.morphTargetsCount=$.morphTargetsCount,tt.numClippingPlanes=$.numClippingPlanes,tt.numIntersection=$.numClipIntersection,tt.vertexAlphas=$.vertexAlphas,tt.vertexTangents=$.vertexTangents,tt.toneMapping=$.toneMapping}function xf(D,$,tt,et,j){$.isScene!==!0&&($=Y),O.resetTextureUnits();let xt=$.fog,Et=et.isMeshStandardMaterial?$.environment:null,Pt=A===null?_.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:vs,Dt=(et.isMeshStandardMaterial?K:C).get(et.envMap||Et),Gt=et.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,Yt=!!tt.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Lt=!!tt.morphAttributes.position,ne=!!tt.morphAttributes.normal,he=!!tt.morphAttributes.color,fe=di;et.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(fe=_.toneMapping);let Be=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,ie=Be!==void 0?Be.length:0,Ut=Mt.get(et),zn=p.state.lights;if(q===!0&&(nt===!0||D!==S)){let Qe=D===S&&et.id===b;ut.setState(et,D,Qe)}let se=!1;et.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==zn.state.version||Ut.outputColorSpace!==Pt||j.isBatchedMesh&&Ut.batching===!1||!j.isBatchedMesh&&Ut.batching===!0||j.isBatchedMesh&&Ut.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Ut.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Ut.instancing===!1||!j.isInstancedMesh&&Ut.instancing===!0||j.isSkinnedMesh&&Ut.skinning===!1||!j.isSkinnedMesh&&Ut.skinning===!0||j.isInstancedMesh&&Ut.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Ut.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Ut.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Ut.instancingMorph===!1&&j.morphTexture!==null||Ut.envMap!==Dt||et.fog===!0&&Ut.fog!==xt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==ut.numPlanes||Ut.numIntersection!==ut.numIntersection)||Ut.vertexAlphas!==Gt||Ut.vertexTangents!==Yt||Ut.morphTargets!==Lt||Ut.morphNormals!==ne||Ut.morphColors!==he||Ut.toneMapping!==fe||Ut.morphTargetsCount!==ie)&&(se=!0):(se=!0,Ut.__version=et.version);let fn=Ut.currentProgram;se===!0&&(fn=sr(et,$,j));let Oi=!1,qe=!1,As=!1,ue=fn.getUniforms(),An=Ut.uniforms;if(mt.useProgram(fn.program)&&(Oi=!0,qe=!0,As=!0),et.id!==b&&(b=et.id,qe=!0),Oi||S!==D){mt.buffers.depth.getReversed()?(rt.copy(D.projectionMatrix),hu(rt),fu(rt),ue.setValue(H,"projectionMatrix",rt)):ue.setValue(H,"projectionMatrix",D.projectionMatrix),ue.setValue(H,"viewMatrix",D.matrixWorldInverse);let ii=ue.map.cameraPosition;ii!==void 0&&ii.setValue(H,_t.setFromMatrixPosition(D.matrixWorld)),vt.logarithmicDepthBuffer&&ue.setValue(H,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&ue.setValue(H,"isOrthographic",D.isOrthographicCamera===!0),S!==D&&(S=D,qe=!0,As=!0)}if(j.isSkinnedMesh){ue.setOptional(H,j,"bindMatrix"),ue.setOptional(H,j,"bindMatrixInverse");let Qe=j.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),ue.setValue(H,"boneTexture",Qe.boneTexture,O))}j.isBatchedMesh&&(ue.setOptional(H,j,"batchingTexture"),ue.setValue(H,"batchingTexture",j._matricesTexture,O),ue.setOptional(H,j,"batchingIdTexture"),ue.setValue(H,"batchingIdTexture",j._indirectTexture,O),ue.setOptional(H,j,"batchingColorTexture"),j._colorsTexture!==null&&ue.setValue(H,"batchingColorTexture",j._colorsTexture,O));let Cs=tt.morphAttributes;if((Cs.position!==void 0||Cs.normal!==void 0||Cs.color!==void 0)&&Bt.update(j,tt,fn),(qe||Ut.receiveShadow!==j.receiveShadow)&&(Ut.receiveShadow=j.receiveShadow,ue.setValue(H,"receiveShadow",j.receiveShadow)),et.isMeshGouraudMaterial&&et.envMap!==null&&(An.envMap.value=Dt,An.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),et.isMeshStandardMaterial&&et.envMap===null&&$.environment!==null&&(An.envMapIntensity.value=$.environmentIntensity),qe&&(ue.setValue(H,"toneMappingExposure",_.toneMappingExposure),Ut.needsLights&&_f(An,As),xt&&et.fog===!0&&yt.refreshFogUniforms(An,xt),yt.refreshMaterialUniforms(An,et,z,G,p.state.transmissionRenderTarget[D.id]),is.upload(H,Kc(Ut),An,O)),et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(is.upload(H,Kc(Ut),An,O),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&ue.setValue(H,"center",j.center),ue.setValue(H,"modelViewMatrix",j.modelViewMatrix),ue.setValue(H,"normalMatrix",j.normalMatrix),ue.setValue(H,"modelMatrix",j.matrixWorld),et.isShaderMaterial||et.isRawShaderMaterial){let Qe=et.uniformsGroups;for(let ii=0,si=Qe.length;ii<si;ii++){let tl=Qe[ii];Z.update(tl,fn),Z.bind(tl,fn)}}return fn}function _f(D,$){D.ambientLightColor.needsUpdate=$,D.lightProbe.needsUpdate=$,D.directionalLights.needsUpdate=$,D.directionalLightShadows.needsUpdate=$,D.pointLights.needsUpdate=$,D.pointLightShadows.needsUpdate=$,D.spotLights.needsUpdate=$,D.spotLightShadows.needsUpdate=$,D.rectAreaLights.needsUpdate=$,D.hemisphereLights.needsUpdate=$}function vf(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(D,$,tt){Mt.get(D.texture).__webglTexture=$,Mt.get(D.depthTexture).__webglTexture=tt;let et=Mt.get(D);et.__hasExternalTextures=!0,et.__autoAllocateDepthBuffer=tt===void 0,et.__autoAllocateDepthBuffer||dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),et.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,$){let tt=Mt.get(D);tt.__webglFramebuffer=$,tt.__useDefaultFramebuffer=$===void 0},this.setRenderTarget=function(D,$=0,tt=0){A=D,M=$,w=tt;let et=!0,j=null,xt=!1,Et=!1;if(D){let Dt=Mt.get(D);if(Dt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(H.FRAMEBUFFER,null),et=!1;else if(Dt.__webglFramebuffer===void 0)O.setupRenderTarget(D);else if(Dt.__hasExternalTextures)O.rebindTextures(D,Mt.get(D.texture).__webglTexture,Mt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){let Lt=D.depthTexture;if(Dt.__boundDepthTexture!==Lt){if(Lt!==null&&Mt.has(Lt)&&(D.width!==Lt.image.width||D.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");O.setupDepthRenderbuffer(D)}}let Gt=D.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Et=!0);let Yt=Mt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Yt[$])?j=Yt[$][tt]:j=Yt[$],xt=!0):D.samples>0&&O.useMultisampledRTT(D)===!1?j=Mt.get(D).__webglMultisampledFramebuffer:Array.isArray(Yt)?j=Yt[tt]:j=Yt,R.copy(D.viewport),V.copy(D.scissor),k=D.scissorTest}else R.copy(U).multiplyScalar(z).floor(),V.copy(N).multiplyScalar(z).floor(),k=X;if(mt.bindFramebuffer(H.FRAMEBUFFER,j)&&et&&mt.drawBuffers(D,j),mt.viewport(R),mt.scissor(V),mt.setScissorTest(k),xt){let Dt=Mt.get(D.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+$,Dt.__webglTexture,tt)}else if(Et){let Dt=Mt.get(D.texture),Gt=$||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Dt.__webglTexture,tt||0,Gt)}b=-1},this.readRenderTargetPixels=function(D,$,tt,et,j,xt,Et){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Mt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt){mt.bindFramebuffer(H.FRAMEBUFFER,Pt);try{let Dt=D.texture,Gt=Dt.format,Yt=Dt.type;if(!vt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}$>=0&&$<=D.width-et&&tt>=0&&tt<=D.height-j&&H.readPixels($,tt,et,j,Nt.convert(Gt),Nt.convert(Yt),xt)}finally{let Dt=A!==null?Mt.get(A).__webglFramebuffer:null;mt.bindFramebuffer(H.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(D,$,tt,et,j,xt,Et){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Mt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&Et!==void 0&&(Pt=Pt[Et]),Pt){let Dt=D.texture,Gt=Dt.format,Yt=Dt.type;if(!vt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if($>=0&&$<=D.width-et&&tt>=0&&tt<=D.height-j){mt.bindFramebuffer(H.FRAMEBUFFER,Pt);let Lt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Lt),H.bufferData(H.PIXEL_PACK_BUFFER,xt.byteLength,H.STREAM_READ),H.readPixels($,tt,et,j,Nt.convert(Gt),Nt.convert(Yt),0);let ne=A!==null?Mt.get(A).__webglFramebuffer:null;mt.bindFramebuffer(H.FRAMEBUFFER,ne);let he=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await lu(H,he,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Lt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,xt),H.deleteBuffer(Lt),H.deleteSync(he),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,$=null,tt=0){D.isTexture!==!0&&(zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),$=arguments[0]||null,D=arguments[1]);let et=Math.pow(2,-tt),j=Math.floor(D.image.width*et),xt=Math.floor(D.image.height*et),Et=$!==null?$.x:0,Pt=$!==null?$.y:0;O.setTexture2D(D,0),H.copyTexSubImage2D(H.TEXTURE_2D,tt,0,0,Et,Pt,j,xt),mt.unbindTexture()},this.copyTextureToTexture=function(D,$,tt=null,et=null,j=0){D.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture function signature has changed."),et=arguments[0]||null,D=arguments[1],$=arguments[2],j=arguments[3]||0,tt=null);let xt,Et,Pt,Dt,Gt,Yt,Lt,ne,he,fe=D.isCompressedTexture?D.mipmaps[j]:D.image;tt!==null?(xt=tt.max.x-tt.min.x,Et=tt.max.y-tt.min.y,Pt=tt.isBox3?tt.max.z-tt.min.z:1,Dt=tt.min.x,Gt=tt.min.y,Yt=tt.isBox3?tt.min.z:0):(xt=fe.width,Et=fe.height,Pt=fe.depth||1,Dt=0,Gt=0,Yt=0),et!==null?(Lt=et.x,ne=et.y,he=et.z):(Lt=0,ne=0,he=0);let Be=Nt.convert($.format),ie=Nt.convert($.type),Ut;$.isData3DTexture?(O.setTexture3D($,0),Ut=H.TEXTURE_3D):$.isDataArrayTexture||$.isCompressedArrayTexture?(O.setTexture2DArray($,0),Ut=H.TEXTURE_2D_ARRAY):(O.setTexture2D($,0),Ut=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,$.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,$.unpackAlignment);let zn=H.getParameter(H.UNPACK_ROW_LENGTH),se=H.getParameter(H.UNPACK_IMAGE_HEIGHT),fn=H.getParameter(H.UNPACK_SKIP_PIXELS),Oi=H.getParameter(H.UNPACK_SKIP_ROWS),qe=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,fe.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,fe.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Dt),H.pixelStorei(H.UNPACK_SKIP_ROWS,Gt),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Yt);let As=D.isDataArrayTexture||D.isData3DTexture,ue=$.isDataArrayTexture||$.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){let An=Mt.get(D),Cs=Mt.get($),Qe=Mt.get(An.__renderTarget),ii=Mt.get(Cs.__renderTarget);mt.bindFramebuffer(H.READ_FRAMEBUFFER,Qe.__webglFramebuffer),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,ii.__webglFramebuffer);for(let si=0;si<Pt;si++)As&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mt.get(D).__webglTexture,j,Yt+si),D.isDepthTexture?(ue&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Mt.get($).__webglTexture,j,he+si),H.blitFramebuffer(Dt,Gt,xt,Et,Lt,ne,xt,Et,H.DEPTH_BUFFER_BIT,H.NEAREST)):ue?H.copyTexSubImage3D(Ut,j,Lt,ne,he+si,Dt,Gt,xt,Et):H.copyTexSubImage2D(Ut,j,Lt,ne,he+si,Dt,Gt,xt,Et);mt.bindFramebuffer(H.READ_FRAMEBUFFER,null),mt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ue?D.isDataTexture||D.isData3DTexture?H.texSubImage3D(Ut,j,Lt,ne,he,xt,Et,Pt,Be,ie,fe.data):$.isCompressedArrayTexture?H.compressedTexSubImage3D(Ut,j,Lt,ne,he,xt,Et,Pt,Be,fe.data):H.texSubImage3D(Ut,j,Lt,ne,he,xt,Et,Pt,Be,ie,fe):D.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,j,Lt,ne,xt,Et,Be,ie,fe.data):D.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,j,Lt,ne,fe.width,fe.height,Be,fe.data):H.texSubImage2D(H.TEXTURE_2D,j,Lt,ne,xt,Et,Be,ie,fe);H.pixelStorei(H.UNPACK_ROW_LENGTH,zn),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,se),H.pixelStorei(H.UNPACK_SKIP_PIXELS,fn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Oi),H.pixelStorei(H.UNPACK_SKIP_IMAGES,qe),j===0&&$.generateMipmaps&&H.generateMipmap(Ut),mt.unbindTexture()},this.copyTextureToTexture3D=function(D,$,tt=null,et=null,j=0){return D.isTexture!==!0&&(zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),tt=arguments[0]||null,et=arguments[1]||null,D=arguments[2],$=arguments[3],j=arguments[4]||0),zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,$,tt,et,j)},this.initRenderTarget=function(D){Mt.get(D).__webglFramebuffer===void 0&&O.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?O.setTextureCube(D,0):D.isData3DTexture?O.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?O.setTexture2DArray(D,0):O.setTexture2D(D,0),mt.unbindTexture()},this.resetState=function(){M=0,w=0,A=null,mt.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}},$r=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var us=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ds=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,h,l=Je,c=Je,d,f){super(null,a,o,h,l,c,s,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ps=class extends Fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ki=new le,eh=new le,Er=[],nh=new jn,rg=new le,Us=new ve,Ns=new Kn,jr=class extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ps(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),nh.copy(t.boundingBox).applyMatrix4(Ki),this.boundingBox.union(nh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),Ns.copy(t.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Us.geometry=this.geometry,Us.material=this.material,Us.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),t.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),eh.multiplyMatrices(n,Ki),Us.matrixWorld=eh,Us.raycast(t,Er);for(let a=0,o=Er.length;a<o;a++){let h=Er[a];h.instanceId=r,h.object=this,e.push(h)}Er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ps(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(s*this.count),s,this.count,Ec,Cn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,h=s*t;r[h]=o,r.set(n,h+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var oc=class extends Qn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Kr=new J,Qr=new J,ih=new le,Fs=new Hs,Ar=new Kn,ea=new J,sh=new J,ac=class extends be{constructor(t=new Ee,e=new oc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Kr.fromBufferAttribute(e,s-1),Qr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Kr.distanceTo(Qr);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(s),Ar.radius+=r,t.ray.intersectsSphere(Ar)===!1)return;ih.copy(s).invert(),Fs.copy(t.ray).applyMatrix4(ih);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=l){let p=c.getX(x),y=c.getX(x+1),v=Cr(this,t,Fs,h,p,y);v&&e.push(v)}if(this.isLineLoop){let x=c.getX(g-1),m=c.getX(u),p=Cr(this,t,Fs,h,x,m);p&&e.push(p)}}else{let u=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=u,m=g-1;x<m;x+=l){let p=Cr(this,t,Fs,h,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Cr(this,t,Fs,h,g-1,u);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Cr(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(Kr.fromBufferAttribute(a,s),Qr.fromBufferAttribute(a,r),e.distanceSqToSegment(Kr,Qr,ea,sh)>n)return;ea.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ea);if(!(h<t.near||h>t.far))return{distance:h,point:sh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var rh=new J,oh=new J,to=class extends ac{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)rh.fromBufferAttribute(e,s),oh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+rh.distanceTo(oh);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ms=class extends Qn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ah=new le,cc=new Hs,Rr=new Kn,Ir=new J,Ws=class extends be{constructor(t=new Ee,e=new ms){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),Rr.radius+=r,t.ray.intersectsSphere(Rr)===!1)return;ah.copy(s).invert(),cc.copy(t.ray).applyMatrix4(ah);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,a.start),u=Math.min(l.count,a.start+a.count);for(let g=f,x=u;g<x;g++){let m=l.getX(g);Ir.fromBufferAttribute(d,m),ch(Ir,m,h,s,t,e,this)}}else{let f=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let g=f,x=u;g<x;g++)Ir.fromBufferAttribute(d,g),ch(Ir,g,h,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ch(i,t,e,n,s,r,a){let o=cc.distanceSqToPoint(i);if(o<e){let h=new J;cc.closestPointToPoint(i,h),h.applyMatrix4(n);let l=s.ray.origin.distanceTo(h);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var gs=class extends Ge{constructor(t,e,n,s,r,a,o,h,l){super(t,e,n,s,r,a,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var xs=class i extends Ee{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let l=this;s=Math.floor(s),r=Math.floor(r);let c=[],d=[],f=[],u=[],g=0,x=[],m=n/2,p=0;y(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(c),this.setAttribute("position",new ce(d,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(u,2));function y(){let _=new J,E=new J,M=0,w=(e-t)/n;for(let A=0;A<=r;A++){let b=[],S=A/r,R=S*(e-t)+t;for(let V=0;V<=s;V++){let k=V/s,F=k*h+o,L=Math.sin(F),I=Math.cos(F);E.x=R*L,E.y=-S*n+m,E.z=R*I,d.push(E.x,E.y,E.z),_.set(L,w,I).normalize(),f.push(_.x,_.y,_.z),u.push(k,1-S),b.push(g++)}x.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let S=x[b][A],R=x[b+1][A],V=x[b+1][A+1],k=x[b][A+1];(t>0||b!==0)&&(c.push(S,R,k),M+=3),(e>0||b!==r-1)&&(c.push(R,V,k),M+=3)}l.addGroup(p,M,0),p+=M}function v(_){let E=g,M=new $t,w=new J,A=0,b=_===!0?t:e,S=_===!0?1:-1;for(let V=1;V<=s;V++)d.push(0,m*S,0),f.push(0,S,0),u.push(.5,.5),g++;let R=g;for(let V=0;V<=s;V++){let F=V/s*h+o,L=Math.cos(F),I=Math.sin(F);w.x=b*I,w.y=m*S,w.z=b*L,d.push(w.x,w.y,w.z),f.push(0,S,0),M.x=L*.5+.5,M.y=I*.5*S+.5,u.push(M.x,M.y),g++}for(let V=0;V<s;V++){let k=E+V,F=R+V;_===!0?c.push(F,F+1,k):c.push(F+1,F,k),A+=3}l.addGroup(p,A,_===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xs=class i extends xs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lc=class i extends Ee{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),c(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let v=new J,_=new J,E=new J;for(let M=0;M<e.length;M+=3)u(e[M+0],v),u(e[M+1],_),u(e[M+2],E),h(v,_,E,y)}function h(y,v,_,E){let M=E+1,w=[];for(let A=0;A<=M;A++){w[A]=[];let b=y.clone().lerp(_,A/M),S=v.clone().lerp(_,A/M),R=M-A;for(let V=0;V<=R;V++)V===0&&A===M?w[A][V]=b:w[A][V]=b.clone().lerp(S,V/R)}for(let A=0;A<M;A++)for(let b=0;b<2*(M-A)-1;b++){let S=Math.floor(b/2);b%2===0?(f(w[A][S+1]),f(w[A+1][S]),f(w[A][S])):(f(w[A][S+1]),f(w[A+1][S+1]),f(w[A+1][S]))}}function l(y){let v=new J;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function c(){let y=new J;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;a.push(_,1-E)}g(),d()}function d(){for(let y=0;y<a.length;y+=6){let v=a[y+0],_=a[y+2],E=a[y+4],M=Math.max(v,_,E),w=Math.min(v,_,E);M>.9&&w<.1&&(v<.2&&(a[y+0]+=1),_<.2&&(a[y+2]+=1),E<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function u(y,v){let _=y*3;v.x=t[_+0],v.y=t[_+1],v.z=t[_+2]}function g(){let y=new J,v=new J,_=new J,E=new J,M=new $t,w=new $t,A=new $t;for(let b=0,S=0;b<r.length;b+=9,S+=6){y.set(r[b+0],r[b+1],r[b+2]),v.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),M.set(a[S+0],a[S+1]),w.set(a[S+2],a[S+3]),A.set(a[S+4],a[S+5]),E.copy(y).add(v).add(_).divideScalar(3);let R=m(E);x(M,S+0,y,R),x(w,S+2,v,R),x(A,S+4,_,R)}}function x(y,v,_,E){E<0&&y.x===1&&(a[v]=y.x-1),_.x===0&&_.z===0&&(a[v]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var qs=class i extends lc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var eo=class i extends Ee{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),l=0,c=[],d=new J,f=new J,u=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&h===Math.PI&&(_=-.5/e);for(let E=0;E<=e;E++){let M=E/e;d.x=-t*Math.cos(s+M*r)*Math.sin(a+v*o),d.y=t*Math.cos(a+v*o),d.z=t*Math.sin(s+M*r)*Math.sin(a+v*o),g.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),m.push(M+_,1-v),y.push(l++)}c.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let v=c[p][y+1],_=c[p][y],E=c[p+1][y],M=c[p+1][y+1];(p!==0||a>0)&&u.push(v,_,M),(p!==n-1||h<Math.PI)&&u.push(_,E,M)}this.setIndex(u),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var no=class extends Qn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Mh,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Pr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function og(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var _s=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hc=class extends _s{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rl,endingEnd:rl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ol:r=t,o=2*e-n;break;case al:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case ol:a=t,h=2*n-e;break;case al:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let l=(n-e)*.5,c=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(h-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,v=(-1-u)*m+(1.5+u)*x+.5*g,_=u*m-u*x;for(let E=0;E!==o;++E)r[E]=p*a[c+E]+y*a[l+E]+v*a[h+E]+_*a[d+E];return r}},fc=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,l=h-o,c=(n-e)/(s-e),d=1-c;for(let f=0;f!==o;++f)r[f]=a[l+f]*d+a[h+f]*c;return r}},uc=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new uc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new fc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new hc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case Ha:e=this.InterpolantFactoryMethodLinear;break;case Eo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return Ha;case this.InterpolantFactoryMethodSmooth:return Eo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(s!==void 0&&og(s))for(let o=0,h=s.length;o!==h;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Eo,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,l=t[o],c=t[o+1];if(l!==c&&(o!==1||l!==t[0]))if(s)h=!0;else{let d=o*n,f=d-n,u=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[f+g]||x!==e[u+g]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let d=o*n,f=a*n;for(let u=0;u!==n;++u)e[f+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,h=a*n,l=0;l!==n;++l)e[h+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Ha;var Di=class extends _n{constructor(t,e,n){super(t,e,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=Or;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var dc=class extends _n{};dc.prototype.ValueTypeName="color";var pc=class extends _n{};pc.prototype.ValueTypeName="number";var mc=class extends _s{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-e)/(s-e),l=t*o;for(let c=l+o;l!==c;l+=4)Rn.slerpFlat(r,0,a,l-o,a,l,h);return r}},io=class extends _n{InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends _n{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=Or;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends _n{};gc.prototype.ValueTypeName="vector";var xc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,h,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return h?h(c):c},this.setURLModifier=function(c){return h=c,this},this.addHandler=function(c,d){return l.push(c,d),this},this.removeHandler=function(c){let d=l.indexOf(c);return d!==-1&&l.splice(d,2),this},this.getHandler=function(c){for(let d=0,f=l.length;d<f;d+=2){let u=l[d],g=l[d+1];if(u.global&&(u.lastIndex=0),u.test(c))return g}return null}}},ag=new xc,_c=class{constructor(t){this.manager=t!==void 0?t:ag,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};_c.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},so=class extends Ys{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},na=new le,lh=new J,hh=new J,ro=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;lh.setFromMatrixPosition(t.matrixWorld),e.position.copy(lh),hh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(hh),e.updateMatrixWorld(),na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var fh=new le,Os=new J,ia=new J,vc=class extends ro{constructor(){super(new Pe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new $t(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new J(1,0,0),new J(-1,0,0),new J(0,0,1),new J(0,0,-1),new J(0,1,0),new J(0,-1,0)],this._cubeUps=[new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,1,0),new J(0,0,1),new J(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Os.setFromMatrixPosition(t.matrixWorld),n.position.copy(Os),ia.copy(n.position),ia.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ia),n.updateMatrixWorld(),s.makeTranslation(-Os.x,-Os.y,-Os.z),fh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fh)}},oo=class extends Ys{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},yc=class extends ro{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ao=class extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new yc}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Pc="\\[\\]\\.:\\/",cg=new RegExp("["+Pc+"]","g"),Dc="[^"+Pc+"]",lg="[^"+Pc.replace("\\.","")+"]",hg=/((?:WC+[\/:])*)/.source.replace("WC",Dc),fg=/(WCOD+)?/.source.replace("WCOD",lg),ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),pg=new RegExp("^"+hg+fg+ug+dg+"$"),mg=["material","materials","bones","map"],bc=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(cg,"")}static parseTrackName(t){let e=pg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);mg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=n(o.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===l){l=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=bc;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function gg(){let i=nn.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=Xt.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var xg=`
varying vec2 uvPaper;
uniform sampler2D picture,zMap;
uniform vec2 pixel;
uniform float dusk,night;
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
 gl_FragColor=vec4(c,1.);
}`;function Lh(i,t,e,n,s){gg(),i.info.autoReset=!1;let r=new fs(1,1,$n),a=new xn(1,1,{depthTexture:r}),o=new us,h=new hs,l=new $t,c=new Le({uniforms:{picture:{value:a.texture},zMap:{value:r},pixel:{value:l},dusk:n,night:s},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:xg,depthWrite:!1,depthTest:!1}),d=new ve(new gi(2,2),c);return d.frustumCulled=!1,o.add(d),()=>{let{width:f,height:u}=i.domElement;!f||!u||((a.width!==f||a.height!==u)&&(a.setSize(f,u),l.set(1/f,1/u)),i.info.reset(),i.setRenderTarget(a),i.render(t,e),i.setRenderTarget(null),i.render(o,h))}}function Uh(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let h=0;h<12;h++){let l=(h+.36*i())*e/12,c=h%3===0?72+i()*54:19+i()*27,d=68+i()*98;for(let f=0;f<18;f++){let u=i()*2-1,g=(1-u*u)*c*(.5+.54*i()),x=14+i()*25+c*.12;r.push([l+d*u,213-g,x*1.21,x]);for(let m=0;m<3;m++)r.push([l+d*u+i()*x*1.6-x*.8,213-g-x*.74,x*.51,x*(.22+i()*.3)])}}function a(h,l,c,d,f){s.fillStyle=f;for(let u of[0,-e,e])h+u+c<0||h+u-c>e||(s.beginPath(),s.ellipse(h+u,l,c,d,-.1,0,Math.PI*2),s.fill())}for(let[h,l,c,d]of r)a(h+1,l-2,c+1,d+1,"#ffff00");for(let[h,l,c,d]of r)a(h,l,c,d,"#ff0000");for(let[h,l,c,d]of r)a(h-4,l+6,c*.96,d*.91,"#db0000");for(let[h,l,c,d]of r)a(h-8,l+15,c*.94,d*.86,"#9b0000");for(let[h,l,c,d]of r)a(h-9,l+21,c*.88,d*.83,"#400000");for(let h=0;h<170;h++)a(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new gs(t);return o.wrapS=Ii,{value:o}}var{sin:me,cos:Oe,PI:_g,hypot:vg}=Math,yg={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function Nh(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*_g/n;switch(i){case"rise":return[s*19+me(r)*6,25+14*me(r),7*Oe(r)];case"pair":return[26*me(r),21+5*Oe(r),12*Oe(r)];case"glide":return[22*me(r*.56),23+4*me(r),9*Oe(r*.56)];case"chase":return[36*me(t*.7-e*.53),23+8*me(t*1.4-e*1.06),13*Oe(t*.7-e*.53)];case"ring":return[25*Oe(r),30+17*me(r),5*me(2*r)];case"spiral":return[24*Oe(r),29+6*s+5*me(r),11*me(r)];case"sweep":return[32*me(t*.53)+s*11,14+15*Oe(t*.53)**2+3*s,s*8+8*Oe(t*.53)];case"sway":return[14*me(r),20+7*Oe(2*r),8*Oe(r)];case"coil":return[21*Oe(r),25+13*me(2*r),12*me(r)];case"march":return[s*15+14*me(t*.4),18+2*me(r*2),s*4+6*Oe(t*.4)]}}function bg(i,t){let e=new pe,n=new i,s=(..._)=>_.includes(t),r="#fff2c2",a="#ffb638",o="#193459",h="#19cfc4",l="#ff6152",c={carp:l,moth:"#b376ff",lion:"#de4633",heron:r,ray:h,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],d=s("lion","wolf","stag"),f=s("finch","heron"),u=s("beetle","dragonfly","bee","moth"),g=(_,...E)=>n.part("round",_,...E),x=(_,...E)=>n.bar(_,...E),m=_=>{let E=_.finish();E.castShadow=!1,e.add(E)},p=d?1.6:f?.85:0,y=d?3:f?2.8:1.8;if(g(c,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(d||f)&&x(c,[1,0,0],[y,p,0],.68),g(c,y,p,0,f?.92:1.27,f?.93:1.23,f?.91:1.33),t==="lion"&&g("#ff792d",2,1.53,0,1.51,2,1.92),d&&g(r,y+1,p-.34,0,.77,.51,.66),f&&x(a,[y+.46,p,0],[t==="heron"?6.5:4.47,p-.14,0],.19),t==="whale"&&g(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){g("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let _=-3;_<=3;_++){let E=[_*.67,-.68,0],M=[_*.75-1,-3-me(_),me(_)],w=[_*.86,-6-1.6*Oe(_),me(_)];x(r,E,M,.1),x(a,M,w,.09),g(a,...w,.19,.26,.19)}}if(t==="bee")for(let _ of[-1.6,-.45])g(o,_,0,0,.47,1.48,1.52);if(t==="beetle"&&x(a,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let _=0;_<11;_++){let E=(11-_)*.09;g(_%3?c:a,-2-_*.84,me(_*.68),0,.86,E,E)}for(let _ of[-1,1]){let E=_*(f?.74:1.09);if(g(o,y+.51,p+.23,E,.28,.31,.21),g(r,y+.62,p+.32,E*1.11,.085,.09,.09),d){n.part("cone",c,y,p+1,_*.8,.46,1.75,.5);for(let M of[-1,1])x(v(),[M*1.45,-.53,_*.65],[M*2.92,-1.94,_*.68],.32);if(t==="stag"){x(a,[y,p+1,E],[y-2.8,p+4.1,E*2],.19);for(let M=1;M<=3;M++)x(r,[y-.7*M,p+1+.8*M,E*(1+.25*M)],[y-.7*M+.3,p+2.9+.72*M,E*(1+.26*M)],.12)}}t==="frog"&&g(c,-1.42,.08,1.71*_,1.2,.95,1.05),u&&x(a,[y,.75,_*.54],[y+1.73,2.33,_*1.55],.09),(s("carp","whale")||f)&&(n.tri([-2,0,0],[-5.9,t==="carp"?_*2:0,t==="carp"?0:3*_],[-4,.2,_*.25],t==="carp"?l:c),x(r,[-2,0,0],[-4,.2,_*.25],.28))}function v(){return t==="wolf"?o:c}m(n);for(let _ of[-1,1]){let E=new i,M=s("ray","bat","moth")?8:u||f?6.7:4;for(let w=0;w<4;w++){let A=1.85-w*1.18,b=M*(1-w*.12),S=t==="bat"?o:u?r:c,R=[A,.33,.47*_],V=[A-1.65,.2,.43*_],k=[A-(t==="dragonfly"?w:1.7),.53,b*_],F=[A-2.9,.12,(b-1.46)*_];E.tri(R,V,k,S),E.tri(V,F,k,w%2?a:r),E.bar(w%2?r:a,R,k,.075)}m(E)}return e}function Fh(i,t,e){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,h,l)=>{let c=discovery(o),d=c?.site;if(!d||vg(h-o.x-d.x,l-o.y-d.z)>385){n&&r();return}let f=yg[c.formation];if(n!==c){r(),n=c;let u=bg(t,c.animal);for(let g=0;g<f;g++){let x=g?u.clone():u;x.scale.setScalar(1.38*(f===1?1.85:f===2?1.24:.93)*(c.animal==="whale"?1.37:1)),i.add(x),s.push(x)}}for(let[u,g]of s.entries()){let[x,m,p]=Nh(c.formation,a,u,f),[y,,v]=Nh(c.formation,a+.08,u,f),_=d.x+x,E=d.z+(o.name==="Heron Ring"?-76:76)+p;g.position.set(o.x+_,e(o,_,E)+m,o.y+E),g.rotation.set(.15*me(a+u),Math.atan2(p-v,y-x),.09*Oe(a+u),"YXZ");let M=.23+.44*me(a*(c.animal==="whale"?1.21:3.67)+u);g.children[1].rotation.x=M,g.children[2].rotation.x=-M}}}var{sin:Qt,cos:Pn,PI:zh,hypot:bs,atan2:Lc}=Math,ze="#ffbd35",ti="#fff5cb",vn="#132039",uo="#83ffed",Oh="#a52e46",Uc={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function po(i){return Object.keys(Uc).find(t=>Uc[t].includes(i.id))}var Mg={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function Sg(i,t){let e=[];for(let[n,s]of Object.entries(Mg))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let h=(25+o*37)%100,[l,c]=a.points[h],d=bs(l,c),f=n==="mermaid"?195:390,u=a.x+l*(1+f/d),g=a.y+c*(1+f/d);if(!(t(u,g).offshore<f*.81||e.some(x=>bs(x.x-u,x.z-g)<900))){e.push({id:r,x:u,z:g,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function yn(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function wg(i,t,e){let n=new pe,s=new i,r=(o,...h)=>s.part("round",o,...h),a=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",h=e===22?"#ecab85":"#88472e",l=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let f=0;f<5;f++)r(o,1.12+f*.33,5.28-f*.66,-.53,.66,.94,.69);s.part("cliff",l,0,3.67,0,1.05,3.4,.86),r(h,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",ze,0,6.63,0,1.28,.22,1.2);for(let f of[-1,1])r(vn,f*.44,5.97,1.21,.16,.232,.093),r(ti,f*.42,6.07,1.28,.061,.061,.05),s.part("cone",ze,f*.73,7.2,.57,.21,1.13,.23),s.bar(l,[f*.78,4.7,0],[f*1.43,3.42,.21],.31),s.bar(h,[f*1.43,3.42,.21],[f*1.56,2,.74],.24),r(uo,f*.99,5.54,.9,.13,.3,.13);for(let f=-2;f<=2;f++)r(ze,f*.35,4.21+.11*Math.abs(f),.84,.14,.14,.14);s.part("ball",uo,0,7.34,.84,.35,.79,.26);for(let f=0;f<7;f++)r(f%2?l:"#36bfc7",-.32*f,2.26-.22*f,.64+f*.68,1.21-f*.12,.81-f*.06,1.04);let c=new i;for(let f of[-1,1])c.tri([-.46,0,0],[f*2.21,1,2.25],[.53,0,.33],uo);let d=yn(n,c);d.position.set(-1.94,1,4.6),a.push(f=>d.rotation.x=Qt(f*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1])r(ze,o*4,7.7,8.64,2.35,2.57,1.33),r(vn,o*4,7.7,9.81,.63,1.93,.61),s.part("cone",Oh,o*5,16,0,3,11,3);for(let o=0;o<8;o++){let h=new i,l=o*zh/4,c=[0,-4,0];for(let f=1;f<=10;f++){let u=[0,-4+f*2.6,10*Qt(f*.33)];h.bar(f%2?Oh:"#882957",c,u,3.4-.3*f),h.part("ball","#fa926c",0,u[1],u[2]-3.4+.3*f,1.45-.103*f,1.3-.08*f,.55),c=u}let d=yn(n,h);d.position.set(Qt(l)*12,-2,Pn(l)*12),a.push(f=>d.rotation.set(.23*Qt(.71*f+o),l,.32*Pn(.88*f+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let h=new i,l=5.2-o*.19;h.part("round","#186875",0,0,0,l,l,4.2),h.part("ball",uo,0,.45,0,l*1.03,l*.8,1.13),h.part("cone",ze,0,l+.9,0,l*.4,4,l*.35);let c=yn(n,h);a.push(d=>c.position.set(4*Qt(d+o*.5),13*Math.exp(-o*.3)+4.5*Qt(d*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(ti,[o*3,3,-1],[o*6,11,-7],1.12),r(ze,o*4.1,2.24,4.48,1.7,1.4,1.2),r(vn,o*4.2,2.2,5.47,.56,1,.53),s.bar(ze,[o*3,-1,9],[o*12,-3,14],.39);for(let h=0;h<4;h++)s.part("cone",ti,o*4,-3,h*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(vn,6*o,4,34,1.46,1.52,1.2);for(let h=0;h<2;h++)r("#52856c",o*23,0,16-34*h,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let h=Qt(o*3)*11,l=Pn(o*1.4)*11,c=22+Qt(o)*4;s.bar("#815034",[h,12,l],[h+2,c,l],.83);for(let d=0;d<8;d++)s.tri([h+2,c,l],[h+2+7*Pn(d*.79),c-1,l+7*Qt(d*.79)],[h+2+3*Pn(d*.79+.5),c+2,l+3*Qt(d*.79+.5)],d%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",h=o?"#315581":"#486780";r(h,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",h,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],h);let l=new i,c=new i;for(let f of[-1,1]){if(s.tri([f*2,0,3],[f*(o?9:6),-.95,-4],[f*2,-1,-3],h),r(vn,2.27*f,.23,6.39,.41,.45,.46),l.tri([0,0,1],o?[f*6,0,-3]:[0,f*5,-3],[0,0,-2],h),!o)for(let u=0;u<3;u++)s.bar(vn,[f*3.09,.77,u*.6+1],[f*3,-.76,u*.6+1.3],.095);if(o)for(let u=0;u<11;u++)c.part("ball","#c1faff",f*.025*u*u,1.3*u-.087*u*u,Qt(u)*.49,.19+u*.026,.53,.22+u*.04)}let d=yn(n,l);if(d.position.z=-12,a.push(f=>{o?d.rotation.x=.5*Qt(f):d.rotation.y=.74*Qt(f*2.53)}),o){let f=yn(n,c);f.position.set(0,2.55,3),a.push(u=>f.scale.setScalar(Math.max(.001,1.74*Qt(u*.79)-.72))),n.scale.setScalar(2.17)}}return yn(n,s),n.userData.tick=o=>{for(let h of a)h(o)},n}function Tg(i,t){let e=new pe,n=new i,s=t==="dragon",r=t==="griffin",a=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",h=a?"#ab76e1":s?ze:ti,l=(u,...g)=>n.part("round",u,...g);l(o,0,0,0,1.38,1.58,3.29),n.bar(o,[0,0,1.4],[0,2.61,3],1),l(h,0,1.53,1.83,1.13,2.08,.84),l(r?ti:o,0,2.85,3.15,1.14,1.26,1.57),r?(n.part("ball",ze,0,2.57,4.61,.89,.7,1.17),n.part("cone",ze,0,2.19,5.21,.38,1.22,.43)):l(a?"#f5cfcf":o,0,2.33,4.41,.87,.78,1.14),a&&n.part("cone",ze,0,5.12,3.8,.34,3,.37);let c=[];for(let u of[-1,1]){l(vn,u*.92,3.12,3.79,.19,.23,.21),l(ti,u*.98,3.19,3.92,.07,.08,.07),n.part("cone",s?ti:o,u*.67,4,2.64,.41,1.79,.52);for(let g=0;g<2;g++){let x=new i;x.bar(o,[0,0,0],[0,-1.7,g?-.34:.31],.41),x.bar(o,[0,-1.7,g?-.34:.31],[0,-3.05,0],.27),x.part("ball",s?vn:ze,0,-3.12,.19,.42,.33,.54);let m=yn(e,x);m.position.set(u*.84,-.4,g?1.94:-1.96),c.push(p=>m.rotation.x=a?u*(g?1:-1)*.36*Qt(p*3):.91+.12*Qt(p*2+g))}if(!a){let g=new i;for(let m=0;m<9;m++){let p=E=>[u*(4+7*Qt(E*.26)),1.52*Qt(E*.48),3-E*.95],y=E=>[0,0,1.6-.42*E],v=p(m),_=p(m+1);g.tri(y(m),v,y(m+1),o),g.tri(y(m+1),v,_,s?"#da5242":"#90432c"),g.tri(v,[v[0]+u*1.22,v[1]-.15,v[2]-1.17],_,r?ti:ze),m%2===0&&g.bar(s?vn:ze,y(m),v,.094)}let x=yn(e,g);x.position.y=.84,c.push(m=>x.rotation.z=u*(.22+.6*Qt(m*(s?1.8:2.7))))}}let d=new i;for(let u=0;u<(s?12:6);u++){let g=.85-u*(s?.052:.09);d.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][u%3]:o,0,a?-u*.51:.19*u,-u*(a?.27:.78),g,g,.98),s&&d.part("cone",ze,0,.19*u+g,-u*.78,.47,1.42,.47)}let f=yn(e,d);return f.position.z=-2.46,yn(e,n),e.userData.tick=u=>{f.rotation.y=.36*Qt(u*1.86);for(let g of c)g(u)},e}function Eg(i,t){let e=[];for(let s=0;s<14;s++){let r=new pe;for(let a of[-1,1]){let o=new t;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?vn:ti),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],vn),yn(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let h=(s+n)/34,l=Math.floor(h),c=h-l,d=Qt(l*517+n)*zh,f=Pn(d),u=Qt(d),g=7+Math.floor(8*(.5+.499*Qt(l*183+n)));for(let[x,m]of e.entries()){if(m.visible=x<g&&c<.39,!m.visible)continue;let p=(c-.19)*1570-6*x,y=(x%2?1:-1)*(3+x*3)+Qt(l+n)*60;m.position.set(r+f*p-u*y,a+36+Qt(x*4.2)*6+1.37*Qt(s+x),o+u*p+f*y),m.rotation.y=Lc(f,u),m.children[0].rotation.z=.66*Qt(s*10+x),m.children[1].rotation.z=-m.children[0].rotation.z}}}function kh(i,t,e,n,s){let r=Sg(n,s),a=Eg(i,t),o=new Map;function h(u,g=0){let x=u==="mermaid"?u+g:u;if(!o.has(x)){let p=u in Uc?Tg(t,u):wg(t,u,g);i.add(p),o.set(x,p)}let m=o.get(x);return m.visible=!0,m}let l,c;function d(u,g){let x=Math.floor(u/1500),m=Math.floor(g/1500),p=Math.imul(x,73856093)^Math.imul(m,19349663);if(p!==l){l=p,c=null;let y=Math.abs(Math.sin(p*1e-4)*12345)%1,v=x*1500+750,_=m*1500+750;y<.36&&s(v,_).offshore>480&&!r.some(E=>bs(v-E.x,_-E.z)<1100)&&(c={kind:y<.16?"shark":y<.26?"whale":y<.3?"kraken":y<.34?"serpent":"isleback",x:v,z:_,size:.72+Math.abs(p)%10*.074})}return r.find(y=>bs(y.x-u,y.z-g)<580)||c}function f(u,g,x,m,p){a(u,x,m,p);for(let A of o.values())A.visible=!1;if(g?.culture){let A=po(g);if(!A)return;let b=g.sites.find(B=>B.kind==="town"&&bs(B.x+g.x-x,B.z+g.y-p)<252);if(!b)return;let S=h(A),R=A==="unicorn",V=A==="dragon",k=u*(R?.39:V?.18:.26)+(R?-.71:g.id*.07),F=R?3.2:V?64:52,L=R?9:38,I=b.x+F*Qt(k),G=b.z+(R?20:-22)+L*Pn(k),z=R?1.04:V?2.37:1.74;S.scale.setScalar(z),S.position.set(g.x+I,e(g,I,G)+(R?3.87:V?58+6*Qt(k*2):49+4*Qt(k*2)),g.y+G),S.rotation.set(0,Lc(F*Pn(k),-L*Qt(k)),R?0:-.2,"YXZ"),S.userData.tick(u);return}if(g)return;let y=d(x,p);if(!y)return;let v=bs(y.x-x,y.z-p);if(v>560)return;let{kind:_,size:E}=y,M=h(_,y.id),w=u*(_==="shark"?.34:.13);if(_==="mermaid")M.position.set(y.x,.19*Qt(u*1.72),y.z),M.rotation.y=.25*Qt(u*.71);else{let A=_==="shark"||_==="whale"||_==="serpent";M.scale.setScalar(E*(_==="whale"?2.17:1));let b=A?31*Qt(w):0,S=A?12*Pn(w):0;M.position.set(y.x+b,(_==="shark"?-1.45:0)+E*.92*Qt(u*1.14)-Math.max(0,v-410)*.35,y.z+S),M.rotation.y=A?Lc(31*Pn(w),-12*Qt(w)):.29*Qt(u*.44)}M.userData.tick(u)}return f.sites=r,f}var Ms=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,a,o,h,l,c])=>({name:i,stone:new zt(t),fog:new zt(e),sky:new zt(n),glow:new zt(s),dark:r,magic:a,play:o,red:h,mist:l,speed:c,power:Math.min(1,r+a)})),$s=Ms[0],Bh=["104","405","210","540","012","074","620","746","081","502","018","041"],Ag={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857"},Nc=new Map;function Cg(i,t,e){if(e===0||i===t)return Ms[i];if(e===512)return Ms[t];let n=(i*10+t)*513+e;if(Nc.has(n))return Nc.get(n);let s=e/512,r=s*s*(3-2*s),a=Ms[i],o=Ms[t],h={name:r<.5?a.name:o.name};for(let l of["stone","fog","sky","glow"])h[l]=a[l].clone().lerp(o[l],r);for(let l of["dark","magic","play","red","mist","speed","power"])h[l]=a[l]+(o[l]-a[l])*r;return Nc.set(n,h),h}function Vh(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=Ag[i.id]||Bh[(i.id*7+Math.floor(i.id/5))%Bh.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function rn(i,t,e){if(!i?.culture)return $s;let{u:n,v:s,order:r}=i.zones??=Vh(i),a=t/i.w,o=e/i.h,h=o*n-a*s,l=a*n+o*s+.105*Math.sin(7*h)+.055*Math.sin(13*h+3*a*o),c=Math.min(512,Math.round(Math.abs(l)*1100));return Cg(r[1],r[l>0?0:2],c)}function Hh(i){if(!i.culture)return"";let{order:t}=i.zones??=Vh(i);return t.map(e=>Ms[e].name).join(" \xB7 ")}var Rg={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function Dn(i){if(!i.paint){let t=Rg[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function We(i,t,e,n,s,r,a,o,h=!1,l="house"){let c=t.culture,d=rn(t,e,s),[f,u,g,x,m]=Dn(t).map((P,Y)=>{let Q=new zt(P);return Y===4?Q.lerp(d.glow,d.power*.88):Q.lerp(d.stone,d.power*(Y===1?.14:.42)).multiplyScalar(1-d.dark*.68)}),p="#28253a",y=new zt("#ffb752").lerp(d.glow,d.power).multiplyScalar(1+d.power*.65),v=(...P)=>P.includes(c),{sin:_,cos:E,PI:M}=Math,w=E(r),A=_(r),b=t.wet||v("malay"),S=v("arctic","ger"),R=b?2.35:t.cold?.75:.28,V=(P,Y,Q)=>[e+a*(P*w+Q*A),n+a*(Y+R),s+a*(Q*w-P*A)],k=(P,Y,Q,at,H,gt,dt,vt)=>i.part(P,Y,...V(Q,at,H),a*gt,a*dt,a*vt,r),F=(...P)=>k("box",...P),L=(P,Y,Q,at,H,gt)=>k("cylinder",P,Y,Q,at,H,gt,H),I=(P,Y,Q,at)=>i.bar(P,V(...Y),V(...Q),a*at),G=(P,Y,Q,at)=>i.tri(V(...Y),V(...Q),V(...at),P),z=(P,Y,Q,at,H)=>{G(P,Y,Q,at),G(P,Q,at,H)},B=l==="shed"?1:c==="loft"?h?6:3+t.id%2:v("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:h||v("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,T=B*8+1,U=(P,Y,Q)=>k("roof",Q,0,P+Y*.32,0,Y*1.38,Y*.64,Y*1.32),N=(P,Y,Q,at=9,H=9)=>{for(let gt of[-1,1])G(f,[-7,P,7*gt],[7,P,7*gt],[0,P+Y,7*gt]),z(Q,[at*gt,P,-H],[at*gt,P,H],[0,P+Y,-H],[0,P+Y,H]),o&&I(u,[at*gt,P,H],[0,P+Y,H],.39);F(u,0,P+Y,0,.75,.75,H*2+.4)},X=d.dark,W=d.magic,q=d.play,nt=.5+.5*_(e*31+s*.37);if(o&&X>.08)for(let P of[-1,1]){let Y=6.6*P,Q=Math.min(13,T),at=v("longhouse","arctic","hale")?10.2:8.1,H=X*(4+nt*7);I(u,[Y,0,at],[Y+P*X,Q*.64,at+.35],.36),I(u,[Y+P*X,Q*.64,at+.35],[Y-.9*P,Q,at],.32),I(u,[Y-.9*P,Q,at],[Y+2*P*X,Q+H,at+.6],.26),G(u,[Y,Q+H*.4,at],[Y+P*X,Q+H*.62,at],[Y-P*3*X,Q+H*1.13,at]),X>.35&&(I(u,[Y,Q,at],[Y-P*1.8,Q-2,at+.43],.12),k("ball",y,Y-P*1.8,Q-2.5,at+.43,.52*X,1.14*X,.52*X))}if(o&&W>.07){let P=v("longhouse","arctic","hale")?10.45:8.35;for(let Y of[-1,1]){let Q=6.4+W*(2+nt*4);I(m,[Y*3.5,.2,P],[Y*3.5,6.4,P],.18),I(m,[Y*3.5,6.4,P],[0,Q,P],.19),q>.18&&k("ball",Y===1?y:x,Y*3.5,7,P,1.16*q,1.48*q,1.16*q)}k("ball",y,0,6.4+W*(2+nt*4),P,.85*W,1.65*W,.85*W)}if(b){F(u,0,-.32,0,16,.72,15);for(let P of[-6,0,6])for(let Y of[-6,6])F(u,P,-3,Y,1,6,1);if(o)for(let P=0;P<4;P++)F(u,0,-.55*P-.32,7.7+P*.78,4.6,.62,.95)}else F(t.cold?"#798da2":u,0,-1.6,0,15.2,3.35,14.2);if(c==="shelter"){for(let P of[-1,1])k("ball",f,5*P,3,0,4,7,8);k("ball",g,0,9,-1,11,5,10),F(p,0,4,-4,11,8,4),o&&(G(x,[-6,0,7],[0,9,4],[1,0,8]),I(u,[6,0,8],[0,10,4],.43),I(u,[-6,0,8],[0,10,4],.43),k("cone",y,3,1.1,6,1.2,2.6,1.2));return}if(S){if(c==="ger"){L(f,0,3.6,0,8,7.2),k("cone",g,0,10,0,8.6,6.5,8.6),L(u,0,13,0,1.9,1.1);for(let P of[1,6.4,7.1])L(P===6.4?x:u,0,P,0,8.15,.45);if(o)for(let P=0;P<12;P++)I(u,[7.9*_(P*M/6),7,7.9*E(P*M/6)],[0,13,0],.1)}else{if(k("round",g,0,.25,0,9.3,10,9.3),o)for(let P=1;P<5;P++)L(f,0,P*1.75,0,9.15*Math.sqrt(1-(P*.17)**2),.31);F(f,0,2.3,7,6.4,4.6,6),k("round",g,0,4,7,3.35,2.1,3.6)}F(u,0,2.8,c==="ger"?8:10,4.6,5.8,.6),F(c==="ger"?m:p,0,2.4,c==="ger"?8.4:10.4,3.4,4.9,.4);return}if(c==="longhouse"){F(f,0,3,0,12,6,20);for(let P=0;P<8;P++){let Y=(Q,at)=>[6.3*E(Q*M/8),6+6*_(Q*M/8),at];z(P%2?f:g,Y(P,-10),Y(P,10),Y(P+1,-10),Y(P+1,10));for(let Q of[-1,1])G(f,Y(P,Q*10),Y(P+1,Q*10),[0,6,Q*10]);if(o)for(let Q=-10;Q<=10;Q+=5)I(u,Y(P,Q),Y(P+1,Q),.18)}F(p,0,3,10,4,6,.5);return}if(c==="hale"){F("#494944",0,-.25,0,16,.84,15);for(let P of[-1,1])for(let Y of[-6,0,6])L(u,6*P,4,Y,.45,8);if(F(f,0,3,-6,13,6,1),N(6,10,g,10,10),o)for(let P=-9;P<=9;P+=2)for(let Y of[-1,1])I(m,[0,16,P],[Y*10,5.4,P],.16);return}F(f,0,T/2,0,15,T,14);let rt=t.wet?10.3:9;if(o){F(u,0,.72,0,15.45,1.44,14.44),F(t.cold?"#dee9f5":m,0,1.46,0,15.66,.22,14.67),F(u,0,T-.33,0,15.93,.49,14.83);for(let P=0;P<B;P++){let Y=P*8+4;P&&F(u,0,Y-4,0,15.4,.55,14.4);for(let Q of[-1,1]){let at=v("loft","white")?4.35:v("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;F(u,Q*4.65,Y,7.11,at+.6,4.45,.33),F(d.power>.35?y:t.dry?p:(P+t.id)%2?y:"#6fb5cf",Q*4.65,Y,7.34,at,3.9,.19);let H=(mt,Ot,Mt)=>[Q*mt,Y+Ot,Mt],gt=(mt,Ot,Mt,O,C,K)=>z(K,H(mt,O,Ot),H(mt,C,Ot),H(mt,O,Mt),H(mt,C,Mt)),dt=at*.56;F(u,Q*7.6,Y,0,.4,4.5,at+.5);let vt=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(gt(7.83,-dt,dt,-1.94,1.94,p),gt(7.85,-dt+.15,dt-.15,-1.45,1.81,vt),G(t.dry?"#825943":"#b4d9e2",H(7.88,1.8,-dt+.16),H(7.88,.16,-dt+.16),H(7.88,1.8,dt-.16)),gt(7.91,-.093,.093,-1.93,1.92,u),gt(7.91,-dt,dt,.45,.66,u),at>2&&(F(t.cold?"#f2f4ff":m,Q*7.84,Y-2.15,0,1.21,.28,at+1.31),F(u,Q*7.81,Y+2.28,0,.96,.43,at+1.1)),P===0&&!t.cold&&!t.dry&&v("edo","han","guild","tudor","paraty","salon","colonial","roma")){F(u,Q*8,Y-2.51,0,1.26,.76,at+.53);for(let mt=0;mt<6;mt++){let Ot=(mt-2.5)*.56,Mt=-1.97+_(e+mt)*.24;G(mt%2?"#418457":"#65ad42",H(8.2,-2.12,Ot-.42),H(8.2,-2.15,Ot+.41),H(8.65,Mt+.59,Ot)),G(mt%3?"#ff6277":"#ffc358",H(8.73,Mt,Ot-.29),H(8.73,Mt+.37,Ot+.24),H(8.73,Mt-.24,Ot+.17))}}F(u,Q*4,Y,-7.15,at,4,.45),at>2&&F(u,Q*4.65,Y,7.5,.25,4,.2),v("tudor","guild","edo","han","loft","rus","colonial","salon")&&F(u,Q*7.2,Y,7.12,.55,9,.62)}}F(u,0,3.1,7.12,4.7,6.4,.64),F(c==="swahili"?u:x,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&F(g,0,7.35,8.4,13,.45,3.3),t.cold&&(F(m,0,3,8.2,5,6.5,2.4),F(u,0,2.7,9.53,3.6,5.7,.3))}let ht=(P,Y=g,Q=16)=>F(Y,0,P,0,Q,.91,Q-.5),_t=(P,Y,Q)=>{for(let at=0;at<Y;at++){let H=16-at*12/Y;F(at%2?Q:f,0,P+2+at*4,0,H,4,H),ht(P+4+at*4,at%2?m:u,H+.7)}};switch(c){case"nile":ht(T,x),ht(T+1,m,17);for(let P of[-1,1]){let Y=P*6;F(f,Y,T*.52,7.7,4,T+3,3),F(u,Y,T+2,7.7,4.5,.7,3.5),h&&(L(m,Y,T+6,7.7,.76,9),k("cone",m,Y,T+11,7.7,1,2,1))}F(x,0,7,8,9,1,1),k("ball",m,0,8,8,.95,.95,.5);break;case"sumer":if(_t(T,h?5:2,g),o)for(let P=-2;P<=2;P++)F(u,P*3,T-1,7.6,1,.9,1.45);break;case"babel":ht(T,m),ht(T-2,x),ht(1,m);for(let P=-3;P<=3;P++)F(P%2?g:x,P*2,T+1,6,1.3,2,2);for(let P of[-1,1]){F(g,P*6,T/2+2,7.7,3,T+5,3);for(let Y=3;Y<T+4;Y+=4)k("ball",m,P*6,Y,9.24,1,.72,.24)}h&&_t(T+2,3,x);break;case"hellas":case"roma":case"salon":ht(T,m,18);for(let P of[-7,-3,3,7])L(m,P,T/2,9,.53,T),F(m,P,T-.65,9,1.65,1,1.65),L(m,P,.5,9,.89,.85);if(F(m,0,T,8,18,1.4,5),c==="hellas")N(T+1,4.2,g,9.6,10.4),G(m,[-9,T+1,10.3],[9,T+1,10.3],[0,T+5,10.3]),G(x,[-6,T+1.55,10.4],[6,T+1.55,10.4],[0,T+4.3,10.4]);else if(c==="roma"){if(U(T+1,10,g),o)for(let P of[-5,0,5])k("round",u,P,T-2.6,7.8,2,2.35,.52),k("round",m,P,T-2.9,8,1.53,2,.55);h&&k("round","#28857e",0,T+5,0,6,8,6)}else{F(g,0,T+2,0,14,4,13),U(T+4,8,g);for(let P of[-4,0,4])F(m,P,T+2,6.7,2.3,3,1);h&&k("round",x,0,T+8,0,4,5,4)}break;case"pueblo":ht(T,f),F(f,-2,T+3,-2,10,7,10),F(u,-2,T+3,3.2,2.2,3.4,.3);for(let P=-3;P<=3;P++)L(g,P*2,T,7,.38,1.5);if(o){for(let P of[3,5])I(u,[P,0,10],[P,T+3,6.5],.23);for(let P=1;P<10;P++)F(u,4,P,10-P*.29,2.4,.25,.4)}break;case"sahel":ht(T,f);for(let P of[-6,-2.5,2.5,6]){F(g,P,T/2,7.3,1.2,T+3,1.8),k("cone",f,P,T+2,7.3,1.15,3,1.15);for(let Y=2;Y<T;Y+=3)F(u,P,Y,8.5,.48,.46,2.4)}h&&k("cliff",g,0,T+6,0,4,13,4);break;case"swahili":case"stone":case"wind":ht(T,f);for(let P of[-1,1])F(u,P*2.4,3.6,7.7,.7,7.3,.82);if(F(u,0,7.4,7.7,5.8,.8,.8),c==="swahili"){if(o)for(let P of[-1,1])for(let Y=1;Y<=5;Y++)k("ball",m,P*1.25,Y,7.88,.14,.14,.17);F(u,0,T,8,16,.8,4);for(let P=-7;P<=7;P++)F(u,P,T+1,9.8,.28,2,.31)}else if(c==="wind"){F(f,3,T+6,0,6,13,5);for(let P=-1;P<=1;P++)F(p,3+1.6*P,T+8,2.6,.98,6,.32);F(u,3,T+12,0,7,1,6),k("round",g,-3,T,0,4,4,4)}else if(k("round",g,0,T,0,7,4.3,6),o)for(let P=1;P<T;P+=1.4)F("#c5ab87",0,P,0,15.08,.14,14.05);break;case"white":for(let P=0;P<=B;P++)F(f,0,P*8+.3,1,16,1,18),k("cylinder",f,5,P*8+.3,7,3.1,1,3.1),P<B&&F("#274b61",0,P*8+5,7.6,14,1.9,.3);F(f,-3,T+1,0,6,3,9);break;case"loft":if(ht(T,u),ht(T+.8,g,17),o)for(let P=0;P<B;P++){F(u,0,P*8+1,8.4,6,.36,2);for(let Y of[-2.6,2.6])I(u,[Y,P*8+1,9],[Y,(P+1)*8+1,9],.17);I(u,[-2.6,P*8+1,9],[2.6,(P+1)*8+1,9],.25)}if(h||e%3>1){for(let P of[-1,1])for(let Y of[-1,1])F(u,2.5*P,T+3,2.5*Y,.6,6,.6);L("#995136",0,T+8,0,4,7);for(let P of[5,10])L(u,0,T+P,0,4.2,.44);k("cone",g,0,T+13,0,4.5,3,4.5)}else L(f,4,T+7,-4,1.4,16);break;case"han":case"edo":for(let P=0;P<(c==="han"?2:1)+(h?1:0);P++){let Y=T+P*5,Q=rt-P*1.4;P&&F(f,0,Y-2,0,1.46*Q,5,1.4*Q),F(u,0,Y,0,2*Q,1,2*Q),U(Y+.4,Q,g);for(let at of[-1,1])for(let H of[-1,1])G(g,[at*Q,Y,H*4],[at*4,Y,H*Q],[at*(Q+1),Y+(c==="han"?4:2),H*(Q+1)]),o&&F(x,at*.8*Q,Y-.65,H*.8*Q,2,1.3,2)}if(o){for(let P of[-1,1])if(k("round",x,P*3,6.5,8.2,.72,1.23,.72),c==="edo")for(let Y=0;Y<5;Y++)F(u,P*(3.2+Y*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":_t(T,h?5:2,c==="khmer"?g:x);for(let P=-2;P<=2;P++)P&&F(u,P*3.2,T/2,7.6,1,T,1.3),o&&k("ball",m,P*2,T+2,7.3,.95,1.21,.82);k("round",m,0,T+(h?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":N(T,c==="ranch"?4:6,g,9.5,rt),F(g,0,7.5,8.7,17,.68,4.7);for(let P of[-7,-3,3,7])F(c==="paraty"?u:m,P,3.65,10.5,.54,7.4,.54);if(c==="ranch"){if(F(u,5,T+3,-3,2.2,9,2.2),o)for(let P=1;P<9;P++)F(m,0,P,-7.05,15,.12,.14)}else if(c==="paraty"){for(let P of[-1,1])for(let Y of[-1,1])F(x,4.65*P+Y*1.98,4,7.54,1.1,4.2,.48);ht(T,u)}else F(m,-5,T+3,-3,2.4,11,2.4);break;case"andean":N(T,9,g,9.3,rt);for(let P=1;P<9;P+=1.8)F(u,0,P,0,15.2,.14,14.15);for(let P of[-1,1])I(u,[2.35*P,0,8.15],[1.58*P,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":N(T,c==="oar"?5:10,g,10,10);for(let P of[-1,1])I(u,[P*9,T,10],[-P*2,T+(c==="oar"?7:13),10],.44),c==="fjord"&&k("cylinder",x,P*4,5,8,1.8,.6,1.8),c==="oar"&&I(m,[P*7,1,8],[P*4,T+4,9],.32),c==="malay"&&G(x,[P*8,T,10],[0,T+10,10],[P*5,T+9,10]);break;case"rus":if(N(T,10,g),o)for(let P=1;P<T;P+=1.3)F(u,0,P,0,15.5,.38,14.2);h&&(L(m,0,T+10,0,3.4,8),k("round",x,0,T+15,0,5,5,5),k("cone",x,0,T+20,0,4,8,4),L(m,0,T+24,0,.26,5));break;case"tudor":case"guild":N(T,11,g);for(let P of[-1,1])I(u,[7*P,T,7.5],[0,T+9,7.5],.35);if(c==="tudor"){for(let P=-2;P<=2;P++)F(u,2.1*P,T+2,7.4,.55,5,.61);for(let P of[-1,1])I(u,[7*P,8,7.8],[2*P,T,7.8],.34)}else h&&(L(u,0,T+10,0,3,9),k("cone",g,0,T+21,0,4,14,4));break}}var{cos:bn,sin:Mn,PI:Ss,hypot:Ig}=Math,ei="#67412e",Ae="#fff0bd",Ln="#efb64d",go="#292336",Gh=["#f04b31","#ffba25","#92bf43","#9e5585"],Fc=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function mo(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function Xh(i,t,e,n,s,r){let[,a,o,h]=Dn(t),c=rn(t,e,n).glow.clone().multiplyScalar(1.55);for(let d of[-1,1])for(let f of[-1,1]){let u=e+d*10.7,g=n+f*13.6,x=s(u,g);if(roadDistance(t,u,g)<6||coastDistance(t,u,g)<18)continue;let m=(E,M,w)=>[u+d*E,x+M,g+w],p=(E,M,w,A,b,...S)=>i.part(E,M,...m(w,A,b),...S),y=(E,...M)=>p("box",E,...M),v=(t.id+3*d+f+8)%5,_=d===f?h:Fc[v];if(r&&d!==f){for(let E of[-1,1]){p("cliff",a,0,1,E*1.34,1,2.5,1);for(let M of[.35,1.73])p("cylinder",go,0,M,E*1.34,1.02,.19,1.02)}i.blocks.push([u,g,2.45]);continue}for(let E of[-1,1])i.bar(a,m(-2,0,E*3.6),m(-2,5.8,E*3.6),.15),i.bar(a,m(2,0,E*3.6),m(2,7.3,E*3.6),.17),i.bar(ei,m(-2,5.8,E*3.6),m(2,7.3,E*3.6),.15);for(let E=0;E<8;E++){let M=E-4,w=E%2?Ae:_;mo(i,m(-2.4,5.7,M),m(2.45,7.51,M),m(2.45,7.51,M+1),m(-2.4,5.7,M+1),w),i.tri(m(-2.4,5.7,M),m(-2.4,5.7,M+1),m(-2.4,5,M+.5),w)}y(a,-.9,.92,0,2.3,2,7);for(let E of[.32,1.91])y(Ln,-2.11,E,0,.15,.12,7.1);for(let E=-1;E<=1;E++){y("#b07642",-1,2.1,E*2.23,2,.42,2.11);let M=Gh[(v+E+1)%4];for(let w=0;w<5;w++)p("ball",M,-1+.49*bn(w*1.57),w===4?2.99:2.53,E*2.23+.5*Mn(w*1.57),.41,.39,.4)}p("ball",c,-2.15,4.68,3.61,.52,.77,.52),p("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([u,g,3.97])}for(let d of[-1,1])for(let f of[-1,1]){let u=e+d*11.5,g=n+f*47,x=s(u,g);if(!(roadDistance(t,u,g)<7||coastDistance(t,u,g)<15)){i.part("cliff",a,u,x+1,g,1.8,2.4,1.8),i.part("cylinder",Ln,u,x+2,g,1.61,.15,1.61),r||(i.bar(a,[u,x+1,g],[u,x+9,g],.21),i.part("round",c,u,x+9,g,.81,1.3,.81),i.part("roof",o,u,x+10.4,g,1.41,1,1.41));for(let m=0;m<9;m++){let p=m*2.4,y=u+bn(p)*1.38,v=g+Mn(p)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",y,x+2.4,v,.89,.78,.89),i.part("ball",m%2?Ae:Gh[t.id%4],y,x+3.15,v,.47,.5,.46)}i.blocks.push([u,g,2.06])}}}function qh(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let l of[-5,0,5])for(let c of[-11,0,11])if(coastDistance(t,s+l,r+c)>-4)return!1;let a=Fc[(t.id+n+1)%5],o=(l,c,d)=>[l+s,c,d+r],h=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let l=1;l<h.length;l++){let c=(d,f,u)=>{let[g,x,m]=h[d];return o(x*f*(.73+.27*u),-1.3+u*(m+1.3),g)};for(let d of[-1,1]){for(let f=0;f<4;f++)mo(i,c(l,d,f/4),c(l-1,d,f/4),c(l-1,d,(f+1)/4),c(l,d,(f+1)/4),[ei,a,Ae,a][f]);i.bar(Ln,c(l,d,1),c(l-1,d,1),.14)}mo(i,c(l,1,1),c(l,-1,1),c(l-1,-1,1),c(l-1,1,1),"#bf8749")}i.bar(ei,o(0,1,0),o(0,19,0),.26),i.bar(ei,o(0,4,-8),o(0,4,7),.17);for(let l of[-1,1]){i.bar(go,o(0,17,0),o(0,3.3,l*9),.069);for(let c=0;c<6;c++){let d=(f,u)=>o(n*Mn(f*Ss/6)*1.14,4+f*2.08,l*(.3+u*(6-f)));mo(i,d(c,0),d(c,1),d(c+1,1),d(c+1,0),c===3||l<0&&c===1?a:Ae)}i.bar(ei,o(0,2.8,l*7),o(-n*7.2,2.5,l*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var Wh={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},Pg={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function ws(i){return Object.keys(Wh).find(t=>Wh[t].includes(i.id))||"human"}function Yh(i){return Pg[ws(i)]||""}var Dg=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]];function Lg(i,t,e,n){let s=new pe,r=new i,a=n==="centaur",o=n==="reef",h=n==="dwarf",l=n==="giant",c=o?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,d=Dg[c][(t+e.id)%6],f=["#543325","#232339","#853d30","#dfb770"][t%4],u=Fc[(t+e.id)%5],g=["#713321","#b36b32","#e4c5a7"][t%3],x=n==="broad"?1.62:n==="slender"?.68:h?1.25:1,m=n==="stride"?4.9:h?1.29:a?2.65:1.8,p=m-1.8+(a?.65:0),y=n==="reach"?2.98:1.4,v=(B,T,U,N,X,W,q,nt)=>{if(B==="ball"&&X>.5&&W<.34&&nt<.17){let rt=ht=>[U+W*bn(ht),N+p+q*Mn(ht),X];for(let ht=0;ht<6;ht++)r.tri([U,N+p,X+nt],rt(ht*Ss/3),rt((ht+1)*Ss/3),T)}else r.part(B,T,U,N+p,X,W,q,nt)},_=(B,T,U,N)=>{let X=[T[0]+N,T[1],T[2]],W=[U[0]+N,U[1],U[2]];for(let q=1;q<=6;q++){let nt=N*bn(q*Ss/3),rt=N*Mn(q*Ss/3),ht=[T[0]+nt,T[1],T[2]+rt],_t=[U[0]+nt,U[1],U[2]+rt];r.tri(X,ht,W,B),r.tri(W,ht,_t,B),X=ht,W=_t}},E=["#d4495e","#4677b4","#309588","#ec9051","#8063a7"][(t+e.id)%5],M=["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],w=o?"#205167":f,A=["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],b=o?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",S=(B,T=8)=>{for(let U=1;U<B.length;U++){let N=([rt,ht,_t],P)=>[ht*Mn(P),rt+p,_t*bn(P)],X=B[U-1],W=B[U],q=N(X,0),nt=N(W,0);for(let rt=1;rt<=T;rt++){let ht=2*Ss*rt/T,_t=N(X,ht),P=N(W,ht);r.tri(q,_t,nt,X[3]),r.tri(_t,P,nt,X[3]),q=_t,nt=P}}},R=(B,T,U,N)=>r.tri([T[0],T[1]+p,T[2]],[U[0],U[1]+p,U[2]],[N[0],N[1]+p,N[2]],B),V=a?2.1:h?1.65:e.cold?1.29:1.5,k=x*(t%3===1?1.13:1);S([[V,k,.79*x,M],[V+.11,k,.8*x,A],[V+.19,.98*k,.79*x,E],[2.22,.78*x,.67*x,M],[2.5,.76*x,.66*x,E],[3.23,.93*x,.71*x,E],[3.58,.74*x,.5*x,Ae],[3.84,.26,.27]]),n==="broad"&&v("round",E,0,2.88,0,1.54,.91,1.2),v("ball",Ln,0,2.36,.69*x,.21,.17,.12),v("ball",e.cold?Ae:M,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let B of[-1,1])R(A,[B*.87*x,3.58,.4],[B*.44*x,3.67,.72],[0,3.13,.78*x]),R(Ae,[B*.44*x,3.67,.72],[0,3.55,.79],[0,3.13,.78*x]),R(A,[0,3.22,.79*x],[B*.25,2.77,.77*x],[B*.07,2.87,.8*x]);v("ball",Ln,0,3.2,.84*x,.17,.17,.12),v("round",d,0,4.61,.04,1.02,1,.97),v("round",w,0,5.18,-.22,1.15,.85,1.07);for(let B of[-1,1]){if(v("ball",d,B*.96,4.44,0,.17,.26,.16),v("ball",Ae,B*.37,4.52,.92,.238,.241,.084),v("ball","#282139",B*.349,4.54,.997,.165,.222,.058),v("ball",b,B*.349,4.456,1.032,.124,.113,.039),v("ball","#fffdf0",B*.349-.047,4.623,1.054,.068,.079,.025),R("#291e30",[B*.15,4.675,1.042],[B*.66,4.73,.978],[B*.435,4.82,1.028]),v("ball",c===1?"#9d5257":"#e98c82",B*.61,4.275,.73,.132,.064,.053),R(w,[B*.66,5.36,.65],[B*1.063,5.12,.27],[B*.865,4.24,.59]),R(w,[B*.66,5.36,.65],[B*.865,4.24,.59],[B*.73,4.81,.76]),o){for(let T=0;T<3;T++){let U=4.23+p+T*.26;r.tri([B*.69,U,.17],[B*1.64,U+.29+T*.21,-.36],[B*.71,U+.39,0],"#ff945b"),v("ball",Ae,B*.57,4.36+T*.12,.64,.057,.042,.047)}v("ball",Ln,B*.84,4.09,0,.13,.23,.13),r.tri([0,2+p,-2.1],[B*1.05,2.4+p,-3.18],[0,2.06+p,-2.93],d)}(l||h||a)&&v("ball",Ln,B*.89,3.55,0,.42,.29,.51)}if(!h&&!l){R("#773e50",[-.166,4.152,.907],[0,4.083,.913],[.166,4.152,.907]);for(let B=-2;B<=2;B++){let T=B*.345,U=T-.19+t%3*.1,N=1.08-T*T*.54;R(w,[T-.27,5.41,N-.13],[T+.28,5.41,N-.13],[U,4.88+B%2*.075,N]),R(t%2?"#956962":"#977257",[T-.18,5.28,N-.052],[T+.02,5.28,N-.052],[U,5.12,N+.02])}t%3===2&&!o&&n!=="plume"&&v("round",w,0,4.51,-.85,1.05,1.21,.57)}if(n==="plume"){for(let B of[-1,1])for(let T=0;T<5;T++){let U=B*(1.4+T*.35),N=4.6-T*.44;r.bar(T%2?Ae:"#8acce9",[B*.44,3.21,-.63],[U,N,-1.73],.26),r.tri([B*.44,3.21,-.63],[U,N,-1.73],[U+B*.23,N+.79,-1.98],Ae)}v("cylinder",Ln,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let B of[-1,1]){r.bar(ei,[B*.49,5,0],[B*.91,6.92,-.14],.14),r.bar(ei,[B*.75,6.09,0],[B*1.54,6.45,0],.11);for(let[T,U]of[[.91,6.92],[1.54,6.45],[.48,5.93]])v("round",e.cold?Ae:"#80bf53",B*T,U,0,.43,.34,.41);v("ball","#fec451",B*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let B=-2;B<=2;B++)v("cone",B%2?"#55f1ed":"#c38bff",B*.38,5.86-.17*Math.abs(B),0,.34,2.1-.3*Math.abs(B),.34);for(let B of[-1,1])v("cliff","#6386b6",B*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){v("round",Ae,0,5.38,0,1.77,.31,1.61),v("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let B=0;B<8;B++)v("ball",Ae,1.37*Mn(B*.785),6.16,1.22*bn(B*.785),.24,.17,.24)}else if(o)v("cone","#ed6345",0,5.65,0,.43,1.37,.65),v("ball",d,0,2.16,-1.38,.49,.51,1.37);else if(l||h)if(v("round",f,0,3.99,.66,.79,.62,.47),v("ball",d,0,4.26,.97,.23,.17,.19),v("cliff",h?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),v("cylinder",Ln,0,5.17,0,1.12,.15,1.08),l)for(let B of[-1,1])v("cone",Ae,B*.85,5.83,0,.24,1.26,.24);else v("ball","#ffdd59",0,5.49,1,.28,.27,.16);else e.cold?(v("round",E,0,5.56,-.13,1.14,.72,1.05),v("ball",Ae,0,6.22,-.13,.32,.35,.31),v("cylinder",Ae,0,5.23,0,1.17,.24,1.15)):(t%2||e.dry)&&(v("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),v("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),v("cylinder",E,0,5.41,0,1.18,.16,1.18));a&&(r.part("round",g,0,2.78,-1.46,1.06,1.08,2.43),r.part("ball",g,0,2.79,-3,1.04,1.14,1.2),r.part("cliff",u,0,3.25,-1.58,1.16,1,1.18),r.part("cylinder",Ln,0,3.49,-1.58,1.17,.12,1.18),r.bar(f,[0,3.06,-3.66],[0,1.23,-4.78],.38));let F=Array(r.p.length).fill(0);function L(B,T,U){for(;F.length<r.p.length;)F.push(B,T,U)}for(let B of[-1,1]){for(let N of a?[0,-3]:[0]){let X=B*(a?.64:.4*x);_(a?g:go,[X,m,N],[X,.31,N],a?.28:.265),a||(_(ei,[X,.2,N],[X,.79,N],.316),r.part("ball",A,X,.79,N,.346,.097,.351)),r.part("ball",a?go:ei,X,.24,N+.1,.36,.28,.52),a&&r.part("ball",Ae,X,.68,N,.3,.32,.32),L(N?-B:B,m,N)}let T=-B*x,U=3.57+p;r.part("ball",E,T*.84,U-.24,0,.406,.408,.416),_(E,[T*.81,U-.17,0],[T*1.13,U-y*.72,0],.31),r.part("ball",A,T*1.11,U-y*.7,0,.38,.151,.362),_(d,[T*1.13,U-y*.72,0],[T*1.15,U-y,.2],.235),r.part("ball",e.cold?M:d,T*1.15,U-y,.2,.302,.357,.289),L(B,U,0)}let I=r.finish(),G=I.material.clone(),z={value:0};return I.geometry.setAttribute("hinge",new ce(F,3)),G.onBeforeCompile=B=>{B.uniforms.stride=z,B.vertexShader=`attribute vec3 hinge; uniform float stride;
`+B.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float a=hinge.x*stride;
   transformed.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*(position.yz-hinge.yz)+hinge.yz;
  `)},I.material=G,I.castShadow=!1,s.add(I),s.userData.stride=z,s.scale.setScalar((.88+.048*(t%4))*(l?2.13:h?.69:a?1.18:1)),s}function Ug(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(ws(i)==="giant"?.5:1)))}function Zh(i,t,e){let n=[],s,r;return(a,o,h,l)=>{let c=o?.districts.find(f=>["town","port","capital","farm","ward"].includes(f.kind)&&Ig(h-o.x-f.x,l-o.y-f.z)<(f.kind==="capital"?255:174));if(c&&s!==o){for(let f of n)i.remove(f),f.children[0].geometry.dispose(),f.children[0].material.dispose();s=o,r=ws(o)==="giant",n=[]}let d=c?Ug(o,c):0;for(;n.length<d;){let f=Lg(t,n.length,o,ws(o));n.push(f),i.add(f)}for(let[f,u]of n.entries()){if(u.visible=f<d,!u.visible)continue;let g=c.kind==="ward",x=c.kind==="farm",m=c.kind==="capital",p=g?c.end/2-3:x?44:m?94:f<6?45:c.kind==="port"?54:62,y=a*4.1/p+f*2.4+1.02,v=(r?3:4)*bn(y),_=p*Mn(y),E=m?f%3!==0:!x&&!g&&f%2,M=c.x+(E?_:v),w=c.z+(E?v:_);g&&([M,w]=c.point(p+6+_,v)),m&&(E?w+=f%3===1?-24:104:w+=43),x&&(w+=21);let A=Mn(5.2*a/u.scale.x+f)*(.11+.37*Math.abs(bn(y)));u.position.set(o.x+M,e(o,M,w)+.14,o.y+w),u.rotation.y=E?Math.atan2(p*bn(y),-4*Mn(y)):Math.atan2(-4*Mn(y),p*bn(y))+(g?Math.atan2(c.dx,c.dz):0),u.children[0].position.y=.075*Math.abs(A),u.userData.stride.value=A,u.scale.y=u.scale.x*(1+.012*bn(4*a+f))}}}var{sin:$e,cos:Sn,hypot:Ng,PI:Jh}=Math;function $h(i,t,e){function n(y){let v=new t,_=y?"#172238":"#407599",E="#e1fdff";v.part("round",_,0,0,0,1.12,1,3),v.part("round",E,0,-.41,.55,.92,.67,2.43),y||v.part("ball",_,0,-.17,2.99,.49,.29,.86),v.part("ball",_,0,0,-2.47,.59,.48,1.85),v.tri([0,.9,.55],[0,y?3:1.87,-1.14],[0,.71,-1.28],_);for(let M of[-1,1])v.tri([0,0,-3],[M*1.74,0,-4.3],[0,0,-4.14],_),v.tri([M*.8,0,1.1],[M*2,-.65,-.67],[M*.9,-.47,-.47],_),v.part("ball",y?E:"#142336",M*.87,.16,1.77,.105,y?.27:.09,y?.53:.13);return v.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let y of[-1,1])r.tri([0,0,.45],[y*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,y*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),h=new t;h.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let y of[-1,1]){for(let v=-1;v<=1;v++)h.bar("#cd361c",[y*.42,.34,v*.24],[y*1.22,0,v*.53],.094);h.part("ball","#ff7431",y*.81,.61,.64,.32,.31,.35),h.part("ball","#2f1e28",y*.25,.74,.31,.11,.15,.11)}let l=h.finish();function c(y){let v=new pe,_=["#ff9930","#66edf7","#36253c"][y];for(let E of[-1,1]){let M=new t,w=[.66,.98,1.67][y];M.tri([0,0,.34],[E*w,0,.64],[E*w*.7,0,-.22],_),M.tri([0,0,.36],[E*w*.71,0,-.22],[0,0,-.62],_),M.tri([0,0,.34],[E*w,0,.64],[E*w*.92,0,.83],y===1?"#dafefe":"#372036"),M.part("ball","#272535",0,0,0,.08,.09,y===1?.81:.44),v.add(M.finish())}return v}let d=[c(0),c(1),c(2)],f=[...s,...o,l,...d];for(let y of f)i.add(y),y.visible=!1;let u,g,x,m,p;return(y,v,_,E,M,w,A)=>{for(let z of f)z.visible=!1;if(v?.type==="ridge")return;let b=Ng(_-u,E-g);if((v!==x||u===void 0||b>(v?48:168))&&(p=y,u=_,g=E,x=v,m=w),!v){if(A<220)return;let z=7*Math.max(0,1-(y-p)*2,((b||0)-96)/60),B=Sn(u*8e-4+g*4e-4)>.32;for(let[T,U]of o.entries()){let N=(y+u*.003+g*.005+100)%8.3-T*.107;if(N>1.28||N<0)continue;let X=23+9*N+T*.8,W=9+6*$e(T*2.3),q=9.6*N*(1.28-N)-.37-z;U.visible=q>-.64,U.position.set(u+X*Sn(m)-W*$e(m),q,g+X*$e(m)+W*Sn(m)),U.rotation.set(-Math.atan2(9.6*(1.28-2*N),9),Jh/2-m,0,"YXZ")}for(let T=0;T<3;T++){if(T===2?!B:T<2&&B)continue;let U=s[T],N=y*(T===2?.64:1.34)+T*.49,X=34+25*$e(N*.51)+T*5,W=18*Sn(N*.51)-T*7,q=$e(N)*(T===2?2.7:3.64)-z;q<-.95||(U.position.set(u+X*Sn(m)-W*$e(m),q,g+X*$e(m)+W*Sn(m)),U.rotation.set(-.55*Sn(N),Jh/2-m+Math.atan2(18*$e(N*.51),25*Sn(N*.51)),0,"YXZ"),U.visible=!0)}return}let S=u-v.x,R=g-v.y;if(coastDistance(v,S,R)<36){let z=S+5*Sn(y*.81),B=R+5*$e(y*.63);coastDistance(v,z,B)>2&&!quay(v,z,B)&&!v.cold&&(l.visible=!0,l.position.set(v.x+z,e(v,z,B),v.y+B));return}if(v.cold)return;let k=M>.47?2:v.wet?1:0,F=y*(k===2?1.28:.71),L=d[k],I=S+10*$e(F),G=R+7*Sn(F*.71);L.position.set(v.x+I,e(v,I,G)+(k===2?11:2.5)+$e(F*2),v.y+G),L.visible=!0,L.rotation.y=Math.atan2(10*Sn(F),-4.97*$e(F*.71)),L.children[0].rotation.z=.83*$e(y*(k===1?36:13)),L.children[1].rotation.z=-L.children[0].rotation.z}}var Fg={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},on="#201d32",an="#fff1cb",jh="#ffb436",{sin:wn,cos:xi,hypot:js,PI:Og}=Math;function Kh(i,t,e){let[n,s]=t.split(":"),r="#"+s,a=(...x)=>x.includes(n),o=new pe,h=new i,l=[new i,new i],c=(x,...m)=>h.part("ball",x,...m),d=(...x)=>h.bar(...x);if(o.name=n,e){let x=a("ibis","crane","heron"),m=a("hornbill","macaw","puffin"),p=x?1.8:.69;c(r,0,0,0,.95,.39,.41),d(r,[.34,0,0],[p,.31,0],.16),c(r,p,.31,0,.39,.36,.35),c(m?jh:x?"#e34928":on,p+.44,.26,0,x||m?.57:.27,m?.29:.11,.15),c(a("macaw")?"#277fe6":r,-.96,0,0,.65,.13,.39);for(let y of[-1,1]){c(on,p+.1,.39,.31*y,.077,.077,.077),x&&d(on,[-.44,0,.12*y],[-2.1,-.13,.13*y],.045);let v=l[+(y>0)],_=[.46,0,0],E=[-.75,0,0],M=[.25,.25,1.45*y],w=[-.94,.18,1.52*y],A=[-.5,.04,2.65*y];v.tri(_,E,M,r),v.tri(E,w,M,a("macaw")?jh:r),v.tri(M,w,A,a("macaw","jay","roller")?"#1648a0":a("eagle","owl","pigeon")?an:on)}o.scale.setScalar(a("condor","eagle","vulture")?1.33:a("robin","swallow","honeycreeper")?.64:.93)}else{let x=a("elephant","mammoth"),m=a("shellback","pangolin","monitor","tortoise","gecko"),p=a("sheep","alpaca","poodle"),y=a("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),v=m?.42:y?1.93:1.29,_=v+(y?1.33:m?.14:.56),E=y?1.38:1.14,M=a("sunhare","snowhare","redpanda")?.63:x?1.52:a("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:a("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;o.scale.setScalar(M);let w=a("panda","fox","raccoon","horse","yak")?on:r;c(r,0,v,0,1.48,m?.45:x||p?1.03:.83,.79),d(r,[.61,v,0],[E,_,0],y?.42:.52),c(r,E,_,0,.69,.65,.64),c(a("lion","fox","cat","dog","horse","panda","llama")?an:r,E+.48,_-.17,0,.48,.35,.44),x||c(on,E+.87,_-.11,0,.14,.13,.23);for(let A of[-1,1]){for(let b of[-1,1]){let S=l[+(A*b>0)],R=b*(m?1.02:.82),V=A*(m?.66:.39);S.bar(w,[R,v,V],[R,.13,V],m?.15:x?.32:y?.13:.2),S.part("ball",on,R+.05,.13,V,x?.33:.24,.16,x?.34:.2)}if(a("raccoon","panda","badger")&&c(on,E+.27,_+.09,A*.49,.31,.26,.18),c(on,E+.4,_+.11,A*.51,.129,.154,.14),c("#ffffff",E+.45,_+.17,A*.628,.05,.05,.05),x)c(r,.78,_,A*.62,.52,.75,.34),d(an,[1.48,_-.28,A*.41],[2.38,_-.64,A*.52],.12),d(an,[2.38,_-.64,A*.52],[2.67,_-.36,A*.56],.08);else if(!m)if(a("fox","cat","dog","coyote","horse","donkey","hare")){let b=a("hare")?1.25:a("donkey")?.86:.62;h.part("cone",r,E-.13,_+.4+b*.34,A*.35,.29,b,.29)}else c(w,E-.23,_+.48,A*.42,.24,.25,.23);if(a("goat","ibex","gazelle","longhorn","yak","muskox","bison","elk","deer")){let b=a("longhorn","yak","muskox","bison"),S=[E-.38,_+(b?.62:1.38),A*(b?1.63:.67)];if(d(an,[E,_+.26,A*.36],S,.12),(b||a("deer","elk"))&&d(an,S,[E-.16,S[1]+.52,S[2]+A*.18],.074),a("deer","elk"))for(let R=0;R<2;R++)d(an,[E-.18,_+.81+R*.27,A*.54],[E+.21,_+1.19+R*.31,A*.65],.074)}if(a("gazelle","deer","longhorn","gecko","monitor","boar"))for(let b=0;b<4;b++)c(an,b*.46-.75,v+.2*(b%2),A*.7,.15,.13,.1)}if(x&&(d(r,[1.7,_,0],[2,.36,0],.25),d(r,[2,.36,0],[2.49,.47,0],.19)),a("sunhare","snowhare")){for(let A of[-1,1])c(r,E-.13,_+.97,A*.38,.25,.86,.24),c("#fba083",E+.02,_+1,A*.38,.14,.69,.15);c(an,-1.39,v+.27,0,.49,.51,.49)}if(a("pangolin")){for(let A=-3;A<=3;A++)for(let b of[-1,0,1])h.part("cone",A%2?"#945939":"#d89349",A*.38,v+.77-b*b*.28,b*.51,.42,.82,.46);d(r,[-1,v,0],[-2.8,.38,0],.39)}if(a("glowmoth"))for(let A of[-1,1])c("#30cfbe",.22,.39,A*.87,.93,.19,.89),c("#fff68c",.28,.53,A*1.09,.34,.1,.35),d(on,[.83,.53,0],[1.44,1.13,.45*A],.05);if(a("redpanda")){for(let A of[-1,1])c(an,E+.21,_+.28,A*.54,.27,.18,.16);for(let A=0;A<7;A++)c(A%2?an:r,-1.34-A*.27,v+.13*A,0,.39,.37,.37)}if(a("shellback")){c("#008377",-.15,v+.39,0,1.29,.91,.89);for(let A=-1;A<=1;A++)h.part("cone","#ffb47d",A*.5,v+1.29,0,.23,.81,.27)}if(p)for(let A=-1;A<=1;A++)c(r,A*.69,v+.43,0,.74,.76,.91);if(a("camel","bison","yak","muskox")&&c(r,a("camel")?-.2:.58,v+.59,0,.82,.83,.74),a("lion")&&c("#84391f",.78,_,0,.61,.99,.99),a("tortoise")&&c("#8e632c",-.17,v+.18,0,1.28,.73,.99),a("horse","donkey")&&d(on,[.24,v+.55,0],[1,_+.36,0],.28),a("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let A=m?.22:a("horse","donkey")?.54:v+1.02;for(let b=0;b<6;b++){let S=a("raccoon")&&b%2?on:a("fox")&&b>3?an:w;c(S,-1.18-b*.25,v+(A-v)*b/5,0,.35,a("fox")?.38:.2,a("fox")?.38:.2)}}}o.add(h.finish(),l[0].finish(),l[1].finish());let f=o.children[0].material.clone();for(let x of o.children)x.material=f;let u=new i;if(e)for(let x of[-1,1])u.tri([0,0,0],[x*.5,.13,-1.2],[x*.32,0,-3.2],"#a9ffff");else for(let x=-1;x<=1;x++)u.part("cone","#ffdf99",x*.46,.52,0,.18,1.2-.25*Math.abs(x),.17);let g=u.finish();return g.material=g.material.clone(),g.position.y=e?0:a("monitor","tortoise","gecko")?.81:a("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,o.add(g),o.userData.base=o.scale.x,o}function Qh(i,t,e,n){let s,r=[],a,o=[],h,l;function c(g){for(let x of r){t.remove(x),x.children[0].material.dispose(),x.children[3].material.dispose();for(let m of x.children)m.geometry.dispose()}if(s=g,a=null,o=[],r=g?Fg[g.culture].split(" ").map((x,m)=>Kh(i,x,m===2)):[],g){let x=g.cold?"snowhare:fff7ea":g.dry?"sunhare:f6c777":["coral","palm","canal"].includes(g.type)?"shellback:57b7af":["forest","sakura","pine"].includes(g.type)?"redpanda:de5626":["spore","crystal","sky"].includes(g.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let m of[1,.61]){let p=Kh(i,x,x.startsWith("glowmoth"));p.userData.base*=m,r.push(p)}}for(let x of r)x.visible=!1,t.add(x)}function d(g,x,m){h=x,l=m;let p=Math.round(x/384)*384,y=Math.round(m/384)*384,v=155,_=!1;for(let w of g.districts){let A=js(x-w.x,m-w.z);A<v&&(p=w.x,y=w.z,v=A,_=w.kind==="town")}if(!_&&v===155&&(js(p-x,y-m)>155||g.sites.some(w=>js(p-w.x,y-w.z)<305))){a="empty",o=[];return}let E=p+","+y;if(E===a)return;a=E,o=[];let M=n.get(g)?.blocks||[];for(let w of[-1,1])for(let[A,b]of[[8,w<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let S=p+A*w,R=y+b;if(coastDistance(g,S,R)<10||M.some(([k,F,L])=>(k-S)**2+(F-R)**2<(L+5.5)**2))continue;let V=e(g,S,R);if(!(Math.abs(V-e(g,S+3,R+3))>1.7||Math.abs(V-e(g,S-3,R-3))>1.7)){o[+(w>0)]=[S,R];break}}o[2]=[p,y,_];for(let[w,A]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let b=p+w,S=y+A;if(!(coastDistance(g,b,S)<17||M.some(([R,V,k])=>js(R-b,V-S)<k+10))&&!(Math.abs(e(g,b+5,S)-e(g,b-5,S))>3)){o[3]=[b,S],o[4]=[b+4,S+2];break}}}let f=0,u;return(g,x,m,p,y=$s)=>{f+=Math.min(.25,Math.max(0,g-(u??g)))*y.speed,u=g;let v=f,_=x?.culture?x:null;if(_!==s&&c(_),!_)return;let E=m-_.x,M=p-_.y;(!a||js(h-E,l-M)>12)&&d(_,E,M);for(let w=0;w<r.length;w++){let A=r[w],b=o[w];if(A.visible=!!b,!b)continue;let[S,R]=b,[V,k,F,L]=A.children,{dark:I,magic:G,play:z,power:B}=y,T=.5+.5*wn(2*v+w),U=V.material;if(U.color.setRGB(1,1,1).lerp(y.stone,B*.61),U.emissive&&U.emissive.copy(y.glow).multiplyScalar((.018+.058*T)*B),L.visible=B>.07,L.scale.setScalar(B*(.86+.17*T)),L.material.emissive&&L.material.emissive.copy(y.glow).multiplyScalar(.46+.54*T),A.scale.set(1+z*.21,1+I*.41+z*.12*wn(v*6),1+z*.21).multiplyScalar(A.userData.base),w===2||A.name==="glowmoth"){let N=v*.38+_.id+w,X=w>2?4:b[2]?6:22,W=S+X*wn(N),q=R+(w>2?4:22)*xi(N);A.position.set(_.x+W,e(_,W,q)+(w>2?4:b[2]?10:32)+2*wn(2*N),_.y+q),A.rotation.set(.16,Math.atan2(22*wn(N),X*xi(N)),.04*xi(N),"YXZ"),k.rotation.x=wn(7*v)*(.44+.29*xi(N*3)),F.rotation.x=-k.rotation.x}else{let N=v*(w?.53:.42)+(w>2?w*.3:w*Og)+_.id*.5,X=S+1.84*wn(N),W=R+2.53*xi(N),q=wn(v*(w?6:5)+w);A.position.set(_.x+X,e(_,X,W),_.y+W),A.rotation.y=Math.atan2(2.53*wn(N),1.84*xi(N)),A.position.y+=G*(.46+.42*wn(v*3+w))+z*Math.abs(q)*.74,V.position.y=.056*q*q,V.rotation.z=.047*wn(2*N),k.position.x=.18*q,F.position.x=-k.position.x,k.position.y=.13*Math.max(0,xi(v*(w?6:5)+w)),F.position.y=.13*Math.max(0,-xi(v*(w?6:5)+w))}}}}function tf(i,t,e,n,s,r,a,o){let{x:h,z:l}=e,c=e.kind==="capital",d=["forest","pine","snow","crystal"].includes(t.type),f=["han","edo"].includes(t.culture),u=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[g,x,m,p,y]=Dn(t),v="#ffbd40",_="#774434",E="#384157",M=(L,I)=>n(h+L,l+I),w=(L,I,G,z,B,T,U)=>i.part("box",L,h+I,G,l+z,B,T,U),A=(L,I,G)=>i.blocks.push([h+L,l+I,G]),b=(L,I,G,z,B,T)=>i.part("cylinder",L,h+I,G,l+z,B,T,B);function S(L,I,G){b(_,L,I+5,G,.28,12),i.tri([h+L,I+11,l+G],[h+L+11,I+9,l+G+2],[h+L,I+5,l+G],"#e43528")}if(e.kind==="port"){a(i,t,h,l,n,s,r),r&&o(i,h,l,n,t);let L=e.shore-l,I=e.sign;w(_,0,1.85,L+26*I,14,1,100);for(let G=-24;G<76;G+=2){let z=L+I*G;if(r&&w(G%4?"#ba814c":"#cf9359",0,2.39,z+1*I,14,.12,1.92),G%12===0)for(let B of[-1,1])b(_,6.8*B,0,z,.73,8),r&&b("#f7d392",6.8*B,3.4,z,.81,.72)}for(let G of[-1,1]){let z=G*24,B=I*86,T=M(z,B);We(i,t,h+z,T,l+B,-G*Math.PI/2,1.08,r,!1,"shed"),A(z,B,12);for(let U=0;U<4;U++){let N=G*(12+5*(U%2)),X=(101+5*Math.floor(U/2))*I;w("#ce8842",N,M(N,X)+1.8,X,4,4,4),w(_,N,M(N,X)+2,X,4.2,.5,4.2)}S(G*6,4,L+I*72)}return}if(e.kind==="farm"){let L=M(0,-45);We(i,t,h,L,l-45,0,1.36,r,!1,"shed"),A(0,-45,17);for(let I of[-1,1]){for(let G=0;G<5;G++){let z=I*(17+G*13);w(d?"#935933":"#ae733f",z,M(z,23)+.08,23,11,.3,96);for(let B=0;B<7;B++){let T=B*14-20,U=M(z,T);if(b(_,z,U+3,T,.85,8),i.part(d?"cone":"ball",d?"#235b49":t.dry?"#71973a":"#5f9c31",h+z,U+8,l+T,5,d?17:5,5),r&&!d)for(let N=-1;N<=1;N++)i.part("ball","#ff7531",h+z+N*2,U+7,l+T+4,.88,.88,.88)}}for(let G of[1,3])w(_,I*44,M(0,75)+G,75,68,.5,.7);for(let G=0;G<=6;G++)w(_,I*(10+G*11),M(0,75)+1.9,75,1,4,1)}return}let R=M(0,0);function V(L,I,G,z){let B=M(L,I);if(b(g,L,B+G/2-2,I,z,G+5),A(L,I,z+.7),b(x,L,B+G,I,z*1.1,3),i.part(u?"round":f?"roof":"cone",m,h+L,B+G+(u?2:z),l+I,z*1.29,z*(u?1.22:2.3),z*1.29),r)for(let T=0;T<8;T++){let U=T*Math.PI/4;i.part("box",E,h+L+Math.sin(U)*z,B+G-7,l+I+Math.cos(U)*z,1.7,6,.75,U)}S(L,B+G+z*(u?1.18:1.88),I)}let k=c?-104:-30,F=c?2.5:1.82;if(We(i,t,h,M(0,k),l+k,0,F,r,!0),A(0,k,F*10.5),c){for(let L of[-1,1])V(L*43,k,46,11);for(let L of[-1,1]){for(let I of[-24,104]){let G=L*98;a(i,t,h+G,l+I,n,s,r),r&&o(i,h+G,l+I,n,t)}w(g,L*187,R+12,0,8,25,374),w(g,L*100,R+12,187,174,25,8),w(g,L*94,R+12,-187,188,25,8);for(let I=-180;I<=180;I+=8)if(A(L*187,I,6),A(I,-187,6),Math.abs(I)>13&&A(I,187,6),w(x,L*187,R+26,I,9,5,4),L>0)for(let G of[-187,187])w(x,I,R+26,G,4,5,9);for(let I of[-187,187])V(L*187,I,42,13);V(L*22,187,39,12)}if(r)for(let L of[-1,1]){for(let I of[4,21,23])w(x,L*105,R+I,191.1,153,I===21?.64:1.31,.94),w(x,L*191.1,R+I,0,.94,I===21?.64:1.31,362);for(let I=0;I<4;I++){let G=L*(48+I*36);w(x,G,R+10,191,4.7,26,3.5),w(m,G,R+22,191,6,1.38,4.52),w(p,G,R+16,192.95,2.76,9,.46),i.tri([h+G-1.38,R+11.5,l+193.2],[h+G,R+8.44,l+193.2],[h+G+1.38,R+11.5,l+193.2],p);for(let z of[-1,1])i.tri([h+G,R+18,l+193.4],[h+G+z,R+15,l+193.4],[h+G,R+12,l+193.4],z>0?v:y)}}w(p,0,R+24,187,33,14,10),w(v,0,R+25,192,6,7,1)}else for(let L of[-1,1])for(let I=0;I<6;I++){let G=L*26,z=I*12+6;w("#316538",G,M(G,z)+1.6,z,6,3.5,12),i.part("ball","#639642",h+G,M(G,z)+4,l+z,3,4,3)}}var{PI:ni,sin:ye,cos:Tn}=Math,Ts=2*ni,re="#ffbe3f",Ks="#fff2a3",Ue="#121733",En="#1d4265",Oc="#f32c23",Xe="#6a3026",Ui="#a1502e",xo="#197d85",zg="#fff1c7";function ke(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function zc(i,t,e){for(let n=0;n<8;n++){let s=n*ni/4,r=(a,o)=>t(ye(a)*e*o,Tn(a)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),Ks),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),re)}}function ef(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let h=a*(o?8:4);for(let l=0;l<s.count;l++){let c=r[l*3],d=r[l*3+1],f=r[l*3+2],u=e?-c/6:(-.58-f)/3,g=ye(h-6*u)*u;e?s.setXYZ(l,c,d+.24*g,f+.73*g):s.setXYZ(l,c+.38*g,d+.23*g+(o?.7:0)*u,f)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function nf(i,t){let e=new t.Group,n=[],s=[],r=[],a=new i,o=new i,h=new i,l=new i,c="#ffb888",d="#d36b55",f="#221b38",u="#493254",g="#956080",x="#15244a",m="#147a8c",p="#40dfd3",y="#d51a40",v="#8d183e",_="#ffefd4";function E(L,I,G=10){let z=([B,T,U,N],X)=>[T*ye(X*Ts/G),B,N+U*Tn(X*Ts/G)];for(let B=1;B<I.length;B++)for(let T=0;T<G;T++){let U=I[B-1],N=I[B];ke(L,z(U,T),z(U,T+1),z(N,T+1),z(N,T),U[4])}}function M(L,I,G,z,B){let T=L.finish();return T.position.set(G,z,B),I.add(T),T}E(a,[[2.43,0,0,0,x],[2.64,.61,.43,0,x],[3,.56,.39,0,En],[3.27,.51,.38,0,x],[4.13,.72,.46,0,En],[4.48,.79,.39,0,x],[4.6,.31,.27,0,c],[5,.26,.26,0]],12);for(let L of[-1,1]){a.tri([0,3.38,.45],[L*.44,4.49,.4],[0,4.5,.5],_),a.tri([0,3.38,.45],[L*.66,4.11,.3],[L*.44,4.49,.4],m),a.bar(re,[0,3.38,.46],[L*.44,4.49,.41],.034),a.part("round",m,L*.74,4.35,0,.36,.23,.38),a.part("ball",re,L*.74,4.45,.02,.35,.15,.39);for(let U=0;U<3;U++)a.part("ball",re,L*(.18+.09*U),3.49+.2*U,.425,.059,.064,.052);let I=new i,G=new i,z=new i;E(I,[[-1.49,.19,.19,.04,Ue],[-1.18,.24,.24,.04,En],[-.61,.3,.33,0,x],[-.23,.32,.33,0,Ue],[.11,.22,.22,0]]),E(G,[[-1.37,.22,.23,0,Xe],[-.94,.2,.22,0,Xe],[-.47,.28,.27,-.02,Ui],[-.42,.3,.28,-.02,re],[-.34,.31,.29,-.02,Xe],[-.22,.33,.32,-.02,Ue],[-.19,.22,.21,0,x],[.09,.2,.19,0]]),G.part("round",Xe,0,-1.27,.14,.279,.231,.485),G.part("ball",Ue,0,-1.415,.14,.31,.113,.53),G.part("box",re,L*.23,-.95,0,.071,.16,.22);let B=M(I,e,L*.32,2.84,0);B.rotation.z=L*.055,n.push(B),r.push(M(G,B,0,-1.32,.04)),E(z,[[-1.78,.146,.15,.23,Ue],[-1.71,.19,.18,.22,re],[-1.63,.214,.2,.21,m],[-1.36,.25,.23,.12,re],[-1.3,.26,.25,.11,x],[-.94,.193,.2,0,En],[-.49,.269,.28,0,x],[-.19,.315,.32,0,En],[.02,.278,.28,0,x],[.16,.15,.17,0]]),z.part("round",Xe,0,-1.89,.24,.218,.274,.215),z.part("ball",c,0,-2.04,.32,.18,.16,.197),z.part("ball",c,-L*.13,-1.86,.44,.092,.18,.107);let T=M(z,e,L*.765,4.31,0);T.rotation.z=L*.156,s.push(T)}E(a,[[2.79,.65,.48,0,v],[2.96,.662,.5,0,y],[3.15,.6,.48,0,Xe],[3.38,.6,.46,0,re],[3.42,.56,.44,0]]),a.part("box",re,.05,3.265,.5,.48,.27,.084),a.part("box",Xe,.05,3.265,.56,.31,.132,.06),a.bar(Xe,[-.57,4.41,-.39],[.52,3.15,-.41],.105),a.part("box",Xe,.55,2.99,-.39,.53,.54,.35,-.36),a.part("box",Ui,.55,3.12,-.41,.56,.29,.4,-.36),a.part("ball",re,.61,3.06,-.61,.076,.08,.053),E(a,[[4.27,.49,.51,0,v],[4.47,.74,.62,0,y],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,v],[4.71,.25,.24,0]]),a.part("ball",y,.46,4.57,-.49,.3,.28,.27),a.part("ball",x,-.26,4.48,.59,.26,.245,.13),zc(a,(L,I)=>[L-.26,I+4.48,.74],.225);let w=M(a,e,0,0,0);E(o,[[.03,.08,.1,.36,d],[.17,.36,.36,.29,c],[.41,.638,.568,.16,c],[.8,.765,.702,.07,c],[1.19,.739,.72,.02,c],[1.5,.55,.5,0,f],[1.66,0,0,0]],16),o.part("round",f,0,.964,-.191,.84,.911,.78);let A=(L,I,G=0)=>[L,I,.783-.58*L*L+G];for(let L of[-1,1]){o.part("ball",c,L*.716,.61,.047,.15,.215,.15),o.part("ball",re,L*.79,.437,.12,.088,.096,.086),o.part("cliff",p,L*.79,.28,.12,.065,.21,.072);let I=(z,B,T=0)=>A(L*z,B,T),G=(z,B,T=0)=>I(z,B,T+.021);ke(h,G(.11,-.12),G(.416,-.105),G(.51,.166),G(.153,.137),_);for(let[z,B,T,U,N,X]of[[Ue,.292,.018,.044,.143,.188],["#006b77",.292,.005,.076,.125,.16],[p,.292,-.071,.104,.1,.068],[Ue,.292,.048,.126,.07,.134],["#fffdf1",.256,.114,.164,.045,.046]])h.part("ball",z,...G(B,T,U),N,X,.035);h.tri(G(.09,.09,.075),G(.48,.213,.08),G(.565,.213,.052),Ue),h.bar(Ue,G(.133,.121,.078),G(.47,.166,.081),.033),o.tri(I(.107,.992,.028),I(.49,1.095,.027),I(.235,.982,.046),f),o.bar("#e37f66",I(.417,.57),I(.52,.614,-.04),.019)}o.tri([0,.681,.761],[-.041,.561,.785],[.037,.574,.813],d),o.bar("#852f3e",[-.121,.372,.715],[.062,.366,.744],.016),o.bar("#852f3e",[.062,.366,.744],[.156,.405,.732],.016);function b(L,I,G,z,B,T){let[U,N,X]=L,W=[U+(I[0]-U)*.39+z,N+(I[1]-N)*.42,X+(I[2]-X)*.39+B],q=_t=>[W[0]+_t*G*B/.22,W[1],W[2]-_t*G*z/.22],nt=q(-1),rt=q(1),ht=[W[0]+z*.43,W[1],W[2]+B*.43];o.tri(L,nt,ht,T),o.tri(L,ht,rt,f),o.tri(nt,I,ht,f),o.tri(ht,I,rt,T),o.tri(nt,L,rt,f),o.tri(nt,rt,I,f)}for(let L=-5;L<=5;L++){let I=ni+L*.324;b([.68*ye(I),1.42,.67*Tn(I)-.13],[1.02*ye(I+.19),.13+.23*Tn(L*2),1.05*Tn(I+.19)-.09],.251,.213*ye(I),.213*Tn(I),L%3?u:g)}for(let[L,I,G]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])b([L,1.61,.51],[I,G,.86-.88*I*I],.191,.05,.226,u);E(o,[[1.37,.92,.85,0,v],[1.64,.918,.86,0,y],[1.75,.89,.847,0,x],[2.05,.808,.741,0,Ue],[2.16,.04,.04,0]],14);let S=(L,I,G=0)=>{let z=.5+.5*Tn(3*L),B=.73+I*(.94-.47*z);return[B*ye(L),1.371+G+.585*I*I*z+.117*ye(L),B*Tn(L)]};for(let L=0;L<30;L++){let I=Ts*L/30,G=Ts*(L+1)/30;for(let z of[.5,1])ke(o,S(I,z-.5),S(G,z-.5),S(G,z),S(I,z),z<1?En:Ue);ke(o,S(I,1),S(G,1),S(G,1,.08),S(I,1,.08),re)}for(let L of[-1,1]){let I=L<0?-1.018:1.209;o.part("round",m,0,1.864,I,.369,.345,.112),zc(o,(G,z)=>[G,1.864+z,I+L*.128],.348)}let R=(L,I)=>[-.69-1.446*L+.055*ye(L*ni)+I,1.626+1.89*L-.59*L*L+I*.67,-.476+.218*ye(L*ni)];for(let L=0;L<9;L++){let I=L/9,G=(L+1)/9;o.bar(Ks,R(I,0),R(G,0),.025);for(let z of[-1,1]){let B=.333*z*ye(I*ni),T=.333*z*ye(G*ni);ke(o,R(I,0),R(G,0),R(G,T),R(I,L%3?B:B*.39),L>6?_:z<0?m:p)}}let V=M(o,w,0,4.621,0),k=M(h,V,0,.766,0);for(let L of[-1,1]){let I=(z,B)=>[L*(.057+z*(.581+.58*B)+B*.17),2.965-B*(1.59-.36*z),-.59-.54*B+z*z*.616];for(let z=0;z<6;z++){let B=z/6,T=(z+1)/6;for(let[U,N,X]of[[0,.69,x],[.69,.889,m],[.889,.942,re],[.942,1,Ue]])ke(l,I(B,U),I(T,U),I(T,N),I(B,N),X);l.tri(I(B,.69),I(T,.69),I((B+T)/2,.852),p)}let G=(z,B)=>[.46+z*(L===1?2.44:.85),4.558-.82*z+.16*ye(z*7)+B*(1-z*.36)-(L<0?.47*z:0),-.59-z*(L===1?2.4:2.93)];for(let z=0;z<14;z++){let B=z/14,T=(z+1)/14;ke(l,G(B,-.26),G(B,.26),G(T,.26),G(T,-.26),z===12?re:L===1?y:v),ke(l,G(B,.26),G(B,.31),G(T,.31),G(T,.26),z===12?_:"#ff7151")}}ef(e,l,!1);let F=e.userData.tick;return e.userData.tick=(L,I)=>{if(e.visible){F(L,I),k.scale.y=1-.972*Math.max(0,1-Math.abs(L%4.38-3.91)*12),V.rotation.y=(I?.036:.164)*ye(L*1.42),w.position.y=.029*ye(L*2.55);for(let G=0;G<2;G++)r[G].rotation.x=I?Math.max(0,n[G].rotation.x)*.52:0}},{group:e,legs:n,arms:s}}function sf(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(c,d,f)=>{let[u,g,x]=s[c];return[d*g*(.62+f*.38),-1.3+f*(x+1.3),u]},a=[Xe,Ui,Xe,Ui,re,En,En,re];for(let c=0;c<s.length;c++){for(let d of[-1,1])if(c){for(let u=0;u<8;u++)ke(n,r(c-1,d,u/8),r(c,d,u/8),r(c,d,(u+1)/8),r(c-1,d,(u+1)/8),a[u]);let f=(u,g)=>{let x=r(u,d,1);return x[1]+=g,x};n.bar(En,f(c-1,0),f(c-1,1.02),.127),n.bar(Ui,f(c-1,1),f(c,1),.145),n.bar(re,f(c-1,.5),f(c,.5),.053)}if(c)ke(n,r(c-1,-1,1),r(c-1,1,1),r(c,1,1),r(c,-1,1),c%2?"#ce8044":"#b96935");else for(let d=0;d<8;d++)ke(n,r(0,-1,d/8),r(0,1,d/8),r(0,1,(d+1)/8),r(0,-1,(d+1)/8),a[d])}n.part("box",En,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",re,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",xo,0,5.93,-6.58,4.02,1.36,3.47);for(let c of[-1,1]){for(let d of[.88,1.71])n.part("box",Ks,c*d,4.04,-8.59,.67,1.21,.12),n.part("box",re,c*d,4.03,-8.68,.78,.093,.08),n.part("box",Ks,c*2.36,4.05,-7+1.57*(d-1.3),.09,1.14,.84);n.part("box",re,c*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",Xe,c*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",c*2.75,6,-7.88,.5,.63,.5),n.part("cone",Ue,c*2.75,6.57,-7.88,.58,.54,.58),n.bar(re,[0,1.31,-8.75],[c*2.1,2.37,-8.75],.12);for(let d=1;d<6;d++){let[f,u,g]=r(d,c,.75);n.part("round",re,f,u,g,.16,.29,.29),n.part("round",Ue,f+c*.09,u,g,.14,.2,.2)}}n.part("round",xo,0,2.36,-8.77,.96,.98,.15),zc(n,(c,d)=>[c,2.36+d,-8.97],.95),n.bar(Ui,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",re,0,5.31,10.76,.83,.94,1.6);for(let c of[-1,1]){n.part("ball",Ue,c*.67,5.56,11.32,.18,.24,.25);for(let d=0;d<3;d++)n.tri([c*.41,5.5,10.31],[c*(2.94-d*.54),7.3-.47*d,8.56-d*.44],[c*.48,4.79,10.45-d*.4],d%2?re:Ks)}n.part("cylinder",Xe,0,9.62,0,.25,16.8,.25),n.bar(Ui,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let c of[-1,1]){n.bar(Xe,[c*5.02,14.41,0],[c*3.28,2.17,-4.56],.068),n.bar(re,[c*5,14.41,0],[0,16.57,0],.071);for(let d=0;d<8;d++){let f=d/8,u=(d+1)/8,g=p=>[c*3.37*p,15.75-p*13.35,4.86*p],x=g(f),m=g(u);n.bar(Ue,x,m,.061),n.tri(x,m,[x[0]+c*.44,x[1]-.9,x[2]-.99],d%2?re:Oc)}}let o=(c,d,f=0)=>[c,d,.36+2.34*ye((d-5.44)*ni/9)-f];for(let c=0;c<18;c++){let d=5.44+.5*c;for(let[f,u]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let g=c===1||c===16?re:c===0||c===17||f!==-4.21?xo:zg;ke(n,o(f,d),o(u,d),o(u,d+.5),o(f,d+.5),g)}}let h=(c,d)=>o(d*ye(c),9.95+Tn(c)*d,.112);for(let c=0;c<32;c++){let d=Ts*c/32,f=Ts*(c+1)/32;ke(n,h(d,2.09),h(f,2.09),h(f,2.44),h(d,2.44),Oc)}for(let c=0;c<8;c++){let d=c*ni/4;for(let f of[-1,1]){let u=(m,p)=>o(m*ye(d)+p*Tn(d),9.95+m*Tn(d)-p*ye(d),.26),g=c%2?1.99:3.31,x=f<0?En:xo;n.tri(u(0,0),u(.79,f*.49),u(.79,0),x),ke(n,u(.79,0),u(.79,f*.49),u(.5*g+.395,f*.245),u(.5*g+.395,0),x),n.tri(u(.5*g+.395,f*.245),u(.5*g+.395,0),u(g,0),x)}}n.part("ball",re,0,17.98,0,.34,.34,.34),e.add(n.finish());let l=new i;for(let c=0;c<10;c++){let d=c/10,f=d+.1,u=(g,x)=>[-6*g,16.63+x*(.95-.32*g)+.16*ye(5*g),0];ke(l,u(d,-1),u(f,-1),u(f,1),u(d,1),c===2?re:Oc)}return ef(e,l,!0),e}function _o(i,t,e,n,s,r,a){let[o,h,l,c,d]=Dn(t),f=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),u=[];for(let y of[-1,1])for(let v of[-1,1])u.push([y*24,v*24,v>0?Math.PI:0]),(!f||y===v)&&u.push([y*51,v*(22+4*r()),v>0?Math.PI:0]),!f&&r()>.28&&u.push([y*(22+4*r()),v*51,-y*Math.PI/2]);let g=t.sites.find(y=>y.x===e&&y.z===n&&["port","town"].includes(y.kind)),x=rf(t);if(g)kg(i,t,e,n,s,a,g);else if(x>.42)for(let y of[-1,1])for(let v of[-1,1]){let _=e+y*50,E=n+v*49;(x>.79||y===v)&&roadDistance(t,_,E)>16&&coastDistance(t,_,E)>30&&u.push([y*50,v*49,v>0?Math.PI:0])}let m=(t.style+Math.floor(r()*u.length))%u.length;for(let[y,[v,_,E]]of u.entries()){let M=e+v,w=n+_,A=y===m?1.05:.87+.13*r();We(i,t,M,s(M,w),w,E,A,a,y===m),i.blocks.push([M,w,A*10.6+.6])}if(!a)return;let p=ws(t)==="giant"?6:0;g&&Xh(i,t,e,n,s,f);for(let y of[-1,1]){let v=n+y*35,_=s(e,v);for(let M of[-1,1]){let w=e+13*M,A=s(w,v);i.part("cylinder",h,w,A+7+p/2,v,.45,16+p,.45),i.part("ball",d,w,A+15+p,v,.9,1.41,.9),i.part("roof",l,w,A+16.5+p,v,1.72,1.5,1.72),i.blocks.push([w,v,1.25])}if(f)continue;let E=(M,w=0)=>[e-13+M*26,_+14+p-7*M*(1-M)-w,v+.18*w];for(let M=0;M<10;M++)i.bar(h,E(M/10),E((M+1)/10),.1),i.tri(E((M+.1)/10),E((M+.9)/10),E((M+.5)/10,2.7),[c,o,d][M%3])}}function rf(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function kg(i,t,e,n,s,r,a){let o=a.kind==="town",h=rf(t),l=Math.round((o?32:17)*h),c=[];for(let g of[1,-1])for(let x of[-1,1])c.push([51*g,51*x,x>0?Math.PI:0]);for(let g=0;g<(o?3:2);g++){let x=78+g*26;for(let m of[0,1])for(let p of[-1,1])for(let y of[-1,1])!o&&m===1||c.push(m?[y*24,p*x,y*-Math.PI/2]:[p*x,y*24,y>0?Math.PI:0])}if(o)for(let g of[78,104,130])for(let x of[-1,1])for(let m of[-1,1])c.push([x*g,m*51,m>0?Math.PI:0],[m*51,x*g,-m*Math.PI/2]);let d=0,f=[0,0,0,0],u=new Map;for(let[g,x,m]of c){if(d>=l)break;let p=e+g,y=n+x;if(coastDistance(t,p,y)<32||roadDistance(t,p,y)<17||t.sites.some(w=>w!==a&&Math.hypot(p-w.x,y-w.z)<(w.kind==="capital"?294:180)))continue;let v=s(p,y);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([w,A])=>Math.abs(v-s(p+w,y+A))>2.7))continue;let _=.81+.12*Math.abs(Math.sin(p*71+y));We(i,t,p,v,y,m,_,r),i.blocks.push([p,y,10.6*_+.6]),d++;let E=Math.abs(g)>Math.abs(x)?g:x,M=(E===g?0:2)+(E>0?1:0);if(f[M]=Math.max(f[M],Math.abs(E)),r&&Math.min(Math.abs(g),Math.abs(x))===51){let w=Math.abs(g)>=Math.abs(x)?0:1,A=w+","+Math.sign(g)+","+Math.sign(x),b=w?x:g;u.set(A,{axis:w,along:b,side:Math.sign(w?g:x)})}}for(let{axis:g,along:x,side:m}of u.values()){let p=(y,v)=>{let _=Math.sign(x)*y,E=m*37.5+v,M=e+(g?E:_),w=n+(g?_:E);return[M,s(M,w)+.17,w]};for(let y=5;y<Math.abs(x);y+=4){let v=p(y,-1.8),_=p(y,1.8),E=p(y+4,1.8),M=p(y+4,-1.8);i.tri(v,_,E,"#ab885f"),i.tri(v,E,M,"#ab885f")}}r&&f.forEach((g,x)=>{let m=(p,y)=>{let v=x%2?p:-p,_=e+(x<2?v:y),E=n+(x<2?y:v);return[_,s(_,E)+.14,E]};for(let p=65;p<g;p+=4){let y=m(p,-5),v=m(p,5),_=m(p+4,5),E=m(p+4,-5),M=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(y,v,_,M),i.tri(_,E,y,M)}})}function of(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[a,o,h,l,c]=Dn(t);for(let d=0;d<e.n;d++)for(let f of[-1,1]){let[u,g]=e.point(36+d*e.step,f*22),x=.78+.12*Math.abs(Math.sin(u+g));if(We(i,t,u,n(u,g),g,r-f*Math.PI/2,x,s,d===e.n-1&&f===1),i.blocks.push([u,g,10.6*x+.6]),!s)continue;let m=36+d*e.step,p=(M,w)=>{let[A,b]=e.point(m+M,f*w);return[A,n(A,b)+.13,b]},y=p(-2,4),v=p(2,4),_=p(2,16),E=p(-2,16);if(i.tri(y,v,_,"#b79064"),i.tri(y,_,E,"#b79064"),d===0||d===e.n-1){let[M,w,A]=p(-7,8);i.part("cylinder",o,M,w+3,A,.22,6,.22),i.part("ball",c,M,w+6,A,.81,1,.81),i.part("roof",h,M,w+7,A,1,.7,1)}}}function af(i,t,e,n,s,r,a,o){let{sin:h,cos:l,PI:c,max:d,min:f}=Math,u=2*c,g=s(e,n),x="#f4b23c",m="#ffe985",p="#a05b33",y="#ffeecc",v="#233856",_="#1e8a97",[E,M,w]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[v,_,"#f97889"],A=(T,U,N)=>[e+T,g+U,n+N],b=(T,U,N,X,W,q,nt,rt,ht=0)=>i.part(T,U,...A(N,X,W),q,nt,rt,ht),S=(T,U,N)=>i.blocks.push([e+T,n+U,N]),R=(T,U)=>s(e+T,n+U)-g,V=(T,U,N,X,W,q=W,nt=W)=>b(a?"round":"ball",T,U,N,X,W,q,nt),k=(T,U,N,X=3)=>b("cylinder",T,0,U,0,N,X,N),F=(T,U,N,X,W,q,nt,rt=0)=>b("box",T,U,N,X,W,q,nt,rt),L=(T,U,N,X)=>i.bar(T,A(...U),A(...N),X),I=(T,U,N,X)=>i.tri(A(...U),A(...N),A(...X),T);function G(T,U,N,X,W){let q=f(R(U,N)-6,X-3);b("cliff",T,U,(X+q)/2,N,W,X-q,W),S(U,N,W+.9)}function z(T,U,N,X,W=0,q=0,nt=0,rt=u){let ht=a?32:12,_t=a?6:3;function P(Y,Q){let at=nt+(rt-nt)*Y/ht,H=u*Q/_t,gt=N+X*l(H),dt=l(at)*gt,vt=h(at)*gt,mt=h(H)*X,Ot=vt*l(q)-mt*h(q),Mt=vt*h(q)+mt*l(q);return[dt*l(W)-Mt*h(W),U+Ot,dt*h(W)+Mt*l(W)]}for(let Y=0;Y<ht;Y++)for(let Q=0;Q<_t;Q++){let at=P(Y,Q),H=P(Y+1,Q+1);I(T,at,P(Y,Q+1),H),I(T,at,H,P(Y+1,Q))}}function B(T,U,N,X,W,q,nt){I(q,T,U,W),I(q,U,X,W),I(nt,T,W,N),I(nt,W,X,N)}switch(o){case"orrery":{G(E,0,0,25,19),k(x,24,20),k(_,29,14,7),V(m,0,82,0,18);for(let T=0;T<3;T++){let U=30+11*T,N=.5*T+.07*t.style,X=T===1?-.8:.39+T*.42;if(z(T===1?M:x,82,U,1.8,N,X),V(T===2?w:M,U*l(N),82,U*h(N),5+T),a){V(y,-U*l(N),82,-U*h(N),3);for(let W=0;W<12;W++){let q=W*u/12;b("ball",T===0?m:x,l(q)*U*l(N)-h(q)*U*h(X)*h(N),82+h(q)*U*l(X),l(q)*U*h(N)+h(q)*U*h(X)*l(N),2,2,2)}}}if(a)for(let T=0;T<8;T++){let U=l(T*c/4)*46,N=h(T*c/4)*46;G(E,U,N,18,4),b("cone",x,U,24,N,5,14,5),V(m,U,32,N,1.8)}break}case"fossil":{for(let T=0;T<8;T++){let U=-49+13*T,N=h(T*.65)*7,X=.68+.44*h(T*.45),W=R(N,U);V(y,N,W+36*X,U,5*X,5*X,10);for(let q of[-1,1]){let nt=N+22*q*X,rt=R(nt,U);S(nt,U,3.1);let ht=[nt,rt-3,U],_t=[N+q*28*X,W+21*X,U],P=[N,W+36*X,U];a?(L("#e9cd9d",ht,_t,2.65*X),L(y,_t,P,3.3*X),b("ball",y,..._t,4*X,4*X,4*X),b("cone",y,N+4*q,W+42*X,U,3,15*X,3)):(I(y,ht,_t,[nt-5*q,W+19*X,U+3]),I(y,_t,P,[nt-5*q,W+19*X,U+3]))}}V(y,-5,25,52,20,19,17),V("#dbb980",-5,16,64,11,9,13),S(-5,55,17);for(let T of[-1,1])if(V(v,-5+T*10,26,64,6,7,6),L(y,[-5+11*T,35,49],[-5+19*T,62,29],4.5),a)for(let U=0;U<5;U++)b("cone",y,-5+9*T,10,52+U*4,2,9,2);break}case"falls":{let T=["#445c74","#617f83","#526573"];for(let U=-3;U<=3;U++){let N=U*17,X=-30+U*U*3,W=108-U*U*8+h(U*4)*10;if(G(T[(U+3)%3],N,X,W,19),b("cliff","#69af47",N,W,X,16,5,15),a)for(let q=0;q<7;q++){let nt=q*u/7,rt=N+12*l(nt),ht=X+12*h(nt);b("ball",q%2?"#408146":"#91c940",rt,W+3,ht,6,6,6),U&&L("#377c4a",[rt,W,ht],[rt+2,W-23*r(),ht+5],1)}}for(let[U,N,X]of[[109,-14,8],[69,-1,15],[34,10,20]]){let W=U>90?68:U>40?33:2;if(W>2&&(F("#416273",0,W/2,N-4,X*2+11,W,28),S(0,N,15)),F("#4bbad8",0,(U+W)/2,N,X*2,U-W,6),a)for(let q=-5;q<=5;q++){let nt=q*X*.2;F(q%2?"#85ecfa":"#b9fbff",nt,(U+W)/2,N+3.2,.5+r(),U-W,.8),b("ball","#e4ffff",nt,W+1,N+5,4,r()*6+1,5)}}b("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let T of[-1,1])if(G(E,18*T,0,28,11),L(x,[T*18,21,0],[T*48,81,0],6),L(m,[T*48,81,0],[T*30,108,0],5),V(M,T*30,108,0,8),a)for(let U=1;U<7;U++){let N=35+U*7,X=T*(25+U*3.5);B([X,N,0],[X+10*T,N+14,1],[X+7*T,N,0],[X+18*T,N+20,0],[X+9*T,N+6,3],y,w)}if(F(p,0,86,0,88,5,6),F(x,0,22,0,47,10,11),a)for(let T=-8;T<=8;T++){let U=T*4;L(m,[U,22+d(0,Math.abs(U)-17)*2,0],[U,89,0],.44),b("ball",M,U,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let T=o==="icegate",U=T?"#70bfdc":"#cea279",N=T?"#d5ffff":"#f9dca1";z(U,40,39,7,0,0,0,c),z(N,40,45,2,0,0,0,c);for(let X of[-1,1])if(G(U,39*X,0,43,10),F(N,39*X,40,0,22,5,23),G(U,58*X,-14,60,8),b("cone",N,58*X,77,-14,9,35,9),a)for(let W=0;W<7;W++){let q=X*(24+W*5),nt=15+W*3,rt=R(q,nt)+8+r()*37;G(U,q,nt,rt,4),b(T?"cone":"box",N,q,rt+2,nt,7,T?25:5,7),T||b("ball","#699755",q,rt+6,nt,5,2,5)}if(T){z("#affaff",49,16,1.6);for(let X=0;X<6;X++)L(y,[0,49,0],[l(X*c/3)*19,49+h(X*c/3)*19,0],1.4)}else if(V(m,0,80,0,10),z(x,80,15,2),a)for(let X=0;X<11;X++){let W=X*c/10;L(x,[l(W)*16,80+h(W)*16,0],[l(W)*28,80+h(W)*28,0],1.6)}break}case"orchid":case"lotus":{let T=o==="orchid",U=T?88:24;G("#317953",0,0,U,T?7:13);for(let N=0;N<18;N++){let X=N*2.4,W=N%3,q=63-W*15,nt=U-16+W*9,rt=(ht,_t,P)=>[ht*l(X+P),_t,ht*h(X+P)];if(B([0,nt,0],rt(q*.66,nt+10,-.48),rt(q*.66,nt+10,.48),rt(q,nt+18+W*11,0),rt(q*.64,nt+3,0),W===0?"#429b69":w,W===0?"#207052":W===1?"#d24b86":y),a&&W!==0){let ht=rt(12+r()*9,U+20+r()*14,0);L(x,[0,U,0],ht,.82),V(m,...ht,2.6)}if(T&&W===0){let ht=rt(45,nt+10,0),_t=rt(45,nt-23,0);L("#68a558",ht,_t,.9),V(M,..._t,4,8,4)}}V(x,0,U+5,0,15,12,15),V(m,0,U+23,0,9,14,9);break}case"windmill":{G(y,0,0,72,21),k(E,71,21),b("cone",M,0,84,0,22,28,22),k(x,46,23,4),V(x,0,99,0,3),V(p,0,62,22,6);let T=i.rotor=new i.constructor;for(let U=0;U<4;U++){let N=U*c/2+.4+t.style*.22,X=(W,q)=>[W*l(N)-q*h(N),W*h(N)+q*l(N),0];T.bar(p,X(1,0),X(52,0),1.6);for(let W=0;W<6;W++){let q=10+7*W,nt=W===4?w:y;T.tri(X(q,0),X(q+7,0),X(q,12),nt),T.tri(X(q+7,0),X(q+7,12),X(q,12),nt),a&&T.bar(x,X(q,0),X(q,12),.4)}}if(a)for(let U=0;U<16;U++){let N=U*c/8;F(E,h(N)*18,56,l(N)*18,4,7,1,N),F(m,h(N)*18.6,56,l(N)*18.6,2,5,1,N),b("cylinder",p,h(N)*22,49,l(N)*22,.52,6,.52)}break}case"forge":{G("#582c3a",0,0,32,28),k("#fa5825",32,29),F(v,0,42,0,61,18,29),F("#713944",0,51,0,65,3,32);for(let T of[-1,1])I(v,[30*T,35,15],[30*T,52,15],[54*T,52,0]),I(v,[30*T,35,-15],[30*T,52,-15],[54*T,52,0]),I("#fb8447",[30*T,52,15],[30*T,52,-15],[54*T,52,0]),G("#532b3e",T*43,-22,68,11),b("cone","#ff6c24",43*T,83,-22,8,38,8);if(F("#441c36",0,71,0,26,28,27),F(x,0,72,0,28,9,29),L(p,[0,77,0],[45,119,0],5),V(x,45,119,0,7),a)for(let T=0;T<42;T++){let U=r()*u,N=23+r()*32;b("ball",T%2?m:"#ff6827",l(U)*N,30+r()*47,h(U)*N,1.5,2.4,1.5)}break}case"nautilus":{G("#ed8564",0,0,27,21);let T=a?56:19;for(let U=0;U<T;U++){let N=U/T,X=-N*2.22*u,W=6+42*N*N,q=6+19*N,nt=l(X)*W,rt=54+h(X)*W;V(U%2?y:w,nt,rt,0,q,q,q*1.19),a&&U%4===0&&L(x,[nt,rt,0],[nt+l(X)*q*1.4,rt+h(X)*q*1.4,0],2)}if(V("#dcffff",0,54,14,10),a)for(let U=0;U<14;U++){let N=U*u/14,X=l(N)*43,W=h(N)*31;V(U%2?M:"#ffa080",X,R(X,W)+1,W,6,6+r()*11,5)}break}case"kites":{for(let T=-1;T<=1;T++){let U=T*19,N=T*33,X=115-T*T*37+T*7,W=T===0?w:T===1?M:_;G(p,U-21,N,X,2.6),V(x,U-21,X,N,4),V(W,U+9,X-8,N,24,11,10);for(let q of[-1,1])if(I(W,[U+20,X-8,N],[U+49,X-8+q*18,N],[U+39,X-8,N+3]),I(x,[U+6,X-8,N+q*7],[U+18,X-11,N+q*6],[U+24,X-16,N+q*18]),V(y,U-4,X-6,N+q*8,4),V(v,U-5,X-6,N+q*10,2.5),a)for(let nt=0;nt<5;nt++)L(nt%2?y:x,[U+7+nt*4,X-2,N+q*6],[U+4+nt*4,X-9,N+q*9],1);a&&L(x,[U-21,X,N],[U-14,X-8,N],.7)}break}case"hourglass":{G(E,0,0,12,33),k(x,13,36),k(E,100,36,7),k(x,96,36);let T=a?30:10;for(let U=0;U<T;U++){let N=U*u/T,X=(U+1)*u/T;I(U%2?"#ffbe53":m,[0,51,0],[l(N)*26,94,h(N)*26],[l(X)*26,94,h(X)*26]),a&&b("ball",x,l(N)*32,104,h(N)*32,2,4,2)}b("cone",x,0,27,0,27,30,27),L(m,[0,37,0],[0,56,0],1.5);for(let U=0;U<6;U++){let N=U*u/6;L(p,[l(N)*31,12,h(N)*31],[l(N)*31,102,h(N)*31],3.5),V(M,l(N)*31,108,h(N)*31,5)}b("cone",E,0,110,0,25,15,25),V(m,0,120,0,5);break}case"moth":{G(E,0,0,44,9),V(v,0,62,0,7,29,7),V(x,0,87,0,9);for(let T of[-1,1]){L(x,[0,85,0],[T*16,109,0],1.3),V(m,T*16,109,0,3);for(let U of[-1,1]){let N=(W,q,nt)=>[T*W,66+U*q,nt],X=51+17*U;if(B(N(0,0,0),N(25,55,-5),N(X,6,-7),N(X,49,-15),N(X*.66,20,9),E,M),B(N(8,5,2),N(27,43,1),N(X-8,10,0),N(X-3,41,-10),N(X*.66,20,11),w,x),V(E,...N(X*.66,20,12),9,10,4),V(M,...N(X*.66,20,15),6,7,3),a)for(let W=0;W<6;W++)b("ball",m,...N(X*W/8,7*W,-1),2,2,2)}}break}}}var{sin:st,cos:pt,sqrt:ff,hypot:Fn,atan2:$1,pow:cf,abs:kt,max:we,min:cn,PI:je}=Math,xe=2*je,Fi=(...i)=>new J(...i),Nn=i=>new zt(i),Bg={box:new Pi,ball:new qs(1,0),round:new qs(1,1),cylinder:new xs(1,1,1,10),cone:new Xs(1,1,9),roof:new Xs(1,1,4,1,!1,je/4),cliff:new xs(.79,1,1,8)},Es=new no({vertexColors:!0,flatShading:!0,side:mn}),tr=Es.clone();tr.flatShading=!1;var So={value:0},Ni=Es.clone(),Xc={value:Fi()};Ni.onBeforeCompile=i=>{i.uniforms.focus=Xc,i.uniforms.brushMap=er,i.uniforms.clock=So,i.vertexShader=`varying vec3 surface;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 surface=(modelMatrix*vec4(position,1.)).xyz;`),i.fragmentShader=`uniform sampler2D brushMap; uniform float clock; uniform vec3 focus; varying vec3 surface;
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
 if(t<1. && edge<3.5 && fract(dot(floor(gl_FragCoord.xy),vec2(.47,.31)))>smoothstep(2.,3.5,edge))discard;
 `)};function Vg(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let h=0;h<4;h++){let l=8<<h,c=a*l/256,d=r*l/256,f=Math.floor(c),u=Math.floor(d),g=(v,_)=>n[(v+l)%l+(_+l)%l*256+h*64],x=c-f,m=d-u,p=x*x*(3-2*x),y=m*m*(3-2*m);t[o+h]=255*((1-y)*((1-p)*g(f,u)+p*g(f+1,u))+y*((1-p)*g(f,u+1)+p*g(f+1,u+1)))}}let s=new ds(t,256,256);return s.magFilter=sn,s.minFilter=qn,s.wrapS=s.wrapT=Ii,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var er=Vg(),uf=Es.clone();uf.onBeforeCompile=i=>{Ni.onBeforeCompile(i),i.uniforms.grain=er,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var df=new ds(new Uint8Array(4),1,1);df.needsUpdate=!0;tr.onBeforeCompile=function(i){i.uniforms.grain=er,i.uniforms.routes={value:this.userData.routes||df},i.uniforms.cell={value:this.userData.cell||new $t},i.uniforms.clock=So,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var ln=new be,Hg=Fi(0,1,0),vo=Fi(),kc=new Map;function Ke(i){return i.isColor?i:(kc.has(i)||kc.set(i,Nn(i)),kc.get(i))}var ge=class{constructor(){this.p=[],this.c=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b)}tri(t,e,n,s){let r=Ke(s);for(let a of[t,e,n])this.push(...a,r)}part(t,e,n,s,r,a,o,h,l=0){let c=Bg[t],d=c.index,f=c.attributes.position,u=Ke(e);ln.position.set(n,s,r),ln.scale.set(a,o,h),typeof l=="number"?ln.rotation.set(0,l,0):ln.quaternion.copy(l),ln.updateMatrix();let g=d?d.count:f.count;for(let x=0;x<g;x++)vo.fromBufferAttribute(f,d?d.getX(x):x).applyMatrix4(ln.matrix),this.push(vo.x,vo.y,vo.z,u)}bar(t,e,n,s){let r=Fi(...n).sub(Fi(...e)),a=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new Rn().setFromUnitVectors(Hg,r.normalize()))}finish(t=Es){let e=new Ee;e.setAttribute("position",new ce(this.p,3)),e.setAttribute("color",new ce(this.c,3)),e.computeVertexNormals();let n=new ve(e,t);return n.castShadow=n.receiveShadow=!0,n}},Wt=i=>(i=we(0,cn(1,i)),i*i*(3-2*i)),bo=384,Un=12;function Bc(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,a=st(1.4*s+st(r*1.7))*pt(r-.7*st(s)),o=st(s*.47+r*.51)+pt(r*.68-s*.22)+a*.7,h=st(.014*t+n)*pt(e*.012)+.5*pt(t*.022-e*.018),l=st(.008*t+.003*e+n)+st(e*.009+n),c=Wt((o+.3)*.49),d=Wt((Fn(t,e)-120)/410),f;switch(i.relief){case"grassland":f=27+20*st(s*.69)+14*pt(r*.98)+9*a;break;case"estuary":f=8+11*c+4*l;break;case"badlands":f=164*Wt((o-.3)*2.2)+57*Wt((o-1.1)*3)+34*a;break;case"glacier":f=64*c+93*Wt((kt(st(s*.54+r*.26))-.5)*3);break;case"ravine":f=142*Wt(kt(st(.55*s+.25*st(r)))*1.5)+26*a;break;case"kopjes":f=21*c+144*Wt((o-1.32)*2.7);break;case"cordillera":f=64*c+45*(Wt(o+1.2)+Wt(o+.2)+Wt(o-.8))+86*kt(l);break;case"limestone":f=90*c+40*Wt((l-.4)*1.7);break;case"alpine":f=(i.type==="ridge"?640:360)*c*c+68*kt(l);break;case"karst":f=240*Wt((o-.94)*1.9)+60*c+46*a;break;case"table":f=125*Wt((o+.58)*2.1)+98*Wt((o-1.12)*1.6);break;case"crater":f=260*cf(we(0,1-kt(Fn(t/i.w,e/i.h)-.36+.045*a)*5.7),2)+52*c;break;case"terrace":f=43*(Wt(o*2+2.3)+Wt(o*2+.3)+Wt(o*2-1.7))+21*a;break;case"lagoon":f=30*c+80*Wt(o-1.12);break;case"dunes":f=31*(1+st(r*2.8+st(2*s)))+86*c;break;default:f=130*c+42*a}let u=rn(i,t,e),g=kt(st(s*1.63+a+.4*l));return f+=u.dark*(58*g*g-17+14*h)+u.red*92*cf(g,6)+u.magic*(32+29*a+18*l),21+we(0,f+12)*d+5*h+(i.type==="sky"?305:0)}function qc(i,t,e,n){if(n<0)return we(-6,n*.16);let s=cn(i.type==="sky"?535:305,cn(i.w,i.h)*.59),r=Bc(i,t,e),a=0,o=0;for(let l of i.districts){if(kt(l.x-t)>324||kt(l.z-e)>324)continue;if(l.kind==="ward"){let f=t-l.x,u=e-l.z,g=Math.max(Math.abs(f*l.dz-u*l.dx),Math.abs(f*l.dx+u*l.dz)-l.end/2);if(g<145){l.level??=Bc(i,l.x,l.z);let x=Wt((145-g)/86);a*=Wt((g-59)/50),r+=(l.level-r)*x}continue}let c=l.kind==="capital"?we(kt(l.x-t),kt(l.z-e)):Fn(l.x-t,l.z-e);if(l.kind==="port"){if(c<145)return cn(5,n*.1)+r*Wt((c-130)/194)*Wt((n-42)/305);r*=Wt((c-130)/194);continue}if(c>=324)continue;l.level===void 0&&(l.level=Bc(i,l.x,l.z));let d=l.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(Wt((e-l.z-32)/10)-Wt((l.z-e-32)/10)):0;if(l.kind==="town"||l.kind==="farm"||l.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let f=kt(t-l.x),u=kt(e-l.z),g=l.kind==="center",x=cn(i.w,i.h)<900,m=g?we(f-(i.type==="canal"?185:160),u-191):l.kind==="farm"?we(f,u)-96:we(we(f,u)-(x?76:150),cn(f,u)-73),p=Wt(1-m/(x?44:87))*Wt((n-8)/62);p>a&&(l.bench??=l.level*Wt((coastDistance(i,l.x,l.z)-42)/s),a=p,o=l.bench+d)}if(i.type==="sky"&&["harp","kites","falls"].includes(l.kind)){let f=we(kt(t-l.x)-73,kt(e-l.z-54)-127),u=Wt(1-f/92)*Wt((n-8)/94);u>a&&(l.bench??=l.level*Wt((coastDistance(i,l.x,l.z)-42)/s),a=u,o=l.bench)}r+=(l.level+d-r)*Wt((324-c)/(l.kind==="capital"?110:155))}let h=r*Wt((n-42)/s);return cn(5,n*.126)+h+(o-h)*a}function Ce(i,t,e){let n=Math.floor(t/Un)*Un,s=Math.floor(e/Un)*Un,r=(t-n)/Un,a=(e-s)/Un,o=(c,d)=>qc(i,c,d,coastDistance(i,c,d)),h=o(n,s),l=o(n+Un,s+Un);return we(.08,h*(1-we(r,a))+l*cn(r,a)+kt(r-a)*(r>a?o(n+Un,s):o(n,s+Un)))}function yo(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=Ce(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of Gg)s!==i&&kt(t-s.x)<1.25*s.w&&kt(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=we(n,Ce(s,t-s.x,e-s.y)));return n}var Gg=worlds.filter(i=>i.type==="ridge"),Wg={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function Xg(i,t,e,n){let s=n?32:8,r=s+1,a=bo/s,o=t*bo,h=e*bo,l=[],c=[],d=[],f=[],[u,g,x]=Wg[i.biome].map(Ke),m=Ke(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),p=new zt,y=-10;for(let M=0;M<=s;M++)for(let w=0;w<=s;w++){let A=o+w*a,b=h+M*a,S=coastDistance(i,A,b),R=qc(i,A,b,S);y=we(y,R);let V=.5+.27*st(A*.013+i.id)*pt(b*.011)+.19*st(A*.024-b*.018);p.copy(u).lerp(g,V).lerp(x,Wt((R-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&p.lerp(Ke("#e8faff"),Wt((R-322)/84));let k=rn(i,A,b);if(p.lerp(k.stone,k.power*(.24+.23*V)).multiplyScalar(1-.67*k.dark),k.red>.01&&p.lerp(k.glow,.3*k.red*Wt((st(A*.031+st(.019*b)+b*.023)-.88)*9)),p.lerp(m,1-Wt((S-32)/41)),l.push(A,R,b),c.push(p.r,p.g,p.b),d.push(S,i.paving),w&&M){let F=w+M*r;f.push(F-r-1,F-1,F,F,F-r,F-r-1)}}if(y<=0)return null;for(let M=0;M<s;M++)for(let[w,A]of[[M,1],[M*r,r],[s*r+M,1],[M*r+s,r]]){let b=l.length/3;for(let S of[w,w+A])l.push(l[3*S],l[3*S+1]-110,l[3*S+2]),c.push(...c.slice(S*3,S*3+3)),d.push(d[S*2],d[S*2+1]);f.push(w,w+A,b,b,b+1,w+A)}let v=new Ee;for(let[M,w,A]of[["position",l,3],["color",c,3],["uv",d,2]])v.setAttribute(M,new ce(w,A));v.setIndex(f),v.computeVertexNormals();let _=tr;if(i.roads.length&&roadDistance(i,o+192,h+192)<281){let M=document.createElement("canvas");M.width=M.height=n?384:96;let w=M.getContext("2d");w.scale(M.width/384,M.width/384),w.translate(-o,-h),w.lineWidth=11,w.strokeStyle="white",drawRoutes(w,i),_=tr.clone(),_.onBeforeCompile=tr.onBeforeCompile;let A=new gs(M);A.flipY=!1,_.userData={routes:A,cell:new $t(o,h)}}let E=new ve(v,_);return E.receiveShadow=n,E}function pf(i,t,e,n,s,r){let a=t+2*s,o=e+14*s;i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[a,o,n],.61*s);for(let h=0;h<10;h++){let l=h*2.4,c=(7+r()*5)*s,d=(h%2?1:3.6)*s,f=[a+pt(l)*c*.54,o+d,n+st(l)*c*.54],u=[a+pt(l)*c,o+d-3.8*s,n+st(l)*c];for(let g of[-1,1]){let x=[f[0]-st(l)*g*1.7*s,f[1]-1.3*s,f[2]+pt(l)*g*1.7*s],m=g>0?h%2?"#419e33":"#93c936":h%2?"#17754a":"#51b943";i.tri([a,o,n],f,x,m),i.tri(x,f,u,m)}}for(let h=0;h<3;h++)i.part("ball","#904027",a+pt(h*2)*s,o-s,n+st(h*2)*s,s,s,s)}function Vc(i,t,e,n,s,r){let[a,,o,h]=Dn(t);i.blocks.push([e,s,7*r+1]);let l=(c,d,f,u,g,x,m,p)=>i.part(c,d,e+f*r,n+u*r,s+g*r,x*r,m*r,p*r);for(let c=0;c<5;c++)l("cylinder",c%2?h:a,0,3+c*7,0,7-c*.6,7.1,7-c*.6);l("cylinder","#253847",0,35,0,7,2,7),l("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let c=0;c<xe;c+=je/4)l("cylinder","#283549",4*pt(c),39,4*st(c),.28,7,.28);l("cone",o,0,46,0,6.7,7,6.7),l("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let c=0;c<3;c++)l("box","#244055",0,3+c*14,6.9-c*1.18,2,4,1)}function qg(i,t,e,n,s,r){switch(t.type){case"town":case"palm":Vc(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let a=0;a<4;a++){let o=48-a*10,h=n+a*12;i.part("cylinder","#e6b572",e,h+4,s,o,13,o),i.part("cylinder","#fff2cd",e,h+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,h+11,s,o,.6,o);for(let l=0;l<xe;l+=je/4)i.bar("#51cfee",[e+pt(l)*o,h+11,s+st(l)*o],[e+pt(l)*(o+6),h-2,s+st(l)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let h=0;h<xe;h+=je/16){let l=e+st(h+.1)*o,c=s+pt(h+.1)*o;i.part("cylinder","#d08a55",l,n+a*12+4,c,1.15,10,1.15),i.part("ball","#ffeea3",l,n+a*12+10,c,1.6,1.5,1.6)}}for(let a=je/8;a<xe;a+=je/4){let o=e+st(a)*51,h=s+pt(a)*51;i.part("cylinder","#ffdfad",o,n+5,h,5,21,5),i.part("cylinder","#7a4b36",o,n+13,h,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,h,6,10,6),i.part("ball","#ffcd49",o,n+25,h,1,1,1)}Vc(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let a=[];for(let o=0;o<7;o++){let h=[];for(let l=0;l<36;l++){let c=l*xe/36+.039*st(l+o),d=[76,58,41,31,24,15,0][o]*(1+.083*pt(c*7)+.076*st(c*5+o*.61));h.push([e+st(c)*d,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+pt(c)*d])}a.push(h)}for(let o=1;o<7;o++)for(let h=0;h<36;h++){let l=(h+1)%36,c=a[o-1][h],d=a[o-1][l],f=a[o][l],u=a[o][h],g=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(c,d,u,g),o<6&&i.tri(d,f,u,g),o<5&&h%9===3){let x=(m,p,y)=>[m[0]+(p[0]-m[0])*y,m[1]+.85,m[2]+(p[2]-m[2])*y];i.bar("#fc531f",x(c,d,.5),x(u,f,.5),.92),i.bar("#ffb938",x(c,d,.5),x(u,f,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+st(o)*7,8+o,10+o,9+o);break}case"pine":Vc(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let a=t.type==="snow";for(let o=0;o<6;o++){let h=e+(o?pt(o*2)*48:0),l=s+(o?st(o*2)*42:0),c=o?32+r()*61:117;i.blocks.push([h,l,24]),i.part("cliff",a?"#7694ae":"#954438",h,n+c*.42-12,l,23,c+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",h,n+c*.92,l,19,9,19,o),!o&&a&&We(i,t,h,n+c*.92+5,l,0,1.5,!0,!0)}break}case"forest":i.blocks.push([e,s,11]);for(let a=0;a<9;a++){let o=a*xe/9;i.bar("#643425",[e,n+28,s],[e+pt(o)*30,n-7,s+st(o)*30],4),i.bar("#844530",[e,n+48,s],[e+pt(o)*27,n+60,s+st(o)*27],4),i.part("round",a%2?"#3a9a53":"#86bb38",e+pt(o)*30,n+65,s+st(o)*30,29,20,27)}i.part("cliff","#78402c",e,n+26,s,10,62,10),i.part("round","#65ae37",e,n+87,s,36,21,34);break;default:We(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function Yg(i,t,e,n,s,r,a){let o="#5f3240",h=(r()-.5)*7*s,l=[t+h*.81,e+7*s,n-1],c=[t+h*.35,e+10*s,n],d=["#bd567f","#fd92ae","#ffced4","#fff3de"];i.bar(o,[t,e-2,n],l,1.09*s),i.bar(o,l,c,.74*s);for(let f=0;f<6;f++){let u=f*2.4,g=pt(u)*s*5,x=st(u)*s*5,m=t+h+g,p=e+(11+r()*5)*s,y=n+x,v=[m-.36*g,p-3*s,y-.26*x];i.bar(o,f%2?l:c,v,.53*s),i.bar(o,v,[m,p,y],.34*s),Mo(i,d,m,p,y,s*6.4,s*4,s*6,u,!0);for(let _=0;_<41;_++){let E=_*2.4,M=2+r()*4,w=m+pt(E)*M,A=y+st(E)*M,b=p+st(_*7)*1.6+1;_<5&&Mo(i,d,w,b,A,2.87,1.66,2.83,E,!1);let S=m+pt(E)*M*1.23,R=y+st(E)*M*1.23;for(let V=0;V<3;V++){let k=b-2.41+st(_*1.38+V)*1.52,F=S+.53*V,L=R+pt(V*3)*.71,I=d[1+(_+V)%3];i.tri([F-.52,k,L],[F+.29,k-.63,L+.37],[F+.68,k+.14,L],I),i.tri([F-.52,k,L],[F-.36,k+.45,L+.5],[F+.68,k+.14,L],I)}if(_%3===0){let V=[w,b,A],k=[w+.55,b-3.66,A-.54];i.tri(V,[w+1.6,b+.5,A+.8],k,"#d9588d");for(let F=0;F<5;F++){let L=b-F*.82,I=st(_+F)*.57;i.tri([w+I-.4,L,A],[w+I+.66,L+.28,A+.45],[w+I,L-1,A+.25],d[1+F%3])}}}}}function Zg(i,t,e,n,s){for(let r of[-1,1]){let a=t+r*9*s;i.part("cylinder","#c83224",a,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function Jg(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),h=e+a*s*11;i.part("box","#ffdfaa",t,h+4*s,n,o*1.45,s*10,o*1.45);for(let l of[-1,1])for(let c=-2;c<=2;c++)i.part("box","#8d2323",t+c*o*.34,h+4*s,n+l*o*.73,s,10*s,s),i.part("box","#772536",t+l*o*.73,h+4*s,n+c*o*.34,s,10*s,s),c<2&&i.part("box","#ffa53a",t+(c+.5)*o*.34,h+4*s,n+l*o*.74,o*.21,s*4,s);for(let l of[-1,1]){i.part("box","#aa2c23",t,h+8*s,n+l*o*.84,2*o,1.3*s,s);for(let c of[-1,1])i.bar("#205169",[t+l*o*.72,h+10*s,n+c*o*.72],[t+l*o*1.05,h+13*s,n+c*o*1.05],s*.95)}i.part("roof","#193951",t,h+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,h+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function Wc(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function mf(i,t,e,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let h=o*2.4,l=t+pt(h)*4*s,c=n+st(h)*4*s;i.bar(a,[t,e+(o+1)*s,n],[l,e+(o+3)*s,c],s*.68),i.bar(a,[l,e+(o+3)*s,c],[l,e+(o+7)*s,c],s*.65),i.part("ball","#ffdf98",l,e+(o+7)*s,c,s,s,s)}}function lf(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",t+5*s*pt(a),e+16.6*s,n+5*s*st(a),1.2*s,s,1.2*s)}function $g(i,t,e,n,s,r,a){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(We(i,t,e,n,s,0,2.45,a,!0),i.blocks.push([e,s,26])):Jg(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[h,l]of[[8,31],[-6,-6],[0,-41]])Zg(i,h,Ce(t,h,l),l,1);if(a)for(let h of[-1,1])for(let l=0;l<8;l++){let c=49-l*12,d=8*st(.04*c)+h*(10+r()*3),f=Ce(t,d,c);i.part("box","#654353",d,f+2,c,.75,6,.75),i.part("box","#ffad46",d,f+5,c,1.7,2,1.7),i.part("roof","#224055",d,f+6.6,c,2.1,1.4,2.1),l%3===0&&Yg(i,d+17*h,f,c,1.12,r,!0)}}else if(o==="sky"){We(i,t,e,n,s,0,1.55,a,!0),i.blocks.push([e,s,17]);for(let h=0;h<16;h++){let l=h*xe/16,c=e+pt(l)*29,d=s+st(l)*29,f=h%4?24:37;i.part("cylinder","#fff1cb",c,n+f/2-4,d,2.6,f+8,2.6),i.part("cylinder","#d79842",c,n+f,d,3.4,3,3.4),i.part("cone","#158b9b",c,n+f+8,d,4,15,4)}for(let h=0;h<50;h++){let[l,c]=t.points[h*2];i.part("round","#fff7ed",l*.74,279,c*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){lf(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let h=0;h<6;h++)lf(i,e+pt(h)*40,n,s+st(h)*40,1.7+r(),r)}else if(o==="coral"){for(let h=0;h<8;h++){let l=h*xe/8,c=e+pt(l)*32,d=s+st(l)*32;mf(i,c,n,d,2.1,r),i.part("cylinder","#e6c087",c,n+8,d,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let h=0;h<13;h++){let l=e+st(h*2.4)*h*4,c=s+pt(h*2.4)*h*4,d=100-h*6;Wc(i,l,n-3,c,d,h%2?"#69bbda":"#9473da"),i.blocks.push([l,c,d*.18])}else return!1;return!0}var nr=Es.clone();nr.onBeforeCompile=i=>{i.uniforms.breeze=So,i.uniforms.washMap=er,i.uniforms.focus=Xc,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
 `),i.fragmentShader=`uniform sampler2D washMap; varying vec3 foliage; uniform vec3 focus;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};var Hc=new Map;function Mo(i,t,e,n,s,r,a,o,h,l){let c=l?13:7,d=(f,u)=>{let g=f*xe/c,x=g+h,p=(1+.16*st(x*3+h)+.074*pt(x*5+u)+.09*st(g*7-u))*[.16,.89,1,.76,.31][u];return[e+pt(g)*r*p,n+a*([-.72,-.41,.09,.51,.79][u]+.13*st(g*3+h)+.09*pt(g*6-h)),s+st(g)*o*p]};for(let f=0;f<c;f++){for(let m=0;m<4;m++){let p=d(f,m),y=d(f+1,m),v=d(f+1,m+1),_=d(f,m+1),E=m===3?2:m===2?1:0;i.tri(p,_,v,t[E]),i.tri(p,v,y,t[m===3&&st(f+h)>.24?3:E])}if(i.tri(d(f,4),[e,n+a*.93,s],d(f+1,4),t[3]),i.tri(d(f+1,0),[e,n-a*.81,s],d(f,0),t[0]),!l)continue;let u=f*xe/c,g=pt(u),x=st(u);for(let m=0;m<5;m++){let p=d(f,1+m%4),y=m*1.7-.8,v=p[0]+g*.42,_=p[2]+x*.42,E=p[1]+.46*st(y+h+f),M=.84+.55*st(f*24+m*13),w=.64*M,A=t[m===0?1:m===1?2:m===4?0:3],b=[v+g*M-x*y*.25,E+.7*pt(f+m),_+x*M+g*y*.25];i.tri([v-x*w,E-.4,_+g*w],[v+x*w,E-.3,_-g*w],b,A)}}}function jg(i,t,e,n){let s=new ge,r=i==="snow",a=i==="sakura",o=i==="spore",h=r||i==="pine",l=i==="volcano"||i==="ridge";if(i==="bamboo")for(let c=0;c<(n?6:3);c++){let d=st(c*2.4)*3,f=pt(c*2.4)*3,u=16+8*e();if(s.part("cliff",c%2?"#447832":"#6a9d48",d,u/2-1,f,.49,u+2,.49),n)for(let g=2;g<u;g+=4)s.part("cylinder","#b5c360",d,g,f,.54,.23,.54);for(let g=0;g<9;g++){let x=g*2.4,m=u-g*.88;s.tri([d,m,f],[d+5*pt(x),m+1.8,f+5*st(x)],[d+1.9*pt(x)-st(x),m+1.9,f+1.9*st(x)+pt(x)],g%2?"#87b736":"#268259")}}else if(i==="tundra"||i==="mesa"){let c=i==="tundra";for(let d=0;d<4;d++){let f=(c?4:18)*(1-d*.19);s.part("cliff",c?"#71b4db":"#b74629",d*2,f*.39,st(d)*3,3,f,3,d),s.part("cliff",c?"#effbff":"#f78d51",d*2,f*.89,st(d)*3,2.56,f*.18,2.6,d)}}else if(i==="cypress")s.part("cliff","#643b26",0,2,0,.85,7,.85),s.part("round","#10594e",0,13,0,3.4,12,3.2),s.part("cone","#268149",0,22,0,2.7,11,2.7);else if(i==="prairie")for(let c=0;c<9;c++){let d=pt(c*2.4)*2,f=st(c*2.4)*2,u=1+e()*3;s.tri([d-.25,-1,f],[d+.25,-1,f+.3],[d+1,u,f],"#bb8c29"),s.part("ball","#ffda78",d+1,u,f,.25,.96,.29)}else if(["savanna","marsh","cloudwood"].includes(i)){let c=i==="marsh",d=i==="cloudwood",f=c?9:d?25:16;s.bar("#683f36",[0,c?3:-3,0],[2,f*.72,0],1.8);for(let u=0;u<(n?7:4);u++){let g=u*2.4,x=pt(g)*7,m=st(g)*7;s.bar("#744732",[2,f*.6,0],[x,f,m],.73),c&&s.bar("#6f4529",[0,6,0],[x,-2,m],.68),s.part("ball",c?"#197758":d?"#216858":"#76812a",x,f,m,7,d?9:2.7,7),s.part("ball",c?"#55b262":d?"#459458":"#bcaf31",x,f+2,m,6.8,d?8:2,7),n&&d&&s.bar("#497236",[x,f,m],[x+1,f-e()*18,m+2],.35)}}else if(l){let c=i==="volcano"?"#47324b":"#9c392d";if(s.part("cliff",c,0,3,0,6,14,5,.6),s.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let d=0;d<6;d++)s.part("ball","#562738",pt(d)*5,1,st(d)*5,2,4*e(),3)}else if(i==="crystal"){if(Wc(s,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let c=0;c<5;c++)Wc(s,pt(c)*4,-2,st(c)*4,7+e()*9,c%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(s.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let c of[-1,1])s.bar("#379851",[0,4+c,0],[4*c,6+c,0],1),s.bar("#61b356",[4*c,6+c,0],[4*c,11+c,0],1),s.part("round","#fd5866",4*c,11+c,0,1.1,.92,1.25)}else if(i==="coral"&&n)mf(s,0,0,0,1.5,e);else if(o){let c=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(s.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),s.part(n?"round":"ball",c,0,14,0,8,4.9,8),n){s.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let d=0;d<16;d++){let f=d*2.4,u=2+e()*5;s.part("ball","#ffedc3",pt(f)*u,14+4.85*ff(1-u*u/64),st(f)*u,1,.45,1)}}}else if(h){let c=r?"#265174":["#135750","#21755e","#32587e","#b04925","#156162"][t];s.part("cliff","#5d3b35",0,5,0,.95,15,.95);for(let d=0;d<(n?5:2);d++){let f=n?d:d*3,u=7-f,g=8+3.7*f;if(s.part("cone",r&&!n?"#ceeff9":c,0,g,0,u,13,u,f),r&&n&&s.part("cone","#f0fcff",0,g+1.5,0,u*.93,12,u*.93,f),n)for(let x=0;x<9;x++){let m=x*.698+d,p=u*1.24,y=pt(m),v=st(m);s.tri([p*y,g-7,p*v],[u*.5*y-v*1.5,g-4,u*.5*v+y*1.5],[0,g+2,0],r?"#dcf7ff":"#3e9663")}}}else if(["palm","canal","desert"].includes(i))pf(s,0,0,0,1.35,e);else{let c=a?[["#ac405f","#ff809e","#ffc0cf","#fff0e6"],["#a7497a","#ff90ae","#ffe2ea","#fff7db"],["#a83921","#fd603b","#ffb34c","#ffdf7f"]][t%3]:i==="sky"?["#1d5984","#1aa9a9","#72e5c1","#e0ffe2"]:i==="coral"?["#7741af","#ce4785","#fa8591","#ffc49f"]:[["#114c51","#2e8b56","#80bb3b","#c2df55"],["#154954","#19766b","#4ab86e","#99de70"],["#903929","#e16321","#ffa932","#ffe679"],["#154050","#38894c","#6eb631","#bcdc57"],["#20406a","#1a7176","#55b485","#b6ee75"]][t],d=a?"#662d46":"#4e3441",f=i==="forest"?26:14,u=[1.65,f*.43,.35],g=[-.52,f*.67,.6];n?(s.bar(d,[0,-3,0],u,1.39),s.bar(d,u,g,1.03)):s.bar(d,[0,-3,0],g,1.19);for(let x=0;x<(n?7:3);x++){let m=x*2.4+t*.74,p=pt(m),y=st(m),v=x===0?1:4+e()*4,_=p*v,E=y*v,M=f+(x===0?6:e()*6-2);if(n){let w=[_*.74,M-4.1,E*.62];if(s.bar(d,x%2?u:g,w,.59),s.bar(d,w,[_,M,E],.38),s.bar(d,w,[_-3*y,M-.48,E+3*p],.24),Mo(s,c,_,M,E,6.65,5.48,5.72,m,!0),Mo(s,c,_-3.94*y,M-1.31,E+3.94*p,3.85,3.2,4,m+3,!1),a)for(let A=0;A<6;A++){let b=_+pt(A)*5.6,S=E+st(A)*5.1;s.tri([b-.64,M-1,S],[b+.6,M,S+.47],[b+.96,M-3-e()*2,S+.74],c[A%2+1])}}else{let w=[_*.54,M,E*.54];s.tri([-.3,f*.48,0],[1.1,f*.49,1],w,d);let A=x===0?c[2]:c[1];s.part("ball",A,...w,8.8,5.2,8.3,m),x||s.part("ball",c[3],w[0]+1,M+2,w[2],7.6,4,7,m)}}if(n)for(let x=0;x<6;x++)s.bar(d,[pt(x)*3.5,-.7,st(x)*3.5],[.99,4,0],.56)}return s.finish(nr).geometry}function Kg(i,t){let e=new ge,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let h=0;h<30;h++){let l=t()*6-3,c=t()*6-3,d=.32+t()*.84;e.tri([l-.17,-.4,c],[l+.21,-.32,c+.08],[l+.42,d,c+.24],h%4?a:o)}if(!r&&!s){let h=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let l=0;l<3;l++){let c=l*.66,d=1.32-t()*.64,f=st(l);for(let u=0;u<5;u++){let g=u*xe/5;e.tri([c,d,f],[c+pt(g)*.48,d+.35,f+st(g)*.48],[c+pt(g+1)*.5,d+.22,f+st(g+1)*.5],l===0?"#fffbe1":h)}e.tri([c-.12,d+.12,f],[c+.17,d+.12,f+.08],[c,d+.37,f+.14],"#ffd749")}}for(let h=0;h<5;h++){let l=t()*6-3,c=t()*6-3,d=t()*xe,f=.13+t()*.32;if(h<2||r||s)e.part("ball",s?"#d7f1ff":r?h%2?"#aa6343":"#ebaf69":h?"#767367":"#b4ab85",l,.04,c,f,f*.61,f*.81,d);else{let u=pt(d)*f,g=st(d)*f,x=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([l-u,.06,c-g],[l+g*.5,.12,c-u*.5],[l+u,.06,c+g],x),e.tri([l-u,.06,c-g],[l-g*.5,.07,c+u*.5],[l+u,.06,c+g],x)}}return e.finish(nr).geometry}function Qg(i,t){let e=new ge,n=i==="thorn",s=i==="candy",r=n?"#352136":s?"#975349":"#384478",a=[[0,-2,0],[-1,6,1],[2,10,-1],[1,15,0],[-2,20,1]];for(let o=1;o<5;o++)e.bar(r,a[o-1],a[o],2.1-o*.36);for(let o=0;o<7;o++){let h=o*2.4,l=11+o*1.82,c=a[1+Math.floor(o/2)],d=[pt(h)*6,l-3,st(h)*6],f=[pt(h)*8,l,st(h)*8];if(e.bar(r,c,d,.78),e.bar(r,d,f,.44),n)e.bar(r,d,[d[0]*1.56,l-2,d[2]*1.56],.27),e.part("cone",r,f[0],l+2,f[2],.52,5,.52),t&&(e.bar("#443842",f,[f[0],l-4,f[2]],.08),e.part("ball","#ffb879",f[0],l-4,f[2],.46,.94,.46));else if(e.part(s?"round":"ball",s?["#ff86bf","#ffe29a","#77edcd"][o%3]:o%2?"#5cd3df":"#897cec",f[0],l,f[2],5.6,s?5:2.75,5.6),t)for(let u=0;u<3;u++){let g=f[0]+u-1,x=f[2]+2*st(u),m=l-3-u;e.bar("#9fdfdf",[g,l,x],[g,m,x],.095),e.part("ball","#fff4a4",g,m,x,.42,.83,.42)}}return e.finish(nr).geometry}function hf(i,t,e,n){let s=n===3,r=s?48:144,a=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),o=[],h=[],l=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),c=s?l||i.type==="snow"?33:115:l?7:i.type==="forest"?30:16;for(let m=0;m<c;m++){let p=(t+a())*r,y=(e+a())*r,v=.65+a()*.86,_=a()*xe,E=st(p*.015+i.id)*pt(y*.012)+.41*st(y*.027+p*.023);if(E<-.53||coastDistance(i,p,y)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&kt(p)>26&&kt(p)<171&&kt(y)<181||roadDistance(i,p,y)<(s?5.5:15)||i.districts.some(S=>{let R=p-S.x,V=y-S.z;if(S.kind==="ward")return kt(R*S.dz-V*S.dx)<40&&kt(R*S.dx+V*S.dz)<S.end/2+23;if(!s&&S.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&kt(p)<183&&kt(y)<189)return!0;if(S.kind==="capital")return kt(R)<212&&kt(V)<212||kt(R)<46&&V>0&&V<320;if(S.kind==="town"||S.kind==="port"){let k=S.kind==="town"?148:122;if(kt(R)<k&&kt(V)<70||kt(V)<k&&kt(R)<70)return!0}return["port","manor","farm"].includes(S.kind)?kt(R)<94&&kt(V)<106:s?S.kind==="town"&&kt(R)<69&&kt(V)<69:R*R+V*V<(S.kind==="town"?100:120)**2||kt(R)<34&&V>0&&V<211}))continue;let w=n===0?qc(i,p,y,coastDistance(i,p,y)):Ce(i,p,y);ln.position.set(p,w,y),ln.rotation.set(0,_,0);let A=v*(s?.91:1.02+.42*E);ln.scale.set(A,A*(s?1:1.1+.25*st(p)),A);let b=rn(i,p,y);h.push(b.dark,b.magic,b.play),ln.scale.y*=1+.32*b.magic+.29*b.dark,ln.updateMatrix(),o.push(...ln.matrix.elements)}if(!o.length)return null;let d=rn(i,(t+.5)*r,(e+.5)*r),f=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<d.power*.78,u=d.play>.48?"candy":d.dark>.39?"thorn":"gem",g=f?u+n:i.biome+":"+i.style+":"+n;Hc.has(g)||Hc.set(g,f?Qg(u,n===2):s?Kg(i,rand(571)):jg(i.biome,i.style,rand(159+i.style),n===2));let x=new jr(Hc.get(g),nr,o.length/16);return x.instanceMatrix.array.set(o),x.instanceColor=new ps(new Float32Array(h),3),x.castShadow=n===2,x.receiveShadow=n>=2,x}function t1(i){let t=[],e=new ge,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],h=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let c=0;c<h;c++){let d=c*2.4+i.id*.37,f=.21+n()*.61,u=pt(d)*i.w*f,g=st(d)*i.h*f;c||(u=-cn(451,i.w*.23),g=-cn(874,i.h*.31));let x=coastDistance(i,u,g);if(x<270||i.sites.some(R=>Fn(u-R.x,g-R.z)<450)||roadDistance(i,u,g)<360)continue;let m=cn(x*.95,(c?185+n()*416:526)*(i.relief==="dunes"?.48:1)),p=i.type==="volcano"&&c%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(c+i.id)%5],y=s||i.biome==="tundra"||p==="horn"&&m>470&&i.relief==="cordillera",v=cn(roadDistance(i,u,g)*.74,x*.72,...i.sites.map(R=>(Fn(u-R.x,g-R.z)-(R.kind==="capital"?275:165))*.72),m*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[p]),_=n()*xe,E=n()*.44-.22,M=n()*xe,w=Ce(i,u,g)+m*.9,A={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[p],b=[],S=18;t.push([u,g,v*(p==="spine"?.36:.68)+2]);for(let R=0;R<A.length;R++){let V=[],k=[0,.15,.36,.56,.75,.9,.97,1][R];for(let F=0;F<S;F++){let L=F*xe/S,I=.14*st(5*L+_+k)+.095*pt(8*L-2*k)+.11*st(3*L+_),G=A[R]*(.94+I+.05*n()),z=v*(G*pt(L)+k*E),B=v*G*st(L)*(p==="spine"?.5:.87),T=u+z*pt(M)-B*st(M),U=g+B*pt(M)+z*st(M),N=w-m*(1-k)*.93;R?R<7&&(N+=m*((n()-.5)*.072+.09*I+.038*st(4*L+_))):N=Math.min(N,Ce(i,T,U))-32,p==="caldera"&&R>5&&(N-=m*(R===6?.17:.26)),V.push([T,N,U])}if(R===1)for(let[F,,L]of V)t.push([u+.89*(F-u),g+.89*(L-g),v*.25+2]);b.push(V)}for(let R=1;R<b.length;R++)for(let V=0;V<S;V++){let k=(V+1)%S,F=b[R-1][V],L=b[R-1][k],I=b[R][k],G=b[R][V],z=R/7,B=.5+.5*pt(5*V+_),T=Ke(r).clone().lerp(Ke(a),.24+.46*z+.25*B);p==="mesa"&&T.multiplyScalar(R%2?.97:.71),y?T.lerp(Ke("#f1f9ff"),Wt((z-.53+.23*pt(3*V+_))*3.8)):p==="caldera"&&R>5?T.lerp(Ke("#ff6225"),R===7?.94:.35):p!=="horn"&&p!=="spine"&&T.lerp(Ke(o),Wt((z-.72)*3.9)*.84),e.tri(F,G,L,T),R<7&&e.tri(L,G,I,T)}}if(!e.p.length)return null;let l=e.finish(uf);return l.userData.blocks=t,l.castShadow=!1,l}function Gc(i,t,e,n,s){let[r,a,o]=[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],h=s.paving===3,l=h?52:26,c=130/l,d=h?2:s.paving===0?1:6,f=12/d;for(let u=0;u<2;u++){let g=(x,m)=>{let p=t+(u?x:m),y=e+(u?m:x);return[p,n(p,y)+.105,y]};for(let x=-l/2;x<l/2;x++){let m=x*c;if(!(u&&kt(m+c/2)<5))for(let p=0;p<d;p++){let y=p*f-6,v=d>2&&(p===0||p===d-1)?o:(p+x)%3?r:a,_=m+c-(h?.15:.04),E=g(m,y),M=g(_,y),w=g(_,y+f-.04),A=g(m,y+f-.04);i.tri(E,M,w,v),i.tri(w,A,E,v)}}}}function e1(i,t,e,n){let s=new ge,r=rand(i.id*7919+e*3517+6931),a=(h,l)=>Ce(i,h,l);if(s.blocks=[],t.kind==="center"){let h=i.id?0:-24,l=i.id?0:-74,c=a(h,l);if($g(s,i,h,c,l,r,n)||qg(s,i,h,c,l,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(We(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let d=i.type==="sakura"?2:3;for(let f of[-1,1])for(let u=0;u<d;u++){let g=f*(87+(i.type==="canal"?24:0)),x=(u-1)*119;coastDistance(i,g,x)<134||(_o(s,i,g,x,a,rand(32191+i.id*179+u*691+f),n),n&&Gc(s,g,x,a,i))}}if(i.type==="sakura"&&n)for(let d=0;d<2;d++){let f=37-36*d;for(let u=-10;u<10;u++){let g=u*2,x=c+22+.032*g*g;if(s.bar("#623944",[g,x,f],[g+2,c+22+.032*(g+2)**2,f],.083),u%2===0){s.part("round",u%4?"#f73929":"#ff9d30",g,x-1.3,f,.8,1.17,.8);for(let m of[-1,1])s.part("cylinder","#722934",g,x-1.3+m,f,.45,.33,.45);s.part("cone","#ffc960",g,x-2.86,f,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?tf(s,i,t,a,r,n,_o,Gc):t.kind==="ward"?of(s,i,t,a,n):t.kind==="town"?(_o(s,i,t.x,t.z,a,r,n),n&&Gc(s,t.x,t.z,a,i)):af(s,i,t.x,t.z,a,r,n,t.kind);let o=s.finish(Ni);if(o.userData.blocks=s.blocks,t.kind==="port"){o.userData.fleet=[];for(let h of[-1,1]){let l=new ge;if(!qh(l,i,t,h))continue;let c=l.finish(Ni);c.castShadow=n,o.add(c),o.userData.fleet.push(c)}}if(s.rotor){let h=s.rotor.finish(Ni);h.position.set(t.x,a(t.x,t.z)+62,t.z+24),h.castShadow=n,o.add(h),o.userData.rotor=h}return o.castShadow=o.receiveShadow=n,o}function n1(i,t,e){let n=new ge,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let l=0;l<96;l++){let c=(t+s())*144,d=(e+s())*144,f=coastDistance(i,c,d);if(f<1||f>68||i.port&&kt(c-i.port.x)<26&&kt(d-i.port.shore)<130||roadDistance(i,c,d)<14)continue;let u=Ce(i,c,d),g=rn(i,c,d);if(st(c*.044+i.id)+pt(d*.059)>.73||r&&s()<.37){let m=.45+s()*1.34;for(let p=0;p<5;p++){let y=c+st(p*2.4)*p*m,v=d+pt(p*2.4)*p*m,_=Ce(i,y,v),E=(2.1-.39*p)*m;n.part("ball",p%2?"#807976":o,y,_-.16,v,E,.58*E,.74*E,p),r&&n.part("ball","#e5faff",y,_+.19*E,v,E*.95,.46*E,.72*E,p)}}else if(f>27&&!r&&!a){f>42&&s()<.15&&["palm","coral"].includes(i.biome)&&pf(n,c,u,d,.72,s);let m=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let p=0;p<22;p++){let y=p*2.4,v=c+2.8*st(y)*s(),_=d+2.8*pt(y)*s(),E=u+1+s()*2.2;n.tri([v-.26,u-.52,_],[v+.21,u-.5,_+.15],[v+2*st(y),E,_+pt(y)],p%4?m:"#ead88b")}if(g.magic>.38)for(let p=0;p<3;p++)n.part("ball",g.glow,c+st(p*3)*2,u+2.16,d+pt(p*3)*2,.46,.44,.42)}else if(f>10&&!r&&s()<.16)n.bar("#9a7550",[c-3,u+.04,d-1],[c+3,u+.19,d+1],.43),n.bar("#bb9465",[c,u+.21,d],[c-1,u+.54,d+2],.25);else if(f<26&&!r){let m=s()<.5?"#ff8958":"#ffd8bd";for(let p=0;p<5;p++){let y=p*xe/5;n.tri([c-.19*pt(y),u+.1,d+.19*st(y)],[c+.19*pt(y),u+.12,d-.19*st(y)],[c+st(y)*.85,u+.11,d+pt(y)*.85],m)}n.part("ball",m,c,u+.09,d,.33,.18,.33)}}if(!n.p.length)return null;let h=n.finish(Ni);return h.castShadow=!1,h}function i1(i){let t=new Map,e=-1e6,n=0;function s(a){a&&(i.remove(a),a.isInstancedMesh?a.dispose():a.traverse(o=>{o.material.userData.routes&&(o.material.userData.routes.dispose(),o.material.dispose()),o.geometry.dispose()}))}function r(a,o,h=!1){if(!(!h&&Fn(e-a,n-o)<20)){e=a,n=o;for(let l of worlds){let m=function(v,_){if(!g.has(v)){let E=_();g.set(v,E),E&&(E.position.set(l.x,0,l.y),i.add(E))}return x.add(v),g.get(v)},y=function(v,_,E){let M=Math.floor((c-_)/v),w=Math.floor((c+_)/v),A=Math.floor((d-_)/v),b=Math.floor((d+_)/v);for(let S=M;S<=w;S++)for(let R=A;R<=b;R++){let V=(S+.5)*v,k=(R+.5)*v,F=Fn(V-c,k-d);F>_||kt(V)>1.25*l.w+v||kt(k)>1.25*l.h+v||E(S,R,F)}},c=a-l.x,d=o-l.y,f=t.get(l);if(kt(c)>1.25*l.w+2900||kt(d)>1.25*l.h+2900){if(f){for(let v of f.parts.values())s(v);t.delete(l)}continue}planRoads(l);let u=f||{parts:new Map,blocks:[]},g=u.parts,x=new Set;u.rotors=[],u.fleet=[],u.blocks=[],t.set(l,u);let p=m("p",()=>t1(l));if(p)for(let v of p.userData.blocks)kt(c-v[0])<510&&kt(d-v[1])<510&&u.blocks.push(v);for(let v=0;v<l.districts.length;v++){let _=l.districts[v],E=Fn(c-_.x,d-_.z);if(E>(_.kind==="ward"?1320:2300))continue;let M=E<(_.kind==="capital"?525:390),w=m("s"+v+":"+M,()=>e1(l,_,v,M));M&&u.blocks.push(...w.userData.blocks),w.userData.fleet&&u.fleet.push(...w.userData.fleet),w.userData.rotor&&u.rotors.push(w.userData.rotor)}y(bo,2620,(v,_,E)=>{let M=E<645;m("g"+v+":"+_+":"+M,()=>Xg(l,v,_,M))}),y(144,870,(v,_,E)=>{let M=E<160?2:0;m("t"+v+":"+_+":"+M,()=>hf(l,v,_,M))}),kt(coastDistance(l,c,d))<510&&y(144,335,(v,_)=>m("beach"+v+":"+_,()=>n1(l,v,_))),y(48,113,(v,_)=>m("f"+v+":"+_,()=>hf(l,v,_,3)));for(let[v,_]of g)x.has(v)||(s(_),g.delete(v))}}}return{nearby:t,stream:r}}var s1=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function r1(i){let t=new pe,e=[],n=new ge;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let _ of[-1,1]){n.part("round","#10263d",_*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",_*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[_*2,0,-5],[_*4,2,-10],.57);let E=new ge;E.tri([0,0,-6],[17*_,.4,1],[0,0,6],"#25a8b7"),E.tri([0,0,-6],[17*_,.4,1],[13*_,.5,-3],"#ffb23e"),E.tri([0,0,6],[17*_,.4,1],[7*_,.2,6],"#154771");for(let w=0;w<5;w++)E.part("ball","#ffe69e",(3+2*w)*_,.11*w,-2+.5*w,.63,.26,1.2);let M=E.finish();M.position.x=1.4*_,t.add(M),e.push(M)}t.add(n.finish()),i.add(t);let s=new pe,r=new ge,a=new ge;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let _ of[-1,1])for(let E of[-1,1])r.part("cliff","#318579",4*_,3,2.35*E,1.63,8,1.54);for(let _=0;_<8;_++)r.part("ball","#47a085",6+_*1.85,7-_*.45,0,3,3-_*.32,3-_*.32),r.part("cone","#ff945f",_*2,12-_*.85,0,1.6-_*.14,4-_*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let _ of[-1,1])a.part("round","#173345",-6.7,15.7,_*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,_*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,_],[-3,20,3*_],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let h=Es.clone();for(let _ of[s,t])_.traverse(E=>{E.isMesh&&(E.material=h)});let l=rand(4841),c=430,d=new Ee,f=new Fe(new Float32Array(3*c),3),u=Array.from({length:c},()=>[l()*86,l()*48,l()*86]);d.setAttribute("position",f);let g=new Ws(d,new ms({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));g.material.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},g.frustumCulled=!1,i.add(g);let x={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},m=(_,E)=>_-E*Math.floor(_/E)-E*.5,p=-9999,y=0,v=!1;return(_,E,M,w,A,b,S)=>{let R=b.power*S;h.color.setRGB(1,1,1).lerp(b.stone,.73*R),h.emissive.copy(b.glow).multiplyScalar(.057*R);let V=E?.type;if(s.visible=["pine","forest","spore","cactus"].includes(V),s.visible){let T=_*.21,U=22+4*pt(T),N=103+4*st(T);s.position.set(E.x+U,Ce(E,U,N),E.y+N),s.rotation.y=.28+.15*st(T),o.rotation.z=.24+.36*st(_*.8),o.rotation.x=.17*pt(T)}Fn(M-p,A-y)>330&&(p=M,y=A,v=!E);let k=_*.19,F=p+st(k)*84,L=y-(v?142:34)-pt(k)*56,I=islandAt(F,L),G=1-Wt((Fn(F-M,L-A)-58)/48),z=v?4+8*st(2*k)+G*(w+52):w+55+13*st(k);if(t.position.set(F,we(z,I?Ce(I,F-I.x,L-I.y)+35:0),L),t.rotation.set(.09*pt(2*k),-je/2-k,.17*st(k),"YXZ"),e[0].rotation.z=st(_*2)*.39,e[1].rotation.z=-e[0].rotation.z,g.visible=!!x[V]||R>.015,!g.visible)return;g.material.opacity=x[V]?.84:R*.83,g.material.size=.33+.24*b.magic*S,g.material.color.setHex(x[V]||16772524).lerp(b.glow,R);let B=["snow","sakura","sky","crystal"].includes(V);for(let T=0;T<c;T++){let[U,N,X]=u[T],W=1.2+R*3.4;f.setXYZ(T,M+m(U-M+st(_+T)*W+_*2,86),w+14+m(N-w+_*(B?-3:2)+R*st(_*.81+T)*3,48),A+m(X-A+pt(_+T)*W,86))}f.needsUpdate=!0}}var gf=`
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
`,o1=gf+`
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
}`,a1=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,c1=gf+`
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
}`,Qs={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function l1(i){let t=new Ee,e=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,h=n()*75,l=n()*120;e.push(o,h,l,o,h,l)}t.setAttribute("position",new ce(e,3));let s={clock:{value:0},force:{value:0}},r=new to(t,new Le({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let t=new Jr({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=co;let e=new us,n=new Pe(61,1,.34,6500);e.fog=new $r(13494772,57e-5);let s=new ao(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new so(16776703,10205642,1.85),a=new oo(16762497,0,47,1.5);e.add(s,s.target,r,a);let o={value:0},h={value:0},l=r1(e),c=Lh(t,e,n,o,h),d=Nn(13494772),f=Nn(16755322),u=Nn(3690377),g=Nn(16772816),x=Nn(9555967),m=Nn(16750417),p=l1(e),y={grain:er,cloudRoll:Uh(rand(819)),solar:{value:Fi()},luna:{value:Fi()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:Nn(16777215)},t:{value:0},dusk:o,night:h,horizonTint:{value:Nn(16777215)},zenith:{value:Nn(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:Qs.clear[4]}},v=new ve(new eo(5260,42,24),new Le({side:De,vertexShader:s1,fragmentShader:o1,uniforms:y,depthWrite:!1})),_=new ve(new gi(2,2,96,96),new Le({vertexShader:a1,fragmentShader:c1,uniforms:y}));_.frustumCulled=!1,_.rotation.x=-je/2,e.add(v,_);let E=rand(905),M=new Ee,w=[];for(let P=0;P<120;P++)w.push((E()<.5?1:-1)*(1+E()*2),E(),E());M.setAttribute("position",new ce(w,3));let A=new Ws(M,new ms({size:.56,color:15466495,transparent:!0,opacity:.82}));A.frustumCulled=!1,e.add(A);let b=nf(ge,{Group:pe}),S=sf(ge,{Group:pe});e.add(b.group,S);let R=new ge;for(let P=0;P<4;P++){let Y=P*1.53+.32,Q=st(Y)*781,at=pt(Y)*781,H=125+P*20;R.part("ball","#776355",Q,H,at,58,32,49),R.part("cylinder","#88bd4a",Q,H+20,at,44,7,44);for(let gt=0;gt<7;gt++)R.part("round","#fffdfa",Q+pt(gt)*31,H-9,at+st(gt)*31,26,12,24),R.part("cone","#317b4c",Q+pt(gt)*26,H+33,at+st(gt)*26,8,26,8);R.part("cylinder","#ffdf9d",Q,H+38,at,10,31,10),R.part("cone","#198287",Q,H+66,at,13,29,13)}let V=R.finish();e.add(V);let k=new ge;for(let P=0;P<45;P++){let Y=P*2.4,Q=69+E()*270,at=38+E()*117,H=st(Y)*Q,gt=pt(Y)*Q;k.part("round",P%3?"#ff6b32":"#ffb44e",H,at,gt,1.65,2.7,1.65),k.part("cylinder","#77333d",H,at-2,gt,1.27,.42,1.27),k.part("ball","#fff3ad",H,at-2.3,gt,.74,.85,.74),k.part("box","#e34530",H,at-3.61,gt,.25,2,.13)}let F=k.finish(Ni);F.castShadow=!1,e.add(F);let L=[];for(let P=0;P<9;P++){let Y=new pe;for(let Q of[-1,1]){let at=new ge;at.tri([0,0,0],[Q*2,.5,0],[0,0,1.1],"#fffefa"),at.tri([Q*2,.5,0],[Q*3.4,.22,.6],[0,0,1.1],"#fffbec"),Y.add(at.finish())}L.push(Y),e.add(Y)}let{nearby:I,stream:G}=i1(e),z=Fh(e,ge,Ce),B=kh(e,ge,Ce,worlds,climateAt),T=Zh(e,ge,Ce),U=$h(e,ge,Ce),N=Qh(ge,e,Ce,I),X=je,W=1,q=0,nt=0,rt=0;function ht(){W=Math.min(devicePixelRatio||1,1.55,ff(185e4/(innerWidth*innerHeight))),t.setPixelRatio(W),t.setSize(innerWidth,innerHeight,!1),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}ht(),addEventListener("resize",ht);function _t(P,Y,Q,at,H){let gt=player.x,dt=player.y,vt=P/1e3,mt=yo(Y,gt,dt),{weather:Ot,strength:Mt,offshore:O,coast:C}=Y?{weather:Y.weather,strength:1}:climateAt(gt,dt),[K,ct,ft,ot,It]=Qs[Ot]||Qs.clear,yt=ot*Mt,Ct=Ot==="aurora"?Mt:0,Kt=pt(vt*xe/360),ut=h.value=Wt((.08-Kt)*2.3),At=o.value=Wt(1-kt(Kt-.08)*2.1),Ft=vt*xe/360,Bt=y.solar.value.set(.47-.38*st(Ft),.41*Kt+.044,-.88).normalize(),Rt=y.luna.value.set(-.36+.4*st(Ft),-.42*Kt+.03,-.9).normalize();s.intensity=(2.32-ut*1.16)*(1-yt*.61),s.color.copy(g).lerp(m,At).lerp(x,ut),r.intensity=1.91-.97*ut-.31*At,r.color.setHex(16776703).lerp(x,ut).lerp(Ke(K),Mt*.25),e.fog.color.copy(d).lerp(Ke(K),Mt).lerp(f,At*.91).lerp(u,ut*.94),e.fog.density=Qs.clear[4]+(It-Qs.clear[4])*Mt;let jt=Y||C,Nt=jt?rn(jt,gt-jt.x,dt-jt.y):$s,te=Y?1:1-Wt(O/650),Z=Nt.dark*te,bt=Nt.magic*te,it=Nt.power*te;a.position.set(gt,mt+6,dt),a.intensity=(3+41*ut)*Z,l(vt,Y,gt,mt,dt,Nt,te),y.gloom.value=Z,y.spell.value=bt,y.joy.value=Nt.play*te,y.ember.value=Nt.red*te,y.realmSky.value.copy(Nt.sky).multiplyScalar(1-.83*ut).convertLinearToSRGB(),e.fog.color.lerp(Nt.fog,it*.89).multiplyScalar(1-it*.66*ut),e.fog.density+=Nt.mist*te,s.intensity*=1-.63*Z+.17*bt,s.color.lerp(Nt.glow,it*.31),r.color.lerp(Nt.fog,it*.48),r.intensity*=1-.41*Z+.15*bt,y.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),y.zenith.value.copy(Ke(ct)).multiplyScalar(1-ut*.92).convertLinearToSRGB(),y.fogfall.value=e.fog.density,y.veil.value=Mt*ft,y.storm.value=yt,y.t.value=vt,y.curtain.value=Ct*(.56+.44*ut),y.bow.value=(1-Z)*(Ot==="bloom"||Ot==="rain"?Mt:0)*(1-ut),p(vt,yt),G(gt,dt),T(vt,Y,gt,dt),B(vt,Y,gt,mt,dt),z(vt,Y,gt,dt);for(let Vt of I.values())Vt.fleet.forEach((Jt,qt)=>Jt.position.y=.26*st(vt*1.6+qt*2));N(vt,Y,gt,dt,Nt),U(vt,Y,gt,dt,ut,dir,O);for(let Vt of I.values())for(let Jt of Vt.rotors)Jt.rotation.z=vt*.44;_.position.set(gt,0,dt),v.position.set(gt,mt,dt),V.position.set(gt,we(mt+40,Y?.type==="sky"?525:154)+st(vt*.3)*6,dt),F.visible=!!Y&&["spore","sakura","town"].includes(Y.type),F.visible&&F.position.set(Y.x+st(vt*.13)*21,23+st(vt*.31)*7,Y.y+pt(vt*.11)*19),V.visible=Y?.type==="sky"||Ot==="bloom"&&Mt>.45,s.target.position.set(gt,mt,dt),s.position.copy(Bt).lerp(Rt,ut),s.position.y=we(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let Vt=0;Vt<L.length;Vt++){let Jt=L[Vt],qt=vt*.11+Vt*.74;Jt.position.set(gt+st(qt)*(90+12*Vt),38+mt+st(Vt*5)*12,dt+pt(qt)*131),Jt.rotation.y=qt,Jt.children[0].rotation.z=st(vt*4+Vt)*.4,Jt.children[1].rotation.z=-Jt.children[0].rotation.z}So.value=vt,b.group.userData.tick(vt,walking),S.userData.tick(vt,walking),(walking||dir===-je/2)&&(X=je/2-dir),b.group.visible=!!Y&&!H,S.visible=!Y&&!H,b.group.position.set(gt,mt+(walking?.19*kt(st(gait)):0),dt),b.group.rotation.y=X;for(let Vt=0;Vt<2;Vt++){let Jt=walking?st(gait+Vt*je):0;b.legs[Vt].rotation.x=Jt*.69,b.arms[Vt].rotation.x=-Jt*.52}let lt=st(gt*.086+dt*.044+vt*1.45)+.57*pt(gt*.14-dt*.094-vt*1.93);S.position.set(gt,.16+lt*(.26+.23*yt),dt),S.rotation.set(.03*st(vt),X,.055*st(1.5*vt),"YXZ");let Tt=(Y?25:42)/zoom,St=Y?5.5:9;if(A.visible=walking&&!Y,A.visible){A.position.set(gt,0,dt),A.rotation.y=X;let Vt=M.attributes.position;for(let Jt=0;Jt<120;Jt++){let qt=(w[Jt*3+2]+vt*1.3)%1;Vt.setXYZ(Jt,w[Jt*3]*(1+qt*1.9),.15+w[Jt*3+1]*(1-qt),-3-23*qt)}Vt.needsUpdate=!0}if(H)n.position.set(gt,mt+St,dt),n.lookAt(gt+st(Q),mt+St+Math.tan(.28-at),dt-pt(Q));else{let Vt=gt-st(Q)*Tt*pt(at),Jt=dt+pt(Q)*Tt*pt(at),qt=islandAt(Vt,Jt);n.position.set(Vt,we(mt+St+st(at)*Tt,2+yo(qt,Vt,Jt)),Jt),n.lookAt(gt,mt+St+Tt*.173,dt)}Xc.value.set(gt,mt+3,dt),c();let Ht=P-q;q=P,Ht>0&&Ht<2e3&&(rt+=Ht,++nt===25&&(rt/25>32&&W>.77&&(W*=.83,t.setPixelRatio(W)),rt=nt=0))}return _t.grade=(P,Y,Q,at,H)=>Math.abs(yo(P,Y+at*10,Q+H*10)-yo(P,Y,Q))*.1,_t.landAt=P=>{let Y=islandAt(P.x,P.y);if(!Y)return;G(P.x,P.y,!0);let Q=I.get(Y).blocks.slice();if(Y.type==="ridge"){for(let[H,gt]of I)if(H!==Y&&H.type==="ridge")for(let[dt,vt,mt]of gt.blocks)Q.push([dt+H.x-Y.x,vt+H.y-Y.y,mt])}let at=(H,gt)=>!Q.some(([dt,vt,mt])=>(H-Y.x-dt)**2+(gt-Y.y-vt)**2<mt*mt);if(!at(P.x,P.y))for(let H=3;H<we(Y.w,Y.h);H+=3)for(let gt=0;gt<36;gt++){let dt=P.x+st(gt*xe/36)*H,vt=P.y+pt(gt*xe/36)*H;if(at(dt,vt)&&islandAt(dt,vt)===Y){P.x=dt,P.y=vt;return}}},_t.blocked=(P,Y)=>{let Q=islandAt(P,Y),at=I.get(Q);if(!at)return!1;function H(gt,dt){return dt.blocks.some(([vt,mt,Ot])=>{let Mt=gt.x+vt,O=gt.y+mt,C=(P-Mt)**2+(Y-O)**2;return C<Ot*Ot&&C<(player.x-Mt)**2+(player.y-O)**2})}if(H(Q,at))return!0;if(Q.type==="ridge"){for(let[gt,dt]of I)if(gt!==Q&&gt.type==="ridge"&&H(gt,dt))return!0}return!1},_t.legend=po,_t.sightings=B.sites,_t.population=P=>[Yh(P),po(P)].filter(Boolean).join(" \xB7 "),_t.realm=rn,_t.routeNames=Hh,_t};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
