/* Three.js r170, MIT. See THREE-LICENSE.txt */
(()=>{var Df=0,hl=1,Lf=2;var _o=1,Uf=2,jn=3,bi=0,qe=1,Cn=2,vi=0,ls=1,fl=2,ul=3,dl=4,Nf=5,Ui=100,Ff=101,Of=102,zf=103,kf=104,Bf=200,Vf=201,Hf=202,Gf=203,ha=204,fa=205,Wf=206,Xf=207,qf=208,Yf=209,Zf=210,Jf=211,$f=212,jf=213,Kf=214,ua=0,da=1,pa=2,ds=3,ma=4,ga=5,xa=6,_a=7,Cc=0,Qf=1,tu=2,yi=0,eu=1,nu=2,iu=3,su=4,ru=5,ou=6,au=7;var bh=300,ps=301,ms=302,va=303,ya=304,vo=306,zi=1e3,Oi=1001,ba=1002,ln=1003,cu=1004;var pr=1005;var xn=1006,Po=1007;var Qn=1008;var ni=1009,Mh=1010,Sh=1011,js=1012,Rc=1013,ii=1014,Nn=1015,sr=1016,Ic=1017,Pc=1018,gs=1020,wh=35902,Th=1021,Eh=1022,Rn=1023,Ah=1024,Ch=1025,hs=1026,xs=1027,Dc=1028,Lc=1029,Rh=1030,Uc=1031;var Nc=1033,Vr=33776,Hr=33777,Gr=33778,Wr=33779,Ma=35840,Sa=35841,wa=35842,Ta=35843,Ea=36196,Aa=37492,Ca=37496,Ra=37808,Ia=37809,Pa=37810,Da=37811,La=37812,Ua=37813,Na=37814,Fa=37815,Oa=37816,za=37817,ka=37818,Ba=37819,Va=37820,Ha=37821,Xr=36492,Ga=36494,Wa=36495,Ih=36283,Xa=36284,qa=36285,Ya=36286;var qr=2300,Za=2301,Do=2302,pl=2400,ml=2401,gl=2402;var lu=3200,hu=3201;var Ph=0,fu=1,_i="",mn="srgb",As="srgb-linear",yo="linear",oe="srgb";var Yi=7680;var xl=519,uu=512,du=513,pu=514,Dh=515,mu=516,gu=517,xu=518,_u=519,_l=35044;var vl="300 es",ti=2e3,Yr=2001,Mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ge=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Lo=Math.PI/180,Ja=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ge[i&255]+Ge[i>>8&255]+Ge[i>>16&255]+Ge[i>>24&255]+"-"+Ge[t&255]+Ge[t>>8&255]+"-"+Ge[t>>16&15|64]+Ge[t>>24&255]+"-"+Ge[e&63|128]+Ge[e>>8&255]+"-"+Ge[e>>16&255]+Ge[e>>24&255]+Ge[n&255]+Ge[n>>8&255]+Ge[n>>16&255]+Ge[n>>24&255]).toLowerCase()}function en(i,t,e){return Math.max(t,Math.min(e,i))}function vu(i,t){return(i%t+t)%t}function Uo(i,t,e){return(1-e)*i+e*t}function ks(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function tn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],x=s[0],m=s[3],p=s[6],v=s[1],y=s[4],_=s[7],S=s[2],b=s[5],w=s[8];return r[0]=a*x+o*v+l*S,r[3]=a*m+o*y+l*b,r[6]=a*p+o*_+l*w,r[1]=c*x+h*v+u*S,r[4]=c*m+h*y+u*b,r[7]=c*p+h*_+u*w,r[2]=f*x+d*v+g*S,r[5]=f*m+d*y+g*b,r[8]=f*p+d*_+g*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=d*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(No.makeScale(t,e)),this}rotate(t){return this.premultiply(No.makeRotation(-t)),this}translate(t,e){return this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},No=new Zt;function Lh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function yu(){let i=Zr("canvas");return i.style.display="block",i}var yl={};function Zs(i){i in yl||(yl[i]=!0,console.warn(i))}function bu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Mu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Su(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:As,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(i.r=ei(i.r),i.g=ei(i.g),i.b=ei(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(i.r=fs(i.r),i.g=fs(i.g),i.b=fs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_i?yo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function fs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var bl=[.64,.33,.3,.6,.15,.06],Ml=[.2126,.7152,.0722],Sl=[.3127,.329],wl=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[As]:{primaries:bl,whitePoint:Sl,transfer:yo,toXYZ:wl,fromXYZ:Tl,luminanceCoefficients:Ml,workingColorSpaceConfig:{unpackColorSpace:mn},outputColorSpaceConfig:{drawingBufferColorSpace:mn}},[mn]:{primaries:bl,whitePoint:Sl,transfer:oe,toXYZ:wl,fromXYZ:Tl,luminanceCoefficients:Ml,outputColorSpaceConfig:{drawingBufferColorSpace:mn}}});var Zi,$a=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zi===void 0&&(Zi=Zr("canvas")),Zi.width=t.width,Zi.height=t.height;let n=Zi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ei(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wu=0,Jr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=rr(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fo(s[a].image)):r.push(Fo(s[a]))}else r=Fo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Fo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?$a.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tu=0,nn=class i extends Mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=xn,a=Qn,o=Rn,l=ni,c=i.DEFAULT_ANISOTROPY,h=_i){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tu++}),this.uuid=rr(),this.name="",this.source=new Jr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=bh;nn.DEFAULT_ANISOTROPY=1;var ae=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,_=(d+1)/2,S=(p+1)/2,b=(h+f)/4,w=(u+x)/4,C=(g+m)/4;return y>_&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=w/n):_>S?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=b/s,r=C/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=w/r,s=C/r),this.set(n,s,r,e),this}let v=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-x)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends Mi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Jr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends ja{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$r=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ln,this.minFilter=ln,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*x,v=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let S=Math.sqrt(y),b=Math.atan2(S,p*v);m=Math.sin(m*b)/S,o=Math.sin(o*b)/S}let _=o*v;if(l=l*m+f*_,c=c*m+d*_,h=h*m+g*_,u=u*m+x*_,m===1-o){let S=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=S,c*=S,h*=S,u*=S}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(en(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},et=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(El.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(El.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(en(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Oo=new et,El=new Fn,si=class{constructor(t=new et(1/0,1/0,1/0),e=new et(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Tn):Tn.fromBufferAttribute(r,a),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(t.matrixWorld),this.union(mr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bs),gr.subVectors(this.max,Bs),Ji.subVectors(t.a,Bs),$i.subVectors(t.b,Bs),ji.subVectors(t.c,Bs),ui.subVectors($i,Ji),di.subVectors(ji,$i),Ai.subVectors(Ji,ji);let e=[0,-ui.z,ui.y,0,-di.z,di.y,0,-Ai.z,Ai.y,ui.z,0,-ui.x,di.z,0,-di.x,Ai.z,0,-Ai.x,-ui.y,ui.x,0,-di.y,di.x,0,-Ai.y,Ai.x,0];return!zo(e,Ji,$i,ji,gr)||(e=[1,0,0,0,1,0,0,0,1],!zo(e,Ji,$i,ji,gr))?!1:(xr.crossVectors(ui,di),e=[xr.x,xr.y,xr.z],zo(e,Ji,$i,ji,gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},qn=[new et,new et,new et,new et,new et,new et,new et,new et],Tn=new et,mr=new si,Ji=new et,$i=new et,ji=new et,ui=new et,di=new et,Ai=new et,Bs=new et,gr=new et,xr=new et,Ci=new et;function zo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ci.fromArray(i,r);let o=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),l=t.dot(Ci),c=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Eu=new si,Vs=new et,ko=new et,ri=class{constructor(t=new et,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Eu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);let e=Vs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(ko)),this.expandByPoint(Vs.copy(t.center).sub(ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Yn=new et,Bo=new et,_r=new et,pi=new et,Vo=new et,vr=new et,Ho=new et,Ks=class{constructor(t=new et,e=new et(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Bo.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),pi.copy(this.origin).sub(Bo);let r=t.distanceTo(e)*.5,a=-this.direction.dot(_r),o=pi.dot(this.direction),l=-pi.dot(_r),c=pi.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Bo).addScaledVector(_r,f),d}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);let n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){Vo.subVectors(e,t),vr.subVectors(n,t),Ho.crossVectors(Vo,vr);let a=this.direction.dot(Ho),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;pi.subVectors(this.origin,t);let l=o*this.direction.dot(vr.crossVectors(pi,vr));if(l<0)return null;let c=o*this.direction.dot(Vo.cross(pi));if(c<0||l+c>a)return null;let h=-o*pi.dot(Ho);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,x,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ki.setFromMatrixColumn(t,0).length(),r=1/Ki.setFromMatrixColumn(t,1).length(),a=1/Ki.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f+x*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,x=c*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+x,e[1]=l*u,e[5]=x*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+x,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Au,t,Cu)}lookAt(t,e,n){let s=this.elements;return an.subVectors(t,e),an.lengthSq()===0&&(an.z=1),an.normalize(),mi.crossVectors(n,an),mi.lengthSq()===0&&(Math.abs(n.z)===1?an.x+=1e-4:an.z+=1e-4,an.normalize(),mi.crossVectors(n,an)),mi.normalize(),yr.crossVectors(an,mi),s[0]=mi.x,s[4]=yr.x,s[8]=an.x,s[1]=mi.y,s[5]=yr.y,s[9]=an.y,s[2]=mi.z,s[6]=yr.z,s[10]=an.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],x=n[6],m=n[10],p=n[14],v=n[3],y=n[7],_=n[11],S=n[15],b=s[0],w=s[4],C=s[8],T=s[12],E=s[1],I=s[5],B=s[9],z=s[13],F=s[2],X=s[6],P=s[10],Y=s[14],G=s[3],k=s[7],M=s[11],R=s[15];return r[0]=a*b+o*E+l*F+c*G,r[4]=a*w+o*I+l*X+c*k,r[8]=a*C+o*B+l*P+c*M,r[12]=a*T+o*z+l*Y+c*R,r[1]=h*b+u*E+f*F+d*G,r[5]=h*w+u*I+f*X+d*k,r[9]=h*C+u*B+f*P+d*M,r[13]=h*T+u*z+f*Y+d*R,r[2]=g*b+x*E+m*F+p*G,r[6]=g*w+x*I+m*X+p*k,r[10]=g*C+x*B+m*P+p*M,r[14]=g*T+x*z+m*Y+p*R,r[3]=v*b+y*E+_*F+S*G,r[7]=v*w+y*I+_*X+S*k,r[11]=v*C+y*B+_*P+S*M,r[15]=v*T+y*z+_*Y+S*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],x=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+x*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],x=t[13],m=t[14],p=t[15],v=u*m*c-x*f*c+x*l*d-o*m*d-u*l*p+o*f*p,y=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,_=h*x*c-g*u*c+g*o*d-a*x*d-h*o*p+a*u*p,S=g*u*l-h*x*l-g*o*f+a*x*f+h*o*m-a*u*m,b=e*v+n*y+s*_+r*S;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return t[0]=v*w,t[1]=(x*f*r-u*m*r-x*s*d+n*m*d+u*s*p-n*f*p)*w,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*p+n*l*p)*w,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*w,t[4]=y*w,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*w,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*w,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*w,t[8]=_*w,t[9]=(g*u*r-h*x*r-g*n*d+e*x*d+h*n*p-e*u*p)*w,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*p+e*o*p)*w,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*w,t[12]=S*w,t[13]=(h*x*s-g*u*s+g*n*f-e*x*f-h*n*m+e*u*m)*w,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*w,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,x=a*h,m=a*u,p=o*u,v=l*c,y=l*h,_=l*u,S=n.x,b=n.y,w=n.z;return s[0]=(1-(x+p))*S,s[1]=(d+_)*S,s[2]=(g-y)*S,s[3]=0,s[4]=(d-_)*b,s[5]=(1-(f+p))*b,s[6]=(m+v)*b,s[7]=0,s[8]=(g+y)*w,s[9]=(m-v)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ki.set(s[0],s[1],s[2]).length(),a=Ki.set(s[4],s[5],s[6]).length(),o=Ki.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],En.copy(this);let c=1/r,h=1/a,u=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=u,En.elements[9]*=u,En.elements[10]*=u,e.setFromRotationMatrix(En),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=ti){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(o===ti)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Yr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ti){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,g,x;if(o===ti)g=(a+r)*u,x=-2*u;else if(o===Yr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ki=new et,En=new le,Au=new et(0,0,0),Cu=new et(1,1,1),mi=new et,yr=new et,an=new et,Al=new le,Cl=new Fn,On=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(en(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-en(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(en(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-en(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(en(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-en(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Al,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cl.setFromEuler(this),this.setFromQuaternion(Cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};On.DEFAULT_ORDER="XYZ";var jr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ru=0,Rl=new et,Qi=new Fn,Zn=new le,br=new et,Hs=new et,Iu=new et,Pu=new Fn,Il=new et(1,0,0),Pl=new et(0,1,0),Dl=new et(0,0,1),Ll={type:"added"},Du={type:"removed"},ts={type:"childadded",child:null},Go={type:"childremoved",child:null},Ae=class i extends Mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ru++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new et,e=new On,n=new Fn,s=new et(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Zt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Il,t)}rotateY(t){return this.rotateOnAxis(Pl,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return Rl.copy(t).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Il,t)}translateY(t){return this.translateOnAxis(Pl,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?br.copy(t):br.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Hs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Hs,br,this.up):Zn.lookAt(br,Hs,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(Zn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ll),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Du),Go.child=t,this.dispatchEvent(Go),Go.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ll),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,t,Iu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Hs,Pu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ae.DEFAULT_UP=new et(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=new et,Jn=new et,Wo=new et,$n=new et,es=new et,ns=new et,Ul=new et,Xo=new et,qo=new et,Yo=new et,Zo=new ae,Jo=new ae,$o=new ae,Ni=class i{constructor(t=new et,e=new et,n=new et){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),An.subVectors(t,e),s.cross(An);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){An.subVectors(s,e),Jn.subVectors(n,e),Wo.subVectors(t,e);let a=An.dot(An),o=An.dot(Jn),l=An.dot(Wo),c=Jn.dot(Jn),h=Jn.dot(Wo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,$n)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,$n.x),l.addScaledVector(a,$n.y),l.addScaledVector(o,$n.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Zo.setScalar(0),Jo.setScalar(0),$o.setScalar(0),Zo.fromBufferAttribute(t,e),Jo.fromBufferAttribute(t,n),$o.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zo,r.x),a.addScaledVector(Jo,r.y),a.addScaledVector($o,r.z),a}static isFrontFacing(t,e,n,s){return An.subVectors(n,e),Jn.subVectors(t,e),An.cross(Jn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return An.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),An.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,n),ns.subVectors(r,n),Xo.subVectors(t,n);let l=es.dot(Xo),c=ns.dot(Xo);if(l<=0&&c<=0)return e.copy(n);qo.subVectors(t,s);let h=es.dot(qo),u=ns.dot(qo);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(es,a);Yo.subVectors(t,r);let d=es.dot(Yo),g=ns.dot(Yo);if(g>=0&&d<=g)return e.copy(r);let x=d*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ns,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Ul.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Ul,o);let p=1/(m+x+f);return a=x*p,o=f*p,e.copy(n).addScaledVector(es,a).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Mr={h:0,s:0,l:0};function jo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=mn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=vu(t,1),e=en(e,0,1),n=en(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=jo(a,r,t+1/3),this.g=jo(a,r,t),this.b=jo(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=mn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=mn){let n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=fs(t.r),this.g=fs(t.g),this.b=fs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=mn){return ne.fromWorkingColorSpace(We.copy(this),t),Math.round(en(We.r*255,0,255))*65536+Math.round(en(We.g*255,0,255))*256+Math.round(en(We.b*255,0,255))}getHexString(t=mn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(We.copy(this),e);let n=We.r,s=We.g,r=We.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(We.copy(this),e),t.r=We.r,t.g=We.g,t.b=We.b,t}getStyle(t=mn){ne.fromWorkingColorSpace(We.copy(this),t);let e=We.r,n=We.g,s=We.b;return t!==mn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Mr);let n=Uo(gi.h,Mr.h,e),s=Uo(gi.s,Mr.s,e),r=Uo(gi.l,Mr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},We=new kt;kt.NAMES=Uh;var Lu=0,oi=class extends Mi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=rr(),this.name="",this.blending=ls,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=fa,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==fa&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ds&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Kr=class extends oi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Se=new et,Sr=new Jt,Ye=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_l,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ks(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ks(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ks(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ks(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ks(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),s=tn(s,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_l&&(t.usage=this.usage),t}};var Qr=class extends Ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var to=class extends Ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends Ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},Uu=0,pn=new le,Ko=new Ae,is=new et,cn=new si,Gs=new si,Le=new et,Ue=class i extends Mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Lh(t)?to:Qr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ce(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new et(-1/0,-1/0,-1/0),new et(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];cn.setFromBufferAttribute(r),this.morphTargetsRelative?(Le.addVectors(this.boundingBox.min,cn.min),this.boundingBox.expandByPoint(Le),Le.addVectors(this.boundingBox.max,cn.max),this.boundingBox.expandByPoint(Le)):(this.boundingBox.expandByPoint(cn.min),this.boundingBox.expandByPoint(cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new et,1/0);return}if(t){let n=this.boundingSphere.center;if(cn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(Le.addVectors(cn.min,Gs.min),cn.expandByPoint(Le),Le.addVectors(cn.max,Gs.max),cn.expandByPoint(Le)):(cn.expandByPoint(Gs.min),cn.expandByPoint(Gs.max))}cn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Le));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Le.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),Le.add(is)),s=Math.max(s,n.distanceToSquared(Le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ye(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new et,l[C]=new et;let c=new et,h=new et,u=new et,f=new Jt,d=new Jt,g=new Jt,x=new et,m=new et;function p(C,T,E){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,T),u.fromBufferAttribute(n,E),f.fromBufferAttribute(r,C),d.fromBufferAttribute(r,T),g.fromBufferAttribute(r,E),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let I=1/(d.x*g.y-g.x*d.y);isFinite(I)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(I),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(I),o[C].add(x),o[T].add(x),o[E].add(x),l[C].add(m),l[T].add(m),l[E].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let C=0,T=v.length;C<T;++C){let E=v[C],I=E.start,B=E.count;for(let z=I,F=I+B;z<F;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let y=new et,_=new et,S=new et,b=new et;function w(C){S.fromBufferAttribute(s,C),b.copy(S);let T=o[C];y.copy(T),y.sub(S.multiplyScalar(S.dot(T))).normalize(),_.crossVectors(b,T);let I=_.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,I)}for(let C=0,T=v.length;C<T;++C){let E=v[C],I=E.start,B=E.count;for(let z=I,F=I+B;z<F;z+=3)w(t.getX(z+0)),w(t.getX(z+1)),w(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new et,r=new et,a=new et,o=new et,l=new et,c=new et,h=new et,u=new et;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Le.fromBufferAttribute(t,e),Le.normalize(),t.setXYZ(e,Le.x,Le.y,Le.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?d=l[x]*o.data.stride+o.offset:d=l[x]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Ye(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nl=new le,Ri=new Ks,wr=new ri,Fl=new et,Tr=new et,Er=new et,Ar=new et,Qo=new et,Cr=new et,Ol=new et,Rr=new et,we=class extends Ae{constructor(t=new Ue,e=new Kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Cr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Qo.fromBufferAttribute(u,t),a?Cr.addScaledVector(Qo,h):Cr.addScaledVector(Qo.sub(e),h))}e.add(Cr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(wr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(wr,Fl)===null||Ri.origin.distanceToSquared(Fl)>(t.far-t.near)**2))&&(Nl.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(Nl),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,S=y;_<S;_+=3){let b=o.getX(_),w=o.getX(_+1),C=o.getX(_+2);s=Ir(this,p,t,n,c,h,u,b,w,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=o.getX(m),y=o.getX(m+1),_=o.getX(m+2);s=Ir(this,a,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),y=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=v,S=y;_<S;_+=3){let b=_,w=_+1,C=_+2;s=Ir(this,p,t,n,c,h,u,b,w,C),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),x=Math.min(l.count,d.start+d.count);for(let m=g,p=x;m<p;m+=3){let v=m,y=m+1,_=m+2;s=Ir(this,a,t,n,c,h,u,v,y,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Nu(i,t,e,n,s,r,a,o){let l;if(t.side===qe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===bi,o),l===null)return null;Rr.copy(o),Rr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Rr);return c<e.near||c>e.far?null:{distance:c,point:Rr.clone(),object:i}}function Ir(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Tr),i.getVertexPosition(l,Er),i.getVertexPosition(c,Ar);let h=Nu(i,t,e,n,Tr,Er,Ar,Ol);if(h){let u=new et;Ni.getBarycoord(Ol,Tr,Er,Ar,u),s&&(h.uv=Ni.getInterpolatedAttribute(s,o,l,c,u,new Jt)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,o,l,c,u,new Jt)),a&&(h.normal=Ni.getInterpolatedAttribute(a,o,l,c,u,new et),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new et,materialIndex:0};Ni.getNormal(Tr,Er,Ar,f.normal),h.face=f,h.barycoord=u}return h}var ki=class i extends Ue{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(c,3)),this.setAttribute("normal",new ce(h,3)),this.setAttribute("uv",new ce(u,2));function g(x,m,p,v,y,_,S,b,w,C,T){let E=_/w,I=S/C,B=_/2,z=S/2,F=b/2,X=w+1,P=C+1,Y=0,G=0,k=new et;for(let M=0;M<P;M++){let R=M*I-z;for(let D=0;D<X;D++){let V=D*E-B;k[x]=V*v,k[m]=R*y,k[p]=F,c.push(k.x,k.y,k.z),k[x]=0,k[m]=0,k[p]=b>0?1:-1,h.push(k.x,k.y,k.z),u.push(D/w),u.push(1-M/C),Y+=1}}for(let M=0;M<C;M++)for(let R=0;R<w;R++){let D=f+R+X*M,V=f+R+X*(M+1),N=f+(R+1)+X*(M+1),q=f+(R+1)+X*M;l.push(D,V,q),l.push(V,N,q),G+=6}o.addGroup(d,G,T),d+=G,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function _s(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=_s(i[e]);for(let s in n)t[s]=n[s]}return t}function Fu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var Ou={clone:_s,merge:$e},zu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ze=class extends oi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zu,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=_s(t.uniforms),this.uniformsGroups=Fu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vs=class extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},xi=new et,zl=new Jt,kl=new Jt,Xe=class extends vs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ja*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Lo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ja*2*Math.atan(Math.tan(Lo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){xi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(xi.x,xi.y).multiplyScalar(-t/xi.z),xi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(xi.x,xi.y).multiplyScalar(-t/xi.z)}getViewSize(t,e){return this.getViewBounds(t,zl,kl),e.subVectors(kl,zl)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Lo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=-90,rs=1,Qa=class extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xe(ss,rs,t,e);s.layers=this.layers,this.add(s);let r=new Xe(ss,rs,t,e);r.layers=this.layers,this.add(r);let a=new Xe(ss,rs,t,e);a.layers=this.layers,this.add(a);let o=new Xe(ss,rs,t,e);o.layers=this.layers,this.add(o);let l=new Xe(ss,rs,t,e);l.layers=this.layers,this.add(l);let c=new Xe(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Yr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},eo=class extends nn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ps,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},tc=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new eo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new Ze({name:"CubemapFromEquirect",uniforms:_s(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:vi});r.uniforms.tEquirect.value=e;let a=new we(s,r),o=e.minFilter;return e.minFilter===Qn&&(e.minFilter=xn),new Qa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ta=new et,Bu=new et,Vu=new Zt,Kn=class{constructor(t=new et(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ta.subVectors(n,e).cross(Bu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ta),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vu.getNormalMatrix(t),s=this.coplanarPoint(ta).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ii=new ri,Pr=new et,Qs=class{constructor(t=new Kn,e=new Kn,n=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],x=s[10],m=s[11],p=s[12],v=s[13],y=s[14],_=s[15];if(n[0].setComponents(l-r,f-c,m-d,_-p).normalize(),n[1].setComponents(l+r,f+c,m+d,_+p).normalize(),n[2].setComponents(l+a,f+h,m+g,_+v).normalize(),n[3].setComponents(l-a,f-h,m-g,_-v).normalize(),n[4].setComponents(l-o,f-u,m-x,_-y).normalize(),e===ti)n[5].setComponents(l+o,f+u,m+x,_+y).normalize();else if(e===Yr)n[5].setComponents(o,u,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pr.x=s.normal.x>0?t.max.x:t.min.x,Pr.y=s.normal.y>0?t.max.y:t.min.y,Pr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Fh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hu(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],x=u[d];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let x=u[d];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Si=class i extends Ue{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],x=[],m=[];for(let p=0;p<h;p++){let v=p*f-a;for(let y=0;y<c;y++){let _=y*u-r;g.push(_,-v,0),x.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let y=v+c*p,_=v+c*(p+1),S=v+1+c*(p+1),b=v+1+c*p;d.push(y,_,b),d.push(_,S,b)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Gu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Wu=`#ifdef USE_ALPHAHASH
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
#endif`,Xu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ju=`#ifdef USE_AOMAP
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
#endif`,$u=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ju=`#ifdef USE_BATCHING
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
#endif`,Ku=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,td=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,nd=`#ifdef USE_IRIDESCENCE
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
#endif`,id=`#ifdef USE_BUMPMAP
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
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ud=`#define PI 3.141592653589793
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
} // validated`,dd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,pd=`vec3 transformedNormal = objectNormal;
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
#endif`,md=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_d=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vd="gl_FragColor = linearToOutputTexel( gl_FragColor );",yd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,bd=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sd=`#ifdef USE_ENVMAP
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
#endif`,wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Td=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ad=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Id=`#ifdef USE_GRADIENTMAP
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
}`,Pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ud=`uniform bool receiveShadow;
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
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Fd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bd=`PhysicalMaterial material;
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
#endif`,Vd=`struct PhysicalMaterial {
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
}`,Hd=`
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kd=`#if defined( USE_POINTS_UV )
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
#endif`,Qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,tp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,np=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sp=`#ifdef USE_MORPHTARGETS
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
#endif`,rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,fp=`#ifdef USE_NORMALMAP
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
#endif`,up=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_p=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ap=`float getShadowMask() {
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
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Ip=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pp=`#ifdef USE_SKINNING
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
#endif`,Dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Up=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Op=`#ifdef USE_TRANSMISSION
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,Jp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,jp=`#define DISTANCE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
}`,em=`uniform vec3 diffuse;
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
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define LAMBERT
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
}`,om=`#define MATCAP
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
}`,am=`#define MATCAP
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
}`,cm=`#define NORMAL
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
}`,lm=`#define NORMAL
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
}`,hm=`#define PHONG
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
}`,fm=`#define PHONG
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
}`,um=`#define STANDARD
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
}`,dm=`#define STANDARD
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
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
}`,gm=`uniform float size;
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
}`,xm=`uniform vec3 diffuse;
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
}`,_m=`#include <common>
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
}`,vm=`uniform vec3 color;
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
}`,ym=`uniform float rotation;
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
}`,bm=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Gu,alphahash_pars_fragment:Wu,alphamap_fragment:Xu,alphamap_pars_fragment:qu,alphatest_fragment:Yu,alphatest_pars_fragment:Zu,aomap_fragment:Ju,aomap_pars_fragment:$u,batching_pars_vertex:ju,batching_vertex:Ku,begin_vertex:Qu,beginnormal_vertex:td,bsdfs:ed,iridescence_fragment:nd,bumpmap_pars_fragment:id,clipping_planes_fragment:sd,clipping_planes_pars_fragment:rd,clipping_planes_pars_vertex:od,clipping_planes_vertex:ad,color_fragment:cd,color_pars_fragment:ld,color_pars_vertex:hd,color_vertex:fd,common:ud,cube_uv_reflection_fragment:dd,defaultnormal_vertex:pd,displacementmap_pars_vertex:md,displacementmap_vertex:gd,emissivemap_fragment:xd,emissivemap_pars_fragment:_d,colorspace_fragment:vd,colorspace_pars_fragment:yd,envmap_fragment:bd,envmap_common_pars_fragment:Md,envmap_pars_fragment:Sd,envmap_pars_vertex:wd,envmap_physical_pars_fragment:Nd,envmap_vertex:Td,fog_vertex:Ed,fog_pars_vertex:Ad,fog_fragment:Cd,fog_pars_fragment:Rd,gradientmap_pars_fragment:Id,lightmap_pars_fragment:Pd,lights_lambert_fragment:Dd,lights_lambert_pars_fragment:Ld,lights_pars_begin:Ud,lights_toon_fragment:Fd,lights_toon_pars_fragment:Od,lights_phong_fragment:zd,lights_phong_pars_fragment:kd,lights_physical_fragment:Bd,lights_physical_pars_fragment:Vd,lights_fragment_begin:Hd,lights_fragment_maps:Gd,lights_fragment_end:Wd,logdepthbuf_fragment:Xd,logdepthbuf_pars_fragment:qd,logdepthbuf_pars_vertex:Yd,logdepthbuf_vertex:Zd,map_fragment:Jd,map_pars_fragment:$d,map_particle_fragment:jd,map_particle_pars_fragment:Kd,metalnessmap_fragment:Qd,metalnessmap_pars_fragment:tp,morphinstance_vertex:ep,morphcolor_vertex:np,morphnormal_vertex:ip,morphtarget_pars_vertex:sp,morphtarget_vertex:rp,normal_fragment_begin:op,normal_fragment_maps:ap,normal_pars_fragment:cp,normal_pars_vertex:lp,normal_vertex:hp,normalmap_pars_fragment:fp,clearcoat_normal_fragment_begin:up,clearcoat_normal_fragment_maps:dp,clearcoat_pars_fragment:pp,iridescence_pars_fragment:mp,opaque_fragment:gp,packing:xp,premultiplied_alpha_fragment:_p,project_vertex:vp,dithering_fragment:yp,dithering_pars_fragment:bp,roughnessmap_fragment:Mp,roughnessmap_pars_fragment:Sp,shadowmap_pars_fragment:wp,shadowmap_pars_vertex:Tp,shadowmap_vertex:Ep,shadowmask_pars_fragment:Ap,skinbase_vertex:Cp,skinning_pars_vertex:Rp,skinning_vertex:Ip,skinnormal_vertex:Pp,specularmap_fragment:Dp,specularmap_pars_fragment:Lp,tonemapping_fragment:Up,tonemapping_pars_fragment:Np,transmission_fragment:Fp,transmission_pars_fragment:Op,uv_pars_fragment:zp,uv_pars_vertex:kp,uv_vertex:Bp,worldpos_vertex:Vp,background_vert:Hp,background_frag:Gp,backgroundCube_vert:Wp,backgroundCube_frag:Xp,cube_vert:qp,cube_frag:Yp,depth_vert:Zp,depth_frag:Jp,distanceRGBA_vert:$p,distanceRGBA_frag:jp,equirect_vert:Kp,equirect_frag:Qp,linedashed_vert:tm,linedashed_frag:em,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:sm,meshlambert_frag:rm,meshmatcap_vert:om,meshmatcap_frag:am,meshnormal_vert:cm,meshnormal_frag:lm,meshphong_vert:hm,meshphong_frag:fm,meshphysical_vert:um,meshphysical_frag:dm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:xm,shadow_vert:_m,shadow_frag:vm,sprite_vert:ym,sprite_frag:bm},Tt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},gn={basic:{uniforms:$e([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:$e([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:$e([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:$e([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:$e([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:$e([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:$e([Tt.points,Tt.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:$e([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:$e([Tt.common,Tt.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:$e([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:$e([Tt.sprite,Tt.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:$e([Tt.common,Tt.displacementmap,{referencePosition:{value:new et},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:$e([Tt.lights,Tt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};gn.physical={uniforms:$e([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};var Dr={r:0,b:0,g:0},Pi=new On,Mm=new le;function Sm(i,t,e,n,s,r,a){let o=new kt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function x(v){let y=!1,_=g(v);_===null?p(o,l):_&&_.isColor&&(p(_,1),y=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?n.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,y){let _=g(y);_&&(_.isCubeTexture||_.mapping===vo)?(h===void 0&&(h=new we(new ki(1,1,1),new Ze({name:"BackgroundCubeMaterial",uniforms:_s(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,b,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Pi.copy(y.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Mm.makeRotationFromEuler(Pi)),h.material.toneMapped=ne.getTransfer(_.colorSpace)!==oe,(u!==_||f!==_.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new we(new Si(2,2),new Ze({name:"BackgroundMaterial",uniforms:_s(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=ne.getTransfer(_.colorSpace)!==oe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,y){v.getRGB(Dr,Nh(i)),n.buffers.color.setClear(Dr.r,Dr.g,Dr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),l=y,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:x,addToRenderList:m}}function wm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(E,I,B,z,F){let X=!1,P=u(z,B,I);r!==P&&(r=P,c(r.object)),X=d(E,z,B,F),X&&g(E,z,B,F),F!==null&&t.update(F,i.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,_(E,I,B,z),F!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return i.createVertexArray()}function c(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function u(E,I,B){let z=B.wireframe===!0,F=n[E.id];F===void 0&&(F={},n[E.id]=F);let X=F[I.id];X===void 0&&(X={},F[I.id]=X);let P=X[z];return P===void 0&&(P=f(l()),X[z]=P),P}function f(E){let I=[],B=[],z=[];for(let F=0;F<e;F++)I[F]=0,B[F]=0,z[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:B,attributeDivisors:z,object:E,attributes:{},index:null}}function d(E,I,B,z){let F=r.attributes,X=I.attributes,P=0,Y=B.getAttributes();for(let G in Y)if(Y[G].location>=0){let M=F[G],R=X[G];if(R===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(R=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(R=E.instanceColor)),M===void 0||M.attribute!==R||R&&M.data!==R.data)return!0;P++}return r.attributesNum!==P||r.index!==z}function g(E,I,B,z){let F={},X=I.attributes,P=0,Y=B.getAttributes();for(let G in Y)if(Y[G].location>=0){let M=X[G];M===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(M=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(M=E.instanceColor));let R={};R.attribute=M,M&&M.data&&(R.data=M.data),F[G]=R,P++}r.attributes=F,r.attributesNum=P,r.index=z}function x(){let E=r.newAttributes;for(let I=0,B=E.length;I<B;I++)E[I]=0}function m(E){p(E,0)}function p(E,I){let B=r.newAttributes,z=r.enabledAttributes,F=r.attributeDivisors;B[E]=1,z[E]===0&&(i.enableVertexAttribArray(E),z[E]=1),F[E]!==I&&(i.vertexAttribDivisor(E,I),F[E]=I)}function v(){let E=r.newAttributes,I=r.enabledAttributes;for(let B=0,z=I.length;B<z;B++)I[B]!==E[B]&&(i.disableVertexAttribArray(B),I[B]=0)}function y(E,I,B,z,F,X,P){P===!0?i.vertexAttribIPointer(E,I,B,F,X):i.vertexAttribPointer(E,I,B,z,F,X)}function _(E,I,B,z){x();let F=z.attributes,X=B.getAttributes(),P=I.defaultAttributeValues;for(let Y in X){let G=X[Y];if(G.location>=0){let k=F[Y];if(k===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(k=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(k=E.instanceColor)),k!==void 0){let M=k.normalized,R=k.itemSize,D=t.get(k);if(D===void 0)continue;let V=D.buffer,N=D.type,q=D.bytesPerElement,Q=N===i.INT||N===i.UNSIGNED_INT||k.gpuType===Rc;if(k.isInterleavedBufferAttribute){let at=k.data,gt=at.stride,vt=k.offset;if(at.isInstancedInterleavedBuffer){for(let O=0;O<G.locationSize;O++)p(G.location+O,at.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let O=0;O<G.locationSize;O++)m(G.location+O);i.bindBuffer(i.ARRAY_BUFFER,V);for(let O=0;O<G.locationSize;O++)y(G.location+O,R/G.locationSize,N,M,gt*q,(vt+R/G.locationSize*O)*q,Q)}else{if(k.isInstancedBufferAttribute){for(let at=0;at<G.locationSize;at++)p(G.location+at,k.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let at=0;at<G.locationSize;at++)m(G.location+at);i.bindBuffer(i.ARRAY_BUFFER,V);for(let at=0;at<G.locationSize;at++)y(G.location+at,R/G.locationSize,N,M,R*q,R/G.locationSize*at*q,Q)}}else if(P!==void 0){let M=P[Y];if(M!==void 0)switch(M.length){case 2:i.vertexAttrib2fv(G.location,M);break;case 3:i.vertexAttrib3fv(G.location,M);break;case 4:i.vertexAttrib4fv(G.location,M);break;default:i.vertexAttrib1fv(G.location,M)}}}}v()}function S(){C();for(let E in n){let I=n[E];for(let B in I){let z=I[B];for(let F in z)h(z[F].object),delete z[F];delete I[B]}delete n[E]}}function b(E){if(n[E.id]===void 0)return;let I=n[E.id];for(let B in I){let z=I[B];for(let F in z)h(z[F].object),delete z[F];delete I[B]}delete n[E.id]}function w(E){for(let I in n){let B=n[I];if(B[E.id]===void 0)continue;let z=B[E.id];for(let F in z)h(z[F].object),delete z[F];delete B[E.id]}}function C(){T(),a=!0,r!==s&&(r=s,c(r.object))}function T(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:v}}function Tm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Em(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(w){return!(w!==Rn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let C=w===sr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ni&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Nn&&!C)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=g>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:_,vertexTextures:S,maxSamples:b}}function Am(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Kn,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,y=v*4,_=p.clippingState||null;l.value=_,_=h(g,f,y,d);for(let S=0;S!==y;++S)_[S]=e[S];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=d+x*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,_=d;y!==x;++y,_+=4)a.copy(u[y]).applyMatrix4(v,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Cm(i){let t=new WeakMap;function e(a,o){return o===va?a.mapping=ps:o===ya&&(a.mapping=ms),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===va||o===ya)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new tc(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var no=class extends vs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},cs=4,Bl=[.125,.215,.35,.446,.526,.582],Fi=20,ea=new no,Vl=new kt,na=null,ia=0,sa=0,ra=!1,Li=(1+Math.sqrt(5))/2,os=1/Li,Hl=[new et(-Li,os,0),new et(Li,os,0),new et(-os,0,Li),new et(os,0,Li),new et(0,Li,-os),new et(0,Li,os),new et(-1,1,-1),new et(1,1,-1),new et(-1,1,1),new et(1,1,1)],io=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,sa),this._renderer.xr.enabled=ra,t.scissorTest=!1,Lr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ps||t.mapping===ms?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),ra=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:sr,format:Rn,colorSpace:As,depthBuffer:!1},s=Gl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Rm(r)),this._blurMaterial=Im(r,t,e)}return s}_compileMaterial(t){let e=new we(this._lodPlanes[0],t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,n,s){let o=new Xe(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Vl),h.toneMapping=yi,h.autoClear=!1;let d=new Kr({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),g=new we(new ki,d),x=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,x=!0):(d.color.copy(Vl),x=!0);for(let p=0;p<6;p++){let v=p%3;v===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):v===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let y=this._cubeSize;Lr(s,v*y,p>2?y:0,y,y),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ps||t.mapping===ms;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wl());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new we(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Lr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ea)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Hl[(s-r-1)%Hl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new we(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Fi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Fi;m>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Fi}`);let p=[],v=0;for(let w=0;w<Fi;++w){let C=w/x,T=Math.exp(-C*C/2);p.push(T),w===0?v+=T:w<m&&(v+=2*T)}for(let w=0;w<p.length;w++)p[w]=p[w]/v;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:y}=this;f.dTheta.value=g,f.mipInt.value=y-n;let _=this._sizeLods[s],S=3*_*(s>y-cs?s-y+cs:0),b=4*(this._cubeSize-_);Lr(e,S,b,3*_,2*_),l.setRenderTarget(e),l.render(u,ea)}};function Rm(i){let t=[],e=[],n=[],s=i,r=i-cs+1+Bl.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-cs?l=Bl[a-i+cs-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,x=3,m=2,p=1,v=new Float32Array(x*g*d),y=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let b=0;b<d;b++){let w=b%3*2/3-1,C=b>2?0:-1,T=[w,C,0,w+2/3,C,0,w+2/3,C+1,0,w,C,0,w+2/3,C+1,0,w,C+1,0];v.set(T,x*g*b),y.set(f,m*g*b);let E=[b,b,b,b,b,b];_.set(E,p*g*b)}let S=new Ue;S.setAttribute("position",new Ye(v,x)),S.setAttribute("uv",new Ye(y,m)),S.setAttribute("faceIndex",new Ye(_,p)),t.push(S),s>cs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gl(i,t,e){let n=new In(i,t,e);return n.texture.mapping=vo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Im(i,t,e){let n=new Float32Array(Fi),s=new et(0,1,0);return new Ze({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Wl(){return new Ze({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fc(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Xl(){return new Ze({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Fc(){return`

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
	`}function Pm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===va||l===ya,h=l===ps||l===ms;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new io(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new io(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Dm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Zs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Lm(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let x=d[g];for(let m=0,p=x.length;m<p;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,x=0;if(d!==null){let v=d.array;x=d.version;for(let y=0,_=v.length;y<_;y+=3){let S=v[y+0],b=v[y+1],w=v[y+2];f.push(S,b,b,w,w,S)}}else if(g!==void 0){let v=g.array;x=g.version;for(let y=0,_=v.length/3-1;y<_;y+=3){let S=y+0,b=y+1,w=y+2;f.push(S,b,b,w,w,S)}}else return;let m=new(Lh(f)?to:Qr)(f,1);m.version=x;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Um(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,x,0,g);let p=0;for(let v=0;v<g;v++)p+=d[v]*x[v];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Nm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Fm(i,t,e){let n=new WeakMap,s=new ae;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let T=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],y=0;d===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let _=o.attributes.position.count*y,S=1;_>t.maxTextureSize&&(S=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);let b=new Float32Array(_*S*4*u),w=new $r(b,_,S,u);w.type=Nn,w.needsUpdate=!0;let C=y*4;for(let E=0;E<u;E++){let I=m[E],B=p[E],z=v[E],F=_*S*4*E;for(let X=0;X<I.count;X++){let P=X*C;d===!0&&(s.fromBufferAttribute(I,X),b[F+P+0]=s.x,b[F+P+1]=s.y,b[F+P+2]=s.z,b[F+P+3]=0),g===!0&&(s.fromBufferAttribute(B,X),b[F+P+4]=s.x,b[F+P+5]=s.y,b[F+P+6]=s.z,b[F+P+7]=0),x===!0&&(s.fromBufferAttribute(z,X),b[F+P+8]=s.x,b[F+P+9]=s.y,b[F+P+10]=s.z,b[F+P+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:w,size:new Jt(_,S)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let x=0;x<c.length;x++)d+=c[x];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Om(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ys=class extends nn{constructor(t,e,n,s,r,a,o,l,c,h=hs){if(h!==hs&&h!==xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===hs&&(n=ii),n===void 0&&h===xs&&(n=gs),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:ln,this.minFilter=l!==void 0?l:ln,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Oh=new nn,ql=new ys(1,1),zh=new $r,kh=new Ka,Bh=new eo,Yl=[],Zl=[],Jl=new Float32Array(16),$l=new Float32Array(9),jl=new Float32Array(4);function Cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yl[s];if(r===void 0&&(r=new Float32Array(s),Yl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Re(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bo(i,t){let e=Zl[t];e===void 0&&(e=new Int32Array(t),Zl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function zm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2fv(this.addr,t),Re(e,t)}}function Bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;i.uniform3fv(this.addr,t),Re(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4fv(this.addr,t),Re(e,t)}}function Hm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;jl.set(n),i.uniformMatrix2fv(this.addr,!1,jl),Re(e,n)}}function Gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;$l.set(n),i.uniformMatrix3fv(this.addr,!1,$l),Re(e,n)}}function Wm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Re(e,t)}else{if(Ce(e,n))return;Jl.set(n),i.uniformMatrix4fv(this.addr,!1,Jl),Re(e,n)}}function Xm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2iv(this.addr,t),Re(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3iv(this.addr,t),Re(e,t)}}function Zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4iv(this.addr,t),Re(e,t)}}function Jm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;i.uniform2uiv(this.addr,t),Re(e,t)}}function jm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;i.uniform3uiv(this.addr,t),Re(e,t)}}function Km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;i.uniform4uiv(this.addr,t),Re(e,t)}}function Qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ql.compareFunction=Dh,r=ql):r=Oh,e.setTexture2D(t||r,s)}function t0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kh,s)}function e0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Bh,s)}function n0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zh,s)}function i0(i){switch(i){case 5126:return zm;case 35664:return km;case 35665:return Bm;case 35666:return Vm;case 35674:return Hm;case 35675:return Gm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return $m;case 36295:return jm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return t0;case 35680:case 36300:case 36308:case 36293:return e0;case 36289:case 36303:case 36311:case 36292:return n0}}function s0(i,t){i.uniform1fv(this.addr,t)}function r0(i,t){let e=Cs(t,this.size,2);i.uniform2fv(this.addr,e)}function o0(i,t){let e=Cs(t,this.size,3);i.uniform3fv(this.addr,e)}function a0(i,t){let e=Cs(t,this.size,4);i.uniform4fv(this.addr,e)}function c0(i,t){let e=Cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function l0(i,t){let e=Cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function h0(i,t){let e=Cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function f0(i,t){i.uniform1iv(this.addr,t)}function u0(i,t){i.uniform2iv(this.addr,t)}function d0(i,t){i.uniform3iv(this.addr,t)}function p0(i,t){i.uniform4iv(this.addr,t)}function m0(i,t){i.uniform1uiv(this.addr,t)}function g0(i,t){i.uniform2uiv(this.addr,t)}function x0(i,t){i.uniform3uiv(this.addr,t)}function _0(i,t){i.uniform4uiv(this.addr,t)}function v0(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Oh,r[a])}function y0(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kh,r[a])}function b0(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Bh,r[a])}function M0(i,t,e){let n=this.cache,s=t.length,r=bo(e,s);Ce(n,r)||(i.uniform1iv(this.addr,r),Re(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zh,r[a])}function S0(i){switch(i){case 5126:return s0;case 35664:return r0;case 35665:return o0;case 35666:return a0;case 35674:return c0;case 35675:return l0;case 35676:return h0;case 5124:case 35670:return f0;case 35667:case 35671:return u0;case 35668:case 35672:return d0;case 35669:case 35673:return p0;case 5125:return m0;case 36294:return g0;case 36295:return x0;case 36296:return _0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return y0;case 35680:case 36300:case 36308:case 36293:return b0;case 36289:case 36303:case 36311:case 36292:return M0}}var ec=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=i0(e.type)}},nc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=S0(e.type)}},ic=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},oa=/(\w+)(\])?(\[|\.)?/g;function Kl(i,t){i.seq.push(t),i.map[t.id]=t}function w0(i,t,e){let n=i.name,s=n.length;for(oa.lastIndex=0;;){let r=oa.exec(n),a=oa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Kl(e,c===void 0?new ec(o,i,t):new nc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ic(o),Kl(e,u)),e=u}}}var us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);w0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ql(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var T0=37297,E0=0;function A0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var th=new Zt;function C0(i){ne._getMatrix(th,ne.workingColorSpace,i);let t=`mat3( ${th.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case yo:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function eh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+A0(i.getShaderSource(t),a)}else return s}function R0(i,t){let e=C0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function I0(i,t){let e;switch(t){case eu:e="Linear";break;case nu:e="Reinhard";break;case iu:e="Cineon";break;case su:e="ACESFilmic";break;case ou:e="AgX";break;case au:e="Neutral";break;case ru:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ur=new et;function P0(){ne.getLuminanceCoefficients(Ur);let i=Ur.x.toFixed(4),t=Ur.y.toFixed(4),e=Ur.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Js).join(`
`)}function L0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Js(i){return i!==""}function nh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ih(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var N0=/^[ \t]*#include +<([\w\d./]+)>/gm;function sc(i){return i.replace(N0,O0)}var F0=new Map;function O0(i,t){let e=Xt[t];if(e===void 0){let n=F0.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return sc(e)}var z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sh(i){return i.replace(z0,k0)}function k0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function B0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_o?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function V0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ps:case ms:t="ENVMAP_TYPE_CUBE";break;case vo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function H0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ms:t="ENVMAP_MODE_REFRACTION";break}return t}function G0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cc:t="ENVMAP_BLENDING_MULTIPLY";break;case Qf:t="ENVMAP_BLENDING_MIX";break;case tu:t="ENVMAP_BLENDING_ADD";break}return t}function W0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function X0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=B0(e),c=V0(e),h=H0(e),u=G0(e),f=W0(e),d=D0(e),g=L0(r),x=s.createProgram(),m,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Js).join(`
`),p.length>0&&(p+=`
`)):(m=[rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Js).join(`
`),p=[rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==yi?I0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,R0("linearToOutputTexel",e.outputColorSpace),P0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Js).join(`
`)),a=sc(a),a=nh(a,e),a=ih(a,e),o=sc(o),o=nh(o,e),o=ih(o,e),a=sh(a),o=sh(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===vl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===vl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=v+m+a,_=v+p+o,S=Ql(s,s.VERTEX_SHADER,y),b=Ql(s,s.FRAGMENT_SHADER,_);s.attachShader(x,S),s.attachShader(x,b),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function w(I){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(x).trim(),z=s.getShaderInfoLog(S).trim(),F=s.getShaderInfoLog(b).trim(),X=!0,P=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,S,b);else{let Y=eh(s,S,"vertex"),G=eh(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+Y+`
`+G)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||F==="")&&(P=!1);P&&(I.diagnostics={runnable:X,programLog:B,vertexShader:{log:z,prefix:m},fragmentShader:{log:F,prefix:p}})}s.deleteShader(S),s.deleteShader(b),C=new us(s,x),T=U0(s,x)}let C;this.getUniforms=function(){return C===void 0&&w(this),C};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,T0)),E},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=E0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=S,this.fragmentShader=b,this}var q0=0,rc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new oc(t),e.set(t,n)),n}},oc=class{constructor(t){this.id=q0++,this.code=t,this.usedTimes=0}};function Y0(i,t,e,n,s,r,a){let o=new jr,l=new rc,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(T){return c.add(T),T===0?"uv":`uv${T}`}function m(T,E,I,B,z){let F=B.fog,X=z.geometry,P=T.isMeshStandardMaterial?B.environment:null,Y=(T.isMeshStandardMaterial?e:t).get(T.envMap||P),G=Y&&Y.mapping===vo?Y.image.height:null,k=g[T.type];T.precision!==null&&(d=s.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));let M=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,R=M!==void 0?M.length:0,D=0;X.morphAttributes.position!==void 0&&(D=1),X.morphAttributes.normal!==void 0&&(D=2),X.morphAttributes.color!==void 0&&(D=3);let V,N,q,Q;if(k){let Ft=gn[k];V=Ft.vertexShader,N=Ft.fragmentShader}else V=T.vertexShader,N=T.fragmentShader,l.update(T),q=l.getVertexShaderID(T),Q=l.getFragmentShaderID(T);let at=i.getRenderTarget(),gt=i.state.buffers.depth.getReversed(),vt=z.isInstancedMesh===!0,O=z.isBatchedMesh===!0,Z=!!T.map,K=!!T.matcap,pt=!!Y,W=!!T.aoMap,At=!!T.lightMap,H=!!T.bumpMap,tt=!!T.normalMap,j=!!T.displacementMap,ht=!!T.emissiveMap,dt=!!T.metalnessMap,U=!!T.roughnessMap,A=T.anisotropy>0,J=T.clearcoat>0,lt=T.dispersion>0,ft=T.iridescence>0,ct=T.sheen>0,It=T.transmission>0,St=A&&!!T.anisotropyMap,Rt=J&&!!T.clearcoatMap,ee=J&&!!T.clearcoatNormalMap,_t=J&&!!T.clearcoatRoughnessMap,Mt=ft&&!!T.iridescenceMap,Ot=ft&&!!T.iridescenceThicknessMap,zt=ct&&!!T.sheenColorMap,Pt=ct&&!!T.sheenRoughnessMap,Qt=!!T.specularMap,Ht=!!T.specularColorMap,jt=!!T.specularIntensityMap,$=It&&!!T.transmissionMap,bt=It&&!!T.thicknessMap,ut=!!T.gradientMap,mt=!!T.alphaMap,Et=T.alphaTest>0,wt=!!T.alphaHash,Vt=!!T.extensions,he=yi;T.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(he=i.toneMapping);let qt={shaderID:k,shaderType:T.type,shaderName:T.name,vertexShader:V,fragmentShader:N,defines:T.defines,customVertexShaderID:q,customFragmentShaderID:Q,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:O,batchingColor:O&&z._colorsTexture!==null,instancing:vt,instancingColor:vt&&z.instanceColor!==null,instancingMorph:vt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:As,alphaToCoverage:!!T.alphaToCoverage,map:Z,matcap:K,envMap:pt,envMapMode:pt&&Y.mapping,envMapCubeUVHeight:G,aoMap:W,lightMap:At,bumpMap:H,normalMap:tt,displacementMap:f&&j,emissiveMap:ht,normalMapObjectSpace:tt&&T.normalMapType===fu,normalMapTangentSpace:tt&&T.normalMapType===Ph,metalnessMap:dt,roughnessMap:U,anisotropy:A,anisotropyMap:St,clearcoat:J,clearcoatMap:Rt,clearcoatNormalMap:ee,clearcoatRoughnessMap:_t,dispersion:lt,iridescence:ft,iridescenceMap:Mt,iridescenceThicknessMap:Ot,sheen:ct,sheenColorMap:zt,sheenRoughnessMap:Pt,specularMap:Qt,specularColorMap:Ht,specularIntensityMap:jt,transmission:It,transmissionMap:$,thicknessMap:bt,gradientMap:ut,opaque:T.transparent===!1&&T.blending===ls&&T.alphaToCoverage===!1,alphaMap:mt,alphaTest:Et,alphaHash:wt,combine:T.combine,mapUv:Z&&x(T.map.channel),aoMapUv:W&&x(T.aoMap.channel),lightMapUv:At&&x(T.lightMap.channel),bumpMapUv:H&&x(T.bumpMap.channel),normalMapUv:tt&&x(T.normalMap.channel),displacementMapUv:j&&x(T.displacementMap.channel),emissiveMapUv:ht&&x(T.emissiveMap.channel),metalnessMapUv:dt&&x(T.metalnessMap.channel),roughnessMapUv:U&&x(T.roughnessMap.channel),anisotropyMapUv:St&&x(T.anisotropyMap.channel),clearcoatMapUv:Rt&&x(T.clearcoatMap.channel),clearcoatNormalMapUv:ee&&x(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&x(T.clearcoatRoughnessMap.channel),iridescenceMapUv:Mt&&x(T.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&x(T.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(T.sheenColorMap.channel),sheenRoughnessMapUv:Pt&&x(T.sheenRoughnessMap.channel),specularMapUv:Qt&&x(T.specularMap.channel),specularColorMapUv:Ht&&x(T.specularColorMap.channel),specularIntensityMapUv:jt&&x(T.specularIntensityMap.channel),transmissionMapUv:$&&x(T.transmissionMap.channel),thicknessMapUv:bt&&x(T.thicknessMap.channel),alphaMapUv:mt&&x(T.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(tt||A),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!X.attributes.uv&&(Z||mt),fog:!!F,useFog:T.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:gt,skinning:z.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:R,morphTextureStride:D,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:he,decodeVideoTexture:Z&&T.map.isVideoTexture===!0&&ne.getTransfer(T.map.colorSpace)===oe,decodeVideoTextureEmissive:ht&&T.emissiveMap.isVideoTexture===!0&&ne.getTransfer(T.emissiveMap.colorSpace)===oe,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Cn,flipSided:T.side===qe,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Vt&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&T.extensions.multiDraw===!0||O)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return qt.vertexUv1s=c.has(1),qt.vertexUv2s=c.has(2),qt.vertexUv3s=c.has(3),c.clear(),qt}function p(T){let E=[];if(T.shaderID?E.push(T.shaderID):(E.push(T.customVertexShaderID),E.push(T.customFragmentShaderID)),T.defines!==void 0)for(let I in T.defines)E.push(I),E.push(T.defines[I]);return T.isRawShaderMaterial===!1&&(v(E,T),y(E,T),E.push(i.outputColorSpace)),E.push(T.customProgramCacheKey),E.join()}function v(T,E){T.push(E.precision),T.push(E.outputColorSpace),T.push(E.envMapMode),T.push(E.envMapCubeUVHeight),T.push(E.mapUv),T.push(E.alphaMapUv),T.push(E.lightMapUv),T.push(E.aoMapUv),T.push(E.bumpMapUv),T.push(E.normalMapUv),T.push(E.displacementMapUv),T.push(E.emissiveMapUv),T.push(E.metalnessMapUv),T.push(E.roughnessMapUv),T.push(E.anisotropyMapUv),T.push(E.clearcoatMapUv),T.push(E.clearcoatNormalMapUv),T.push(E.clearcoatRoughnessMapUv),T.push(E.iridescenceMapUv),T.push(E.iridescenceThicknessMapUv),T.push(E.sheenColorMapUv),T.push(E.sheenRoughnessMapUv),T.push(E.specularMapUv),T.push(E.specularColorMapUv),T.push(E.specularIntensityMapUv),T.push(E.transmissionMapUv),T.push(E.thicknessMapUv),T.push(E.combine),T.push(E.fogExp2),T.push(E.sizeAttenuation),T.push(E.morphTargetsCount),T.push(E.morphAttributeCount),T.push(E.numDirLights),T.push(E.numPointLights),T.push(E.numSpotLights),T.push(E.numSpotLightMaps),T.push(E.numHemiLights),T.push(E.numRectAreaLights),T.push(E.numDirLightShadows),T.push(E.numPointLightShadows),T.push(E.numSpotLightShadows),T.push(E.numSpotLightShadowsWithMaps),T.push(E.numLightProbes),T.push(E.shadowMapType),T.push(E.toneMapping),T.push(E.numClippingPlanes),T.push(E.numClipIntersection),T.push(E.depthPacking)}function y(T,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),T.push(o.mask)}function _(T){let E=g[T.type],I;if(E){let B=gn[E];I=Ou.clone(B.uniforms)}else I=T.uniforms;return I}function S(T,E){let I;for(let B=0,z=h.length;B<z;B++){let F=h[B];if(F.cacheKey===E){I=F,++I.usedTimes;break}}return I===void 0&&(I=new X0(i,E,T,r),h.push(I)),I}function b(T){if(--T.usedTimes===0){let E=h.indexOf(T);h[E]=h[h.length-1],h.pop(),T.destroy()}}function w(T){l.remove(T)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:S,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:C}}function Z0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function J0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function oh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ah(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,x,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),t++,p}function o(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,x,m){let p=a(u,f,d,g,x,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||J0),n.length>1&&n.sort(f||oh),s.length>1&&s.sort(f||oh)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function $0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ah,i.set(n,[a])):s>=r.length?(a=new ah,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function j0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new et,color:new kt};break;case"SpotLight":e={position:new et,direction:new et,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new et,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new et,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new et,halfWidth:new et,halfHeight:new et};break}return i[t.id]=e,e}}}function K0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Q0=0;function t1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function e1(i){let t=new j0,e=K0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new et);let s=new et,r=new le,a=new le;function o(c){let h=0,u=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,g=0,x=0,m=0,p=0,v=0,y=0,_=0,S=0,b=0,w=0;c.sort(t1);for(let T=0,E=c.length;T<E;T++){let I=c[T],B=I.color,z=I.intensity,F=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)h+=B.r*z,u+=B.g*z,f+=B.b*z;else if(I.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(I.sh.coefficients[P],z);w++}else if(I.isDirectionalLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let Y=I.shadow,G=e.get(I);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=X,n.directionalShadowMatrix[d]=I.shadow.matrix,v++}n.directional[d]=P,d++}else if(I.isSpotLight){let P=t.get(I);P.position.setFromMatrixPosition(I.matrixWorld),P.color.copy(B).multiplyScalar(z),P.distance=F,P.coneCos=Math.cos(I.angle),P.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),P.decay=I.decay,n.spot[x]=P;let Y=I.shadow;if(I.map&&(n.spotLightMap[S]=I.map,S++,Y.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[x]=Y.matrix,I.castShadow){let G=e.get(I);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.spotShadow[x]=G,n.spotShadowMap[x]=X,_++}x++}else if(I.isRectAreaLight){let P=t.get(I);P.color.copy(B).multiplyScalar(z),P.halfWidth.set(I.width*.5,0,0),P.halfHeight.set(0,I.height*.5,0),n.rectArea[m]=P,m++}else if(I.isPointLight){let P=t.get(I);if(P.color.copy(I.color).multiplyScalar(I.intensity),P.distance=I.distance,P.decay=I.decay,I.castShadow){let Y=I.shadow,G=e.get(I);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=I.shadow.matrix,y++}n.point[g]=P,g++}else if(I.isHemisphereLight){let P=t.get(I);P.skyColor.copy(I.color).multiplyScalar(z),P.groundColor.copy(I.groundColor).multiplyScalar(z),n.hemi[p]=P,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Tt.LTC_FLOAT_1,n.rectAreaLTC2=Tt.LTC_FLOAT_2):(n.rectAreaLTC1=Tt.LTC_HALF_1,n.rectAreaLTC2=Tt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==g||C.spotLength!==x||C.rectAreaLength!==m||C.hemiLength!==p||C.numDirectionalShadows!==v||C.numPointShadows!==y||C.numSpotShadows!==_||C.numSpotMaps!==S||C.numLightProbes!==w)&&(n.directional.length=d,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=_+S-b,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=w,C.directionalLength=d,C.pointLength=g,C.spotLength=x,C.rectAreaLength=m,C.hemiLength=p,C.numDirectionalShadows=v,C.numPointShadows=y,C.numSpotShadows=_,C.numSpotMaps=S,C.numLightProbes=w,n.version=Q0++)}function l(c,h){let u=0,f=0,d=0,g=0,x=0,m=h.matrixWorldInverse;for(let p=0,v=c.length;p<v;p++){let y=c[p];if(y.isDirectionalLight){let _=n.directional[u];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(y.isSpotLight){let _=n.spot[d];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(y.isRectAreaLight){let _=n.rectArea[g];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(y.isPointLight){let _=n.point[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let _=n.hemi[x];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function ch(i){let t=new e1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function n1(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new ch(i),t.set(s,[o])):r>=a.length?(o=new ch(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var ac=class extends oi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},cc=class extends oi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},i1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,s1=`uniform sampler2D shadow_pass;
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
}`;function r1(i,t,e){let n=new Qs,s=new Jt,r=new Jt,a=new ae,o=new ac({depthPacking:hu}),l=new cc,c={},h=e.maxTextureSize,u={[bi]:qe,[qe]:bi,[Cn]:Cn},f=new Ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:i1,fragmentShader:s1}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ue;g.setAttribute("position",new Ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new we(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_o;let p=this.type;this.render=function(b,w,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let T=i.getRenderTarget(),E=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),B=i.state;B.setBlending(vi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let z=p!==jn&&this.type===jn,F=p===jn&&this.type!==jn;for(let X=0,P=b.length;X<P;X++){let Y=b[X],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let k=G.getFrameExtents();if(s.multiply(k),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,G.mapSize.y=r.y)),G.map===null||z===!0||F===!0){let R=this.type!==jn?{minFilter:ln,magFilter:ln}:{};G.map!==null&&G.map.dispose(),G.map=new In(s.x,s.y,R),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let M=G.getViewportCount();for(let R=0;R<M;R++){let D=G.getViewport(R);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),B.viewport(a),G.updateMatrices(Y,R),n=G.getFrustum(),_(w,C,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===jn&&v(G,C),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(T,E,I)};function v(b,w){let C=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new In(s.x,s.y)),f.uniforms.shadow_pass.value=b.map.texture,f.uniforms.resolution.value=b.mapSize,f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(w,null,C,f,x,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(w,null,C,d,x,null)}function y(b,w,C,T){let E=null,I=C.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)E=I;else if(E=C.isPointLight===!0?l:o,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let B=E.uuid,z=w.uuid,F=c[B];F===void 0&&(F={},c[B]=F);let X=F[z];X===void 0&&(X=E.clone(),F[z]=X,w.addEventListener("dispose",S)),E=X}if(E.visible=w.visible,E.wireframe=w.wireframe,T===jn?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:u[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,C.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=i.properties.get(E);B.light=C}return E}function _(b,w,C,T,E){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===jn)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,b.matrixWorld);let z=t.update(b),F=b.material;if(Array.isArray(F)){let X=z.groups;for(let P=0,Y=X.length;P<Y;P++){let G=X[P],k=F[G.materialIndex];if(k&&k.visible){let M=y(b,k,T,E);b.onBeforeShadow(i,b,w,C,z,M,G),i.renderBufferDirect(C,null,z,M,b,G),b.onAfterShadow(i,b,w,C,z,M,G)}}}else if(F.visible){let X=y(b,F,T,E);b.onBeforeShadow(i,b,w,C,z,X,null),i.renderBufferDirect(C,null,z,X,b,null),b.onAfterShadow(i,b,w,C,z,X,null)}}let B=b.children;for(let z=0,F=B.length;z<F;z++)_(B[z],w,C,T,E)}function S(b){b.target.removeEventListener("dispose",S);for(let C in c){let T=c[C],E=b.target.uuid;E in T&&(T[E].dispose(),delete T[E])}}}var o1={[ua]:da,[pa]:xa,[ma]:_a,[ds]:ga,[da]:ua,[xa]:pa,[_a]:ma,[ga]:ds};function a1(i,t){function e(){let $=!1,bt=new ae,ut=null,mt=new ae(0,0,0,0);return{setMask:function(Et){ut!==Et&&!$&&(i.colorMask(Et,Et,Et,Et),ut=Et)},setLocked:function(Et){$=Et},setClear:function(Et,wt,Vt,he,qt){qt===!0&&(Et*=he,wt*=he,Vt*=he),bt.set(Et,wt,Vt,he),mt.equals(bt)===!1&&(i.clearColor(Et,wt,Vt,he),mt.copy(bt))},reset:function(){$=!1,ut=null,mt.set(-1,0,0,0)}}}function n(){let $=!1,bt=!1,ut=null,mt=null,Et=null;return{setReversed:function(wt){if(bt!==wt){let Vt=t.get("EXT_clip_control");bt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);let he=Et;Et=null,this.setClear(he)}bt=wt},getReversed:function(){return bt},setTest:function(wt){wt?at(i.DEPTH_TEST):gt(i.DEPTH_TEST)},setMask:function(wt){ut!==wt&&!$&&(i.depthMask(wt),ut=wt)},setFunc:function(wt){if(bt&&(wt=o1[wt]),mt!==wt){switch(wt){case ua:i.depthFunc(i.NEVER);break;case da:i.depthFunc(i.ALWAYS);break;case pa:i.depthFunc(i.LESS);break;case ds:i.depthFunc(i.LEQUAL);break;case ma:i.depthFunc(i.EQUAL);break;case ga:i.depthFunc(i.GEQUAL);break;case xa:i.depthFunc(i.GREATER);break;case _a:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=wt}},setLocked:function(wt){$=wt},setClear:function(wt){Et!==wt&&(bt&&(wt=1-wt),i.clearDepth(wt),Et=wt)},reset:function(){$=!1,ut=null,mt=null,Et=null,bt=!1}}}function s(){let $=!1,bt=null,ut=null,mt=null,Et=null,wt=null,Vt=null,he=null,qt=null;return{setTest:function(Ft){$||(Ft?at(i.STENCIL_TEST):gt(i.STENCIL_TEST))},setMask:function(Ft){bt!==Ft&&!$&&(i.stencilMask(Ft),bt=Ft)},setFunc:function(Ft,xe,Wn){(ut!==Ft||mt!==xe||Et!==Wn)&&(i.stencilFunc(Ft,xe,Wn),ut=Ft,mt=xe,Et=Wn)},setOp:function(Ft,xe,Wn){(wt!==Ft||Vt!==xe||he!==Wn)&&(i.stencilOp(Ft,xe,Wn),wt=Ft,Vt=xe,he=Wn)},setLocked:function(Ft){$=Ft},setClear:function(Ft){qt!==Ft&&(i.clearStencil(Ft),qt=Ft)},reset:function(){$=!1,bt=null,ut=null,mt=null,Et=null,wt=null,Vt=null,he=null,qt=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,S=null,b=null,w=new kt(0,0,0),C=0,T=!1,E=null,I=null,B=null,z=null,F=null,X=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),P=!1,Y=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),P=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),P=Y>=2);let k=null,M={},R=i.getParameter(i.SCISSOR_BOX),D=i.getParameter(i.VIEWPORT),V=new ae().fromArray(R),N=new ae().fromArray(D);function q($,bt,ut,mt){let Et=new Uint8Array(4),wt=i.createTexture();i.bindTexture($,wt),i.texParameteri($,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri($,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Vt=0;Vt<ut;Vt++)$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(bt+Vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return wt}let Q={};Q[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(ds),H(!1),tt(hl),at(i.CULL_FACE),W(vi);function at($){h[$]!==!0&&(i.enable($),h[$]=!0)}function gt($){h[$]!==!1&&(i.disable($),h[$]=!1)}function vt($,bt){return u[$]!==bt?(i.bindFramebuffer($,bt),u[$]=bt,$===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=bt),$===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function O($,bt){let ut=d,mt=!1;if($){ut=f.get(bt),ut===void 0&&(ut=[],f.set(bt,ut));let Et=$.textures;if(ut.length!==Et.length||ut[0]!==i.COLOR_ATTACHMENT0){for(let wt=0,Vt=Et.length;wt<Vt;wt++)ut[wt]=i.COLOR_ATTACHMENT0+wt;ut.length=Et.length,mt=!0}}else ut[0]!==i.BACK&&(ut[0]=i.BACK,mt=!0);mt&&i.drawBuffers(ut)}function Z($){return g!==$?(i.useProgram($),g=$,!0):!1}let K={[Ui]:i.FUNC_ADD,[Ff]:i.FUNC_SUBTRACT,[Of]:i.FUNC_REVERSE_SUBTRACT};K[zf]=i.MIN,K[kf]=i.MAX;let pt={[Bf]:i.ZERO,[Vf]:i.ONE,[Hf]:i.SRC_COLOR,[ha]:i.SRC_ALPHA,[Zf]:i.SRC_ALPHA_SATURATE,[qf]:i.DST_COLOR,[Wf]:i.DST_ALPHA,[Gf]:i.ONE_MINUS_SRC_COLOR,[fa]:i.ONE_MINUS_SRC_ALPHA,[Yf]:i.ONE_MINUS_DST_COLOR,[Xf]:i.ONE_MINUS_DST_ALPHA,[Jf]:i.CONSTANT_COLOR,[$f]:i.ONE_MINUS_CONSTANT_COLOR,[jf]:i.CONSTANT_ALPHA,[Kf]:i.ONE_MINUS_CONSTANT_ALPHA};function W($,bt,ut,mt,Et,wt,Vt,he,qt,Ft){if($===vi){x===!0&&(gt(i.BLEND),x=!1);return}if(x===!1&&(at(i.BLEND),x=!0),$!==Nf){if($!==m||Ft!==T){if((p!==Ui||_!==Ui)&&(i.blendEquation(i.FUNC_ADD),p=Ui,_=Ui),Ft)switch($){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.ONE,i.ONE);break;case ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fl:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}v=null,y=null,S=null,b=null,w.set(0,0,0),C=0,m=$,T=Ft}return}Et=Et||bt,wt=wt||ut,Vt=Vt||mt,(bt!==p||Et!==_)&&(i.blendEquationSeparate(K[bt],K[Et]),p=bt,_=Et),(ut!==v||mt!==y||wt!==S||Vt!==b)&&(i.blendFuncSeparate(pt[ut],pt[mt],pt[wt],pt[Vt]),v=ut,y=mt,S=wt,b=Vt),(he.equals(w)===!1||qt!==C)&&(i.blendColor(he.r,he.g,he.b,qt),w.copy(he),C=qt),m=$,T=!1}function At($,bt){$.side===Cn?gt(i.CULL_FACE):at(i.CULL_FACE);let ut=$.side===qe;bt&&(ut=!ut),H(ut),$.blending===ls&&$.transparent===!1?W(vi):W($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),r.setMask($.colorWrite);let mt=$.stencilWrite;o.setTest(mt),mt&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),ht($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):gt(i.SAMPLE_ALPHA_TO_COVERAGE)}function H($){E!==$&&($?i.frontFace(i.CW):i.frontFace(i.CCW),E=$)}function tt($){$!==Df?(at(i.CULL_FACE),$!==I&&($===hl?i.cullFace(i.BACK):$===Lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):gt(i.CULL_FACE),I=$}function j($){$!==B&&(P&&i.lineWidth($),B=$)}function ht($,bt,ut){$?(at(i.POLYGON_OFFSET_FILL),(z!==bt||F!==ut)&&(i.polygonOffset(bt,ut),z=bt,F=ut)):gt(i.POLYGON_OFFSET_FILL)}function dt($){$?at(i.SCISSOR_TEST):gt(i.SCISSOR_TEST)}function U($){$===void 0&&($=i.TEXTURE0+X-1),k!==$&&(i.activeTexture($),k=$)}function A($,bt,ut){ut===void 0&&(k===null?ut=i.TEXTURE0+X-1:ut=k);let mt=M[ut];mt===void 0&&(mt={type:void 0,texture:void 0},M[ut]=mt),(mt.type!==$||mt.texture!==bt)&&(k!==ut&&(i.activeTexture(ut),k=ut),i.bindTexture($,bt||Q[$]),mt.type=$,mt.texture=bt)}function J(){let $=M[k];$!==void 0&&$.type!==void 0&&(i.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function St(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Rt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ee(){try{i.texStorage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _t(){try{i.texStorage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Mt(){try{i.texImage2D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function zt($){V.equals($)===!1&&(i.scissor($.x,$.y,$.z,$.w),V.copy($))}function Pt($){N.equals($)===!1&&(i.viewport($.x,$.y,$.z,$.w),N.copy($))}function Qt($,bt){let ut=c.get(bt);ut===void 0&&(ut=new WeakMap,c.set(bt,ut));let mt=ut.get($);mt===void 0&&(mt=i.getUniformBlockIndex(bt,$.name),ut.set($,mt))}function Ht($,bt){let mt=c.get(bt).get($);l.get(bt)!==mt&&(i.uniformBlockBinding(bt,mt,$.__bindingPointIndex),l.set(bt,mt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},k=null,M={},u={},f=new WeakMap,d=[],g=null,x=!1,m=null,p=null,v=null,y=null,_=null,S=null,b=null,w=new kt(0,0,0),C=0,T=!1,E=null,I=null,B=null,z=null,F=null,V.set(0,0,i.canvas.width,i.canvas.height),N.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:gt,bindFramebuffer:vt,drawBuffers:O,useProgram:Z,setBlending:W,setMaterial:At,setFlipSided:H,setCullFace:tt,setLineWidth:j,setPolygonOffset:ht,setScissorTest:dt,activeTexture:U,bindTexture:A,unbindTexture:J,compressedTexImage2D:lt,compressedTexImage3D:ft,texImage2D:Mt,texImage3D:Ot,updateUBOMapping:Qt,uniformBlockBinding:Ht,texStorage2D:ee,texStorage3D:_t,texSubImage2D:ct,texSubImage3D:It,compressedTexSubImage2D:St,compressedTexSubImage3D:Rt,scissor:zt,viewport:Pt,reset:jt}}function lh(i,t,e,n){let s=c1(n);switch(e){case Th:return i*t;case Ah:return i*t;case Ch:return i*t*2;case Dc:return i*t/s.components*s.byteLength;case Lc:return i*t/s.components*s.byteLength;case Rh:return i*t*2/s.components*s.byteLength;case Uc:return i*t*2/s.components*s.byteLength;case Eh:return i*t*3/s.components*s.byteLength;case Rn:return i*t*4/s.components*s.byteLength;case Nc:return i*t*4/s.components*s.byteLength;case Vr:case Hr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Gr:case Wr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sa:case Ta:return Math.max(i,16)*Math.max(t,8)/4;case Ma:case wa:return Math.max(i,8)*Math.max(t,8)/2;case Ea:case Aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Da:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case La:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ua:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Na:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fa:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case za:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ka:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Va:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ha:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Xr:case Ga:case Wa:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ih:case Xa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case qa:case Ya:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function c1(i){switch(i){case ni:case Mh:return{byteLength:1,components:1};case js:case Sh:case sr:return{byteLength:2,components:1};case Ic:case Pc:return{byteLength:2,components:4};case ii:case Rc:case Nn:return{byteLength:4,components:1};case wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function l1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Jt,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,A){return d?new OffscreenCanvas(U,A):Zr("canvas")}function x(U,A,J){let lt=1,ft=dt(U);if((ft.width>J||ft.height>J)&&(lt=J/Math.max(ft.width,ft.height)),lt<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let ct=Math.floor(lt*ft.width),It=Math.floor(lt*ft.height);u===void 0&&(u=g(ct,It));let St=A?g(ct,It):u;return St.width=ct,St.height=It,St.getContext("2d").drawImage(U,0,0,ct,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ct+"x"+It+")."),St}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){i.generateMipmap(U)}function v(U){return U.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?i.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(U,A,J,lt,ft=!1){if(U!==null){if(i[U]!==void 0)return i[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ct=A;if(A===i.RED&&(J===i.FLOAT&&(ct=i.R32F),J===i.HALF_FLOAT&&(ct=i.R16F),J===i.UNSIGNED_BYTE&&(ct=i.R8)),A===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.R8UI),J===i.UNSIGNED_SHORT&&(ct=i.R16UI),J===i.UNSIGNED_INT&&(ct=i.R32UI),J===i.BYTE&&(ct=i.R8I),J===i.SHORT&&(ct=i.R16I),J===i.INT&&(ct=i.R32I)),A===i.RG&&(J===i.FLOAT&&(ct=i.RG32F),J===i.HALF_FLOAT&&(ct=i.RG16F),J===i.UNSIGNED_BYTE&&(ct=i.RG8)),A===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RG8UI),J===i.UNSIGNED_SHORT&&(ct=i.RG16UI),J===i.UNSIGNED_INT&&(ct=i.RG32UI),J===i.BYTE&&(ct=i.RG8I),J===i.SHORT&&(ct=i.RG16I),J===i.INT&&(ct=i.RG32I)),A===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),J===i.UNSIGNED_INT&&(ct=i.RGB32UI),J===i.BYTE&&(ct=i.RGB8I),J===i.SHORT&&(ct=i.RGB16I),J===i.INT&&(ct=i.RGB32I)),A===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),J===i.UNSIGNED_INT&&(ct=i.RGBA32UI),J===i.BYTE&&(ct=i.RGBA8I),J===i.SHORT&&(ct=i.RGBA16I),J===i.INT&&(ct=i.RGBA32I)),A===i.RGB&&J===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),A===i.RGBA){let It=ft?yo:ne.getTransfer(lt);J===i.FLOAT&&(ct=i.RGBA32F),J===i.HALF_FLOAT&&(ct=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ct=It===oe?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function _(U,A){let J;return U?A===null||A===ii||A===gs?J=i.DEPTH24_STENCIL8:A===Nn?J=i.DEPTH32F_STENCIL8:A===js&&(J=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===ii||A===gs?J=i.DEPTH_COMPONENT24:A===Nn?J=i.DEPTH_COMPONENT32F:A===js&&(J=i.DEPTH_COMPONENT16),J}function S(U,A){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==ln&&U.minFilter!==xn?Math.log2(Math.max(A.width,A.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?A.mipmaps.length:1}function b(U){let A=U.target;A.removeEventListener("dispose",b),C(A),A.isVideoTexture&&h.delete(A)}function w(U){let A=U.target;A.removeEventListener("dispose",w),E(A)}function C(U){let A=n.get(U);if(A.__webglInit===void 0)return;let J=U.source,lt=f.get(J);if(lt){let ft=lt[A.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&T(U),Object.keys(lt).length===0&&f.delete(J)}n.remove(U)}function T(U){let A=n.get(U);i.deleteTexture(A.__webglTexture);let J=U.source,lt=f.get(J);delete lt[A.__cacheKey],a.memory.textures--}function E(U){let A=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(A.__webglFramebuffer[lt]))for(let ft=0;ft<A.__webglFramebuffer[lt].length;ft++)i.deleteFramebuffer(A.__webglFramebuffer[lt][ft]);else i.deleteFramebuffer(A.__webglFramebuffer[lt]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[lt])}else{if(Array.isArray(A.__webglFramebuffer))for(let lt=0;lt<A.__webglFramebuffer.length;lt++)i.deleteFramebuffer(A.__webglFramebuffer[lt]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let lt=0;lt<A.__webglColorRenderbuffer.length;lt++)A.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[lt]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let J=U.textures;for(let lt=0,ft=J.length;lt<ft;lt++){let ct=n.get(J[lt]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(J[lt])}n.remove(U)}let I=0;function B(){I=0}function z(){let U=I;return U>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),I+=1,U}function F(U){let A=[];return A.push(U.wrapS),A.push(U.wrapT),A.push(U.wrapR||0),A.push(U.magFilter),A.push(U.minFilter),A.push(U.anisotropy),A.push(U.internalFormat),A.push(U.format),A.push(U.type),A.push(U.generateMipmaps),A.push(U.premultiplyAlpha),A.push(U.flipY),A.push(U.unpackAlignment),A.push(U.colorSpace),A.join()}function X(U,A){let J=n.get(U);if(U.isVideoTexture&&j(U),U.isRenderTargetTexture===!1&&U.version>0&&J.__version!==U.version){let lt=U.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(J,U,A);return}}e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+A)}function P(U,A){let J=n.get(U);if(U.version>0&&J.__version!==U.version){N(J,U,A);return}e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+A)}function Y(U,A){let J=n.get(U);if(U.version>0&&J.__version!==U.version){N(J,U,A);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+A)}function G(U,A){let J=n.get(U);if(U.version>0&&J.__version!==U.version){q(J,U,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+A)}let k={[zi]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},M={[ln]:i.NEAREST,[cu]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[xn]:i.LINEAR,[Po]:i.LINEAR_MIPMAP_NEAREST,[Qn]:i.LINEAR_MIPMAP_LINEAR},R={[uu]:i.NEVER,[_u]:i.ALWAYS,[du]:i.LESS,[Dh]:i.LEQUAL,[pu]:i.EQUAL,[xu]:i.GEQUAL,[mu]:i.GREATER,[gu]:i.NOTEQUAL};function D(U,A){if(A.type===Nn&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===xn||A.magFilter===Po||A.magFilter===pr||A.magFilter===Qn||A.minFilter===xn||A.minFilter===Po||A.minFilter===pr||A.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(U,i.TEXTURE_WRAP_S,k[A.wrapS]),i.texParameteri(U,i.TEXTURE_WRAP_T,k[A.wrapT]),(U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY)&&i.texParameteri(U,i.TEXTURE_WRAP_R,k[A.wrapR]),i.texParameteri(U,i.TEXTURE_MAG_FILTER,M[A.magFilter]),i.texParameteri(U,i.TEXTURE_MIN_FILTER,M[A.minFilter]),A.compareFunction&&(i.texParameteri(U,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(U,i.TEXTURE_COMPARE_FUNC,R[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ln||A.minFilter!==pr&&A.minFilter!==Qn||A.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(U,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function V(U,A){let J=!1;U.__webglInit===void 0&&(U.__webglInit=!0,A.addEventListener("dispose",b));let lt=A.source,ft=f.get(lt);ft===void 0&&(ft={},f.set(lt,ft));let ct=F(A);if(ct!==U.__cacheKey){ft[ct]===void 0&&(ft[ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ft[ct].usedTimes++;let It=ft[U.__cacheKey];It!==void 0&&(ft[U.__cacheKey].usedTimes--,It.usedTimes===0&&T(A)),U.__cacheKey=ct,U.__webglTexture=ft[ct].texture}return J}function N(U,A,J){let lt=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(lt=i.TEXTURE_3D);let ft=V(U,A),ct=A.source;e.bindTexture(lt,U.__webglTexture,i.TEXTURE0+J);let It=n.get(ct);if(ct.version!==It.__version||ft===!0){e.activeTexture(i.TEXTURE0+J);let St=ne.getPrimaries(ne.workingColorSpace),Rt=A.colorSpace===_i?null:ne.getPrimaries(A.colorSpace),ee=A.colorSpace===_i||St===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let _t=x(A.image,!1,s.maxTextureSize);_t=ht(A,_t);let Mt=r.convert(A.format,A.colorSpace),Ot=r.convert(A.type),zt=y(A.internalFormat,Mt,Ot,A.colorSpace,A.isVideoTexture);D(lt,A);let Pt,Qt=A.mipmaps,Ht=A.isVideoTexture!==!0,jt=It.__version===void 0||ft===!0,$=ct.dataReady,bt=S(A,_t);if(A.isDepthTexture)zt=_(A.format===xs,A.type),jt&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,zt,_t.width,_t.height):e.texImage2D(i.TEXTURE_2D,0,zt,_t.width,_t.height,0,Mt,Ot,null));else if(A.isDataTexture)if(Qt.length>0){Ht&&jt&&e.texStorage2D(i.TEXTURE_2D,bt,zt,Qt[0].width,Qt[0].height);for(let ut=0,mt=Qt.length;ut<mt;ut++)Pt=Qt[ut],Ht?$&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Pt.width,Pt.height,Mt,Ot,Pt.data):e.texImage2D(i.TEXTURE_2D,ut,zt,Pt.width,Pt.height,0,Mt,Ot,Pt.data);A.generateMipmaps=!1}else Ht?(jt&&e.texStorage2D(i.TEXTURE_2D,bt,zt,_t.width,_t.height),$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t.width,_t.height,Mt,Ot,_t.data)):e.texImage2D(i.TEXTURE_2D,0,zt,_t.width,_t.height,0,Mt,Ot,_t.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ht&&jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,zt,Qt[0].width,Qt[0].height,_t.depth);for(let ut=0,mt=Qt.length;ut<mt;ut++)if(Pt=Qt[ut],A.format!==Rn)if(Mt!==null)if(Ht){if($)if(A.layerUpdates.size>0){let Et=lh(Pt.width,Pt.height,A.format,A.type);for(let wt of A.layerUpdates){let Vt=Pt.data.subarray(wt*Et/Pt.data.BYTES_PER_ELEMENT,(wt+1)*Et/Pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,wt,Pt.width,Pt.height,1,Mt,Vt)}A.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Pt.width,Pt.height,_t.depth,Mt,Pt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ut,zt,Pt.width,Pt.height,_t.depth,0,Pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?$&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ut,0,0,0,Pt.width,Pt.height,_t.depth,Mt,Ot,Pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ut,zt,Pt.width,Pt.height,_t.depth,0,Mt,Ot,Pt.data)}else{Ht&&jt&&e.texStorage2D(i.TEXTURE_2D,bt,zt,Qt[0].width,Qt[0].height);for(let ut=0,mt=Qt.length;ut<mt;ut++)Pt=Qt[ut],A.format!==Rn?Mt!==null?Ht?$&&e.compressedTexSubImage2D(i.TEXTURE_2D,ut,0,0,Pt.width,Pt.height,Mt,Pt.data):e.compressedTexImage2D(i.TEXTURE_2D,ut,zt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?$&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Pt.width,Pt.height,Mt,Ot,Pt.data):e.texImage2D(i.TEXTURE_2D,ut,zt,Pt.width,Pt.height,0,Mt,Ot,Pt.data)}else if(A.isDataArrayTexture)if(Ht){if(jt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,zt,_t.width,_t.height,_t.depth),$)if(A.layerUpdates.size>0){let ut=lh(_t.width,_t.height,A.format,A.type);for(let mt of A.layerUpdates){let Et=_t.data.subarray(mt*ut/_t.data.BYTES_PER_ELEMENT,(mt+1)*ut/_t.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,_t.width,_t.height,1,Mt,Ot,Et)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_t.width,_t.height,_t.depth,Mt,Ot,_t.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,zt,_t.width,_t.height,_t.depth,0,Mt,Ot,_t.data);else if(A.isData3DTexture)Ht?(jt&&e.texStorage3D(i.TEXTURE_3D,bt,zt,_t.width,_t.height,_t.depth),$&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_t.width,_t.height,_t.depth,Mt,Ot,_t.data)):e.texImage3D(i.TEXTURE_3D,0,zt,_t.width,_t.height,_t.depth,0,Mt,Ot,_t.data);else if(A.isFramebufferTexture){if(jt)if(Ht)e.texStorage2D(i.TEXTURE_2D,bt,zt,_t.width,_t.height);else{let ut=_t.width,mt=_t.height;for(let Et=0;Et<bt;Et++)e.texImage2D(i.TEXTURE_2D,Et,zt,ut,mt,0,Mt,Ot,null),ut>>=1,mt>>=1}}else if(Qt.length>0){if(Ht&&jt){let ut=dt(Qt[0]);e.texStorage2D(i.TEXTURE_2D,bt,zt,ut.width,ut.height)}for(let ut=0,mt=Qt.length;ut<mt;ut++)Pt=Qt[ut],Ht?$&&e.texSubImage2D(i.TEXTURE_2D,ut,0,0,Mt,Ot,Pt):e.texImage2D(i.TEXTURE_2D,ut,zt,Mt,Ot,Pt);A.generateMipmaps=!1}else if(Ht){if(jt){let ut=dt(_t);e.texStorage2D(i.TEXTURE_2D,bt,zt,ut.width,ut.height)}$&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,Ot,_t)}else e.texImage2D(i.TEXTURE_2D,0,zt,Mt,Ot,_t);m(A)&&p(lt),It.__version=ct.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function q(U,A,J){if(A.image.length!==6)return;let lt=V(U,A),ft=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+J);let ct=n.get(ft);if(ft.version!==ct.__version||lt===!0){e.activeTexture(i.TEXTURE0+J);let It=ne.getPrimaries(ne.workingColorSpace),St=A.colorSpace===_i?null:ne.getPrimaries(A.colorSpace),Rt=A.colorSpace===_i||It===St?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let ee=A.isCompressedTexture||A.image[0].isCompressedTexture,_t=A.image[0]&&A.image[0].isDataTexture,Mt=[];for(let mt=0;mt<6;mt++)!ee&&!_t?Mt[mt]=x(A.image[mt],!0,s.maxCubemapSize):Mt[mt]=_t?A.image[mt].image:A.image[mt],Mt[mt]=ht(A,Mt[mt]);let Ot=Mt[0],zt=r.convert(A.format,A.colorSpace),Pt=r.convert(A.type),Qt=y(A.internalFormat,zt,Pt,A.colorSpace),Ht=A.isVideoTexture!==!0,jt=ct.__version===void 0||lt===!0,$=ft.dataReady,bt=S(A,Ot);D(i.TEXTURE_CUBE_MAP,A);let ut;if(ee){Ht&&jt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Qt,Ot.width,Ot.height);for(let mt=0;mt<6;mt++){ut=Mt[mt].mipmaps;for(let Et=0;Et<ut.length;Et++){let wt=ut[Et];A.format!==Rn?zt!==null?Ht?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et,0,0,wt.width,wt.height,zt,wt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et,Qt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et,0,0,wt.width,wt.height,zt,Pt,wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et,Qt,wt.width,wt.height,0,zt,Pt,wt.data)}}}else{if(ut=A.mipmaps,Ht&&jt){ut.length>0&&bt++;let mt=dt(Mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Qt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(_t){Ht?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Mt[mt].width,Mt[mt].height,zt,Pt,Mt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Qt,Mt[mt].width,Mt[mt].height,0,zt,Pt,Mt[mt].data);for(let Et=0;Et<ut.length;Et++){let Vt=ut[Et].image[mt].image;Ht?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et+1,0,0,Vt.width,Vt.height,zt,Pt,Vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et+1,Qt,Vt.width,Vt.height,0,zt,Pt,Vt.data)}}else{Ht?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,zt,Pt,Mt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Qt,zt,Pt,Mt[mt]);for(let Et=0;Et<ut.length;Et++){let wt=ut[Et];Ht?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et+1,0,0,zt,Pt,wt.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,Et+1,Qt,zt,Pt,wt.image[mt])}}}m(A)&&p(i.TEXTURE_CUBE_MAP),ct.__version=ft.version,A.onUpdate&&A.onUpdate(A)}U.__version=A.version}function Q(U,A,J,lt,ft,ct){let It=r.convert(J.format,J.colorSpace),St=r.convert(J.type),Rt=y(J.internalFormat,It,St,J.colorSpace),ee=n.get(A),_t=n.get(J);if(_t.__renderTarget=A,!ee.__hasExternalTextures){let Mt=Math.max(1,A.width>>ct),Ot=Math.max(1,A.height>>ct);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,ct,Rt,Mt,Ot,A.depth,0,It,St,null):e.texImage2D(ft,ct,Rt,Mt,Ot,0,It,St,null)}e.bindFramebuffer(i.FRAMEBUFFER,U),tt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,ft,_t.__webglTexture,0,H(A)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,ft,_t.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(U,A,J){if(i.bindRenderbuffer(i.RENDERBUFFER,U),A.depthBuffer){let lt=A.depthTexture,ft=lt&&lt.isDepthTexture?lt.type:null,ct=_(A.stencilBuffer,ft),It=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=H(A);tt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,St,ct,A.width,A.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,St,ct,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ct,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,U)}else{let lt=A.textures;for(let ft=0;ft<lt.length;ft++){let ct=lt[ft],It=r.convert(ct.format,ct.colorSpace),St=r.convert(ct.type),Rt=y(ct.internalFormat,It,St,ct.colorSpace),ee=H(A);J&&tt(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee,Rt,A.width,A.height):tt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee,Rt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function gt(U,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,U),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let lt=n.get(A.depthTexture);lt.__renderTarget=A,(!lt.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),X(A.depthTexture,0);let ft=lt.__webglTexture,ct=H(A);if(A.depthTexture.format===hs)tt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ft,0);else if(A.depthTexture.format===xs)tt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function vt(U){let A=n.get(U),J=U.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==U.depthTexture){let lt=U.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),lt){let ft=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,lt.removeEventListener("dispose",ft)};lt.addEventListener("dispose",ft),A.__depthDisposeCallback=ft}A.__boundDepthTexture=lt}if(U.depthTexture&&!A.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");gt(A.__webglFramebuffer,U)}else if(J){A.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[lt]),A.__webglDepthbuffer[lt]===void 0)A.__webglDepthbuffer[lt]=i.createRenderbuffer(),at(A.__webglDepthbuffer[lt],U,!1);else{let ft=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=A.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),at(A.__webglDepthbuffer,U,!1);else{let lt=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function O(U,A,J){let lt=n.get(U);A!==void 0&&Q(lt.__webglFramebuffer,U,U.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&vt(U)}function Z(U){let A=U.texture,J=n.get(U),lt=n.get(A);U.addEventListener("dispose",w);let ft=U.textures,ct=U.isWebGLCubeRenderTarget===!0,It=ft.length>1;if(It||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=A.version,a.memory.textures++),ct){J.__webglFramebuffer=[];for(let St=0;St<6;St++)if(A.mipmaps&&A.mipmaps.length>0){J.__webglFramebuffer[St]=[];for(let Rt=0;Rt<A.mipmaps.length;Rt++)J.__webglFramebuffer[St][Rt]=i.createFramebuffer()}else J.__webglFramebuffer[St]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){J.__webglFramebuffer=[];for(let St=0;St<A.mipmaps.length;St++)J.__webglFramebuffer[St]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(It)for(let St=0,Rt=ft.length;St<Rt;St++){let ee=n.get(ft[St]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),a.memory.textures++)}if(U.samples>0&&tt(U)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let St=0;St<ft.length;St++){let Rt=ft[St];J.__webglColorRenderbuffer[St]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[St]);let ee=r.convert(Rt.format,Rt.colorSpace),_t=r.convert(Rt.type),Mt=y(Rt.internalFormat,ee,_t,Rt.colorSpace,U.isXRRenderTarget===!0),Ot=H(U);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,Mt,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+St,i.RENDERBUFFER,J.__webglColorRenderbuffer[St])}i.bindRenderbuffer(i.RENDERBUFFER,null),U.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),at(J.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),D(i.TEXTURE_CUBE_MAP,A);for(let St=0;St<6;St++)if(A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)Q(J.__webglFramebuffer[St][Rt],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Rt);else Q(J.__webglFramebuffer[St],U,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0);m(A)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let St=0,Rt=ft.length;St<Rt;St++){let ee=ft[St],_t=n.get(ee);e.bindTexture(i.TEXTURE_2D,_t.__webglTexture),D(i.TEXTURE_2D,ee),Q(J.__webglFramebuffer,U,ee,i.COLOR_ATTACHMENT0+St,i.TEXTURE_2D,0),m(ee)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let St=i.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(St=U.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(St,lt.__webglTexture),D(St,A),A.mipmaps&&A.mipmaps.length>0)for(let Rt=0;Rt<A.mipmaps.length;Rt++)Q(J.__webglFramebuffer[Rt],U,A,i.COLOR_ATTACHMENT0,St,Rt);else Q(J.__webglFramebuffer,U,A,i.COLOR_ATTACHMENT0,St,0);m(A)&&p(St),e.unbindTexture()}U.depthBuffer&&vt(U)}function K(U){let A=U.textures;for(let J=0,lt=A.length;J<lt;J++){let ft=A[J];if(m(ft)){let ct=v(U),It=n.get(ft).__webglTexture;e.bindTexture(ct,It),p(ct),e.unbindTexture()}}}let pt=[],W=[];function At(U){if(U.samples>0){if(tt(U)===!1){let A=U.textures,J=U.width,lt=U.height,ft=i.COLOR_BUFFER_BIT,ct=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(U),St=A.length>1;if(St)for(let Rt=0;Rt<A.length;Rt++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Rt=0;Rt<A.length;Rt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),St){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);let ee=n.get(A[Rt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ee,0)}i.blitFramebuffer(0,0,J,lt,0,0,J,lt,ft,i.NEAREST),l===!0&&(pt.length=0,W.length=0,pt.push(i.COLOR_ATTACHMENT0+Rt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(pt.push(ct),W.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,W)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,pt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),St)for(let Rt=0;Rt<A.length;Rt++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.RENDERBUFFER,It.__webglColorRenderbuffer[Rt]);let ee=n.get(A[Rt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Rt,i.TEXTURE_2D,ee,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&l){let A=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function H(U){return Math.min(s.maxSamples,U.samples)}function tt(U){let A=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function j(U){let A=a.render.frame;h.get(U)!==A&&(h.set(U,A),U.update())}function ht(U,A){let J=U.colorSpace,lt=U.format,ft=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||J!==As&&J!==_i&&(ne.getTransfer(J)===oe?(lt!==Rn||ft!==ni)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),A}function dt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(c.width=U.naturalWidth||U.width,c.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(c.width=U.displayWidth,c.height=U.displayHeight):(c.width=U.width,c.height=U.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=B,this.setTexture2D=X,this.setTexture2DArray=P,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=O,this.setupRenderTarget=Z,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=tt}function h1(i,t){function e(n,s=_i){let r,a=ne.getTransfer(s);if(n===ni)return i.UNSIGNED_BYTE;if(n===Ic)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Mh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===Rc)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===Nn)return i.FLOAT;if(n===sr)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Eh)return i.RGB;if(n===Rn)return i.RGBA;if(n===Ah)return i.LUMINANCE;if(n===Ch)return i.LUMINANCE_ALPHA;if(n===hs)return i.DEPTH_COMPONENT;if(n===xs)return i.DEPTH_STENCIL;if(n===Dc)return i.RED;if(n===Lc)return i.RED_INTEGER;if(n===Rh)return i.RG;if(n===Uc)return i.RG_INTEGER;if(n===Nc)return i.RGBA_INTEGER;if(n===Vr||n===Hr||n===Gr||n===Wr)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ma||n===Sa||n===wa||n===Ta)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===wa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ta)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ea||n===Aa||n===Ca)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ea||n===Aa)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ca)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ra||n===Ia||n===Pa||n===Da||n===La||n===Ua||n===Na||n===Fa||n===Oa||n===za||n===ka||n===Ba||n===Va||n===Ha)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ra)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ia)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Pa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Da)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===La)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ua)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Na)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oa)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===za)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ka)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ba)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Va)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ha)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Xr||n===Ga||n===Wa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Xr)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ih||n===Xa||n===qa||n===Ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Xa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var lc=class extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ue=class extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}},f1={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new et,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new et),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new et,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new et),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(f1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},u1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,d1=`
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

}`,hc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ze({vertexShader:u1,fragmentShader:d1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new we(new Si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fc=class extends Mi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,x=new hc,m=e.getContextAttributes(),p=null,v=null,y=[],_=[],S=new Jt,b=null,w=new Xe;w.viewport=new ae;let C=new Xe;C.viewport=new ae;let T=[w,C],E=new lc,I=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let q=y[N];return q===void 0&&(q=new $s,y[N]=q),q.getTargetRaySpace()},this.getControllerGrip=function(N){let q=y[N];return q===void 0&&(q=new $s,y[N]=q),q.getGripSpace()},this.getHand=function(N){let q=y[N];return q===void 0&&(q=new $s,y[N]=q),q.getHandSpace()};function z(N){let q=_.indexOf(N.inputSource);if(q===-1)return;let Q=y[q];Q!==void 0&&(Q.update(N.inputSource,N.frame,c||a),Q.dispatchEvent({type:N.type,data:N.inputSource}))}function F(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",X);for(let N=0;N<y.length;N++){let q=_[N];q!==null&&(_[N]=null,y[N].disconnect(q))}I=null,B=null,x.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,v=null,V.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){o=N,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(N){if(s=N,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",F),s.addEventListener("inputsourceschange",X),m.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){let q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new In(d.framebufferWidth,d.framebufferHeight,{format:Rn,type:ni,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let q=null,Q=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,q=m.stencil?xs:hs,Q=m.stencil?gs:ii);let gt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(gt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new In(f.textureWidth,f.textureHeight,{format:Rn,type:ni,depthTexture:new ys(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),V.setContext(s),V.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function X(N){for(let q=0;q<N.removed.length;q++){let Q=N.removed[q],at=_.indexOf(Q);at>=0&&(_[at]=null,y[at].disconnect(Q))}for(let q=0;q<N.added.length;q++){let Q=N.added[q],at=_.indexOf(Q);if(at===-1){for(let vt=0;vt<y.length;vt++)if(vt>=_.length){_.push(Q),at=vt;break}else if(_[vt]===null){_[vt]=Q,at=vt;break}if(at===-1)break}let gt=y[at];gt&&gt.connect(Q)}}let P=new et,Y=new et;function G(N,q,Q){P.setFromMatrixPosition(q.matrixWorld),Y.setFromMatrixPosition(Q.matrixWorld);let at=P.distanceTo(Y),gt=q.projectionMatrix.elements,vt=Q.projectionMatrix.elements,O=gt[14]/(gt[10]-1),Z=gt[14]/(gt[10]+1),K=(gt[9]+1)/gt[5],pt=(gt[9]-1)/gt[5],W=(gt[8]-1)/gt[0],At=(vt[8]+1)/vt[0],H=O*W,tt=O*At,j=at/(-W+At),ht=j*-W;if(q.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(ht),N.translateZ(j),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),gt[10]===-1)N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let dt=O+j,U=Z+j,A=H-ht,J=tt+(at-ht),lt=K*Z/U*dt,ft=pt*Z/U*dt;N.projectionMatrix.makePerspective(A,J,lt,ft,dt,U),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function k(N,q){q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(s===null)return;let q=N.near,Q=N.far;x.texture!==null&&(x.depthNear>0&&(q=x.depthNear),x.depthFar>0&&(Q=x.depthFar)),E.near=C.near=w.near=q,E.far=C.far=w.far=Q,(I!==E.near||B!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,B=E.far),w.layers.mask=N.layers.mask|2,C.layers.mask=N.layers.mask|4,E.layers.mask=w.layers.mask|C.layers.mask;let at=N.parent,gt=E.cameras;k(E,at);for(let vt=0;vt<gt.length;vt++)k(gt[vt],at);gt.length===2?G(E,w,C):E.projectionMatrix.copy(w.projectionMatrix),M(N,E,at)};function M(N,q,Q){Q===null?N.matrix.copy(q.matrixWorld):(N.matrix.copy(Q.matrixWorld),N.matrix.invert(),N.matrix.multiply(q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(q.projectionMatrix),N.projectionMatrixInverse.copy(q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Ja*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=N)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(E)};let R=null;function D(N,q){if(h=q.getViewerPose(c||a),g=q,h!==null){let Q=h.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let at=!1;Q.length!==E.cameras.length&&(E.cameras.length=0,at=!0);for(let vt=0;vt<Q.length;vt++){let O=Q[vt],Z=null;if(d!==null)Z=d.getViewport(O);else{let pt=u.getViewSubImage(f,O);Z=pt.viewport,vt===0&&(t.setRenderTargetTextures(v,pt.colorTexture,f.ignoreDepthValues?void 0:pt.depthStencilTexture),t.setRenderTarget(v))}let K=T[vt];K===void 0&&(K=new Xe,K.layers.enable(vt),K.viewport=new ae,T[vt]=K),K.matrix.fromArray(O.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(O.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Z.x,Z.y,Z.width,Z.height),vt===0&&(E.matrix.copy(K.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),at===!0&&E.cameras.push(K)}let gt=s.enabledFeatures;if(gt&&gt.includes("depth-sensing")){let vt=u.getDepthInformation(Q[0]);vt&&vt.isValid&&vt.texture&&x.init(t,vt,s.renderState)}}for(let Q=0;Q<y.length;Q++){let at=_[Q],gt=y[Q];at!==null&&gt!==void 0&&gt.update(at,q,c||a)}R&&R(N,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),g=null}let V=new Fh;V.setAnimationLoop(D),this.setAnimationLoop=function(N){R=N},this.dispose=function(){}}},Di=new On,p1=new le;function m1(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Nh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,y,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=t.get(p),y=v.envMap,_=v.envMapRotation;y&&(m.envMap.value=y,Di.copy(_),Di.x*=-1,Di.y*=-1,Di.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),m.envMapRotation.value.setFromMatrix4(p1.makeRotationFromEuler(Di)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let v=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function g1(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let _=y.program;n.uniformBlockBinding(v,_)}function c(v,y){let _=s[v.id];_===void 0&&(g(v),_=h(v),s[v.id]=_,v.addEventListener("dispose",m));let S=y.program;n.updateUBOMapping(v,S);let b=t.render.frame;r[v.id]!==b&&(f(v),r[v.id]=b)}function h(v){let y=u();v.__bindingPointIndex=y;let _=i.createBuffer(),S=v.__size,b=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,S,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,_),_}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){let y=s[v.id],_=v.uniforms,S=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,w=_.length;b<w;b++){let C=Array.isArray(_[b])?_[b]:[_[b]];for(let T=0,E=C.length;T<E;T++){let I=C[T];if(d(I,b,T,S)===!0){let B=I.__offset,z=Array.isArray(I.value)?I.value:[I.value],F=0;for(let X=0;X<z.length;X++){let P=z[X],Y=x(P);typeof P=="number"||typeof P=="boolean"?(I.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,B+F,I.__data)):P.isMatrix3?(I.__data[0]=P.elements[0],I.__data[1]=P.elements[1],I.__data[2]=P.elements[2],I.__data[3]=0,I.__data[4]=P.elements[3],I.__data[5]=P.elements[4],I.__data[6]=P.elements[5],I.__data[7]=0,I.__data[8]=P.elements[6],I.__data[9]=P.elements[7],I.__data[10]=P.elements[8],I.__data[11]=0):(P.toArray(I.__data,F),F+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(v,y,_,S){let b=v.value,w=y+"_"+_;if(S[w]===void 0)return typeof b=="number"||typeof b=="boolean"?S[w]=b:S[w]=b.clone(),!0;{let C=S[w];if(typeof b=="number"||typeof b=="boolean"){if(C!==b)return S[w]=b,!0}else if(C.equals(b)===!1)return C.copy(b),!0}return!1}function g(v){let y=v.uniforms,_=0,S=16;for(let w=0,C=y.length;w<C;w++){let T=Array.isArray(y[w])?y[w]:[y[w]];for(let E=0,I=T.length;E<I;E++){let B=T[E],z=Array.isArray(B.value)?B.value:[B.value];for(let F=0,X=z.length;F<X;F++){let P=z[F],Y=x(P),G=_%S,k=G%Y.boundary,M=G+k;_+=k,M!==0&&S-M<Y.storage&&(_+=S-M),B.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=_,_+=Y.storage}}}let b=_%S;return b>0&&(_+=S-b),v.__size=_,v.__cache={},this}function x(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function m(v){let y=v.target;y.removeEventListener("dispose",m);let _=a.indexOf(y.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var so=class{constructor(t={}){let{canvas:e=yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mn,this.toneMapping=yi,this.toneMappingExposure=1;let _=this,S=!1,b=0,w=0,C=null,T=-1,E=null,I=new ae,B=new ae,z=null,F=new kt(0),X=0,P=e.width,Y=e.height,G=1,k=null,M=null,R=new ae(0,0,P,Y),D=new ae(0,0,P,Y),V=!1,N=new Qs,q=!1,Q=!1,at=new le,gt=new le,vt=new et,O=new ae,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function pt(){return C===null?G:1}let W=n;function At(L,nt){return e.getContext(L,nt)}try{let L={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",wt,!1),W===null){let nt="webgl2";if(W=At(nt,L),W===null)throw At(nt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let H,tt,j,ht,dt,U,A,J,lt,ft,ct,It,St,Rt,ee,_t,Mt,Ot,zt,Pt,Qt,Ht,jt,$;function bt(){H=new Dm(W),H.init(),Ht=new h1(W,H),tt=new Em(W,H,t,Ht),j=new a1(W,H),tt.reverseDepthBuffer&&f&&j.buffers.depth.setReversed(!0),ht=new Nm(W),dt=new Z0,U=new l1(W,H,j,dt,tt,Ht,ht),A=new Cm(_),J=new Pm(_),lt=new Hu(W),jt=new wm(W,lt),ft=new Lm(W,lt,ht,jt),ct=new Om(W,ft,lt,ht),zt=new Fm(W,tt,U),_t=new Am(dt),It=new Y0(_,A,J,H,tt,jt,_t),St=new m1(_,dt),Rt=new $0,ee=new n1(H),Ot=new Sm(_,A,J,j,ct,d,l),Mt=new r1(_,ct,tt),$=new g1(W,ht,tt,j),Pt=new Tm(W,H,ht),Qt=new Um(W,H,ht),ht.programs=It.programs,_.capabilities=tt,_.extensions=H,_.properties=dt,_.renderLists=Rt,_.shadowMap=Mt,_.state=j,_.info=ht}bt();let ut=new fc(_,W);this.xr=ut,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let L=H.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=H.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(L){L!==void 0&&(G=L,this.setSize(P,Y,!1))},this.getSize=function(L){return L.set(P,Y)},this.setSize=function(L,nt,st=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=L,Y=nt,e.width=Math.floor(L*G),e.height=Math.floor(nt*G),st===!0&&(e.style.width=L+"px",e.style.height=nt+"px"),this.setViewport(0,0,L,nt)},this.getDrawingBufferSize=function(L){return L.set(P*G,Y*G).floor()},this.setDrawingBufferSize=function(L,nt,st){P=L,Y=nt,G=st,e.width=Math.floor(L*st),e.height=Math.floor(nt*st),this.setViewport(0,0,L,nt)},this.getCurrentViewport=function(L){return L.copy(I)},this.getViewport=function(L){return L.copy(R)},this.setViewport=function(L,nt,st,rt){L.isVector4?R.set(L.x,L.y,L.z,L.w):R.set(L,nt,st,rt),j.viewport(I.copy(R).multiplyScalar(G).round())},this.getScissor=function(L){return L.copy(D)},this.setScissor=function(L,nt,st,rt){L.isVector4?D.set(L.x,L.y,L.z,L.w):D.set(L,nt,st,rt),j.scissor(B.copy(D).multiplyScalar(G).round())},this.getScissorTest=function(){return V},this.setScissorTest=function(L){j.setScissorTest(V=L)},this.setOpaqueSort=function(L){k=L},this.setTransparentSort=function(L){M=L},this.getClearColor=function(L){return L.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(L=!0,nt=!0,st=!0){let rt=0;if(L){let it=!1;if(C!==null){let yt=C.texture.format;it=yt===Nc||yt===Uc||yt===Lc}if(it){let yt=C.texture.type,Ct=yt===ni||yt===ii||yt===js||yt===gs||yt===Ic||yt===Pc,Dt=Ot.getClearColor(),Lt=Ot.getClearAlpha(),Gt=Dt.r,Yt=Dt.g,Ut=Dt.b;Ct?(g[0]=Gt,g[1]=Yt,g[2]=Ut,g[3]=Lt,W.clearBufferuiv(W.COLOR,0,g)):(x[0]=Gt,x[1]=Yt,x[2]=Ut,x[3]=Lt,W.clearBufferiv(W.COLOR,0,x))}else rt|=W.COLOR_BUFFER_BIT}nt&&(rt|=W.DEPTH_BUFFER_BIT),st&&(rt|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(rt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Rt.dispose(),ee.dispose(),dt.dispose(),A.dispose(),J.dispose(),ct.dispose(),jt.dispose(),$.dispose(),It.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",nl),ut.removeEventListener("sessionend",il),Ei.stop()};function mt(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;let L=ht.autoReset,nt=Mt.enabled,st=Mt.autoUpdate,rt=Mt.needsUpdate,it=Mt.type;bt(),ht.autoReset=L,Mt.enabled=nt,Mt.autoUpdate=st,Mt.needsUpdate=rt,Mt.type=it}function wt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Vt(L){let nt=L.target;nt.removeEventListener("dispose",Vt),he(nt)}function he(L){qt(L),dt.remove(L)}function qt(L){let nt=dt.get(L).programs;nt!==void 0&&(nt.forEach(function(st){It.releaseProgram(st)}),L.isShaderMaterial&&It.releaseShaderCache(L))}this.renderBufferDirect=function(L,nt,st,rt,it,yt){nt===null&&(nt=Z);let Ct=it.isMesh&&it.matrixWorld.determinant()<0,Dt=Rf(L,nt,st,rt,it);j.setMaterial(rt,Ct);let Lt=st.index,Gt=1;if(rt.wireframe===!0){if(Lt=ft.getWireframeAttribute(st),Lt===void 0)return;Gt=2}let Yt=st.drawRange,Ut=st.attributes.position,ie=Yt.start*Gt,fe=(Yt.start+Yt.count)*Gt;yt!==null&&(ie=Math.max(ie,yt.start*Gt),fe=Math.min(fe,(yt.start+yt.count)*Gt)),Lt!==null?(ie=Math.max(ie,0),fe=Math.min(fe,Lt.count)):Ut!=null&&(ie=Math.max(ie,0),fe=Math.min(fe,Ut.count));let de=fe-ie;if(de<0||de===1/0)return;jt.setup(it,rt,Dt,st,Lt);let Qe,se=Pt;if(Lt!==null&&(Qe=lt.get(Lt),se=Qt,se.setIndex(Qe)),it.isMesh)rt.wireframe===!0?(j.setLineWidth(rt.wireframeLinewidth*pt()),se.setMode(W.LINES)):se.setMode(W.TRIANGLES);else if(it.isLine){let Nt=rt.linewidth;Nt===void 0&&(Nt=1),j.setLineWidth(Nt*pt()),it.isLineSegments?se.setMode(W.LINES):it.isLineLoop?se.setMode(W.LINE_LOOP):se.setMode(W.LINE_STRIP)}else it.isPoints?se.setMode(W.POINTS):it.isSprite&&se.setMode(W.TRIANGLES);if(it.isBatchedMesh)if(it._multiDrawInstances!==null)se.renderMultiDrawInstances(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount,it._multiDrawInstances);else if(H.get("WEBGL_multi_draw"))se.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{let Nt=it._multiDrawStarts,Xn=it._multiDrawCounts,re=it._multiDrawCount,wn=Lt?lt.get(Lt).bytesPerElement:1,qi=dt.get(rt).currentProgram.getUniforms();for(let on=0;on<re;on++)qi.setValue(W,"_gl_DrawID",on),se.render(Nt[on]/wn,Xn[on])}else if(it.isInstancedMesh)se.renderInstances(ie,de,it.count);else if(st.isInstancedBufferGeometry){let Nt=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Xn=Math.min(st.instanceCount,Nt);se.renderInstances(ie,de,Xn)}else se.render(ie,de)};function Ft(L,nt,st){L.transparent===!0&&L.side===Cn&&L.forceSinglePass===!1?(L.side=qe,L.needsUpdate=!0,dr(L,nt,st),L.side=bi,L.needsUpdate=!0,dr(L,nt,st),L.side=Cn):dr(L,nt,st)}this.compile=function(L,nt,st=null){st===null&&(st=L),p=ee.get(st),p.init(nt),y.push(p),st.traverseVisible(function(it){it.isLight&&it.layers.test(nt.layers)&&(p.pushLight(it),it.castShadow&&p.pushShadow(it))}),L!==st&&L.traverseVisible(function(it){it.isLight&&it.layers.test(nt.layers)&&(p.pushLight(it),it.castShadow&&p.pushShadow(it))}),p.setupLights();let rt=new Set;return L.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;let yt=it.material;if(yt)if(Array.isArray(yt))for(let Ct=0;Ct<yt.length;Ct++){let Dt=yt[Ct];Ft(Dt,st,it),rt.add(Dt)}else Ft(yt,st,it),rt.add(yt)}),y.pop(),p=null,rt},this.compileAsync=function(L,nt,st=null){let rt=this.compile(L,nt,st);return new Promise(it=>{function yt(){if(rt.forEach(function(Ct){dt.get(Ct).currentProgram.isReady()&&rt.delete(Ct)}),rt.size===0){it(L);return}setTimeout(yt,10)}H.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let xe=null;function Wn(L){xe&&xe(L)}function nl(){Ei.stop()}function il(){Ei.start()}let Ei=new Fh;Ei.setAnimationLoop(Wn),typeof self<"u"&&Ei.setContext(self),this.setAnimationLoop=function(L){xe=L,ut.setAnimationLoop(L),L===null?Ei.stop():Ei.start()},ut.addEventListener("sessionstart",nl),ut.addEventListener("sessionend",il),this.render=function(L,nt){if(nt!==void 0&&nt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),nt.parent===null&&nt.matrixWorldAutoUpdate===!0&&nt.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(nt),nt=ut.getCamera()),L.isScene===!0&&L.onBeforeRender(_,L,nt,C),p=ee.get(L,y.length),p.init(nt),y.push(p),gt.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),N.setFromProjectionMatrix(gt),Q=this.localClippingEnabled,q=_t.init(this.clippingPlanes,Q),m=Rt.get(L,v.length),m.init(),v.push(m),ut.enabled===!0&&ut.isPresenting===!0){let yt=_.xr.getDepthSensingMesh();yt!==null&&Io(yt,nt,-1/0,_.sortObjects)}Io(L,nt,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(k,M),K=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,K&&Ot.addToRenderList(m,L),this.info.render.frame++,q===!0&&_t.beginShadows();let st=p.state.shadowsArray;Mt.render(st,L,nt),q===!0&&_t.endShadows(),this.info.autoReset===!0&&this.info.reset();let rt=m.opaque,it=m.transmissive;if(p.setupLights(),nt.isArrayCamera){let yt=nt.cameras;if(it.length>0)for(let Ct=0,Dt=yt.length;Ct<Dt;Ct++){let Lt=yt[Ct];rl(rt,it,L,Lt)}K&&Ot.render(L);for(let Ct=0,Dt=yt.length;Ct<Dt;Ct++){let Lt=yt[Ct];sl(m,L,Lt,Lt.viewport)}}else it.length>0&&rl(rt,it,L,nt),K&&Ot.render(L),sl(m,L,nt);C!==null&&(U.updateMultisampleRenderTarget(C),U.updateRenderTargetMipmap(C)),L.isScene===!0&&L.onAfterRender(_,L,nt),jt.resetDefaultState(),T=-1,E=null,y.pop(),y.length>0?(p=y[y.length-1],q===!0&&_t.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function Io(L,nt,st,rt){if(L.visible===!1)return;if(L.layers.test(nt.layers)){if(L.isGroup)st=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(nt);else if(L.isLight)p.pushLight(L),L.castShadow&&p.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||N.intersectsSprite(L)){rt&&O.setFromMatrixPosition(L.matrixWorld).applyMatrix4(gt);let Ct=ct.update(L),Dt=L.material;Dt.visible&&m.push(L,Ct,Dt,st,O.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||N.intersectsObject(L))){let Ct=ct.update(L),Dt=L.material;if(rt&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),O.copy(L.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),O.copy(Ct.boundingSphere.center)),O.applyMatrix4(L.matrixWorld).applyMatrix4(gt)),Array.isArray(Dt)){let Lt=Ct.groups;for(let Gt=0,Yt=Lt.length;Gt<Yt;Gt++){let Ut=Lt[Gt],ie=Dt[Ut.materialIndex];ie&&ie.visible&&m.push(L,Ct,ie,st,O.z,Ut)}}else Dt.visible&&m.push(L,Ct,Dt,st,O.z,null)}}let yt=L.children;for(let Ct=0,Dt=yt.length;Ct<Dt;Ct++)Io(yt[Ct],nt,st,rt)}function sl(L,nt,st,rt){let it=L.opaque,yt=L.transmissive,Ct=L.transparent;p.setupLightsView(st),q===!0&&_t.setGlobalState(_.clippingPlanes,st),rt&&j.viewport(I.copy(rt)),it.length>0&&ur(it,nt,st),yt.length>0&&ur(yt,nt,st),Ct.length>0&&ur(Ct,nt,st),j.buffers.depth.setTest(!0),j.buffers.depth.setMask(!0),j.buffers.color.setMask(!0),j.setPolygonOffset(!1)}function rl(L,nt,st,rt){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[rt.id]===void 0&&(p.state.transmissionRenderTarget[rt.id]=new In(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")||H.has("EXT_color_buffer_float")?sr:ni,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let yt=p.state.transmissionRenderTarget[rt.id],Ct=rt.viewport||I;yt.setSize(Ct.z,Ct.w);let Dt=_.getRenderTarget();_.setRenderTarget(yt),_.getClearColor(F),X=_.getClearAlpha(),X<1&&_.setClearColor(16777215,.5),_.clear(),K&&Ot.render(st);let Lt=_.toneMapping;_.toneMapping=yi;let Gt=rt.viewport;if(rt.viewport!==void 0&&(rt.viewport=void 0),p.setupLightsView(rt),q===!0&&_t.setGlobalState(_.clippingPlanes,rt),ur(L,st,rt),U.updateMultisampleRenderTarget(yt),U.updateRenderTargetMipmap(yt),H.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ut=0,ie=nt.length;Ut<ie;Ut++){let fe=nt[Ut],de=fe.object,Qe=fe.geometry,se=fe.material,Nt=fe.group;if(se.side===Cn&&de.layers.test(rt.layers)){let Xn=se.side;se.side=qe,se.needsUpdate=!0,ol(de,st,rt,Qe,se,Nt),se.side=Xn,se.needsUpdate=!0,Yt=!0}}Yt===!0&&(U.updateMultisampleRenderTarget(yt),U.updateRenderTargetMipmap(yt))}_.setRenderTarget(Dt),_.setClearColor(F,X),Gt!==void 0&&(rt.viewport=Gt),_.toneMapping=Lt}function ur(L,nt,st){let rt=nt.isScene===!0?nt.overrideMaterial:null;for(let it=0,yt=L.length;it<yt;it++){let Ct=L[it],Dt=Ct.object,Lt=Ct.geometry,Gt=rt===null?Ct.material:rt,Yt=Ct.group;Dt.layers.test(st.layers)&&ol(Dt,nt,st,Lt,Gt,Yt)}}function ol(L,nt,st,rt,it,yt){L.onBeforeRender(_,nt,st,rt,it,yt),L.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),it.onBeforeRender(_,nt,st,rt,L,yt),it.transparent===!0&&it.side===Cn&&it.forceSinglePass===!1?(it.side=qe,it.needsUpdate=!0,_.renderBufferDirect(st,nt,rt,it,L,yt),it.side=bi,it.needsUpdate=!0,_.renderBufferDirect(st,nt,rt,it,L,yt),it.side=Cn):_.renderBufferDirect(st,nt,rt,it,L,yt),L.onAfterRender(_,nt,st,rt,it,yt)}function dr(L,nt,st){nt.isScene!==!0&&(nt=Z);let rt=dt.get(L),it=p.state.lights,yt=p.state.shadowsArray,Ct=it.state.version,Dt=It.getParameters(L,it.state,yt,nt,st),Lt=It.getProgramCacheKey(Dt),Gt=rt.programs;rt.environment=L.isMeshStandardMaterial?nt.environment:null,rt.fog=nt.fog,rt.envMap=(L.isMeshStandardMaterial?J:A).get(L.envMap||rt.environment),rt.envMapRotation=rt.environment!==null&&L.envMap===null?nt.environmentRotation:L.envMapRotation,Gt===void 0&&(L.addEventListener("dispose",Vt),Gt=new Map,rt.programs=Gt);let Yt=Gt.get(Lt);if(Yt!==void 0){if(rt.currentProgram===Yt&&rt.lightsStateVersion===Ct)return cl(L,Dt),Yt}else Dt.uniforms=It.getUniforms(L),L.onBeforeCompile(Dt,_),Yt=It.acquireProgram(Dt,Lt),Gt.set(Lt,Yt),rt.uniforms=Dt.uniforms;let Ut=rt.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Ut.clippingPlanes=_t.uniform),cl(L,Dt),rt.needsLights=Pf(L),rt.lightsStateVersion=Ct,rt.needsLights&&(Ut.ambientLightColor.value=it.state.ambient,Ut.lightProbe.value=it.state.probe,Ut.directionalLights.value=it.state.directional,Ut.directionalLightShadows.value=it.state.directionalShadow,Ut.spotLights.value=it.state.spot,Ut.spotLightShadows.value=it.state.spotShadow,Ut.rectAreaLights.value=it.state.rectArea,Ut.ltc_1.value=it.state.rectAreaLTC1,Ut.ltc_2.value=it.state.rectAreaLTC2,Ut.pointLights.value=it.state.point,Ut.pointLightShadows.value=it.state.pointShadow,Ut.hemisphereLights.value=it.state.hemi,Ut.directionalShadowMap.value=it.state.directionalShadowMap,Ut.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ut.spotShadowMap.value=it.state.spotShadowMap,Ut.spotLightMatrix.value=it.state.spotLightMatrix,Ut.spotLightMap.value=it.state.spotLightMap,Ut.pointShadowMap.value=it.state.pointShadowMap,Ut.pointShadowMatrix.value=it.state.pointShadowMatrix),rt.currentProgram=Yt,rt.uniformsList=null,Yt}function al(L){if(L.uniformsList===null){let nt=L.currentProgram.getUniforms();L.uniformsList=us.seqWithValue(nt.seq,L.uniforms)}return L.uniformsList}function cl(L,nt){let st=dt.get(L);st.outputColorSpace=nt.outputColorSpace,st.batching=nt.batching,st.batchingColor=nt.batchingColor,st.instancing=nt.instancing,st.instancingColor=nt.instancingColor,st.instancingMorph=nt.instancingMorph,st.skinning=nt.skinning,st.morphTargets=nt.morphTargets,st.morphNormals=nt.morphNormals,st.morphColors=nt.morphColors,st.morphTargetsCount=nt.morphTargetsCount,st.numClippingPlanes=nt.numClippingPlanes,st.numIntersection=nt.numClipIntersection,st.vertexAlphas=nt.vertexAlphas,st.vertexTangents=nt.vertexTangents,st.toneMapping=nt.toneMapping}function Rf(L,nt,st,rt,it){nt.isScene!==!0&&(nt=Z),U.resetTextureUnits();let yt=nt.fog,Ct=rt.isMeshStandardMaterial?nt.environment:null,Dt=C===null?_.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:As,Lt=(rt.isMeshStandardMaterial?J:A).get(rt.envMap||Ct),Gt=rt.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,Yt=!!st.attributes.tangent&&(!!rt.normalMap||rt.anisotropy>0),Ut=!!st.morphAttributes.position,ie=!!st.morphAttributes.normal,fe=!!st.morphAttributes.color,de=yi;rt.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(de=_.toneMapping);let Qe=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,se=Qe!==void 0?Qe.length:0,Nt=dt.get(rt),Xn=p.state.lights;if(q===!0&&(Q===!0||L!==E)){let dn=L===E&&rt.id===T;_t.setState(rt,L,dn)}let re=!1;rt.version===Nt.__version?(Nt.needsLights&&Nt.lightsStateVersion!==Xn.state.version||Nt.outputColorSpace!==Dt||it.isBatchedMesh&&Nt.batching===!1||!it.isBatchedMesh&&Nt.batching===!0||it.isBatchedMesh&&Nt.batchingColor===!0&&it.colorTexture===null||it.isBatchedMesh&&Nt.batchingColor===!1&&it.colorTexture!==null||it.isInstancedMesh&&Nt.instancing===!1||!it.isInstancedMesh&&Nt.instancing===!0||it.isSkinnedMesh&&Nt.skinning===!1||!it.isSkinnedMesh&&Nt.skinning===!0||it.isInstancedMesh&&Nt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Nt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Nt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Nt.instancingMorph===!1&&it.morphTexture!==null||Nt.envMap!==Lt||rt.fog===!0&&Nt.fog!==yt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==_t.numPlanes||Nt.numIntersection!==_t.numIntersection)||Nt.vertexAlphas!==Gt||Nt.vertexTangents!==Yt||Nt.morphTargets!==Ut||Nt.morphNormals!==ie||Nt.morphColors!==fe||Nt.toneMapping!==de||Nt.morphTargetsCount!==se)&&(re=!0):(re=!0,Nt.__version=rt.version);let wn=Nt.currentProgram;re===!0&&(wn=dr(rt,nt,it));let qi=!1,on=!1,Os=!1,pe=wn.getUniforms(),Un=Nt.uniforms;if(j.useProgram(wn.program)&&(qi=!0,on=!0,Os=!0),rt.id!==T&&(T=rt.id,on=!0),qi||E!==L){j.buffers.depth.getReversed()?(at.copy(L.projectionMatrix),Mu(at),Su(at),pe.setValue(W,"projectionMatrix",at)):pe.setValue(W,"projectionMatrix",L.projectionMatrix),pe.setValue(W,"viewMatrix",L.matrixWorldInverse);let hi=pe.map.cameraPosition;hi!==void 0&&hi.setValue(W,vt.setFromMatrixPosition(L.matrixWorld)),tt.logarithmicDepthBuffer&&pe.setValue(W,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(rt.isMeshPhongMaterial||rt.isMeshToonMaterial||rt.isMeshLambertMaterial||rt.isMeshBasicMaterial||rt.isMeshStandardMaterial||rt.isShaderMaterial)&&pe.setValue(W,"isOrthographic",L.isOrthographicCamera===!0),E!==L&&(E=L,on=!0,Os=!0)}if(it.isSkinnedMesh){pe.setOptional(W,it,"bindMatrix"),pe.setOptional(W,it,"bindMatrixInverse");let dn=it.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),pe.setValue(W,"boneTexture",dn.boneTexture,U))}it.isBatchedMesh&&(pe.setOptional(W,it,"batchingTexture"),pe.setValue(W,"batchingTexture",it._matricesTexture,U),pe.setOptional(W,it,"batchingIdTexture"),pe.setValue(W,"batchingIdTexture",it._indirectTexture,U),pe.setOptional(W,it,"batchingColorTexture"),it._colorsTexture!==null&&pe.setValue(W,"batchingColorTexture",it._colorsTexture,U));let zs=st.morphAttributes;if((zs.position!==void 0||zs.normal!==void 0||zs.color!==void 0)&&zt.update(it,st,wn),(on||Nt.receiveShadow!==it.receiveShadow)&&(Nt.receiveShadow=it.receiveShadow,pe.setValue(W,"receiveShadow",it.receiveShadow)),rt.isMeshGouraudMaterial&&rt.envMap!==null&&(Un.envMap.value=Lt,Un.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),rt.isMeshStandardMaterial&&rt.envMap===null&&nt.environment!==null&&(Un.envMapIntensity.value=nt.environmentIntensity),on&&(pe.setValue(W,"toneMappingExposure",_.toneMappingExposure),Nt.needsLights&&If(Un,Os),yt&&rt.fog===!0&&St.refreshFogUniforms(Un,yt),St.refreshMaterialUniforms(Un,rt,G,Y,p.state.transmissionRenderTarget[L.id]),us.upload(W,al(Nt),Un,U)),rt.isShaderMaterial&&rt.uniformsNeedUpdate===!0&&(us.upload(W,al(Nt),Un,U),rt.uniformsNeedUpdate=!1),rt.isSpriteMaterial&&pe.setValue(W,"center",it.center),pe.setValue(W,"modelViewMatrix",it.modelViewMatrix),pe.setValue(W,"normalMatrix",it.normalMatrix),pe.setValue(W,"modelMatrix",it.matrixWorld),rt.isShaderMaterial||rt.isRawShaderMaterial){let dn=rt.uniformsGroups;for(let hi=0,fi=dn.length;hi<fi;hi++){let ll=dn[hi];$.update(ll,wn),$.bind(ll,wn)}}return wn}function If(L,nt){L.ambientLightColor.needsUpdate=nt,L.lightProbe.needsUpdate=nt,L.directionalLights.needsUpdate=nt,L.directionalLightShadows.needsUpdate=nt,L.pointLights.needsUpdate=nt,L.pointLightShadows.needsUpdate=nt,L.spotLights.needsUpdate=nt,L.spotLightShadows.needsUpdate=nt,L.rectAreaLights.needsUpdate=nt,L.hemisphereLights.needsUpdate=nt}function Pf(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(L,nt,st){dt.get(L.texture).__webglTexture=nt,dt.get(L.depthTexture).__webglTexture=st;let rt=dt.get(L);rt.__hasExternalTextures=!0,rt.__autoAllocateDepthBuffer=st===void 0,rt.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),rt.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,nt){let st=dt.get(L);st.__webglFramebuffer=nt,st.__useDefaultFramebuffer=nt===void 0},this.setRenderTarget=function(L,nt=0,st=0){C=L,b=nt,w=st;let rt=!0,it=null,yt=!1,Ct=!1;if(L){let Lt=dt.get(L);if(Lt.__useDefaultFramebuffer!==void 0)j.bindFramebuffer(W.FRAMEBUFFER,null),rt=!1;else if(Lt.__webglFramebuffer===void 0)U.setupRenderTarget(L);else if(Lt.__hasExternalTextures)U.rebindTextures(L,dt.get(L.texture).__webglTexture,dt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Ut=L.depthTexture;if(Lt.__boundDepthTexture!==Ut){if(Ut!==null&&dt.has(Ut)&&(L.width!==Ut.image.width||L.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(L)}}let Gt=L.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(Ct=!0);let Yt=dt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Yt[nt])?it=Yt[nt][st]:it=Yt[nt],yt=!0):L.samples>0&&U.useMultisampledRTT(L)===!1?it=dt.get(L).__webglMultisampledFramebuffer:Array.isArray(Yt)?it=Yt[st]:it=Yt,I.copy(L.viewport),B.copy(L.scissor),z=L.scissorTest}else I.copy(R).multiplyScalar(G).floor(),B.copy(D).multiplyScalar(G).floor(),z=V;if(j.bindFramebuffer(W.FRAMEBUFFER,it)&&rt&&j.drawBuffers(L,it),j.viewport(I),j.scissor(B),j.setScissorTest(z),yt){let Lt=dt.get(L.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+nt,Lt.__webglTexture,st)}else if(Ct){let Lt=dt.get(L.texture),Gt=nt||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,Lt.__webglTexture,st||0,Gt)}T=-1},this.readRenderTargetPixels=function(L,nt,st,rt,it,yt,Ct){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=dt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Dt){j.bindFramebuffer(W.FRAMEBUFFER,Dt);try{let Lt=L.texture,Gt=Lt.format,Yt=Lt.type;if(!tt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!tt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}nt>=0&&nt<=L.width-rt&&st>=0&&st<=L.height-it&&W.readPixels(nt,st,rt,it,Ht.convert(Gt),Ht.convert(Yt),yt)}finally{let Lt=C!==null?dt.get(C).__webglFramebuffer:null;j.bindFramebuffer(W.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(L,nt,st,rt,it,yt,Ct){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=dt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ct!==void 0&&(Dt=Dt[Ct]),Dt){let Lt=L.texture,Gt=Lt.format,Yt=Lt.type;if(!tt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!tt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(nt>=0&&nt<=L.width-rt&&st>=0&&st<=L.height-it){j.bindFramebuffer(W.FRAMEBUFFER,Dt);let Ut=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,Ut),W.bufferData(W.PIXEL_PACK_BUFFER,yt.byteLength,W.STREAM_READ),W.readPixels(nt,st,rt,it,Ht.convert(Gt),Ht.convert(Yt),0);let ie=C!==null?dt.get(C).__webglFramebuffer:null;j.bindFramebuffer(W.FRAMEBUFFER,ie);let fe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await bu(W,fe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,Ut),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,yt),W.deleteBuffer(Ut),W.deleteSync(fe),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,nt=null,st=0){L.isTexture!==!0&&(Zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),nt=arguments[0]||null,L=arguments[1]);let rt=Math.pow(2,-st),it=Math.floor(L.image.width*rt),yt=Math.floor(L.image.height*rt),Ct=nt!==null?nt.x:0,Dt=nt!==null?nt.y:0;U.setTexture2D(L,0),W.copyTexSubImage2D(W.TEXTURE_2D,st,0,0,Ct,Dt,it,yt),j.unbindTexture()},this.copyTextureToTexture=function(L,nt,st=null,rt=null,it=0){L.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture function signature has changed."),rt=arguments[0]||null,L=arguments[1],nt=arguments[2],it=arguments[3]||0,st=null);let yt,Ct,Dt,Lt,Gt,Yt,Ut,ie,fe,de=L.isCompressedTexture?L.mipmaps[it]:L.image;st!==null?(yt=st.max.x-st.min.x,Ct=st.max.y-st.min.y,Dt=st.isBox3?st.max.z-st.min.z:1,Lt=st.min.x,Gt=st.min.y,Yt=st.isBox3?st.min.z:0):(yt=de.width,Ct=de.height,Dt=de.depth||1,Lt=0,Gt=0,Yt=0),rt!==null?(Ut=rt.x,ie=rt.y,fe=rt.z):(Ut=0,ie=0,fe=0);let Qe=Ht.convert(nt.format),se=Ht.convert(nt.type),Nt;nt.isData3DTexture?(U.setTexture3D(nt,0),Nt=W.TEXTURE_3D):nt.isDataArrayTexture||nt.isCompressedArrayTexture?(U.setTexture2DArray(nt,0),Nt=W.TEXTURE_2D_ARRAY):(U.setTexture2D(nt,0),Nt=W.TEXTURE_2D),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,nt.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,nt.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,nt.unpackAlignment);let Xn=W.getParameter(W.UNPACK_ROW_LENGTH),re=W.getParameter(W.UNPACK_IMAGE_HEIGHT),wn=W.getParameter(W.UNPACK_SKIP_PIXELS),qi=W.getParameter(W.UNPACK_SKIP_ROWS),on=W.getParameter(W.UNPACK_SKIP_IMAGES);W.pixelStorei(W.UNPACK_ROW_LENGTH,de.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,de.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,Lt),W.pixelStorei(W.UNPACK_SKIP_ROWS,Gt),W.pixelStorei(W.UNPACK_SKIP_IMAGES,Yt);let Os=L.isDataArrayTexture||L.isData3DTexture,pe=nt.isDataArrayTexture||nt.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){let Un=dt.get(L),zs=dt.get(nt),dn=dt.get(Un.__renderTarget),hi=dt.get(zs.__renderTarget);j.bindFramebuffer(W.READ_FRAMEBUFFER,dn.__webglFramebuffer),j.bindFramebuffer(W.DRAW_FRAMEBUFFER,hi.__webglFramebuffer);for(let fi=0;fi<Dt;fi++)Os&&W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,dt.get(L).__webglTexture,it,Yt+fi),L.isDepthTexture?(pe&&W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,dt.get(nt).__webglTexture,it,fe+fi),W.blitFramebuffer(Lt,Gt,yt,Ct,Ut,ie,yt,Ct,W.DEPTH_BUFFER_BIT,W.NEAREST)):pe?W.copyTexSubImage3D(Nt,it,Ut,ie,fe+fi,Lt,Gt,yt,Ct):W.copyTexSubImage2D(Nt,it,Ut,ie,fe+fi,Lt,Gt,yt,Ct);j.bindFramebuffer(W.READ_FRAMEBUFFER,null),j.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else pe?L.isDataTexture||L.isData3DTexture?W.texSubImage3D(Nt,it,Ut,ie,fe,yt,Ct,Dt,Qe,se,de.data):nt.isCompressedArrayTexture?W.compressedTexSubImage3D(Nt,it,Ut,ie,fe,yt,Ct,Dt,Qe,de.data):W.texSubImage3D(Nt,it,Ut,ie,fe,yt,Ct,Dt,Qe,se,de):L.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,it,Ut,ie,yt,Ct,Qe,se,de.data):L.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,it,Ut,ie,de.width,de.height,Qe,de.data):W.texSubImage2D(W.TEXTURE_2D,it,Ut,ie,yt,Ct,Qe,se,de);W.pixelStorei(W.UNPACK_ROW_LENGTH,Xn),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,re),W.pixelStorei(W.UNPACK_SKIP_PIXELS,wn),W.pixelStorei(W.UNPACK_SKIP_ROWS,qi),W.pixelStorei(W.UNPACK_SKIP_IMAGES,on),it===0&&nt.generateMipmaps&&W.generateMipmap(Nt),j.unbindTexture()},this.copyTextureToTexture3D=function(L,nt,st=null,rt=null,it=0){return L.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),st=arguments[0]||null,rt=arguments[1]||null,L=arguments[2],nt=arguments[3],it=arguments[4]||0),Zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,nt,st,rt,it)},this.initRenderTarget=function(L){dt.get(L).__webglFramebuffer===void 0&&U.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?U.setTextureCube(L,0):L.isData3DTexture?U.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?U.setTexture2DArray(L,0):U.setTexture2D(L,0),j.unbindTexture()},this.resetState=function(){b=0,w=0,C=null,j.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}},ro=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var bs=class extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new On,this.environmentIntensity=1,this.environmentRotation=new On,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ms=class extends nn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=ln,h=ln,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ss=class extends Ye{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new le,hh=new le,Nr=[],fh=new si,x1=new le,Ws=new we,Xs=new ri,oo=class extends we{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ss(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,x1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),fh.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(fh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ri),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Xs.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Xs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ws.geometry=this.geometry,Ws.material=this.material,Ws.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xs.copy(this.boundingSphere),Xs.applyMatrix4(n),t.ray.intersectsSphere(Xs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),hh.multiplyMatrices(n,as),Ws.matrixWorld=hh,Ws.raycast(t,Nr);for(let a=0,o=Nr.length;a<o;a++){let l=Nr[a];l.instanceId=r,l.object=this,e.push(l)}Nr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ss(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ms(new Float32Array(s*this.count),s,this.count,Dc,Nn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var uc=class extends oi{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new kt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ao=new et,co=new et,uh=new le,qs=new Ks,Fr=new ri,aa=new et,dh=new et,dc=class extends Ae{constructor(t=new Ue,e=new uc){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ao.fromBufferAttribute(e,s-1),co.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ao.distanceTo(co);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(s),Fr.radius+=r,t.ray.intersectsSphere(Fr)===!1)return;uh.copy(s).invert(),qs.copy(t.ray).applyMatrix4(uh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=h.getX(x),v=h.getX(x+1),y=Or(this,t,qs,l,p,v);y&&e.push(y)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(d),p=Or(this,t,qs,l,x,m);p&&e.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let x=d,m=g-1;x<m;x+=c){let p=Or(this,t,qs,l,x,x+1);p&&e.push(p)}if(this.isLineLoop){let x=Or(this,t,qs,l,g-1,d);x&&e.push(x)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Or(i,t,e,n,s,r){let a=i.geometry.attributes.position;if(ao.fromBufferAttribute(a,s),co.fromBufferAttribute(a,r),e.distanceSqToSegment(ao,co,aa,dh)>n)return;aa.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(aa);if(!(l<t.near||l>t.far))return{distance:l,point:dh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var ph=new et,mh=new et,lo=class extends dc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)ph.fromBufferAttribute(e,s),mh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ph.distanceTo(mh);t.setAttribute("lineDistance",new ce(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ws=class extends oi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},gh=new le,pc=new Ks,zr=new ri,kr=new et,tr=class extends Ae{constructor(t=new Ue,e=new ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(s),zr.radius+=r,t.ray.intersectsSphere(zr)===!1)return;gh.copy(s).invert(),pc.copy(t.ray).applyMatrix4(gh);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,x=d;g<x;g++){let m=c.getX(g);kr.fromBufferAttribute(u,m),xh(kr,m,l,s,t,e,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,x=d;g<x;g++)kr.fromBufferAttribute(u,g),xh(kr,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function xh(i,t,e,n,s,r,a){let o=pc.distanceSqToPoint(i);if(o<e){let l=new et;pc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var wi=class extends nn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class i extends Ue{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,x=[],m=n/2,p=0;v(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new ce(u,3)),this.setAttribute("normal",new ce(f,3)),this.setAttribute("uv",new ce(d,2));function v(){let _=new et,S=new et,b=0,w=(e-t)/n;for(let C=0;C<=r;C++){let T=[],E=C/r,I=E*(e-t)+t;for(let B=0;B<=s;B++){let z=B/s,F=z*l+o,X=Math.sin(F),P=Math.cos(F);S.x=I*X,S.y=-E*n+m,S.z=I*P,u.push(S.x,S.y,S.z),_.set(X,w,P).normalize(),f.push(_.x,_.y,_.z),d.push(z,1-E),T.push(g++)}x.push(T)}for(let C=0;C<s;C++)for(let T=0;T<r;T++){let E=x[T][C],I=x[T+1][C],B=x[T+1][C+1],z=x[T][C+1];(t>0||T!==0)&&(h.push(E,I,z),b+=3),(e>0||T!==r-1)&&(h.push(I,B,z),b+=3)}c.addGroup(p,b,0),p+=b}function y(_){let S=g,b=new Jt,w=new et,C=0,T=_===!0?t:e,E=_===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*E,0),f.push(0,E,0),d.push(.5,.5),g++;let I=g;for(let B=0;B<=s;B++){let F=B/s*l+o,X=Math.cos(F),P=Math.sin(F);w.x=T*P,w.y=m*E,w.z=T*X,u.push(w.x,w.y,w.z),f.push(0,E,0),b.x=X*.5+.5,b.y=P*.5*E+.5,d.push(b.x,b.y),g++}for(let B=0;B<s;B++){let z=S+B,F=I+B;_===!0?h.push(F,F+1,z):h.push(F+1,F,z),C+=3}c.addGroup(p,C,_===!0?1:2),p+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},er=class i extends Ts{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mc=class i extends Ue{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new ce(r,3)),this.setAttribute("normal",new ce(r.slice(),3)),this.setAttribute("uv",new ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let y=new et,_=new et,S=new et;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],_),d(e[b+2],S),l(y,_,S,v)}function l(v,y,_,S){let b=S+1,w=[];for(let C=0;C<=b;C++){w[C]=[];let T=v.clone().lerp(_,C/b),E=y.clone().lerp(_,C/b),I=b-C;for(let B=0;B<=I;B++)B===0&&C===b?w[C][B]=T:w[C][B]=T.clone().lerp(E,B/I)}for(let C=0;C<b;C++)for(let T=0;T<2*(b-C)-1;T++){let E=Math.floor(T/2);T%2===0?(f(w[C][E+1]),f(w[C+1][E]),f(w[C][E])):(f(w[C][E+1]),f(w[C+1][E+1]),f(w[C+1][E]))}}function c(v){let y=new et;for(let _=0;_<r.length;_+=3)y.x=r[_+0],y.y=r[_+1],y.z=r[_+2],y.normalize().multiplyScalar(v),r[_+0]=y.x,r[_+1]=y.y,r[_+2]=y.z}function h(){let v=new et;for(let y=0;y<r.length;y+=3){v.x=r[y+0],v.y=r[y+1],v.z=r[y+2];let _=m(v)/2/Math.PI+.5,S=p(v)/Math.PI+.5;a.push(_,1-S)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let y=a[v+0],_=a[v+2],S=a[v+4],b=Math.max(y,_,S),w=Math.min(y,_,S);b>.9&&w<.1&&(y<.2&&(a[v+0]+=1),_<.2&&(a[v+2]+=1),S<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,y){let _=v*3;y.x=t[_+0],y.y=t[_+1],y.z=t[_+2]}function g(){let v=new et,y=new et,_=new et,S=new et,b=new Jt,w=new Jt,C=new Jt;for(let T=0,E=0;T<r.length;T+=9,E+=6){v.set(r[T+0],r[T+1],r[T+2]),y.set(r[T+3],r[T+4],r[T+5]),_.set(r[T+6],r[T+7],r[T+8]),b.set(a[E+0],a[E+1]),w.set(a[E+2],a[E+3]),C.set(a[E+4],a[E+5]),S.copy(v).add(y).add(_).divideScalar(3);let I=m(S);x(b,E+0,v,I),x(w,E+2,y,I),x(C,E+4,_,I)}}function x(v,y,_,S){S<0&&v.x===1&&(a[y]=v.x-1),_.x===0&&_.z===0&&(a[y]=S/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var nr=class i extends mc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ho=class i extends Ue{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new et,f=new et,d=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let v=[],y=p/n,_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let S=0;S<=e;S++){let b=S/e;u.x=-t*Math.cos(s+b*r)*Math.sin(a+y*o),u.y=t*Math.cos(a+y*o),u.z=t*Math.sin(s+b*r)*Math.sin(a+y*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(b+_,1-y),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){let y=h[p][v+1],_=h[p][v],S=h[p+1][v],b=h[p+1][v+1];(p!==0||a>0)&&d.push(y,_,b),(p!==n-1||l<Math.PI)&&d.push(_,S,b)}this.setIndex(d),this.setAttribute("position",new ce(g,3)),this.setAttribute("normal",new ce(x,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var fo=class extends oi{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new On,this.combine=Cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Br(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Es=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gc=class extends Es{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pl,endingEnd:pl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ml:r=t,o=2*e-n;break;case gl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ml:a=t,l=2*n-e;break;case gl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,p=-f*m+2*f*x-f*g,v=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,y=(-1-d)*m+(1.5+d)*x+.5*g,_=d*m-d*x;for(let S=0;S!==o;++S)r[S]=p*a[h+S]+v*a[c+S]+y*a[l+S]+_*a[u+S];return r}},xc=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},_c=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Br(e,this.TimeBufferType),this.values=Br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Br(t.times,Array),values:Br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new gc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case qr:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Do:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qr;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Do}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&_1(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Do,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Za;var Bi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="bool";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=qr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Pn{};vc.prototype.ValueTypeName="color";var yc=class extends Pn{};yc.prototype.ValueTypeName="number";var bc=class extends Es{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Fn.slerpFlat(r,0,a,c-o,a,c,l);return r}},uo=class extends Pn{InterpolantFactoryMethodLinear(t){return new bc(this.times,this.values,this.getValueSize(),t)}};uo.prototype.ValueTypeName="quaternion";uo.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends Pn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=qr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Pn{};Mc.prototype.ValueTypeName="vector";var Sc=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},v1=new Sc,wc=class{constructor(t){this.manager=t!==void 0?t:v1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ir=class extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},po=class extends ir{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ca=new le,_h=new et,vh=new et,mo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qs,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;_h.setFromMatrixPosition(t.matrixWorld),e.position.copy(_h),vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vh),e.updateMatrixWorld(),ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ca),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var yh=new le,Ys=new et,la=new et,Tc=class extends mo{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Jt(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new et(1,0,0),new et(-1,0,0),new et(0,0,1),new et(0,0,-1),new et(0,1,0),new et(0,-1,0)],this._cubeUps=[new et(0,1,0),new et(0,1,0),new et(0,1,0),new et(0,1,0),new et(0,0,1),new et(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ys.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ys),la.copy(n.position),la.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(la),n.updateMatrixWorld(),s.makeTranslation(-Ys.x,-Ys.y,-Ys.z),yh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yh)}},go=class extends ir{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ec=class extends mo{constructor(){super(new no(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xo=class extends ir{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new Ec}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Oc="\\[\\]\\.:\\/",y1=new RegExp("["+Oc+"]","g"),zc="[^"+Oc+"]",b1="[^"+Oc.replace("\\.","")+"]",M1=/((?:WC+[\/:])*)/.source.replace("WC",zc),S1=/(WCOD+)?/.source.replace("WCOD",b1),w1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zc),T1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zc),E1=new RegExp("^"+M1+S1+w1+T1+"$"),A1=["material","materials","bones","map"],Ac=class{constructor(t,e,n){let s=n||me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},me=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(y1,"")}static parseTrackName(t){let e=E1.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);A1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};me.Composite=Ac;me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};me.prototype.GetterByBindingType=[me.prototype._getValue_direct,me.prototype._getValue_array,me.prototype._getValue_arrayElement,me.prototype._getValue_toArray];me.prototype.SetterByBindingTypeAndVersioning=[[me.prototype._setValue_direct,me.prototype._setValue_direct_setNeedsUpdate,me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[me.prototype._setValue_array,me.prototype._setValue_array_setNeedsUpdate,me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[me.prototype._setValue_arrayElement,me.prototype._setValue_arrayElement_setNeedsUpdate,me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[me.prototype._setValue_fromArray,me.prototype._setValue_fromArray_setNeedsUpdate,me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tg=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Rs=[["Wilds",16777215,16777215,16777215,16777215,0,0,0,0,0,1],["Creepy",6779976,11253152,6453648,14148731,.24,0,0,0,22e-5,.91],["Haunted",4215922,7636889,2434885,8060908,.66,.2,0,0,94e-5,.67],["Horror",6493480,8725297,1510700,16730659,1,0,0,1,.00143,.49],["Fantasy",3781521,16770493,3771371,16771458,0,.49,.1,0,4e-5,1.05],["High fantasy",8557805,16772560,6312656,10289151,0,1,.08,0,14e-5,1.11],["Dark fantasy",6699914,9726366,2495304,14980607,.61,.93,0,.1,49e-5,.84],["Whimsical",16747195,16767157,4766959,16763459,0,.75,1,0,9e-5,1.32],["Celestial",2582438,8440543,1118280,9109487,.35,1,0,0,21e-5,.74]].map(([i,t,e,n,s,r,a,o,l,c,h])=>({name:i,stone:new kt(t),fog:new kt(e),sky:new kt(n),glow:new kt(s),dark:r,magic:a,play:o,red:l,mist:c,speed:h,power:Math.min(1,r+a)})),or=Rs[0],Hh=["104","405","210","540","012","074","620","746","081","502","018","041"],C1={0:"745",1:"405",5:"210",8:"540",9:"584",11:"012",13:"120",15:"458",16:"321",24:"218",25:"802",29:"102",32:"854",36:"621",39:"123",41:"362",42:"312",43:"321",45:"321",46:"412",49:"263",54:"048",60:"825",66:"462",73:"548",75:"754",76:"741",78:"628",90:"458",95:"740",99:"685",105:"548",107:"321",114:"857"},kc=new Map;function R1(i,t,e){if(e===0||i===t)return Rs[i];if(e===512)return Rs[t];let n=(i*10+t)*513+e;if(kc.has(n))return kc.get(n);let s=e/512,r=s*s*(3-2*s),a=Rs[i],o=Rs[t],l={name:r<.5?a.name:o.name};for(let c of["stone","fog","sky","glow"])l[c]=a[c].clone().lerp(o[c],r);for(let c of["dark","magic","play","red","mist","speed","power"])l[c]=a[c]+(o[c]-a[c])*r;return kc.set(n,l),l}function Gh(i){let t=i.sites.find(s=>s.kind==="town"),e=t?Math.atan2(t.z/i.h,t.x/i.w):i.id*2.4,n=C1[i.id]||Hh[(i.id*7+Math.floor(i.id/5))%Hh.length];return{u:Math.cos(e),v:Math.sin(e),order:n.split("").map(Number)}}function _n(i,t,e){if(!i?.culture)return or;let{u:n,v:s,order:r}=i.zones??=Gh(i),a=t/i.w,o=e/i.h,l=o*n-a*s,c=a*n+o*s+.105*Math.sin(7*l)+.055*Math.sin(13*l+3*a*o),h=Math.min(512,Math.round(Math.abs(c)*1100));return R1(r[1],r[c>0?0:2],h)}function Wh(i){if(!i.culture)return"";let{order:t}=i.zones??=Gh(i);return t.map(e=>Rs[e].name).join(" \xB7 ")}var I1={nile:"edbc71 834333 167d89 1e98b0 ffe087",sumer:"dc9b58 823e2c b76232 23698b fff0bc",hellas:"fff4d8 846045 ae4126 3069ab ffd77b",roma:"efa475 923824 b03c28 92232c ffe9b2",pueblo:"ce8054 693726 96492f 159398 ffe6a5",longhouse:"985630 5f3328 704027 c48145 edbf85",paraty:"fff4d3 145684 c75434 00998e ffd244",loft:"a54331 372e3a 53434b 28616d f5be68",ranch:"c64733 603624 758995 fbf1d5 ffc057",sahel:"bf673b 5c3623 a14b31 ffce83 f4a545",swahili:"fce8bd 683329 b6673b 207884 ffcf78",ger:"fff0d2 a84228 e3be92 2180a6 f44837",han:"fff2c8 9f231d 1c665a e5331f ffcb43",edo:"ffedcb 662b26 19384b de4024 ffcb56",rus:"994626 572824 267965 3b9fc7 ffd557",stone:"edce97 96694c bca077 2a8083 fff7cd",white:"fffbed c7bd9f daddd8 198b9c 496480",hale:"bc8144 673724 d69d45 397855 fde2a9",babel:"245fa3 1a375e 1888bc 00b6bf ffd14e",chola:"f4ba7d 9b5134 b65835 00a490 ffce54",guild:"e4c595 623124 4a5f80 a22e24 ffcd69",salon:"ffddaa 967965 364455 398b93 fffff0",colonial:"dba078 643e29 a34232 357569 fff4db",shelter:"98806c 4a312b 674c3b c57942 f2d18a",fjord:"99502e 4f291f 4a6233 b63320 ffc353",andean:"b29175 5f4645 d29643 b83823 ffd169",arctic:"c8e5f3 6385ab f2fcff 244f7f 96ccdd",oar:"c48c5d 663728 b36736 256a75 f6d581",wind:"e6ae72 894531 2c9b9e 195680 fdda83",khmer:"a0785c 584042 6d5548 71965a f5b356",malay:"be6f38 5c2e26 9c3723 25887b ffce66",tudor:"fff1cf 422321 9f3d31 227d7c ffb24c"};function zn(i){if(!i.paint){let t=I1[i.culture].split(" ").map(n=>"#"+n),e=(n,s)=>"#"+n.slice(1).match(/../g).map(r=>Math.max(0,Math.min(255,parseInt(r,16)+s)).toString(16).padStart(2,"0")).join("");t[0]=e(t[0],i.id*17%31-15),t[2]=e(t[2],i.id*23%39-19),i.paint=t}return i.paint}function sn(i,t,e,n,s,r,a,o,l=!1,c="house"){let h=t.culture,u=_n(t,e,s),[f,d,g,x,m]=zn(t).map((O,Z)=>{let K=new kt(O);return Z===4?K.lerp(u.glow,u.power*.88):K.lerp(u.stone,u.power*(Z===1?.14:.42)).multiplyScalar(1-u.dark*.68)}),p="#28253a",v=new kt("#ffb752").lerp(u.glow,u.power).multiplyScalar(1+u.power*.65),y=(...O)=>O.includes(h),{sin:_,cos:S,PI:b}=Math,w=S(r),C=_(r),T=t.wet||y("malay"),E=y("arctic","ger"),I=T?2.35:t.cold?.75:.28,B=(O,Z,K)=>[e+a*(O*w+K*C),n+a*(Z+I),s+a*(K*w-O*C)],z=(O,Z,K,pt,W,At,H,tt)=>i.part(O,Z,...B(K,pt,W),a*At,a*H,a*tt,r),F=(...O)=>z("box",...O),X=(O,Z,K,pt,W,At)=>z("cylinder",O,Z,K,pt,W,At,W),P=(O,Z,K,pt)=>i.bar(O,B(...Z),B(...K),a*pt),Y=(O,Z,K,pt)=>i.tri(B(...Z),B(...K),B(...pt),O),G=(O,Z,K,pt,W)=>{Y(O,Z,K,pt),Y(O,K,pt,W)},k=c==="shed"?1:h==="loft"?l?6:3+t.id%2:y("ger","hale","ranch","shelter","longhouse","arctic","fjord","oar","andean","pueblo","sahel")?1:l||y("white","salon","paraty","tudor","guild","colonial","swahili")?2:1,M=k*8+1,R=(O,Z,K)=>z("roof",K,0,O+Z*.32,0,Z*1.38,Z*.64,Z*1.32),D=(O,Z,K,pt=9,W=9)=>{for(let At of[-1,1])Y(f,[-7,O,7*At],[7,O,7*At],[0,O+Z,7*At]),G(K,[pt*At,O,-W],[pt*At,O,W],[0,O+Z,-W],[0,O+Z,W]),o&&P(d,[pt*At,O,W],[0,O+Z,W],.39);F(d,0,O+Z,0,.75,.75,W*2+.4)},V=u.dark,N=u.magic,q=u.play,Q=.5+.5*_(e*31+s*.37);if(o&&V>.08)for(let O of[-1,1]){let Z=6.6*O,K=Math.min(13,M),pt=y("longhouse","arctic","hale")?10.2:8.1,W=V*(4+Q*7);P(d,[Z,0,pt],[Z+O*V,K*.64,pt+.35],.36),P(d,[Z+O*V,K*.64,pt+.35],[Z-.9*O,K,pt],.32),P(d,[Z-.9*O,K,pt],[Z+2*O*V,K+W,pt+.6],.26),Y(d,[Z,K+W*.4,pt],[Z+O*V,K+W*.62,pt],[Z-O*3*V,K+W*1.13,pt]),V>.35&&(P(d,[Z,K,pt],[Z-O*1.8,K-2,pt+.43],.12),z("ball",v,Z-O*1.8,K-2.5,pt+.43,.52*V,1.14*V,.52*V))}if(o&&N>.07){let O=y("longhouse","arctic","hale")?10.45:8.35;for(let Z of[-1,1]){let K=6.4+N*(2+Q*4);P(m,[Z*3.5,.2,O],[Z*3.5,6.4,O],.18),P(m,[Z*3.5,6.4,O],[0,K,O],.19),q>.18&&z("ball",Z===1?v:x,Z*3.5,7,O,1.16*q,1.48*q,1.16*q)}z("ball",v,0,6.4+N*(2+Q*4),O,.85*N,1.65*N,.85*N)}if(T){F(d,0,-.32,0,16,.72,15);for(let O of[-6,0,6])for(let Z of[-6,6])F(d,O,-3,Z,1,6,1);if(o)for(let O=0;O<4;O++)F(d,0,-.55*O-.32,7.7+O*.78,4.6,.62,.95)}else F(t.cold?"#798da2":d,0,-1.6,0,15.2,3.35,14.2);if(h==="shelter"){for(let O of[-1,1])z("ball",f,5*O,3,0,4,7,8);z("ball",g,0,9,-1,11,5,10),F(p,0,4,-4,11,8,4),o&&(Y(x,[-6,0,7],[0,9,4],[1,0,8]),P(d,[6,0,8],[0,10,4],.43),P(d,[-6,0,8],[0,10,4],.43),z("cone",v,3,1.1,6,1.2,2.6,1.2));return}if(E){if(h==="ger"){X(f,0,3.6,0,8,7.2),z("cone",g,0,10,0,8.6,6.5,8.6),X(d,0,13,0,1.9,1.1);for(let O of[1,6.4,7.1])X(O===6.4?x:d,0,O,0,8.15,.45);if(o)for(let O=0;O<12;O++)P(d,[7.9*_(O*b/6),7,7.9*S(O*b/6)],[0,13,0],.1)}else{if(z("round",g,0,.25,0,9.3,10,9.3),o)for(let O=1;O<5;O++)X(f,0,O*1.75,0,9.15*Math.sqrt(1-(O*.17)**2),.31);F(f,0,2.3,7,6.4,4.6,6),z("round",g,0,4,7,3.35,2.1,3.6)}F(d,0,2.8,h==="ger"?8:10,4.6,5.8,.6),F(h==="ger"?m:p,0,2.4,h==="ger"?8.4:10.4,3.4,4.9,.4);return}if(h==="longhouse"){F(f,0,3,0,12,6,20);for(let O=0;O<8;O++){let Z=(K,pt)=>[6.3*S(K*b/8),6+6*_(K*b/8),pt];G(O%2?f:g,Z(O,-10),Z(O,10),Z(O+1,-10),Z(O+1,10));for(let K of[-1,1])Y(f,Z(O,K*10),Z(O+1,K*10),[0,6,K*10]);if(o)for(let K=-10;K<=10;K+=5)P(d,Z(O,K),Z(O+1,K),.18)}F(p,0,3,10,4,6,.5);return}if(h==="hale"){F("#494944",0,-.25,0,16,.84,15);for(let O of[-1,1])for(let Z of[-6,0,6])X(d,6*O,4,Z,.45,8);if(F(f,0,3,-6,13,6,1),D(6,10,g,10,10),o)for(let O=-9;O<=9;O+=2)for(let Z of[-1,1])P(m,[0,16,O],[Z*10,5.4,O],.16);return}F(f,0,M/2,0,15,M,14);let at=t.wet?10.3:9;if(o){F(d,0,.72,0,15.45,1.44,14.44),F(t.cold?"#dee9f5":m,0,1.46,0,15.66,.22,14.67),F(d,0,M-.33,0,15.93,.49,14.83);for(let O=0;O<k;O++){let Z=O*8+4;O&&F(d,0,Z-4,0,15.4,.55,14.4);for(let K of[-1,1]){let pt=y("loft","white")?4.35:y("sahel","pueblo","nile","andean","sumer","babel")?1.5:3.1;F(d,K*4.65,Z,7.11,pt+.6,4.45,.33),F(u.power>.35?v:t.dry?p:(O+t.id)%2?v:"#6fb5cf",K*4.65,Z,7.34,pt,3.9,.19);let W=(j,ht,dt)=>[K*j,Z+ht,dt],At=(j,ht,dt,U,A,J)=>G(J,W(j,U,ht),W(j,A,ht),W(j,U,dt),W(j,A,dt)),H=pt*.56;F(d,K*7.6,Z,0,.4,4.5,pt+.5);let tt=t.cold?"#b8dceb":t.dry?"#364461":"#517796";if(At(7.83,-H,H,-1.94,1.94,p),At(7.85,-H+.15,H-.15,-1.45,1.81,tt),Y(t.dry?"#825943":"#b4d9e2",W(7.88,1.8,-H+.16),W(7.88,.16,-H+.16),W(7.88,1.8,H-.16)),At(7.91,-.093,.093,-1.93,1.92,d),At(7.91,-H,H,.45,.66,d),pt>2&&(F(t.cold?"#f2f4ff":m,K*7.84,Z-2.15,0,1.21,.28,pt+1.31),F(d,K*7.81,Z+2.28,0,.96,.43,pt+1.1)),O===0&&!t.cold&&!t.dry&&y("edo","han","guild","tudor","paraty","salon","colonial","roma")){F(d,K*8,Z-2.51,0,1.26,.76,pt+.53);for(let j=0;j<6;j++){let ht=(j-2.5)*.56,dt=-1.97+_(e+j)*.24;Y(j%2?"#418457":"#65ad42",W(8.2,-2.12,ht-.42),W(8.2,-2.15,ht+.41),W(8.65,dt+.59,ht)),Y(j%3?"#ff6277":"#ffc358",W(8.73,dt,ht-.29),W(8.73,dt+.37,ht+.24),W(8.73,dt-.24,ht+.17))}}F(d,K*4,Z,-7.15,pt,4,.45),pt>2&&F(d,K*4.65,Z,7.5,.25,4,.2),y("tudor","guild","edo","han","loft","rus","colonial","salon")&&F(d,K*7.2,Z,7.12,.55,9,.62)}}F(d,0,3.1,7.12,4.7,6.4,.64),F(h==="swahili"?d:x,0,2.8,7.55,3.55,5.8,.28),(t.dry||t.wet)&&F(g,0,7.35,8.4,13,.45,3.3),t.cold&&(F(m,0,3,8.2,5,6.5,2.4),F(d,0,2.7,9.53,3.6,5.7,.3))}let gt=(O,Z=g,K=16)=>F(Z,0,O,0,K,.91,K-.5),vt=(O,Z,K)=>{for(let pt=0;pt<Z;pt++){let W=16-pt*12/Z;F(pt%2?K:f,0,O+2+pt*4,0,W,4,W),gt(O+4+pt*4,pt%2?m:d,W+.7)}};switch(h){case"nile":gt(M,x),gt(M+1,m,17);for(let O of[-1,1]){let Z=O*6;F(f,Z,M*.52,7.7,4,M+3,3),F(d,Z,M+2,7.7,4.5,.7,3.5),l&&(X(m,Z,M+6,7.7,.76,9),z("cone",m,Z,M+11,7.7,1,2,1))}F(x,0,7,8,9,1,1),z("ball",m,0,8,8,.95,.95,.5);break;case"sumer":if(vt(M,l?5:2,g),o)for(let O=-2;O<=2;O++)F(d,O*3,M-1,7.6,1,.9,1.45);break;case"babel":gt(M,m),gt(M-2,x),gt(1,m);for(let O=-3;O<=3;O++)F(O%2?g:x,O*2,M+1,6,1.3,2,2);for(let O of[-1,1]){F(g,O*6,M/2+2,7.7,3,M+5,3);for(let Z=3;Z<M+4;Z+=4)z("ball",m,O*6,Z,9.24,1,.72,.24)}l&&vt(M+2,3,x);break;case"hellas":case"roma":case"salon":gt(M,m,18);for(let O of[-7,-3,3,7])X(m,O,M/2,9,.53,M),F(m,O,M-.65,9,1.65,1,1.65),X(m,O,.5,9,.89,.85);if(F(m,0,M,8,18,1.4,5),h==="hellas")D(M+1,4.2,g,9.6,10.4),Y(m,[-9,M+1,10.3],[9,M+1,10.3],[0,M+5,10.3]),Y(x,[-6,M+1.55,10.4],[6,M+1.55,10.4],[0,M+4.3,10.4]);else if(h==="roma"){if(R(M+1,10,g),o)for(let O of[-5,0,5])z("round",d,O,M-2.6,7.8,2,2.35,.52),z("round",m,O,M-2.9,8,1.53,2,.55);l&&z("round","#28857e",0,M+5,0,6,8,6)}else{F(g,0,M+2,0,14,4,13),R(M+4,8,g);for(let O of[-4,0,4])F(m,O,M+2,6.7,2.3,3,1);l&&z("round",x,0,M+8,0,4,5,4)}break;case"pueblo":gt(M,f),F(f,-2,M+3,-2,10,7,10),F(d,-2,M+3,3.2,2.2,3.4,.3);for(let O=-3;O<=3;O++)X(g,O*2,M,7,.38,1.5);if(o){for(let O of[3,5])P(d,[O,0,10],[O,M+3,6.5],.23);for(let O=1;O<10;O++)F(d,4,O,10-O*.29,2.4,.25,.4)}break;case"sahel":gt(M,f);for(let O of[-6,-2.5,2.5,6]){F(g,O,M/2,7.3,1.2,M+3,1.8),z("cone",f,O,M+2,7.3,1.15,3,1.15);for(let Z=2;Z<M;Z+=3)F(d,O,Z,8.5,.48,.46,2.4)}l&&z("cliff",g,0,M+6,0,4,13,4);break;case"swahili":case"stone":case"wind":gt(M,f);for(let O of[-1,1])F(d,O*2.4,3.6,7.7,.7,7.3,.82);if(F(d,0,7.4,7.7,5.8,.8,.8),h==="swahili"){if(o)for(let O of[-1,1])for(let Z=1;Z<=5;Z++)z("ball",m,O*1.25,Z,7.88,.14,.14,.17);F(d,0,M,8,16,.8,4);for(let O=-7;O<=7;O++)F(d,O,M+1,9.8,.28,2,.31)}else if(h==="wind"){F(f,3,M+6,0,6,13,5);for(let O=-1;O<=1;O++)F(p,3+1.6*O,M+8,2.6,.98,6,.32);F(d,3,M+12,0,7,1,6),z("round",g,-3,M,0,4,4,4)}else if(z("round",g,0,M,0,7,4.3,6),o)for(let O=1;O<M;O+=1.4)F("#c5ab87",0,O,0,15.08,.14,14.05);break;case"white":for(let O=0;O<=k;O++)F(f,0,O*8+.3,1,16,1,18),z("cylinder",f,5,O*8+.3,7,3.1,1,3.1),O<k&&F("#274b61",0,O*8+5,7.6,14,1.9,.3);F(f,-3,M+1,0,6,3,9);break;case"loft":if(gt(M,d),gt(M+.8,g,17),o)for(let O=0;O<k;O++){F(d,0,O*8+1,8.4,6,.36,2);for(let Z of[-2.6,2.6])P(d,[Z,O*8+1,9],[Z,(O+1)*8+1,9],.17);P(d,[-2.6,O*8+1,9],[2.6,(O+1)*8+1,9],.25)}if(l||e%3>1){for(let O of[-1,1])for(let Z of[-1,1])F(d,2.5*O,M+3,2.5*Z,.6,6,.6);X("#995136",0,M+8,0,4,7);for(let O of[5,10])X(d,0,M+O,0,4.2,.44);z("cone",g,0,M+13,0,4.5,3,4.5)}else X(f,4,M+7,-4,1.4,16);break;case"han":case"edo":for(let O=0;O<(h==="han"?2:1)+(l?1:0);O++){let Z=M+O*5,K=at-O*1.4;O&&F(f,0,Z-2,0,1.46*K,5,1.4*K),F(d,0,Z,0,2*K,1,2*K),R(Z+.4,K,g);for(let pt of[-1,1])for(let W of[-1,1])Y(g,[pt*K,Z,W*4],[pt*4,Z,W*K],[pt*(K+1),Z+(h==="han"?4:2),W*(K+1)]),o&&F(x,pt*.8*K,Z-.65,W*.8*K,2,1.3,2)}if(o){for(let O of[-1,1])if(z("round",x,O*3,6.5,8.2,.72,1.23,.72),h==="edo")for(let Z=0;Z<5;Z++)F(d,O*(3.2+Z*.7),4,7.68,.16,5,.3)}break;case"chola":case"khmer":vt(M,l?5:2,h==="khmer"?g:x);for(let O=-2;O<=2;O++)O&&F(d,O*3.2,M/2,7.6,1,M,1.3),o&&z("ball",m,O*2,M+2,7.3,.95,1.21,.82);z("round",m,0,M+(l?21:9),0,2.45,2.6,2.45);break;case"ranch":case"colonial":case"paraty":D(M,h==="ranch"?4:6,g,9.5,at),F(g,0,7.5,8.7,17,.68,4.7);for(let O of[-7,-3,3,7])F(h==="paraty"?d:m,O,3.65,10.5,.54,7.4,.54);if(h==="ranch"){if(F(d,5,M+3,-3,2.2,9,2.2),o)for(let O=1;O<9;O++)F(m,0,O,-7.05,15,.12,.14)}else if(h==="paraty"){for(let O of[-1,1])for(let Z of[-1,1])F(x,4.65*O+Z*1.98,4,7.54,1.1,4.2,.48);gt(M,d)}else F(m,-5,M+3,-3,2.4,11,2.4);break;case"andean":D(M,9,g,9.3,at);for(let O=1;O<9;O+=1.8)F(d,0,O,0,15.2,.14,14.15);for(let O of[-1,1])P(d,[2.35*O,0,8.15],[1.58*O,6.6,8.15],.54);break;case"fjord":case"oar":case"malay":D(M,h==="oar"?5:10,g,10,10);for(let O of[-1,1])P(d,[O*9,M,10],[-O*2,M+(h==="oar"?7:13),10],.44),h==="fjord"&&z("cylinder",x,O*4,5,8,1.8,.6,1.8),h==="oar"&&P(m,[O*7,1,8],[O*4,M+4,9],.32),h==="malay"&&Y(x,[O*8,M,10],[0,M+10,10],[O*5,M+9,10]);break;case"rus":if(D(M,10,g),o)for(let O=1;O<M;O+=1.3)F(d,0,O,0,15.5,.38,14.2);l&&(X(m,0,M+10,0,3.4,8),z("round",x,0,M+15,0,5,5,5),z("cone",x,0,M+20,0,4,8,4),X(m,0,M+24,0,.26,5));break;case"tudor":case"guild":D(M,11,g);for(let O of[-1,1])P(d,[7*O,M,7.5],[0,M+9,7.5],.35);if(h==="tudor"){for(let O=-2;O<=2;O++)F(d,2.1*O,M+2,7.4,.55,5,.61);for(let O of[-1,1])P(d,[7*O,8,7.8],[2*O,M,7.8],.34)}else l&&(X(d,0,M+10,0,3,9),z("cone",g,0,M+21,0,4,14,4));break}}var{cos:Fe,sin:Te,PI:vn,hypot:P1}=Math,ci="#67412e",Ne="#fff0bd",hn="#efb64d",Ti="#292336",Xh=["#f04b31","#ffba25","#92bf43","#9e5585"],Bc=["#b83443","#277995","#208572","#eb8b2c","#6c4c96"];function ai(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(t,n,s,r)}function Yh(i,t,e,n,s,r){let[,a,o,l]=zn(t),h=_n(t,e,n).glow.clone().multiplyScalar(1.55);for(let u of[-1,1])for(let f of[-1,1]){let d=e+u*10.7,g=n+f*13.6,x=s(d,g);if(roadDistance(t,d,g)<6||coastDistance(t,d,g)<18)continue;let m=(S,b,w)=>[d+u*S,x+b,g+w],p=(S,b,w,C,T,...E)=>i.part(S,b,...m(w,C,T),...E),v=(S,...b)=>p("box",S,...b),y=(t.id+3*u+f+8)%5,_=u===f?l:Bc[y];if(r&&u!==f){for(let S of[-1,1]){p("cliff",a,0,1,S*1.34,1,2.5,1);for(let b of[.35,1.73])p("cylinder",Ti,0,b,S*1.34,1.02,.19,1.02)}i.blocks.push([d,g,2.45]);continue}for(let S of[-1,1])i.bar(a,m(-2,0,S*3.6),m(-2,5.8,S*3.6),.15),i.bar(a,m(2,0,S*3.6),m(2,7.3,S*3.6),.17),i.bar(ci,m(-2,5.8,S*3.6),m(2,7.3,S*3.6),.15);for(let S=0;S<8;S++){let b=S-4,w=S%2?Ne:_;ai(i,m(-2.4,5.7,b),m(2.45,7.51,b),m(2.45,7.51,b+1),m(-2.4,5.7,b+1),w),i.tri(m(-2.4,5.7,b),m(-2.4,5.7,b+1),m(-2.4,5,b+.5),w)}v(a,-.9,.92,0,2.3,2,7);for(let S of[.32,1.91])v(hn,-2.11,S,0,.15,.12,7.1);for(let S=-1;S<=1;S++){v("#b07642",-1,2.1,S*2.23,2,.42,2.11);let b=Xh[(y+S+1)%4];for(let w=0;w<5;w++)p("ball",b,-1+.49*Fe(w*1.57),w===4?2.99:2.53,S*2.23+.5*Te(w*1.57),.41,.39,.4)}p("ball",h,-2.15,4.68,3.61,.52,.77,.52),p("roof",o,-2.15,5.36,3.61,.77,.64,.77),i.blocks.push([d,g,3.97])}for(let u of[-1,1])for(let f of[-1,1]){let d=e+u*11.5,g=n+f*47,x=s(d,g);if(!(roadDistance(t,d,g)<7||coastDistance(t,d,g)<15)){i.part("cliff",a,d,x+1,g,1.8,2.4,1.8),i.part("cylinder",hn,d,x+2,g,1.61,.15,1.61),r||(i.bar(a,[d,x+1,g],[d,x+9,g],.21),i.part("round",h,d,x+9,g,.81,1.3,.81),i.part("roof",o,d,x+10.4,g,1.41,1,1.41));for(let m=0;m<9;m++){let p=m*2.4,v=d+Fe(p)*1.38,y=g+Te(p)*1.38;i.part("ball",t.cold?"#84a9a9":"#477333",v,x+2.4,y,.89,.78,.89),i.part("ball",m%2?Ne:Xh[t.id%4],v,x+3.15,y,.47,.5,.46)}i.blocks.push([d,g,2.06])}}}function Zh(i,t,e,n){let s=e.x+n*14,r=e.shore+e.sign*(n===1?49:25);for(let c of[-5,0,5])for(let h of[-11,0,11])if(coastDistance(t,s+c,r+h)>-4)return!1;let a=Bc[(t.id+n+1)%5],o=(c,h,u)=>[c+s,h,u+r],l=[[-10,.1,3.5],[-6,3.1,2.4],[2,3.65,2],[7,2.9,2.7],[9,.09,3.35]];for(let c=1;c<l.length;c++){let h=(u,f,d)=>{let[g,x,m]=l[u];return o(x*f*(.73+.27*d),-1.3+d*(m+1.3),g)};for(let u of[-1,1]){for(let f=0;f<4;f++)ai(i,h(c,u,f/4),h(c-1,u,f/4),h(c-1,u,(f+1)/4),h(c,u,(f+1)/4),[ci,a,Ne,a][f]);i.bar(hn,h(c,u,1),h(c-1,u,1),.14)}ai(i,h(c,1,1),h(c,-1,1),h(c-1,-1,1),h(c-1,1,1),"#bf8749")}i.bar(ci,o(0,1,0),o(0,19,0),.26),i.bar(ci,o(0,4,-8),o(0,4,7),.17);for(let c of[-1,1]){i.bar(Ti,o(0,17,0),o(0,3.3,c*9),.069);for(let h=0;h<6;h++){let u=(f,d)=>o(n*Te(f*vn/6)*1.14,4+f*2.08,c*(.3+d*(6-f)));ai(i,u(h,0),u(h,1),u(h+1,1),u(h+1,0),h===3||c<0&&h===1?a:Ne)}i.bar(ci,o(0,2.8,c*7),o(-n*7.2,2.5,c*8),.085)}return i.tri(o(0,19,0),o(0,17,0),o(n*3.9,18.2,1.8),a),!0}var qh={plume:[10,39,73,112],grove:[15,46,47,92],gem:[32,78,79,114,115],moss:[76,77,93,94,96],centaur:[8,28,31,51,108,111],reef:[5,20,68,69,70,71,97,102,103,116,118],giant:[26,40,60,90],dwarf:[33,37,42,43,55,63,101],broad:[6,14,35,56,75,95],slender:[2,23,48,53,74,110],stride:[9,21,34,65,72,113],reach:[4,17,29,49,64,91,105]},D1={plume:"Cloudwings",grove:"Boughkin",gem:"Prismfolk",moss:"Caplings",centaur:"Centaurs",reef:"Reef folk",giant:"Giants",dwarf:"Dwarves",broad:"Broadfolk",slender:"Willowfolk",stride:"Longstriders",reach:"Longreach folk"};function Is(i){return Object.keys(qh).find(t=>qh[t].includes(i.id))||"human"}function Jh(i){return D1[Is(i)]||""}var L1=[["#b56f48","#78452e","#f4bc85","#d69060","#62342a","#ffdbb5"],["#462325","#6c3d30","#8e513d","#552c21","#744133","#43211b"],["#ffe1c4","#fad2b8","#f0bba1","#ffe1ce","#efc3a7","#efb494"],["#9993ff","#bd9ae7","#8371cf","#ffadc8","#aa93d3","#c3baff"],["#6dd9be","#53b3ce","#238d99","#aba4e9","#6cd3e8","#459aab"]];function Vc(i,t,e,n,s){let r=new ue,a=new i,o=n==="centaur",l=n==="reef",c=n==="dwarf",h=n==="giant",u=l?4:[32,45,73,79,96,99,114].includes(e.id)?3:[3,18,24,30,36,47,67,78,106].includes(e.id)?2:[1,10,15,22,38,50,54,66,94,98,117].includes(e.id)?1:0,f=L1[u][(t+e.id)%6],d=s?.hair||["#543325","#232339","#853d30","#dfb770"][t%4],g=Bc[(t+e.id)%5],x=["#713321","#b36b32","#e4c5a7"][t%3],m=n==="broad"?1.62:n==="slender"?.68:c?1.25:1,p=n==="stride"?4.9:c?1.29:o?2.65:1.8,v=p-1.8+(o?.65:0),y=n==="reach"?2.98:1.4,_=(H,tt,j,ht,dt,U,A,J)=>{if(H==="ball"&&dt>.5&&U<.34&&J<.17){let lt=ft=>[j+U*Fe(ft),ht+v+A*Te(ft),dt];for(let ft=0;ft<6;ft++)a.tri([j,ht+v,dt+J],lt(ft*vn/3),lt((ft+1)*vn/3),tt)}else a.part(H,tt,j,ht+v,dt,U,A,J)},S=(H,tt,j,ht,dt=ht)=>{let U=[tt[0]+ht,tt[1],tt[2]],A=[j[0]+dt,j[1],j[2]];for(let J=1;J<=6;J++){let lt=ht*Fe(J*vn/3),ft=ht*Te(J*vn/3),ct=[tt[0]+lt,tt[1],tt[2]+ft],It=[j[0]+lt*dt/ht,j[1],j[2]+ft*dt/ht];a.tri(U,ct,A,H),a.tri(A,ct,It,H),U=ct,A=It}},b=s?.coat||["#d4495e","#4677b4","#309588","#ec9051","#8063a7"][(t+e.id)%5],w=["#512c51","#263969","#205561","#874248","#423567"][(t+e.id)%5],C=l?"#205167":d,T=["#ffbe60","#fff1c8","#f9ae9a","#acebee"][(t+e.style)%4],E=l?"#1a9898":e.cold?"#5585b9":t%2?"#3e908b":"#ab633c",I=(H,tt=8)=>{for(let j=1;j<H.length;j++){let ht=([lt,ft,ct,,It=0],St)=>[ft*Te(St),lt+v,It+ct*Fe(St)],dt=H[j-1],U=H[j],A=ht(dt,0),J=ht(U,0);for(let lt=1;lt<=tt;lt++){let ft=2*vn*lt/tt,ct=ht(dt,ft),It=ht(U,ft);a.tri(A,ct,J,dt[3]),a.tri(ct,It,J,dt[3]),A=ct,J=It}}},B=(H,tt,j,ht)=>a.tri([tt[0],tt[1]+v,tt[2]],[j[0],j[1]+v,j[2]],[ht[0],ht[1]+v,ht[2]],H),z=!c&&!o&&!h&&n!=="moss",F=z?.596:o?.69:c?.87:.74,X=n==="stride"?1.11:z?1.55:o?1:c?1.08:1.32,P=z?.81:o?.92:.96,Y=H=>H<p?H*X:p*X+(H-p),G=s?s.style%7:(e.id+3*t)%7,k=!c&&!o&&(G===1||G===5),M=o?2.1:c?1.65:k?.66:e.cold?1.29:1.5,R=m*(k?1.21:t%3===1?1.09:.94);I([[M,R,.79*m,w],[M+.11,R,.8*m,T],[M+.19,.98*R,.79*m,b],[2.05,.85*m,.67*m,b],[2.22,.75*m,.59*m,w],[2.5,.71*m,.57*m,b],[2.74,.7*m,.56*m,b],[3.23,.93*m,.71*m,b],[3.58,.74*m,.5*m,Ne],[3.84,.26,.27]]),n==="broad"&&_("round",b,0,2.88,0,1.54,.91,1.2),_("ball",hn,0,2.36,.69*m,.21,.17,.12);for(let H=0;H<8;H++){let tt=(j,ht,dt)=>[R*dt*Te(vn*j/4),M+ht,.83*m*dt*Fe(vn*j/4)];B(H%2?T:Ne,tt(H,.18,1.01),tt(H+1,.18,1.01),tt(H+.5,k?.51:.31,.946))}if(G===3||k)for(let H of[-1,1])B(w,[H*.62*m,3.57,.57*m],[H*.26*m,3.44,.75*m],[-H*.48*m,2.29,.66*m]),B(T,[H*.77*m,2.51,.09*m],[H*.73*m,2.21,.31*m],[0,2.35,.81*m]);_("ball",e.cold?Ne:w,0,3.64,0,e.cold?1.06:.85,e.cold?.37:.24,.77);for(let H of[-1,1])B(T,[H*.87*m,3.58,.4],[H*.44*m,3.67,.72],[0,3.13,.78*m]),B(Ne,[H*.44*m,3.67,.72],[0,3.55,.79],[0,3.13,.78*m]),B(T,[0,3.22,.79*m],[H*.25,2.77,.77*m],[H*.07,2.87,.8*m]);if(_("ball",hn,0,3.2,.84*m,.17,.17,.12),s||G===0||G===4||G===6)for(let H of[-1,1]){let tt=(j,ht)=>[H*(.045+j*(.86+ht*.44))*m,3.52+v-ht*(s?2.28:1.81)+j*ht*.32,(-.69-.55*ht+.44*j*j+.08*Fe(j*12))*m];for(let j=0;j<6;j++){let ht=j/6,dt=(j+1)/6;ai(a,tt(ht,0),tt(dt,0),tt(dt,.9),tt(ht,.9),j%3?b:w),ai(a,tt(ht,.9),tt(dt,.9),tt(dt,1),tt(ht,1),T),a.tri(tt(ht,.91),tt(dt,.91),tt((ht+dt)/2,.74),hn)}}I([[3.55,.33,.31,f],[4.04,.29,.29,f]]);let D=a.p.length,V=l?"#42afb9":["#995035","#585176","#dd6b44","#ffe1a5"][t%4];I([[3.77,.08,.21,f,.43],[3.94,.49,.54,f,.27],[4.18,.76,.78,f,.126],[4.4,.91,.86,f,.096],[4.74,1,.94,f,.045],[5.16,.94,.88,f],[5.6,.28,.22]],16),I([[3.92,.55,.28,C,-.52],[4.71,1.08,.84,C,-.32],[5.32,1.15,1.07,C,-.13],[5.81,.82,.76,C,-.13],[6.03,0,0,C,-.13]],10);let N=(H,tt,j,ht,dt,U,A)=>{let J=[H-A,tt,j],lt=[H+A,tt,j],ft=[H+.31*ht,tt+dt*.34,j+U*.34+(j>0?.15:-.15)],ct=[H+ht,tt+dt,j+U];B(C,J,ft,ct),B(C,lt,ct,ft),B(C,J,lt,ft),B(V,J,[ft[0],ft[1]+.09,ft[2]],ft)};for(let H=-3;H<=3;H++){let tt=.295*H,j=-1.22+tt*tt*.6;N(tt,5.29,j,G===2?.43:.2*Te(H),G===2?-1.94+.6*Math.abs(tt):-1.03+.18*Te(t+H),-.16,.26)}if(G===1||G===4)for(let H of G===1?[1,-1]:[1]){_("ball",C,H*.93,5.26,-.66,.51,.56,.52),_("ball",T,H*.96,4.99,-.76,.46,.19,.45);for(let tt=-1;tt<=1;tt++)N(H*.99+tt*.19,4.99,-.82,H*(.38+tt*.16),-1.71+.35*tt,-.38,.33)}let q=a.p.length;for(let H of[-1,1]){let tt=(ht,dt,U=0)=>[H*ht,dt+v,1.004-.5*ht*ht+U],j=(G%3-1)*.043;for(let ht=0;ht<6;ht++){let dt=(A,J)=>tt(.115+A*.092,4.53+j*A/6+J*.159*Te(vn*A/6),.019);ai(a,dt(ht,-1),dt(ht+1,-1),dt(ht+1,1),dt(ht,1),"#fff9ed");let U=A=>tt(.115+A*.092,4.558+j*A/6+.19*Te(vn*A/6),.049);ai(a,U(ht),U(ht+1),dt(ht+1,1),dt(ht,1),Ti)}a.tri(tt(.54,4.66,.06),tt(.75,4.639+j,.04),tt(.65,4.52+j,.04),Ti);for(let[ht,dt,U,A,J]of[[Ti,4.53,.148,.178,.059],[E,4.51,.122,.139,.083],[Ti,4.57,.077,.105,.104],["#ffffff",4.61,.047,.052,.123],["#ffdf98",4.414,.052,.026,.112]]){let lt=ht==="#ffffff"?.36-H*.052:.36,ft=ct=>tt(lt+U*Fe(ct*vn/4),dt+A*Te(ct*vn/4),J);for(let ct=0;ct<8;ct++)a.tri(tt(lt,dt,J+.008),ft(ct),ft(ct+1),ht)}}let Q=a.p.length;if(B(f,[0,4.58,.98],[.087,4.27,.97],[0,4.257,1.113]),B("#a45950",[0,4.58,.98],[0,4.257,1.113],[-.066,4.281,.92]),B("#8c3845",[-.19,4.106,.911],[0,4.065,.929],[.18,4.124,.914]),G===5||G===6||G===3)for(let H=-4;H<=4;H++){let tt=H*.348,j=H%2?.3:-.28,ht=(dt,U)=>[Te(tt+dt)*(1.13+.19*U)+.31*Te(U*4+j)*U,5.41-U*(G===3?2.47:3.37)+U*j,-Fe(tt+dt)*(1.17+.87*U)-.3*U];for(let dt=0;dt<4;dt++){let U=dt*.25,A=U+.25;for(let J of[-1,1])ai(a,ht(0,U),ht(J*.24*(1-U*U),U),ht(J*.24*(1-A*A),A),ht(0,A),J===1&&dt===1?V:C)}}for(let H of[-1,1]){if(_("ball",f,H*.96,4.44,0,.17,.26,.16),G%2===0&&_("ball",hn,H*.995,4.24,.12,.083,.16,.092),B(C,[H*.14,4.87,.994],[H*.6,4.98-.055*(G%3),.835],[H*.32,4.955,.967]),_("ball",u===1?"#9d5257":"#e98c82",H*.61,4.275,.73,.132,.064,.053),B(C,[H*.66,5.36,.65],[H*1.063,5.12,.27],[H*.865,4.24,.59]),B(C,[H*.66,5.36,.65],[H*.865,4.24,.59],[H*.73,4.81,.76]),l){for(let tt=0;tt<3;tt++){let j=4.23+v+tt*.26;a.tri([H*.69,j,.17],[H*1.64,j+.29+tt*.21,-.36],[H*.71,j+.39,0],"#ff945b"),_("ball",Ne,H*.57,4.36+tt*.12,.64,.057,.042,.047)}_("ball",hn,H*.84,4.09,0,.13,.23,.13),a.tri([0,2+v,-2.1],[H*1.05,2.4+v,-3.18],[0,2.06+v,-2.93],f)}(h||c||o)&&_("ball",hn,H*.89,3.55,0,.42,.29,.51)}if(!c&&!h){B("#6e293b",[-.17,4.134,.925],[0,4.085-G%3*.074,.924],[.17,4.147,.925]),G%3&&B("#ff8984",[-.091,4.079,.931],[0,4.089-G%3*.065,.933],[.091,4.079,.931]);for(let H=-2;H<=2;H++){let tt=H*.345;N(tt,5.46,1.017-tt*tt*.57,G===2?.255:-.16+.04*H,-.53+.14*Fe(H+G),.066,.29)}}if(n==="plume"){for(let H of[-1,1])for(let tt=0;tt<5;tt++){let j=H*(1.4+tt*.35),ht=4.6-tt*.44;a.bar(tt%2?Ne:"#8acce9",[H*.44,3.21,-.63],[j,ht,-1.73],.26),a.tri([H*.44,3.21,-.63],[j,ht,-1.73],[j+H*.23,ht+.79,-1.98],Ne)}_("cylinder",hn,0,5.16,0,1.08,.18,1.09)}else if(n==="grove")for(let H of[-1,1]){a.bar(ci,[H*.49,5,0],[H*.91,6.92,-.14],.14),a.bar(ci,[H*.75,6.09,0],[H*1.54,6.45,0],.11);for(let[tt,j]of[[.91,6.92],[1.54,6.45],[.48,5.93]])_("round",e.cold?Ne:"#80bf53",H*tt,j,0,.43,.34,.41);_("ball","#fec451",H*1.43,6.11,.21,.2,.23,.21)}else if(n==="gem"){for(let H=-2;H<=2;H++)_("cone",H%2?"#55f1ed":"#c38bff",H*.38,5.86-.17*Math.abs(H),0,.34,2.1-.3*Math.abs(H),.34);for(let H of[-1,1])_("cliff","#6386b6",H*.91,3.61,0,.52,.66,.65)}else if(n==="moss"){_("round",Ne,0,5.38,0,1.77,.31,1.61),_("round",e.id%2?"#d34d60":"#5863c6",0,5.69,0,1.71,.89,1.55);for(let H=0;H<8;H++)_("ball",Ne,1.37*Te(H*.785),6.16,1.22*Fe(H*.785),.24,.17,.24)}else if(l)_("cone","#ed6345",0,5.65,0,.43,1.37,.65),_("ball",f,0,2.16,-1.38,.49,.51,1.37);else if(h||c)if(_("round",d,0,3.99,.66,.79,.62,.47),_("ball",f,0,4.26,.97,.23,.17,.19),_("cliff",c?"#344e6c":"#743957",0,5.39,0,1.08,.66,1.01),_("cylinder",hn,0,5.17,0,1.12,.15,1.08),h)for(let H of[-1,1])_("cone",Ne,H*.85,5.83,0,.24,1.26,.24);else _("ball","#ffdd59",0,5.49,1,.28,.27,.16);else e.cold?(_("round",b,0,5.56,-.13,1.14,.72,1.05),_("ball",Ne,0,6.22,-.13,.32,.35,.31),_("cylinder",Ne,0,5.23,0,1.17,.24,1.15)):(t%2||e.dry)&&(_("cylinder","#d49c4e",0,5.26,0,1.53,.16,1.53),_("cone","#fabf63",0,5.94,0,1.38,1.4,1.38),_("cylinder",b,0,5.41,0,1.18,.16,1.18));if(s){let H=s.style%4;for(let tt=-H-1;tt<=H+1;tt++){let j=tt*.33,ht=.21,dt=(A,J)=>[Te(j+A)*(1.15+J*.18),5.33+v+J,Fe(j+A)*(1.14+J*.24)],U=dt(.18,.68+.28*Fe(tt*2)+.14*H);a.tri(dt(-ht,0),U,dt(0,.23),hn),a.tri(dt(0,.23),U,dt(ht,0),b)}_("round",T,0,5.48,1.25,.14,.21,.085)}let at=a.p.length,gt=at;o&&(a.part("round",x,0,2.78,-1.46,1.06,1.08,2.43),a.part("ball",x,0,2.79,-3,1.04,1.14,1.2),a.part("cliff",g,0,3.25,-1.58,1.16,1,1.18),a.part("cylinder",hn,0,3.49,-1.58,1.17,.12,1.18),a.bar(d,[0,3.06,-3.66],[0,1.23,-4.78],.38));let vt=Array(a.p.length).fill(0);for(let H=q;H<Q;H+=3)vt[H]=3,vt[H+1]=4.54+v;function O(H,tt,j){for(;vt.length<a.p.length;)vt.push(H,tt,j)}for(let H of[-1,1]){for(let J of o?[0,-3]:[0]){let lt=H*(o?.64:.4*m),ft=o?x:Ti,ct=[lt,p*.53,J+.074];S(ft,[lt,p,J],ct,o?.35:.323,o?.24:.216),S(ft,ct,[lt,.31,J],o?.24:.218,.18),o||(S(ci,[lt,.2,J],[lt,.79,J],.21,.266),a.part("ball",T,lt,.79,J,.283,.082,.286)),a.part("ball",o?Ti:ci,lt,.24,J+.1,.36,.28,.52),o&&a.part("ball",Ne,lt,.68,J,.3,.32,.32),O(J?-H:H,p,J)}let tt=-H*m,j=3.57+v,ht=y*(z?1.34:1.14),dt=[tt*1.16,j-ht*.55,-.075],U=[tt*1.21,j-ht,.19];a.part("ball",b,tt*.84,j-.24,0,.36,.39,.345),S(b,[tt*.82,j-.16,0],dt,.336,.224),S(w,dt,[tt*1.17,j-ht*.65,.012],.266,.267),S(T,[tt*1.17,j-ht*.65,.012],[tt*1.177,j-ht*.7,.04],.27,.274),S(e.cold?b:f,[tt*1.17,j-ht*.68,.02],U,.206,.128);let A=e.cold?w:f;a.part("ball",A,...U,.17,.255,.19),a.part("ball",A,U[0]+H*.112,U[1]-.024,.31,.088,.123,.105),O(H,j,0)}let Z=3.77+v;for(let H=0;H<a.p.length;H+=3){let tt=H>=D&&H<at;if(o&&H>=gt&&!vt[H])continue;let j=tt?F:P;a.p[H]*=j,a.p[H+2]*=j,a.p[H+1]=tt?Y(Z)+.09+(a.p[H+1]-Z)*F:Y(a.p[H+1]),vt[H]&&(vt[H+1]=tt?Y(Z)+.09+(vt[H+1]-Z)*F:Y(vt[H+1]),vt[H+2]*=j)}let K=a.finish(),pt=K.material.clone(),W={value:0},At={value:0};return K.geometry.setAttribute("hinge",new ce(vt,3)),pt.onBeforeCompile=H=>{H.uniforms.stride=W,H.uniforms.blink=At,H.vertexShader=`attribute vec3 hinge; uniform float stride,blink;
`+H.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   float a=hinge.x>2.?0.:hinge.x*stride;
   transformed.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*(position.yz-hinge.yz)+hinge.yz;
   if(hinge.x>2.) transformed.y=mix(transformed.y,hinge.y,blink);
  `)},K.material=pt,K.castShadow=!1,r.add(K),r.userData.stride=W,r.userData.blink=At,r.scale.setScalar((.88+.048*(t%4))*(h?2.13:c?.69:o?1.18:1)),r}function U1(i,t){let e=["ger","arctic","shelter","ranch","longhouse","hale"].includes(i.culture),n=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),s=t.kind==="ward"?t.n+1:t.kind==="farm"?4:t.kind==="capital"?18:5+Math.min(7,Math.round(Math.sqrt(i.w*i.h)/670))+(t.kind==="port"?2:0);return Math.max(3,Math.round(s*(e?.65:n?1.19:1)*(Is(i)==="giant"?.5:1)))}function $h(i,t,e){let n=[],s,r;return(a,o,l,c)=>{let h=o?.districts.find(f=>["town","port","capital","farm","ward"].includes(f.kind)&&P1(l-o.x-f.x,c-o.y-f.z)<(f.kind==="capital"?255:174));if(h&&s!==o){for(let f of n)i.remove(f),f.children[0].geometry.dispose(),f.children[0].material.dispose();s=o,r=Is(o)==="giant",n=[]}let u=h?U1(o,h):0;for(;n.length<u;){let f=Vc(t,n.length,o,Is(o));n.push(f),i.add(f)}for(let[f,d]of n.entries()){if(d.visible=f<u,!d.visible)continue;let g=h.kind==="ward",x=h.kind==="farm",m=h.kind==="capital",p=g?h.end/2-3:x?44:m?94:f<6?45:h.kind==="port"?54:62,v=a*4.1/p+f*2.4+1.02,y=(r?3:4)*Fe(v),_=p*Te(v),S=m?f%3!==0:!x&&!g&&f%2,b=h.x+(S?_:y),w=h.z+(S?y:_);g&&([b,w]=h.point(p+6+_,y)),m&&(S?w+=f%3===1?-24:104:w+=43),x&&(w+=21);let C=Te(5.2*a/d.scale.x+f)*(.11+.37*Math.abs(Fe(v)));d.position.set(o.x+b,e(o,b,w)+.14,o.y+w),d.rotation.y=S?Math.atan2(p*Fe(v),-4*Te(v)):Math.atan2(-4*Te(v),p*Fe(v))+(g?Math.atan2(h.dx,h.dz):0),d.children[0].position.y=.075*Math.abs(C),d.userData.stride.value=C,d.userData.blink.value=Math.max(0,.95-Math.abs((a+f*1.37)%(3.36+.31*(f%5))-2.24)*11),d.scale.y=d.scale.x*(1+.012*Fe(4*a+f))}}}var{sin:Hi,cos:ar,PI:jh,hypot:Hc,atan2:N1}=Math,F1=[[0,"Rin Vale","silk painter","c6315b","232242","human"],[1,"Etna","orchid breeder","396891","e28e42","human"],[4,"Taro Venn","kite racer","199a8e","34223f","reach"],[5,"Cala","pearl diver","284885","125165","reef"],[8,"Bram Tern","sky courier","703378","f2cf6b","centaur"],[11,"Nell Rivet","clockmaker","be5325","183045","human"],[15,"Linden","seed keeper","2c7745","49653b","grove"],[16,"Ossa","moth warden","5e315e","bacbf9","human"],[18,"Juno Quill","glassblower","2286a8","823147","human"],[24,"Fen Snow","trail guide","5061bf","532e25","human"],[26,"Alder","choir master","663550","b8d8d4","giant"],[32,"Lumi","prism cutter","334bab","96edec","gem"],[37,"Pip Ember","bell founder","b83f32","a65b2a","dwarf"],[41,"Veya","volcano scout","802435","f9a62c","human"],[54,"Kest","wind reader","3b749a","322136","human"],[63,"Della","lock engineer","5c4f91","be6028","dwarf"],[66,"Iri Finch","festival drummer","b12e56","271933","human"],[68,"Maro","shell carver","326c82","3555a9","reef"],[73,"Elo","cloud surveyor","557fc9","e3a977","plume"],[77,"Morel","spore farmer","926131","743f32","moss"],[91,"Ash Fern","vine weaver","378a68","664230","reach"],[98,"Sol Vesper","tide historian","2c5378","b19b88","human"],[105,"Zia","spice broker","be3760","251f32","reach"],[114,"Oris","mirror smith","6072c7","dce5f5","gem"]];function Kh(i,t,e,n){let s=F1.map(([g,x,m,p,v,y],_)=>{let S=n[g],b=S.sites.find(w=>w.kind==="town");return{id:g,name:x,role:m,coat:"#"+p,hair:"#"+v,kind:y,style:_,x:S.x+b.x,z:S.y+b.z}}),r=n[7],a=r.y+r.h*1.6,o={id:7,name:"Golden Oriole",role:"mail ship",x:r.x,z:a,boat:!0};s.push(o);let l=new Map(s.map(g=>[g.id,g])),c,h;function u(g,x){let m=g.boat?x*.084:x*(.118+.006*(g.style%5))+g.style,p=g.boat?66:1.74,v=g.boat?36:24;return{x:g.x+p*ar(m),z:g.z+v*Hi(m),yaw:N1(-p*Hi(m),v*ar(m))}}function f(g,x){let{x:m,z:p,yaw:v}=u(g,x),y=g.boat?56:g.kind==="giant"?18:10;return{x:m+(g.boat?33:0),y:p+(g.boat?y:Math.sign(ar(v)||1)*y),yaw:g.boat?-.53:ar(v)>=0?0:jh,pitch:g.boat?.27:g.kind==="dwarf"?.59:g.kind==="giant"?.2:.47}}function d(g,x,m,p){let v=x?l.get(x.id):o;if(c&&(c.visible=!1),!v||Hc(m-v.x,p-v.z)>(v.boat?520:173))return"";h!==v&&(c&&(i.remove(c),c.traverse(_=>{_.isMesh&&_.geometry.dispose()}),h.boat||c.children[0].material.dispose()),c=v.boat?O1(t):Vc(t,12+v.style,x,v.kind,v),i.add(c),h=v);let y=u(v,g);return c.visible=!0,c.rotation.y=y.yaw,v.boat?(c.position.set(y.x,.35*Hi(1.55*g),y.z),c.rotation.z=.045*Hi(g*1.2)):(c.position.set(y.x,e(x,y.x-x.x,y.z-x.y)+.12,y.z),c.userData.stride.value=.36*Hi(4.4*g)*Hc(.14*Hi(y.yaw),ar(y.yaw)),c.userData.blink.value=Math.max(0,1-Math.abs((g+v.style)%4.4-1.21)*13)),Hc(m-y.x,p-y.z)<(v.boat?115:32)?v.name+" \xB7 "+v.role:""}return{list:s,update:d,meet:f,route:u}}function O1(i){let t=new ue,e=new i,n="#ffc64c",s="#182843",r="#eb5943";for(let a of[-1,1]){e.part("round",s,a*4,1,0,2.2,3,15),e.part("round",n,a*4,2.5,0,2.35,1.4,15.4),e.bar(n,[a*4,3,10],[a*3,7,16],.47);for(let o=0;o<5;o++)e.part("ball","#66ddea",a*6,1,4*o-8,.39,.5,.5);for(let o=0;o<8;o++){let l=(f,d)=>[a*(.32+d*(10-7*f)),6+18*f,3-7*f+4*Hi(f*jh)*d],c=o/8,h=c+.125,u=o===0||o===7?n:o===4?s:r;e.tri(l(c,0),l(c,1),l(h,1),u),e.tri(l(h,1),l(h,0),l(c,0),u)}}return e.part("box","#9b492e",0,3.65,0,11,.9,18),e.bar(s,[0,3,3],[0,26,-5],.38),e.part("ball",n,0,26,-5,.9,.9,.9),e.tri([0,26,-5],[0,23,-4],[0,25,-15],n),t.add(e.finish()),t}var Gc=new WeakMap,z1;function k1(){let i=document.createElement("canvas");i.width=i.height=512;let t=i.getContext("2d"),e=rand(6451);t.fillStyle="white",t.fillRect(0,448,64,64);function n(s,r,a,o,l,c){t.save(),t.translate(s,r),t.rotate(a),t.fillStyle="rgb("+c+","+c+","+c+")",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-o*.32,1,-o),t.quadraticCurveTo(-l*.82,-o*.64,0,0),t.fill(),t.fillStyle="rgba(255,255,246,.45)",t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(l,-o*.32,1,-o),t.fill(),t.restore()}for(let s=0;s<2;s++){t.save(),t.translate(s===1?256:0,0),t.beginPath(),t.rect(6,6,244,244),t.clip();for(let r=0;r<18;r++){let a=(e()-.5)*2.72,o=45+e()*47,l=128+Math.sin(a)*o,c=138-Math.cos(a)*o;n(128,162,a,o+13,18,117);for(let h=0;h<9;h++){let u=e()*6.28,f=l+Math.sin(u)*e()*26,d=c+Math.cos(u)*e()*24;if(s===1){let g=5+e()*9;for(let x=0;x<5;x++)n(f,d,u+x*1.257,g,g*.87,150+Math.floor(e()*105));t.fillStyle="#fff3be",t.beginPath(),t.arc(f,d,g*.18,0,6.29),t.fill()}else n(f,d,a+(e()-.5)*3,18+e()*26,11+e()*12,126+Math.floor(e()*129))}}t.restore()}return new wi(i)}function Wc(i){if(!Gc.has(i)){let t=i.clone();t.onBeforeCompile=e=>{i.onBeforeCompile(e),e.fragmentShader=e.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 if(vMapUv.y>.49)totalEmissiveRadiance+=diffuseColor.rgb*.23;`)},t.customProgramCacheKey=()=>i.customProgramCacheKey()+"-sprays",t.map=z1??=k1(),t.alphaTest=.39,Gc.set(i,t)}return Gc.get(i)}function Ps(i,t,e,n,s,r,a,o,l=!1){let c=Math.cos(s),h=Math.sin(s),u=(p,v)=>[t-h*r*p+c*r*v*.46,e+a*v,n+c*r*p+h*r*v*.46],f=i.p.length/3,d=u(-.5,-.42),g=u(.5,-.42),x=u(-.5,.58),m=u(.5,.58);i.tri(d,x,g,o),i.tri(g,x,m,o),(i.sprays??=[]).push([f,l?.5:0])}function Qh(i){let t=new Float32Array(2*i.p.length/3);for(let[e,n]of i.sprays)t.set([n,.5,n,1,n+.5,.5,n+.5,.5,n,1,n+.5,1],2*e);return t}function B1(){let i=gn.lambert;if(i.fragmentShader.includes("paintBand"))return;let t=Xt.lights_lambert_pars_fragment.replace("vec3 irradiance = dotNL * directLight.color;",`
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
 `)}var V1=`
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
}`;function tf(i,t,e,n,s){B1(),i.info.autoReset=!1;let r=new ys(1,1,ii),a=new In(1,1,{depthTexture:r}),o=new bs,l=new vs,c=new Jt,h=new Ze({uniforms:{picture:{value:a.texture},zMap:{value:r},pixel:{value:c},dusk:n,night:s},vertexShader:"varying vec2 uvPaper;void main(){uvPaper=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:V1,depthWrite:!1,depthTest:!1}),u=new we(new Si(2,2),h);return u.frustumCulled=!1,o.add(u),()=>{let{width:f,height:d}=i.domElement;!f||!d||((a.width!==f||a.height!==d)&&(a.setSize(f,d),c.set(1/f,1/d)),i.info.reset(),i.setRenderTarget(a),i.render(t,e),i.setRenderTarget(null),i.render(o,l))}}function ef(i){let t=document.createElement("canvas"),e=2048,n=256;t.width=e,t.height=n;let s=t.getContext("2d"),r=[];for(let l=0;l<12;l++){let c=(l+.36*i())*e/12,h=l%3===0?72+i()*54:19+i()*27,u=68+i()*98;for(let f=0;f<18;f++){let d=i()*2-1,g=(1-d*d)*h*(.5+.54*i()),x=14+i()*25+h*.12;r.push([c+u*d,213-g,x*1.21,x]);for(let m=0;m<3;m++)r.push([c+u*d+i()*x*1.6-x*.8,213-g-x*.74,x*.51,x*(.22+i()*.3)])}}function a(l,c,h,u,f){s.fillStyle=f;for(let d of[0,-e,e])l+d+h<0||l+d-h>e||(s.beginPath(),s.ellipse(l+d,c,h,u,-.1,0,Math.PI*2),s.fill())}for(let[l,c,h,u]of r)a(l+1,c-2,h+1,u+1,"#ffff00");for(let[l,c,h,u]of r)a(l,c,h,u,"#ff0000");for(let[l,c,h,u]of r)a(l-4,c+6,h*.96,u*.91,"#db0000");for(let[l,c,h,u]of r)a(l-8,c+15,h*.94,u*.86,"#9b0000");for(let[l,c,h,u]of r)a(l-9,c+21,h*.88,u*.83,"#400000");for(let l=0;l<170;l++)a(i()*e,179+i()*60,8+i()*71,1+i()*4,i()>.55?"#810000":"#320000");let o=new wi(t);return o.wrapS=zi,{value:o}}var{sin:_e,cos:je,PI:H1,hypot:G1}=Math,W1={rise:3,pair:2,chase:4,glide:1,coil:1,ring:6,spiral:4,sway:1,march:5,sweep:3};function nf(i,t,e,n){let s=e-(n-1)/2,r=t*.53+e*2*H1/n;switch(i){case"rise":return[s*19+_e(r)*6,25+14*_e(r),7*je(r)];case"pair":return[26*_e(r),21+5*je(r),12*je(r)];case"glide":return[22*_e(r*.56),23+4*_e(r),9*je(r*.56)];case"chase":return[36*_e(t*.7-e*.53),23+8*_e(t*1.4-e*1.06),13*je(t*.7-e*.53)];case"ring":return[25*je(r),30+17*_e(r),5*_e(2*r)];case"spiral":return[24*je(r),29+6*s+5*_e(r),11*_e(r)];case"sweep":return[32*_e(t*.53)+s*11,14+15*je(t*.53)**2+3*s,s*8+8*je(t*.53)];case"sway":return[14*_e(r),20+7*je(2*r),8*je(r)];case"coil":return[21*je(r),25+13*_e(2*r),12*_e(r)];case"march":return[s*15+14*_e(t*.4),18+2*_e(r*2),s*4+6*je(t*.4)]}}function X1(i,t){let e=new ue,n=new i,s=(..._)=>_.includes(t),r="#fff2c2",a="#ffb638",o="#193459",l="#19cfc4",c="#ff6152",h={carp:c,moth:"#b376ff",lion:"#de4633",heron:r,ray:l,snake:"#14a886",bee:a,shell:"#f78bd2",whale:"#357bd0",beetle:"#1ab398",finch:"#1c94ed",bat:"#7646a6",stag:"#ac6739",dragonfly:"#30bcfa",frog:"#85ce38",wolf:"#accaff"}[t],u=s("lion","wolf","stag"),f=s("finch","heron"),d=s("beetle","dragonfly","bee","moth"),g=(_,...S)=>n.part("round",_,...S),x=(_,...S)=>n.bar(_,...S),m=_=>{let S=_.finish();S.castShadow=!1,e.add(S)},p=u?1.6:f?.85:0,v=u?3:f?2.8:1.8;if(g(h,0,0,0,3,s("ray","dragonfly")?.66:1.44,s("shell","frog")?2.3:1.48),(u||f)&&x(h,[1,0,0],[v,p,0],.68),g(h,v,p,0,f?.92:1.27,f?.93:1.23,f?.91:1.33),t==="lion"&&g("#ff792d",2,1.53,0,1.51,2,1.92),u&&g(r,v+1,p-.34,0,.77,.51,.66),f&&x(a,[v+.46,p,0],[t==="heron"?6.5:4.47,p-.14,0],.19),t==="whale"&&g(r,.35,-.81,0,2.7,.87,1.45),t==="shell"){g("#ffb7e0",0,1,0,3.14,1.98,2.8);for(let _=-3;_<=3;_++){let S=[_*.67,-.68,0],b=[_*.75-1,-3-_e(_),_e(_)],w=[_*.86,-6-1.6*je(_),_e(_)];x(r,S,b,.1),x(a,b,w,.09),g(a,...w,.19,.26,.19)}}if(t==="bee")for(let _ of[-1.6,-.45])g(o,_,0,0,.47,1.48,1.52);if(t==="beetle"&&x(a,[2.3,.4,0],[4.2,2.4,0],.27),t==="dragonfly"||t==="snake"||t==="ray")for(let _=0;_<11;_++){let S=(11-_)*.09;g(_%3?h:a,-2-_*.84,_e(_*.68),0,.86,S,S)}for(let _ of[-1,1]){let S=_*(f?.74:1.09);if(g(o,v+.51,p+.23,S,.28,.31,.21),g(r,v+.62,p+.32,S*1.11,.085,.09,.09),u){n.part("cone",h,v,p+1,_*.8,.46,1.75,.5);for(let b of[-1,1])x(y(),[b*1.45,-.53,_*.65],[b*2.92,-1.94,_*.68],.32);if(t==="stag"){x(a,[v,p+1,S],[v-2.8,p+4.1,S*2],.19);for(let b=1;b<=3;b++)x(r,[v-.7*b,p+1+.8*b,S*(1+.25*b)],[v-.7*b+.3,p+2.9+.72*b,S*(1+.26*b)],.12)}}t==="frog"&&g(h,-1.42,.08,1.71*_,1.2,.95,1.05),d&&x(a,[v,.75,_*.54],[v+1.73,2.33,_*1.55],.09),(s("carp","whale")||f)&&(n.tri([-2,0,0],[-5.9,t==="carp"?_*2:0,t==="carp"?0:3*_],[-4,.2,_*.25],t==="carp"?c:h),x(r,[-2,0,0],[-4,.2,_*.25],.28))}function y(){return t==="wolf"?o:h}m(n);for(let _ of[-1,1]){let S=new i,b=s("ray","bat","moth")?8:d||f?6.7:4;for(let w=0;w<4;w++){let C=1.85-w*1.18,T=b*(1-w*.12),E=t==="bat"?o:d?r:h,I=[C,.33,.47*_],B=[C-1.65,.2,.43*_],z=[C-(t==="dragonfly"?w:1.7),.53,T*_],F=[C-2.9,.12,(T-1.46)*_];S.tri(I,B,z,E),S.tri(B,F,z,w%2?a:r),S.bar(w%2?r:a,I,z,.075)}m(S)}return e}function sf(i,t,e){let n,s=[];function r(){if(s.length)for(let a of s[0].children)a.geometry.dispose();for(let a of s)i.remove(a);s=[],n=null}return(a,o,l,c)=>{let h=discovery(o),u=h?.site;if(!u||G1(l-o.x-u.x,c-o.y-u.z)>385){n&&r();return}let f=W1[h.formation];if(n!==h){r(),n=h;let d=X1(t,h.animal);for(let g=0;g<f;g++){let x=g?d.clone():d;x.scale.setScalar(1.38*(f===1?1.85:f===2?1.24:.93)*(h.animal==="whale"?1.37:1)),i.add(x),s.push(x)}}for(let[d,g]of s.entries()){let[x,m,p]=nf(h.formation,a,d,f),[v,,y]=nf(h.formation,a+.08,d,f),_=u.x+x,S=u.z+(o.name==="Heron Ring"?-76:76)+p;g.position.set(o.x+_,e(o,_,S)+m,o.y+S),g.rotation.set(.15*_e(a+d),Math.atan2(p-y,v-x),.09*je(a+d),"YXZ");let b=.23+.44*_e(a*(h.animal==="whale"?1.21:3.67)+d);g.children[1].rotation.x=b,g.children[2].rotation.x=-b}}}var q1={nile:"camel:ce8743 fox:efc782 ibis:fff2db",sumer:"goat:ca9565 donkey:947461 heron:96aabc",hellas:"goat:fff1ce cat:87909f falcon:9c6645",roma:"dog:c28241 boar:683d30 eagle:673e31",pueblo:"hare:c48658 coyote:ad7348 hawk:ce672e",longhouse:"deer:bb6131 raccoon:8c8784 jay:318ce3",paraty:"capybara:965535 monkey:df8121 macaw:e63624",loft:"raccoon:747783 cat:ee8431 pigeon:728aa7",ranch:"longhorn:b24e26 horse:643528 hawk:b54321",sahel:"donkey:ac9788 gazelle:f4a13d roller:26c9ce",swahili:"monkey:746152 tortoise:6c8d46 kingfisher:137acc",ger:"horse:b2582d yak:48332c eagle:7e4b29",han:"panda:fff5db deer:aa5122 crane:fffdf4",edo:"deer:d66c2b fox:e05a20 crane:fff5da",rus:"bear:654335 hare:e6e2da owl:d4bfa0",stone:"ibex:c69a66 cat:cb8752 hoopoe:ed9a4a",white:"dog:e5ce95 tortoise:849e5c parakeet:81ce24",hale:"boar:5f352e gecko:46d763 honeycreeper:ff391b",babel:"gazelle:d99840 lion:ea983d ibis:252f56",chola:"elephant:777e95 monkey:925638 peafowl:0ba9a0",guild:"sheep:fff2d5 dog:684837 raven:252642",salon:"hare:b18269 poodle:faf4df dove:fffae9",colonial:"horse:9c5636 sheep:e4d4b4 swallow:344f8d",shelter:"mammoth:804328 bison:512d20 vulture:452f28",fjord:"sheep:a29580 elk:804423 puffin:21243a",andean:"llama:efe0b9 alpaca:ba7051 condor:282538",arctic:"fox:f7fcff muskox:554440 owl:ffffff",oar:"tortoise:3c987d goat:b18360 tern:d8f0fc",wind:"camel:f3c373 cat:d7c2aa falcon:534251",khmer:"elephant:8d8484 gecko:f19f22 hornbill:26303e",malay:"monkey:bd6b32 monitor:386d54 hornbill:1a2436",tudor:"badger:676670 hare:92512f robin:b04525"},Oe="#201d32",ye="#fff1cb",rf="#ffb436",{sin:Ie,cos:yn,hypot:cr,PI:Mo}=Math;function Je(i,t,e,n,s,r){let a;for(let[o,l,c,h,u,f]of e){let d=[];for(let g=0;g<n;g++){let x=2*Mo*g/n,m=h*yn(x),p=u*Ie(x);d.push(t==="x"?[o,l+p,c+m]:t==="y"?[o+m,l,c+p]:[o+m,l+p,c])}if(a)for(let g=0;g<n;g++){let x=(g+1)%n,m=r&&Ie((g+.5)*2*Mo/n)<-.66?r:f||s;i.tri(a[g],d[g],d[x],m),i.tri(a[g],d[x],a[x],m)}a=d}}function of(i,t,e){let[n,s]=t.split(":"),r="#"+s,a=(...m)=>m.includes(n),o=new ue,l=new i,c=[new i,new i],h=(m,...p)=>l.part("ball",m,...p),u=(m,...p)=>l.part("round",m,...p),f=(...m)=>l.bar(...m);if(o.name=n,e){let m=a("ibis","crane","heron"),p=a("hornbill","macaw","puffin"),v=m?1.8:.69,y=a("glowmoth"),_=y?"#6fffe0":a("macaw","jay","roller")?"#1648a0":a("eagle","owl","pigeon")?ye:Oe;Je(l,"x",[[-1.2,.08,0,.01,.01],[-.71,0,0,.22,.19],[-.14,0,0,.42,.37],[.31,-.03,0,.46,.43],[.6,.03,0,.34,.29],[v,.31,0,.17,.17]],10,r,ye),u(r,v,.31,0,.39,.36,.35),y||h(p?rf:m?"#e34928":Oe,v+.44,.26,0,m||p?.57:.27,p?.29:.11,.15),h(a("macaw")?"#277fe6":r,-.96,0,0,.65,.13,.39);for(let S of[-1,1]){y&&f(Oe,[v,.48,0],[1.17,.97,.42*S],.027),h(ye,v+.12,.39,.28*S,.21,.17,.09),h(Oe,v+.14,.39,.34*S,.106,.124,.083),h("#ffffff",v+.18,.43,.41*S,.039,.039,.03),m&&f(Oe,[-.44,0,.12*S],[-2.1,-.13,.13*S],.045);let b=c[+(S>0)],w=[.46,0,0],C=[-.75,0,0],T=[.25,.25,1.45*S],E=[-.94,.18,1.52*S],I=[-.5,.04,2.65*S];if(y){for(let B of[-1,1])b.part("round",_,B*.67,.05,S*1.16,.89,.13,B>0?1.39:1.07),b.part("ball","#155c80",B*.77,.07,S*1.58,.57,.16,.62),b.part("ball",ye,B*.75,.08,S*1.55,.34,.18,.38);continue}b.tri(w,C,T,r),b.tri(C,E,T,a("macaw")?rf:r),b.tri(T,E,I,_);for(let B=0;B<6;B++){let z=[-.16-B*.13,.21,S*1.38],F=[-.48-B*.24,.02,S*(2.84-B*.23)],X=[F[0]+.08,.12,F[2]-S*.32];b.tri(z,[z[0]+.29,.24,S*1.53],X,_),b.tri(z,X,F,B%2?_:r),b.tri(z,F,[X[0]-.31,.09,X[2]],_)}}o.scale.setScalar(a("condor","eagle","vulture")?1.33:a("robin","swallow","honeycreeper")?.64:.93)}else{let m=a("elephant","mammoth"),p=a("shellback","pangolin","monitor","tortoise","gecko"),v=a("sheep","alpaca","poodle"),y=a("llama","alpaca","camel","horse","donkey","deer","elk","gazelle"),_=p?.42:y?1.93:1.29,S=_+(y?1.33:p?.14:.56),b=y?1.38:1.14,w=a("sunhare","snowhare","redpanda")?.63:m?1.52:a("cat","hare","fox","monkey","badger","raccoon","gecko")?.68:a("yak","bison","muskox","bear","elk","camel","longhorn","horse")?1.13:.86;o.scale.setScalar(w);let C=a("panda","fox","raccoon","horse","yak")?Oe:r,T=a("deer","gazelle","elk","fox","cat","coyote"),E=y||a("goat","ibex","longhorn","sheep","bison","yak","muskox"),I=p?.76:1,B=p?.45:m||v?1.03:T?.66:.83,z=T||a("hare","dog","redpanda","raccoon","snowhare","sunhare","llama","horse","donkey"),F=T?.635:.79;Je(l,"x",[[-1.48,_,0,.01,.02],[-1.32,_+.02,0,F*.64,B*.68],[-.99,_+.05,0,F*.94,B],[-.61,_+.05,0,F*.98,B*.9],[-.28,_+.06,0,F*.91,B*.82],[.26,_-.02,0,F,B*.98],[.73,_,0,F,B*1.05],[1.13,_,0,F*.76,B*.78],[1.37,_,0,.04,.03]],12,r,z?ye:null),p||Je(l,"y",[[.69,_-B*.38,0,.58,F*.79],[.77,_+.22,0,.66,F*.91],[b-.39,_+(S-_)*.49,0,y?.51:.52,.43],[b-.22,S-.12,0,.4,.4],[b,S+.21,0,.29,.3]],10,r);let X=E?.34:a("cat","hare","snowhare","sunhare")?.19:.24;Je(l,"x",[[b-.63,S,0,.025,.025],[b-.48,S+.03,0,.44,.47*I],[b-.22,S+.04,0,.62,.63*I],[b+.13,S+.02,0,.67,.68*I],[b+.37,S-.01,0,.61,.58*I],[b+.54,S-.11,0,.5,.43*I],[b+.72,S-X+.015,0,.35,.27],[b+.92,S-X,0,.26,.19,z?ye:r],[b+1,S-X,0,.02,.02,z?ye:r]],12,r,z?ye:null),m||u(Oe,b+.94,S-X+.085,0,.095,.103,.19);for(let P of[-1,1]){for(let G of[-1,1]){let k=c[+(P*G>0)],M=G*(p?1.02:.82),R=P*(p?.66:.39),D=p?.15:m?.32:y?.13:.2,V=m||p?.22:1,N=(Q,at,gt,vt)=>[M+Q*V,_*at,R,gt*D,gt*D*.87,vt],q=E&&!p?ye:C;Je(k,"y",[N(0,1.19,1.06),N(G<0?-.06:0,.98,y?2.6:1.65),N(G<0?.08:-.08,.74,y?2.08:1.48),N(G<0?.12:-.06,.62,1.5),N(G<0?-.18:.03,.44,1.02),N(G<0?-.16:.02,.37,1.14,C),N(-.06,.21,.77,q),N(-.06,.14,.9,q),[M+.04,.16,R,m?.34:.19,m?.34:.15,Oe],[M+.06,.02,R,m?.35:.22,m?.34:.17,Oe],[M+.06,.015,R,.01,.01,Oe]],7,r)}a("raccoon","panda","badger")&&h(Oe,b+.27,S+.09,P*.49,.31,.26,.18);let Y=a("fox","cat","lion","monitor","gecko")?"#ee9d2e":a("snowhare","dog","redpanda")?"#4abfc3":"#b76b36";if(u(Oe,b+.43,S+.11,P*.52,.181,.223,.148),l.tri([b+.57,S+.23,P*.56],[b+.39,S+.31,P*.601],[b+.13,S+.39,P*.665],Oe),l.tri([b+.31,S+.16,P*.651],[b+.41,S+.32,P*.598],[b+.13,S+.39,P*.665],Oe),u(Y,b+.49,S+.08,P*.599,.143,.168,.094),h(Oe,b+.51,S+.12,P*.633,.095,.12,.083),h("#ffffff",b+.568,S+.183,P*.698,.062,.062,.046),h("#fff4bd",b+.45,S-.003,P*.688,.037,.035,.024),!p&&!m&&(h(ye,b+.39,S-.112,P*.504,.224,.115,.122),l.tri([b+.65,S-.095,P*.525],[b+.12,S-.01,P*.627],[b+.26,S-.21,P*.638],ye)),m)h(r,.78,S,P*.62,.52,.75,.34),f(ye,[1.48,S-.28,P*.41],[2.38,S-.64,P*.52],.12),f(ye,[2.38,S-.64,P*.52],[2.67,S-.36,P*.56],.08);else if(!p)if(a("deer","gazelle","elk","llama","alpaca")){let G=[b-.49,S+.84,P*1.05],k=[b-.19,S+.36,P*.29],M=[b-.15,S+.38,P*.88],R=[b-.26,S+.77,P*.63],D=[b-.54,S+.54,P*.66];l.tri(k,M,R,r),l.tri(M,R,G,r),l.tri(D,G,M,r),l.tri(D,R,G,r),l.tri([b-.14,S+.44,P*.53],[b-.15,S+.45,P*.79],[b-.38,S+.762,P*.959],"#e99583")}else if(a("fox","cat","dog","coyote","horse","donkey","hare")){let G=a("hare")?1.25:a("donkey")?.86:.62,k=[b-.19,S+.38+G*.89,P*.56],M=[b+.1,S+.46,P*.18],R=[b+.05,S+.37,P*.61],D=[b-.38,S+.36,P*.37];l.tri(M,R,k,r),l.tri(R,D,k,C),l.tri(D,M,k,r),l.tri([b+.11,S+.52,P*.27],[b+.09,S+.47,P*.54],[b-.098,S+.38+G*.69,P*.515],"#ee927e")}else h(C,b-.23,S+.48,P*.42,.24,.25,.23);if(a("goat","ibex","gazelle","longhorn","yak","muskox","bison","elk","deer")){let G=a("longhorn","yak","muskox","bison"),k=[b-.38,S+(G?.62:1.38),P*(G?1.63:.67)];if(f(ye,[b,S+.26,P*.36],k,.12),(G||a("deer","elk"))&&f(ye,k,[b-.16,k[1]+.52,k[2]+P*.18],.074),a("deer","elk"))for(let M=0;M<2;M++)f(ye,[b-.18,S+.81+M*.27,P*.54],[b+.21,S+1.19+M*.31,P*.65],.074)}if(a("gazelle","deer","longhorn","gecko","monitor","boar"))for(let G=0;G<9;G++){let k=G%2?.43:.19;h(ye,G*.205-1.02,_+B*k,P*F*(.966-.43*k*k),.115,.079,.05)}}if(m&&(f(r,[1.7,S,0],[2,.36,0],.25),f(r,[2,.36,0],[2.49,.47,0],.19)),a("deer","elk","gazelle")&&Je(l,"x",[[-1.08,_+.34,0,.19,.22],[-1.49,_+.16,0,.24,.18],[-1.66,_-.21,0,.01,.01]],8,r,ye),a("sunhare","snowhare")){for(let P of[-1,1])h(r,b-.13,S+.97,P*.38,.25,.86,.24),h("#fba083",b+.02,S+1,P*.38,.14,.69,.15);h(ye,-1.39,_+.27,0,.49,.51,.49)}if(a("pangolin")){for(let P=-3;P<=3;P++)for(let Y of[-1,0,1])l.part("cone",P%2?"#945939":"#d89349",P*.38,_+.77-Y*Y*.28,Y*.51,.42,.82,.46);f(r,[-1,_,0],[-2.8,.38,0],.39)}if(a("glowmoth"))for(let P of[-1,1])h("#30cfbe",.22,.39,P*.87,.93,.19,.89),h("#fff68c",.28,.53,P*1.09,.34,.1,.35),f(Oe,[.83,.53,0],[1.44,1.13,.45*P],.05);if(a("redpanda")){for(let P of[-1,1])h(ye,b+.21,S+.28,P*.54,.27,.18,.16);for(let P=0;P<7;P++)h(P%2?ye:r,-1.34-P*.27,_+.13*P,0,.39,.37,.37)}if(a("shellback")){h("#008377",-.15,_+.39,0,1.29,.91,.89);for(let P=-1;P<=1;P++)l.part("cone","#ffb47d",P*.5,_+1.29,0,.23,.81,.27)}if(v)for(let P=-1;P<=1;P++)h(r,P*.69,_+.43,0,.74,.76,.91);if(a("camel","bison","yak","muskox")&&h(r,a("camel")?-.2:.58,_+.59,0,.82,.83,.74),a("lion")){u("#84391f",.72,S,0,.51,.99,.99);for(let P=0;P<12;P++){let Y=P*Mo/6;l.tri([1,S+.61*yn(Y-.42),.61*Ie(Y-.42)],[1,S+.61*yn(Y+.42),.61*Ie(Y+.42)],[.48,S+1.28*yn(Y),1.28*Ie(Y)],P%2?"#c25a24":"#89341e")}}if(a("tortoise")){u("#754123",-.17,_+.18,0,1.28,.73,.99);for(let P of[-1,1])for(let Y=-1;Y<=1;Y++)h("#cc943d",Y*.61-.19,_+.67-.15*Y*Y,P*.46,.36,.18,.32)}if(a("horse","donkey")&&f(Oe,[.24,_+.55,0],[1,S+.36,0],.28),a("fox","raccoon","cat","monkey","dog","coyote","gecko","monitor","horse","donkey","lion")){let P=p?.22:a("horse","donkey")?.54:_+1.02,Y=[];for(let G=0;G<8;G++){let k=a("raccoon")&&G%2?Oe:a("fox")&&G>3?ye:a("horse","donkey")?C:r,M=a("fox","raccoon")?.21+.21*Ie(G*.6):.19,R=G===7?.012:G===6?.12:M;Y.push([-1.18-G*.23,_+(P-_)*G/7-.31*Ie(G*.5),.17*Ie(G*.7),R,R,k])}Je(l,"x",Y,8,r)}}o.add(l.finish(),c[0].finish(),c[1].finish());let d=o.children[0].material.clone();for(let m of o.children)m.material=d;let g=new i;if(e)for(let m of[-1,1])g.tri([0,0,0],[m*.5,.13,-1.2],[m*.32,0,-3.2],"#a9ffff");else for(let m=-1;m<=1;m++)g.part("cone","#ffdf99",m*.46,.52,0,.18,1.2-.25*Math.abs(m),.17);let x=g.finish();return x.material=x.material.clone(),x.position.y=e?0:a("monitor","tortoise","gecko")?.81:a("llama","alpaca","camel","horse","donkey","deer","elk","gazelle")?2.55:1.97,o.add(x),o.userData.base=o.scale.x,o}function af(i,t,e,n){let s,r=[],a,o=[],l,c;function h(g){for(let x of r){t.remove(x),x.children[0].material.dispose(),x.children[3].material.dispose();for(let m of x.children)m.geometry.dispose()}if(s=g,a=null,o=[],r=g?q1[g.culture].split(" ").map((x,m)=>of(i,x,m===2)):[],g){let x=g.cold?"snowhare:fff7ea":g.dry?"sunhare:f6c777":["coral","palm","canal"].includes(g.type)?"shellback:57b7af":["forest","sakura","pine"].includes(g.type)?"redpanda:de5626":["spore","crystal","sky"].includes(g.type)?"glowmoth:ffee71":"pangolin:c47a41";for(let m of[1,.61]){let p=of(i,x,x.startsWith("glowmoth"));p.userData.base*=m,r.push(p)}}for(let x of r)x.visible=!1,t.add(x)}function u(g,x,m){l=x,c=m;let p=Math.round(x/384)*384,v=Math.round(m/384)*384,y=155,_=!1;for(let w of g.districts){let C=cr(x-w.x,m-w.z);C<y&&(p=w.x,v=w.z,y=C,_=w.kind==="town")}if(!_&&y===155&&(cr(p-x,v-m)>155||g.sites.some(w=>cr(p-w.x,v-w.z)<305))){a="empty",o=[];return}let S=p+","+v;if(S===a)return;a=S,o=[];let b=n.get(g)?.blocks||[];for(let w of[-1,1])for(let[C,T]of[[8,w<0?41:22],[7,5],[8,-21],[26,6],[41,-6],[62,22],[17,42],[32,-55]]){let E=p+C*w,I=v+T;if(coastDistance(g,E,I)<10||b.some(([z,F,X])=>(z-E)**2+(F-I)**2<(X+5.5)**2))continue;let B=e(g,E,I);if(!(Math.abs(B-e(g,E+3,I+3))>1.7||Math.abs(B-e(g,E-3,I-3))>1.7)){o[+(w>0)]=[E,I];break}}o[2]=[p,v,_];for(let[w,C]of[[-8,59],[8,-63],[19,13],[-21,22],[14,-32],[-41,-6]]){let T=p+w,E=v+C;if(!(coastDistance(g,T,E)<17||b.some(([I,B,z])=>cr(I-T,B-E)<z+10))&&!(Math.abs(e(g,T+5,E)-e(g,T-5,E))>3)){o[3]=[T,E],o[4]=[T+4,E+2];break}}}let f=0,d;return(g,x,m,p,v=or)=>{f+=Math.min(.25,Math.max(0,g-(d??g)))*v.speed,d=g;let y=f,_=x?.culture?x:null;if(_!==s&&h(_),!_)return;let S=m-_.x,b=p-_.y;(!a||cr(l-S,c-b)>12)&&u(_,S,b);for(let w=0;w<r.length;w++){let C=r[w],T=o[w];if(C.visible=!!T,!T)continue;let[E,I]=T,[B,z,F,X]=C.children,{dark:P,magic:Y,play:G,power:k}=v,M=.5+.5*Ie(2*y+w),R=B.material;if(R.color.setRGB(1,1,1).lerp(v.stone,k*.61),R.emissive&&R.emissive.copy(v.glow).multiplyScalar((.018+.058*M)*k),X.visible=k>.07,X.scale.setScalar(k*(.86+.17*M)),X.material.emissive&&X.material.emissive.copy(v.glow).multiplyScalar(.46+.54*M),C.scale.set(1+G*.21,1+P*.41+G*.12*Ie(y*6),1+G*.21).multiplyScalar(C.userData.base),w===2||C.name==="glowmoth"){let D=y*.38+_.id+w,V=w>2?4:T[2]?6:22,N=E+V*Ie(D),q=I+(w>2?4:22)*yn(D);C.position.set(_.x+N,e(_,N,q)+(w>2?4:T[2]?10:32)+2*Ie(2*D),_.y+q),C.rotation.set(.16,Math.atan2(22*Ie(D),V*yn(D)),.04*yn(D),"YXZ"),z.rotation.x=Ie(7*y)*(.44+.29*yn(D*3)),F.rotation.x=-z.rotation.x}else{let D=y*(w?.53:.42)+(w>2?w*.3:w*Mo)+_.id*.5,V=E+1.84*Ie(D),N=I+2.53*yn(D),q=Ie(y*(w?6:5)+w);C.position.set(_.x+V,e(_,V,N),_.y+N),C.rotation.y=Math.atan2(2.53*Ie(D),1.84*yn(D)),C.position.y+=Y*(.46+.42*Ie(y*3+w))+G*Math.abs(q)*.74,B.position.y=.056*q*q,B.rotation.z=.047*Ie(2*D),z.position.x=.18*q,F.position.x=-z.position.x,z.position.y=.13*Math.max(0,yn(y*(w?6:5)+w)),F.position.y=.13*Math.max(0,-yn(y*(w?6:5)+w))}}}}var{sin:Kt,cos:kn,PI:lf,hypot:Ds,atan2:Xc}=Math,ve="#ffbd35",Ve="#fff5cb",Ke="#132039",Gi="#83ffed",cf="#a52e46",qc={dragon:[3,16,36,40,41,42,44,45,62,66,100,107],griffin:[8,9,10,18,34,35,52,72,73,98,113],unicorn:[0,15,17,31,32,39,75,77,92,95,110,114]};function So(i){return Object.keys(qc).find(t=>qc[t].includes(i.id))}var Y1={mermaid:[22,68],whale:[7,19,24,26,32,61,70,99,114],shark:[4,13,49,56,84,104,107],serpent:[2,27,43,66,102],kraken:[16,36,78,97],isleback:[10,48,90,118]};function Z1(i,t){let e=[];for(let[n,s]of Object.entries(Y1))for(let r of s){let a=i[r];for(let o=0;o<100;o++){let l=(25+o*37)%100,[c,h]=a.points[l],u=Ds(c,h),f=n==="mermaid"?195:390,d=a.x+c*(1+f/u),g=a.y+h*(1+f/u);if(!(t(d,g).offshore<f*.81||e.some(x=>Ds(x.x-d,x.z-g)<900))){e.push({id:r,x:d,z:g,kind:n,size:n==="mermaid"?1:.85+r%6*.095});break}}}return e}function Dn(i,t){let e=t.finish();return e.castShadow=!1,i.add(e),e}function J1(i,t,e){let n=new ue,s=new i,r=(o,...l)=>s.part("round",o,...l),a=[];if(t==="mermaid"){let o=e===22?"#aa3860":"#342558",l=e===22?"#ecab85":"#88472e",c=e===22?"#147f90":"#6357db";r("#475875",0,-.45,0,4.2,2.8,3.3),r(o,0,5.44,-.62,1.49,1.96,1.14);for(let f=0;f<5;f++)r(o,1.12+f*.33,5.28-f*.66,-.53,.66,.94,.69);s.part("cliff",c,0,3.67,0,1.05,3.4,.86),r(l,0,5.96,.21,1.19,1.26,1.09),r(o,0,6.8,.01,1.34,.82,1.18),s.part("cylinder",ve,0,6.63,0,1.28,.22,1.2);for(let f of[-1,1])r(Ke,f*.44,5.97,1.21,.16,.232,.093),r(Ve,f*.42,6.07,1.28,.061,.061,.05),s.part("cone",ve,f*.73,7.2,.57,.21,1.13,.23),s.bar(c,[f*.78,4.7,0],[f*1.43,3.42,.21],.31),s.bar(l,[f*1.43,3.42,.21],[f*1.56,2,.74],.24),r(Gi,f*.99,5.54,.9,.13,.3,.13);for(let f=-2;f<=2;f++)r(ve,f*.35,4.21+.11*Math.abs(f),.84,.14,.14,.14);s.part("ball",Gi,0,7.34,.84,.35,.79,.26);for(let f=0;f<7;f++)r(f%2?c:"#36bfc7",-.32*f,2.26-.22*f,.64+f*.68,1.21-f*.12,.81-f*.06,1.04);let h=new i;for(let f of[-1,1])h.tri([-.46,0,0],[f*2.21,1,2.25],[.53,0,.33],Gi);let u=Dn(n,h);u.position.set(-1.94,1,4.6),a.push(f=>u.rotation.x=Kt(f*1.73)*.32),n.scale.setScalar(1.32)}else if(t==="kraken"){r("#78345c",0,3,0,11,15,10);for(let o of[-1,1]){r(ve,o*4,7.7,8.64,2.35,2.57,1.33),r(Ke,o*4,7.7,9.81,.83,1.93,.61),r(Ve,o*4+.29,8.48,10.32,.34,.45,.18);for(let l=0;l<4;l++)r("#fa926c",o*(1.4+l*.97),14-l*.49,6.76,.49,.77,.54);s.part("cone",cf,o*5,16,0,3,11,3)}for(let o=0;o<8;o++){let l=new i,c=o*lf/4,h=[0,-4,0];for(let f=1;f<=10;f++){let d=[0,-4+f*2.6,10*Kt(f*.33)];l.bar(f%2?cf:"#882957",h,d,3.4-.3*f),l.part("ball","#fa926c",0,d[1],d[2]-3.4+.3*f,1.45-.103*f,1.3-.08*f,.55),h=d}let u=Dn(n,l);u.position.set(Kt(c)*12,-2,kn(c)*12),a.push(f=>u.rotation.set(.23*Kt(.71*f+o),c,.32*kn(.88*f+o),"YXZ"))}}else if(t==="serpent"){for(let o=0;o<20;o++){let l=new i,c=5.2-o*.19;l.part("round","#186875",0,0,0,c,c,4.2),l.part("ball",Gi,0,.45,0,c*1.03,c*.8,1.13),l.part("cone",ve,0,c+.9,0,c*.4,4,c*.35);let h=Dn(n,l);a.push(u=>h.position.set(4*Kt(u+o*.5),13*Math.exp(-o*.3)+4.5*Kt(u*1.4+o*.61),17-o*3.55))}r("#146873",0,0,0,6.3,6.4,7.4),r("#309994",0,-1,5,5.2,3.45,6);for(let o of[-1,1]){s.bar(Ve,[o*3,3,-1],[o*6,11,-7],1.12),r(ve,o*4.1,2.24,4.48,1.7,1.4,1.2),r(Ke,o*4.2,2.2,5.47,.56,1,.53),r(Ve,o*4.23,2.56,5.96,.26,.32,.19),s.bar(ve,[o*3,-1,9],[o*12,-3,14],.39),s.bar(ve,[o*12,-3,14],[o*16,0,11],.24);for(let l=0;l<5;l++)s.tri([o*4,2-l,3],[o*4,4-l,-3],[o*(11-l*.4),6-l*2,-5],l%2?Gi:"#0897a5");for(let l=0;l<4;l++)s.part("cone",Ve,o*4,-3,l*2,.81,3,.78)}a.push(o=>n.children.at(-1).position.copy(n.children[0].position))}else if(t==="isleback"){r("#377268",0,0,0,25,10,32),r("#326148",0,4,0,24,12,28),r("#9abb49",0,11,0,18,6,21),r("#478773",0,2,29,8,6,10);for(let o of[-1,1]){r(ve,6*o,4,34,1.55,1.68,1.25),r(Ke,6.5*o,4,34.4,1.03,1.39,1.12),r(Ve,7*o,4.47,35.24,.42,.48,.37);for(let l=0;l<4;l++)r("#91c87c",o*6.4,4.62,31-l*1.7,.62,.56,.92);for(let l=0;l<2;l++)r("#52856c",o*23,0,16-34*l,15,2.34,7,o*.48)}for(let o=0;o<5;o++){let l=Kt(o*3)*11,c=kn(o*1.4)*11,h=22+Kt(o)*4;s.bar("#815034",[l,12,c],[l+2,h,c],.83);for(let u=0;u<8;u++)s.tri([l+2,h,c],[l+2+7*kn(u*.79),h-1,c+7*Kt(u*.79)],[l+2+3*kn(u*.79+.5),h+2,c+3*Kt(u*.79+.5)],u%2?"#5fba48":"#b2d946")}}else{let o=t==="whale",l=o?"#315581":"#486780";r(l,0,0,0,3.3,3,9.75),r("#c5e1e3",0,-1.53,1.46,2.92,1.84,8.37),s.part("ball",l,0,0,-8,1.82,1.8,5.33),s.tri([0,2.28,1],[0,o?3.24:7,-3],[0,1.62,-6],l);let c=new i,h=new i;for(let f of[-1,1]){if(s.tri([f*2,0,3],[f*(o?9:6),-.95,-4],[f*2,-1,-3],l),r(o?Gi:ve,2.27*f,.23,6.39,.49,.55,.55),r(Ke,2.4*f,.26,6.47,.41,.45,.46),r(Ve,2.66*f,.43,6.73,.115,.14,.13),o)for(let d=0;d<7;d++){let g=4-d*1.48,x=1.22+.42*Kt(d*1.35),m=3.3*Math.sqrt(1-(g/9.75)**2-(x/3)**2);s.part("ball","#9fdcde",f*m,x,g,.14,.24,.46)}if(c.tri([0,0,1],o?[f*6,0,-3]:[0,f*5,-3],[0,0,-2],l),!o)for(let d=0;d<3;d++)s.bar(Ke,[f*3.09,.77,d*.6+1],[f*3,-.76,d*.6+1.3],.095);if(o)for(let d=0;d<11;d++)h.part("ball","#c1faff",f*.025*d*d,1.3*d-.087*d*d,Kt(d)*.49,.19+d*.026,.53,.22+d*.04)}let u=Dn(n,c);if(u.position.z=-12,a.push(f=>{o?u.rotation.x=.5*Kt(f):u.rotation.y=.74*Kt(f*2.53)}),o){let f=Dn(n,h);f.position.set(0,2.55,3),a.push(d=>f.scale.setScalar(Math.max(.001,1.74*Kt(d*.79)-.72))),n.scale.setScalar(2.17)}}return Dn(n,s),n.userData.tick=o=>{for(let l of a)l(o)},n}function $1(i,t){let e=new ue,n=new i,s=t==="dragon",r=t==="griffin",a=t==="unicorn",o=s?"#a53243":r?"#cb712e":"#fff6dd",l=a?"#ab76e1":s?ve:Ve,c=(g,...x)=>n.part("round",g,...x),h=s?"#f89943":r?"#ffd078":"#ffe0da";if(Je(n,"z",[[0,0,-3.29,.02,.04],[0,.06,-2.95,.94,1.01],[0,.11,-2.25,1.32,1.58],[0,.07,-1.54,1.24,1.45],[0,.02,-.85,1.13,1.36],[0,-.05,.15,1.37,1.57],[0,.06,1.13,1.45,1.66],[0,.16,1.96,1.28,1.54],[0,.22,2.52,.84,1.08],[0,.22,2.94,.04,.03]],14,o,h),Je(n,"y",[[0,-.38,1.73,1.08,1],[0,.64,1.9,1.14,1.23],[0,1.28,2.03,.98,1.13],[0,2,2.34,.81,.93],[0,2.86,2.73,.76,.8],[0,3.41,3.02,.58,.49]],12,o),Je(n,"z",[[0,2.83,1.86,.03,.03],[0,2.9,2.27,.93,.93],[0,2.91,2.97,1.14,1.19],[0,2.91,3.48,1.13,1.18],[0,2.76,3.96,.974,1.04],[0,2.54,4.47,.79,.76],[0,2.28,4.93,.78,.66,a?"#f7d5cc":o],[0,2.25,5.31,.62,.5,a?"#efb7bd":o],[0,2.25,5.47,.05,.03,a?"#efb7bd":o]],14,r?Ve:o),r&&(n.part("ball",ve,0,2.57,4.61,.89,.7,1.17),n.part("cone",ve,0,2.19,5.21,.38,1.22,.43)),a){let g=[];for(let x=0;x<=24;x++){let m=.36*(1-x/24)*(x%4===1?.79:1);g.push([0,3.84+x*.12,3.74+x*.031,m,m,x%4===1?Ve:x%4===2?"#e68532":ve])}Je(n,"y",g,8,ve);for(let x of[-1,1])for(let m=0;m<6;m++){let p=3.88-m*.44,v=2.5-m*.364,y=x*(.66-.035*m);Je(n,"z",[[0,p-.23,v+.43,.45,.38],[y,p,v,.54,.51],[y*1.36,p-.15,v-.55,.51,.45],[y*1.25,p-.57,v-1.05,.42,.34],[y*.91,p-1.06,v-1.33,.26,.26],[y*.89,p-1.4,v-1.97,.012,.012]],7,["#9561d1","#c882ea","#5bc3f3"][m%3],"#6451b1")}}if(!a)for(let g=0;g<6;g++){let x=3.88-g*.58,m=2.56-g*.39,p=a?["#9f6eff","#44b9ed","#f692bb"][g%3]:s?ve:Ve;for(let v of[-1,1]){let y=[0,x,m],_=[v*.9,x-.42,m-.12],S=[v*(s?.15:.83),x+(s?.95:-.78),m-(s?1.37:1.83)];n.tri(y,_,S,p),n.tri(_,S,[v*.57,x-1,m+.13],a?"#7249bd":s?"#d84a2b":"#efa951")}}let u=[];for(let g of[-1,1]){if(c(Ke,g*.95,3.1,3.83,.26,.37,.29),c(a?"#2094be":ve,g*1.03,3.04,3.93,.194,.272,.211),c(Ke,g*1.07,3.12,3.98,.141,.213,.17),c("#ffffff",g*1.137,3.22,4.103,.079,.093,.073),n.tri([g*.67,3.39,4.28],[g*1.21,3.41,3.61],[g*1.36,s?3.88:3.59,3.4],Ke),!r){c(Ke,g*.43,2.49,5.34,.092,.089,.115);for(let x=0;x<3;x++)n.part("ball",s?ve:Gi,g*1.097,2.66+.096*x,3.38-.24*x,.073,.087,.105)}if(s){n.bar(Ve,[g*.56,3.69,2.64],[g*1.56,4.79,1.39],.29),n.bar(Ve,[g*1.56,4.79,1.39],[g*1.88,5.63,.24],.174);for(let x=0;x<4;x++)n.tri([g*.93,3-x*.36,2.94],[g*.83,3.56-x*.36,2.16],[g*2.43,3.94-x*.69,1.48],x%2?ve:"#e55736")}Je(n,"y",[[g*.67,3.49,2.64,.4,.45],[g*.72,4,2.68,.39,.29],[g*.88,4.64,2.61,.22,.21],[g*.99,4.98,2.58,.01,.01]],8,s?Ve:o),n.tri([g*.56,3.94,2.98],[g*.94,3.93,2.97],[g*.942,4.78,2.75],s?Ke:"#ef9a90");for(let x=0;x<2;x++){let m=new i,p=s?Ke:ve;Je(m,"y",[[0,.88,0,.29,.39],[0,.27,0,.58,.83],[0,-.49,x?-.13:.21,.51,.68],[0,-1.16,x?-.11:.33,.396,.44],[0,-1.7,x?.09:-.24,.289,.36],[0,-1.91,x?.071:-.28,.32,.347],[0,-2.56,-.05,.222,.229],[0,-2.78,-.03,.294,.26,l],[0,-2.94,.048,.33,.33,h],[0,-3.1,.16,.392,.43,p],[0,-3.37,.24,.44,.57,p],[0,-3.38,.23,.02,.02,p]],9,o);let v=Dn(e,m);v.position.set(g*.84,-.4,x?1.94:-1.96),u.push(y=>v.rotation.x=a?g*(x?1:-1)*.36*Kt(y*3):.91+.12*Kt(y*2+x))}if(!a){let x=new i;for(let p=0;p<9;p++){let v=w=>[g*(4+7*Kt(w*.26)),1.52*Kt(w*.48),3-w*.95],y=w=>[0,0,1.6-.42*w],_=v(p),S=v(p+1);x.tri(y(p),_,y(p+1),o),x.tri(y(p+1),_,S,s?"#da5242":"#90432c"),x.tri(_,[_[0]+g*1.22,_[1]-.15,_[2]-1.17],S,r?Ve:ve);let b=[g*3.96,.49,1.17];if(r){let w=[_[0]+g*.91,_[1]-.02,_[2]-.74];x.tri(b,_,w,"#e59a46"),x.tri(b,w,S,p%2?Ve:"#ffd99a")}else x.tri(y(p),[_[0]*.72,_[1]*.72+.04,_[2]*.72],y(p+1),"#ee6d35");p%2===0&&x.bar(s?Ke:ve,y(p),_,.094)}let m=Dn(e,x);m.position.y=.84,u.push(p=>m.rotation.z=g*(.22+.6*Kt(p*(s?1.8:2.7))))}}let f=new i;if(a)for(let g=-1;g<=1;g++){let x=.41*g;Je(f,"y",[[0,.78,0,.36,.43],[x,.57,-.63,.44,.49],[1.4*x,.15,-1.04,.46,.56],[1.56*x,-.74,-1.37,.46,.6],[1.45*x,-1.6,-1.41,.43,.56],[x,-2.18,-1.71,.36,.514],[x,-2.55,-2.22,.26,.33],[1.5*x,-2.43,-2.91,.01,.01]],9,["#5bc3f3","#9661d9","#f18fc4"][g+1])}else for(let g=0;g<(s?12:6);g++){let x=.85-g*(s?.052:.09);f.part("ball",a?["#9f6eff","#44b9ed","#f692bb"][g%3]:o,0,a?-g*.51:.19*g,-g*(a?.27:.78),x,x,.98),s&&f.part("cone",ve,0,.19*g+x,-g*.78,.47,1.42,.47)}let d=Dn(e,f);return d.position.z=-2.46,Dn(e,n),e.userData.tick=g=>{d.rotation.y=.36*Kt(g*1.86);for(let x of u)x(g)},e}function j1(i,t){let e=[];for(let s=0;s<14;s++){let r=new ue;for(let a of[-1,1]){let o=new t;o.tri([0,0,.41],[a*1.39,.16,.22],[0,0,-.63],s%3?Ke:Ve),o.tri([0,0,-.63],[a*1.39,.16,.22],[a*2.2,0,-.6],Ke),Dn(r,o)}i.add(r),e.push(r)}let n=Math.random()*113;return(s,r,a,o)=>{let l=(s+n)/34,c=Math.floor(l),h=l-c,u=Kt(c*517+n)*lf,f=kn(u),d=Kt(u),g=7+Math.floor(8*(.5+.499*Kt(c*183+n)));for(let[x,m]of e.entries()){if(m.visible=x<g&&h<.39,!m.visible)continue;let p=(h-.19)*1570-6*x,v=(x%2?1:-1)*(3+x*3)+Kt(c+n)*60;m.position.set(r+f*p-d*v,a+36+Kt(x*4.2)*6+1.37*Kt(s+x),o+d*p+f*v),m.rotation.y=Xc(f,d),m.children[0].rotation.z=.66*Kt(s*10+x),m.children[1].rotation.z=-m.children[0].rotation.z}}}function hf(i,t,e,n,s){let r=Z1(n,s),a=j1(i,t),o=new Map;function l(d,g=0){let x=d==="mermaid"?d+g:d;if(!o.has(x)){let p=d in qc?$1(t,d):J1(t,d,g);i.add(p),o.set(x,p)}let m=o.get(x);return m.visible=!0,m}let c,h;function u(d,g){let x=Math.floor(d/1500),m=Math.floor(g/1500),p=Math.imul(x,73856093)^Math.imul(m,19349663);if(p!==c){c=p,h=null;let v=Math.abs(Math.sin(p*1e-4)*12345)%1,y=x*1500+750,_=m*1500+750;v<.36&&s(y,_).offshore>480&&!r.some(S=>Ds(y-S.x,_-S.z)<1100)&&(h={kind:v<.16?"shark":v<.26?"whale":v<.3?"kraken":v<.34?"serpent":"isleback",x:y,z:_,size:.72+Math.abs(p)%10*.074})}return r.find(v=>Ds(v.x-d,v.z-g)<580)||h}function f(d,g,x,m,p){a(d,x,m,p);for(let C of o.values())C.visible=!1;if(g?.culture){let C=So(g);if(!C)return;let T=g.sites.find(k=>k.kind==="town"&&Ds(k.x+g.x-x,k.z+g.y-p)<252);if(!T)return;let E=l(C),I=C==="unicorn",B=C==="dragon",z=d*(I?.39:B?.18:.26)+(I?-.71:g.id*.07),F=I?3.2:B?64:52,X=I?9:38,P=T.x+F*Kt(z),Y=T.z+(I?20:-22)+X*kn(z),G=I?1.04:B?2.37:1.74;E.scale.setScalar(G),E.position.set(g.x+P,e(g,P,Y)+(I?3.87:B?58+6*Kt(z*2):49+4*Kt(z*2)),g.y+Y),E.rotation.set(0,Xc(F*kn(z),-X*Kt(z)),I?0:-.2,"YXZ"),E.userData.tick(d);return}if(g)return;let v=u(x,p);if(!v)return;let y=Ds(v.x-x,v.z-p);if(y>560)return;let{kind:_,size:S}=v,b=l(_,v.id),w=d*(_==="shark"?.34:.13);if(_==="mermaid")b.position.set(v.x,.19*Kt(d*1.72),v.z),b.rotation.y=.25*Kt(d*.71);else{let C=_==="shark"||_==="whale"||_==="serpent";b.scale.setScalar(S*(_==="whale"?2.17:1));let T=C?31*Kt(w):0,E=C?12*kn(w):0;b.position.set(v.x+T,(_==="shark"?-1.45:0)+S*.92*Kt(d*1.14)-Math.max(0,y-410)*.35,v.z+E),b.rotation.y=C?Xc(31*kn(w),-12*Kt(w)):.29*Kt(d*.44)}b.userData.tick(d)}return f.sites=r,f}var{sin:fn,cos:Ln,hypot:K1,PI:ff}=Math;function uf(i,t,e){function n(v){let y=new t,_=v?"#172238":"#407599",S="#e1fdff";y.part("round",_,0,0,0,1.12,1,3),y.part("round",S,0,-.41,.55,.92,.67,2.43),v||y.part("ball",_,0,-.17,2.99,.49,.29,.86),y.part("ball",_,0,0,-2.47,.59,.48,1.85),y.tri([0,.9,.55],[0,v?3:1.87,-1.14],[0,.71,-1.28],_);for(let b of[-1,1])y.tri([0,0,-3],[b*1.74,0,-4.3],[0,0,-4.14],_),y.tri([b*.8,0,1.1],[b*2,-.65,-.67],[b*.9,-.47,-.47],_),y.part("ball",v?S:"#142336",b*.87,.16,1.77,.105,v?.27:.09,v?.53:.13);return y.finish()}let s=[n(!1),n(!1),n(!0)];s[2].scale.setScalar(1.96);let r=new t;r.part("ball","#48d9ed",0,0,0,.26,.36,.94);for(let v of[-1,1])r.tri([0,0,.45],[v*1.05,.32,-.7],[0,0,-.4],"#b6fffa"),r.tri([0,0,-.55],[0,v*.43,-1.41],[0,0,-1.19],"#ffb548");let a=r.finish(),o=Array.from({length:8},()=>a.clone()),l=new t;l.part("ball","#ff5631",0,.42,0,.81,.41,.59);for(let v of[-1,1]){for(let y=-1;y<=1;y++)l.bar("#cd361c",[v*.42,.34,y*.24],[v*1.22,0,y*.53],.094);l.part("ball","#ff7431",v*.81,.61,.64,.32,.31,.35),l.part("ball","#2f1e28",v*.25,.74,.31,.11,.15,.11)}let c=l.finish();function h(v){let y=new ue,_=["#ff9930","#66edf7","#36253c"][v];for(let S of[-1,1]){let b=new t,w=[.66,.98,1.67][v];b.tri([0,0,.34],[S*w,0,.64],[S*w*.7,0,-.22],_),b.tri([0,0,.36],[S*w*.71,0,-.22],[0,0,-.62],_),b.tri([0,0,.34],[S*w,0,.64],[S*w*.92,0,.83],v===1?"#dafefe":"#372036"),b.part("ball","#272535",0,0,0,.08,.09,v===1?.81:.44),y.add(b.finish())}return y}let u=[h(0),h(1),h(2)],f=[...s,...o,c,...u];for(let v of f)i.add(v),v.visible=!1;let d,g,x,m,p;return(v,y,_,S,b,w,C)=>{for(let G of f)G.visible=!1;if(y?.type==="ridge")return;let T=K1(_-d,S-g);if((y!==x||d===void 0||T>(y?48:168))&&(p=v,d=_,g=S,x=y,m=w),!y){if(C<220)return;let G=7*Math.max(0,1-(v-p)*2,((T||0)-96)/60),k=Ln(d*8e-4+g*4e-4)>.32;for(let[M,R]of o.entries()){let D=(v+d*.003+g*.005+100)%8.3-M*.107;if(D>1.28||D<0)continue;let V=23+9*D+M*.8,N=9+6*fn(M*2.3),q=9.6*D*(1.28-D)-.37-G;R.visible=q>-.64,R.position.set(d+V*Ln(m)-N*fn(m),q,g+V*fn(m)+N*Ln(m)),R.rotation.set(-Math.atan2(9.6*(1.28-2*D),9),ff/2-m,0,"YXZ")}for(let M=0;M<3;M++){if(M===2?!k:M<2&&k)continue;let R=s[M],D=v*(M===2?.64:1.34)+M*.49,V=34+25*fn(D*.51)+M*5,N=18*Ln(D*.51)-M*7,q=fn(D)*(M===2?2.7:3.64)-G;q<-.95||(R.position.set(d+V*Ln(m)-N*fn(m),q,g+V*fn(m)+N*Ln(m)),R.rotation.set(-.55*Ln(D),ff/2-m+Math.atan2(18*fn(D*.51),25*Ln(D*.51)),0,"YXZ"),R.visible=!0)}return}let E=d-y.x,I=g-y.y;if(coastDistance(y,E,I)<36){let G=E+5*Ln(v*.81),k=I+5*fn(v*.63);coastDistance(y,G,k)>2&&!quay(y,G,k)&&!y.cold&&(c.visible=!0,c.position.set(y.x+G,e(y,G,k),y.y+k));return}if(y.cold)return;let z=b>.47?2:y.wet?1:0,F=v*(z===2?1.28:.71),X=u[z],P=E+10*fn(F),Y=I+7*Ln(F*.71);X.position.set(y.x+P,e(y,P,Y)+(z===2?11:2.5)+fn(F*2),y.y+Y),X.visible=!0,X.rotation.y=Math.atan2(10*Ln(F),-4.97*fn(F*.71)),X.children[0].rotation.z=.83*fn(v*(z===1?36:13)),X.children[1].rotation.z=-X.children[0].rotation.z}}function df(i,t,e,n,s,r,a,o){let{x:l,z:c}=e,h=e.kind==="capital",u=["forest","pine","snow","crystal"].includes(t.type),f=["han","edo"].includes(t.culture),d=["chola","stone","swahili","roma","wind","rus"].includes(t.culture),[g,x,m,p,v]=zn(t),y="#ffbd40",_="#774434",S="#384157",b=(X,P)=>n(l+X,c+P),w=(X,P,Y,G,k,M,R)=>i.part("box",X,l+P,Y,c+G,k,M,R),C=(X,P,Y)=>i.blocks.push([l+X,c+P,Y]),T=(X,P,Y,G,k,M)=>i.part("cylinder",X,l+P,Y,c+G,k,M,k);function E(X,P,Y){T(_,X,P+5,Y,.28,12),i.tri([l+X,P+11,c+Y],[l+X+11,P+9,c+Y+2],[l+X,P+5,c+Y],"#e43528")}if(e.kind==="port"){a(i,t,l,c,n,s,r),r&&o(i,l,c,n,t);let X=e.shore-c,P=e.sign;w(_,0,1.85,X+26*P,14,1,100);for(let Y=-24;Y<76;Y+=2){let G=X+P*Y;if(r&&w(Y%4?"#ba814c":"#cf9359",0,2.39,G+1*P,14,.12,1.92),Y%12===0)for(let k of[-1,1])T(_,6.8*k,0,G,.73,8),r&&T("#f7d392",6.8*k,3.4,G,.81,.72)}for(let Y of[-1,1]){let G=Y*24,k=P*86,M=b(G,k);sn(i,t,l+G,M,c+k,-Y*Math.PI/2,1.08,r,!1,"shed"),C(G,k,12);for(let R=0;R<4;R++){let D=Y*(12+5*(R%2)),V=(101+5*Math.floor(R/2))*P;w("#ce8842",D,b(D,V)+1.8,V,4,4,4),w(_,D,b(D,V)+2,V,4.2,.5,4.2)}E(Y*6,4,X+P*72)}return}if(e.kind==="farm"){let X=b(0,-45);sn(i,t,l,X,c-45,0,1.36,r,!1,"shed"),C(0,-45,17);for(let P of[-1,1]){for(let Y=0;Y<5;Y++){let G=P*(17+Y*13);w(u?"#935933":"#ae733f",G,b(G,23)+.08,23,11,.3,96);for(let k=0;k<7;k++){let M=k*14-20,R=b(G,M);if(T(_,G,R+3,M,.85,8),i.part(u?"cone":"ball",u?"#235b49":t.dry?"#71973a":"#5f9c31",l+G,R+8,c+M,5,u?17:5,5),r&&!u)for(let D=-1;D<=1;D++)i.part("ball","#ff7531",l+G+D*2,R+7,c+M+4,.88,.88,.88)}}for(let Y of[1,3])w(_,P*44,b(0,75)+Y,75,68,.5,.7);for(let Y=0;Y<=6;Y++)w(_,P*(10+Y*11),b(0,75)+1.9,75,1,4,1)}return}let I=b(0,0);function B(X,P,Y,G){let k=b(X,P);if(T(g,X,k+Y/2-2,P,G,Y+5),C(X,P,G+.7),T(x,X,k+Y,P,G*1.1,3),i.part(d?"round":f?"roof":"cone",m,l+X,k+Y+(d?2:G),c+P,G*1.29,G*(d?1.22:2.3),G*1.29),r)for(let M=0;M<8;M++){let R=M*Math.PI/4;i.part("box",S,l+X+Math.sin(R)*G,k+Y-7,c+P+Math.cos(R)*G,1.7,6,.75,R)}E(X,k+Y+G*(d?1.18:1.88),P)}let z=h?-104:-30,F=h?2.5:1.82;if(sn(i,t,l,b(0,z),c+z,0,F,r,!0),C(0,z,F*10.5),h){for(let X of[-1,1])B(X*43,z,46,11);for(let X of[-1,1]){for(let P of[-24,104]){let Y=X*98;a(i,t,l+Y,c+P,n,s,r),r&&o(i,l+Y,c+P,n,t)}w(g,X*187,I+12,0,8,25,374),w(g,X*100,I+12,187,174,25,8),w(g,X*94,I+12,-187,188,25,8);for(let P=-180;P<=180;P+=8)if(C(X*187,P,6),C(P,-187,6),Math.abs(P)>13&&C(P,187,6),w(x,X*187,I+26,P,9,5,4),X>0)for(let Y of[-187,187])w(x,P,I+26,Y,4,5,9);for(let P of[-187,187])B(X*187,P,42,13);B(X*22,187,39,12)}if(r)for(let X of[-1,1]){for(let P of[4,21,23])w(x,X*105,I+P,191.1,153,P===21?.64:1.31,.94),w(x,X*191.1,I+P,0,.94,P===21?.64:1.31,362);for(let P=0;P<4;P++){let Y=X*(48+P*36);w(x,Y,I+10,191,4.7,26,3.5),w(m,Y,I+22,191,6,1.38,4.52),w(p,Y,I+16,192.95,2.76,9,.46),i.tri([l+Y-1.38,I+11.5,c+193.2],[l+Y,I+8.44,c+193.2],[l+Y+1.38,I+11.5,c+193.2],p);for(let G of[-1,1])i.tri([l+Y,I+18,c+193.4],[l+Y+G,I+15,c+193.4],[l+Y,I+12,c+193.4],G>0?y:v)}}w(p,0,I+24,187,33,14,10),w(y,0,I+25,192,6,7,1)}else for(let X of[-1,1])for(let P=0;P<6;P++){let Y=X*26,G=P*12+6;w("#316538",Y,b(Y,G)+1.6,G,6,3.5,12),i.part("ball","#639642",l+Y,b(Y,G)+4,c+G,3,4,3)}}var{PI:be,sin:te,cos:ze}=Math,Bn=2*be,$t="#ffbe3f",bn="#fff2a3",Pe="#121733",rn="#1d4265",Yc="#f32c23",ke="#6a3026",li="#a1502e",Ls="#197d85",Q1="#fff1c7";function Ee(i,t,e,n,s,r){i.tri(t,e,n,r),i.tri(n,s,t,r)}function wo(i,t,e){for(let n=0;n<8;n++){let s=n*be/4,r=(a,o)=>t(te(a)*e*o,ze(a)*e*o);i.tri(r(s-.39,.31),r(s,n%2?.68:1),r(s,0),bn),i.tri(r(s,0),r(s,n%2?.68:1),r(s+.39,.31),$t)}}function pf(i,t,e){let n=t.finish();i.add(n);let s=n.geometry.attributes.position,r=s.array.slice();n.frustumCulled=!1,i.userData.tick=(a,o)=>{if(!i.visible)return;let l=a*(o?8:4);for(let c=0;c<s.count;c++){let h=r[c*3],u=r[c*3+1],f=r[c*3+2],d=e?-h/6:(-.58-f)/3,g=te(l-6*d)*d;e?s.setXYZ(c,h,u+.24*g,f+.73*g):s.setXYZ(c,h+.38*g,u+.23*g+(o?.7:0)*d,f)}s.needsUpdate=!0,n.geometry.computeVertexNormals()}}function mf(i,t){let e=new t.Group,n=new t.Group,s=[],r=[],a=[],o=[];e.add(n),n.position.y=.54,n.scale.set(.918,1,.918);let l=new i,c=new i,h=new i,u=new i,f="#ffb888",d="#d36b55",g="#221b38",x="#493254",m="#956080",p="#15244a",v="#147a8c",y="#40dfd3",_="#d51a40",S="#8d183e",b="#ffefd4";function w(k,M,R=10){let D=([V,N,q,Q],at)=>[N*te(at*Bn/R),V,Q+q*ze(at*Bn/R)];for(let V=1;V<M.length;V++)for(let N=0;N<R;N++){let q=M[V-1],Q=M[V];Ee(k,D(q,N),D(q,N+1),D(Q,N+1),D(Q,N),q[4])}}function C(k,M,R,D,V){let N=k.finish();return N.position.set(R,D,V),M.add(N),N}w(l,[[2.43,0,0,0,p],[2.64,.61,.43,0,p],[3,.56,.39,0,rn],[3.27,.51,.38,0,p],[4.13,.72,.46,0,rn],[4.48,.79,.39,0,p],[4.6,.31,.27,0,f],[5,.26,.26,0]],12);for(let k of[-1,1]){l.tri([0,3.38,.45],[k*.44,4.49,.4],[0,4.5,.5],b),l.tri([0,3.38,.45],[k*.66,4.11,.3],[k*.44,4.49,.4],v),l.bar($t,[0,3.38,.46],[k*.44,4.49,.41],.034),l.part("round",v,k*.74,4.35,0,.36,.23,.38),l.part("ball",$t,k*.74,4.45,.02,.35,.15,.39);for(let Q=0;Q<3;Q++)l.part("ball",$t,k*(.18+.09*Q),3.49+.2*Q,.425,.059,.064,.052);for(let Q=-3;Q<=3;Q++){let at=Q*.46,gt=(vt,O)=>[k*(.74+.356*ze(vt)),4.4-O,.38*te(vt)];l.tri(gt(at-.23,0),gt(at+.23,0),gt(at,.34+.04*ze(Q*be)),Q%2?$t:bn)}let M=new i,R=new i,D=new i,V=new i;w(M,[[-1.72,.168,.16,.08,Pe],[-1.55,.197,.19,.065,p],[-1.26,.19,.202,.034,rn],[-1.13,.207,.204,.017,p],[-.64,.263,.294,0,p],[-.23,.288,.336,0,Pe],[.12,.217,.22,0]]),w(R,[[-1.58,.17,.184,0,ke],[-1.41,.16,.194,0,li],[-1.29,.19,.21,0,Pe],[-1.22,.2,.222,0,ke],[-.83,.249,.262,-.047,ke],[-.54,.231,.25,-.041,li],[-.5,.256,.29,-.028,$t],[-.455,.27,.3,-.029,ke],[-.322,.286,.29,-.015,Pe],[-.29,.199,.185,0,p],[.084,.185,.175,0]]),R.part("round",ke,0,-1.525,.146,.222,.215,.455),R.part("round",Pe,0,-1.672,.148,.235,.108,.476),R.part("box",$t,k*.196,-1.251,0,.046,.122,.18);for(let Q=0;Q<4;Q++){let at=-.62-.139*Q;R.bar(li,[k*.103,at,.19],[-k*.103,at-.117,.196],.026)}let N=C(M,e,k*.285,3.38,0);N.rotation.z=k*.034,s.push(N),a.push(C(R,N,0,-1.61,.065)),w(D,[[-1.14,.16,.181,0,rn],[-1.025,.193,.194,0,Pe],[-.94,.196,.208,0,rn],[-.89,.23,.23,0,p],[-.54,.211,.216,0,rn],[-.28,.279,.285,0,p],[0,.25,.25,0,p],[.16,.1,.13,0]]),w(V,[[-1.063,.127,.16,0,ke],[-.824,.123,.153,0,$t],[-.793,.14,.165,0,Ls],[-.439,.211,.203,0,$t],[-.398,.22,.209,0,ke],[-.293,.227,.224,0,p],[-.244,.174,.17,0,rn],[.097,.183,.172,0]]);for(let Q=0;Q<3;Q++)V.part("ball",bn,k*.18,-.467-.11*Q,.042,.04,.046,.045);V.part("round",ke,0,-1.01,0,.146,.203,.194),V.part("ball",$t,k*.138,-.989,0,.042,.103,.104);for(let Q=0;Q<4;Q++){let at=.13-.083*Q;V.bar(f,[0,-1.102,at],[-k*.056,-1.303+.024*Math.abs(Q-1),at+.024],.044)}V.bar(f,[-k*.076,-.953,.126],[-k*.123,-1.114,.191],.069);let q=C(D,n,k*.763,4.332,0);q.rotation.z=k*.113,r.push(q),o.push(C(V,q,0,-1.012,0))}w(l,[[2.79,.65,.48,0,S],[2.96,.662,.5,0,_],[3.15,.6,.48,0,ke],[3.38,.6,.46,0,$t],[3.42,.56,.44,0]]),l.part("box",$t,.05,3.265,.5,.48,.27,.084),l.part("box",ke,.05,3.265,.56,.31,.132,.06),l.bar(ke,[-.57,4.41,-.39],[.52,3.15,-.41],.105),l.part("box",ke,.55,2.99,-.39,.53,.54,.35,-.36),l.part("box",li,.55,3.12,-.41,.56,.29,.4,-.36),l.part("ball",$t,.61,3.06,-.61,.076,.08,.053),w(l,[[4.27,.49,.51,0,S],[4.47,.74,.62,0,_],[4.61,.63,.58,0,"#fc4750"],[4.78,.56,.52,0,S],[4.71,.25,.24,0]]),l.part("ball",_,.46,4.57,-.49,.3,.28,.27),l.part("ball",p,-.26,4.48,.59,.26,.245,.13),wo(l,(k,M)=>[k-.26,M+4.48,.74],.225);let T=k=>[-.87+.96*k,2.68+1.096*k,-.565-.057*k];for(let[k,M,R,D]of[[0,1,.169,ke],[0,.1,.192,$t],[.8,.85,.19,$t],[.92,1,.192,$t],[1,1.11,.131,b],[1.11,1.16,.132,bn]])l.bar(D,T(k),T(M),R);l.part("ball",_,-.435,3.16,-.725,.111,.109,.05);for(let k=0;k<16;k++){let M=k/15;l.part("ball",k%2?$t:bn,.16+.51*M,3.211-.142*te(be*M)+.322*M,.51-.263*M*M,.043,.038,.05)}l.part("round",y,.396,3.106,.48,.061,.116,.065);let E=C(l,n,0,0,0);w(c,[[.03,.08,.1,.36,d],[.17,.36,.36,.29,f],[.41,.638,.568,.16,f],[.8,.765,.702,.07,f],[1.19,.739,.72,.02,f],[1.5,.55,.5,0,g],[1.66,0,0,0]],16),c.part("round",g,0,.964,-.191,.84,.911,.78);let I=(k,M,R=0)=>[k,M,.783-.58*k*k+R];for(let k of[-1,1]){let V=function(N,q,Q,at,gt,vt){let O=Z=>R(N+ze(Z)*Q,q+te(Z)*at,gt);for(let Z=0;Z<14;Z++)h.tri(R(N,q,gt+.012),O(Z*Bn/14),O((Z+1)*Bn/14),vt)};c.part("ball",f,k*.716,.61,.047,.15,.215,.15),c.part("ball",$t,k*.79,.437,.12,.088,.096,.086),c.part("cliff",y,k*.79,.28,.12,.065,.21,.072);let M=(N,q,Q=0)=>I(k*N,q,Q),R=(N,q,Q=0)=>M(N,q,Q+.021),D=(N,q,Q=0)=>R(.108+.417*N,.066*N-.035+(q?.145:-.117)*te(be*N)**.68,Q);for(let N=0;N<10;N++){let q=N/10,Q=(N+1)/10;Ee(h,D(q,0),D(Q,0),D(Q,1),D(q,1),"#fff9eb");let at=gt=>{let vt=D(gt,1,.083);return vt[1]+=.022+.038*gt,vt};Ee(h,D(q,1,.082),D(Q,1,.082),at(Q),at(q),Pe)}V(.301,.005,.131,.15,.016,Pe),V(.301,-.009,.111,.117,.032,"#007483"),V(.301,-.051,.097,.067,.048,y),V(.301,.034,.062,.094,.061,Pe),V(.3-k*.061,.07,.041,.045,.097,"#fffff5"),V(.348,-.063,.021,.02,.087,bn),h.tri(R(.399,.13,.082),R(.472,.067,.08),R(.599,.142,.051),Pe),h.tri(R(.429,.119,.083),R(.508,.059,.081),R(.557,.179,.049),Pe),c.tri(M(.101,.969,.014),M(.432,1.065,.013),M(.285,.969,.025),g),c.tri(M(.285,.969,.025),M(.432,1.065,.013),M(.592,1.02,.003),g);for(let N=0;N<3;N++){let q=.38+N*.056;c.tri(M(q,.569,.01),M(q+.029,.616,.011),M(q+.045,.614,.016),"#ec917e")}}c.tri([0,.79,.77],[-.056,.565,.786],[.023,.543,.882],d),c.tri([0,.79,.77],[.023,.543,.882],[.057,.567,.779],"#ffd7a0");for(let k=0;k<8;k++){let M=(N,q)=>I(.357*N-.174,.365+.063*(2*N-1)**2+.023*N-(1-N)*N*q,-.024),R=k/8,D=(k+1)/8;Ee(c,M(R,0),M(D,0),M(D,.302),M(R,.302),"#7f283d");let V=N=>{let q=M(N,.138);return q[2]+=.014,q};c.tri(M(R,0),M(D,0),V((R+D)/2),b)}function B(k,M,R,D,V,N){let[q,Q,at]=k,gt=[q+(M[0]-q)*.39+D,Q+(M[1]-Q)*.42,at+(M[2]-at)*.39+V],vt=W=>[gt[0]+W*R*V/.22,gt[1],gt[2]-W*R*D/.22],O=vt(-1),Z=vt(1),K=[gt[0]+D*.43,gt[1],gt[2]+V*.43];c.tri(k,O,K,N),c.tri(k,K,Z,g),c.tri(O,M,K,g),c.tri(K,M,Z,N),c.tri(O,k,Z,g),c.tri(O,Z,M,g);let pt=W=>K.map((At,H)=>At+(M[H]-At)*W+(H===0?D:H===2?V:0)*.046);c.tri(O,pt(.06),pt(.19),m)}for(let k=-5;k<=5;k++){let M=be+k*.324;B([.68*te(M),1.42,.67*ze(M)-.13],[1.02*te(M+.19),.13+.23*ze(k*2),1.05*ze(M+.19)-.09],.251,.213*te(M),.213*ze(M),k%3?x:m)}for(let[k,M,R]of[[-.57,-.74,.36],[-.32,-.59,.84],[-.18,-.33,1.04],[.19,-.083,.85],[.31,.54,1.01],[.55,.733,.435]])B([k,1.61,.51],[M,R,.86-.88*M*M],.191,.05,.226,x);w(c,[[1.37,.92,.85,0,S],[1.64,.918,.86,0,_],[1.75,.89,.847,0,p],[2.05,.808,.741,0,Pe],[2.16,.04,.04,0]],14);let z=(k,M,R=0)=>{let D=.5+.5*ze(3*k),V=.73+M*(.94-.47*D);return[V*te(k),1.371+R+.585*M*M*D+.117*te(k),V*ze(k)]};for(let k=0;k<30;k++){let M=Bn*k/30,R=Bn*(k+1)/30;for(let D of[.5,1])Ee(c,z(M,D-.5),z(R,D-.5),z(R,D),z(M,D),D<1?rn:Pe);Ee(c,z(M,1),z(R,1),z(R,1,.08),z(M,1,.08),$t)}for(let k of[-1,1]){let M=k<0?-1.018:1.209;c.part("round",v,0,1.864,M,.369,.345,.112),wo(c,(R,D)=>[R,1.864+D,M+k*.128],.348)}for(let k=0;k<30;k++){let M=k*Bn/30,R=(k+1)*Bn/30;Ee(c,z(M,.851,.028),z(R,.851,.028),z(R,.906,.028),z(M,.906,.028),_),k%2===0&&c.tri(z(M,.85,.031),z(R,.85,.031),z((M+R)/2,.72,.031),$t)}let F=(k,M)=>[-.69-1.89*k+.206*te(k*be)+M,1.626+3.19*k-1.97*k*k+M*.887,-.476+.273*te(k*be)];for(let k=0;k<16;k++){let M=k/16,R=(k+1)/16;c.bar(bn,F(M,0),F(R,0),.025);for(let D of[-1,1]){let V=.393*D*te(M*be),N=.393*D*te(R*be);Ee(c,F(M,0),F(R,0),F(R,N),F(M,k%3?V:V*.39),k>12?b:D<0?v:y),c.tri(F(M,.16*V),F(R,N),F(R,.71*N),D<0?y:b)}}for(let k=0;k<10;k++){let M=(V,N)=>[-.89-1.47*V+.28*te(be*V)+N*.4,1.72+.52*V+.44*te(be*V)+N,-.66-.39*V],R=k/10,D=(k+1)/10;Ee(c,M(R,0),M(D,0),M(D,.22*te(be*D)),M(R,.22*te(be*R)),k>7?bn:_),c.tri(M(R,0),M(D,0),M(D,-.14*te(be*D)),$t)}for(let k of[-1,1])for(let M=0;M<4;M++){let R=M*.091;B([k*(.578+R),1.369,.463-R],[k*(.622+R),.496-M*.136,.521-R],.136,k*.064,.12,x)}let X=C(c,E,0,4.718,0),P=C(h,X,0,.768,0);X.scale.set(.717,.722,.721);for(let k of[-1,1]){let M=(D,V)=>[k*(.057+D*(.581+.58*V)+V*.17),2.965-V*(1.59-.36*D),-.59-.54*V+D*D*.616];for(let D=0;D<6;D++){let V=D/6,N=(D+1)/6;for(let[q,Q,at]of[[0,.69,p],[.69,.889,v],[.889,.942,$t],[.942,1,Pe]])Ee(u,M(V,q),M(N,q),M(N,Q),M(V,Q),at);u.tri(M(V,.69),M(N,.69),M((V+N)/2,.852),y)}let R=(D,V)=>[.46+D*(k===1?2.44:.85),4.558-.82*D+.16*te(D*7)+V*(1-D*.36)-(k<0?.47*D:0),-.59-D*(k===1?2.4:2.93)];for(let D=0;D<14;D++){let V=D/14,N=(D+1)/14;Ee(u,R(V,-.26),R(V,.26),R(N,.26),R(N,-.26),D===12?$t:k===1?_:S),Ee(u,R(V,.26),R(V,.31),R(N,.31),R(N,.26),D===12?b:"#ff7151")}}let Y=(k,M,R=0)=>[-.655+k*.934-M*(1.32-.61*k)+.13*te(M*be),4.547-M*(2.77-.63*k+.162*ze(k*6*be))-.145*k,-.633-M*(1.61+.22*te(k*be))+.094*ze(k*6*be)*M-R];for(let k=0;k<18;k++){let M=k/18,R=(k+1)/18,D=[0,.18,.43,.72,.79,.87,.928,.964,1];for(let V=1;V<D.length;V++){let N=D[V-1],q=D[V],Q=[p,rn,v][k%3];Ee(u,Y(M,N),Y(R,N),Y(R,q),Y(M,q),k===0||k===17?$t:V<5?Q:V===5?Ls:V===6?y:V===7?$t:Pe)}k%3===0&&u.tri(Y(M,.865,.018),Y(R,.865,.018),Y((M+R)/2,.574,.018),bn)}wo(u,(k,M)=>Y(.49+.71*k,.424-.37*M,.088),.44),pf(n,u,!1);let G=n.userData.tick;return e.userData.tick=(k,M,R)=>{if(!e.visible)return;G(k,M),P.scale.y=1-.972*Math.max(0,1-Math.abs(k%4.38-3.91)*12),X.rotation.y=(M?.036:.164)*te(k*1.42),X.rotation.z=.039*te(k*1.32)+(M?.045*s[0].rotation.x:0),X.rotation.x=M?.038*te(k*9):.047*te(k*1.84),E.position.y=.029*te(k*2.55);let D=M?R===void 0?s[0].rotation.x/.69:te(R):0,V=.69*Math.abs(D),N=Math.min(1,Math.max(0,(V-.28)/.22)),q=1.61*(1-ze(V))+1.67*(1-ze(.31*V))+.046*V+.19*Math.abs(D)*N;n.position.y=.54-q;for(let Q=0;Q<2;Q++){let at=.69*(Q?-D:D);s[Q].position.y=3.38-q,a[Q].rotation.x=at<0?-at*.69:at*.36,o[Q].rotation.x=-.186-(M?.31*Math.max(0,-r[Q].rotation.x):.032*te(k*1.93+Q))}},{group:e,legs:s,arms:r}}function gf(i,t){let e=new t.Group,n=new i,s=[[-8.6,2.25,3.1],[-7,3.1,2.5],[-4.5,3.65,2],[-1,3.88,1.85],[2.9,3.7,1.96],[5.7,2.83,2.42],[8,1.35,3.18],[9,0,3.85]],r=(h,u,f)=>{let[d,g,x]=s[h];return[u*g*(.62+f*.38),-1.3+f*(x+1.3),d]},a=[ke,li,ke,li,$t,rn,rn,$t];for(let h=0;h<s.length;h++){for(let u of[-1,1])if(h){for(let d=0;d<8;d++)Ee(n,r(h-1,u,d/8),r(h,u,d/8),r(h,u,(d+1)/8),r(h-1,u,(d+1)/8),a[d]);let f=(d,g)=>{let x=r(d,u,1);return x[1]+=g,x};n.bar(rn,f(h-1,0),f(h-1,1.02),.127),n.bar(li,f(h-1,1),f(h,1),.145),n.bar($t,f(h-1,.5),f(h,.5),.053)}if(h)Ee(n,r(h-1,-1,1),r(h-1,1,1),r(h,1,1),r(h,-1,1),h%2?"#ce8044":"#b96935");else for(let u=0;u<8;u++)Ee(n,r(0,-1,u/8),r(0,1,u/8),r(0,1,(u+1)/8),r(0,-1,(u+1)/8),a[u])}n.part("box",rn,0,3.56,-6.58,4.64,3.33,3.95),n.part("box",$t,0,5.13,-6.58,5.21,.31,4.5),n.part("roof",Ls,0,5.93,-6.58,4.02,1.36,3.47);for(let h of[-1,1]){for(let u of[.88,1.71])n.part("box",bn,h*u,4.04,-8.59,.67,1.21,.12),n.part("box",$t,h*u,4.03,-8.68,.78,.093,.08),n.part("box",bn,h*2.36,4.05,-7+1.57*(u-1.3),.09,1.14,.84);n.part("box",$t,h*2.23,4,-8.59,.18,2.21,.21),n.part("cylinder",ke,h*2.75,4.18,-7.88,.13,3.5,.13),n.part("round","#ff9632",h*2.75,6,-7.88,.5,.63,.5),n.part("cone",Pe,h*2.75,6.57,-7.88,.58,.54,.58),n.bar($t,[0,1.31,-8.75],[h*2.1,2.37,-8.75],.12);for(let u=1;u<6;u++){let[f,d,g]=r(u,h,.75);n.part("round",$t,f,d,g,.16,.29,.29),n.part("round",Pe,f+h*.09,d,g,.14,.2,.2)}}n.part("round",Ls,0,2.36,-8.77,.96,.98,.15),wo(n,(h,u)=>[h,2.36+u,-8.97],.95),n.bar(li,[0,2,5.5],[0,5.8,11.51],.25),n.part("round",$t,0,5.31,10.76,.83,.94,1.6);for(let h of[-1,1]){n.part("ball",Pe,h*.67,5.56,11.32,.18,.24,.25);for(let u=0;u<3;u++)n.tri([h*.41,5.5,10.31],[h*(2.94-u*.54),7.3-.47*u,8.56-u*.44],[h*.48,4.79,10.45-u*.4],u%2?$t:bn)}n.part("cylinder",ke,0,9.62,0,.25,16.8,.25),n.bar(li,[-5.24,14.41,0],[5.24,14.41,0],.22);for(let h of[-1,1]){n.bar(ke,[h*5.02,14.41,0],[h*3.28,2.17,-4.56],.068),n.bar($t,[h*5,14.41,0],[0,16.57,0],.071);for(let u=0;u<8;u++){let f=u/8,d=(u+1)/8,g=p=>[h*3.37*p,15.75-p*13.35,4.86*p],x=g(f),m=g(d);n.bar(Pe,x,m,.061),n.tri(x,m,[x[0]+h*.44,x[1]-.9,x[2]-.99],u%2?$t:Yc)}}let o=(h,u,f=0)=>[h,u,.36+2.34*te((u-5.44)*be/9)-f];for(let h=0;h<18;h++){let u=5.44+.5*h;for(let[f,d]of[[-4.75,-4.21],[-4.21,4.21],[4.21,4.75]]){let g=h===1||h===16?$t:h===0||h===17||f!==-4.21?Ls:Q1;Ee(n,o(f,u),o(d,u),o(d,u+.5),o(f,u+.5),g)}}let l=(h,u)=>o(u*te(h),9.95+ze(h)*u,.112);for(let h=0;h<32;h++){let u=Bn*h/32,f=Bn*(h+1)/32;Ee(n,l(u,2.09),l(f,2.09),l(f,2.44),l(u,2.44),Yc)}for(let h=0;h<8;h++){let u=h*be/4;for(let f of[-1,1]){let d=(m,p)=>o(m*te(u)+p*ze(u),9.95+m*ze(u)-p*te(u),.26),g=h%2?1.99:3.31,x=f<0?rn:Ls;n.tri(d(0,0),d(.79,f*.49),d(.79,0),x),Ee(n,d(.79,0),d(.79,f*.49),d(.5*g+.395,f*.245),d(.5*g+.395,0),x),n.tri(d(.5*g+.395,f*.245),d(.5*g+.395,0),d(g,0),x)}}n.part("ball",$t,0,17.98,0,.34,.34,.34),e.add(n.finish());let c=new i;for(let h=0;h<10;h++){let u=h/10,f=u+.1,d=(g,x)=>[-6*g,16.63+x*(.95-.32*g)+.16*te(5*g),0];Ee(c,d(u,-1),d(f,-1),d(f,1),d(u,1),h===2?$t:Yc)}return pf(e,c,!0),e}function To(i,t,e,n,s,r,a){let[o,l,c,h,u]=zn(t),f=["arctic","ger","shelter","longhouse","hale"].includes(t.culture),d=[];for(let v of[-1,1])for(let y of[-1,1])d.push([v*24,y*24,y>0?Math.PI:0]),(!f||v===y)&&d.push([v*51,y*(22+4*r()),y>0?Math.PI:0]),!f&&r()>.28&&d.push([v*(22+4*r()),y*51,-v*Math.PI/2]);let g=t.sites.find(v=>v.x===e&&v.z===n&&["port","town"].includes(v.kind)),x=xf(t);if(g)tg(i,t,e,n,s,a,g);else if(x>.42)for(let v of[-1,1])for(let y of[-1,1]){let _=e+v*50,S=n+y*49;(x>.79||v===y)&&roadDistance(t,_,S)>16&&coastDistance(t,_,S)>30&&d.push([v*50,y*49,y>0?Math.PI:0])}let m=(t.style+Math.floor(r()*d.length))%d.length;for(let[v,[y,_,S]]of d.entries()){let b=e+y,w=n+_,C=v===m?1.05:.87+.13*r();sn(i,t,b,s(b,w),w,S,C,a,v===m),i.blocks.push([b,w,C*10.6+.6])}if(!a)return;let p=Is(t)==="giant"?6:0;g&&Yh(i,t,e,n,s,f);for(let v of[-1,1]){let y=n+v*35,_=s(e,y);for(let b of[-1,1]){let w=e+13*b,C=s(w,y);i.part("cylinder",l,w,C+7+p/2,y,.45,16+p,.45),i.part("ball",u,w,C+15+p,y,.9,1.41,.9),i.part("roof",c,w,C+16.5+p,y,1.72,1.5,1.72),i.blocks.push([w,y,1.25])}if(f)continue;let S=(b,w=0)=>[e-13+b*26,_+14+p-7*b*(1-b)-w,y+.18*w];for(let b=0;b<10;b++)i.bar(l,S(b/10),S((b+1)/10),.1),i.tri(S((b+.1)/10),S((b+.9)/10),S((b+.5)/10,2.7),[h,o,u][b%3])}}function xf(i){let t=["loft","roma","white","babel","han","salon","stone","edo","paraty","chola","sumer","swahili"].includes(i.culture),e=["arctic","ger","ranch","shelter","longhouse","hale"].includes(i.culture),n=Math.min(1,Math.sqrt(i.w*i.h)/5200);return(t?1.28:e?.47:.92)*(.18+.82*n)}function tg(i,t,e,n,s,r,a){let o=a.kind==="town",l=xf(t),c=Math.round((o?32:17)*l),h=[];for(let g of[1,-1])for(let x of[-1,1])h.push([51*g,51*x,x>0?Math.PI:0]);for(let g=0;g<(o?3:2);g++){let x=78+g*26;for(let m of[0,1])for(let p of[-1,1])for(let v of[-1,1])!o&&m===1||h.push(m?[v*24,p*x,v*-Math.PI/2]:[p*x,v*24,v>0?Math.PI:0])}if(o)for(let g of[78,104,130])for(let x of[-1,1])for(let m of[-1,1])h.push([x*g,m*51,m>0?Math.PI:0],[m*51,x*g,-m*Math.PI/2]);let u=0,f=[0,0,0,0],d=new Map;for(let[g,x,m]of h){if(u>=c)break;let p=e+g,v=n+x;if(coastDistance(t,p,v)<32||roadDistance(t,p,v)<17||t.sites.some(w=>w!==a&&Math.hypot(p-w.x,v-w.z)<(w.kind==="capital"?294:180)))continue;let y=s(p,v);if([[9,9],[-9,9],[9,-9],[-9,-9]].some(([w,C])=>Math.abs(y-s(p+w,v+C))>2.7))continue;let _=.81+.12*Math.abs(Math.sin(p*71+v));sn(i,t,p,y,v,m,_,r),i.blocks.push([p,v,10.6*_+.6]),u++;let S=Math.abs(g)>Math.abs(x)?g:x,b=(S===g?0:2)+(S>0?1:0);if(f[b]=Math.max(f[b],Math.abs(S)),r&&Math.min(Math.abs(g),Math.abs(x))===51){let w=Math.abs(g)>=Math.abs(x)?0:1,C=w+","+Math.sign(g)+","+Math.sign(x),T=w?x:g;d.set(C,{axis:w,along:T,side:Math.sign(w?g:x)})}}for(let{axis:g,along:x,side:m}of d.values()){let p=(v,y)=>{let _=Math.sign(x)*v,S=m*37.5+y,b=e+(g?S:_),w=n+(g?_:S);return[b,s(b,w)+.17,w]};for(let v=5;v<Math.abs(x);v+=4){let y=p(v,-1.8),_=p(v,1.8),S=p(v+4,1.8),b=p(v+4,-1.8);i.tri(y,_,S,"#ab885f"),i.tri(y,S,b,"#ab885f")}}r&&f.forEach((g,x)=>{let m=(p,v)=>{let y=x%2?p:-p,_=e+(x<2?y:v),S=n+(x<2?v:y);return[_,s(_,S)+.14,S]};for(let p=65;p<g;p+=4){let v=m(p,-5),y=m(p,5),_=m(p+4,5),S=m(p+4,-5),b=["#bc905d","#e2b468","#948b84","#b67542"][t.paving];i.tri(v,y,_,b),i.tri(_,S,v,b)}})}function _f(i,t,e,n,s){let r=Math.atan2(e.dx,e.dz),[a,o,l,c,h]=zn(t);for(let u=0;u<e.n;u++)for(let f of[-1,1]){let[d,g]=e.point(36+u*e.step,f*22),x=.78+.12*Math.abs(Math.sin(d+g));if(sn(i,t,d,n(d,g),g,r-f*Math.PI/2,x,s,u===e.n-1&&f===1),i.blocks.push([d,g,10.6*x+.6]),!s)continue;let m=36+u*e.step,p=(b,w)=>{let[C,T]=e.point(m+b,f*w);return[C,n(C,T)+.13,T]},v=p(-2,4),y=p(2,4),_=p(2,16),S=p(-2,16);if(i.tri(v,y,_,"#b79064"),i.tri(v,_,S,"#b79064"),u===0||u===e.n-1){let[b,w,C]=p(-7,8);i.part("cylinder",o,b,w+3,C,.22,6,.22),i.part("ball",h,b,w+6,C,.81,1,.81),i.part("roof",l,b,w+7,C,1,.7,1)}}}function vf(i,t,e,n,s,r,a,o){let{sin:l,cos:c,PI:h,max:u,min:f}=Math,d=2*h,g=s(e,n),x="#f4b23c",m="#ffe985",p="#a05b33",v="#ffeecc",y="#233856",_="#1e8a97",[S,b,w]=[["#17365c","#11bebb","#ff655b"],["#5b2f58","#fd9952","#ffc86c"],["#304b74","#7ce0fe","#e699fd"],["#284d37","#c3df50","#f7668b"],["#593667","#ff7882","#81efe0"]][t.style%5]||[y,_,"#f97889"],C=(M,R,D)=>[e+M,g+R,n+D],T=(M,R,D,V,N,q,Q,at,gt=0)=>i.part(M,R,...C(D,V,N),q,Q,at,gt),E=(M,R,D)=>i.blocks.push([e+M,n+R,D]),I=(M,R)=>s(e+M,n+R)-g,B=(M,R,D,V,N,q=N,Q=N)=>T(a?"round":"ball",M,R,D,V,N,q,Q),z=(M,R,D,V=3)=>T("cylinder",M,0,R,0,D,V,D),F=(M,R,D,V,N,q,Q,at=0)=>T("box",M,R,D,V,N,q,Q,at),X=(M,R,D,V)=>i.bar(M,C(...R),C(...D),V),P=(M,R,D,V)=>i.tri(C(...R),C(...D),C(...V),M);function Y(M,R,D,V,N){let q=f(I(R,D)-6,V-3);T("cliff",M,R,(V+q)/2,D,N,V-q,N),E(R,D,N+.9)}function G(M,R,D,V,N=0,q=0,Q=0,at=d){let gt=a?32:12,vt=a?6:3;function O(Z,K){let pt=Q+(at-Q)*Z/gt,W=d*K/vt,At=D+V*c(W),H=c(pt)*At,tt=l(pt)*At,j=l(W)*V,ht=tt*c(q)-j*l(q),dt=tt*l(q)+j*c(q);return[H*c(N)-dt*l(N),R+ht,H*l(N)+dt*c(N)]}for(let Z=0;Z<gt;Z++)for(let K=0;K<vt;K++){let pt=O(Z,K),W=O(Z+1,K+1);P(M,pt,O(Z,K+1),W),P(M,pt,W,O(Z+1,K))}}function k(M,R,D,V,N,q,Q){P(q,M,R,N),P(q,R,V,N),P(Q,M,N,D),P(Q,N,V,D)}switch(o){case"orrery":{Y(S,0,0,25,19),z(x,24,20),z(_,29,14,7),B(m,0,82,0,18);for(let M=0;M<3;M++){let R=30+11*M,D=.5*M+.07*t.style,V=M===1?-.8:.39+M*.42;if(G(M===1?b:x,82,R,1.8,D,V),B(M===2?w:b,R*c(D),82,R*l(D),5+M),a){B(v,-R*c(D),82,-R*l(D),3);for(let N=0;N<12;N++){let q=N*d/12;T("ball",M===0?m:x,c(q)*R*c(D)-l(q)*R*l(V)*l(D),82+l(q)*R*c(V),c(q)*R*l(D)+l(q)*R*l(V)*c(D),2,2,2)}}}if(a)for(let M=0;M<8;M++){let R=c(M*h/4)*46,D=l(M*h/4)*46;Y(S,R,D,18,4),T("cone",x,R,24,D,5,14,5),B(m,R,32,D,1.8)}break}case"fossil":{for(let M=0;M<8;M++){let R=-49+13*M,D=l(M*.65)*7,V=.68+.44*l(M*.45),N=I(D,R);B(v,D,N+36*V,R,5*V,5*V,10);for(let q of[-1,1]){let Q=D+22*q*V,at=I(Q,R);E(Q,R,3.1);let gt=[Q,at-3,R],vt=[D+q*28*V,N+21*V,R],O=[D,N+36*V,R];a?(X("#e9cd9d",gt,vt,2.65*V),X(v,vt,O,3.3*V),T("ball",v,...vt,4*V,4*V,4*V),T("cone",v,D+4*q,N+42*V,R,3,15*V,3)):(P(v,gt,vt,[Q-5*q,N+19*V,R+3]),P(v,vt,O,[Q-5*q,N+19*V,R+3]))}}B(v,-5,25,52,20,19,17),B("#dbb980",-5,16,64,11,9,13),E(-5,55,17);for(let M of[-1,1])if(B(y,-5+M*10,26,64,6,7,6),X(v,[-5+11*M,35,49],[-5+19*M,62,29],4.5),a)for(let R=0;R<5;R++)T("cone",v,-5+9*M,10,52+R*4,2,9,2);break}case"falls":{let M=["#445c74","#617f83","#526573"];for(let R=-3;R<=3;R++){let D=R*17,V=-30+R*R*3,N=108-R*R*8+l(R*4)*10;if(Y(M[(R+3)%3],D,V,N,19),T("cliff","#69af47",D,N,V,16,5,15),a)for(let q=0;q<7;q++){let Q=q*d/7,at=D+12*c(Q),gt=V+12*l(Q);T("ball",q%2?"#408146":"#91c940",at,N+3,gt,6,6,6),R&&X("#377c4a",[at,N,gt],[at+2,N-23*r(),gt+5],1)}}for(let[R,D,V]of[[109,-14,8],[69,-1,15],[34,10,20]]){let N=R>90?68:R>40?33:2;if(N>2&&(F("#416273",0,N/2,D-4,V*2+11,N,28),E(0,D,15)),F("#4bbad8",0,(R+N)/2,D,V*2,R-N,6),a)for(let q=-5;q<=5;q++){let Q=q*V*.2;F(q%2?"#85ecfa":"#b9fbff",Q,(R+N)/2,D+3.2,.5+r(),R-N,.8),T("ball","#e4ffff",Q,N+1,D+5,4,r()*6+1,5)}}T("cylinder","#60d9e6",0,1,19,28,2,28);break}case"harp":{for(let M of[-1,1])if(Y(S,18*M,0,28,11),X(x,[M*18,21,0],[M*48,81,0],6),X(m,[M*48,81,0],[M*30,108,0],5),B(b,M*30,108,0,8),a)for(let R=1;R<7;R++){let D=35+R*7,V=M*(25+R*3.5);k([V,D,0],[V+10*M,D+14,1],[V+7*M,D,0],[V+18*M,D+20,0],[V+9*M,D+6,3],v,w)}if(F(p,0,86,0,88,5,6),F(x,0,22,0,47,10,11),a)for(let M=-8;M<=8;M++){let R=M*4;X(m,[R,22+u(0,Math.abs(R)-17)*2,0],[R,89,0],.44),T("ball",b,R,89,0,1.3,2,1.3)}break}case"ruins":case"icegate":{let M=o==="icegate",R=M?"#70bfdc":"#cea279",D=M?"#d5ffff":"#f9dca1";G(R,40,39,7,0,0,0,h),G(D,40,45,2,0,0,0,h);for(let V of[-1,1])if(Y(R,39*V,0,43,10),F(D,39*V,40,0,22,5,23),Y(R,58*V,-14,60,8),T("cone",D,58*V,77,-14,9,35,9),a)for(let N=0;N<7;N++){let q=V*(24+N*5),Q=15+N*3,at=I(q,Q)+8+r()*37;Y(R,q,Q,at,4),T(M?"cone":"box",D,q,at+2,Q,7,M?25:5,7),M||T("ball","#699755",q,at+6,Q,5,2,5)}if(M){G("#affaff",49,16,1.6);for(let V=0;V<6;V++)X(v,[0,49,0],[c(V*h/3)*19,49+l(V*h/3)*19,0],1.4)}else if(B(m,0,80,0,10),G(x,80,15,2),a)for(let V=0;V<11;V++){let N=V*h/10;X(x,[c(N)*16,80+l(N)*16,0],[c(N)*28,80+l(N)*28,0],1.6)}break}case"orchid":case"lotus":{let M=o==="orchid",R=M?88:24;Y("#317953",0,0,R,M?7:13);for(let D=0;D<18;D++){let V=D*2.4,N=D%3,q=63-N*15,Q=R-16+N*9,at=(gt,vt,O)=>[gt*c(V+O),vt,gt*l(V+O)];if(k([0,Q,0],at(q*.66,Q+10,-.48),at(q*.66,Q+10,.48),at(q,Q+18+N*11,0),at(q*.64,Q+3,0),N===0?"#429b69":w,N===0?"#207052":N===1?"#d24b86":v),a&&N!==0){let gt=at(12+r()*9,R+20+r()*14,0);X(x,[0,R,0],gt,.82),B(m,...gt,2.6)}if(M&&N===0){let gt=at(45,Q+10,0),vt=at(45,Q-23,0);X("#68a558",gt,vt,.9),B(b,...vt,4,8,4)}}B(x,0,R+5,0,15,12,15),B(m,0,R+23,0,9,14,9);break}case"windmill":{Y(v,0,0,72,21),z(S,71,21),T("cone",b,0,84,0,22,28,22),z(x,46,23,4),B(x,0,99,0,3),B(p,0,62,22,6);let M=i.rotor=new i.constructor;for(let R=0;R<4;R++){let D=R*h/2+.4+t.style*.22,V=(N,q)=>[N*c(D)-q*l(D),N*l(D)+q*c(D),0];M.bar(p,V(1,0),V(52,0),1.6);for(let N=0;N<6;N++){let q=10+7*N,Q=N===4?w:v;M.tri(V(q,0),V(q+7,0),V(q,12),Q),M.tri(V(q+7,0),V(q+7,12),V(q,12),Q),a&&M.bar(x,V(q,0),V(q,12),.4)}}if(a)for(let R=0;R<16;R++){let D=R*h/8;F(S,l(D)*18,56,c(D)*18,4,7,1,D),F(m,l(D)*18.6,56,c(D)*18.6,2,5,1,D),T("cylinder",p,l(D)*22,49,c(D)*22,.52,6,.52)}break}case"forge":{Y("#582c3a",0,0,32,28),z("#fa5825",32,29),F(y,0,42,0,61,18,29),F("#713944",0,51,0,65,3,32);for(let M of[-1,1])P(y,[30*M,35,15],[30*M,52,15],[54*M,52,0]),P(y,[30*M,35,-15],[30*M,52,-15],[54*M,52,0]),P("#fb8447",[30*M,52,15],[30*M,52,-15],[54*M,52,0]),Y("#532b3e",M*43,-22,68,11),T("cone","#ff6c24",43*M,83,-22,8,38,8);if(F("#441c36",0,71,0,26,28,27),F(x,0,72,0,28,9,29),X(p,[0,77,0],[45,119,0],5),B(x,45,119,0,7),a)for(let M=0;M<42;M++){let R=r()*d,D=23+r()*32;T("ball",M%2?m:"#ff6827",c(R)*D,30+r()*47,l(R)*D,1.5,2.4,1.5)}break}case"nautilus":{Y("#ed8564",0,0,27,21);let M=a?56:19;for(let R=0;R<M;R++){let D=R/M,V=-D*2.22*d,N=6+42*D*D,q=6+19*D,Q=c(V)*N,at=54+l(V)*N;B(R%2?v:w,Q,at,0,q,q,q*1.19),a&&R%4===0&&X(x,[Q,at,0],[Q+c(V)*q*1.4,at+l(V)*q*1.4,0],2)}if(B("#dcffff",0,54,14,10),a)for(let R=0;R<14;R++){let D=R*d/14,V=c(D)*43,N=l(D)*31;B(R%2?b:"#ffa080",V,I(V,N)+1,N,6,6+r()*11,5)}break}case"kites":{for(let M=-1;M<=1;M++){let R=M*19,D=M*33,V=115-M*M*37+M*7,N=M===0?w:M===1?b:_;Y(p,R-21,D,V,2.6),B(x,R-21,V,D,4),B(N,R+9,V-8,D,24,11,10);for(let q of[-1,1])if(P(N,[R+20,V-8,D],[R+49,V-8+q*18,D],[R+39,V-8,D+3]),P(x,[R+6,V-8,D+q*7],[R+18,V-11,D+q*6],[R+24,V-16,D+q*18]),B(v,R-4,V-6,D+q*8,4),B(y,R-5,V-6,D+q*10,2.5),a)for(let Q=0;Q<5;Q++)X(Q%2?v:x,[R+7+Q*4,V-2,D+q*6],[R+4+Q*4,V-9,D+q*9],1);a&&X(x,[R-21,V,D],[R-14,V-8,D],.7)}break}case"hourglass":{Y(S,0,0,12,33),z(x,13,36),z(S,100,36,7),z(x,96,36);let M=a?30:10;for(let R=0;R<M;R++){let D=R*d/M,V=(R+1)*d/M;P(R%2?"#ffbe53":m,[0,51,0],[c(D)*26,94,l(D)*26],[c(V)*26,94,l(V)*26]),a&&T("ball",x,c(D)*32,104,l(D)*32,2,4,2)}T("cone",x,0,27,0,27,30,27),X(m,[0,37,0],[0,56,0],1.5);for(let R=0;R<6;R++){let D=R*d/6;X(p,[c(D)*31,12,l(D)*31],[c(D)*31,102,l(D)*31],3.5),B(b,c(D)*31,108,l(D)*31,5)}T("cone",S,0,110,0,25,15,25),B(m,0,120,0,5);break}case"moth":{Y(S,0,0,44,9),B(y,0,62,0,7,29,7),B(x,0,87,0,9);for(let M of[-1,1]){X(x,[0,85,0],[M*16,109,0],1.3),B(m,M*16,109,0,3);for(let R of[-1,1]){let D=(N,q,Q)=>[M*N,66+R*q,Q],V=51+17*R;if(k(D(0,0,0),D(25,55,-5),D(V,6,-7),D(V,49,-15),D(V*.66,20,9),S,b),k(D(8,5,2),D(27,43,1),D(V-8,10,0),D(V-3,41,-10),D(V*.66,20,11),w,x),B(S,...D(V*.66,20,12),9,10,4),B(b,...D(V*.66,20,15),6,7,3),a)for(let N=0;N<6;N++)T("ball",m,...D(V*N/8,7*N,-1),2,2,2)}}break}}}var{sin:ot,cos:xt,sqrt:Sf,hypot:Gn,atan2:vx,pow:yf,abs:Bt,max:De,min:Mn,PI:He}=Math,Me=2*He,Xi=(...i)=>new et(...i),Hn=i=>new kt(i),eg={box:new ki,ball:new nr(1,0),round:new nr(1,1),cylinder:new Ts(1,1,1,10),cone:new er(1,1,9),roof:new er(1,1,4,1,!1,He/4),cliff:new Ts(.79,1,1,8)},Fs=new fo({vertexColors:!0,flatShading:!0,side:Cn}),hr=Fs.clone();hr.flatShading=!1;var Ro={value:0},Wi=Fs.clone(),tl={value:Xi()};Wi.onBeforeCompile=i=>{i.uniforms.focus=tl,i.uniforms.brushMap=fr,i.uniforms.clock=Ro,i.vertexShader=`varying vec3 surface;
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
 `)};function ng(){let t=new Uint8Array(262144),e=rand(854),n=Float32Array.from({length:256*256},()=>e());for(let r=0;r<256;r++)for(let a=0;a<256;a++){let o=4*(r*256+a);for(let l=0;l<4;l++){let c=8<<l,h=a*c/256,u=r*c/256,f=Math.floor(h),d=Math.floor(u),g=(y,_)=>n[(y+c)%c+(_+c)%c*256+l*64],x=h-f,m=u-d,p=x*x*(3-2*x),v=m*m*(3-2*m);t[o+l]=255*((1-v)*((1-p)*g(f,d)+p*g(f+1,d))+v*((1-p)*g(f,d+1)+p*g(f+1,d+1)))}}let s=new Ms(t,256,256);return s.magFilter=xn,s.minFilter=Qn,s.wrapS=s.wrapT=zi,s.generateMipmaps=!0,s.needsUpdate=!0,{value:s}}var fr=ng(),wf=Fs.clone();wf.onBeforeCompile=i=>{Wi.onBeforeCompile(i),i.uniforms.grain=fr,i.fragmentShader=`uniform sampler2D grain;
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
 `)};var Tf=new Ms(new Uint8Array(4),1,1);Tf.needsUpdate=!0;hr.onBeforeCompile=function(i){i.uniforms.grain=fr,i.uniforms.routes={value:this.userData.routes||Tf},i.uniforms.cell={value:this.userData.cell||new Jt},i.uniforms.clock=Ro,i.vertexShader=`varying vec3 localPos; varying vec2 shore;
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
 `)};var Sn=new Ae,ig=Xi(0,1,0),Eo=Xi(),Zc=new Map;function un(i){return i.isColor?i:(Zc.has(i)||Zc.set(i,Hn(i)),Zc.get(i))}var ge=class{constructor(){this.p=[],this.c=[]}push(t,e,n,s){this.p.push(t,e,n),this.c.push(s.r,s.g,s.b)}tri(t,e,n,s){let r=un(s);for(let a of[t,e,n])this.push(...a,r)}part(t,e,n,s,r,a,o,l,c=0){let h=eg[t],u=h.index,f=h.attributes.position,d=un(e);Sn.position.set(n,s,r),Sn.scale.set(a,o,l),typeof c=="number"?Sn.rotation.set(0,c,0):Sn.quaternion.copy(c),Sn.updateMatrix();let g=u?u.count:f.count;for(let x=0;x<g;x++)Eo.fromBufferAttribute(f,u?u.getX(x):x).applyMatrix4(Sn.matrix),this.push(Eo.x,Eo.y,Eo.z,d)}bar(t,e,n,s){let r=Xi(...n).sub(Xi(...e)),a=r.length();this.part("cylinder",t,(e[0]+n[0])/2,(e[1]+n[1])/2,(e[2]+n[2])/2,s,a,s,new Fn().setFromUnitVectors(ig,r.normalize()))}finish(t=Fs){let e=new Ue;e.setAttribute("position",new ce(this.p,3)),e.setAttribute("color",new ce(this.c,3)),this.sprays&&(e.setAttribute("uv",new Ye(Qh(this),2)),t=Wc(t)),e.computeVertexNormals();let n=new we(e,t);return n.castShadow=n.receiveShadow=!0,n}},Wt=i=>(i=De(0,Mn(1,i)),i*i*(3-2*i)),Co=384,Vn=12;function Jc(i,t,e){let n=i.id*.932,s=t*.0046+n,r=e*.0041-n,a=ot(1.4*s+ot(r*1.7))*xt(r-.7*ot(s)),o=ot(s*.47+r*.51)+xt(r*.68-s*.22)+a*.7,l=ot(.014*t+n)*xt(e*.012)+.5*xt(t*.022-e*.018),c=ot(.008*t+.003*e+n)+ot(e*.009+n),h=Wt((o+.3)*.49),u=Wt((Gn(t,e)-120)/410),f;switch(i.relief){case"grassland":f=27+20*ot(s*.69)+14*xt(r*.98)+9*a;break;case"estuary":f=8+11*h+4*c;break;case"badlands":f=164*Wt((o-.3)*2.2)+57*Wt((o-1.1)*3)+34*a;break;case"glacier":f=64*h+93*Wt((Bt(ot(s*.54+r*.26))-.5)*3);break;case"ravine":f=142*Wt(Bt(ot(.55*s+.25*ot(r)))*1.5)+26*a;break;case"kopjes":f=21*h+144*Wt((o-1.32)*2.7);break;case"cordillera":f=64*h+45*(Wt(o+1.2)+Wt(o+.2)+Wt(o-.8))+86*Bt(c);break;case"limestone":f=90*h+40*Wt((c-.4)*1.7);break;case"alpine":f=(i.type==="ridge"?640:360)*h*h+68*Bt(c);break;case"karst":f=240*Wt((o-.94)*1.9)+60*h+46*a;break;case"table":f=125*Wt((o+.58)*2.1)+98*Wt((o-1.12)*1.6);break;case"crater":f=260*yf(De(0,1-Bt(Gn(t/i.w,e/i.h)-.36+.045*a)*5.7),2)+52*h;break;case"terrace":f=43*(Wt(o*2+2.3)+Wt(o*2+.3)+Wt(o*2-1.7))+21*a;break;case"lagoon":f=30*h+80*Wt(o-1.12);break;case"dunes":f=31*(1+ot(r*2.8+ot(2*s)))+86*h;break;default:f=130*h+42*a}let d=_n(i,t,e),g=Bt(ot(s*1.63+a+.4*c));return f+=d.dark*(58*g*g-17+14*l)+d.red*92*yf(g,6)+d.magic*(32+29*a+18*c),21+De(0,f+12)*u+5*l+(i.type==="sky"?305:0)}function el(i,t,e,n){if(n<0)return De(-6,n*.16);let s=Mn(i.type==="sky"?535:305,Mn(i.w,i.h)*.59),r=Jc(i,t,e),a=0,o=0;for(let c of i.districts){if(Bt(c.x-t)>324||Bt(c.z-e)>324)continue;if(c.kind==="ward"){let f=t-c.x,d=e-c.z,g=Math.max(Math.abs(f*c.dz-d*c.dx),Math.abs(f*c.dx+d*c.dz)-c.end/2);if(g<145){c.level??=Jc(i,c.x,c.z);let x=Wt((145-g)/86);a*=Wt((g-59)/50),r+=(c.level-r)*x}continue}let h=c.kind==="capital"?De(Bt(c.x-t),Bt(c.z-e)):Gn(c.x-t,c.z-e);if(c.kind==="port"){if(h<145)return Mn(5,n*.1)+r*Wt((h-130)/194)*Wt((n-42)/305);r*=Wt((h-130)/194);continue}if(h>=324)continue;c.level===void 0&&(c.level=Jc(i,c.x,c.z));let u=c.kind==="town"&&["andean","khmer","pueblo"].includes(i.culture)?3*(Wt((e-c.z-32)/10)-Wt((c.z-e-32)/10)):0;if(c.kind==="town"||c.kind==="farm"||c.kind==="center"&&["town","canal","desert","sakura"].includes(i.type)){let f=Bt(t-c.x),d=Bt(e-c.z),g=c.kind==="center",x=Mn(i.w,i.h)<900,m=g?De(f-(i.type==="canal"?185:160),d-191):c.kind==="farm"?De(f,d)-96:De(De(f,d)-(x?76:150),Mn(f,d)-73),p=Wt(1-m/(x?44:87))*Wt((n-8)/62);p>a&&(c.bench??=c.level*Wt((coastDistance(i,c.x,c.z)-42)/s),a=p,o=c.bench+u)}if(i.type==="sky"&&["harp","kites","falls"].includes(c.kind)){let f=De(Bt(t-c.x)-73,Bt(e-c.z-54)-127),d=Wt(1-f/92)*Wt((n-8)/94);d>a&&(c.bench??=c.level*Wt((coastDistance(i,c.x,c.z)-42)/s),a=d,o=c.bench)}r+=(c.level+u-r)*Wt((324-h)/(c.kind==="capital"?110:155))}let l=r*Wt((n-42)/s);return Mn(5,n*.126)+l+(o-l)*a}function Be(i,t,e){let n=Math.floor(t/Vn)*Vn,s=Math.floor(e/Vn)*Vn,r=(t-n)/Vn,a=(e-s)/Vn,o=(h,u)=>el(i,h,u,coastDistance(i,h,u)),l=o(n,s),c=o(n+Vn,s+Vn);return De(.08,l*(1-De(r,a))+c*Mn(r,a)+Bt(r-a)*(r>a?o(n+Vn,s):o(n,s+Vn)))}function Ao(i,t,e){if(!i)return 0;if(quay(i,t-i.x,e-i.y))return 2.45;let n=Be(i,t-i.x,e-i.y);if(i.type==="ridge")for(let s of sg)s!==i&&Bt(t-s.x)<1.25*s.w&&Bt(e-s.y)<1.25*s.h&&coastDistance(s,t-s.x,e-s.y)>=0&&(n=De(n,Be(s,t-s.x,e-s.y)));return n}var sg=worlds.filter(i=>i.type==="ridge"),rg={prairie:["#8c9e38","#eace6e","#9c7054"],savanna:["#b5863e","#ffda6c","#944c41"],marsh:["#299283","#6ca156","#395f62"],bamboo:["#39894e","#b4cf47","#486863"],tundra:["#91b4c8","#f1f3fc","#587599"],mesa:["#cf5535","#eea953","#852e35"],cloudwood:["#21795d","#87aa41","#425063"],cypress:["#8caa58","#d3ca87","#b3957c"],sakura:["#78bb61","#afcf56","#745475"],palm:["#44b569","#92d447","#6e6756"],sky:["#84d6c4","#ebda83","#7490b9"],town:["#649f48","#aed449","#79635f"],forest:["#247c55","#78ba3e","#564566"],canal:["#4ca489","#9dca63","#836253"],coral:["#52bbad","#84e0bc","#b577a2"],snow:["#b6ddfc","#fff8ff","#566997"],pine:["#3d8b6b","#82b553","#565479"],crystal:["#8b89d4","#bfe8f7","#5c4d99"],volcano:["#492d43","#ae4942","#40223b"],desert:["#eb9053","#ffe394","#a14838"],cactus:["#dd7040","#ffd575","#97433e"],spore:["#618b94","#94cf7b","#643d6c"],ridge:["#a43931","#e47941","#622936"]};function og(i,t,e,n){let s=n?32:8,r=s+1,a=Co/s,o=t*Co,l=e*Co,c=[],h=[],u=[],f=[],[d,g,x]=rg[i.biome].map(un),m=un(i.type==="snow"?"#e1fcff":i.type==="volcano"||i.type==="ridge"?"#933831":"#ffdb8b"),p=new kt,v=-10;for(let b=0;b<=s;b++)for(let w=0;w<=s;w++){let C=o+w*a,T=l+b*a,E=coastDistance(i,C,T),I=el(i,C,T,E);v=De(v,I);let B=.5+.27*ot(C*.013+i.id)*xt(T*.011)+.19*ot(C*.024-T*.018);p.copy(d).lerp(g,B).lerp(x,Wt((I-(i.type==="sky"?415:105))/116)*.94),i.relief==="alpine"&&i.type!=="ridge"&&p.lerp(un("#e8faff"),Wt((I-322)/84));let z=_n(i,C,T);if(p.lerp(z.stone,z.power*(.24+.23*B)).multiplyScalar(1-.67*z.dark),z.red>.01&&p.lerp(z.glow,.3*z.red*Wt((ot(C*.031+ot(.019*T)+T*.023)-.88)*9)),p.lerp(m,1-Wt((E-32)/41)),c.push(C,I,T),h.push(p.r,p.g,p.b),u.push(E,i.paving),w&&b){let F=w+b*r;f.push(F-r-1,F-1,F,F,F-r,F-r-1)}}if(v<=0)return null;for(let b=0;b<s;b++)for(let[w,C]of[[b,1],[b*r,r],[s*r+b,1],[b*r+s,r]]){let T=c.length/3;for(let E of[w,w+C])c.push(c[3*E],c[3*E+1]-110,c[3*E+2]),h.push(...h.slice(E*3,E*3+3)),u.push(u[E*2],u[E*2+1]);f.push(w,w+C,T,T,T+1,w+C)}let y=new Ue;for(let[b,w,C]of[["position",c,3],["color",h,3],["uv",u,2]])y.setAttribute(b,new ce(w,C));y.setIndex(f),y.computeVertexNormals();let _=hr;if(i.roads.length&&roadDistance(i,o+192,l+192)<281){let b=document.createElement("canvas");b.width=b.height=n?384:96;let w=b.getContext("2d");w.scale(b.width/384,b.width/384),w.translate(-o,-l),w.lineWidth=11,w.strokeStyle="white",drawRoutes(w,i),_=hr.clone(),_.onBeforeCompile=hr.onBeforeCompile;let C=new wi(b);C.flipY=!1,_.userData={routes:C,cell:new Jt(o,l)}}let S=new we(y,_);return S.receiveShadow=n,S}function Ef(i,t,e,n,s,r){let a=t+2*s,o=e+14*s;i.bar("#854728",[t,e-1,n],[t-.3*s,e+6*s,n],.78*s),i.bar("#a76735",[t-.3*s,e+6*s,n],[a,o,n],.61*s);for(let l=0;l<10;l++){let c=l*2.4,h=(7+r()*5)*s,u=(l%2?1:3.6)*s,f=[a+xt(c)*h*.54,o+u,n+ot(c)*h*.54],d=[a+xt(c)*h,o+u-3.8*s,n+ot(c)*h];for(let g of[-1,1]){let x=[f[0]-ot(c)*g*1.7*s,f[1]-1.3*s,f[2]+xt(c)*g*1.7*s],m=g>0?l%2?"#419e33":"#93c936":l%2?"#17754a":"#51b943";i.tri([a,o,n],f,x,m),i.tri(x,f,d,m);for(let p=1;p<8;p++){let v=p/8,y=g*s*(1.2+1.45*ot(v*He)),_=(S,b,w)=>[a+xt(c)*S*h-ot(c)*b,o+u*ot(S*He)-w*s+S*(u-3.8*s),n+ot(c)*S*h+xt(c)*b];i.tri(_(v-.09,0,0),_(v+.09,0,0),_(v+.16,y,2+ot(p)*.5),m)}}}for(let l=0;l<3;l++)i.part("ball","#904027",a+xt(l*2)*s,o-s,n+ot(l*2)*s,s,s,s)}function $c(i,t,e,n,s,r){let[a,,o,l]=zn(t);i.blocks.push([e,s,7*r+1]);let c=(h,u,f,d,g,x,m,p)=>i.part(h,u,e+f*r,n+d*r,s+g*r,x*r,m*r,p*r);for(let h=0;h<5;h++)c("cylinder",h%2?l:a,0,3+h*7,0,7-h*.6,7.1,7-h*.6);c("cylinder","#253847",0,35,0,7,2,7),c("cylinder","#ffe37a",0,39,0,4.2,7,4.2);for(let h=0;h<Me;h+=He/4)c("cylinder","#283549",4*xt(h),39,4*ot(h),.28,7,.28);c("cone",o,0,46,0,6.7,7,6.7),c("cylinder","#614027",0,51,0,.23,8,.23),i.tri([e,n+55*r,s],[e+11*r,n+53*r,s],[e,n+50*r,s],"#f43822");for(let h=0;h<3;h++)c("box","#244055",0,3+h*14,6.9-h*1.18,2,4,1)}function ag(i,t,e,n,s,r){switch(t.type){case"town":case"palm":$c(i,t,e,n,s,t.id===0?1.28:1);break;case"canal":i.blocks.push([e,s,49]);for(let a=0;a<4;a++){let o=48-a*10,l=n+a*12;i.part("cylinder","#e6b572",e,l+4,s,o,13,o),i.part("cylinder","#fff2cd",e,l+10,s,o+1,2,o+1),i.part("cylinder","#33dbef",e,l+11,s,o,.6,o);for(let c=0;c<Me;c+=He/4)i.bar("#51cfee",[e+xt(c)*o,l+11,s+ot(c)*o],[e+xt(c)*(o+6),l-2,s+ot(c)*(o+6)],2.8)}for(let a=0;a<3;a++){let o=48-a*10;for(let l=0;l<Me;l+=He/16){let c=e+ot(l+.1)*o,h=s+xt(l+.1)*o;i.part("cylinder","#d08a55",c,n+a*12+4,h,1.15,10,1.15),i.part("ball","#ffeea3",c,n+a*12+10,h,1.6,1.5,1.6)}}for(let a=He/8;a<Me;a+=He/4){let o=e+ot(a)*51,l=s+xt(a)*51;i.part("cylinder","#ffdfad",o,n+5,l,5,21,5),i.part("cylinder","#7a4b36",o,n+13,l,5.2,2,5.2),i.part("cone","#208ca1",o,n+20,l,6,10,6),i.part("ball","#ffcd49",o,n+25,l,1,1,1)}$c(i,t,e,n+47,s,.74);break;case"volcano":{i.blocks.push([e,s,76]);let a=[];for(let o=0;o<7;o++){let l=[];for(let c=0;c<36;c++){let h=c*Me/36+.039*ot(c+o),u=[76,58,41,31,24,15,0][o]*(1+.083*xt(h*7)+.076*ot(h*5+o*.61));l.push([e+ot(h)*u,n+[-17,18,39,62,81,72,72][o]+(o>4?0:r()*7),s+xt(h)*u])}a.push(l)}for(let o=1;o<7;o++)for(let l=0;l<36;l++){let c=(l+1)%36,h=a[o-1][l],u=a[o-1][c],f=a[o][c],d=a[o][l],g=o===6?"#ffbd35":o===5?"#e44c1c":["#553744","#4a3441","#704243","#623443"][Math.floor(r()*4)];if(i.tri(h,u,d,g),o<6&&i.tri(u,f,d,g),o<5&&l%9===3){let x=(m,p,v)=>[m[0]+(p[0]-m[0])*v,m[1]+.85,m[2]+(p[2]-m[2])*v];i.bar("#fc531f",x(h,u,.5),x(d,f,.5),.92),i.bar("#ffb938",x(h,u,.5),x(d,f,.5),.51)}}for(let o=0;o<11;o++)i.part("round",o<5?"#574252":"#8b7e85",e+o*o*.68,n+87+8*o,s+ot(o)*7,8+o,10+o,9+o);break}case"pine":$c(i,t,e,n,s,1.18);break;case"snow":case"ridge":{let a=t.type==="snow";for(let o=0;o<6;o++){let l=e+(o?xt(o*2)*48:0),c=s+(o?ot(o*2)*42:0),h=o?32+r()*61:117;i.blocks.push([l,c,24]),i.part("cliff",a?"#7694ae":"#954438",l,n+h*.42-12,c,23,h+27,23,o),i.part("cliff",a?"#e2ffff":"#dc7741",l,n+h*.92,c,19,9,19,o),!o&&a&&sn(i,t,l,n+h*.92+5,c,0,1.5,!0,!0)}break}case"forest":{i.blocks.push([e,s,11]);let a=t.name==="Tanglewood",o=t.name==="Giantfoot",l=t.name==="Lost Orchard",c=a?"#372238":o?"#683929":"#654032",h=a?["#322041","#63274d","#ad3651","#ff8759"]:o?["#18354e","#295a66","#438d88","#99dec2"]:l?["#923851","#dd5362","#ff9367","#ffdf87"]:["#14404a","#137452","#52ad53","#b9ea62"],u=[e,n-5,s],f=[e-3,n+34,s+1],d=[e+5,n+54,s-2];i.bar(c,u,f,9),i.bar(c,f,d,6);for(let x=0;x<10;x++){let m=x*2.4+t.id,p=xt(m),v=ot(m),y=o?35-x*2:32+6*ot(x*7),_=a?48+ot(x)*15:o?44+x*6:55+x*3,S=[e+p*13,n+6,s+v*13],b=[e+p*y*.64,n+_-15,s+v*y*.64],w=[e+p*y,n+_,s+v*y];if(i.bar(c,[e,n+19,s],S,4),i.bar(c,S,[e+p*30,n-6,s+v*30],2.5),i.bar(c,x<4?f:d,b,3.7),i.bar(c,b,w,2.4),Ns(i,h,...w,25,o?10:16,23,m,!0,l),a||!o&&x%2===0){let C=[w[0]+v*9,w[1]-22-x,w[2]-p*9];i.bar(c,w,C,.44),i.part("round",a?"#ff6d39":"#fff490",...C,1.3,3,1.3)}}let g=[e-6,n+(o?109:a?71:91),s];i.bar(c,d,g,4),Ns(i,h,...g,o?15:32,19,28,t.id,!0,l);break}default:sn(i,t,e,n,s,0,3.4,!0,!0),i.blocks.push([e,s,36])}}function cg(i,t,e,n,s,r,a){let o="#5f3240",l=(r()-.5)*7*s,c=[t+l*.81,e+7*s,n-1],h=[t+l*.35,e+10*s,n],u=["#bd567f","#fd92ae","#ffced4","#fff3de"];i.bar(o,[t,e-2,n],c,1.09*s),i.bar(o,c,h,.74*s);for(let f=0;f<6;f++){let d=f*2.4,g=xt(d)*s*5,x=ot(d)*s*5,m=t+l+g,p=e+(11+r()*5)*s,v=n+x,y=[m-.36*g,p-3*s,v-.26*x];i.bar(o,f%2?c:h,y,.53*s),i.bar(o,y,[m,p,v],.34*s),Ns(i,u,m,p,v,s*6.4,s*4,s*6,d,!0,!0);for(let _=0;_<41;_++){let S=_*2.4,b=2+r()*4,w=m+xt(S)*b,C=v+ot(S)*b,T=p+ot(_*7)*1.6+1;if(_>=9)continue;_<5&&Ns(i,u,w,T,C,2.87,1.66,2.83,S,!1);let E=m+xt(S)*b*1.23,I=v+ot(S)*b*1.23;for(let B=0;B<3;B++){let z=T-2.41+ot(_*1.38+B)*1.52,F=E+.53*B,X=I+xt(B*3)*.71,P=u[1+(_+B)%3];i.tri([F-.52,z,X],[F+.29,z-.63,X+.37],[F+.68,z+.14,X],P),i.tri([F-.52,z,X],[F-.36,z+.45,X+.5],[F+.68,z+.14,X],P)}if(_%3===0){let B=[w,T,C],z=[w+.55,T-3.66,C-.54];i.tri(B,[w+1.6,T+.5,C+.8],z,"#d9588d");for(let F=0;F<5;F++){let X=T-F*.82,P=ot(_+F)*.57;i.tri([w+P-.4,X,C],[w+P+.66,X+.28,C+.45],[w+P,X-1,C+.25],u[1+F%3])}}}}}function lg(i,t,e,n,s){for(let r of[-1,1]){let a=t+r*9*s;i.part("cylinder","#c83224",a,e+8*s,n,s,22*s,s),i.part("cylinder","#282444",a,e+s,n,s*1.3,s*5,s*1.3),i.part("round","#ff9639",a-r*2.6*s,e+13*s,n,1.2*s,1.9*s,1.2*s),i.bar("#17283a",[a,e+19*s,n],[t+r*15*s,e+20.5*s,n],.86*s),i.blocks.push([a,n,1+s])}i.part("box","#c93223",t,e+15*s,n,24*s,1.1*s,s),i.part("box","#dd4b26",t,e+18*s,n,27*s,1.6*s,2*s),i.part("box","#19334c",t,e+19*s,n,21*s,1.4*s,2.4*s),i.part("box","#ffd869",t,e+16*s,n,2.3*s,3.9*s,1.4*s)}function hg(i,t,e,n,s,r){i.blocks.push([t,n,s*13]);for(let a=0;a<r;a++){let o=s*(16-a*1.45),l=e+a*s*11;i.part("box","#ffdfaa",t,l+4*s,n,o*1.45,s*10,o*1.45);for(let c of[-1,1])for(let h=-2;h<=2;h++)i.part("box","#8d2323",t+h*o*.34,l+4*s,n+c*o*.73,s,10*s,s),i.part("box","#772536",t+c*o*.73,l+4*s,n+h*o*.34,s,10*s,s),h<2&&i.part("box","#ffa53a",t+(h+.5)*o*.34,l+4*s,n+c*o*.74,o*.21,s*4,s);for(let c of[-1,1]){i.part("box","#aa2c23",t,l+8*s,n+c*o*.84,2*o,1.3*s,s);for(let h of[-1,1])i.bar("#205169",[t+c*o*.72,l+10*s,n+h*o*.72],[t+c*o*1.05,l+13*s,n+h*o*1.05],s*.95)}i.part("roof","#193951",t,l+12*s,n,o*1.46,s*8,o*1.46),i.part("roof","#297987",t,l+13*s,n,o*1.37,s*8,o*1.37)}i.part("cone","#ffc24e",t,e+(r*11+8)*s,n,1.7*s,13*s,1.7*s)}function Qc(i,t,e,n,s,r){i.part("cliff",r,t,e+s*.39,n,s*.18,s*.87,s*.18),i.part("cone","#bbf9ff",t,e+s*.94,n,s*.16,s*.27,s*.16)}function Af(i,t,e,n,s,r){let a=r()>.5?"#ff6350":"#fd74ae";i.bar(a,[t,e-1,n],[t,e+8*s,n],s);for(let o=0;o<5;o++){let l=o*2.4,c=t+xt(l)*4*s,h=n+ot(l)*4*s;i.bar(a,[t,e+(o+1)*s,n],[c,e+(o+3)*s,h],s*.68),i.bar(a,[c,e+(o+3)*s,h],[c,e+(o+7)*s,h],s*.65),i.part("ball","#ffdf98",c,e+(o+7)*s,h,s,s,s)}}function bf(i,t,e,n,s,r){i.part("cliff","#fff1bf",t,e+6*s,n,1.85*s,14*s,1.85*s),i.part("round","#ffe3ac",t,e+12*s,n,8*s,1.5*s,8*s),i.part("round",r()>.5?"#db4055":"#944aba",t,e+14*s,n,8.2*s,4*s,8.2*s);for(let a=0;a<6;a++)i.part("ball","#fff399",t+5*s*xt(a),e+16.6*s,n+5*s*ot(a),1.2*s,s,1.2*s)}function fg(i,t,e,n,s,r,a){let o=t.type;if(o==="sakura"){if(t.culture==="han"?(sn(i,t,e,n,s,0,2.45,a,!0),i.blocks.push([e,s,26])):hg(i,e,n,s,1.2+t.style*.17,5),t.culture==="edo")for(let[l,c]of[[8,31],[-6,-6],[0,-41]])lg(i,l,Be(t,l,c),c,1);if(a)for(let l of[-1,1])for(let c=0;c<8;c++){let h=49-c*12,u=8*ot(.04*h)+l*(10+r()*3),f=Be(t,u,h);i.part("box","#654353",u,f+2,h,.75,6,.75),i.part("box","#ffad46",u,f+5,h,1.7,2,1.7),i.part("roof","#224055",u,f+6.6,h,2.1,1.4,2.1),c%3===0&&cg(i,u+17*l,f,h,1.12,r,!0)}}else if(o==="sky"){sn(i,t,e,n,s,0,1.55,a,!0),i.blocks.push([e,s,17]);for(let l=0;l<16;l++){let c=l*Me/16,h=e+xt(c)*29,u=s+ot(c)*29,f=l%4?24:37;i.part("cylinder","#fff1cb",h,n+f/2-4,u,2.6,f+8,2.6),i.part("cylinder","#d79842",h,n+f,u,3.4,3,3.4),i.part("cone","#158b9b",h,n+f+8,u,4,15,4)}for(let l=0;l<50;l++){let[c,h]=t.points[l*2];i.part("round","#fff7ed",c*.74,279,h*.74,45,19,41)}i.part("round","#ffc452",e,n+92,s,15,15,15)}else if(o==="spore"){bf(i,e,n,s,5,r),i.blocks.push([e,s,11]);for(let l=0;l<6;l++)bf(i,e+xt(l)*40,n,s+ot(l)*40,1.7+r(),r)}else if(o==="coral"){for(let l=0;l<8;l++){let c=l*Me/8,h=e+xt(c)*32,u=s+ot(c)*32;Af(i,h,n,u,2.1,r),i.part("cylinder","#e6c087",h,n+8,u,4,20,4)}i.part("round","#ffefcc",e,n+25,s,13,13,13)}else if(o==="crystal")for(let l=0;l<13;l++){let c=e+ot(l*2.4)*l*4,h=s+xt(l*2.4)*l*4,u=100-l*6;Qc(i,c,n-3,h,u,l%2?"#69bbda":"#9473da"),i.blocks.push([c,h,u*.18])}else return!1;return!0}var Us=Fs.clone();Us.onBeforeCompile=i=>{i.uniforms.breeze=Ro,i.uniforms.washMap=fr,i.uniforms.focus=tl,i.vertexShader=`varying vec3 foliage; uniform float breeze;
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
  `).replace("#include <dithering_fragment>","gl_FragColor.a=.28;")};var jc=new Map;function Ns(i,t,e,n,s,r,a,o,l,c,h=!1){let u=c?13:7,f=(d,g)=>{let x=d*Me/u,m=x+l,v=(1+.16*ot(m*3+l)+.074*xt(m*5+g)+.09*ot(x*7-g))*[.16,.89,1,.76,.31][g];return[e+xt(x)*r*v,n+a*([-.72,-.41,.09,.51,.79][g]+.13*ot(x*3+l)+.09*xt(x*6-l)),s+ot(x)*o*v]};for(let d=0;d<u;d++){for(let p=0;p<4;p++){let v=f(d,p),y=f(d+1,p),_=f(d+1,p+1),S=f(d,p+1),b=p===3?2:p===2?1:0;i.tri(v,S,_,t[b]),i.tri(v,_,y,t[p===3&&ot(d+l)>.24?3:b])}if(i.tri(f(d,4),[e,n+a*.93,s],f(d+1,4),t[3]),i.tri(f(d+1,0),[e,n-a*.81,s],f(d,0),t[0]),!c)continue;let g=d*Me/u,x=xt(g),m=ot(g);for(let p=1;p<=3;p++){let v=f(d,p),y=.9+.22*xt(d*7+p*2+l);Ps(i,v[0]+x*.42,v[1],v[2]+m*.42,g+.43*ot(d+p),r*y,a*y*(p===1?-1:1),t[p],h)}}}function ug(i,t,e,n){let s=new ge,r=i==="snow",a=i==="sakura",o=i==="spore",l=r||i==="pine",c=i==="volcano"||i==="ridge";if(i==="bamboo")for(let h=0;h<(n?6:3);h++){let u=ot(h*2.4)*3,f=xt(h*2.4)*3,d=16+8*e();if(s.part("cliff",h%2?"#447832":"#6a9d48",u,d/2-1,f,.49,d+2,.49),n)for(let g=2;g<d;g+=4)s.part("cylinder","#b5c360",u,g,f,.54,.23,.54);for(let g=0;g<9;g++){let x=g*2.4,m=d-g*.88;s.tri([u,m,f],[u+5*xt(x),m+1.8,f+5*ot(x)],[u+1.9*xt(x)-ot(x),m+1.9,f+1.9*ot(x)+xt(x)],g%2?"#87b736":"#268259")}}else if(i==="tundra"||i==="mesa"){let h=i==="tundra";for(let u=0;u<4;u++){let f=(h?4:18)*(1-u*.19);s.part("cliff",h?"#71b4db":"#b74629",u*2,f*.39,ot(u)*3,3,f,3,u),s.part("cliff",h?"#effbff":"#f78d51",u*2,f*.89,ot(u)*3,2.56,f*.18,2.6,u)}}else if(i==="cypress"){if(s.part("cliff","#643b26",0,2,0,.85,7,.85),n)for(let h=0;h<27;h++){let u=h*2.4,f=3.4-.004*(h-11)**2;Ps(s,f*xt(u),4+h*.79,f*ot(u),u,4.7,6,h>16?"#62ac54":"#248353")}s.part("round","#10594e",0,13,0,3.4,12,3.2),s.part("cone","#268149",0,22,0,2.7,11,2.7)}else if(i==="prairie")for(let h=0;h<9;h++){let u=xt(h*2.4)*2,f=ot(h*2.4)*2,d=1+e()*3;s.tri([u-.25,-1,f],[u+.25,-1,f+.3],[u+1,d,f],"#bb8c29"),s.part("ball","#ffda78",u+1,d,f,.25,.96,.29)}else if(["savanna","marsh","cloudwood"].includes(i)){let h=i==="marsh",u=i==="cloudwood",f=h?9:u?25:16;s.bar("#683f36",[0,h?3:-3,0],[2,f*.72,0],1.8);for(let d=0;d<(n?7:4);d++){let g=d*2.4,x=xt(g)*7,m=ot(g)*7;if(s.bar("#744732",[2,f*.6,0],[x,f,m],.73),h&&s.bar("#6f4529",[0,6,0],[x,-2,m],.68),s.part("ball",h?"#197758":u?"#216858":"#76812a",x,f,m,7,u?9:2.7,7),s.part("ball",h?"#55b262":u?"#459458":"#bcaf31",x,f+2,m,6.8,u?8:2,7),n)for(let p=0;p<11;p++){let v=g+p*2.4;Ps(s,x+6*xt(v),f+ot(v*4)*1.3,m+6*ot(v),v,7,h?-6:u?10:4,h?"#64bb55":u?"#6ea655":"#dda531")}n&&u&&s.bar("#497236",[x,f,m],[x+1,f-e()*18,m+2],.35)}}else if(c){let h=i==="volcano"?"#47324b":"#9c392d";if(s.part("cliff",h,0,3,0,6,14,5,.6),s.part("cliff","#e16142",0,10,0,4.85,1.3,4,.6),n)for(let u=0;u<6;u++)s.part("ball","#562738",xt(u)*5,1,ot(u)*5,2,4*e(),3)}else if(i==="crystal"){if(Qc(s,0,-2,0,25,t%2?"#7851c6":"#328caf"),n)for(let h=0;h<5;h++)Qc(s,xt(h)*4,-2,ot(h)*4,7+e()*9,h%2?"#70d6e0":"#a375c3")}else if(i==="cactus"){if(s.part("cylinder","#338862",0,5,0,1.62,14,1.62),n)for(let h of[-1,1])s.bar("#379851",[0,4+h,0],[4*h,6+h,0],1),s.bar("#61b356",[4*h,6+h,0],[4*h,11+h,0],1),s.part("round","#fd5866",4*h,11+h,0,1.1,.92,1.25)}else if(i==="coral"&&n)Af(s,0,0,0,1.5,e);else if(o){let h=["#e13c59","#5830b2","#e57b22","#e63971","#438adb"][t];if(s.part("cliff","#ffdca8",0,6,0,1.95,16,1.95),s.part(n?"round":"ball",h,0,14,0,8,4.9,8),n){s.part("round","#ffce7a",0,12,0,7.7,1.8,7.7);for(let u=0;u<16;u++){let f=u*2.4,d=2+e()*5;s.part("ball","#ffedc3",xt(f)*d,14+4.85*Sf(1-d*d/64),ot(f)*d,1,.45,1)}}}else if(l){let h=r?"#265174":["#135750","#21755e","#32587e","#b04925","#156162"][t];s.part("cliff","#5d3b35",0,5,0,.95,15,.95);for(let u=0;u<(n?5:2);u++){let f=n?u:u*3,d=7-f,g=8+3.7*f,x=n?11:8;for(let m=0;m<x;m++){let p=m*Me/x+u*2.4,v=d*(1+.18*ot(14*m+u)),y=(T,E,I)=>[v*E*xt(p+T),g+I,v*E*ot(p+T)],_=y(0,1.18,-6.6+ot(m)),S=y(0,0,6.4),b=y(-He/x,.82,-4.4),w=y(He/x,.82,-4.4),C=r?"#c4e6ef":h;if(s.tri(S,b,_,C),s.tri(S,_,w,r?"#99c3df":h),n){s.tri(b,_,y(0,0,-4),h),s.tri(w,_,y(0,0,-4),h);for(let T of[-1,1])s.tri(y(0,.32,2),y(.24*T,.69,-3.6),y(.19*T,1.09,-5.6),r?"#edfaff":u%2?"#388462":"#297068")}}}}else if(["palm","canal","desert"].includes(i))Ef(s,0,0,0,1.35,e);else{let h=a?[["#ac405f","#ff809e","#ffc0cf","#fff0e6"],["#a7497a","#ff90ae","#ffe2ea","#fff7db"],["#a83921","#fd603b","#ffb34c","#ffdf7f"]][t%3]:i==="sky"?["#1d5984","#1aa9a9","#72e5c1","#e0ffe2"]:i==="coral"?["#7741af","#ce4785","#fa8591","#ffc49f"]:[["#114c51","#2e8b56","#80bb3b","#c2df55"],["#154954","#19766b","#4ab86e","#99de70"],["#903929","#e16321","#ffa932","#ffe679"],["#154050","#38894c","#6eb631","#bcdc57"],["#20406a","#1a7176","#55b485","#b6ee75"]][t],u=a?"#662d46":"#4e3441",f=i==="forest"?26:14,d=[1.65,f*.43,.35],g=[-.52,f*.67,.6];n?(s.bar(u,[0,-3,0],d,1.39),s.bar(u,d,g,1.03)):s.bar(u,[0,-3,0],g,1.19);for(let x=0;x<(n?7:3);x++){let m=x*2.4+t*.74,p=xt(m),v=ot(m),y=x===0?1:4+e()*4,_=p*y,S=v*y,b=f+(x===0?6:e()*6-2);if(n){let w=[_*.74,b-4.1,S*.62];if(s.bar(u,x%2?d:g,w,.59),s.bar(u,w,[_,b,S],.38),s.bar(u,w,[_-3*v,b-.48,S+3*p],.24),Ns(s,h,_,b,S,6.65,5.48,5.72,m,!0,a),Ns(s,h,_-3.94*v,b-1.31,S+3.94*p,3.85,3.2,4,m+3,!1),a)for(let C=0;C<6;C++){let T=_+xt(C)*5.6,E=S+ot(C)*5.1;s.tri([T-.64,b-1,E],[T+.6,b,E+.47],[T+.96,b-3-e()*2,E+.74],h[C%2+1])}}else{let w=[_*.54,b,S*.54];s.tri([-.3,f*.48,0],[1.1,f*.49,1],w,u);let C=x===0?h[2]:h[1];s.part("ball",C,...w,8.8,5.2,8.3,m);for(let T=0;T<4;T++){let E=m+T*1.57;Ps(s,w[0]+7*xt(E),b+1,w[2]+7*ot(E),E,11,9,h[1+T%2],a)}x||s.part("ball",h[3],w[0]+1,b+2,w[2],7.6,4,7,m)}}if(n)for(let x=0;x<6;x++)s.bar(u,[xt(x)*3.5,-.7,ot(x)*3.5],[.99,4,0],.56)}return s.finish(Us).geometry}function dg(i,t){let e=new ge,n=i.type==="sakura",s=i.cold,r=i.dry||i.biome==="prairie"||["cactus","desert","ridge","volcano"].includes(i.type),a=s?"#78bcd5":r?"#af5d30":i.type==="crystal"?"#7956a9":"#68a64e",o=s?"#f3ffff":r?"#ffdf86":i.type==="crystal"?"#99edff":"#c9dd5f";for(let l=0;l<30;l++){let c=t()*6-3,h=t()*6-3,u=.32+t()*.84;e.tri([c-.17,-.4,h],[c+.21,-.32,h+.08],[c+.42,u,h+.24],l%4?a:o)}if(!r&&!s){let l=n?"#ff77ae":["#ffce34","#fffbee","#ed645d","#b992ff","#feac35"][i.style];for(let c=0;c<3;c++){let h=c*.66,u=1.32-t()*.64,f=ot(c);for(let d=0;d<5;d++){let g=d*Me/5;e.tri([h,u,f],[h+xt(g)*.48,u+.35,f+ot(g)*.48],[h+xt(g+1)*.5,u+.22,f+ot(g+1)*.5],c===0?"#fffbe1":l)}e.tri([h-.12,u+.12,f],[h+.17,u+.12,f+.08],[h,u+.37,f+.14],"#ffd749")}}for(let l=0;l<5;l++){let c=t()*6-3,h=t()*6-3,u=t()*Me,f=.13+t()*.32;if(l<2||r||s)e.part("ball",s?"#d7f1ff":r?l%2?"#aa6343":"#ebaf69":l?"#767367":"#b4ab85",c,.04,h,f,f*.61,f*.81,u);else{let d=xt(u)*f,g=ot(u)*f,x=n?"#ffaec5":i.wet?"#99be42":"#de9a43";e.tri([c-d,.06,h-g],[c+g*.5,.12,h-d*.5],[c+d,.06,h+g],x),e.tri([c-d,.06,h-g],[c-g*.5,.07,h+d*.5],[c+d,.06,h+g],x)}}return e.finish(Us).geometry}function pg(i,t){let e=new ge,n=i==="thorn",s=i==="candy",r=n?"#352136":s?"#975349":"#384478",a=[[0,-2,0],[-1,6,1],[2,10,-1],[1,15,0],[-2,20,1]];for(let o=1;o<5;o++)e.bar(r,a[o-1],a[o],2.1-o*.36);for(let o=0;o<7;o++){let l=o*2.4,c=11+o*1.82,h=a[1+Math.floor(o/2)],u=[xt(l)*6,c-3,ot(l)*6],f=[xt(l)*8,c,ot(l)*8];if(e.bar(r,h,u,.78),e.bar(r,u,f,.44),n)e.bar(r,u,[u[0]*1.56,c-2,u[2]*1.56],.27),e.part("cone",r,f[0],c+2,f[2],.52,5,.52),t&&(e.bar("#443842",f,[f[0],c-4,f[2]],.08),e.part("ball","#ffb879",f[0],c-4,f[2],.46,.94,.46));else{if(e.part(s?"round":"ball",s?["#ff86bf","#ffe29a","#77edcd"][o%3]:o%2?"#5cd3df":"#897cec",f[0],c,f[2],5.6,s?5:2.75,5.6),t)for(let d=0;d<10;d++){let g=d*.628+l;Ps(e,f[0]+5*xt(g),c+ot(d*2),f[2]+5*ot(g),g,5.7,-5,s?"#ffd99b":"#79ecf7",s)}if(t)for(let d=0;d<3;d++){let g=f[0]+d-1,x=f[2]+2*ot(d),m=c-3-d;e.bar("#9fdfdf",[g,c,x],[g,m,x],.095),e.part("ball","#fff4a4",g,m,x,.42,.83,.42)}}}return e.finish(Us).geometry}function Mf(i,t,e,n){let s=n===3,r=s?48:144,a=rand(31201*i.id+Math.imul(196613,t)+72577*e+2026),o=[],l=[],c=["tundra","mesa","savanna"].includes(i.biome)||["cactus","desert","volcano","ridge","coral","crystal"].includes(i.type),h=s?c||i.type==="snow"?33:115:c?7:i.type==="forest"?30:16;for(let p=0;p<h;p++){let v=(t+a())*r,y=(e+a())*r,_=.65+a()*.86,S=a()*Me,b=ot(v*.015+i.id)*xt(y*.012)+.41*ot(y*.027+v*.023);if(b<-.53||coastDistance(i,v,y)<(s?46:i.biome==="marsh"?-5:64)||s&&["town","desert","sakura","canal"].includes(i.type)&&Bt(v)>26&&Bt(v)<171&&Bt(y)<181||roadDistance(i,v,y)<(s?5.5:15)||i.districts.some(I=>{let B=v-I.x,z=y-I.z;if(I.kind==="ward")return Bt(B*I.dz-z*I.dx)<40&&Bt(B*I.dx+z*I.dz)<I.end/2+23;if(!s&&I.kind==="center"&&["town","desert","sakura","canal"].includes(i.type)&&Bt(v)<183&&Bt(y)<189)return!0;if(I.kind==="capital")return Bt(B)<212&&Bt(z)<212||Bt(B)<46&&z>0&&z<320;if(I.kind==="town"||I.kind==="port"){let F=I.kind==="town"?148:122;if(Bt(B)<F&&Bt(z)<70||Bt(z)<F&&Bt(B)<70)return!0}return["port","manor","farm"].includes(I.kind)?Bt(B)<94&&Bt(z)<106:s?I.kind==="town"&&Bt(B)<69&&Bt(z)<69:B*B+z*z<(I.kind==="town"?100:120)**2||Bt(B)<34&&z>0&&z<211}))continue;let C=n===0?el(i,v,y,coastDistance(i,v,y)):Be(i,v,y);Sn.position.set(v,C,y),Sn.rotation.set(0,S,0);let T=_*(s?.91:1.02+.42*b);Sn.scale.set(T,T*(s?1:1.1+.25*ot(v)),T);let E=_n(i,v,y);l.push(E.dark,E.magic,E.play),Sn.scale.y*=1+.32*E.magic+.29*E.dark,Sn.updateMatrix(),o.push(...Sn.matrix.elements)}if(!o.length)return null;let u=_n(i,(t+.5)*r,(e+.5)*r),f=!s&&rand(Math.imul(t,187169)+Math.imul(e,281947)+i.id*7919+89611)()<u.power*.78,d=u.play>.48?"candy":u.dark>.39?"thorn":"gem",g=f?d+n:i.biome+":"+i.style+":"+n;jc.has(g)||jc.set(g,f?pg(d,n===2):s?dg(i,rand(571)):ug(i.biome,i.style,rand(159+i.style),n===2));let x=jc.get(g),m=new oo(x,x.attributes.uv?Wc(Us):Us,o.length/16);return m.instanceMatrix.array.set(o),m.instanceColor=new Ss(new Float32Array(l),3),m.castShadow=n===2,m.receiveShadow=n>=2,m}function mg(i){let t=[],e=new ge,n=rand(61811+i.id*7919),s=["snow","crystal","pine"].includes(i.type),[r,a,o]=s?["#405684","#6a9fbe","#f6fdff"]:i.type==="desert"||i.type==="cactus"?["#994537","#db6b3d","#ffbe61"]:i.type==="volcano"||i.type==="ridge"?["#4d2b49","#973947","#ef6436"]:i.type==="spore"?["#362c56","#7a4c74","#fa8588"]:i.type==="sakura"?["#3d4564","#658598","#ffcbd3"]:["#26485a","#487974","#8ec147"],l=i.relief==="lagoon"?5:i.relief==="karst"?23:14;for(let h=0;h<l;h++){let u=h*2.4+i.id*.37,f=.21+n()*.61,d=xt(u)*i.w*f,g=ot(u)*i.h*f;h||(d=-Mn(451,i.w*.23),g=-Mn(874,i.h*.31));let x=coastDistance(i,d,g);if(x<270||i.sites.some(I=>Gn(d-I.x,g-I.z)<450)||roadDistance(i,d,g)<360)continue;let m=Mn(x*.95,(h?185+n()*416:526)*(i.relief==="dunes"?.48:1)),p=i.type==="volcano"&&h%3===0?"caldera":["table","badlands","dunes"].includes(i.relief)?"mesa":["karst","limestone","ravine"].includes(i.relief)?"tower":["glacier","alpine","cordillera"].includes(i.relief)?"horn":["dome","spine","horn","dome","tower"][(h+i.id)%5],v=s||i.biome==="tundra"||p==="horn"&&m>470&&i.relief==="cordillera",y=Mn(roadDistance(i,d,g)*.74,x*.72,...i.sites.map(I=>(Gn(d-I.x,g-I.z)-(I.kind==="capital"?275:165))*.72),m*{caldera:.63,mesa:.52,tower:.32,horn:.59,spine:.62,dome:.57}[p]),_=n()*Me,S=n()*.44-.22,b=n()*Me,w=Be(i,d,g)+m*.9,C={caldera:[1,.81,.58,.38,.22,.17,.12,0],mesa:[1,.81,.65,.61,.59,.53,.27,0],tower:[1,.74,.6,.53,.48,.39,.25,0],horn:[1,.78,.52,.36,.22,.14,.07,0],spine:[1,.77,.59,.48,.41,.31,.17,0],dome:[1,.93,.8,.7,.54,.41,.24,0]}[p],T=[],E=18;t.push([d,g,y*(p==="spine"?.36:.68)+2]);for(let I=0;I<C.length;I++){let B=[],z=[0,.15,.36,.56,.75,.9,.97,1][I];for(let F=0;F<E;F++){let X=F*Me/E,P=.14*ot(5*X+_+z)+.095*xt(8*X-2*z)+.11*ot(3*X+_),Y=C[I]*(.94+P+.05*n()),G=y*(Y*xt(X)+z*S),k=y*Y*ot(X)*(p==="spine"?.5:.87),M=d+G*xt(b)-k*ot(b),R=g+k*xt(b)+G*ot(b),D=w-m*(1-z)*.93;I?I<7&&(D+=m*((n()-.5)*.072+.09*P+.038*ot(4*X+_))):D=Math.min(D,Be(i,M,R))-32,p==="caldera"&&I>5&&(D-=m*(I===6?.17:.26)),B.push([M,D,R])}if(I===1)for(let[F,,X]of B)t.push([d+.89*(F-d),g+.89*(X-g),y*.25+2]);T.push(B)}for(let I=1;I<T.length;I++)for(let B=0;B<E;B++){let z=(B+1)%E,F=T[I-1][B],X=T[I-1][z],P=T[I][z],Y=T[I][B],G=I/7,k=.5+.5*xt(5*B+_),M=un(r).clone().lerp(un(a),.24+.46*G+.25*k);p==="mesa"&&M.multiplyScalar(I%2?.97:.71),v?M.lerp(un("#f1f9ff"),Wt((G-.53+.23*xt(3*B+_))*3.8)):p==="caldera"&&I>5?M.lerp(un("#ff6225"),I===7?.94:.35):p!=="horn"&&p!=="spine"&&M.lerp(un(o),Wt((G-.72)*3.9)*.84),e.tri(F,Y,X,M),I<7&&e.tri(X,Y,P,M)}}if(!e.p.length)return null;let c=e.finish(wf);return c.userData.blocks=t,c.castShadow=!1,c}function Kc(i,t,e,n,s){let[r,a,o]=[s.cold?["#a6b2c8","#c9d6de","#676f87"]:["#be905f","#c39664","#ad8056"],["#e3b568","#efc882","#b6783c"],s.culture==="loft"?["#706776","#988a85","#423f4b"]:["#aba79d","#d4cec2","#787069"],["#af6735","#cf9256","#693f30"]][s.paving],l=s.paving===3,c=l?52:26,h=130/c,u=l?2:s.paving===0?1:6,f=12/u;for(let d=0;d<2;d++){let g=(x,m)=>{let p=t+(d?x:m),v=e+(d?m:x);return[p,n(p,v)+.105,v]};for(let x=-c/2;x<c/2;x++){let m=x*h;if(!(d&&Bt(m+h/2)<5))for(let p=0;p<u;p++){let v=p*f-6,y=u>2&&(p===0||p===u-1)?o:(p+x)%3?r:a,_=m+h-(l?.15:.04),S=g(m,v),b=g(_,v),w=g(_,v+f-.04),C=g(m,v+f-.04);i.tri(S,b,w,y),i.tri(w,C,S,y)}}}}function gg(i,t,e,n){let s=new ge,r=rand(i.id*7919+e*3517+6931),a=(l,c)=>Be(i,l,c);if(s.blocks=[],t.kind==="center"){let l=i.id?0:-24,c=i.id?0:-74,h=a(l,c);if(fg(s,i,l,h,c,r,n)||ag(s,i,l,h,c,r),i.culture&&i.sites.length===1&&coastDistance(i,60,32)>24&&(sn(s,i,60,a(60,32),32,0,.86,n),s.blocks.push([60,32,10])),["town","canal","desert","sakura"].includes(i.type)){let u=i.type==="sakura"?2:3;for(let f of[-1,1])for(let d=0;d<u;d++){let g=f*(87+(i.type==="canal"?24:0)),x=(d-1)*119;coastDistance(i,g,x)<134||(To(s,i,g,x,a,rand(32191+i.id*179+d*691+f),n),n&&Kc(s,g,x,a,i))}}if(i.type==="sakura"&&n)for(let u=0;u<2;u++){let f=37-36*u;for(let d=-10;d<10;d++){let g=d*2,x=h+22+.032*g*g;if(s.bar("#623944",[g,x,f],[g+2,h+22+.032*(g+2)**2,f],.083),d%2===0){s.part("round",d%4?"#f73929":"#ff9d30",g,x-1.3,f,.8,1.17,.8);for(let m of[-1,1])s.part("cylinder","#722934",g,x-1.3+m,f,.45,.33,.45);s.part("cone","#ffc960",g,x-2.86,f,.17,.94,.17)}}}}else["port","capital","manor","farm"].includes(t.kind)?df(s,i,t,a,r,n,To,Kc):t.kind==="ward"?_f(s,i,t,a,n):t.kind==="town"?(To(s,i,t.x,t.z,a,r,n),n&&Kc(s,t.x,t.z,a,i)):vf(s,i,t.x,t.z,a,r,n,t.kind);let o=s.finish(Wi);if(o.userData.blocks=s.blocks,t.kind==="port"){o.userData.fleet=[];for(let l of[-1,1]){let c=new ge;if(!Zh(c,i,t,l))continue;let h=c.finish(Wi);h.castShadow=n,o.add(h),o.userData.fleet.push(h)}}if(s.rotor){let l=s.rotor.finish(Wi);l.position.set(t.x,a(t.x,t.z)+62,t.z+24),l.castShadow=n,o.add(l),o.userData.rotor=l}return o.castShadow=o.receiveShadow=n,o}function xg(i,t,e){let n=new ge,s=rand(Math.imul(t,32179)+Math.imul(e,91081)+i.id*359381),r=i.cold,a=i.type==="volcano"||i.type==="ridge",o=r?"#7498b9":a?"#4f3b4a":i.dry?"#bc7052":"#757983";for(let c=0;c<96;c++){let h=(t+s())*144,u=(e+s())*144,f=coastDistance(i,h,u);if(f<1||f>68||i.port&&Bt(h-i.port.x)<26&&Bt(u-i.port.shore)<130||roadDistance(i,h,u)<14)continue;let d=Be(i,h,u),g=_n(i,h,u);if(ot(h*.044+i.id)+xt(u*.059)>.73||r&&s()<.37){let m=.45+s()*1.34;for(let p=0;p<5;p++){let v=h+ot(p*2.4)*p*m,y=u+xt(p*2.4)*p*m,_=Be(i,v,y),S=(2.1-.39*p)*m;n.part("ball",p%2?"#807976":o,v,_-.16,y,S,.58*S,.74*S,p),r&&n.part("ball","#e5faff",v,_+.19*S,y,S*.95,.46*S,.72*S,p)}}else if(f>27&&!r&&!a){f>42&&s()<.15&&["palm","coral"].includes(i.biome)&&Ef(n,h,d,u,.72,s);let m=i.wet?"#468951":i.dry?"#c9943d":"#99ab54";for(let p=0;p<22;p++){let v=p*2.4,y=h+2.8*ot(v)*s(),_=u+2.8*xt(v)*s(),S=d+1+s()*2.2;n.tri([y-.26,d-.52,_],[y+.21,d-.5,_+.15],[y+2*ot(v),S,_+xt(v)],p%4?m:"#ead88b")}if(g.magic>.38)for(let p=0;p<3;p++)n.part("ball",g.glow,h+ot(p*3)*2,d+2.16,u+xt(p*3)*2,.46,.44,.42)}else if(f>10&&!r&&s()<.16)n.bar("#9a7550",[h-3,d+.04,u-1],[h+3,d+.19,u+1],.43),n.bar("#bb9465",[h,d+.21,u],[h-1,d+.54,u+2],.25);else if(f<26&&!r){let m=s()<.5?"#ff8958":"#ffd8bd";for(let p=0;p<5;p++){let v=p*Me/5;n.tri([h-.19*xt(v),d+.1,u+.19*ot(v)],[h+.19*xt(v),d+.12,u-.19*ot(v)],[h+ot(v)*.85,d+.11,u+xt(v)*.85],m)}n.part("ball",m,h,d+.09,u,.33,.18,.33)}}if(!n.p.length)return null;let l=n.finish(Wi);return l.castShadow=!1,l}function _g(i){let t=new Map,e=-1e6,n=0;function s(a){a&&(i.remove(a),a.isInstancedMesh?a.dispose():a.traverse(o=>{o.material.userData.routes&&(o.material.userData.routes.dispose(),o.material.dispose()),o.geometry.dispose()}))}function r(a,o,l=!1){if(!(!l&&Gn(e-a,n-o)<20)){e=a,n=o;for(let c of worlds){let m=function(y,_){if(!g.has(y)){let S=_();g.set(y,S),S&&(S.position.set(c.x,0,c.y),i.add(S))}return x.add(y),g.get(y)},v=function(y,_,S){let b=Math.floor((h-_)/y),w=Math.floor((h+_)/y),C=Math.floor((u-_)/y),T=Math.floor((u+_)/y);for(let E=b;E<=w;E++)for(let I=C;I<=T;I++){let B=(E+.5)*y,z=(I+.5)*y,F=Gn(B-h,z-u);F>_||Bt(B)>1.25*c.w+y||Bt(z)>1.25*c.h+y||S(E,I,F)}},h=a-c.x,u=o-c.y,f=t.get(c);if(Bt(h)>1.25*c.w+2900||Bt(u)>1.25*c.h+2900){if(f){for(let y of f.parts.values())s(y);t.delete(c)}continue}planRoads(c);let d=f||{parts:new Map,blocks:[]},g=d.parts,x=new Set;d.rotors=[],d.fleet=[],d.blocks=[],t.set(c,d);let p=m("p",()=>mg(c));if(p)for(let y of p.userData.blocks)Bt(h-y[0])<510&&Bt(u-y[1])<510&&d.blocks.push(y);for(let y=0;y<c.districts.length;y++){let _=c.districts[y],S=Gn(h-_.x,u-_.z);if(S>(_.kind==="ward"?1320:2300))continue;let b=S<(_.kind==="capital"?525:390),w=m("s"+y+":"+b,()=>gg(c,_,y,b));b&&d.blocks.push(...w.userData.blocks),w.userData.fleet&&d.fleet.push(...w.userData.fleet),w.userData.rotor&&d.rotors.push(w.userData.rotor)}v(Co,2620,(y,_,S)=>{let b=S<645;m("g"+y+":"+_+":"+b,()=>og(c,y,_,b))}),v(144,870,(y,_,S)=>{let b=S<160?2:0;m("t"+y+":"+_+":"+b,()=>Mf(c,y,_,b))}),Bt(coastDistance(c,h,u))<510&&v(144,335,(y,_)=>m("beach"+y+":"+_,()=>xg(c,y,_))),v(48,113,(y,_)=>m("f"+y+":"+_,()=>Mf(c,y,_,3)));for(let[y,_]of g)x.has(y)||(s(_),g.delete(y))}}}return{nearby:t,stream:r}}var vg=`
varying vec3 world;
void main(){vec4 pos=modelMatrix*vec4(position,1.);world=pos.xyz;gl_Position=projectionMatrix*viewMatrix*pos;}`;function yg(i){let t=new ue,e=[],n=new ge;n.part("round","#167281",0,0,0,4,1.8,8),n.part("round","#ffeabb",0,-.76,0,3.9,1.35,7.8),n.bar("#184978",[0,0,5],[0,1,20],.28),n.part("ball","#ffc361",0,1,20,.73,.73,1.6);for(let _ of[-1,1]){n.part("round","#10263d",_*2.2,.3,-5.8,.64,.71,.83),n.part("ball","#fffacc",_*2.3,.57,-6.5,.26,.25,.22),n.bar("#ffae40",[_*2,0,-5],[_*4,2,-10],.57);let S=new ge;S.tri([0,0,-6],[17*_,.4,1],[0,0,6],"#25a8b7"),S.tri([0,0,-6],[17*_,.4,1],[13*_,.5,-3],"#ffb23e"),S.tri([0,0,6],[17*_,.4,1],[7*_,.2,6],"#154771");for(let w=0;w<5;w++)S.part("ball","#ffe69e",(3+2*w)*_,.11*w,-2+.5*w,.63,.26,1.2);let b=S.finish();b.position.x=1.4*_,t.add(b),e.push(b)}t.add(n.finish()),i.add(t);let s=new ue,r=new ge,a=new ge;r.part("round","#47a085",0,7,0,7.4,5,4.3),r.part("round","#f8d58e",0,5.6,0,6.8,3.8,4.4);for(let _ of[-1,1])for(let S of[-1,1])r.part("cliff","#318579",4*_,3,2.35*S,1.63,8,1.54);for(let _=0;_<8;_++)r.part("ball","#47a085",6+_*1.85,7-_*.45,0,3,3-_*.32,3-_*.32),r.part("cone","#ff945f",_*2,12-_*.85,0,1.6-_*.14,4-_*.25,1);a.bar("#47a085",[0,0,0],[-4,15,0],2),a.part("round","#5fc9a6",-6,15,0,4.5,3,3),a.part("round","#ffe3ad",-8,14,0,3.5,1.75,2.8);for(let _ of[-1,1])a.part("round","#173345",-6.7,15.7,_*2.73,.64,.84,.45),a.part("ball","#fffafa",-6.95,16.02,_*3.05,.24,.3,.2),a.bar("#ffc86c",[-5,17,_],[-3,20,3*_],.63);let o=a.finish();o.position.set(-4,8,0),s.add(r.finish(),o),i.add(s);let l=Fs.clone();for(let _ of[s,t])_.traverse(S=>{S.isMesh&&(S.material=l)});let c=rand(4841),h=430,u=new Ue,f=new Ye(new Float32Array(3*h),3),d=Array.from({length:h},()=>[c()*86,c()*48,c()*86]);u.setAttribute("position",f);let g=new tr(u,new ws({size:.37,transparent:!0,opacity:.88,depthWrite:!1}));g.material.onBeforeCompile=_=>{_.fragmentShader=_.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   vec2 spot=gl_PointCoord-.5;
   float dist=length(vec2(spot.x-spot.y*.4,spot.y*1.2));
   diffuseColor.a*=1.-smoothstep(.21,.5,dist);
  `)},g.frustumCulled=!1,i.add(g);let x={snow:16777215,crystal:12451839,sakura:16758221,volcano:16744741,spore:16772232,forest:16776075,coral:11796479,sky:16775871},m=(_,S)=>_-S*Math.floor(_/S)-S*.5,p=-9999,v=0,y=!1;return(_,S,b,w,C,T,E)=>{let I=T.power*E;l.color.setRGB(1,1,1).lerp(T.stone,.73*I),l.emissive.copy(T.glow).multiplyScalar(.057*I);let B=S?.type;if(s.visible=["pine","forest","spore","cactus"].includes(B),s.visible){let M=_*.21,R=22+4*xt(M),D=103+4*ot(M);s.position.set(S.x+R,Be(S,R,D),S.y+D),s.rotation.y=.28+.15*ot(M),o.rotation.z=.24+.36*ot(_*.8),o.rotation.x=.17*xt(M)}Gn(b-p,C-v)>330&&(p=b,v=C,y=!S);let z=_*.19,F=p+ot(z)*84,X=v-(y?142:34)-xt(z)*56,P=islandAt(F,X),Y=1-Wt((Gn(F-b,X-C)-58)/48),G=y?4+8*ot(2*z)+Y*(w+52):w+55+13*ot(z);if(t.position.set(F,De(G,P?Be(P,F-P.x,X-P.y)+35:0),X),t.rotation.set(.09*xt(2*z),-He/2-z,.17*ot(z),"YXZ"),e[0].rotation.z=ot(_*2)*.39,e[1].rotation.z=-e[0].rotation.z,g.visible=!!x[B]||I>.015,!g.visible)return;g.material.opacity=x[B]?.84:I*.83,g.material.size=.33+.24*T.magic*E,g.material.color.setHex(x[B]||16772524).lerp(T.glow,I);let k=["snow","sakura","sky","crystal"].includes(B);for(let M=0;M<h;M++){let[R,D,V]=d[M],N=1.2+I*3.4;f.setXYZ(M,b+m(R-b+ot(_+M)*N+_*2,86),w+14+m(D-w+_*(k?-3:2)+I*ot(_*.81+M)*3,48),C+m(V-C+xt(_+M)*N,86))}f.needsUpdate=!0}}var Cf=`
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
`,bg=Cf+`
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
}`,Mg=`
uniform float t,storm;
varying vec3 world;
void main(){
 vec3 p=position;
 p.xy*=135.+4165.*pow(abs(p.xy),vec2(2.));
 world=(modelMatrix*vec4(p,1.)).xyz;
 float waves=sin(dot(world.xz,vec2(.086,.044))+t*1.45)+.57*cos(dot(world.xz,vec2(.14,-.094))-t*1.93);
 world.y=waves*(.26+.23*storm)*(1.-smoothstep(140.,490.,length(p.xy)));
 gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
}`,Sg=Cf+`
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
}`,lr={clear:[14087160,2923498,0,0,57e-5],squall:[8296877,2504528,.94,1,.00145],rain:[11061988,4811150,.76,.68,96e-5],mist:[14543332,6918829,.55,0,.0023],snow:[14743295,9218762,.59,0,.00118],aurora:[8048601,1255778,.7,0,61e-5],dust:[16301171,13530173,.63,0,.00153],ember:[16492404,9385292,.68,0,.00109],bloom:[16769771,11957710,.38,0,64e-5]};function wg(i){let t=new Ue,e=[],n=rand(52);for(let a=0;a<1100;a++){let o=n()*120,l=n()*75,c=n()*120;e.push(o,l,c,o,l,c)}t.setAttribute("position",new ce(e,3));let s={clock:{value:0},force:{value:0}},r=new lo(t,new Ze({uniforms:s,transparent:!0,depthWrite:!1,vertexShader:`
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
   void main(){gl_FragColor=vec4(.74,.87,1.,alpha);}`}));return r.frustumCulled=!1,i.add(r),(a,o)=>{r.visible=o>.01,s.clock.value=a,s.force.value=o}}window.makeVista=function(i){let t=new so({canvas:i,antialias:!1,alpha:!1,powerPreference:"high-performance"});t.shadowMap.enabled=!0,t.shadowMap.type=_o;let e=new bs,n=new Xe(61,1,.34,6500);e.fog=new ro(13494772,57e-5);let s=new xo(16772816,2.05);s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{left:-94,right:94,top:94,bottom:-94,near:1,far:520}),s.shadow.normalBias=.14,s.shadow.bias=-25e-5;let r=new po(16776703,10205642,1.85),a=new go(16762497,0,47,1.5);e.add(s,s.target,r,a);let o={value:0},l={value:0},c=yg(e),h=tf(t,e,n,o,l),u=Hn(13494772),f=Hn(16755322),d=Hn(3690377),g=Hn(16772816),x=Hn(9555967),m=Hn(16750417),p=wg(e),v={grain:fr,cloudRoll:ef(rand(819)),solar:{value:Xi()},luna:{value:Xi()},gloom:{value:0},spell:{value:0},ember:{value:0},joy:{value:0},realmSky:{value:Hn(16777215)},t:{value:0},dusk:o,night:l,horizonTint:{value:Hn(16777215)},zenith:{value:Hn(16777215)},veil:{value:0},storm:{value:0},curtain:{value:0},bow:{value:0},fogfall:{value:lr.clear[4]}},y=new we(new ho(5260,42,24),new Ze({side:qe,vertexShader:vg,fragmentShader:bg,uniforms:v,depthWrite:!1})),_=new we(new Si(2,2,96,96),new Ze({vertexShader:Mg,fragmentShader:Sg,uniforms:v}));_.frustumCulled=!1,_.rotation.x=-He/2,e.add(y,_);let S=rand(905),b=new Ue,w=[];for(let Z=0;Z<120;Z++)w.push((S()<.5?1:-1)*(1+S()*2),S(),S());b.setAttribute("position",new ce(w,3));let C=new tr(b,new ws({size:.56,color:15466495,transparent:!0,opacity:.82}));C.frustumCulled=!1,e.add(C);let T=mf(ge,{Group:ue}),E=gf(ge,{Group:ue});e.add(T.group,E);let I=new ge;for(let Z=0;Z<4;Z++){let K=Z*1.53+.32,pt=ot(K)*781,W=xt(K)*781,At=125+Z*20;I.part("ball","#776355",pt,At,W,58,32,49),I.part("cylinder","#88bd4a",pt,At+20,W,44,7,44);for(let H=0;H<7;H++)I.part("round","#fffdfa",pt+xt(H)*31,At-9,W+ot(H)*31,26,12,24),I.part("cone","#317b4c",pt+xt(H)*26,At+33,W+ot(H)*26,8,26,8);I.part("cylinder","#ffdf9d",pt,At+38,W,10,31,10),I.part("cone","#198287",pt,At+66,W,13,29,13)}let B=I.finish();e.add(B);let z=new ge;for(let Z=0;Z<45;Z++){let K=Z*2.4,pt=69+S()*270,W=38+S()*117,At=ot(K)*pt,H=xt(K)*pt;z.part("round",Z%3?"#ff6b32":"#ffb44e",At,W,H,1.65,2.7,1.65),z.part("cylinder","#77333d",At,W-2,H,1.27,.42,1.27),z.part("ball","#fff3ad",At,W-2.3,H,.74,.85,.74),z.part("box","#e34530",At,W-3.61,H,.25,2,.13)}let F=z.finish(Wi);F.castShadow=!1,e.add(F);let X=[];for(let Z=0;Z<9;Z++){let K=new ue;for(let pt of[-1,1]){let W=new ge;W.tri([0,0,0],[pt*2,.5,0],[0,0,1.1],"#fffefa"),W.tri([pt*2,.5,0],[pt*3.4,.22,.6],[0,0,1.1],"#fffbec"),K.add(W.finish())}X.push(K),e.add(K)}let{nearby:P,stream:Y}=_g(e),G=sf(e,ge,Be),k=hf(e,ge,Be,worlds,climateAt),M=Kh(e,ge,Be,worlds),R=$h(e,ge,Be),D=uf(e,ge,Be),V=af(ge,e,Be,P),N=He,q=1,Q=0,at=0,gt=0;function vt(){q=Math.min(devicePixelRatio||1,1.55,Sf(185e4/(innerWidth*innerHeight))),t.setPixelRatio(q),t.setSize(innerWidth,innerHeight,!1),n.aspect=innerWidth/innerHeight,n.fov=n.aspect<.8?74:60,n.updateProjectionMatrix()}vt(),addEventListener("resize",vt);function O(Z,K,pt,W,At){let H=player.x,tt=player.y,j=Z/1e3,ht=Ao(K,H,tt),{weather:dt,strength:U,offshore:A,coast:J}=K?{weather:K.weather,strength:1}:climateAt(H,tt),[lt,ft,ct,It,St]=lr[dt]||lr.clear,Rt=It*U,ee=dt==="aurora"?U:0,_t=xt(j*Me/360),Mt=l.value=Wt((.08-_t)*2.3),Ot=o.value=Wt(1-Bt(_t-.08)*2.1),zt=j*Me/360,Pt=v.solar.value.set(.47-.38*ot(zt),.41*_t+.044,-.88).normalize(),Qt=v.luna.value.set(-.36+.4*ot(zt),-.42*_t+.03,-.9).normalize();s.intensity=(2.32-Mt*1.16)*(1-Rt*.61),s.color.copy(g).lerp(m,Ot).lerp(x,Mt),r.intensity=1.91-.97*Mt-.31*Ot,r.color.setHex(16776703).lerp(x,Mt).lerp(un(lt),U*.25),e.fog.color.copy(u).lerp(un(lt),U).lerp(f,Ot*.91).lerp(d,Mt*.94),e.fog.density=lr.clear[4]+(St-lr.clear[4])*U;let Ht=K||J,jt=Ht?_n(Ht,H-Ht.x,tt-Ht.y):or,$=K?1:1-Wt(A/650),bt=jt.dark*$,ut=jt.magic*$,mt=jt.power*$;a.position.set(H,ht+6,tt),a.intensity=(3+41*Mt)*bt,c(j,K,H,ht,tt,jt,$),v.gloom.value=bt,v.spell.value=ut,v.joy.value=jt.play*$,v.ember.value=jt.red*$,v.realmSky.value.copy(jt.sky).multiplyScalar(1-.83*Mt).convertLinearToSRGB(),e.fog.color.lerp(jt.fog,mt*.89).multiplyScalar(1-mt*.66*Mt),e.fog.density+=jt.mist*$,s.intensity*=1-.63*bt+.17*ut,s.color.lerp(jt.glow,mt*.31),r.color.lerp(jt.fog,mt*.48),r.intensity*=1-.41*bt+.15*ut,v.horizonTint.value.copy(e.fog.color).convertLinearToSRGB(),v.zenith.value.copy(un(ft)).multiplyScalar(1-Mt*.92).convertLinearToSRGB(),v.fogfall.value=e.fog.density,v.veil.value=U*ct,v.storm.value=Rt,v.t.value=j,v.curtain.value=ee*(.56+.44*Mt),v.bow.value=(1-bt)*(dt==="bloom"||dt==="rain"?U:0)*(1-Mt),p(j,Rt),Y(H,tt),R(j,K,H,tt),O.visitor=M.update(j,K,H,tt),k(j,K,H,ht,tt),G(j,K,H,tt);for(let qt of P.values())qt.fleet.forEach((Ft,xe)=>Ft.position.y=.26*ot(j*1.6+xe*2));V(j,K,H,tt,jt),D(j,K,H,tt,Mt,dir,A);for(let qt of P.values())for(let Ft of qt.rotors)Ft.rotation.z=j*.44;_.position.set(H,0,tt),y.position.set(H,ht,tt),B.position.set(H,De(ht+40,K?.type==="sky"?525:154)+ot(j*.3)*6,tt),F.visible=!!K&&["spore","sakura","town"].includes(K.type),F.visible&&F.position.set(K.x+ot(j*.13)*21,23+ot(j*.31)*7,K.y+xt(j*.11)*19),B.visible=K?.type==="sky"||dt==="bloom"&&U>.45,s.target.position.set(H,ht,tt),s.position.copy(Pt).lerp(Qt,Mt),s.position.y=De(.33,s.position.y),s.position.setLength(250).add(s.target.position);for(let qt=0;qt<X.length;qt++){let Ft=X[qt],xe=j*.11+qt*.74;Ft.position.set(H+ot(xe)*(90+12*qt),38+ht+ot(qt*5)*12,tt+xt(xe)*131),Ft.rotation.y=xe,Ft.children[0].rotation.z=ot(j*4+qt)*.4,Ft.children[1].rotation.z=-Ft.children[0].rotation.z}Ro.value=j,T.group.userData.tick(j,walking,gait),E.userData.tick(j,walking),(walking||dir===-He/2)&&(N=He/2-dir),T.group.visible=!!K&&!At,E.visible=!K&&!At,T.group.position.set(H,ht+(walking?.19*Bt(ot(gait)):0),tt),T.group.rotation.y=N;for(let qt=0;qt<2;qt++){let Ft=walking?ot(gait+qt*He):0;T.legs[qt].rotation.x=Ft*.69,T.arms[qt].rotation.x=-Ft*.52}let Et=ot(H*.086+tt*.044+j*1.45)+.57*xt(H*.14-tt*.094-j*1.93);E.position.set(H,.16+Et*(.26+.23*Rt),tt),E.rotation.set(.03*ot(j),N,.055*ot(1.5*j),"YXZ");let wt=(K?25:42)/zoom,Vt=K?5.5:9;if(C.visible=walking&&!K,C.visible){C.position.set(H,0,tt),C.rotation.y=N;let qt=b.attributes.position;for(let Ft=0;Ft<120;Ft++){let xe=(w[Ft*3+2]+j*1.3)%1;qt.setXYZ(Ft,w[Ft*3]*(1+xe*1.9),.15+w[Ft*3+1]*(1-xe),-3-23*xe)}qt.needsUpdate=!0}if(At)n.position.set(H,ht+Vt,tt),n.lookAt(H+ot(pt),ht+Vt+Math.tan(.28-W),tt-xt(pt));else{let qt=H-ot(pt)*wt*xt(W),Ft=tt+xt(pt)*wt*xt(W),xe=islandAt(qt,Ft);n.position.set(qt,De(ht+Vt+ot(W)*wt,2+Ao(xe,qt,Ft)),Ft),n.lookAt(H,ht+Vt+wt*.173,tt)}tl.value.set(H,ht+3,tt),h();let he=Z-Q;Q=Z,he>0&&he<2e3&&(gt+=he,++at===25&&(gt/25>32&&q>.77&&(q*=.83,t.setPixelRatio(q)),gt=at=0))}return O.grade=(Z,K,pt,W,At)=>Math.abs(Ao(Z,K+W*10,pt+At*10)-Ao(Z,K,pt))*.1,O.landAt=Z=>{let K=islandAt(Z.x,Z.y);if(!K)return;Y(Z.x,Z.y,!0);let pt=P.get(K).blocks.slice();if(K.type==="ridge"){for(let[At,H]of P)if(At!==K&&At.type==="ridge")for(let[tt,j,ht]of H.blocks)pt.push([tt+At.x-K.x,j+At.y-K.y,ht])}let W=(At,H)=>!pt.some(([tt,j,ht])=>(At-K.x-tt)**2+(H-K.y-j)**2<ht*ht);if(!W(Z.x,Z.y))for(let At=3;At<De(K.w,K.h);At+=3)for(let H=0;H<36;H++){let tt=Z.x+ot(H*Me/36)*At,j=Z.y+xt(H*Me/36)*At;if(W(tt,j)&&islandAt(tt,j)===K){Z.x=tt,Z.y=j;return}}},O.blocked=(Z,K)=>{let pt=islandAt(Z,K),W=P.get(pt);if(!W)return!1;function At(H,tt){return tt.blocks.some(([j,ht,dt])=>{let U=H.x+j,A=H.y+ht,J=(Z-U)**2+(K-A)**2;return J<dt*dt&&J<(player.x-U)**2+(player.y-A)**2})}if(At(pt,W))return!0;if(pt.type==="ridge"){for(let[H,tt]of P)if(H!==pt&&H.type==="ridge"&&At(H,tt))return!0}return!1},O.legend=So,O.sightings=k.sites,O.visitors=M,O.population=Z=>[Jh(Z),So(Z)].filter(Boolean).join(" \xB7 "),O.realm=_n,O.routeNames=Wh,O};})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
