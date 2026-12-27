(()=>{var Ef=0,jl=1,Af=2;var au=1,al=2,Qn=3,Si=0,cn=1,gn=2,Mi=0,Es=1,Ql=2,th=3,eh=4,Tf=5,Gi=100,Cf=101,Rf=102,If=103,Pf=104,Lf=200,Df=201,Uf=202,Nf=203,Xa=204,qa=205,Ff=206,Of=207,Bf=208,zf=209,kf=210,Vf=211,Hf=212,Gf=213,Wf=214,Ya=0,Za=1,Ja=2,Rs=3,$a=4,Ka=5,ja=6,Qa=7,cl=0,Xf=1,qf=2,bi=0,Yf=1,Zf=2,Jf=3,$f=4,Kf=5,jf=6,Qf=7,nh="attached",td="detached",cu=300,Is=301,Ps=302,tc=303,ec=304,No=306,nc=1e3,qi=1001,ic=1002,_n=1003,ed=1004;var Hr=1005;var zn=1006,fa=1007;var Yi=1008;var ii=1009,lu=1010,hu=1011,yr=1012,ll=1013,Zi=1014,kn=1015,br=1016,hl=1017,ul=1018,Ls=1020,uu=35902,fu=1021,du=1022,Sn=1023,pu=1024,mu=1025,As=1026,Ds=1027,gu=1028,fl=1029,_u=1030,dl=1031;var pl=1033,uo=33776,fo=33777,po=33778,mo=33779,sc=35840,rc=35841,oc=35842,ac=35843,cc=36196,lc=37492,hc=37496,uc=37808,fc=37809,dc=37810,pc=37811,mc=37812,gc=37813,_c=37814,xc=37815,vc=37816,yc=37817,Mc=37818,bc=37819,Sc=37820,wc=37821,go=36492,Ec=36494,Ac=36495,xu=36283,Tc=36284,Cc=36285,Rc=36286;var _o=2300,Ic=2301,da=2302,ih=2400,sh=2401,rh=2402;var nd=3200,id=3201;var ml=0,sd=1,yi="",ke="srgb",Ws="srgb-linear",Fo="linear",fe="srgb";var hs=7680;var oh=519,rd=512,od=513,ad=514,vu=515,cd=516,ld=517,hd=518,ud=519,ah=35044;var ch="300 es",ei=2e3,xo=2001,wi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pa=Math.PI/180,Pc=180/Math.PI;function Xs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function an(i,t,e){return Math.max(t,Math.min(e,i))}function fd(i,t){return(i%t+t)%t}function ma(i,t,e){return(1-e)*i+e*t}function fr(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function on(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ne=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Jt=class i{constructor(t,e,n,s,r,o,a,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let m=this.elements;return m[0]=t,m[1]=s,m[2]=a,m[3]=e,m[4]=r,m[5]=l,m[6]=n,m[7]=o,m[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],m=n[4],f=n[7],c=n[2],p=n[5],_=n[8],g=s[0],d=s[3],u=s[6],v=s[1],y=s[4],M=s[7],T=s[2],R=s[5],w=s[8];return r[0]=o*g+a*v+l*T,r[3]=o*d+a*y+l*R,r[6]=o*u+a*M+l*w,r[1]=h*g+m*v+f*T,r[4]=h*d+m*y+f*R,r[7]=h*u+m*M+f*w,r[2]=c*g+p*v+_*T,r[5]=c*d+p*y+_*R,r[8]=c*u+p*M+_*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],m=t[8];return e*o*m-e*a*h-n*r*m+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],m=t[8],f=m*o-a*h,c=a*l-m*r,p=h*r-o*l,_=e*f+n*c+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/_;return t[0]=f*g,t[1]=(s*h-m*n)*g,t[2]=(a*n-s*o)*g,t[3]=c*g,t[4]=(m*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(n*l-h*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ga.makeScale(t,e)),this}rotate(t){return this.premultiply(ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ga=new Jt;function yu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function dd(){let i=vo("canvas");return i.style.display="block",i}var lh={};function _r(i){i in lh||(lh[i]=!0,console.warn(i))}function pd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function md(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function gd(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Qt={enabled:!0,workingColorSpace:Ws,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=ni(i.r),i.g=ni(i.g),i.b=ni(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=Ts(i.r),i.g=Ts(i.g),i.b=Ts(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===yi?Fo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ts(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hh=[.64,.33,.3,.6,.15,.06],uh=[.2126,.7152,.0722],fh=[.3127,.329],dh=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qt.define({[Ws]:{primaries:hh,whitePoint:fh,transfer:Fo,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:uh,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:hh,whitePoint:fh,transfer:fe,toXYZ:dh,fromXYZ:ph,luminanceCoefficients:uh,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}});var us,Lc=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{us===void 0&&(us=vo("canvas")),us.width=t.width,us.height=t.height;let n=us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_d=0,yo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Xs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_a(s[o].image)):r.push(_a(s[o]))}else r=_a(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function _a(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Lc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xd=0,ln=class i extends wi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=qi,s=qi,r=zn,o=Yi,a=Sn,l=ii,h=i.DEFAULT_ANISOTROPY,m=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Xs(),this.name="",this.source=new yo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ne(0,0),this.repeat=new ne(1,1),this.center=new ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==cu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case nc:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case nc:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=cu;ln.DEFAULT_ANISOTROPY=1;var Me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],m=l[4],f=l[8],c=l[1],p=l[5],_=l[9],g=l[2],d=l[6],u=l[10];if(Math.abs(m-c)<.01&&Math.abs(f-g)<.01&&Math.abs(_-d)<.01){if(Math.abs(m+c)<.1&&Math.abs(f+g)<.1&&Math.abs(_+d)<.1&&Math.abs(h+p+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(h+1)/2,M=(p+1)/2,T=(u+1)/2,R=(m+c)/4,w=(f+g)/4,O=(_+d)/4;return y>M&&y>T?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=R/n,r=w/n):M>T?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=R/s,r=O/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=w/r,s=O/r),this.set(n,s,r,e),this}let v=Math.sqrt((d-_)*(d-_)+(f-g)*(f-g)+(c-m)*(c-m));return Math.abs(v)<.001&&(v=1),this.x=(d-_)/v,this.y=(f-g)/v,this.z=(c-m)/v,this.w=Math.acos((h+p+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends wi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new ln(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new yo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},si=class extends Dc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Mo=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends ln{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],m=n[s+2],f=n[s+3],c=r[o+0],p=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=h,t[e+2]=m,t[e+3]=f;return}if(a===1){t[e+0]=c,t[e+1]=p,t[e+2]=_,t[e+3]=g;return}if(f!==g||l!==c||h!==p||m!==_){let d=1-a,u=l*c+h*p+m*_+f*g,v=u>=0?1:-1,y=1-u*u;if(y>Number.EPSILON){let T=Math.sqrt(y),R=Math.atan2(T,u*v);d=Math.sin(d*R)/T,a=Math.sin(a*R)/T}let M=a*v;if(l=l*d+c*M,h=h*d+p*M,m=m*d+_*M,f=f*d+g*M,d===1-a){let T=1/Math.sqrt(l*l+h*h+m*m+f*f);l*=T,h*=T,m*=T,f*=T}}t[e]=l,t[e+1]=h,t[e+2]=m,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],m=n[s+3],f=r[o],c=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+m*f+l*p-h*c,t[e+1]=l*_+m*c+h*f-a*p,t[e+2]=h*_+m*p+a*c-l*f,t[e+3]=m*_-a*f-l*c-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),m=a(s/2),f=a(r/2),c=l(n/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=c*m*f+h*p*_,this._y=h*p*f-c*m*_,this._z=h*m*_+c*p*f,this._w=h*m*f-c*p*_;break;case"YXZ":this._x=c*m*f+h*p*_,this._y=h*p*f-c*m*_,this._z=h*m*_-c*p*f,this._w=h*m*f+c*p*_;break;case"ZXY":this._x=c*m*f-h*p*_,this._y=h*p*f+c*m*_,this._z=h*m*_+c*p*f,this._w=h*m*f-c*p*_;break;case"ZYX":this._x=c*m*f-h*p*_,this._y=h*p*f+c*m*_,this._z=h*m*_-c*p*f,this._w=h*m*f+c*p*_;break;case"YZX":this._x=c*m*f+h*p*_,this._y=h*p*f+c*m*_,this._z=h*m*_-c*p*f,this._w=h*m*f-c*p*_;break;case"XZY":this._x=c*m*f-h*p*_,this._y=h*p*f-c*m*_,this._z=h*m*_+c*p*f,this._w=h*m*f+c*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],m=e[6],f=e[10],c=n+a+f;if(c>0){let p=.5/Math.sqrt(c+1);this._w=.25/p,this._x=(m-l)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(m-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+m)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(l+m)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(an(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,m=e._w;return this._x=n*m+o*a+s*h-r*l,this._y=s*m+o*l+r*a-n*h,this._z=r*m+o*h+n*l-s*a,this._w=o*m-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),m=Math.atan2(h,a),f=Math.sin((1-e)*m)/h,c=Math.sin(e*m)/h;return this._w=o*f+this._w*c,this._x=n*f+this._x*c,this._y=s*f+this._y*c,this._z=r*f+this._z*c,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),m=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*h+o*f-a*m,this.y=n+l*m+a*h-r*f,this.z=s+l*f+r*m-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return xa.copy(this).projectOnVector(t),this.sub(xa)}reflect(t){return this.sub(xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(an(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xa=new q,mh=new Xe,Ei=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(dr),Wr.subVectors(this.max,dr),fs.subVectors(t.a,dr),ds.subVectors(t.b,dr),ps.subVectors(t.c,dr),pi.subVectors(ds,fs),mi.subVectors(ps,ds),Fi.subVectors(fs,ps);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Fi.z,Fi.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Fi.z,0,-Fi.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Fi.y,Fi.x,0];return!va(e,fs,ds,ps,Wr)||(e=[1,0,0,0,1,0,0,0,1],!va(e,fs,ds,ps,Wr))?!1:(Xr.crossVectors(pi,mi),e=[Xr.x,Xr.y,Xr.z],va(e,fs,ds,ps,Wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Zn=[new q,new q,new q,new q,new q,new q,new q,new q],Cn=new q,Gr=new Ei,fs=new q,ds=new q,ps=new q,pi=new q,mi=new q,Fi=new q,dr=new q,Wr=new q,Xr=new q,Oi=new q;function va(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Oi.fromArray(i,r);let a=s.x*Math.abs(Oi.x)+s.y*Math.abs(Oi.y)+s.z*Math.abs(Oi.z),l=t.dot(Oi),h=e.dot(Oi),m=n.dot(Oi);if(Math.max(-Math.max(l,h,m),Math.min(l,h,m))>a)return!1}return!0}var vd=new Ei,pr=new q,ya=new q,Ji=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):vd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;pr.subVectors(t,this.center);let e=pr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(pr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(pr.copy(t.center).add(ya)),this.expandByPoint(pr.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Jn=new q,Ma=new q,qr=new q,gi=new q,ba=new q,Yr=new q,Sa=new q,bo=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Jn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Jn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Jn.copy(this.origin).addScaledVector(this.direction,e),Jn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ma.copy(t).add(e).multiplyScalar(.5),qr.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(Ma);let r=t.distanceTo(e)*.5,o=-this.direction.dot(qr),a=gi.dot(this.direction),l=-gi.dot(qr),h=gi.lengthSq(),m=Math.abs(1-o*o),f,c,p,_;if(m>0)if(f=o*l-a,c=o*a-l,_=r*m,f>=0)if(c>=-_)if(c<=_){let g=1/m;f*=g,c*=g,p=f*(f+o*c+2*a)+c*(o*f+c+2*l)+h}else c=r,f=Math.max(0,-(o*c+a)),p=-f*f+c*(c+2*l)+h;else c=-r,f=Math.max(0,-(o*c+a)),p=-f*f+c*(c+2*l)+h;else c<=-_?(f=Math.max(0,-(-o*r+a)),c=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+c*(c+2*l)+h):c<=_?(f=0,c=Math.min(Math.max(-r,-l),r),p=c*(c+2*l)+h):(f=Math.max(0,-(o*r+a)),c=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+c*(c+2*l)+h);else c=o>0?-r:r,f=Math.max(0,-(o*c+a)),p=-f*f+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Ma).addScaledVector(qr,c),p}intersectSphere(t,e){Jn.subVectors(t.center,this.origin);let n=Jn.dot(this.direction),s=Jn.dot(Jn)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,m=1/this.direction.y,f=1/this.direction.z,c=this.origin;return h>=0?(n=(t.min.x-c.x)*h,s=(t.max.x-c.x)*h):(n=(t.max.x-c.x)*h,s=(t.min.x-c.x)*h),m>=0?(r=(t.min.y-c.y)*m,o=(t.max.y-c.y)*m):(r=(t.max.y-c.y)*m,o=(t.min.y-c.y)*m),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-c.z)*f,l=(t.max.z-c.z)*f):(a=(t.max.z-c.z)*f,l=(t.min.z-c.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Jn)!==null}intersectTriangle(t,e,n,s,r){ba.subVectors(e,t),Yr.subVectors(n,t),Sa.crossVectors(ba,Yr);let o=this.direction.dot(Sa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,t);let l=a*this.direction.dot(Yr.crossVectors(gi,Yr));if(l<0)return null;let h=a*this.direction.dot(ba.cross(gi));if(h<0||l+h>o)return null;let m=-a*gi.dot(Sa);return m<0?null:this.at(m/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,o,a,l,h,m,f,c,p,_,g,d){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,m,f,c,p,_,g,d)}set(t,e,n,s,r,o,a,l,h,m,f,c,p,_,g,d){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=l,u[2]=h,u[6]=m,u[10]=f,u[14]=c,u[3]=p,u[7]=_,u[11]=g,u[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),o=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),m=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let c=o*m,p=o*f,_=a*m,g=a*f;e[0]=l*m,e[4]=-l*f,e[8]=h,e[1]=p+_*h,e[5]=c-g*h,e[9]=-a*l,e[2]=g-c*h,e[6]=_+p*h,e[10]=o*l}else if(t.order==="YXZ"){let c=l*m,p=l*f,_=h*m,g=h*f;e[0]=c+g*a,e[4]=_*a-p,e[8]=o*h,e[1]=o*f,e[5]=o*m,e[9]=-a,e[2]=p*a-_,e[6]=g+c*a,e[10]=o*l}else if(t.order==="ZXY"){let c=l*m,p=l*f,_=h*m,g=h*f;e[0]=c-g*a,e[4]=-o*f,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*m,e[9]=g-c*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let c=o*m,p=o*f,_=a*m,g=a*f;e[0]=l*m,e[4]=_*h-p,e[8]=c*h+g,e[1]=l*f,e[5]=g*h+c,e[9]=p*h-_,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let c=o*l,p=o*h,_=a*l,g=a*h;e[0]=l*m,e[4]=g-c*f,e[8]=_*f+p,e[1]=f,e[5]=o*m,e[9]=-a*m,e[2]=-h*m,e[6]=p*f+_,e[10]=c-g*f}else if(t.order==="XZY"){let c=o*l,p=o*h,_=a*l,g=a*h;e[0]=l*m,e[4]=-f,e[8]=h*m,e[1]=c*f+g,e[5]=o*m,e[9]=p*f-_,e[2]=_*f-p,e[6]=a*m,e[10]=g*f+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yd,t,Md)}lookAt(t,e,n){let s=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),_i.crossVectors(n,pn),_i.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),_i.crossVectors(n,pn)),_i.normalize(),Zr.crossVectors(pn,_i),s[0]=_i.x,s[4]=Zr.x,s[8]=pn.x,s[1]=_i.y,s[5]=Zr.y,s[9]=pn.y,s[2]=_i.z,s[6]=Zr.z,s[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],m=n[1],f=n[5],c=n[9],p=n[13],_=n[2],g=n[6],d=n[10],u=n[14],v=n[3],y=n[7],M=n[11],T=n[15],R=s[0],w=s[4],O=s[8],S=s[12],b=s[1],L=s[5],D=s[9],x=s[13],A=s[2],C=s[6],N=s[10],V=s[14],B=s[3],J=s[7],it=s[11],W=s[15];return r[0]=o*R+a*b+l*A+h*B,r[4]=o*w+a*L+l*C+h*J,r[8]=o*O+a*D+l*N+h*it,r[12]=o*S+a*x+l*V+h*W,r[1]=m*R+f*b+c*A+p*B,r[5]=m*w+f*L+c*C+p*J,r[9]=m*O+f*D+c*N+p*it,r[13]=m*S+f*x+c*V+p*W,r[2]=_*R+g*b+d*A+u*B,r[6]=_*w+g*L+d*C+u*J,r[10]=_*O+g*D+d*N+u*it,r[14]=_*S+g*x+d*V+u*W,r[3]=v*R+y*b+M*A+T*B,r[7]=v*w+y*L+M*C+T*J,r[11]=v*O+y*D+M*N+T*it,r[15]=v*S+y*x+M*V+T*W,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],m=t[2],f=t[6],c=t[10],p=t[14],_=t[3],g=t[7],d=t[11],u=t[15];return _*(+r*l*f-s*h*f-r*a*c+n*h*c+s*a*p-n*l*p)+g*(+e*l*p-e*h*c+r*o*c-s*o*p+s*h*m-r*l*m)+d*(+e*h*f-e*a*p-r*o*f+n*o*p+r*a*m-n*h*m)+u*(-s*a*m-e*l*f+e*a*c+s*o*f-n*o*c+n*l*m)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],m=t[8],f=t[9],c=t[10],p=t[11],_=t[12],g=t[13],d=t[14],u=t[15],v=f*d*h-g*c*h+g*l*p-a*d*p-f*l*u+a*c*u,y=_*c*h-m*d*h-_*l*p+o*d*p+m*l*u-o*c*u,M=m*g*h-_*f*h+_*a*p-o*g*p-m*a*u+o*f*u,T=_*f*l-m*g*l-_*a*c+o*g*c+m*a*d-o*f*d,R=e*v+n*y+s*M+r*T;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/R;return t[0]=v*w,t[1]=(g*c*r-f*d*r-g*s*p+n*d*p+f*s*u-n*c*u)*w,t[2]=(a*d*r-g*l*r+g*s*h-n*d*h-a*s*u+n*l*u)*w,t[3]=(f*l*r-a*c*r-f*s*h+n*c*h+a*s*p-n*l*p)*w,t[4]=y*w,t[5]=(m*d*r-_*c*r+_*s*p-e*d*p-m*s*u+e*c*u)*w,t[6]=(_*l*r-o*d*r-_*s*h+e*d*h+o*s*u-e*l*u)*w,t[7]=(o*c*r-m*l*r+m*s*h-e*c*h-o*s*p+e*l*p)*w,t[8]=M*w,t[9]=(_*f*r-m*g*r-_*n*p+e*g*p+m*n*u-e*f*u)*w,t[10]=(o*g*r-_*a*r+_*n*h-e*g*h-o*n*u+e*a*u)*w,t[11]=(m*a*r-o*f*r-m*n*h+e*f*h+o*n*p-e*a*p)*w,t[12]=T*w,t[13]=(m*g*s-_*f*s+_*n*c-e*g*c-m*n*d+e*f*d)*w,t[14]=(_*a*s-o*g*s-_*n*l+e*g*l+o*n*d-e*a*d)*w,t[15]=(o*f*s-m*a*s+m*n*l-e*f*l-o*n*c+e*a*c)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,m=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,m*a+n,m*l-s*o,0,h*l-s*a,m*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,m=o+o,f=a+a,c=r*h,p=r*m,_=r*f,g=o*m,d=o*f,u=a*f,v=l*h,y=l*m,M=l*f,T=n.x,R=n.y,w=n.z;return s[0]=(1-(g+u))*T,s[1]=(p+M)*T,s[2]=(_-y)*T,s[3]=0,s[4]=(p-M)*R,s[5]=(1-(c+u))*R,s[6]=(d+v)*R,s[7]=0,s[8]=(_+y)*w,s[9]=(d-v)*w,s[10]=(1-(c+g))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ms.set(s[0],s[1],s[2]).length(),o=ms.set(s[4],s[5],s[6]).length(),a=ms.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Rn.copy(this);let h=1/r,m=1/o,f=1/a;return Rn.elements[0]*=h,Rn.elements[1]*=h,Rn.elements[2]*=h,Rn.elements[4]*=m,Rn.elements[5]*=m,Rn.elements[6]*=m,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ei){let l=this.elements,h=2*r/(e-t),m=2*r/(n-s),f=(e+t)/(e-t),c=(n+s)/(n-s),p,_;if(a===ei)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===xo)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=m,l[9]=c,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei){let l=this.elements,h=1/(e-t),m=1/(n-s),f=1/(o-r),c=(e+t)*h,p=(n+s)*m,_,g;if(a===ei)_=(o+r)*f,g=-2*f;else if(a===xo)_=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-c,l[1]=0,l[5]=2*m,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ms=new q,Rn=new ce,yd=new q(0,0,0),Md=new q(1,1,1),_i=new q,Zr=new q,pn=new q,gh=new ce,_h=new Xe,Pn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],m=s[9],f=s[2],c=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(an(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-m,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-an(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(an(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-an(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(c,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(an(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-m,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-an(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-m,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _h.setFromEuler(this),this.setFromQuaternion(_h,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Pn.DEFAULT_ORDER="XYZ";var So=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bd=0,xh=new q,gs=new Xe,$n=new ce,Jr=new q,mr=new q,Sd=new q,wd=new Xe,vh=new q(1,0,0),yh=new q(0,1,0),Mh=new q(0,0,1),bh={type:"added"},Ed={type:"removed"},_s={type:"childadded",child:null},wa={type:"childremoved",child:null},Je=class i extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Xs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new Pn,n=new Xe,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new Jt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new So,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(vh,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vh,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Jr.copy(t):Jr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt(mr,Jr,this.up):$n.lookAt(Jr,mr,this.up),this.quaternion.setFromRotationMatrix($n),s&&($n.extractRotation(s.matrixWorld),gs.setFromRotationMatrix($n),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bh),_s.child=t,this.dispatchEvent(_s),_s.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ed),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bh),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,t,Sd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,wd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,m=l.length;h<m;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),m=o(t.images),f=o(t.shapes),c=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),m.length>0&&(n.images=m),f.length>0&&(n.shapes=f),c.length>0&&(n.skeletons=c),p.length>0&&(n.animations=p),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let l=[];for(let h in a){let m=a[h];delete m.metadata,l.push(m)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Je.DEFAULT_UP=new q(0,1,0);Je.DEFAULT_MATRIX_AUTO_UPDATE=!0;Je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var In=new q,Kn=new q,Ea=new q,jn=new q,xs=new q,vs=new q,Sh=new q,Aa=new q,Ta=new q,Ca=new q,Ra=new Me,Ia=new Me,Pa=new Me,Wi=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),In.subVectors(t,e),s.cross(In);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){In.subVectors(s,e),Kn.subVectors(n,e),Ea.subVectors(t,e);let o=In.dot(In),a=In.dot(Kn),l=In.dot(Ea),h=Kn.dot(Kn),m=Kn.dot(Ea),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;let c=1/f,p=(h*l-a*m)*c,_=(o*m-a*l)*c;return r.set(1-p-_,_,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,jn)===null?!1:jn.x>=0&&jn.y>=0&&jn.x+jn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,jn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,jn.x),l.addScaledVector(o,jn.y),l.addScaledVector(a,jn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ra.setScalar(0),Ia.setScalar(0),Pa.setScalar(0),Ra.fromBufferAttribute(t,e),Ia.fromBufferAttribute(t,n),Pa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ra,r.x),o.addScaledVector(Ia,r.y),o.addScaledVector(Pa,r.z),o}static isFrontFacing(t,e,n,s){return In.subVectors(n,e),Kn.subVectors(t,e),In.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return In.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),In.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;xs.subVectors(s,n),vs.subVectors(r,n),Aa.subVectors(t,n);let l=xs.dot(Aa),h=vs.dot(Aa);if(l<=0&&h<=0)return e.copy(n);Ta.subVectors(t,s);let m=xs.dot(Ta),f=vs.dot(Ta);if(m>=0&&f<=m)return e.copy(s);let c=l*f-m*h;if(c<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(xs,o);Ca.subVectors(t,r);let p=xs.dot(Ca),_=vs.dot(Ca);if(_>=0&&p<=_)return e.copy(r);let g=p*h-l*_;if(g<=0&&h>=0&&_<=0)return a=h/(h-_),e.copy(n).addScaledVector(vs,a);let d=m*_-p*f;if(d<=0&&f-m>=0&&p-_>=0)return Sh.subVectors(r,s),a=(f-m)/(f-m+(p-_)),e.copy(s).addScaledVector(Sh,a);let u=1/(d+g+c);return o=g*u,a=c*u,e.copy(n).addScaledVector(xs,o).addScaledVector(vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Mu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},$r={h:0,s:0,l:0};function La(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Rt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Qt.workingColorSpace){if(t=fd(t,1),e=an(e,0,1),n=an(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=La(o,r,t+1/3),this.g=La(o,r,t),this.b=La(o,r,t-1/3)}return Qt.toWorkingColorSpace(this,s),this}setStyle(t,e=ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let n=Mu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return Qt.fromWorkingColorSpace(Ze.copy(this),t),Math.round(an(Ze.r*255,0,255))*65536+Math.round(an(Ze.g*255,0,255))*256+Math.round(an(Ze.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qt.workingColorSpace){Qt.fromWorkingColorSpace(Ze.copy(this),e);let n=Ze.r,s=Ze.g,r=Ze.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,m=(a+o)/2;if(a===o)l=0,h=0;else{let f=o-a;switch(h=m<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=m,t}getRGB(t,e=Qt.workingColorSpace){return Qt.fromWorkingColorSpace(Ze.copy(this),e),t.r=Ze.r,t.g=Ze.g,t.b=Ze.b,t}getStyle(t=ke){Qt.fromWorkingColorSpace(Ze.copy(this),t);let e=Ze.r,n=Ze.g,s=Ze.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL($r);let n=ma(xi.h,$r.h,e),s=ma(xi.s,$r.s,e),r=ma(xi.l,$r.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ze=new Rt;Rt.NAMES=Mu;var Ad=0,Ai=class extends wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Xs(),this.name="",this.blending=Es,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=qa,this.blendEquation=Gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(n.blending=this.blending),this.side!==Si&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xa&&(n.blendSrc=this.blendSrc),this.blendDst!==qa&&(n.blendDst=this.blendDst),this.blendEquation!==Gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Us=class extends Ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new q,Kr=new ne,wn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ah,this.updateRanges=[],this.gpuType=kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kr.fromBufferAttribute(this,e),Kr.applyMatrix3(t),this.setXY(e,Kr.x,Kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fr(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=on(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fr(e,this.array)),e}setX(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fr(e,this.array)),e}setY(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fr(e,this.array)),e}setW(t,e){return this.normalized&&(e=on(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=on(e,this.array),n=on(n,this.array),s=on(s,this.array),r=on(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ah&&(t.usage=this.usage),t}};var Ti=class extends wn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var wo=class extends wn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends wn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Td=0,bn=new ce,Da=new Je,ys=new q,mn=new Ei,gr=new Ei,ze=new q,xn=class i extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Xs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(yu(t)?wo:Ti)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return bn.makeRotationFromQuaternion(t),this.applyMatrix4(bn),this}rotateX(t){return bn.makeRotationX(t),this.applyMatrix4(bn),this}rotateY(t){return bn.makeRotationY(t),this.applyMatrix4(bn),this}rotateZ(t){return bn.makeRotationZ(t),this.applyMatrix4(bn),this}translate(t,e,n){return bn.makeTranslation(t,e,n),this.applyMatrix4(bn),this}scale(t,e,n){return bn.makeScale(t,e,n),this.applyMatrix4(bn),this}lookAt(t){return Da.lookAt(t),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new le(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(mn.min,gr.min),mn.expandByPoint(ze),ze.addVectors(mn.max,gr.max),mn.expandByPoint(ze)):(mn.expandByPoint(gr.min),mn.expandByPoint(gr.max))}mn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,m=a.count;h<m;h++)ze.fromBufferAttribute(a,h),l&&(ys.fromBufferAttribute(t,h),ze.add(ys)),s=Math.max(s,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wn(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let O=0;O<n.count;O++)a[O]=new q,l[O]=new q;let h=new q,m=new q,f=new q,c=new ne,p=new ne,_=new ne,g=new q,d=new q;function u(O,S,b){h.fromBufferAttribute(n,O),m.fromBufferAttribute(n,S),f.fromBufferAttribute(n,b),c.fromBufferAttribute(r,O),p.fromBufferAttribute(r,S),_.fromBufferAttribute(r,b),m.sub(h),f.sub(h),p.sub(c),_.sub(c);let L=1/(p.x*_.y-_.x*p.y);isFinite(L)&&(g.copy(m).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(L),d.copy(f).multiplyScalar(p.x).addScaledVector(m,-_.x).multiplyScalar(L),a[O].add(g),a[S].add(g),a[b].add(g),l[O].add(d),l[S].add(d),l[b].add(d))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let O=0,S=v.length;O<S;++O){let b=v[O],L=b.start,D=b.count;for(let x=L,A=L+D;x<A;x+=3)u(t.getX(x+0),t.getX(x+1),t.getX(x+2))}let y=new q,M=new q,T=new q,R=new q;function w(O){T.fromBufferAttribute(s,O),R.copy(T);let S=a[O];y.copy(S),y.sub(T.multiplyScalar(T.dot(S))).normalize(),M.crossVectors(R,S);let L=M.dot(l[O])<0?-1:1;o.setXYZW(O,y.x,y.y,y.z,L)}for(let O=0,S=v.length;O<S;++O){let b=v[O],L=b.start,D=b.count;for(let x=L,A=L+D;x<A;x+=3)w(t.getX(x+0)),w(t.getX(x+1)),w(t.getX(x+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,p=n.count;c<p;c++)n.setXYZ(c,0,0,0);let s=new q,r=new q,o=new q,a=new q,l=new q,h=new q,m=new q,f=new q;if(t)for(let c=0,p=t.count;c<p;c+=3){let _=t.getX(c+0),g=t.getX(c+1),d=t.getX(c+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,d),m.subVectors(o,r),f.subVectors(s,r),m.cross(f),a.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),h.fromBufferAttribute(n,d),a.add(m),l.add(m),h.add(m),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(d,h.x,h.y,h.z)}else for(let c=0,p=e.count;c<p;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),o.fromBufferAttribute(e,c+2),m.subVectors(o,r),f.subVectors(s,r),m.cross(f),n.setXYZ(c+0,m.x,m.y,m.z),n.setXYZ(c+1,m.x,m.y,m.z),n.setXYZ(c+2,m.x,m.y,m.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,l){let h=a.array,m=a.itemSize,f=a.normalized,c=new h.constructor(l.length*m),p=0,_=0;for(let g=0,d=l.length;g<d;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*m;for(let u=0;u<m;u++)c[_++]=h[p++]}return new wn(c,m,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let m=0,f=h.length;m<f;m++){let c=h[m],p=t(c,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],m=[];for(let f=0,c=h.length;f<c;f++){let p=h[f];m.push(p.toJSON(t.data))}m.length>0&&(s[l]=m,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let m=s[h];this.setAttribute(h,m.clone(e))}let r=t.morphAttributes;for(let h in r){let m=[],f=r[h];for(let c=0,p=f.length;c<p;c++)m.push(f[c].clone(e));this.morphAttributes[h]=m}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,m=o.length;h<m;h++){let f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},wh=new ce,Bi=new bo,jr=new Ji,Eh=new q,Qr=new q,to=new q,eo=new q,Ua=new q,no=new q,Ah=new q,io=new q,tn=class extends Je{constructor(t=new xn,e=new Us){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){no.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let m=a[l],f=r[l];m!==0&&(Ua.fromBufferAttribute(f,t),o?no.addScaledVector(Ua,m):no.addScaledVector(Ua.sub(e),m))}e.add(no)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(r),Bi.copy(t.ray).recast(t.near),!(jr.containsPoint(Bi.origin)===!1&&(Bi.intersectSphere(jr,Eh)===null||Bi.origin.distanceToSquared(Eh)>(t.far-t.near)**2))&&(wh.copy(r).invert(),Bi.copy(t.ray).applyMatrix4(wh),!(n.boundingBox!==null&&Bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,m=r.attributes.uv1,f=r.attributes.normal,c=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=c.length;_<g;_++){let d=c[_],u=o[d.materialIndex],v=Math.max(d.start,p.start),y=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,T=y;M<T;M+=3){let R=a.getX(M),w=a.getX(M+1),O=a.getX(M+2);s=so(this,u,t,n,h,m,f,R,w,O),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let d=_,u=g;d<u;d+=3){let v=a.getX(d),y=a.getX(d+1),M=a.getX(d+2);s=so(this,o,t,n,h,m,f,v,y,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=c.length;_<g;_++){let d=c[_],u=o[d.materialIndex],v=Math.max(d.start,p.start),y=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let M=v,T=y;M<T;M+=3){let R=M,w=M+1,O=M+2;s=so(this,u,t,n,h,m,f,R,w,O),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{let _=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let d=_,u=g;d<u;d+=3){let v=d,y=d+1,M=d+2;s=so(this,o,t,n,h,m,f,v,y,M),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}};function Cd(i,t,e,n,s,r,o,a){let l;if(t.side===cn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Si,a),l===null)return null;io.copy(a),io.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(io);return h<e.near||h>e.far?null:{distance:h,point:io.clone(),object:i}}function so(i,t,e,n,s,r,o,a,l,h){i.getVertexPosition(a,Qr),i.getVertexPosition(l,to),i.getVertexPosition(h,eo);let m=Cd(i,t,e,n,Qr,to,eo,Ah);if(m){let f=new q;Wi.getBarycoord(Ah,Qr,to,eo,f),s&&(m.uv=Wi.getInterpolatedAttribute(s,a,l,h,f,new ne)),r&&(m.uv1=Wi.getInterpolatedAttribute(r,a,l,h,f,new ne)),o&&(m.normal=Wi.getInterpolatedAttribute(o,a,l,h,f,new q),m.normal.dot(n.direction)>0&&m.normal.multiplyScalar(-1));let c={a,b:l,c:h,normal:new q,materialIndex:0};Wi.getNormal(Qr,to,eo,c.normal),m.face=c,m.barycoord=f}return m}var $i=class i extends xn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],m=[],f=[],c=0,p=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(h,3)),this.setAttribute("normal",new le(m,3)),this.setAttribute("uv",new le(f,2));function _(g,d,u,v,y,M,T,R,w,O,S){let b=M/w,L=T/O,D=M/2,x=T/2,A=R/2,C=w+1,N=O+1,V=0,B=0,J=new q;for(let it=0;it<N;it++){let W=it*L-x;for(let dt=0;dt<C;dt++){let yt=dt*b-D;J[g]=yt*v,J[d]=W*y,J[u]=A,h.push(J.x,J.y,J.z),J[g]=0,J[d]=0,J[u]=R>0?1:-1,m.push(J.x,J.y,J.z),f.push(dt/w),f.push(1-it/O),V+=1}}for(let it=0;it<O;it++)for(let W=0;W<w;W++){let dt=c+W+C*it,yt=c+W+C*(it+1),X=c+(W+1)+C*(it+1),ct=c+(W+1)+C*it;l.push(dt,yt,ct),l.push(yt,X,ct),B+=6}a.addGroup(p,B,S),p+=B,c+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function je(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Rd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qt.workingColorSpace}var Id={clone:Ns,merge:je},Pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ld=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vn=class extends Ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pd,this.fragmentShader=Ld,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Rd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Eo=class extends Je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},vi=new q,Th=new ne,Ch=new ne,Qe=class extends Eo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pc*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Ch),e.subVectors(Ch,Th)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ms=-90,bs=1,Nc=class extends Je{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qe(Ms,bs,t,e);s.layers=this.layers,this.add(s);let r=new Qe(Ms,bs,t,e);r.layers=this.layers,this.add(r);let o=new Qe(Ms,bs,t,e);o.layers=this.layers,this.add(o);let a=new Qe(Ms,bs,t,e);a.layers=this.layers,this.add(a);let l=new Qe(Ms,bs,t,e);l.layers=this.layers,this.add(l);let h=new Qe(Ms,bs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,m]=this.children,f=t.getRenderTarget(),c=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,m),t.setRenderTarget(f,c,p),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ao=class extends ln{constructor(t,e,n,s,r,o,a,l,h,m){t=t!==void 0?t:[],e=e!==void 0?e:Is,super(t,e,n,s,r,o,a,l,h,m),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fc=class extends si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ao(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:zn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $i(5,5,5),r=new Vn({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:cn,blending:Mi});r.uniforms.tEquirect.value=e;let o=new tn(s,r),a=e.minFilter;return e.minFilter===Yi&&(e.minFilter=zn),new Nc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Na=new q,Dd=new q,Ud=new Jt,ti=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Na.subVectors(n,e).cross(Dd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ud.getNormalMatrix(t),s=this.coplanarPoint(Na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},zi=new Ji,ro=new q,Mr=class{constructor(t=new ti,e=new ti,n=new ti,s=new ti,r=new ti,o=new ti){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],h=s[4],m=s[5],f=s[6],c=s[7],p=s[8],_=s[9],g=s[10],d=s[11],u=s[12],v=s[13],y=s[14],M=s[15];if(n[0].setComponents(l-r,c-h,d-p,M-u).normalize(),n[1].setComponents(l+r,c+h,d+p,M+u).normalize(),n[2].setComponents(l+o,c+m,d+_,M+v).normalize(),n[3].setComponents(l-o,c-m,d-_,M-v).normalize(),n[4].setComponents(l-a,c-f,d-g,M-y).normalize(),e===ei)n[5].setComponents(l+a,c+f,d+g,M+y).normalize();else if(e===xo)n[5].setComponents(a,f,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(zi)}intersectsSprite(t){return zi.center.set(0,0,0),zi.radius=.7071067811865476,zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(zi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ro.x=s.normal.x>0?t.max.x:t.min.x,ro.y=s.normal.y>0?t.max.y:t.min.y,ro.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ro)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Su(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Nd(i){let t=new WeakMap;function e(a,l){let h=a.array,m=a.usage,f=h.byteLength,c=i.createBuffer();i.bindBuffer(l,c),i.bufferData(l,h,m),a.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:c,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,h){let m=l.array,f=l.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,m);else{f.sort((p,_)=>p.start-_.start);let c=0;for(let p=1;p<f.length;p++){let _=f[c],g=f[p];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++c,f[c]=g)}f.length=c+1;for(let p=0,_=f.length;p<_;p++){let g=f[p];i.bufferSubData(h,g.start*m.BYTES_PER_ELEMENT,m,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let m=t.get(a);(!m||m.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,l));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,l),h.version=a.version}}return{get:s,remove:r,update:o}}var To=class i extends xn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,m=l+1,f=t/a,c=e/l,p=[],_=[],g=[],d=[];for(let u=0;u<m;u++){let v=u*c-o;for(let y=0;y<h;y++){let M=y*f-r;_.push(M,-v,0),g.push(0,0,1),d.push(y/a),d.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<a;v++){let y=v+h*u,M=v+h*(u+1),T=v+1+h*(u+1),R=v+1+h*u;p.push(y,M,R),p.push(M,T,R)}this.setIndex(p),this.setAttribute("position",new le(_,3)),this.setAttribute("normal",new le(g,3)),this.setAttribute("uv",new le(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Od=`#ifdef USE_ALPHAHASH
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
#endif`,Bd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hd=`#ifdef USE_AOMAP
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
#endif`,Gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Wd=`#ifdef USE_BATCHING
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
#endif`,Xd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,qd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,$d=`#ifdef USE_BUMPMAP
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rp=`#define PI 3.141592653589793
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
} // validated`,op=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ap=`vec3 transformedNormal = objectNormal;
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
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,lp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,up=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",dp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ap=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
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
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Dp=`PhysicalMaterial material;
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
#endif`,Up=`struct PhysicalMaterial {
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
}`,Np=`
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
#endif`,Fp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xp=`#if defined( USE_POINTS_UV )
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
#endif`,qp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Zp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Jp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$p=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,jp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s0=`#ifdef USE_NORMALMAP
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
#endif`,r0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,o0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,c0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,l0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,d0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,v0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,y0=`float getShadowMask() {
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
}`,M0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b0=`#ifdef USE_SKINNING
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
#endif`,S0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,E0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,F0=`uniform sampler2D t2D;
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
}`,O0=`varying vec3 vWorldDirection;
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
}`,z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,k0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,W0=`#define DISTANCE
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
}`,X0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,q0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Y0=`uniform float scale;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,$0=`uniform vec3 diffuse;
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
}`,K0=`#define LAMBERT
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
}`,j0=`#define LAMBERT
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
}`,Q0=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,em=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,am=`#define TOON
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
}`,cm=`#define TOON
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
}`,lm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,fm=`uniform vec3 color;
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
}`,dm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:Fd,alphahash_pars_fragment:Od,alphamap_fragment:Bd,alphamap_pars_fragment:zd,alphatest_fragment:kd,alphatest_pars_fragment:Vd,aomap_fragment:Hd,aomap_pars_fragment:Gd,batching_pars_vertex:Wd,batching_vertex:Xd,begin_vertex:qd,beginnormal_vertex:Yd,bsdfs:Zd,iridescence_fragment:Jd,bumpmap_pars_fragment:$d,clipping_planes_fragment:Kd,clipping_planes_pars_fragment:jd,clipping_planes_pars_vertex:Qd,clipping_planes_vertex:tp,color_fragment:ep,color_pars_fragment:np,color_pars_vertex:ip,color_vertex:sp,common:rp,cube_uv_reflection_fragment:op,defaultnormal_vertex:ap,displacementmap_pars_vertex:cp,displacementmap_vertex:lp,emissivemap_fragment:hp,emissivemap_pars_fragment:up,colorspace_fragment:fp,colorspace_pars_fragment:dp,envmap_fragment:pp,envmap_common_pars_fragment:mp,envmap_pars_fragment:gp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Cp,envmap_vertex:xp,fog_vertex:vp,fog_pars_vertex:yp,fog_fragment:Mp,fog_pars_fragment:bp,gradientmap_pars_fragment:Sp,lightmap_pars_fragment:wp,lights_lambert_fragment:Ep,lights_lambert_pars_fragment:Ap,lights_pars_begin:Tp,lights_toon_fragment:Rp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Pp,lights_phong_pars_fragment:Lp,lights_physical_fragment:Dp,lights_physical_pars_fragment:Up,lights_fragment_begin:Np,lights_fragment_maps:Fp,lights_fragment_end:Op,logdepthbuf_fragment:Bp,logdepthbuf_pars_fragment:zp,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:Vp,map_fragment:Hp,map_pars_fragment:Gp,map_particle_fragment:Wp,map_particle_pars_fragment:Xp,metalnessmap_fragment:qp,metalnessmap_pars_fragment:Yp,morphinstance_vertex:Zp,morphcolor_vertex:Jp,morphnormal_vertex:$p,morphtarget_pars_vertex:Kp,morphtarget_vertex:jp,normal_fragment_begin:Qp,normal_fragment_maps:t0,normal_pars_fragment:e0,normal_pars_vertex:n0,normal_vertex:i0,normalmap_pars_fragment:s0,clearcoat_normal_fragment_begin:r0,clearcoat_normal_fragment_maps:o0,clearcoat_pars_fragment:a0,iridescence_pars_fragment:c0,opaque_fragment:l0,packing:h0,premultiplied_alpha_fragment:u0,project_vertex:f0,dithering_fragment:d0,dithering_pars_fragment:p0,roughnessmap_fragment:m0,roughnessmap_pars_fragment:g0,shadowmap_pars_fragment:_0,shadowmap_pars_vertex:x0,shadowmap_vertex:v0,shadowmask_pars_fragment:y0,skinbase_vertex:M0,skinning_pars_vertex:b0,skinning_vertex:S0,skinnormal_vertex:w0,specularmap_fragment:E0,specularmap_pars_fragment:A0,tonemapping_fragment:T0,tonemapping_pars_fragment:C0,transmission_fragment:R0,transmission_pars_fragment:I0,uv_pars_fragment:P0,uv_pars_vertex:L0,uv_vertex:D0,worldpos_vertex:U0,background_vert:N0,background_frag:F0,backgroundCube_vert:O0,backgroundCube_frag:B0,cube_vert:z0,cube_frag:k0,depth_vert:V0,depth_frag:H0,distanceRGBA_vert:G0,distanceRGBA_frag:W0,equirect_vert:X0,equirect_frag:q0,linedashed_vert:Y0,linedashed_frag:Z0,meshbasic_vert:J0,meshbasic_frag:$0,meshlambert_vert:K0,meshlambert_frag:j0,meshmatcap_vert:Q0,meshmatcap_frag:tm,meshnormal_vert:em,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:om,meshtoon_vert:am,meshtoon_frag:cm,points_vert:lm,points_frag:hm,shadow_vert:um,shadow_frag:fm,sprite_vert:dm,sprite_frag:pm},Ut={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Bn={basic:{uniforms:je([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:je([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:je([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:je([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:je([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Rt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:je([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:je([Ut.points,Ut.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:je([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:je([Ut.common,Ut.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:je([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:je([Ut.sprite,Ut.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:je([Ut.common,Ut.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:je([Ut.lights,Ut.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};Bn.physical={uniforms:je([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var oo={r:0,b:0,g:0},ki=new Pn,mm=new ce;function gm(i,t,e,n,s,r,o){let a=new Rt(0),l=r===!0?0:1,h,m,f=null,c=0,p=null;function _(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?e:t).get(y)),y}function g(v){let y=!1,M=_(v);M===null?u(a,l):M&&M.isColor&&(u(M,1),y=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,o):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function d(v,y){let M=_(y);M&&(M.isCubeTexture||M.mapping===No)?(m===void 0&&(m=new tn(new $i(1,1,1),new Vn({name:"BackgroundCubeMaterial",uniforms:Ns(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:cn,depthTest:!1,depthWrite:!1,fog:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(T,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),ki.copy(y.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),m.material.uniforms.envMap.value=M,m.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(ki)),m.material.toneMapped=Qt.getTransfer(M.colorSpace)!==fe,(f!==M||c!==M.version||p!==i.toneMapping)&&(m.material.needsUpdate=!0,f=M,c=M.version,p=i.toneMapping),m.layers.enableAll(),v.unshift(m,m.geometry,m.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new tn(new To(2,2),new Vn({name:"BackgroundMaterial",uniforms:Ns(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.toneMapped=Qt.getTransfer(M.colorSpace)!==fe,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||c!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,f=M,c=M.version,p=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function u(v,y){v.getRGB(oo,bu(i)),n.buffers.color.setClear(oo.r,oo.g,oo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(v,y=1){a.set(v),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,u(a,l)},render:g,addToRenderList:d}}function _m(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(b,L,D,x,A){let C=!1,N=f(x,D,L);r!==N&&(r=N,h(r.object)),C=p(b,x,D,A),C&&_(b,x,D,A),A!==null&&t.update(A,i.ELEMENT_ARRAY_BUFFER),(C||o)&&(o=!1,M(b,L,D,x),A!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(A).buffer))}function l(){return i.createVertexArray()}function h(b){return i.bindVertexArray(b)}function m(b){return i.deleteVertexArray(b)}function f(b,L,D){let x=D.wireframe===!0,A=n[b.id];A===void 0&&(A={},n[b.id]=A);let C=A[L.id];C===void 0&&(C={},A[L.id]=C);let N=C[x];return N===void 0&&(N=c(l()),C[x]=N),N}function c(b){let L=[],D=[],x=[];for(let A=0;A<e;A++)L[A]=0,D[A]=0,x[A]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:x,object:b,attributes:{},index:null}}function p(b,L,D,x){let A=r.attributes,C=L.attributes,N=0,V=D.getAttributes();for(let B in V)if(V[B].location>=0){let it=A[B],W=C[B];if(W===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(W=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(W=b.instanceColor)),it===void 0||it.attribute!==W||W&&it.data!==W.data)return!0;N++}return r.attributesNum!==N||r.index!==x}function _(b,L,D,x){let A={},C=L.attributes,N=0,V=D.getAttributes();for(let B in V)if(V[B].location>=0){let it=C[B];it===void 0&&(B==="instanceMatrix"&&b.instanceMatrix&&(it=b.instanceMatrix),B==="instanceColor"&&b.instanceColor&&(it=b.instanceColor));let W={};W.attribute=it,it&&it.data&&(W.data=it.data),A[B]=W,N++}r.attributes=A,r.attributesNum=N,r.index=x}function g(){let b=r.newAttributes;for(let L=0,D=b.length;L<D;L++)b[L]=0}function d(b){u(b,0)}function u(b,L){let D=r.newAttributes,x=r.enabledAttributes,A=r.attributeDivisors;D[b]=1,x[b]===0&&(i.enableVertexAttribArray(b),x[b]=1),A[b]!==L&&(i.vertexAttribDivisor(b,L),A[b]=L)}function v(){let b=r.newAttributes,L=r.enabledAttributes;for(let D=0,x=L.length;D<x;D++)L[D]!==b[D]&&(i.disableVertexAttribArray(D),L[D]=0)}function y(b,L,D,x,A,C,N){N===!0?i.vertexAttribIPointer(b,L,D,A,C):i.vertexAttribPointer(b,L,D,x,A,C)}function M(b,L,D,x){g();let A=x.attributes,C=D.getAttributes(),N=L.defaultAttributeValues;for(let V in C){let B=C[V];if(B.location>=0){let J=A[V];if(J===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(J=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(J=b.instanceColor)),J!==void 0){let it=J.normalized,W=J.itemSize,dt=t.get(J);if(dt===void 0)continue;let yt=dt.buffer,X=dt.type,ct=dt.bytesPerElement,z=X===i.INT||X===i.UNSIGNED_INT||J.gpuType===ll;if(J.isInterleavedBufferAttribute){let G=J.data,Q=G.stride,et=J.offset;if(G.isInstancedInterleavedBuffer){for(let pt=0;pt<B.locationSize;pt++)u(B.location+pt,G.meshPerAttribute);b.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let pt=0;pt<B.locationSize;pt++)d(B.location+pt);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let pt=0;pt<B.locationSize;pt++)y(B.location+pt,W/B.locationSize,X,it,Q*ct,(et+W/B.locationSize*pt)*ct,z)}else{if(J.isInstancedBufferAttribute){for(let G=0;G<B.locationSize;G++)u(B.location+G,J.meshPerAttribute);b.isInstancedMesh!==!0&&x._maxInstanceCount===void 0&&(x._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let G=0;G<B.locationSize;G++)d(B.location+G);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let G=0;G<B.locationSize;G++)y(B.location+G,W/B.locationSize,X,it,W*ct,W/B.locationSize*G*ct,z)}}else if(N!==void 0){let it=N[V];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(B.location,it);break;case 3:i.vertexAttrib3fv(B.location,it);break;case 4:i.vertexAttrib4fv(B.location,it);break;default:i.vertexAttrib1fv(B.location,it)}}}}v()}function T(){O();for(let b in n){let L=n[b];for(let D in L){let x=L[D];for(let A in x)m(x[A].object),delete x[A];delete L[D]}delete n[b]}}function R(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let D in L){let x=L[D];for(let A in x)m(x[A].object),delete x[A];delete L[D]}delete n[b.id]}function w(b){for(let L in n){let D=n[L];if(D[b.id]===void 0)continue;let x=D[b.id];for(let A in x)m(x[A].object),delete x[A];delete D[b.id]}}function O(){S(),o=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:R,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:d,disableUnusedAttributes:v}}function xm(i,t,e){let n;function s(h){n=h}function r(h,m){i.drawArrays(n,h,m),e.update(m,n,1)}function o(h,m,f){f!==0&&(i.drawArraysInstanced(n,h,m,f),e.update(m,n,f))}function a(h,m,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,m,0,f);let p=0;for(let _=0;_<f;_++)p+=m[_];e.update(p,n,1)}function l(h,m,f,c){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<h.length;_++)o(h[_],m[_],c[_]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,m,0,c,0,f);let _=0;for(let g=0;g<f;g++)_+=m[g]*c[g];e.update(_,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function vm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(w){return!(w!==Sn&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let O=w===br&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==ii&&n.convert(w)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==kn&&!O)}function l(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",m=l(h);m!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",m,"instead."),h=m);let f=e.logarithmicDepthBuffer===!0,c=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),d=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:c,maxTextures:p,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:d,maxAttributes:u,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:M,vertexTextures:T,maxSamples:R}}function ym(i){let t=this,e=null,n=0,s=!1,r=!1,o=new ti,a=new Jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,c){let p=f.length!==0||c||n!==0||s;return s=c,n=f.length,p},this.beginShadows=function(){r=!0,m(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,c){e=m(f,c,0)},this.setState=function(f,c,p){let _=f.clippingPlanes,g=f.clipIntersection,d=f.clipShadows,u=i.get(f);if(!s||_===null||_.length===0||r&&!d)r?m(null):h();else{let v=r?0:n,y=v*4,M=u.clippingState||null;l.value=M,M=m(_,c,y,p);for(let T=0;T!==y;++T)M[T]=e[T];u.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function m(f,c,p,_){let g=f!==null?f.length:0,d=null;if(g!==0){if(d=l.value,_!==!0||d===null){let u=p+g*4,v=c.matrixWorldInverse;a.getNormalMatrix(v),(d===null||d.length<u)&&(d=new Float32Array(u));for(let y=0,M=p;y!==g;++y,M+=4)o.copy(f[y]).applyMatrix4(v,a),o.normal.toArray(d,M),d[M+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}function Mm(i){let t=new WeakMap;function e(o,a){return a===tc?o.mapping=Is:a===ec&&(o.mapping=Ps),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===tc||a===ec)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let h=new Fc(l.height);return h.fromEquirectangularTexture(i,o),t.set(o,h),o.addEventListener("dispose",s),e(h.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ki=class extends Eo{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,m=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=m*this.view.offsetY,l=a-m*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ws=4,Rh=[.125,.215,.35,.446,.526,.582],Xi=20,Fa=new Ki,Ih=new Rt,Oa=null,Ba=0,za=0,ka=!1,Hi=(1+Math.sqrt(5))/2,Ss=1/Hi,Ph=[new q(-Hi,Ss,0),new q(Hi,Ss,0),new q(-Ss,0,Hi),new q(Ss,0,Hi),new q(0,Hi,-Ss),new q(0,Hi,Ss),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)],Co=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oa,Ba,za),this._renderer.xr.enabled=ka,t.scissorTest=!1,ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:zn,minFilter:zn,generateMipmaps:!1,type:br,format:Sn,colorSpace:Ws,depthBuffer:!1},s=Lh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Lh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bm(r)),this._blurMaterial=Sm(r,t,e)}return s}_compileMaterial(t){let e=new tn(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,n,s){let a=new Qe(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],m=this._renderer,f=m.autoClear,c=m.toneMapping;m.getClearColor(Ih),m.toneMapping=bi,m.autoClear=!1;let p=new Us({name:"PMREM.Background",side:cn,depthWrite:!1,depthTest:!1}),_=new tn(new $i,p),g=!1,d=t.background;d?d.isColor&&(p.color.copy(d),t.background=null,g=!0):(p.color.copy(Ih),g=!0);for(let u=0;u<6;u++){let v=u%3;v===0?(a.up.set(0,l[u],0),a.lookAt(h[u],0,0)):v===1?(a.up.set(0,0,l[u]),a.lookAt(0,h[u],0)):(a.up.set(0,l[u],0),a.lookAt(0,0,h[u]));let y=this._cubeSize;ao(s,v*y,u>2?y:0,y,y),m.setRenderTarget(s),g&&m.render(_,a),m.render(t,a)}_.geometry.dispose(),_.material.dispose(),m.toneMapping=c,m.autoClear=f,t.background=d}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Is||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Dh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new tn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let l=this._cubeSize;ao(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Fa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ph[(s-r-1)%Ph.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let l=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let m=3,f=new tn(this._lodPlanes[s],h),c=h.uniforms,p=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Xi-1),g=r/_,d=isFinite(r)?1+Math.floor(m*g):Xi;d>Xi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${Xi}`);let u=[],v=0;for(let w=0;w<Xi;++w){let O=w/g,S=Math.exp(-O*O/2);u.push(S),w===0?v+=S:w<d&&(v+=2*S)}for(let w=0;w<u.length;w++)u[w]=u[w]/v;c.envMap.value=t.texture,c.samples.value=d,c.weights.value=u,c.latitudinal.value=o==="latitudinal",a&&(c.poleAxis.value=a);let{_lodMax:y}=this;c.dTheta.value=_,c.mipInt.value=y-n;let M=this._sizeLods[s],T=3*M*(s>y-ws?s-y+ws:0),R=4*(this._cubeSize-M);ao(e,T,R,3*M,2*M),l.setRenderTarget(e),l.render(f,Fa)}};function bm(i){let t=[],e=[],n=[],s=i,r=i-ws+1+Rh.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let l=1/a;o>i-ws?l=Rh[o-i+ws-1]:o===0&&(l=0),n.push(l);let h=1/(a-2),m=-h,f=1+h,c=[m,m,f,m,f,f,m,m,f,f,m,f],p=6,_=6,g=3,d=2,u=1,v=new Float32Array(g*_*p),y=new Float32Array(d*_*p),M=new Float32Array(u*_*p);for(let R=0;R<p;R++){let w=R%3*2/3-1,O=R>2?0:-1,S=[w,O,0,w+2/3,O,0,w+2/3,O+1,0,w,O,0,w+2/3,O+1,0,w,O+1,0];v.set(S,g*_*R),y.set(c,d*_*R);let b=[R,R,R,R,R,R];M.set(b,u*_*R)}let T=new xn;T.setAttribute("position",new wn(v,g)),T.setAttribute("uv",new wn(y,d)),T.setAttribute("faceIndex",new wn(M,u)),t.push(T),s>ws&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Lh(i,t,e){let n=new si(i,t,e);return n.texture.mapping=No,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ao(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sm(i,t,e){let n=new Float32Array(Xi),s=new q(0,1,0);return new Vn({name:"SphericalGaussianBlur",defines:{n:Xi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Dh(){return new Vn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:gl(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Uh(){return new Vn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:gl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function gl(){return`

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
	`}function wm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,h=l===tc||l===ec,m=l===Is||l===Ps;if(h||m){let f=t.get(a),c=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==c)return e===null&&(e=new Co(i)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return h&&p&&p.height>0||m&&p&&s(p)?(e===null&&(e=new Co(i)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0,h=6;for(let m=0;m<h;m++)a[m]!==void 0&&l++;return l===h}function r(a){let l=a.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Em(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&_r("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Am(i,t,e,n){let s={},r=new WeakMap;function o(f){let c=f.target;c.index!==null&&t.remove(c.index);for(let _ in c.attributes)t.remove(c.attributes[_]);for(let _ in c.morphAttributes){let g=c.morphAttributes[_];for(let d=0,u=g.length;d<u;d++)t.remove(g[d])}c.removeEventListener("dispose",o),delete s[c.id];let p=r.get(c);p&&(t.remove(p),r.delete(c)),n.releaseStatesOfGeometry(c),c.isInstancedBufferGeometry===!0&&delete c._maxInstanceCount,e.memory.geometries--}function a(f,c){return s[c.id]===!0||(c.addEventListener("dispose",o),s[c.id]=!0,e.memory.geometries++),c}function l(f){let c=f.attributes;for(let _ in c)t.update(c[_],i.ARRAY_BUFFER);let p=f.morphAttributes;for(let _ in p){let g=p[_];for(let d=0,u=g.length;d<u;d++)t.update(g[d],i.ARRAY_BUFFER)}}function h(f){let c=[],p=f.index,_=f.attributes.position,g=0;if(p!==null){let v=p.array;g=p.version;for(let y=0,M=v.length;y<M;y+=3){let T=v[y+0],R=v[y+1],w=v[y+2];c.push(T,R,R,w,w,T)}}else if(_!==void 0){let v=_.array;g=_.version;for(let y=0,M=v.length/3-1;y<M;y+=3){let T=y+0,R=y+1,w=y+2;c.push(T,R,R,w,w,T)}}else return;let d=new(yu(c)?wo:Ti)(c,1);d.version=g;let u=r.get(f);u&&t.remove(u),r.set(f,d)}function m(f){let c=r.get(f);if(c){let p=f.index;p!==null&&c.version<p.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:m}}function Tm(i,t,e){let n;function s(c){n=c}let r,o;function a(c){r=c.type,o=c.bytesPerElement}function l(c,p){i.drawElements(n,p,r,c*o),e.update(p,n,1)}function h(c,p,_){_!==0&&(i.drawElementsInstanced(n,p,r,c*o,_),e.update(p,n,_))}function m(c,p,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,c,0,_);let d=0;for(let u=0;u<_;u++)d+=p[u];e.update(d,n,1)}function f(c,p,_,g){if(_===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let u=0;u<c.length;u++)h(c[u]/o,p[u],g[u]);else{d.multiDrawElementsInstancedWEBGL(n,p,0,r,c,0,g,0,_);let u=0;for(let v=0;v<_;v++)u+=p[v]*g[v];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=m,this.renderMultiDrawInstances=f}function Cm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Rm(i,t,e){let n=new WeakMap,s=new Me;function r(o,a,l){let h=o.morphTargetInfluences,m=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=m!==void 0?m.length:0,c=n.get(a);if(c===void 0||c.count!==f){let S=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",S)};c!==void 0&&c.texture.dispose();let p=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,d=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],y=0;p===!0&&(y=1),_===!0&&(y=2),g===!0&&(y=3);let M=a.attributes.position.count*y,T=1;M>t.maxTextureSize&&(T=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let R=new Float32Array(M*T*4*f),w=new Mo(R,M,T,f);w.type=kn,w.needsUpdate=!0;let O=y*4;for(let b=0;b<f;b++){let L=d[b],D=u[b],x=v[b],A=M*T*4*b;for(let C=0;C<L.count;C++){let N=C*O;p===!0&&(s.fromBufferAttribute(L,C),R[A+N+0]=s.x,R[A+N+1]=s.y,R[A+N+2]=s.z,R[A+N+3]=0),_===!0&&(s.fromBufferAttribute(D,C),R[A+N+4]=s.x,R[A+N+5]=s.y,R[A+N+6]=s.z,R[A+N+7]=0),g===!0&&(s.fromBufferAttribute(x,C),R[A+N+8]=s.x,R[A+N+9]=s.y,R[A+N+10]=s.z,R[A+N+11]=x.itemSize===4?s.w:1)}}c={count:f,texture:w,size:new ne(M,T)},n.set(a,c),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<h.length;g++)p+=h[g];let _=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function Im(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,m=l.geometry,f=t.get(l,m);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let c=l.skeleton;s.get(c)!==h&&(c.update(),s.set(c,h))}return f}function o(){s=new WeakMap}function a(l){let h=l.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}var Ro=class extends ln{constructor(t,e,n,s,r,o,a,l,h,m=As){if(m!==As&&m!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&m===As&&(n=Zi),n===void 0&&m===Ds&&(n=Ls),super(null,s,r,o,a,l,m,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:_n,this.minFilter=l!==void 0?l:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},wu=new ln,Nh=new Ro(1,1),Eu=new Mo,Au=new Uc,Tu=new Ao,Fh=[],Oh=[],Bh=new Float32Array(16),zh=new Float32Array(9),kh=new Float32Array(4);function qs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Fh[s];if(r===void 0&&(r=new Float32Array(s),Fh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function De(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Oo(i,t){let e=Oh[t];e===void 0&&(e=new Int32Array(t),Oh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(De(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function Nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;kh.set(n),i.uniformMatrix2fv(this.addr,!1,kh),Ue(e,n)}}function Fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),Ue(e,n)}}function Om(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(De(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(De(e,n))return;Bh.set(n),i.uniformMatrix4fv(this.addr,!1,Bh),Ue(e,n)}}function Bm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function zm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function km(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Hm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(De(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(De(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(De(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function qm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nh.compareFunction=vu,r=Nh):r=wu,e.setTexture2D(t||r,s)}function Ym(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Au,s)}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Tu,s)}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Eu,s)}function $m(i){switch(i){case 5126:return Pm;case 35664:return Lm;case 35665:return Dm;case 35666:return Um;case 35674:return Nm;case 35675:return Fm;case 35676:return Om;case 5124:case 35670:return Bm;case 35667:case 35671:return zm;case 35668:case 35672:return km;case 35669:case 35673:return Vm;case 5125:return Hm;case 36294:return Gm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return qm;case 35679:case 36299:case 36307:return Ym;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Jm}}function Km(i,t){i.uniform1fv(this.addr,t)}function jm(i,t){let e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function Qm(i,t){let e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function t1(i,t){let e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function e1(i,t){let e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function n1(i,t){let e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function i1(i,t){let e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function s1(i,t){i.uniform1iv(this.addr,t)}function r1(i,t){i.uniform2iv(this.addr,t)}function o1(i,t){i.uniform3iv(this.addr,t)}function a1(i,t){i.uniform4iv(this.addr,t)}function c1(i,t){i.uniform1uiv(this.addr,t)}function l1(i,t){i.uniform2uiv(this.addr,t)}function h1(i,t){i.uniform3uiv(this.addr,t)}function u1(i,t){i.uniform4uiv(this.addr,t)}function f1(i,t,e){let n=this.cache,s=t.length,r=Oo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||wu,r[o])}function d1(i,t,e){let n=this.cache,s=t.length,r=Oo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Au,r[o])}function p1(i,t,e){let n=this.cache,s=t.length,r=Oo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Tu,r[o])}function m1(i,t,e){let n=this.cache,s=t.length,r=Oo(e,s);De(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Eu,r[o])}function g1(i){switch(i){case 5126:return Km;case 35664:return jm;case 35665:return Qm;case 35666:return t1;case 35674:return e1;case 35675:return n1;case 35676:return i1;case 5124:case 35670:return s1;case 35667:case 35671:return r1;case 35668:case 35672:return o1;case 35669:case 35673:return a1;case 5125:return c1;case 36294:return l1;case 36295:return h1;case 36296:return u1;case 35678:case 36198:case 36298:case 36306:case 35682:return f1;case 35679:case 36299:case 36307:return d1;case 35680:case 36300:case 36308:case 36293:return p1;case 36289:case 36303:case 36311:case 36292:return m1}}var Oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=$m(e.type)}},Bc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=g1(e.type)}},zc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Va=/(\w+)(\])?(\[|\.)?/g;function Vh(i,t){i.seq.push(t),i.map[t.id]=t}function _1(i,t,e){let n=i.name,s=n.length;for(Va.lastIndex=0;;){let r=Va.exec(n),o=Va.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){Vh(e,h===void 0?new Oc(a,i,t):new Bc(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new zc(a),Vh(e,f)),e=f}}}var Cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);_1(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Hh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var x1=37297,v1=0;function y1(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var Gh=new Jt;function M1(i){Qt._getMatrix(Gh,Qt.workingColorSpace,i);let t=`mat3( ${Gh.elements.map(e=>e.toFixed(4))} )`;switch(Qt.getTransfer(i)){case Fo:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+y1(i.getShaderSource(t),o)}else return s}function b1(i,t){let e=M1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function S1(i,t){let e;switch(t){case Yf:e="Linear";break;case Zf:e="Reinhard";break;case Jf:e="Cineon";break;case $f:e="ACESFilmic";break;case jf:e="AgX";break;case Qf:e="Neutral";break;case Kf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var co=new q;function w1(){Qt.getLuminanceCoefficients(co);let i=co.x.toFixed(4),t=co.y.toFixed(4),e=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function E1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xr).join(`
`)}function A1(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function T1(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xr(i){return i!==""}function Xh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function qh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var C1=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(C1,I1)}var R1=new Map;function I1(i,t){let e=$t[t];if(e===void 0){let n=R1.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}var P1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yh(i){return i.replace(P1,L1)}function L1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function D1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===au?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===al?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Qn&&(t="SHADOWMAP_TYPE_VSM"),t}function U1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Is:case Ps:t="ENVMAP_TYPE_CUBE";break;case No:t="ENVMAP_TYPE_CUBE_UV";break}return t}function N1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ps:t="ENVMAP_MODE_REFRACTION";break}return t}function F1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cl:t="ENVMAP_BLENDING_MULTIPLY";break;case Xf:t="ENVMAP_BLENDING_MIX";break;case qf:t="ENVMAP_BLENDING_ADD";break}return t}function O1(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function B1(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=D1(e),h=U1(e),m=N1(e),f=F1(e),c=O1(e),p=E1(e),_=A1(r),g=s.createProgram(),d,u,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(xr).join(`
`),d.length>0&&(d+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(xr).join(`
`),u.length>0&&(u+=`
`)):(d=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+m:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xr).join(`
`),u=[Zh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+m:"",e.envMap?"#define "+f:"",c?"#define CUBEUV_TEXEL_WIDTH "+c.texelWidth:"",c?"#define CUBEUV_TEXEL_HEIGHT "+c.texelHeight:"",c?"#define CUBEUV_MAX_MIP "+c.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?$t.tonemapping_pars_fragment:"",e.toneMapping!==bi?S1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,b1("linearToOutputTexel",e.outputColorSpace),w1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xr).join(`
`)),o=kc(o),o=Xh(o,e),o=qh(o,e),a=kc(a),a=Xh(a,e),a=qh(a,e),o=Yh(o),a=Yh(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,d=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+d,u=["#define varying in",e.glslVersion===ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let y=v+d+o,M=v+u+a,T=Hh(s,s.VERTEX_SHADER,y),R=Hh(s,s.FRAGMENT_SHADER,M);s.attachShader(g,T),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(L){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g).trim(),x=s.getShaderInfoLog(T).trim(),A=s.getShaderInfoLog(R).trim(),C=!0,N=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(C=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,R);else{let V=Wh(s,T,"vertex"),B=Wh(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+D+`
`+V+`
`+B)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(x===""||A==="")&&(N=!1);N&&(L.diagnostics={runnable:C,programLog:D,vertexShader:{log:x,prefix:d},fragmentShader:{log:A,prefix:u}})}s.deleteShader(T),s.deleteShader(R),O=new Cs(s,g),S=T1(s,g)}let O;this.getUniforms=function(){return O===void 0&&w(this),O};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(g,x1)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=v1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=R,this}var z1=0,Vc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Hc(t),e.set(t,n)),n}},Hc=class{constructor(t){this.id=z1++,this.code=t,this.usedTimes=0}};function k1(i,t,e,n,s,r,o){let a=new So,l=new Vc,h=new Set,m=[],f=s.logarithmicDepthBuffer,c=s.vertexTextures,p=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return h.add(S),S===0?"uv":`uv${S}`}function d(S,b,L,D,x){let A=D.fog,C=x.geometry,N=S.isMeshStandardMaterial?D.environment:null,V=(S.isMeshStandardMaterial?e:t).get(S.envMap||N),B=V&&V.mapping===No?V.image.height:null,J=_[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let it=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,W=it!==void 0?it.length:0,dt=0;C.morphAttributes.position!==void 0&&(dt=1),C.morphAttributes.normal!==void 0&&(dt=2),C.morphAttributes.color!==void 0&&(dt=3);let yt,X,ct,z;if(J){let te=Bn[J];yt=te.vertexShader,X=te.fragmentShader}else yt=S.vertexShader,X=S.fragmentShader,l.update(S),ct=l.getVertexShaderID(S),z=l.getFragmentShaderID(S);let G=i.getRenderTarget(),Q=i.state.buffers.depth.getReversed(),et=x.isInstancedMesh===!0,pt=x.isBatchedMesh===!0,xt=!!S.map,$=!!S.matcap,F=!!V,I=!!S.aoMap,ut=!!S.lightMap,nt=!!S.bumpMap,Y=!!S.normalMap,tt=!!S.displacementMap,lt=!!S.emissiveMap,vt=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,H=S.clearcoat>0,st=S.dispersion>0,gt=S.iridescence>0,_t=S.sheen>0,It=S.transmission>0,bt=E&&!!S.anisotropyMap,Et=H&&!!S.clearcoatMap,Nt=H&&!!S.clearcoatNormalMap,St=H&&!!S.clearcoatRoughnessMap,Pt=gt&&!!S.iridescenceMap,at=gt&&!!S.iridescenceThicknessMap,rt=_t&&!!S.sheenColorMap,Mt=_t&&!!S.sheenRoughnessMap,Lt=!!S.specularMap,Dt=!!S.specularColorMap,Ot=!!S.specularIntensityMap,k=It&&!!S.transmissionMap,ot=It&&!!S.thicknessMap,Z=!!S.gradientMap,mt=!!S.alphaMap,At=S.alphaTest>0,Ct=!!S.alphaHash,Xt=!!S.extensions,re=bi;S.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(re=i.toneMapping);let Ee={shaderID:J,shaderType:S.type,shaderName:S.name,vertexShader:yt,fragmentShader:X,defines:S.defines,customVertexShaderID:ct,customFragmentShaderID:z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:pt,batchingColor:pt&&x._colorsTexture!==null,instancing:et,instancingColor:et&&x.instanceColor!==null,instancingMorph:et&&x.morphTexture!==null,supportsVertexTextures:c,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:Ws,alphaToCoverage:!!S.alphaToCoverage,map:xt,matcap:$,envMap:F,envMapMode:F&&V.mapping,envMapCubeUVHeight:B,aoMap:I,lightMap:ut,bumpMap:nt,normalMap:Y,displacementMap:c&&tt,emissiveMap:lt,normalMapObjectSpace:Y&&S.normalMapType===sd,normalMapTangentSpace:Y&&S.normalMapType===ml,metalnessMap:vt,roughnessMap:P,anisotropy:E,anisotropyMap:bt,clearcoat:H,clearcoatMap:Et,clearcoatNormalMap:Nt,clearcoatRoughnessMap:St,dispersion:st,iridescence:gt,iridescenceMap:Pt,iridescenceThicknessMap:at,sheen:_t,sheenColorMap:rt,sheenRoughnessMap:Mt,specularMap:Lt,specularColorMap:Dt,specularIntensityMap:Ot,transmission:It,transmissionMap:k,thicknessMap:ot,gradientMap:Z,opaque:S.transparent===!1&&S.blending===Es&&S.alphaToCoverage===!1,alphaMap:mt,alphaTest:At,alphaHash:Ct,combine:S.combine,mapUv:xt&&g(S.map.channel),aoMapUv:I&&g(S.aoMap.channel),lightMapUv:ut&&g(S.lightMap.channel),bumpMapUv:nt&&g(S.bumpMap.channel),normalMapUv:Y&&g(S.normalMap.channel),displacementMapUv:tt&&g(S.displacementMap.channel),emissiveMapUv:lt&&g(S.emissiveMap.channel),metalnessMapUv:vt&&g(S.metalnessMap.channel),roughnessMapUv:P&&g(S.roughnessMap.channel),anisotropyMapUv:bt&&g(S.anisotropyMap.channel),clearcoatMapUv:Et&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:Nt&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:St&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:at&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&g(S.sheenRoughnessMap.channel),specularMapUv:Lt&&g(S.specularMap.channel),specularColorMapUv:Dt&&g(S.specularColorMap.channel),specularIntensityMapUv:Ot&&g(S.specularIntensityMap.channel),transmissionMapUv:k&&g(S.transmissionMap.channel),thicknessMapUv:ot&&g(S.thicknessMap.channel),alphaMapUv:mt&&g(S.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Y||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:x.isPoints===!0&&!!C.attributes.uv&&(xt||mt),fog:!!A,useFog:S.fog===!0,fogExp2:!!A&&A.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Q,skinning:x.isSkinnedMesh===!0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:W,morphTextureStride:dt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:xt&&S.map.isVideoTexture===!0&&Qt.getTransfer(S.map.colorSpace)===fe,decodeVideoTextureEmissive:lt&&S.emissiveMap.isVideoTexture===!0&&Qt.getTransfer(S.emissiveMap.colorSpace)===fe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===gn,flipSided:S.side===cn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Xt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&S.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ee.vertexUv1s=h.has(1),Ee.vertexUv2s=h.has(2),Ee.vertexUv3s=h.has(3),h.clear(),Ee}function u(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)b.push(L),b.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(v(b,S),y(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function v(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function M(S){let b=_[S.type],L;if(b){let D=Bn[b];L=Id.clone(D.uniforms)}else L=S.uniforms;return L}function T(S,b){let L;for(let D=0,x=m.length;D<x;D++){let A=m[D];if(A.cacheKey===b){L=A,++L.usedTimes;break}}return L===void 0&&(L=new B1(i,b,S,r),m.push(L)),L}function R(S){if(--S.usedTimes===0){let b=m.indexOf(S);m[b]=m[m.length-1],m.pop(),S.destroy()}}function w(S){l.remove(S)}function O(){l.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:M,acquireProgram:T,releaseProgram:R,releaseShaderCache:w,programs:m,dispose:O}}function V1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function H1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Jh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function $h(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,c,p,_,g,d){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:c,material:p,groupOrder:_,renderOrder:f.renderOrder,z:g,group:d},i[t]=u):(u.id=f.id,u.object=f,u.geometry=c,u.material=p,u.groupOrder=_,u.renderOrder=f.renderOrder,u.z=g,u.group=d),t++,u}function a(f,c,p,_,g,d){let u=o(f,c,p,_,g,d);p.transmission>0?n.push(u):p.transparent===!0?s.push(u):e.push(u)}function l(f,c,p,_,g,d){let u=o(f,c,p,_,g,d);p.transmission>0?n.unshift(u):p.transparent===!0?s.unshift(u):e.unshift(u)}function h(f,c){e.length>1&&e.sort(f||H1),n.length>1&&n.sort(c||Jh),s.length>1&&s.sort(c||Jh)}function m(){for(let f=t,c=i.length;f<c;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:m,sort:h}}function G1(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new $h,i.set(n,[o])):s>=r.length?(o=new $h,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function W1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new q,color:new Rt};break;case"SpotLight":e={position:new q,direction:new q,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function X1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var q1=0;function Y1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Z1(i){let t=new W1,e=X1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new q);let s=new q,r=new ce,o=new ce;function a(h){let m=0,f=0,c=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,_=0,g=0,d=0,u=0,v=0,y=0,M=0,T=0,R=0,w=0;h.sort(Y1);for(let S=0,b=h.length;S<b;S++){let L=h[S],D=L.color,x=L.intensity,A=L.distance,C=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)m+=D.r*x,f+=D.g*x,c+=D.b*x;else if(L.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(L.sh.coefficients[N],x);w++}else if(L.isDirectionalLight){let N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let V=L.shadow,B=e.get(L);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=C,n.directionalShadowMatrix[p]=L.shadow.matrix,v++}n.directional[p]=N,p++}else if(L.isSpotLight){let N=t.get(L);N.position.setFromMatrixPosition(L.matrixWorld),N.color.copy(D).multiplyScalar(x),N.distance=A,N.coneCos=Math.cos(L.angle),N.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),N.decay=L.decay,n.spot[g]=N;let V=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,V.updateMatrices(L),L.castShadow&&R++),n.spotLightMatrix[g]=V.matrix,L.castShadow){let B=e.get(L);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,n.spotShadow[g]=B,n.spotShadowMap[g]=C,M++}g++}else if(L.isRectAreaLight){let N=t.get(L);N.color.copy(D).multiplyScalar(x),N.halfWidth.set(L.width*.5,0,0),N.halfHeight.set(0,L.height*.5,0),n.rectArea[d]=N,d++}else if(L.isPointLight){let N=t.get(L);if(N.color.copy(L.color).multiplyScalar(L.intensity),N.distance=L.distance,N.decay=L.decay,L.castShadow){let V=L.shadow,B=e.get(L);B.shadowIntensity=V.intensity,B.shadowBias=V.bias,B.shadowNormalBias=V.normalBias,B.shadowRadius=V.radius,B.shadowMapSize=V.mapSize,B.shadowCameraNear=V.camera.near,B.shadowCameraFar=V.camera.far,n.pointShadow[_]=B,n.pointShadowMap[_]=C,n.pointShadowMatrix[_]=L.shadow.matrix,y++}n.point[_]=N,_++}else if(L.isHemisphereLight){let N=t.get(L);N.skyColor.copy(L.color).multiplyScalar(x),N.groundColor.copy(L.groundColor).multiplyScalar(x),n.hemi[u]=N,u++}}d>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=m,n.ambient[1]=f,n.ambient[2]=c;let O=n.hash;(O.directionalLength!==p||O.pointLength!==_||O.spotLength!==g||O.rectAreaLength!==d||O.hemiLength!==u||O.numDirectionalShadows!==v||O.numPointShadows!==y||O.numSpotShadows!==M||O.numSpotMaps!==T||O.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=d,n.point.length=_,n.hemi.length=u,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=M+T-R,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=w,O.directionalLength=p,O.pointLength=_,O.spotLength=g,O.rectAreaLength=d,O.hemiLength=u,O.numDirectionalShadows=v,O.numPointShadows=y,O.numSpotShadows=M,O.numSpotMaps=T,O.numLightProbes=w,n.version=q1++)}function l(h,m){let f=0,c=0,p=0,_=0,g=0,d=m.matrixWorldInverse;for(let u=0,v=h.length;u<v;u++){let y=h[u];if(y.isDirectionalLight){let M=n.directional[f];M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),f++}else if(y.isSpotLight){let M=n.spot[p];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),M.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(d),p++}else if(y.isRectAreaLight){let M=n.rectArea[_];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),o.identity(),r.copy(y.matrixWorld),r.premultiply(d),o.extractRotation(r),M.halfWidth.set(y.width*.5,0,0),M.halfHeight.set(0,y.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let M=n.point[c];M.position.setFromMatrixPosition(y.matrixWorld),M.position.applyMatrix4(d),c++}else if(y.isHemisphereLight){let M=n.hemi[g];M.direction.setFromMatrixPosition(y.matrixWorld),M.direction.transformDirection(d),g++}}}return{setup:a,setupView:l,state:n}}function Kh(i){let t=new Z1(i),e=[],n=[];function s(m){h.camera=m,e.length=0,n.length=0}function r(m){e.push(m)}function o(m){n.push(m)}function a(){t.setup(e)}function l(m){t.setupView(e,m)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function J1(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new Kh(i),t.set(s,[a])):r>=o.length?(a=new Kh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var Gc=class extends Ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Wc=class extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},$1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,K1=`uniform sampler2D shadow_pass;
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
}`;function j1(i,t,e){let n=new Mr,s=new ne,r=new ne,o=new Me,a=new Gc({depthPacking:id}),l=new Wc,h={},m=e.maxTextureSize,f={[Si]:cn,[cn]:Si,[gn]:gn},c=new Vn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ne},radius:{value:4}},vertexShader:$1,fragmentShader:K1}),p=c.clone();p.defines.HORIZONTAL_PASS=1;let _=new xn;_.setAttribute("position",new wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new tn(_,c),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=au;let u=this.type;this.render=function(R,w,O){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||R.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Mi),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let x=u!==Qn&&this.type===Qn,A=u===Qn&&this.type!==Qn;for(let C=0,N=R.length;C<N;C++){let V=R[C],B=V.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let J=B.getFrameExtents();if(s.multiply(J),r.copy(B.mapSize),(s.x>m||s.y>m)&&(s.x>m&&(r.x=Math.floor(m/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>m&&(r.y=Math.floor(m/J.y),s.y=r.y*J.y,B.mapSize.y=r.y)),B.map===null||x===!0||A===!0){let W=this.type!==Qn?{minFilter:_n,magFilter:_n}:{};B.map!==null&&B.map.dispose(),B.map=new si(s.x,s.y,W),B.map.texture.name=V.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();let it=B.getViewportCount();for(let W=0;W<it;W++){let dt=B.getViewport(W);o.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),D.viewport(o),B.updateMatrices(V,W),n=B.getFrustum(),M(w,O,B.camera,V,this.type)}B.isPointLightShadow!==!0&&this.type===Qn&&v(B,O),B.needsUpdate=!1}u=this.type,d.needsUpdate=!1,i.setRenderTarget(S,b,L)};function v(R,w){let O=t.update(g);c.defines.VSM_SAMPLES!==R.blurSamples&&(c.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,c.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new si(s.x,s.y)),c.uniforms.shadow_pass.value=R.map.texture,c.uniforms.resolution.value=R.mapSize,c.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(w,null,O,c,g,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(w,null,O,p,g,null)}function y(R,w,O,S){let b=null,L=O.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(L!==void 0)b=L;else if(b=O.isPointLight===!0?l:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let D=b.uuid,x=w.uuid,A=h[D];A===void 0&&(A={},h[D]=A);let C=A[x];C===void 0&&(C=b.clone(),A[x]=C,w.addEventListener("dispose",T)),b=C}if(b.visible=w.visible,b.wireframe=w.wireframe,S===Qn?b.side=w.shadowSide!==null?w.shadowSide:w.side:b.side=w.shadowSide!==null?w.shadowSide:f[w.side],b.alphaMap=w.alphaMap,b.alphaTest=w.alphaTest,b.map=w.map,b.clipShadows=w.clipShadows,b.clippingPlanes=w.clippingPlanes,b.clipIntersection=w.clipIntersection,b.displacementMap=w.displacementMap,b.displacementScale=w.displacementScale,b.displacementBias=w.displacementBias,b.wireframeLinewidth=w.wireframeLinewidth,b.linewidth=w.linewidth,O.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let D=i.properties.get(b);D.light=O}return b}function M(R,w,O,S,b){if(R.visible===!1)return;if(R.layers.test(w.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&b===Qn)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,R.matrixWorld);let x=t.update(R),A=R.material;if(Array.isArray(A)){let C=x.groups;for(let N=0,V=C.length;N<V;N++){let B=C[N],J=A[B.materialIndex];if(J&&J.visible){let it=y(R,J,S,b);R.onBeforeShadow(i,R,w,O,x,it,B),i.renderBufferDirect(O,null,x,it,R,B),R.onAfterShadow(i,R,w,O,x,it,B)}}}else if(A.visible){let C=y(R,A,S,b);R.onBeforeShadow(i,R,w,O,x,C,null),i.renderBufferDirect(O,null,x,C,R,null),R.onAfterShadow(i,R,w,O,x,C,null)}}let D=R.children;for(let x=0,A=D.length;x<A;x++)M(D[x],w,O,S,b)}function T(R){R.target.removeEventListener("dispose",T);for(let O in h){let S=h[O],b=R.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Q1={[Ya]:Za,[Ja]:ja,[$a]:Qa,[Rs]:Ka,[Za]:Ya,[ja]:Ja,[Qa]:$a,[Ka]:Rs};function tg(i,t){function e(){let k=!1,ot=new Me,Z=null,mt=new Me(0,0,0,0);return{setMask:function(At){Z!==At&&!k&&(i.colorMask(At,At,At,At),Z=At)},setLocked:function(At){k=At},setClear:function(At,Ct,Xt,re,Ee){Ee===!0&&(At*=re,Ct*=re,Xt*=re),ot.set(At,Ct,Xt,re),mt.equals(ot)===!1&&(i.clearColor(At,Ct,Xt,re),mt.copy(ot))},reset:function(){k=!1,Z=null,mt.set(-1,0,0,0)}}}function n(){let k=!1,ot=!1,Z=null,mt=null,At=null;return{setReversed:function(Ct){if(ot!==Ct){let Xt=t.get("EXT_clip_control");ot?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);let re=At;At=null,this.setClear(re)}ot=Ct},getReversed:function(){return ot},setTest:function(Ct){Ct?G(i.DEPTH_TEST):Q(i.DEPTH_TEST)},setMask:function(Ct){Z!==Ct&&!k&&(i.depthMask(Ct),Z=Ct)},setFunc:function(Ct){if(ot&&(Ct=Q1[Ct]),mt!==Ct){switch(Ct){case Ya:i.depthFunc(i.NEVER);break;case Za:i.depthFunc(i.ALWAYS);break;case Ja:i.depthFunc(i.LESS);break;case Rs:i.depthFunc(i.LEQUAL);break;case $a:i.depthFunc(i.EQUAL);break;case Ka:i.depthFunc(i.GEQUAL);break;case ja:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}mt=Ct}},setLocked:function(Ct){k=Ct},setClear:function(Ct){At!==Ct&&(ot&&(Ct=1-Ct),i.clearDepth(Ct),At=Ct)},reset:function(){k=!1,Z=null,mt=null,At=null,ot=!1}}}function s(){let k=!1,ot=null,Z=null,mt=null,At=null,Ct=null,Xt=null,re=null,Ee=null;return{setTest:function(te){k||(te?G(i.STENCIL_TEST):Q(i.STENCIL_TEST))},setMask:function(te){ot!==te&&!k&&(i.stencilMask(te),ot=te)},setFunc:function(te,fn,yn){(Z!==te||mt!==fn||At!==yn)&&(i.stencilFunc(te,fn,yn),Z=te,mt=fn,At=yn)},setOp:function(te,fn,yn){(Ct!==te||Xt!==fn||re!==yn)&&(i.stencilOp(te,fn,yn),Ct=te,Xt=fn,re=yn)},setLocked:function(te){k=te},setClear:function(te){Ee!==te&&(i.clearStencil(te),Ee=te)},reset:function(){k=!1,ot=null,Z=null,mt=null,At=null,Ct=null,Xt=null,re=null,Ee=null}}}let r=new e,o=new n,a=new s,l=new WeakMap,h=new WeakMap,m={},f={},c=new WeakMap,p=[],_=null,g=!1,d=null,u=null,v=null,y=null,M=null,T=null,R=null,w=new Rt(0,0,0),O=0,S=!1,b=null,L=null,D=null,x=null,A=null,C=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,V=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(B)[1]),N=V>=1):B.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),N=V>=2);let J=null,it={},W=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),yt=new Me().fromArray(W),X=new Me().fromArray(dt);function ct(k,ot,Z,mt){let At=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(k,Ct),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Xt=0;Xt<Z;Xt++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(ot,0,i.RGBA,1,1,mt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(ot+Xt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Ct}let z={};z[i.TEXTURE_2D]=ct(i.TEXTURE_2D,i.TEXTURE_2D,1),z[i.TEXTURE_CUBE_MAP]=ct(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),z[i.TEXTURE_2D_ARRAY]=ct(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),z[i.TEXTURE_3D]=ct(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(Rs),nt(!1),Y(jl),G(i.CULL_FACE),I(Mi);function G(k){m[k]!==!0&&(i.enable(k),m[k]=!0)}function Q(k){m[k]!==!1&&(i.disable(k),m[k]=!1)}function et(k,ot){return f[k]!==ot?(i.bindFramebuffer(k,ot),f[k]=ot,k===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=ot),k===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=ot),!0):!1}function pt(k,ot){let Z=p,mt=!1;if(k){Z=c.get(ot),Z===void 0&&(Z=[],c.set(ot,Z));let At=k.textures;if(Z.length!==At.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Xt=At.length;Ct<Xt;Ct++)Z[Ct]=i.COLOR_ATTACHMENT0+Ct;Z.length=At.length,mt=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,mt=!0);mt&&i.drawBuffers(Z)}function xt(k){return _!==k?(i.useProgram(k),_=k,!0):!1}let $={[Gi]:i.FUNC_ADD,[Cf]:i.FUNC_SUBTRACT,[Rf]:i.FUNC_REVERSE_SUBTRACT};$[If]=i.MIN,$[Pf]=i.MAX;let F={[Lf]:i.ZERO,[Df]:i.ONE,[Uf]:i.SRC_COLOR,[Xa]:i.SRC_ALPHA,[kf]:i.SRC_ALPHA_SATURATE,[Bf]:i.DST_COLOR,[Ff]:i.DST_ALPHA,[Nf]:i.ONE_MINUS_SRC_COLOR,[qa]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[Of]:i.ONE_MINUS_DST_ALPHA,[Vf]:i.CONSTANT_COLOR,[Hf]:i.ONE_MINUS_CONSTANT_COLOR,[Gf]:i.CONSTANT_ALPHA,[Wf]:i.ONE_MINUS_CONSTANT_ALPHA};function I(k,ot,Z,mt,At,Ct,Xt,re,Ee,te){if(k===Mi){g===!0&&(Q(i.BLEND),g=!1);return}if(g===!1&&(G(i.BLEND),g=!0),k!==Tf){if(k!==d||te!==S){if((u!==Gi||M!==Gi)&&(i.blendEquation(i.FUNC_ADD),u=Gi,M=Gi),te)switch(k){case Es:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ql:i.blendFunc(i.ONE,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case Es:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ql:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case th:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,y=null,T=null,R=null,w.set(0,0,0),O=0,d=k,S=te}return}At=At||ot,Ct=Ct||Z,Xt=Xt||mt,(ot!==u||At!==M)&&(i.blendEquationSeparate($[ot],$[At]),u=ot,M=At),(Z!==v||mt!==y||Ct!==T||Xt!==R)&&(i.blendFuncSeparate(F[Z],F[mt],F[Ct],F[Xt]),v=Z,y=mt,T=Ct,R=Xt),(re.equals(w)===!1||Ee!==O)&&(i.blendColor(re.r,re.g,re.b,Ee),w.copy(re),O=Ee),d=k,S=!1}function ut(k,ot){k.side===gn?Q(i.CULL_FACE):G(i.CULL_FACE);let Z=k.side===cn;ot&&(Z=!Z),nt(Z),k.blending===Es&&k.transparent===!1?I(Mi):I(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);let mt=k.stencilWrite;a.setTest(mt),mt&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),lt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):Q(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(k){b!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),b=k)}function Y(k){k!==Ef?(G(i.CULL_FACE),k!==L&&(k===jl?i.cullFace(i.BACK):k===Af?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Q(i.CULL_FACE),L=k}function tt(k){k!==D&&(N&&i.lineWidth(k),D=k)}function lt(k,ot,Z){k?(G(i.POLYGON_OFFSET_FILL),(x!==ot||A!==Z)&&(i.polygonOffset(ot,Z),x=ot,A=Z)):Q(i.POLYGON_OFFSET_FILL)}function vt(k){k?G(i.SCISSOR_TEST):Q(i.SCISSOR_TEST)}function P(k){k===void 0&&(k=i.TEXTURE0+C-1),J!==k&&(i.activeTexture(k),J=k)}function E(k,ot,Z){Z===void 0&&(J===null?Z=i.TEXTURE0+C-1:Z=J);let mt=it[Z];mt===void 0&&(mt={type:void 0,texture:void 0},it[Z]=mt),(mt.type!==k||mt.texture!==ot)&&(J!==Z&&(i.activeTexture(Z),J=Z),i.bindTexture(k,ot||z[k]),mt.type=k,mt.texture=ot)}function H(){let k=it[J];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function gt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function bt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function rt(k){yt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),yt.copy(k))}function Mt(k){X.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),X.copy(k))}function Lt(k,ot){let Z=h.get(ot);Z===void 0&&(Z=new WeakMap,h.set(ot,Z));let mt=Z.get(k);mt===void 0&&(mt=i.getUniformBlockIndex(ot,k.name),Z.set(k,mt))}function Dt(k,ot){let mt=h.get(ot).get(k);l.get(ot)!==mt&&(i.uniformBlockBinding(ot,mt,k.__bindingPointIndex),l.set(ot,mt))}function Ot(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),m={},J=null,it={},f={},c=new WeakMap,p=[],_=null,g=!1,d=null,u=null,v=null,y=null,M=null,T=null,R=null,w=new Rt(0,0,0),O=0,S=!1,b=null,L=null,D=null,x=null,A=null,yt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:G,disable:Q,bindFramebuffer:et,drawBuffers:pt,useProgram:xt,setBlending:I,setMaterial:ut,setFlipSided:nt,setCullFace:Y,setLineWidth:tt,setPolygonOffset:lt,setScissorTest:vt,activeTexture:P,bindTexture:E,unbindTexture:H,compressedTexImage2D:st,compressedTexImage3D:gt,texImage2D:Pt,texImage3D:at,updateUBOMapping:Lt,uniformBlockBinding:Dt,texStorage2D:Nt,texStorage3D:St,texSubImage2D:_t,texSubImage3D:It,compressedTexSubImage2D:bt,compressedTexSubImage3D:Et,scissor:rt,viewport:Mt,reset:Ot}}function jh(i,t,e,n){let s=eg(n);switch(e){case fu:return i*t;case pu:return i*t;case mu:return i*t*2;case gu:return i*t/s.components*s.byteLength;case fl:return i*t/s.components*s.byteLength;case _u:return i*t*2/s.components*s.byteLength;case dl:return i*t*2/s.components*s.byteLength;case du:return i*t*3/s.components*s.byteLength;case Sn:return i*t*4/s.components*s.byteLength;case pl:return i*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rc:case ac:return Math.max(i,16)*Math.max(t,8)/4;case sc:case oc:return Math.max(i,8)*Math.max(t,8)/2;case cc:case lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case dc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case pc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _c:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case bc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case go:case Ec:case Ac:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xu:case Tc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cc:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function eg(i){switch(i){case ii:case lu:return{byteLength:1,components:1};case yr:case hu:case br:return{byteLength:2,components:1};case hl:case ul:return{byteLength:2,components:4};case Zi:case ll:case kn:return{byteLength:4,components:1};case uu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ng(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ne,m=new WeakMap,f,c=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(P,E){return p?new OffscreenCanvas(P,E):vo("canvas")}function g(P,E,H){let st=1,gt=vt(P);if((gt.width>H||gt.height>H)&&(st=H/Math.max(gt.width,gt.height)),st<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _t=Math.floor(st*gt.width),It=Math.floor(st*gt.height);f===void 0&&(f=_(_t,It));let bt=E?_(_t,It):f;return bt.width=_t,bt.height=It,bt.getContext("2d").drawImage(P,0,0,_t,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+_t+"x"+It+")."),bt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),P;return P}function d(P){return P.generateMipmaps}function u(P){i.generateMipmap(P)}function v(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(P,E,H,st,gt=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _t=E;if(E===i.RED&&(H===i.FLOAT&&(_t=i.R32F),H===i.HALF_FLOAT&&(_t=i.R16F),H===i.UNSIGNED_BYTE&&(_t=i.R8)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(_t=i.R8UI),H===i.UNSIGNED_SHORT&&(_t=i.R16UI),H===i.UNSIGNED_INT&&(_t=i.R32UI),H===i.BYTE&&(_t=i.R8I),H===i.SHORT&&(_t=i.R16I),H===i.INT&&(_t=i.R32I)),E===i.RG&&(H===i.FLOAT&&(_t=i.RG32F),H===i.HALF_FLOAT&&(_t=i.RG16F),H===i.UNSIGNED_BYTE&&(_t=i.RG8)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(_t=i.RG8UI),H===i.UNSIGNED_SHORT&&(_t=i.RG16UI),H===i.UNSIGNED_INT&&(_t=i.RG32UI),H===i.BYTE&&(_t=i.RG8I),H===i.SHORT&&(_t=i.RG16I),H===i.INT&&(_t=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(_t=i.RGB8UI),H===i.UNSIGNED_SHORT&&(_t=i.RGB16UI),H===i.UNSIGNED_INT&&(_t=i.RGB32UI),H===i.BYTE&&(_t=i.RGB8I),H===i.SHORT&&(_t=i.RGB16I),H===i.INT&&(_t=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(_t=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(_t=i.RGBA16UI),H===i.UNSIGNED_INT&&(_t=i.RGBA32UI),H===i.BYTE&&(_t=i.RGBA8I),H===i.SHORT&&(_t=i.RGBA16I),H===i.INT&&(_t=i.RGBA32I)),E===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(_t=i.RGB9_E5),E===i.RGBA){let It=gt?Fo:Qt.getTransfer(st);H===i.FLOAT&&(_t=i.RGBA32F),H===i.HALF_FLOAT&&(_t=i.RGBA16F),H===i.UNSIGNED_BYTE&&(_t=It===fe?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(_t=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(_t=i.RGB5_A1)}return(_t===i.R16F||_t===i.R32F||_t===i.RG16F||_t===i.RG32F||_t===i.RGBA16F||_t===i.RGBA32F)&&t.get("EXT_color_buffer_float"),_t}function M(P,E){let H;return P?E===null||E===Zi||E===Ls?H=i.DEPTH24_STENCIL8:E===kn?H=i.DEPTH32F_STENCIL8:E===yr&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Zi||E===Ls?H=i.DEPTH_COMPONENT24:E===kn?H=i.DEPTH_COMPONENT32F:E===yr&&(H=i.DEPTH_COMPONENT16),H}function T(P,E){return d(P)===!0||P.isFramebufferTexture&&P.minFilter!==_n&&P.minFilter!==zn?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function R(P){let E=P.target;E.removeEventListener("dispose",R),O(E),E.isVideoTexture&&m.delete(E)}function w(P){let E=P.target;E.removeEventListener("dispose",w),b(E)}function O(P){let E=n.get(P);if(E.__webglInit===void 0)return;let H=P.source,st=c.get(H);if(st){let gt=st[E.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&S(P),Object.keys(st).length===0&&c.delete(H)}n.remove(P)}function S(P){let E=n.get(P);i.deleteTexture(E.__webglTexture);let H=P.source,st=c.get(H);delete st[E.__cacheKey],o.memory.textures--}function b(P){let E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(E.__webglFramebuffer[st]))for(let gt=0;gt<E.__webglFramebuffer[st].length;gt++)i.deleteFramebuffer(E.__webglFramebuffer[st][gt]);else i.deleteFramebuffer(E.__webglFramebuffer[st]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[st])}else{if(Array.isArray(E.__webglFramebuffer))for(let st=0;st<E.__webglFramebuffer.length;st++)i.deleteFramebuffer(E.__webglFramebuffer[st]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let st=0;st<E.__webglColorRenderbuffer.length;st++)E.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[st]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let H=P.textures;for(let st=0,gt=H.length;st<gt;st++){let _t=n.get(H[st]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(H[st])}n.remove(P)}let L=0;function D(){L=0}function x(){let P=L;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),L+=1,P}function A(P){let E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function C(P,E){let H=n.get(P);if(P.isVideoTexture&&tt(P),P.isRenderTargetTexture===!1&&P.version>0&&H.__version!==P.version){let st=P.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(H,P,E);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function N(P,E){let H=n.get(P);if(P.version>0&&H.__version!==P.version){X(H,P,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function V(P,E){let H=n.get(P);if(P.version>0&&H.__version!==P.version){X(H,P,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function B(P,E){let H=n.get(P);if(P.version>0&&H.__version!==P.version){ct(H,P,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}let J={[nc]:i.REPEAT,[qi]:i.CLAMP_TO_EDGE,[ic]:i.MIRRORED_REPEAT},it={[_n]:i.NEAREST,[ed]:i.NEAREST_MIPMAP_NEAREST,[Hr]:i.NEAREST_MIPMAP_LINEAR,[zn]:i.LINEAR,[fa]:i.LINEAR_MIPMAP_NEAREST,[Yi]:i.LINEAR_MIPMAP_LINEAR},W={[rd]:i.NEVER,[ud]:i.ALWAYS,[od]:i.LESS,[vu]:i.LEQUAL,[ad]:i.EQUAL,[hd]:i.GEQUAL,[cd]:i.GREATER,[ld]:i.NOTEQUAL};function dt(P,E){if(E.type===kn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===zn||E.magFilter===fa||E.magFilter===Hr||E.magFilter===Yi||E.minFilter===zn||E.minFilter===fa||E.minFilter===Hr||E.minFilter===Yi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,J[E.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,J[E.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,J[E.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,it[E.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,it[E.minFilter]),E.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,W[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===_n||E.minFilter!==Hr&&E.minFilter!==Yi||E.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function yt(P,E){let H=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",R));let st=E.source,gt=c.get(st);gt===void 0&&(gt={},c.set(st,gt));let _t=A(E);if(_t!==P.__cacheKey){gt[_t]===void 0&&(gt[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),gt[_t].usedTimes++;let It=gt[P.__cacheKey];It!==void 0&&(gt[P.__cacheKey].usedTimes--,It.usedTimes===0&&S(E)),P.__cacheKey=_t,P.__webglTexture=gt[_t].texture}return H}function X(P,E,H){let st=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(st=i.TEXTURE_3D);let gt=yt(P,E),_t=E.source;e.bindTexture(st,P.__webglTexture,i.TEXTURE0+H);let It=n.get(_t);if(_t.version!==It.__version||gt===!0){e.activeTexture(i.TEXTURE0+H);let bt=Qt.getPrimaries(Qt.workingColorSpace),Et=E.colorSpace===yi?null:Qt.getPrimaries(E.colorSpace),Nt=E.colorSpace===yi||bt===Et?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let St=g(E.image,!1,s.maxTextureSize);St=lt(E,St);let Pt=r.convert(E.format,E.colorSpace),at=r.convert(E.type),rt=y(E.internalFormat,Pt,at,E.colorSpace,E.isVideoTexture);dt(st,E);let Mt,Lt=E.mipmaps,Dt=E.isVideoTexture!==!0,Ot=It.__version===void 0||gt===!0,k=_t.dataReady,ot=T(E,St);if(E.isDepthTexture)rt=M(E.format===Ds,E.type),Ot&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,rt,St.width,St.height):e.texImage2D(i.TEXTURE_2D,0,rt,St.width,St.height,0,Pt,at,null));else if(E.isDataTexture)if(Lt.length>0){Dt&&Ot&&e.texStorage2D(i.TEXTURE_2D,ot,rt,Lt[0].width,Lt[0].height);for(let Z=0,mt=Lt.length;Z<mt;Z++)Mt=Lt[Z],Dt?k&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Mt.width,Mt.height,Pt,at,Mt.data):e.texImage2D(i.TEXTURE_2D,Z,rt,Mt.width,Mt.height,0,Pt,at,Mt.data);E.generateMipmaps=!1}else Dt?(Ot&&e.texStorage2D(i.TEXTURE_2D,ot,rt,St.width,St.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St.width,St.height,Pt,at,St.data)):e.texImage2D(i.TEXTURE_2D,0,rt,St.width,St.height,0,Pt,at,St.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Dt&&Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,rt,Lt[0].width,Lt[0].height,St.depth);for(let Z=0,mt=Lt.length;Z<mt;Z++)if(Mt=Lt[Z],E.format!==Sn)if(Pt!==null)if(Dt){if(k)if(E.layerUpdates.size>0){let At=jh(Mt.width,Mt.height,E.format,E.type);for(let Ct of E.layerUpdates){let Xt=Mt.data.subarray(Ct*At/Mt.data.BYTES_PER_ELEMENT,(Ct+1)*At/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,Ct,Mt.width,Mt.height,1,Pt,Xt)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Mt.width,Mt.height,St.depth,Pt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,rt,Mt.width,Mt.height,St.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Mt.width,Mt.height,St.depth,Pt,at,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,rt,Mt.width,Mt.height,St.depth,0,Pt,at,Mt.data)}else{Dt&&Ot&&e.texStorage2D(i.TEXTURE_2D,ot,rt,Lt[0].width,Lt[0].height);for(let Z=0,mt=Lt.length;Z<mt;Z++)Mt=Lt[Z],E.format!==Sn?Pt!==null?Dt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Mt.width,Mt.height,Pt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,rt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?k&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Mt.width,Mt.height,Pt,at,Mt.data):e.texImage2D(i.TEXTURE_2D,Z,rt,Mt.width,Mt.height,0,Pt,at,Mt.data)}else if(E.isDataArrayTexture)if(Dt){if(Ot&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ot,rt,St.width,St.height,St.depth),k)if(E.layerUpdates.size>0){let Z=jh(St.width,St.height,E.format,E.type);for(let mt of E.layerUpdates){let At=St.data.subarray(mt*Z/St.data.BYTES_PER_ELEMENT,(mt+1)*Z/St.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,mt,St.width,St.height,1,Pt,at,At)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Pt,at,St.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,St.width,St.height,St.depth,0,Pt,at,St.data);else if(E.isData3DTexture)Dt?(Ot&&e.texStorage3D(i.TEXTURE_3D,ot,rt,St.width,St.height,St.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Pt,at,St.data)):e.texImage3D(i.TEXTURE_3D,0,rt,St.width,St.height,St.depth,0,Pt,at,St.data);else if(E.isFramebufferTexture){if(Ot)if(Dt)e.texStorage2D(i.TEXTURE_2D,ot,rt,St.width,St.height);else{let Z=St.width,mt=St.height;for(let At=0;At<ot;At++)e.texImage2D(i.TEXTURE_2D,At,rt,Z,mt,0,Pt,at,null),Z>>=1,mt>>=1}}else if(Lt.length>0){if(Dt&&Ot){let Z=vt(Lt[0]);e.texStorage2D(i.TEXTURE_2D,ot,rt,Z.width,Z.height)}for(let Z=0,mt=Lt.length;Z<mt;Z++)Mt=Lt[Z],Dt?k&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,Pt,at,Mt):e.texImage2D(i.TEXTURE_2D,Z,rt,Pt,at,Mt);E.generateMipmaps=!1}else if(Dt){if(Ot){let Z=vt(St);e.texStorage2D(i.TEXTURE_2D,ot,rt,Z.width,Z.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,at,St)}else e.texImage2D(i.TEXTURE_2D,0,rt,Pt,at,St);d(E)&&u(st),It.__version=_t.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function ct(P,E,H){if(E.image.length!==6)return;let st=yt(P,E),gt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+H);let _t=n.get(gt);if(gt.version!==_t.__version||st===!0){e.activeTexture(i.TEXTURE0+H);let It=Qt.getPrimaries(Qt.workingColorSpace),bt=E.colorSpace===yi?null:Qt.getPrimaries(E.colorSpace),Et=E.colorSpace===yi||It===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Nt=E.isCompressedTexture||E.image[0].isCompressedTexture,St=E.image[0]&&E.image[0].isDataTexture,Pt=[];for(let mt=0;mt<6;mt++)!Nt&&!St?Pt[mt]=g(E.image[mt],!0,s.maxCubemapSize):Pt[mt]=St?E.image[mt].image:E.image[mt],Pt[mt]=lt(E,Pt[mt]);let at=Pt[0],rt=r.convert(E.format,E.colorSpace),Mt=r.convert(E.type),Lt=y(E.internalFormat,rt,Mt,E.colorSpace),Dt=E.isVideoTexture!==!0,Ot=_t.__version===void 0||st===!0,k=gt.dataReady,ot=T(E,at);dt(i.TEXTURE_CUBE_MAP,E);let Z;if(Nt){Dt&&Ot&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Lt,at.width,at.height);for(let mt=0;mt<6;mt++){Z=Pt[mt].mipmaps;for(let At=0;At<Z.length;At++){let Ct=Z[At];E.format!==Sn?rt!==null?Dt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At,0,0,Ct.width,Ct.height,rt,Ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At,Lt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At,0,0,Ct.width,Ct.height,rt,Mt,Ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At,Lt,Ct.width,Ct.height,0,rt,Mt,Ct.data)}}}else{if(Z=E.mipmaps,Dt&&Ot){Z.length>0&&ot++;let mt=vt(Pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ot,Lt,mt.width,mt.height)}for(let mt=0;mt<6;mt++)if(St){Dt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,Pt[mt].width,Pt[mt].height,rt,Mt,Pt[mt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Lt,Pt[mt].width,Pt[mt].height,0,rt,Mt,Pt[mt].data);for(let At=0;At<Z.length;At++){let Xt=Z[At].image[mt].image;Dt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At+1,0,0,Xt.width,Xt.height,rt,Mt,Xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At+1,Lt,Xt.width,Xt.height,0,rt,Mt,Xt.data)}}else{Dt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,0,0,rt,Mt,Pt[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,0,Lt,rt,Mt,Pt[mt]);for(let At=0;At<Z.length;At++){let Ct=Z[At];Dt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At+1,0,0,rt,Mt,Ct.image[mt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+mt,At+1,Lt,rt,Mt,Ct.image[mt])}}}d(E)&&u(i.TEXTURE_CUBE_MAP),_t.__version=gt.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function z(P,E,H,st,gt,_t){let It=r.convert(H.format,H.colorSpace),bt=r.convert(H.type),Et=y(H.internalFormat,It,bt,H.colorSpace),Nt=n.get(E),St=n.get(H);if(St.__renderTarget=E,!Nt.__hasExternalTextures){let Pt=Math.max(1,E.width>>_t),at=Math.max(1,E.height>>_t);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?e.texImage3D(gt,_t,Et,Pt,at,E.depth,0,It,bt,null):e.texImage2D(gt,_t,Et,Pt,at,0,It,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Y(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,gt,St.__webglTexture,0,nt(E)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,gt,St.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function G(P,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,P),E.depthBuffer){let st=E.depthTexture,gt=st&&st.isDepthTexture?st.type:null,_t=M(E.stencilBuffer,gt),It=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=nt(E);Y(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,_t,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,_t,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,_t,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,It,i.RENDERBUFFER,P)}else{let st=E.textures;for(let gt=0;gt<st.length;gt++){let _t=st[gt],It=r.convert(_t.format,_t.colorSpace),bt=r.convert(_t.type),Et=y(_t.internalFormat,It,bt,_t.colorSpace),Nt=nt(E);H&&Y(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,Et,E.width,E.height):Y(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt,Et,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Et,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Q(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let st=n.get(E.depthTexture);st.__renderTarget=E,(!st.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),C(E.depthTexture,0);let gt=st.__webglTexture,_t=nt(E);if(E.depthTexture.format===As)Y(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(E.depthTexture.format===Ds)Y(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,_t):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function et(P){let E=n.get(P),H=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){let st=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),st){let gt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,st.removeEventListener("dispose",gt)};st.addEventListener("dispose",gt),E.__depthDisposeCallback=gt}E.__boundDepthTexture=st}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Q(E.__webglFramebuffer,P)}else if(H){E.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[st]),E.__webglDepthbuffer[st]===void 0)E.__webglDepthbuffer[st]=i.createRenderbuffer(),G(E.__webglDepthbuffer[st],P,!1);else{let gt=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=E.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,_t)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),G(E.__webglDepthbuffer,P,!1);else{let st=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,gt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,gt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(P,E,H){let st=n.get(P);E!==void 0&&z(st.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&et(P)}function xt(P){let E=P.texture,H=n.get(P),st=n.get(E);P.addEventListener("dispose",w);let gt=P.textures,_t=P.isWebGLCubeRenderTarget===!0,It=gt.length>1;if(It||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=E.version,o.memory.textures++),_t){H.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[bt]=[];for(let Et=0;Et<E.mipmaps.length;Et++)H.__webglFramebuffer[bt][Et]=i.createFramebuffer()}else H.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let bt=0;bt<E.mipmaps.length;bt++)H.__webglFramebuffer[bt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(It)for(let bt=0,Et=gt.length;bt<Et;bt++){let Nt=n.get(gt[bt]);Nt.__webglTexture===void 0&&(Nt.__webglTexture=i.createTexture(),o.memory.textures++)}if(P.samples>0&&Y(P)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let bt=0;bt<gt.length;bt++){let Et=gt[bt];H.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[bt]);let Nt=r.convert(Et.format,Et.colorSpace),St=r.convert(Et.type),Pt=y(Et.internalFormat,Nt,St,Et.colorSpace,P.isXRRenderTarget===!0),at=nt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Pt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,H.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),G(H.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),dt(i.TEXTURE_CUBE_MAP,E);for(let bt=0;bt<6;bt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Et=0;Et<E.mipmaps.length;Et++)z(H.__webglFramebuffer[bt][Et],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Et);else z(H.__webglFramebuffer[bt],P,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);d(E)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let bt=0,Et=gt.length;bt<Et;bt++){let Nt=gt[bt],St=n.get(Nt);e.bindTexture(i.TEXTURE_2D,St.__webglTexture),dt(i.TEXTURE_2D,Nt),z(H.__webglFramebuffer,P,Nt,i.COLOR_ATTACHMENT0+bt,i.TEXTURE_2D,0),d(Nt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(bt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,st.__webglTexture),dt(bt,E),E.mipmaps&&E.mipmaps.length>0)for(let Et=0;Et<E.mipmaps.length;Et++)z(H.__webglFramebuffer[Et],P,E,i.COLOR_ATTACHMENT0,bt,Et);else z(H.__webglFramebuffer,P,E,i.COLOR_ATTACHMENT0,bt,0);d(E)&&u(bt),e.unbindTexture()}P.depthBuffer&&et(P)}function $(P){let E=P.textures;for(let H=0,st=E.length;H<st;H++){let gt=E[H];if(d(gt)){let _t=v(P),It=n.get(gt).__webglTexture;e.bindTexture(_t,It),u(_t),e.unbindTexture()}}}let F=[],I=[];function ut(P){if(P.samples>0){if(Y(P)===!1){let E=P.textures,H=P.width,st=P.height,gt=i.COLOR_BUFFER_BIT,_t=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=n.get(P),bt=E.length>1;if(bt)for(let Et=0;Et<E.length;Et++)e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let Et=0;Et<E.length;Et++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let Nt=n.get(E[Et]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Nt,0)}i.blitFramebuffer(0,0,H,st,0,0,H,st,gt,i.NEAREST),l===!0&&(F.length=0,I.length=0,F.push(i.COLOR_ATTACHMENT0+Et),P.depthBuffer&&P.resolveDepthBuffer===!1&&(F.push(_t),I.push(_t),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,F))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let Et=0;Et<E.length;Et++){e.bindFramebuffer(i.FRAMEBUFFER,It.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.RENDERBUFFER,It.__webglColorRenderbuffer[Et]);let Nt=n.get(E[Et]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,It.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Et,i.TEXTURE_2D,Nt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){let E=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function nt(P){return Math.min(s.maxSamples,P.samples)}function Y(P){let E=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function tt(P){let E=o.render.frame;m.get(P)!==E&&(m.set(P,E),P.update())}function lt(P,E){let H=P.colorSpace,st=P.format,gt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||H!==Ws&&H!==yi&&(Qt.getTransfer(H)===fe?(st!==Sn||gt!==ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function vt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=x,this.resetTextureUnits=D,this.setTexture2D=C,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=B,this.rebindTextures=pt,this.setupRenderTarget=xt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=et,this.setupFrameBufferTexture=z,this.useMultisampledRTT=Y}function ig(i,t){function e(n,s=yi){let r,o=Qt.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lu)return i.BYTE;if(n===hu)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===ll)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===kn)return i.FLOAT;if(n===br)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===du)return i.RGB;if(n===Sn)return i.RGBA;if(n===pu)return i.LUMINANCE;if(n===mu)return i.LUMINANCE_ALPHA;if(n===As)return i.DEPTH_COMPONENT;if(n===Ds)return i.DEPTH_STENCIL;if(n===gu)return i.RED;if(n===fl)return i.RED_INTEGER;if(n===_u)return i.RG;if(n===dl)return i.RG_INTEGER;if(n===pl)return i.RGBA_INTEGER;if(n===uo||n===fo||n===po||n===mo)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sc||n===rc||n===oc||n===ac)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===sc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===oc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ac)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cc||n===lc||n===hc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cc||n===lc)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===hc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===uc||n===fc||n===dc||n===pc||n===mc||n===gc||n===_c||n===xc||n===vc||n===yc||n===Mc||n===bc||n===Sc||n===wc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===uc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===dc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===pc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_c)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===yc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Mc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===go||n===Ec||n===Ac)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===go)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ac)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xu||n===Tc||n===Cc||n===Rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===go)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Xc=class extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Le=class extends Je{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Le,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Le,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Le,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let g of t.hand.values()){let d=e.getJointPose(g,n),u=this._getHandJoint(h,g);d!==null&&(u.matrix.fromArray(d.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=d.radius),u.visible=d!==null}let m=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],c=m.position.distanceTo(f.position),p=.02,_=.005;h.inputState.pinching&&c>p+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=p-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Le;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new ln,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Vn({vertexShader:rg,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new tn(new To(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends wi{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,m=null,f=null,c=null,p=null,_=null,g=new qc,d=e.getContextAttributes(),u=null,v=null,y=[],M=[],T=new ne,R=null,w=new Qe;w.viewport=new Me;let O=new Qe;O.viewport=new Me;let S=[w,O],b=new Xc,L=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ct=y[X];return ct===void 0&&(ct=new vr,y[X]=ct),ct.getTargetRaySpace()},this.getControllerGrip=function(X){let ct=y[X];return ct===void 0&&(ct=new vr,y[X]=ct),ct.getGripSpace()},this.getHand=function(X){let ct=y[X];return ct===void 0&&(ct=new vr,y[X]=ct),ct.getHandSpace()};function x(X){let ct=M.indexOf(X.inputSource);if(ct===-1)return;let z=y[ct];z!==void 0&&(z.update(X.inputSource,X.frame,h||o),z.dispatchEvent({type:X.type,data:X.inputSource}))}function A(){s.removeEventListener("select",x),s.removeEventListener("selectstart",x),s.removeEventListener("selectend",x),s.removeEventListener("squeeze",x),s.removeEventListener("squeezestart",x),s.removeEventListener("squeezeend",x),s.removeEventListener("end",A),s.removeEventListener("inputsourceschange",C);for(let X=0;X<y.length;X++){let ct=M[X];ct!==null&&(M[X]=null,y[X].disconnect(ct))}L=null,D=null,g.reset(),t.setRenderTarget(u),p=null,c=null,f=null,s=null,v=null,yt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(X){h=X},this.getBaseLayer=function(){return c!==null?c:p},this.getBinding=function(){return f},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",x),s.addEventListener("selectstart",x),s.addEventListener("selectend",x),s.addEventListener("squeeze",x),s.addEventListener("squeezestart",x),s.addEventListener("squeezeend",x),s.addEventListener("end",A),s.addEventListener("inputsourceschange",C),d.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0){let ct={antialias:d.antialias,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ct),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new si(p.framebufferWidth,p.framebufferHeight,{format:Sn,type:ii,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let ct=null,z=null,G=null;d.depth&&(G=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ct=d.stencil?Ds:As,z=d.stencil?Ls:Zi);let Q={colorFormat:e.RGBA8,depthFormat:G,scaleFactor:r};f=new XRWebGLBinding(s,e),c=f.createProjectionLayer(Q),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),v=new si(c.textureWidth,c.textureHeight,{format:Sn,type:ii,depthTexture:new Ro(c.textureWidth,c.textureHeight,z,void 0,void 0,void 0,void 0,void 0,void 0,ct),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),yt.setContext(s),yt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function C(X){for(let ct=0;ct<X.removed.length;ct++){let z=X.removed[ct],G=M.indexOf(z);G>=0&&(M[G]=null,y[G].disconnect(z))}for(let ct=0;ct<X.added.length;ct++){let z=X.added[ct],G=M.indexOf(z);if(G===-1){for(let et=0;et<y.length;et++)if(et>=M.length){M.push(z),G=et;break}else if(M[et]===null){M[et]=z,G=et;break}if(G===-1)break}let Q=y[G];Q&&Q.connect(z)}}let N=new q,V=new q;function B(X,ct,z){N.setFromMatrixPosition(ct.matrixWorld),V.setFromMatrixPosition(z.matrixWorld);let G=N.distanceTo(V),Q=ct.projectionMatrix.elements,et=z.projectionMatrix.elements,pt=Q[14]/(Q[10]-1),xt=Q[14]/(Q[10]+1),$=(Q[9]+1)/Q[5],F=(Q[9]-1)/Q[5],I=(Q[8]-1)/Q[0],ut=(et[8]+1)/et[0],nt=pt*I,Y=pt*ut,tt=G/(-I+ut),lt=tt*-I;if(ct.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(lt),X.translateZ(tt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Q[10]===-1)X.projectionMatrix.copy(ct.projectionMatrix),X.projectionMatrixInverse.copy(ct.projectionMatrixInverse);else{let vt=pt+tt,P=xt+tt,E=nt-lt,H=Y+(G-lt),st=$*xt/P*vt,gt=F*xt/P*vt;X.projectionMatrix.makePerspective(E,H,st,gt,vt,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function J(X,ct){ct===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ct.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let ct=X.near,z=X.far;g.texture!==null&&(g.depthNear>0&&(ct=g.depthNear),g.depthFar>0&&(z=g.depthFar)),b.near=O.near=w.near=ct,b.far=O.far=w.far=z,(L!==b.near||D!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),L=b.near,D=b.far),w.layers.mask=X.layers.mask|2,O.layers.mask=X.layers.mask|4,b.layers.mask=w.layers.mask|O.layers.mask;let G=X.parent,Q=b.cameras;J(b,G);for(let et=0;et<Q.length;et++)J(Q[et],G);Q.length===2?B(b,w,O):b.projectionMatrix.copy(w.projectionMatrix),it(X,b,G)};function it(X,ct,z){z===null?X.matrix.copy(ct.matrixWorld):(X.matrix.copy(z.matrixWorld),X.matrix.invert(),X.matrix.multiply(ct.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ct.projectionMatrix),X.projectionMatrixInverse.copy(ct.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Pc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(c===null&&p===null))return l},this.setFoveation=function(X){l=X,c!==null&&(c.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(b)};let W=null;function dt(X,ct){if(m=ct.getViewerPose(h||o),_=ct,m!==null){let z=m.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let G=!1;z.length!==b.cameras.length&&(b.cameras.length=0,G=!0);for(let et=0;et<z.length;et++){let pt=z[et],xt=null;if(p!==null)xt=p.getViewport(pt);else{let F=f.getViewSubImage(c,pt);xt=F.viewport,et===0&&(t.setRenderTargetTextures(v,F.colorTexture,c.ignoreDepthValues?void 0:F.depthStencilTexture),t.setRenderTarget(v))}let $=S[et];$===void 0&&($=new Qe,$.layers.enable(et),$.viewport=new Me,S[et]=$),$.matrix.fromArray(pt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(pt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(xt.x,xt.y,xt.width,xt.height),et===0&&(b.matrix.copy($.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),G===!0&&b.cameras.push($)}let Q=s.enabledFeatures;if(Q&&Q.includes("depth-sensing")){let et=f.getDepthInformation(z[0]);et&&et.isValid&&et.texture&&g.init(t,et,s.renderState)}}for(let z=0;z<y.length;z++){let G=M[z],Q=y[z];G!==null&&Q!==void 0&&Q.update(G,ct,h||o)}W&&W(X,ct),ct.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ct}),_=null}let yt=new Su;yt.setAnimationLoop(dt),this.setAnimationLoop=function(X){W=X},this.dispose=function(){}}},Vi=new Pn,ag=new ce;function cg(i,t){function e(d,u){d.matrixAutoUpdate===!0&&d.updateMatrix(),u.value.copy(d.matrix)}function n(d,u){u.color.getRGB(d.fogColor.value,bu(i)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function s(d,u,v,y,M){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(d,u):u.isMeshToonMaterial?(r(d,u),f(d,u)):u.isMeshPhongMaterial?(r(d,u),m(d,u)):u.isMeshStandardMaterial?(r(d,u),c(d,u),u.isMeshPhysicalMaterial&&p(d,u,M)):u.isMeshMatcapMaterial?(r(d,u),_(d,u)):u.isMeshDepthMaterial?r(d,u):u.isMeshDistanceMaterial?(r(d,u),g(d,u)):u.isMeshNormalMaterial?r(d,u):u.isLineBasicMaterial?(o(d,u),u.isLineDashedMaterial&&a(d,u)):u.isPointsMaterial?l(d,u,v,y):u.isSpriteMaterial?h(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.bumpMap&&(d.bumpMap.value=u.bumpMap,e(u.bumpMap,d.bumpMapTransform),d.bumpScale.value=u.bumpScale,u.side===cn&&(d.bumpScale.value*=-1)),u.normalMap&&(d.normalMap.value=u.normalMap,e(u.normalMap,d.normalMapTransform),d.normalScale.value.copy(u.normalScale),u.side===cn&&d.normalScale.value.negate()),u.displacementMap&&(d.displacementMap.value=u.displacementMap,e(u.displacementMap,d.displacementMapTransform),d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,d.emissiveMapTransform)),u.specularMap&&(d.specularMap.value=u.specularMap,e(u.specularMap,d.specularMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let v=t.get(u),y=v.envMap,M=v.envMapRotation;y&&(d.envMap.value=y,Vi.copy(M),Vi.x*=-1,Vi.y*=-1,Vi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vi.y*=-1,Vi.z*=-1),d.envMapRotation.value.setFromMatrix4(ag.makeRotationFromEuler(Vi)),d.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap&&(d.lightMap.value=u.lightMap,d.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,d.lightMapTransform)),u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,d.aoMapTransform))}function o(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform))}function a(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function l(d,u,v,y){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*v,d.scale.value=y*.5,u.map&&(d.map.value=u.map,e(u.map,d.uvTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function h(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map,e(u.map,d.mapTransform)),u.alphaMap&&(d.alphaMap.value=u.alphaMap,e(u.alphaMap,d.alphaMapTransform)),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest)}function m(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function f(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function c(d,u){d.metalness.value=u.metalness,u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,d.metalnessMapTransform)),d.roughness.value=u.roughness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,d.roughnessMapTransform)),u.envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function p(d,u,v){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,d.sheenColorMapTransform)),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,d.sheenRoughnessMapTransform))),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,d.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(d.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===cn&&d.clearcoatNormalScale.value.negate())),u.dispersion>0&&(d.dispersion.value=u.dispersion),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,d.iridescenceMapTransform)),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=v.texture,d.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,d.transmissionMapTransform)),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(d.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(d.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,d.specularColorMapTransform)),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,u){u.matcap&&(d.matcap.value=u.matcap)}function g(d,u){let v=t.get(u).light;d.referencePosition.value.setFromMatrixPosition(v.matrixWorld),d.nearDistance.value=v.shadow.camera.near,d.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lg(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,y){let M=y.program;n.uniformBlockBinding(v,M)}function h(v,y){let M=s[v.id];M===void 0&&(_(v),M=m(v),s[v.id]=M,v.addEventListener("dispose",d));let T=y.program;n.updateUBOMapping(v,T);let R=t.render.frame;r[v.id]!==R&&(c(v),r[v.id]=R)}function m(v){let y=f();v.__bindingPointIndex=y;let M=i.createBuffer(),T=v.__size,R=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,T,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,M),M}function f(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function c(v){let y=s[v.id],M=v.uniforms,T=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,w=M.length;R<w;R++){let O=Array.isArray(M[R])?M[R]:[M[R]];for(let S=0,b=O.length;S<b;S++){let L=O[S];if(p(L,R,S,T)===!0){let D=L.__offset,x=Array.isArray(L.value)?L.value:[L.value],A=0;for(let C=0;C<x.length;C++){let N=x[C],V=g(N);typeof N=="number"||typeof N=="boolean"?(L.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,D+A,L.__data)):N.isMatrix3?(L.__data[0]=N.elements[0],L.__data[1]=N.elements[1],L.__data[2]=N.elements[2],L.__data[3]=0,L.__data[4]=N.elements[3],L.__data[5]=N.elements[4],L.__data[6]=N.elements[5],L.__data[7]=0,L.__data[8]=N.elements[6],L.__data[9]=N.elements[7],L.__data[10]=N.elements[8],L.__data[11]=0):(N.toArray(L.__data,A),A+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(v,y,M,T){let R=v.value,w=y+"_"+M;if(T[w]===void 0)return typeof R=="number"||typeof R=="boolean"?T[w]=R:T[w]=R.clone(),!0;{let O=T[w];if(typeof R=="number"||typeof R=="boolean"){if(O!==R)return T[w]=R,!0}else if(O.equals(R)===!1)return O.copy(R),!0}return!1}function _(v){let y=v.uniforms,M=0,T=16;for(let w=0,O=y.length;w<O;w++){let S=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,L=S.length;b<L;b++){let D=S[b],x=Array.isArray(D.value)?D.value:[D.value];for(let A=0,C=x.length;A<C;A++){let N=x[A],V=g(N),B=M%T,J=B%V.boundary,it=B+J;M+=J,it!==0&&T-it<V.storage&&(M+=T-it),D.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=M,M+=V.storage}}}let R=M%T;return R>0&&(M+=T-R),v.__size=M,v.__cache={},this}function g(v){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=48,y.storage=48):v.isMatrix4?(y.boundary=64,y.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),y}function d(v){let y=v.target;y.removeEventListener("dispose",d);let M=o.indexOf(y.__bindingPointIndex);o.splice(M,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function u(){for(let v in s)i.deleteBuffer(s[v]);o=[],s={},r={}}return{bind:l,update:h,dispose:u}}var ji=class{constructor(t={}){let{canvas:e=dd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:m="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:c=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=new Uint32Array(4),g=new Int32Array(4),d=null,u=null,v=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ke,this.toneMapping=bi,this.toneMappingExposure=1;let M=this,T=!1,R=0,w=0,O=null,S=-1,b=null,L=new Me,D=new Me,x=null,A=new Rt(0),C=0,N=e.width,V=e.height,B=1,J=null,it=null,W=new Me(0,0,N,V),dt=new Me(0,0,N,V),yt=!1,X=new Mr,ct=!1,z=!1,G=new ce,Q=new ce,et=new q,pt=new Me,xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$=!1;function F(){return O===null?B:1}let I=n;function ut(U,K){return e.getContext(U,K)}try{let U={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:m,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r170"),e.addEventListener("webglcontextlost",mt,!1),e.addEventListener("webglcontextrestored",At,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),I===null){let K="webgl2";if(I=ut(K,U),I===null)throw ut(K)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let nt,Y,tt,lt,vt,P,E,H,st,gt,_t,It,bt,Et,Nt,St,Pt,at,rt,Mt,Lt,Dt,Ot,k;function ot(){nt=new Em(I),nt.init(),Dt=new ig(I,nt),Y=new vm(I,nt,t,Dt),tt=new tg(I,nt),Y.reverseDepthBuffer&&c&&tt.buffers.depth.setReversed(!0),lt=new Cm(I),vt=new V1,P=new ng(I,nt,tt,vt,Y,Dt,lt),E=new Mm(M),H=new wm(M),st=new Nd(I),Ot=new _m(I,st),gt=new Am(I,st,lt,Ot),_t=new Im(I,gt,st,lt),rt=new Rm(I,Y,P),St=new ym(vt),It=new k1(M,E,H,nt,Y,Ot,St),bt=new cg(M,vt),Et=new G1,Nt=new J1(nt),at=new gm(M,E,H,tt,_t,p,l),Pt=new j1(M,_t,Y),k=new lg(I,lt,Y,tt),Mt=new xm(I,nt,lt),Lt=new Tm(I,nt,lt),lt.programs=It.programs,M.capabilities=Y,M.extensions=nt,M.properties=vt,M.renderLists=Et,M.shadowMap=Pt,M.state=tt,M.info=lt}ot();let Z=new Yc(M,I);this.xr=Z,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let U=nt.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){let U=nt.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(U){U!==void 0&&(B=U,this.setSize(N,V,!1))},this.getSize=function(U){return U.set(N,V)},this.setSize=function(U,K,ht=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=U,V=K,e.width=Math.floor(U*B),e.height=Math.floor(K*B),ht===!0&&(e.style.width=U+"px",e.style.height=K+"px"),this.setViewport(0,0,U,K)},this.getDrawingBufferSize=function(U){return U.set(N*B,V*B).floor()},this.setDrawingBufferSize=function(U,K,ht){N=U,V=K,B=ht,e.width=Math.floor(U*ht),e.height=Math.floor(K*ht),this.setViewport(0,0,U,K)},this.getCurrentViewport=function(U){return U.copy(L)},this.getViewport=function(U){return U.copy(W)},this.setViewport=function(U,K,ht,ft){U.isVector4?W.set(U.x,U.y,U.z,U.w):W.set(U,K,ht,ft),tt.viewport(L.copy(W).multiplyScalar(B).round())},this.getScissor=function(U){return U.copy(dt)},this.setScissor=function(U,K,ht,ft){U.isVector4?dt.set(U.x,U.y,U.z,U.w):dt.set(U,K,ht,ft),tt.scissor(D.copy(dt).multiplyScalar(B).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(U){tt.setScissorTest(yt=U)},this.setOpaqueSort=function(U){J=U},this.setTransparentSort=function(U){it=U},this.getClearColor=function(U){return U.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(U=!0,K=!0,ht=!0){let ft=0;if(U){let j=!1;if(O!==null){let Tt=O.texture.format;j=Tt===pl||Tt===dl||Tt===fl}if(j){let Tt=O.texture.type,Ft=Tt===ii||Tt===Zi||Tt===yr||Tt===Ls||Tt===hl||Tt===ul,Bt=at.getClearColor(),zt=at.getClearAlpha(),Yt=Bt.r,Zt=Bt.g,kt=Bt.b;Ft?(_[0]=Yt,_[1]=Zt,_[2]=kt,_[3]=zt,I.clearBufferuiv(I.COLOR,0,_)):(g[0]=Yt,g[1]=Zt,g[2]=kt,g[3]=zt,I.clearBufferiv(I.COLOR,0,g))}else ft|=I.COLOR_BUFFER_BIT}K&&(ft|=I.DEPTH_BUFFER_BIT),ht&&(ft|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",mt,!1),e.removeEventListener("webglcontextrestored",At,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Et.dispose(),Nt.dispose(),vt.dispose(),E.dispose(),H.dispose(),_t.dispose(),Ot.dispose(),k.dispose(),It.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Wl),Z.removeEventListener("sessionend",Xl),Ni.stop()};function mt(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function At(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let U=lt.autoReset,K=Pt.enabled,ht=Pt.autoUpdate,ft=Pt.needsUpdate,j=Pt.type;ot(),lt.autoReset=U,Pt.enabled=K,Pt.autoUpdate=ht,Pt.needsUpdate=ft,Pt.type=j}function Ct(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function Xt(U){let K=U.target;K.removeEventListener("dispose",Xt),re(K)}function re(U){Ee(U),vt.remove(U)}function Ee(U){let K=vt.get(U).programs;K!==void 0&&(K.forEach(function(ht){It.releaseProgram(ht)}),U.isShaderMaterial&&It.releaseShaderCache(U))}this.renderBufferDirect=function(U,K,ht,ft,j,Tt){K===null&&(K=xt);let Ft=j.isMesh&&j.matrixWorld.determinant()<0,Bt=bf(U,K,ht,ft,j);tt.setMaterial(ft,Ft);let zt=ht.index,Yt=1;if(ft.wireframe===!0){if(zt=gt.getWireframeAttribute(ht),zt===void 0)return;Yt=2}let Zt=ht.drawRange,kt=ht.attributes.position,ee=Zt.start*Yt,ge=(Zt.start+Zt.count)*Yt;Tt!==null&&(ee=Math.max(ee,Tt.start*Yt),ge=Math.min(ge,(Tt.start+Tt.count)*Yt)),zt!==null?(ee=Math.max(ee,0),ge=Math.min(ge,zt.count)):kt!=null&&(ee=Math.max(ee,0),ge=Math.min(ge,kt.count));let ve=ge-ee;if(ve<0||ve===1/0)return;Ot.setup(j,ft,Bt,ht,zt);let rn,oe=Mt;if(zt!==null&&(rn=st.get(zt),oe=Lt,oe.setIndex(rn)),j.isMesh)ft.wireframe===!0?(tt.setLineWidth(ft.wireframeLinewidth*F()),oe.setMode(I.LINES)):oe.setMode(I.TRIANGLES);else if(j.isLine){let Vt=ft.linewidth;Vt===void 0&&(Vt=1),tt.setLineWidth(Vt*F()),j.isLineSegments?oe.setMode(I.LINES):j.isLineLoop?oe.setMode(I.LINE_LOOP):oe.setMode(I.LINE_STRIP)}else j.isPoints?oe.setMode(I.POINTS):j.isSprite&&oe.setMode(I.TRIANGLES);if(j.isBatchedMesh)if(j._multiDrawInstances!==null)oe.renderMultiDrawInstances(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount,j._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))oe.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let Vt=j._multiDrawStarts,Yn=j._multiDrawCounts,ae=j._multiDrawCount,Tn=zt?st.get(zt).bytesPerElement:1,ls=vt.get(ft).currentProgram.getUniforms();for(let dn=0;dn<ae;dn++)ls.setValue(I,"_gl_DrawID",dn),oe.render(Vt[dn]/Tn,Yn[dn])}else if(j.isInstancedMesh)oe.renderInstances(ee,ve,j.count);else if(ht.isInstancedBufferGeometry){let Vt=ht._maxInstanceCount!==void 0?ht._maxInstanceCount:1/0,Yn=Math.min(ht.instanceCount,Vt);oe.renderInstances(ee,ve,Yn)}else oe.render(ee,ve)};function te(U,K,ht){U.transparent===!0&&U.side===gn&&U.forceSinglePass===!1?(U.side=cn,U.needsUpdate=!0,Vr(U,K,ht),U.side=Si,U.needsUpdate=!0,Vr(U,K,ht),U.side=gn):Vr(U,K,ht)}this.compile=function(U,K,ht=null){ht===null&&(ht=U),u=Nt.get(ht),u.init(K),y.push(u),ht.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),U!==ht&&U.traverseVisible(function(j){j.isLight&&j.layers.test(K.layers)&&(u.pushLight(j),j.castShadow&&u.pushShadow(j))}),u.setupLights();let ft=new Set;return U.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Tt=j.material;if(Tt)if(Array.isArray(Tt))for(let Ft=0;Ft<Tt.length;Ft++){let Bt=Tt[Ft];te(Bt,ht,j),ft.add(Bt)}else te(Tt,ht,j),ft.add(Tt)}),y.pop(),u=null,ft},this.compileAsync=function(U,K,ht=null){let ft=this.compile(U,K,ht);return new Promise(j=>{function Tt(){if(ft.forEach(function(Ft){vt.get(Ft).currentProgram.isReady()&&ft.delete(Ft)}),ft.size===0){j(U);return}setTimeout(Tt,10)}nt.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let fn=null;function yn(U){fn&&fn(U)}function Wl(){Ni.stop()}function Xl(){Ni.start()}let Ni=new Su;Ni.setAnimationLoop(yn),typeof self<"u"&&Ni.setContext(self),this.setAnimationLoop=function(U){fn=U,Z.setAnimationLoop(U),U===null?Ni.stop():Ni.start()},Z.addEventListener("sessionstart",Wl),Z.addEventListener("sessionend",Xl),this.render=function(U,K){if(K!==void 0&&K.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(K),K=Z.getCamera()),U.isScene===!0&&U.onBeforeRender(M,U,K,O),u=Nt.get(U,y.length),u.init(K),y.push(u),Q.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),X.setFromProjectionMatrix(Q),z=this.localClippingEnabled,ct=St.init(this.clippingPlanes,z),d=Et.get(U,v.length),d.init(),v.push(d),Z.enabled===!0&&Z.isPresenting===!0){let Tt=M.xr.getDepthSensingMesh();Tt!==null&&ua(Tt,K,-1/0,M.sortObjects)}ua(U,K,0,M.sortObjects),d.finish(),M.sortObjects===!0&&d.sort(J,it),$=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,$&&at.addToRenderList(d,U),this.info.render.frame++,ct===!0&&St.beginShadows();let ht=u.state.shadowsArray;Pt.render(ht,U,K),ct===!0&&St.endShadows(),this.info.autoReset===!0&&this.info.reset();let ft=d.opaque,j=d.transmissive;if(u.setupLights(),K.isArrayCamera){let Tt=K.cameras;if(j.length>0)for(let Ft=0,Bt=Tt.length;Ft<Bt;Ft++){let zt=Tt[Ft];Yl(ft,j,U,zt)}$&&at.render(U);for(let Ft=0,Bt=Tt.length;Ft<Bt;Ft++){let zt=Tt[Ft];ql(d,U,zt,zt.viewport)}}else j.length>0&&Yl(ft,j,U,K),$&&at.render(U),ql(d,U,K);O!==null&&(P.updateMultisampleRenderTarget(O),P.updateRenderTargetMipmap(O)),U.isScene===!0&&U.onAfterRender(M,U,K),Ot.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(u=y[y.length-1],ct===!0&&St.setGlobalState(M.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?d=v[v.length-1]:d=null};function ua(U,K,ht,ft){if(U.visible===!1)return;if(U.layers.test(K.layers)){if(U.isGroup)ht=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(K);else if(U.isLight)u.pushLight(U),U.castShadow&&u.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||X.intersectsSprite(U)){ft&&pt.setFromMatrixPosition(U.matrixWorld).applyMatrix4(Q);let Ft=_t.update(U),Bt=U.material;Bt.visible&&d.push(U,Ft,Bt,ht,pt.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||X.intersectsObject(U))){let Ft=_t.update(U),Bt=U.material;if(ft&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),pt.copy(U.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),pt.copy(Ft.boundingSphere.center)),pt.applyMatrix4(U.matrixWorld).applyMatrix4(Q)),Array.isArray(Bt)){let zt=Ft.groups;for(let Yt=0,Zt=zt.length;Yt<Zt;Yt++){let kt=zt[Yt],ee=Bt[kt.materialIndex];ee&&ee.visible&&d.push(U,Ft,ee,ht,pt.z,kt)}}else Bt.visible&&d.push(U,Ft,Bt,ht,pt.z,null)}}let Tt=U.children;for(let Ft=0,Bt=Tt.length;Ft<Bt;Ft++)ua(Tt[Ft],K,ht,ft)}function ql(U,K,ht,ft){let j=U.opaque,Tt=U.transmissive,Ft=U.transparent;u.setupLightsView(ht),ct===!0&&St.setGlobalState(M.clippingPlanes,ht),ft&&tt.viewport(L.copy(ft)),j.length>0&&kr(j,K,ht),Tt.length>0&&kr(Tt,K,ht),Ft.length>0&&kr(Ft,K,ht),tt.buffers.depth.setTest(!0),tt.buffers.depth.setMask(!0),tt.buffers.color.setMask(!0),tt.setPolygonOffset(!1)}function Yl(U,K,ht,ft){if((ht.isScene===!0?ht.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[ft.id]===void 0&&(u.state.transmissionRenderTarget[ft.id]=new si(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?br:ii,minFilter:Yi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qt.workingColorSpace}));let Tt=u.state.transmissionRenderTarget[ft.id],Ft=ft.viewport||L;Tt.setSize(Ft.z,Ft.w);let Bt=M.getRenderTarget();M.setRenderTarget(Tt),M.getClearColor(A),C=M.getClearAlpha(),C<1&&M.setClearColor(16777215,.5),M.clear(),$&&at.render(ht);let zt=M.toneMapping;M.toneMapping=bi;let Yt=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),u.setupLightsView(ft),ct===!0&&St.setGlobalState(M.clippingPlanes,ft),kr(U,ht,ft),P.updateMultisampleRenderTarget(Tt),P.updateRenderTargetMipmap(Tt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let Zt=!1;for(let kt=0,ee=K.length;kt<ee;kt++){let ge=K[kt],ve=ge.object,rn=ge.geometry,oe=ge.material,Vt=ge.group;if(oe.side===gn&&ve.layers.test(ft.layers)){let Yn=oe.side;oe.side=cn,oe.needsUpdate=!0,Zl(ve,ht,ft,rn,oe,Vt),oe.side=Yn,oe.needsUpdate=!0,Zt=!0}}Zt===!0&&(P.updateMultisampleRenderTarget(Tt),P.updateRenderTargetMipmap(Tt))}M.setRenderTarget(Bt),M.setClearColor(A,C),Yt!==void 0&&(ft.viewport=Yt),M.toneMapping=zt}function kr(U,K,ht){let ft=K.isScene===!0?K.overrideMaterial:null;for(let j=0,Tt=U.length;j<Tt;j++){let Ft=U[j],Bt=Ft.object,zt=Ft.geometry,Yt=ft===null?Ft.material:ft,Zt=Ft.group;Bt.layers.test(ht.layers)&&Zl(Bt,K,ht,zt,Yt,Zt)}}function Zl(U,K,ht,ft,j,Tt){U.onBeforeRender(M,K,ht,ft,j,Tt),U.modelViewMatrix.multiplyMatrices(ht.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),j.onBeforeRender(M,K,ht,ft,U,Tt),j.transparent===!0&&j.side===gn&&j.forceSinglePass===!1?(j.side=cn,j.needsUpdate=!0,M.renderBufferDirect(ht,K,ft,j,U,Tt),j.side=Si,j.needsUpdate=!0,M.renderBufferDirect(ht,K,ft,j,U,Tt),j.side=gn):M.renderBufferDirect(ht,K,ft,j,U,Tt),U.onAfterRender(M,K,ht,ft,j,Tt)}function Vr(U,K,ht){K.isScene!==!0&&(K=xt);let ft=vt.get(U),j=u.state.lights,Tt=u.state.shadowsArray,Ft=j.state.version,Bt=It.getParameters(U,j.state,Tt,K,ht),zt=It.getProgramCacheKey(Bt),Yt=ft.programs;ft.environment=U.isMeshStandardMaterial?K.environment:null,ft.fog=K.fog,ft.envMap=(U.isMeshStandardMaterial?H:E).get(U.envMap||ft.environment),ft.envMapRotation=ft.environment!==null&&U.envMap===null?K.environmentRotation:U.envMapRotation,Yt===void 0&&(U.addEventListener("dispose",Xt),Yt=new Map,ft.programs=Yt);let Zt=Yt.get(zt);if(Zt!==void 0){if(ft.currentProgram===Zt&&ft.lightsStateVersion===Ft)return $l(U,Bt),Zt}else Bt.uniforms=It.getUniforms(U),U.onBeforeCompile(Bt,M),Zt=It.acquireProgram(Bt,zt),Yt.set(zt,Zt),ft.uniforms=Bt.uniforms;let kt=ft.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(kt.clippingPlanes=St.uniform),$l(U,Bt),ft.needsLights=wf(U),ft.lightsStateVersion=Ft,ft.needsLights&&(kt.ambientLightColor.value=j.state.ambient,kt.lightProbe.value=j.state.probe,kt.directionalLights.value=j.state.directional,kt.directionalLightShadows.value=j.state.directionalShadow,kt.spotLights.value=j.state.spot,kt.spotLightShadows.value=j.state.spotShadow,kt.rectAreaLights.value=j.state.rectArea,kt.ltc_1.value=j.state.rectAreaLTC1,kt.ltc_2.value=j.state.rectAreaLTC2,kt.pointLights.value=j.state.point,kt.pointLightShadows.value=j.state.pointShadow,kt.hemisphereLights.value=j.state.hemi,kt.directionalShadowMap.value=j.state.directionalShadowMap,kt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,kt.spotShadowMap.value=j.state.spotShadowMap,kt.spotLightMatrix.value=j.state.spotLightMatrix,kt.spotLightMap.value=j.state.spotLightMap,kt.pointShadowMap.value=j.state.pointShadowMap,kt.pointShadowMatrix.value=j.state.pointShadowMatrix),ft.currentProgram=Zt,ft.uniformsList=null,Zt}function Jl(U){if(U.uniformsList===null){let K=U.currentProgram.getUniforms();U.uniformsList=Cs.seqWithValue(K.seq,U.uniforms)}return U.uniformsList}function $l(U,K){let ht=vt.get(U);ht.outputColorSpace=K.outputColorSpace,ht.batching=K.batching,ht.batchingColor=K.batchingColor,ht.instancing=K.instancing,ht.instancingColor=K.instancingColor,ht.instancingMorph=K.instancingMorph,ht.skinning=K.skinning,ht.morphTargets=K.morphTargets,ht.morphNormals=K.morphNormals,ht.morphColors=K.morphColors,ht.morphTargetsCount=K.morphTargetsCount,ht.numClippingPlanes=K.numClippingPlanes,ht.numIntersection=K.numClipIntersection,ht.vertexAlphas=K.vertexAlphas,ht.vertexTangents=K.vertexTangents,ht.toneMapping=K.toneMapping}function bf(U,K,ht,ft,j){K.isScene!==!0&&(K=xt),P.resetTextureUnits();let Tt=K.fog,Ft=ft.isMeshStandardMaterial?K.environment:null,Bt=O===null?M.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ws,zt=(ft.isMeshStandardMaterial?H:E).get(ft.envMap||Ft),Yt=ft.vertexColors===!0&&!!ht.attributes.color&&ht.attributes.color.itemSize===4,Zt=!!ht.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),kt=!!ht.morphAttributes.position,ee=!!ht.morphAttributes.normal,ge=!!ht.morphAttributes.color,ve=bi;ft.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ve=M.toneMapping);let rn=ht.morphAttributes.position||ht.morphAttributes.normal||ht.morphAttributes.color,oe=rn!==void 0?rn.length:0,Vt=vt.get(ft),Yn=u.state.lights;if(ct===!0&&(z===!0||U!==b)){let Mn=U===b&&ft.id===S;St.setState(ft,U,Mn)}let ae=!1;ft.version===Vt.__version?(Vt.needsLights&&Vt.lightsStateVersion!==Yn.state.version||Vt.outputColorSpace!==Bt||j.isBatchedMesh&&Vt.batching===!1||!j.isBatchedMesh&&Vt.batching===!0||j.isBatchedMesh&&Vt.batchingColor===!0&&j.colorTexture===null||j.isBatchedMesh&&Vt.batchingColor===!1&&j.colorTexture!==null||j.isInstancedMesh&&Vt.instancing===!1||!j.isInstancedMesh&&Vt.instancing===!0||j.isSkinnedMesh&&Vt.skinning===!1||!j.isSkinnedMesh&&Vt.skinning===!0||j.isInstancedMesh&&Vt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Vt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Vt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Vt.instancingMorph===!1&&j.morphTexture!==null||Vt.envMap!==zt||ft.fog===!0&&Vt.fog!==Tt||Vt.numClippingPlanes!==void 0&&(Vt.numClippingPlanes!==St.numPlanes||Vt.numIntersection!==St.numIntersection)||Vt.vertexAlphas!==Yt||Vt.vertexTangents!==Zt||Vt.morphTargets!==kt||Vt.morphNormals!==ee||Vt.morphColors!==ge||Vt.toneMapping!==ve||Vt.morphTargetsCount!==oe)&&(ae=!0):(ae=!0,Vt.__version=ft.version);let Tn=Vt.currentProgram;ae===!0&&(Tn=Vr(ft,K,j));let ls=!1,dn=!1,hr=!1,ye=Tn.getUniforms(),On=Vt.uniforms;if(tt.useProgram(Tn.program)&&(ls=!0,dn=!0,hr=!0),ft.id!==S&&(S=ft.id,dn=!0),ls||b!==U){tt.buffers.depth.getReversed()?(G.copy(U.projectionMatrix),md(G),gd(G),ye.setValue(I,"projectionMatrix",G)):ye.setValue(I,"projectionMatrix",U.projectionMatrix),ye.setValue(I,"viewMatrix",U.matrixWorldInverse);let fi=ye.map.cameraPosition;fi!==void 0&&fi.setValue(I,et.setFromMatrixPosition(U.matrixWorld)),Y.logarithmicDepthBuffer&&ye.setValue(I,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&ye.setValue(I,"isOrthographic",U.isOrthographicCamera===!0),b!==U&&(b=U,dn=!0,hr=!0)}if(j.isSkinnedMesh){ye.setOptional(I,j,"bindMatrix"),ye.setOptional(I,j,"bindMatrixInverse");let Mn=j.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),ye.setValue(I,"boneTexture",Mn.boneTexture,P))}j.isBatchedMesh&&(ye.setOptional(I,j,"batchingTexture"),ye.setValue(I,"batchingTexture",j._matricesTexture,P),ye.setOptional(I,j,"batchingIdTexture"),ye.setValue(I,"batchingIdTexture",j._indirectTexture,P),ye.setOptional(I,j,"batchingColorTexture"),j._colorsTexture!==null&&ye.setValue(I,"batchingColorTexture",j._colorsTexture,P));let ur=ht.morphAttributes;if((ur.position!==void 0||ur.normal!==void 0||ur.color!==void 0)&&rt.update(j,ht,Tn),(dn||Vt.receiveShadow!==j.receiveShadow)&&(Vt.receiveShadow=j.receiveShadow,ye.setValue(I,"receiveShadow",j.receiveShadow)),ft.isMeshGouraudMaterial&&ft.envMap!==null&&(On.envMap.value=zt,On.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),ft.isMeshStandardMaterial&&ft.envMap===null&&K.environment!==null&&(On.envMapIntensity.value=K.environmentIntensity),dn&&(ye.setValue(I,"toneMappingExposure",M.toneMappingExposure),Vt.needsLights&&Sf(On,hr),Tt&&ft.fog===!0&&bt.refreshFogUniforms(On,Tt),bt.refreshMaterialUniforms(On,ft,B,V,u.state.transmissionRenderTarget[U.id]),Cs.upload(I,Jl(Vt),On,P)),ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Cs.upload(I,Jl(Vt),On,P),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&ye.setValue(I,"center",j.center),ye.setValue(I,"modelViewMatrix",j.modelViewMatrix),ye.setValue(I,"normalMatrix",j.normalMatrix),ye.setValue(I,"modelMatrix",j.matrixWorld),ft.isShaderMaterial||ft.isRawShaderMaterial){let Mn=ft.uniformsGroups;for(let fi=0,di=Mn.length;fi<di;fi++){let Kl=Mn[fi];k.update(Kl,Tn),k.bind(Kl,Tn)}}return Tn}function Sf(U,K){U.ambientLightColor.needsUpdate=K,U.lightProbe.needsUpdate=K,U.directionalLights.needsUpdate=K,U.directionalLightShadows.needsUpdate=K,U.pointLights.needsUpdate=K,U.pointLightShadows.needsUpdate=K,U.spotLights.needsUpdate=K,U.spotLightShadows.needsUpdate=K,U.rectAreaLights.needsUpdate=K,U.hemisphereLights.needsUpdate=K}function wf(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(U,K,ht){vt.get(U.texture).__webglTexture=K,vt.get(U.depthTexture).__webglTexture=ht;let ft=vt.get(U);ft.__hasExternalTextures=!0,ft.__autoAllocateDepthBuffer=ht===void 0,ft.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),ft.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,K){let ht=vt.get(U);ht.__webglFramebuffer=K,ht.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(U,K=0,ht=0){O=U,R=K,w=ht;let ft=!0,j=null,Tt=!1,Ft=!1;if(U){let zt=vt.get(U);if(zt.__useDefaultFramebuffer!==void 0)tt.bindFramebuffer(I.FRAMEBUFFER,null),ft=!1;else if(zt.__webglFramebuffer===void 0)P.setupRenderTarget(U);else if(zt.__hasExternalTextures)P.rebindTextures(U,vt.get(U.texture).__webglTexture,vt.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){let kt=U.depthTexture;if(zt.__boundDepthTexture!==kt){if(kt!==null&&vt.has(kt)&&(U.width!==kt.image.width||U.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(U)}}let Yt=U.texture;(Yt.isData3DTexture||Yt.isDataArrayTexture||Yt.isCompressedArrayTexture)&&(Ft=!0);let Zt=vt.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Zt[K])?j=Zt[K][ht]:j=Zt[K],Tt=!0):U.samples>0&&P.useMultisampledRTT(U)===!1?j=vt.get(U).__webglMultisampledFramebuffer:Array.isArray(Zt)?j=Zt[ht]:j=Zt,L.copy(U.viewport),D.copy(U.scissor),x=U.scissorTest}else L.copy(W).multiplyScalar(B).floor(),D.copy(dt).multiplyScalar(B).floor(),x=yt;if(tt.bindFramebuffer(I.FRAMEBUFFER,j)&&ft&&tt.drawBuffers(U,j),tt.viewport(L),tt.scissor(D),tt.setScissorTest(x),Tt){let zt=vt.get(U.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+K,zt.__webglTexture,ht)}else if(Ft){let zt=vt.get(U.texture),Yt=K||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,zt.__webglTexture,ht||0,Yt)}S=-1},this.readRenderTargetPixels=function(U,K,ht,ft,j,Tt,Ft){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Bt=vt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ft!==void 0&&(Bt=Bt[Ft]),Bt){tt.bindFramebuffer(I.FRAMEBUFFER,Bt);try{let zt=U.texture,Yt=zt.format,Zt=zt.type;if(!Y.textureFormatReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Y.textureTypeReadable(Zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=U.width-ft&&ht>=0&&ht<=U.height-j&&I.readPixels(K,ht,ft,j,Dt.convert(Yt),Dt.convert(Zt),Tt)}finally{let zt=O!==null?vt.get(O).__webglFramebuffer:null;tt.bindFramebuffer(I.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(U,K,ht,ft,j,Tt,Ft){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Bt=vt.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Ft!==void 0&&(Bt=Bt[Ft]),Bt){let zt=U.texture,Yt=zt.format,Zt=zt.type;if(!Y.textureFormatReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Y.textureTypeReadable(Zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(K>=0&&K<=U.width-ft&&ht>=0&&ht<=U.height-j){tt.bindFramebuffer(I.FRAMEBUFFER,Bt);let kt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,kt),I.bufferData(I.PIXEL_PACK_BUFFER,Tt.byteLength,I.STREAM_READ),I.readPixels(K,ht,ft,j,Dt.convert(Yt),Dt.convert(Zt),0);let ee=O!==null?vt.get(O).__webglFramebuffer:null;tt.bindFramebuffer(I.FRAMEBUFFER,ee);let ge=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await pd(I,ge,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,kt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Tt),I.deleteBuffer(kt),I.deleteSync(ge),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,K=null,ht=0){U.isTexture!==!0&&(_r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),K=arguments[0]||null,U=arguments[1]);let ft=Math.pow(2,-ht),j=Math.floor(U.image.width*ft),Tt=Math.floor(U.image.height*ft),Ft=K!==null?K.x:0,Bt=K!==null?K.y:0;P.setTexture2D(U,0),I.copyTexSubImage2D(I.TEXTURE_2D,ht,0,0,Ft,Bt,j,Tt),tt.unbindTexture()},this.copyTextureToTexture=function(U,K,ht=null,ft=null,j=0){U.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture function signature has changed."),ft=arguments[0]||null,U=arguments[1],K=arguments[2],j=arguments[3]||0,ht=null);let Tt,Ft,Bt,zt,Yt,Zt,kt,ee,ge,ve=U.isCompressedTexture?U.mipmaps[j]:U.image;ht!==null?(Tt=ht.max.x-ht.min.x,Ft=ht.max.y-ht.min.y,Bt=ht.isBox3?ht.max.z-ht.min.z:1,zt=ht.min.x,Yt=ht.min.y,Zt=ht.isBox3?ht.min.z:0):(Tt=ve.width,Ft=ve.height,Bt=ve.depth||1,zt=0,Yt=0,Zt=0),ft!==null?(kt=ft.x,ee=ft.y,ge=ft.z):(kt=0,ee=0,ge=0);let rn=Dt.convert(K.format),oe=Dt.convert(K.type),Vt;K.isData3DTexture?(P.setTexture3D(K,0),Vt=I.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(P.setTexture2DArray(K,0),Vt=I.TEXTURE_2D_ARRAY):(P.setTexture2D(K,0),Vt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,K.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,K.unpackAlignment);let Yn=I.getParameter(I.UNPACK_ROW_LENGTH),ae=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Tn=I.getParameter(I.UNPACK_SKIP_PIXELS),ls=I.getParameter(I.UNPACK_SKIP_ROWS),dn=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ve.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ve.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,zt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Yt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Zt);let hr=U.isDataArrayTexture||U.isData3DTexture,ye=K.isDataArrayTexture||K.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){let On=vt.get(U),ur=vt.get(K),Mn=vt.get(On.__renderTarget),fi=vt.get(ur.__renderTarget);tt.bindFramebuffer(I.READ_FRAMEBUFFER,Mn.__webglFramebuffer),tt.bindFramebuffer(I.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let di=0;di<Bt;di++)hr&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(U).__webglTexture,j,Zt+di),U.isDepthTexture?(ye&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.get(K).__webglTexture,j,ge+di),I.blitFramebuffer(zt,Yt,Tt,Ft,kt,ee,Tt,Ft,I.DEPTH_BUFFER_BIT,I.NEAREST)):ye?I.copyTexSubImage3D(Vt,j,kt,ee,ge+di,zt,Yt,Tt,Ft):I.copyTexSubImage2D(Vt,j,kt,ee,ge+di,zt,Yt,Tt,Ft);tt.bindFramebuffer(I.READ_FRAMEBUFFER,null),tt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ye?U.isDataTexture||U.isData3DTexture?I.texSubImage3D(Vt,j,kt,ee,ge,Tt,Ft,Bt,rn,oe,ve.data):K.isCompressedArrayTexture?I.compressedTexSubImage3D(Vt,j,kt,ee,ge,Tt,Ft,Bt,rn,ve.data):I.texSubImage3D(Vt,j,kt,ee,ge,Tt,Ft,Bt,rn,oe,ve):U.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,j,kt,ee,Tt,Ft,rn,oe,ve.data):U.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,j,kt,ee,ve.width,ve.height,rn,ve.data):I.texSubImage2D(I.TEXTURE_2D,j,kt,ee,Tt,Ft,rn,oe,ve);I.pixelStorei(I.UNPACK_ROW_LENGTH,Yn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ae),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Tn),I.pixelStorei(I.UNPACK_SKIP_ROWS,ls),I.pixelStorei(I.UNPACK_SKIP_IMAGES,dn),j===0&&K.generateMipmaps&&I.generateMipmap(Vt),tt.unbindTexture()},this.copyTextureToTexture3D=function(U,K,ht=null,ft=null,j=0){return U.isTexture!==!0&&(_r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ht=arguments[0]||null,ft=arguments[1]||null,U=arguments[2],K=arguments[3],j=arguments[4]||0),_r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,K,ht,ft,j)},this.initRenderTarget=function(U){vt.get(U).__webglFramebuffer===void 0&&P.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?P.setTextureCube(U,0):U.isData3DTexture?P.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?P.setTexture2DArray(U,0):P.setTexture2D(U,0),tt.unbindTexture()},this.resetState=function(){R=0,w=0,O=null,tt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qt._getUnpackColorSpace()}};var Io=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Fs=class extends Je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Qh=new q,tu=new Me,eu=new Me,hg=new q,nu=new ce,lo=new q,Ha=new Ji,iu=new ce,Ga=new bo,Os=class extends tn{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=nh,this.bindMatrix=new ce,this.bindMatrixInverse=new ce,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ei),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lo),this.boundingBox.expandByPoint(lo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Ji),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,lo),this.boundingSphere.expandByPoint(lo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ha.copy(this.boundingSphere),Ha.applyMatrix4(s),t.ray.intersectsSphere(Ha)!==!1&&(iu.copy(s).invert(),Ga.copy(t.ray).applyMatrix4(iu),!(this.boundingBox!==null&&Ga.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Ga)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new Me,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===nh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===td?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;tu.fromBufferAttribute(s.attributes.skinIndex,t),eu.fromBufferAttribute(s.attributes.skinWeight,t),Qh.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let o=eu.getComponent(r);if(o!==0){let a=tu.getComponent(r);nu.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),e.addScaledVector(hg.copy(Qh).applyMatrix4(nu),o)}}return e.applyMatrix4(this.bindMatrixInverse)}},Qi=class extends Je{constructor(){super(),this.isBone=!0,this.type="Bone"}},Zc=class extends ln{constructor(t=null,e=1,n=1,s,r,o,a,l,h=_n,m=_n,f,c){super(null,o,a,l,h,m,s,r,f,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},su=new ce,ug=new ce,Bs=class i{constructor(t=[],e=[]){this.uuid=Xs(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new ce)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new ce;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=t.length;r<o;r++){let a=t[r]?t[r].matrixWorld:ug;su.multiplyMatrices(a,e[r]),su.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new Zc(e,t,t,Sn,kn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],o=e[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Qi),this.bones.push(o),this.boneInverses.push(new ce().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let o=e[s];t.bones.push(o.uuid);let a=n[s];t.boneInverses.push(a.toArray())}return t}};var zs=class extends ln{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Po=class i extends xn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new q,m=new ne;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,c=3;f<=e;f++,c+=3){let p=n+f/e*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),o.push(h.x,h.y,h.z),a.push(0,0,1),m.x=(o[c]/t+1)/2,m.y=(o[c+1]/t+1)/2,l.push(m.x,m.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(a,3)),this.setAttribute("uv",new le(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Lo=class i extends xn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let o=[],a=[],l=[],h=[],m=new q,f=new q,c=new q;for(let p=0;p<=n;p++)for(let _=0;_<=s;_++){let g=_/s*r,d=p/n*Math.PI*2;f.x=(t+e*Math.cos(d))*Math.cos(g),f.y=(t+e*Math.cos(d))*Math.sin(g),f.z=e*Math.sin(d),a.push(f.x,f.y,f.z),m.x=t*Math.cos(g),m.y=t*Math.sin(g),c.subVectors(f,m).normalize(),l.push(c.x,c.y,c.z),h.push(_/s),h.push(p/n)}for(let p=1;p<=n;p++)for(let _=1;_<=s;_++){let g=(s+1)*p+_-1,d=(s+1)*(p-1)+_-1,u=(s+1)*(p-1)+_,v=(s+1)*p+_;o.push(g,d,v),o.push(d,u,v)}this.setIndex(o),this.setAttribute("position",new le(a,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Hn=class extends Ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var ks=class extends Ai{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ml,this.normalScale=new ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function ho(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function fg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Vs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Jc=class extends Vs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case sh:r=t,a=2*e-n;break;case rh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case sh:o=t,l=2*n-e;break;case rh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,m=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*m,this._offsetNext=o*m}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,m=this._offsetPrev,f=this._offsetNext,c=this._weightPrev,p=this._weightNext,_=(n-e)/(s-e),g=_*_,d=g*_,u=-c*d+2*c*g-c*_,v=(1+c)*d+(-1.5-2*c)*g+(-.5+c)*_+1,y=(-1-p)*d+(1.5+p)*g+.5*_,M=p*d-p*g;for(let T=0;T!==a;++T)r[T]=u*o[m+T]+v*o[h+T]+y*o[l+T]+M*o[f+T];return r}},$c=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,m=(n-e)/(s-e),f=1-m;for(let c=0;c!==a;++c)r[c]=o[h+c]*f+o[l+c]*m;return r}},Kc=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ln=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ho(e,this.TimeBufferType),this.values=ho(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ho(t.times,Array),values:ho(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Jc(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case Ic:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return da}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&fg(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],m=t[a+1];if(h!==m&&(a!==1||h!==t[0]))if(s)l=!0;else{let f=a*n,c=f-n,p=f+n;for(let _=0;_!==n;++_){let g=e[f+_];if(g!==e[c+_]||g!==e[p+_]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,c=o*n;for(let p=0;p!==n;++p)e[c+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ic;var ts=class extends Ln{constructor(t,e,n){super(t,e,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=_o;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends Ln{};jc.prototype.ValueTypeName="color";var Qc=class extends Ln{};Qc.prototype.ValueTypeName="number";var tl=class extends Vs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let m=h+a;h!==m;h+=4)Xe.slerpFlat(r,0,o,h-a,o,h,l);return r}},Do=class extends Ln{InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}};Do.prototype.ValueTypeName="quaternion";Do.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends Ln{constructor(t,e,n){super(t,e,n)}};es.prototype.ValueTypeName="string";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=_o;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Ln{};el.prototype.ValueTypeName="vector";var nl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(m){a++,r===!1&&s.onStart!==void 0&&s.onStart(m,o,a),r=!0},this.itemEnd=function(m){o++,s.onProgress!==void 0&&s.onProgress(m,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(m){s.onError!==void 0&&s.onError(m)},this.resolveURL=function(m){return l?l(m):m},this.setURLModifier=function(m){return l=m,this},this.addHandler=function(m,f){return h.push(m,f),this},this.removeHandler=function(m){let f=h.indexOf(m);return f!==-1&&h.splice(f,2),this},this.getHandler=function(m){for(let f=0,c=h.length;f<c;f+=2){let p=h[f],_=h[f+1];if(p.global&&(p.lastIndex=0),p.test(m))return _}return null}}},dg=new nl,il=class{constructor(t){this.manager=t!==void 0?t:dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};il.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends Je{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Hs=class extends Uo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Wa=new ce,ru=new q,ou=new q,sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ne(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mr,this._frameExtents=new ne(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ru.setFromMatrixPosition(t.matrixWorld),e.position.copy(ru),ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ou),e.updateMatrixWorld(),Wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wa),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var rl=class extends sl{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gs=class extends Uo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Je.DEFAULT_UP),this.updateMatrix(),this.target=new Je,this.shadow=new rl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var _l="\\[\\]\\.:\\/",pg=new RegExp("["+_l+"]","g"),xl="[^"+_l+"]",mg="[^"+_l.replace("\\.","")+"]",gg=/((?:WC+[\/:])*)/.source.replace("WC",xl),_g=/(WCOD+)?/.source.replace("WCOD",mg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xl),vg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xl),yg=new RegExp("^"+gg+_g+xg+vg+"$"),Mg=["material","materials","bones","map"],ol=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(pg,"")}static parseTrackName(t){let e=yg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Mg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let m=0;m<t.length;m++)if(t[m].name===h){h=m;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=ol;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var A_=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Ys=(()=>{let i=["adventure","pirate","marine"],t=typeof location>"u"?null:new URLSearchParams(location.search).get("voyage");if(i.includes(t))return t;try{let e=localStorage.getItem("pirate-next.voyage");if(i.includes(e))return e;for(let n of i){let s;try{s=JSON.parse(localStorage.getItem("pirate-next.play"+(n==="adventure"?"":"."+n)+".v1"))}catch{}if(s?.v===1&&s.name)return n}}catch{}return"adventure"})(),Bo="pirate-next.captain"+(Ys==="adventure"?"":"."+Ys)+".v1",wr={skin:["#f1a574","#ffdbbe","#cc8052","#995536","#603426"],hair:["#492035","#211f30","#ad4826","#f0bb62","#e0e6ed"],coat:["#194479","#87253e","#116354","#693d8c","#322f45"]},Sg=["#188691","#eb9147","#76d5ba","#e6aeec","#e4c168"],wg=["Woman","Shaven man","Bearded man"],Eg={skin:["Honey","Peach","Bronze","Chestnut","Umber"],hair:["Plum","Ink","Copper","Gold","Silver"],coat:["Ocean","Claret","Jade","Violet","Midnight"]};function Ag(){let i;try{i=JSON.parse(localStorage.getItem(Bo))}catch{}let t={name:typeof i?.name=="string"?i.name.slice(0,20):"",face:[1,2].includes(i?.face)?i.face:0};for(let e in wr)t[e]=Number.isInteger(i?.[e])&&wr[e][i[e]]?i[e]:0;return i||Object.defineProperty(t,"none",{value:!0}),t}function Sr(i){i.group.removeFromParent(),i.group.traverse(t=>{t.isMesh&&(t.skeleton?.dispose(),t.geometry.dispose(),t.material.map?.dispose(),t.material.dispose())})}function zo(i,t){let e=t||wr,n=()=>{if(typeof location<"u"&&new URLSearchParams(location.search).has("roam")||typeof Play<"u"&&Play.mode==="roam")return-1;if(typeof Play<"u"&&Play.on&&Play.save?.side)return Play.save.side==="marine"&&Play.save.assize!=="break"?Math.max(0,Math.min(5,Number(Play.save.rank)||0)):-1;try{let b=JSON.parse(localStorage.getItem("pirate-next.play"+(Ys==="adventure"?"":"."+Ys)+".v1"));return(b?.side||Ys)==="marine"&&b?.assize!=="break"?Math.max(0,Math.min(5,Number(b?.rank)||0)):-1}catch{return Ys==="marine"?0:-1}},s=(b,L=n())=>{let D=t&&b.none?{}:{skin:e.skin[b.skin],hair:e.hair[b.hair],female:!b.face,seed:b.face===2?17:16,youth:!!t&&b.face===1,uniform:[wr.coat[b.coat],Sg[b.coat]]};L>=0&&Object.assign(D,{marine:!0,marineRank:L,uniform:["#edf0e6","#274b63"]});let x=i(D);return x.group.userData.marineRank=L,x},r=Ag(),o=s(r);if(typeof document>"u"||!document.getElementById("chart")||document.getElementById("fitHero"))return o;let a=document.createElement("style");a.textContent=`
 #fitHero{display:none;position:absolute;left:var(--edge);top:calc(var(--top) + 150px);min-height:42px;font-size:15px;padding:0 15px}
 .atlas.vista #fitHero{display:flex}
 #tailor{padding:10px;border:2px solid #dab36b;border-radius:17px;background:#102e40;color:#ffefce;width:min(624px,93vw);max-height:96dvh;touch-action:pan-y;overflow:auto}
 #tailor[open]{display:grid;grid-template-columns:40% 1fr;gap:14px}
 #tailor::backdrop{background:#041425be}
 .sideways #tailor{position:fixed;inset:50% auto auto 50%;margin:0;transform:translate(-50%,-50%) rotate(90deg);width:min(624px,93dvh);max-width:93dvh;max-height:96vw}
 #tailor section{display:grid;gap:5px;align-content:center;min-width:0}
 #tailor .row[hidden]{display:none}
 #tailor .row{display:flex;align-items:center;gap:5px}
 #tailor label,#tailor .label{width:50px;font-size:15px}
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
 `;let l=document.createElement("button"),h=document.createElement("dialog");l.id="fitHero",l.textContent="Captain",h.id="tailor",h.setAttribute("aria-label","Create your captain"),h.innerHTML=`<div class="portrait"><button>Full view</button></div><section>
 <strong>Your captain</strong><div class="row"><label for="seaName">Name</label><input id="seaName" placeholder="Captain" maxlength="18" autocomplete="off" enterkeyhint="done"></div>
 <div class="row" data-k="face"><span class="label">Face</span></div>
 <div class="row" data-k="skin"><span class="label">Skin</span></div>
 <div class="row" data-k="hair"><span class="label">Hair</span></div>
 <div class="row" data-k="coat"><span class="label">Coat</span></div>
 <div role="alert"></div><div class="row"><button class="cancel">Cancel</button><button class="save">Save</button></div></section>`,document.head.append(a),document.body.append(l,h);let m=h.querySelector("input"),f=h.querySelector("[role=alert]"),c=h.querySelector(".portrait button"),p=h.querySelectorAll("[data-k]"),_,g,d,u,v=new Fs,y=new Gs(16771785,2);y.position.set(4,7,6),v.add(y,new Hs(16777215,13294079,1.85));let M="",T="";globalThis.pirateCaptainLikeness=()=>{let b=[r.skin,r.hair,r.face,r.coat,!!r.none,n()].join("/");if(M===b)return T;if(d)return"";let L,D;try{D=s(r),v.add(D.group),D.group.rotation.y=-.18;let x=new Ki(-1.7,1.7,2,-2,.1,40);return x.position.set(0,5.34,14),L=new ji({alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),L.setSize(224,264,!1),L.setClearColor(15125137,1),L.render(v,x),T=L.domElement.toDataURL("image/jpeg",.86),M=b,T}catch{return""}finally{D&&Sr(D),L&&(L.dispose(),L.forceContextLoss())}};function R(){let b=n();if(o.group.userData.marineRank===b)return;let L=o.group.parent,D=s(r,b);D.group.position.copy(o.group.position),D.group.quaternion.copy(o.group.quaternion),D.group.visible=o.group.visible,Sr(o),Object.assign(o,D),L?.add(o.group)}addEventListener("pirate-regalia",R);function w(){if(!d)return;let b=u?4.1:2.03,L=u?3.72:5.34,D=b*.8,x=new Ki(-D,D,b,-b,.1,40);x.position.set(0,L,14),g.group.rotation.y=u?-.47:-.18,d.render(v,x)}function O(){for(let D of p)D.querySelectorAll("button").forEach((x,A)=>{let C=_[D.dataset.k]===A;x.setAttribute("aria-pressed",String(C)),x.className==="tone"&&(x.textContent=C?"\u2713":"")});let b=n(),L=h.querySelector("[data-k=coat]");L.hidden=b>=0,g&&Sr(g),g=s(_),v.add(g.group),w()}for(let b of p){let L=b.dataset.k;(Eg[L]||["A","B","C"]).forEach((D,x)=>{let A=document.createElement("button");if(L==="face"){let C=document.createElement("span");C.id="captainFace"+D,C.textContent=wg[x],A.append(C),A.setAttribute("aria-labelledby",C.id)}else A.className="tone",A.style.background=wr[L][x],A.title=D;A.setAttribute("aria-label",L+" "+D),A.onclick=()=>{_[L]=x,O()},b.append(A)})}function S(){l.textContent=r.name?"Captain \xB7 "+r.name.slice(0,10):"Captain"}return S(),addEventListener("captain-name",b=>{r.name=b.detail,S();try{localStorage.getItem(Bo)&&localStorage.setItem(Bo,JSON.stringify(r))}catch{}}),l.onclick=()=>{_={...r},m.value=r.name,f.textContent="",u=!1,c.textContent="Full view",h.showModal(),c.focus();try{d=new ji({alpha:!0,antialias:!0}),d.setSize(400,500,!1),c.before(d.domElement)}catch{f.textContent="Preview unavailable. You can still save."}O()},c.onclick=()=>{u=!u,c.textContent=u?"Portrait":"Full view",w()},h.onkeydown=b=>{b.stopPropagation(),b.key==="Enter"&&b.target===m&&m.blur()},h.querySelector(".cancel").onclick=()=>h.close(),h.querySelector(".save").onclick=()=>{_.name=m.value.trim()||r.name||"Captain";try{localStorage.setItem(Bo,JSON.stringify(_))}catch{f.textContent="Could not save. Check browser storage.";return}let b=o.group.parent;g.group.position.copy(o.group.position),g.group.rotation.copy(o.group.rotation),g.group.visible=o.group.visible,Sr(o),Object.assign(o,g),b?.add(o.group),g=null,r=_,S(),m.value=r.name,dispatchEvent(new CustomEvent("captain-saved",{detail:r.name})),h.close()},h.onclose=()=>{g&&(Sr(g),g=null),d&&(d.domElement.remove(),d.dispose(),d.forceContextLoss(),d=null)},o}var{PI:$e,cos:Ne,sin:de,abs:vl,max:I_}=Math,Ve=2*$e,Cu="#e69842",ko="#ffdc89",Vo="#ffefd8",Ru="#5de8db",Tg="#a4bcff",Iu="#fd6040",ns=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Er=(i,t)=>new Rt(i).multiplyScalar(t);function Pu(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(f="silk",c="head")=>i.part(f,c);function o(f,c,p,_){let g;for(let d=0;d<=c;d++){let u=d/c,v=[];for(let y=0;y<=f;y++){let M=y/f;if(v.push([p(M,u),_(M,u)]),y&&d){let T=g[y-1],R=g[y],w=v[y],O=v[y-1];i.quad(T[0],R[0],w[0],O[0],[T[1],R[1],w[1],O[1]])}}g=v}}function a([f,c,p],_,g,d=_,u=_,v=7){o(v,4,(y,M)=>[f+_*de(M*$e)*de(y*Ve),c-d*Ne(M*$e),p+u*de(M*$e)*Ne(y*Ve)],(y,M)=>Er(g,.45+.77*M))}function l(f,c,p,_,g){let d=new q(...c).sub(new q(...f)).normalize(),u=new q(0,0,1).cross(d).normalize(),v=d.clone().cross(u);o(6,1,(y,M)=>{let T=new q(...ns(f,c,M)),R=p+(_-p)*M;return T.addScaledVector(u,R*Ne(y*Ve)).addScaledVector(v,R*de(y*Ve)).toArray()},(y,M)=>Er(g,.74+.35*M))}function h(f,c,p,_,g,d=0){let u=Math.atan2(c[1]-f[1],c[0]-f[0]);o(n?2:4,n?5:8,(v,y)=>{let[M,T,R]=ns(f,c,y),w=v*2-1,O=p*w*(.045+de(y*$e)**.76)+d*de(y*$e);return[M-O*de(u),T+O*Ne(u),R+.049*de(y*$e)-.043*vl(w)]},(v,y)=>new Rt(_).lerp(new Rt(g),y*y).multiplyScalar(.72+.37*v+.15*(v===.5)))}let m=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),o(26,2,(c,p)=>{let _=Ve*c,g=.491+.02*p;return[m*g*de(_),5.956+.1*Ne(_)+.074*p+.021*de(_)**2,(g+.018+.023*Ne(_))*Ne(_)-.019]},(c,p)=>p===.5?ko:Cu),a([0,6.039,.531],.079,Cu,.103,.033),a([0,6.042,.554],.053,e==="gem"?Ru:"#368aba",.081,.031)),e==="plume")for(let f of[-1,1]){r();for(let c=0;c<3;c++)h([f*.344,5.983,.239],[f*(.809-.095*c),6.287+.171*c,-.029],.071,Tg,Vo,f*.033);r("silk","chest");for(let c=0;c<2;c++){let p=c?7:9;for(let _=0;_<p;_++){let g=_/(p-1),d=[f*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*c],u=[f*((c?1.489:1.941)-.826*g+.293*de($e*g)),(c?3.551:2.96)+2.227*g,-1.66-.228*g-.158*c];h(d,u,c?.163:.217,c?"#447bb4":"#6296d8",c?"#fffce7":"#ceffff",f*.169)}}r("metal","chest"),a([f*.403,4.542,-.379],.144,ko,.187,.104)}if(e==="grove"){let f=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let c of[-1,1]){let p=[c*.263,6.137,-.042],_=[c*.523,6.496,-.128],g=[c*.396,6.875,-.168],d=[c*.889,6.593,-.116];r("suede"),l(p,_,.117,.071,"#734236"),l(_,g,.076,.019,"#984c34"),l(_,d,.058,.016,"#995439"),l(_,[c*.711,6.828,-.167],.041,.011,"#ab6340");for(let[u,v]of[g,d,_].entries()){r();for(let y=-1;y<2;y++){let M=.918+y*1.013+.17*de(2.6*u+s);h(v,[v[0]+c*.261*Ne(M),v[1]+.239*de(M),v[2]+y*.099],.093,"#19604c",f,.039*c)}(u===1||u===2)&&(r("metal"),l(v,[v[0],v[1]-.14,v[2]],.009,.008,ko),a([v[0],v[1]-.168,v[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let f=-2;f<=2;f++){let c=vl(f),p=.138-.014*c,_=[f*.129,5.994,.107-.063*c],g=[f*.308,6.971-.173*c,.163-.134*c],d=u=>{let v=ns(_,g,.675);return[v[0]+p*Ne(Ve*u/6),v[1]-f*.021*Ne(Ve*u/6),v[2]+p*de(Ve*u/6)]};for(let u=0;u<6;u++){let v=c===1?["#2574a0",Ru,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],y=d(u),M=d(u+1),T=R=>ns(R,_,.968);i.quad(T(y),T(M),M,y,[v[0],v[0],v[u%2+1],v[1]]),i.tri(y,M,g,[v[1],v[(u+1)%3],v[2]])}}}if(e==="moss"){r("suede");let f=t.b?.id%2?"#df4958":"#6851bf",c=(g,d,u)=>[d*de(g),u+.039*de(4*g)*d+.097*d*de(g),.929*d*Ne(g)-.054],p=(g,d)=>{let u=$e*d*.5;return c(Ve*g,.904*de(u),6.058+.531*Ne(u)+.088*de($e*d))},_=n?24:38;o(_,8,p,(g,d)=>Er(f,.789+.32*Ne(d*$e)+.069*Ne(9*Ve*g))),o(_*2,3,(g,d)=>c(Ve*g,.902-.569*d,6.058+.022*de(d*$e)+.061*d),(g,d)=>Er(Vo,.61+.173*Ne(_*Ve*g)-.22*d)),o(_,2,(g,d)=>c(Ve*g,.901+.013*de(d*$e),6.056+.052*d),()=>Vo);for(let g=0;g<12;g++){let d=g*.382%1,u=.394+.462*((.62*g+.21)%1),v=.066+.021*Ne(g*5);o(8,1,(y,M)=>{let[T,R,w]=p(d+M*.19*v*de(y*Ve),u+M*.888*v*Ne(y*Ve));return[T*1.008,R+.021-.009*M,w*1.008]},()=>Vo)}}if(e==="reef"){let f=(c,p,_,g)=>ns(ns(c,p,g),ns(p,_,g),g);for(let c of[-1,1]){let p=(_,g)=>f([c*.361,5.498+.251*_,.024],[c*(.669+.174*_),5.337+.517*_,.057],[c*(.773+.148*_),5.416+.837*_,-.38],g);r(),o(16,5,(_,g)=>p(_,g*(1-.141*vl(de(4*$e*_)))),(_,g)=>new Rt(t.skin).lerp(new Rt(Iu),g).multiplyScalar(.88+.18*Ne(8*$e*_))),r("metal");for(let _=0;_<=4;_++)for(let g=0;g<3;g++)l(p(_/4,g/3),p(_/4,(g+1)/3),.017-.004*g,.013-.004*g,ko)}r();for(let c=0;c<5;c++)h([0,6.03,.34-c*.161],[0,6.563+.18*de(c*.879),.137-c*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),o(12,9,(c,p)=>{let _=.207-.147*p;return[_*Ne(Ve*c),3.144+.19*p+.161*de(p*$e)+_*de(Ve*c),-.166-1.164*p]},(c,p)=>Er(t.skin,.8+.21*de(Ve*c))),r("silk","hips");for(let c of[-1,1])h([0,3.35,-1.266],[c*.592,3.64,-1.714],.176,t.skin,Iu,-.156*c)}}var{sin:Ci,cos:Ar,PI:Ml}=Math,yl=2*Ml;function Lu(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",o=e==="porter",a=e==="scholar"||e==="traveler";if(!r&&!o&&!a)return;let l="#49242c",h="#935129",m="#edb75d",f="#cc7837",c="#1a6868";i.part("leather","chest");let p=(g,d,u,v,y,M,T)=>[g+v*Ci(T),d+y,u+M*Ar(T)],_=(g,d,u,v)=>{let y=d(0),M=u(0);for(let T=1;T<=g;T++){let R=d(T/g*yl),w=u(T/g*yl);i.quad(y,M,w,R,typeof v=="function"?v(T):v),y=R,M=w}};if(r){let g=(u,v=0)=>y=>p(0,3.32,-.599,.371+.122*u+v,u*.912,.242+.061*u+v,y);i.part("suede","chest");let d=t.plain?6:13;for(let u=0;u<d;u++)_(20,g(u/d),g((u+1)/d),v=>(u+v)%2?f:"#b55b2c");for(let u of[0,.133,.88,.955])_(20,g(u,.012),g(u+.052,.016),u===.88?l:m);_(20,g(.995),g(1,-.029),f),_(20,g(.984),()=>[0,4.211,-.59],"#553021");for(let u=0;u<16;u++){let v=u*2.4,y=-.647+.176*Ci(v),M=.346*Ar(v),T=(w,O)=>[M*(.74+w*w*.92)+O*.078*Ci(w*Ml),4.18+(.355+.151*Ci(7*u))*w,y-.223*w*w+.074*Math.abs(O)*Ci(w*Ml)],R=["#3a7b43","#66a13b","#85a04e"][u%3];for(let w=0;w<4;w++)for(let O of[-1,1])i.quad(T(w/4,O),T(w/4,0),T((w+1)/4,0),T((w+1)/4,O),O>0?R:new Rt(R).multiplyScalar(.66));if(!t.plain&&u%3===1){let[w,O,S]=T(1,0);for(let b=0;b<5;b++){let L=b*yl/5,D=(x,A)=>[w+x*.087*Ci(L+A),O+x*.087*Ar(L+A),S-x*.041];i.quad(D(0,0),D(.73,-.71),D(1,0),D(.73,.71),u%2?"#ffaf30":"#ffe9cc")}}}}else{let g=(d,u,v,y,M,T)=>{let R=(w,O,S)=>[w*u,y+O*d,M+S*v];for(let w of[-1,1])i.quad(R(w,-1,-1),R(w,-1,1),R(w,1,1),R(w,1,-1),T),i.quad(R(-1,w,-1),R(-1,w,1),R(1,w,1),R(1,w,-1),T),i.quad(R(-1,-1,w),R(-1,1,w),R(1,1,w),R(1,-1,w),T)};g(.452,.45,.225,3.833,-.592,a?c:h),g(.209,.463,.256,4.085,-.592,a?"#214455":l);for(let d of[3.5,3.86,4.18])g(.028,.461,.262,d,-.59,m);for(let d=0;d<(a?3:1);d++){let u=a?.091:.184,v=y=>M=>[y,4.27+u+(d-1)*u*.65+u*Ar(M),-.547-d*u*1.51+u*Ci(M)];_(12,v(-.531),v(.531),a?"#ffdba0":c);for(let y of[-1,1])_(12,v(y*.531),M=>v(y*.534)(0),m),_(12,v(y*.296),M=>{let[T,R,w]=v(.36*y)(M);return[T,R+.014*Ar(M),w+.014*Ci(M)]},l)}}}var Cg=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function Du(){let i=[],t=[],e=[],n=[],s=[],r=[],o=[],a=[],l=new Map,h=new Map,m=0,f="",c=(u,v="")=>{m=Math.max(0,Cg.indexOf(u)),f=v};function p(u,v){let y=v;y.isColor||(l.has(y)||l.set(y,new Rt(y)),y=l.get(y));let M=u[0],T=u[1],R=u[2],w=u[3]??0,O=u[4]??0,S=Math.imul(Math.round(M*1e5),73856093)^Math.imul(Math.round(T*1e5),19349663)^Math.imul(Math.round(R*1e5),83492791),b=h.get(S)??-1;for(let D=b;D>=0;D=a[D]){let x=D*3;if(r[D]===m&&o[D]===f&&t[x]===y.r&&t[x+1]===y.g&&t[x+2]===y.b&&s[D*2]===w&&s[D*2+1]===O&&Math.abs(M-i[x])+Math.abs(T-i[x+1])+Math.abs(R-i[x+2])<1e-5)return D}let L=i.length/3;return h.set(S,L),a.push(b),i.push(M,T,R),t.push(y.r,y.g,y.b),s.push(w,O),r.push(m),o.push(f),L}let _=(u,v,y,M)=>{let[T,R,w]=Array.isArray(M)?M:[M,M,M];n.push(p(u,T),p(v,R),p(y,w))},g=(u,v,y,M,T)=>{Array.isArray(T)?(_(u,v,y,T),_(u,y,M,[T[0],T[2],T[3]])):(_(u,v,y,T),_(u,y,M,T))};function d(){let u=new xn;u.setAttribute("position",new le(i,3)),u.setAttribute("color",new le(t,3)),u.setAttribute("uv",new le(s,2)),u.setAttribute("finishId",new le(r,1)),u.setIndex(n),u.computeVertexNormals();let v=u.attributes.normal.array;for(let y of h.values())for(let M=y;M>=0;M=a[M]){let T=3*M,R=0,w=0,O=0;for(let b=y;b>=0;b=a[b]){let L=3*b;o[M]!==o[b]||Math.abs(i[T]-i[L])+Math.abs(i[T+1]-i[L+1])+Math.abs(i[T+2]-i[L+2])>2e-5||v[T]*v[L]+v[T+1]*v[L+1]+v[T+2]*v[L+2]<.48||(R+=v[L],w+=v[L+1],O+=v[L+2])}let S=1/(Math.hypot(R,w,O)||1);e[T]=R*S,e[T+1]=w*S,e[T+2]=O*S}return v.set(e),u.userData.bones=o,u}return{part:c,tri:_,quad:g,finish:d}}function Uu(i){let t=new ks({side:gn,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"enamel-1",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:en,cos:Fe,sin:ue,min:is,max:Tr,abs:Ho}=Math,Ae=2*en,bl=new Map;function qt(i,t=1){return typeof i=="string"&&(bl.has(i)||bl.set(i,new Rt(i)),i=bl.get(i)),t===1?i:i.clone().multiplyScalar(t)}var En=(i,t,e)=>i+(t-i)*e,Rg=(i,t,e)=>i.map((n,s)=>En(n,t[s],e)),Ig="#fff1d5",he="#f5ad4d",Zs="#ffea92",Gn="#612d28",Js="#b35a32",Sl="#17152c",$s="#d3203d",Ri="#121a36",Nu="#61e2d2",Pg=[["#ba332d","#541d3a","#ffa45a","#ffeecb"],["#216e66","#122b45","#6bc7a5","#f4d8a2"],["#663750","#1f2540","#cd7182","#f3d9aa"],["#333e78","#141933","#799cc9","#f5da96"],["#94411f","#492130","#ffba5d","#fcedcc"],["#375466","#25304a","#a3cbc7","#ffd297"]];function Fu(i,t){let[e,n]=t.uniform||["#194479","#188691"],{hero:s,east:r,job:o,rank:a,female:l,seed:h=0,skin:m,plain:f}=t,c=a>=2,p=o==="gardener"||o==="artisan",_=o==="sailor",g=r||t.draped,d=o==="watch",u=t.rugged,v=g&&o==="trader",y=v&&t.b.culture==="roma",[M,T,R,w]=s?[e,Ri,n,Ig]:y?["#117e8b","#16244f","#ecb551","#fff6d6"]:Pg[r&&o==="trader"?0:r&&o==="gardener"?1:(h*5+(t.b?.id||0)*3+t.i)%6],O=t.guest?.coat||M,S=d?"#25314c":T,b=s?Gn:g?S:"#4f2c29",L=u?"#e8cab0":c?he:w,D=s?32:f?12:20,x=s?18:f?8:12,A=s||!f,C=(F="cloth",I="torso")=>i.part(F,I);function N(F,I,ut=0,nt=!1){let Y=(lt,vt,P=0)=>{let[E,H,st,gt,,_t=0,It=0,bt=0]=lt,Et=P+It*(.74*Fe(ut*vt+1.7*E)+.32*Fe(3*vt-4*E)+.18*ue(5*vt+.9*E)),Nt=nt&&E<2.87&&_t*ue(vt)<0?.88:1;return[_t+(H+Et)*ue(vt)*Nt,E+bt*Fe(vt),gt+(st+Et)*Fe(vt)]},tt;for(let lt=0;lt<F.length;lt++){let vt=F[lt],P=F[lt-1],E=Array.from({length:I},(H,st)=>{let gt=Ae*st/I,_t=Fe(ut*gt+1.7*vt[0]);return{p:Y(vt,gt),v:1+.067*Fe(gt-.45)+is(.24,Ho(vt[6]||0)*7)*_t}});if(tt&&P[4])for(let H=0;H<I;H++){let st=(H+1)%I,gt=tt[H],_t=tt[st],It=E[st],bt=E[H],Et=P[4];i.quad(gt.p,_t.p,It.p,bt.p,[qt(Et,.978*gt.v),qt(Et,.978*_t.v),qt(Et,It.v),qt(Et,bt.v)])}tt=E}return(lt,vt,P=0)=>{let E=1;for(;E<F.length-1&&F[E][0]<vt;)E++;let H=F[E-1],st=F[E],gt=Tr(0,is(1,(vt-H[0])/(st[0]-H[0]||1)));return Rg(Y(H,lt,P),Y(st,lt,P),gt)}}function V([F,I,ut],nt,Y,tt,lt,vt=8,P=4){let E=(H,st)=>[F+nt*Fe(st)*ue(H),I+Y*ue(st),ut+tt*Fe(st)*Fe(H)];for(let H=0;H<P;H++){let st=en*(H/P-.5),gt=st+en/P,_t=qt(lt,.67+.54*H/P);for(let It=0;It<vt;It++){let bt=Ae*It/vt,Et=bt+Ae/vt;H&&i.tri(E(bt,st),E(Et,st),E(Et,gt),_t),H<P-1&&i.tri(E(Et,gt),E(bt,gt),E(bt,st),_t)}}}function B(F,I,ut){let nt=F(0,0),Y=F(0,1);for(let tt=1;tt<=I;tt++){let lt=F(tt/I,0),vt=F(tt/I,1);i.quad(nt,lt,vt,Y,typeof ut=="function"?ut((tt-.5)/I):ut),nt=lt,Y=vt}}function J(F,I,ut=8){let nt=(Y,tt)=>F(I*tt*ue(Y),I*tt*Fe(Y));for(let Y=0;Y<ut;Y++){let tt=Ae*Y/ut,lt=nt(tt,Y%2?.67:1);i.tri(nt(tt-en/ut,.298),nt(tt,0),lt,Zs),i.tri(lt,nt(tt,0),nt(tt+en/ut,.298),he)}}function it(F,I,ut){if(y){i.quad(F(-I,0),F(0,I),F(I,0),F(0,-I),[he,w,he,R]);return}for(let nt=0;nt<5;nt++){let Y=Ae*nt/5,tt=(lt,vt)=>F(I*vt*ue(Y+lt),I*vt*Fe(Y+lt));i.quad(tt(-.43,.63),tt(0,0),tt(.43,.63),tt(.08,1),[ut,R,ut,ut])}}C("skin","neck");let W=l?1.04:1.27;N([[4.82,.34,.267,0,qt(m,.66)],[5.01,.197*W,.188*W,-.012,qt(m,.84)],[5.225,.176*W,.17*W,-.017,qt(m,.59)],[5.49,.204*W,.182*W,-.018,qt(m,.67)],[5.59,.153*W,.148*W,-.013]],x),C();let dt=l?.64:.693,yt=l?.432:.494,X=d?.732:.697,ct=s?e:O,z=N([[2.864,.263,.167,0,s?"#282549":S],[2.995,.472,.318,-.02,s?"#282549":S],[3.16,.499,.306,-.019,O,0,.008],[3.329,.512,.322,-.016,qt(ct,.71),0,.011],[3.516,yt+.048,.323,-.01,ct,0,.009],[3.72,yt,.313,-.009,qt(ct,.8),0,.011],[3.82,yt+.038,.342,0,ct,0,.016],[3.891,yt+.032,.339,.002,qt(ct,.71),0,.008],[4.085,dt-.105,.355,.022,ct,0,.014],[4.316,dt-.037,.415,.052,ct,0,.011],[4.501,dt,.44,.05,qt(ct,1.07),0,.009],[4.708,X,.396,.019,ct,0,.008],[4.865,X-.009,.303,-.011,ct,0,.003],[4.932,.56,.267,-.01,ct],[5.032,.245,.217,-.01,ct],[5.066,.16,.15,-.01]],D,7),G=s?3.95:g?4.075:4.253,Q=(F,I)=>.053+(F-G)*.56+.026*ue(5*F)+I,et=(F,I,ut=.023)=>z(F,I,ut);if(C("silk"),!p){let F=(I,ut)=>{let nt=En(G,s?4.774:4.889,I);return et((2*ut-1)*Q(nt,0),nt)};for(let I=0;I<6;I++)B((ut,nt)=>F(ut,(I+nt)/6),10,s?w:qt(w,.87));for(let I of[-1,1]){let ut=(nt,Y)=>{let tt=En(G-.094,s?4.728:4.866,nt);return et(I*Q(tt,Y*(.26+.14*ue(en*nt))),tt,.041+.018*ue(en*Y))};for(let[nt,Y,tt]of[[0,.18,s?Zs:L],[.18,.76,s?n:S],[.76,1,s?he:R]])B((lt,vt)=>ut(lt,En(nt,Y,vt)),12,tt);if(s||c){C("metal");for(let nt=0;nt<4;nt++){let Y=3.871+nt*.196;V(et(I*(.455+.145*nt),Y,.045),.039,.043,.031,he,6,3)}C("silk")}}}C("silk");let pt=s?t.marine?"#24384b":$s:g?R:S,xt=N([[3.134,.646,.469,-.006,qt(pt,.62),0,.004,-.028],[3.245,.649,.451,-.006,pt,0,.015,-.061],[3.346,.599,.422,-.009,qt(pt,.72),0,.013,-.027],[3.391,.59,.397,-.013,pt,0,.013,.022],[3.515,yt+.087,.381,-.012,qt(pt,.73),0,.009,.024],[3.576,yt+.078,.372,-.012,pt,0,.016,.017],[3.683,yt+.04,.355,-.015,qt(pt,.86),0,.009,.008],[3.699,yt-.005,.311,-.018]],D,8);C(g&&!s?"silk":"leather"),B((F,I)=>xt(Ae*F,3.39+.169*I-.082*ue(Ae*F),.016),D,b);for(let F of[3.383,3.548])B((I,ut)=>xt(Ae*I,F+.019*ut-.082*ue(Ae*I),.028),D,s?Js:he);C("metal");let $=(F,I)=>xt(F+.127,3.455+I-.082*ue(F+.127),.047);for(let F of[-1,1])B((I,ut)=>$(-.243+.486*I,F*(.083+.037*ut)),4,he),B((I,ut)=>$(F*(.19+.053*ut),-.118+.236*I),3,Zs);if((g||s)&&V($(0,0),.067,.078,.04,s?Nu:$s),g&&!s&&!p){C("silk");let F=(I,ut)=>et(En(-.715,.717,I)+.231*ut,4.859-1.188*I,.081);for(let[I,ut,nt]of[[0,.22,w],[.22,.88,S],[.88,1,R]])B((Y,tt)=>F(Y,En(I,ut,tt)),15,nt);if(v){for(let I of[-1,1]){let ut=(nt,Y)=>[I*(.049+nt*.478),3.469+.145*nt+Y*(.088+.094*nt),-.491-.14*ue(nt*en)+.06*Y*Y];for(let nt=-3;nt<3;nt++)B((Y,tt)=>ut(Y,(nt+tt)/3),5,nt===2?he:R);B((nt,Y)=>[I*(.235*nt+.18*Y),3.45-nt*.58,-.525-.11*nt+.047*Y],5,R)}V([0,3.455,-.543],.173,.154,.143,O)}}if(p){C("suede");let F=(I,ut)=>et(ut*(.556+.43*I**2),4.523-.846*I,.033);for(let I=-5;I<5;I++)B((ut,nt)=>F(ut,(I+nt)/5),10,I===-5||I===4?R:w);for(let I of[-1,1])B((nt,Y)=>et(I*(.334+.345*nt+.178*Y),4.499+.405*nt,.029),5,qt(w,.8)),V(F(.069,.733*I),.044,.045,.033,Gn,6,3);it((I,ut)=>et(I/.383,4.106+ut,.054),.143,O)}if(!["plume","reef"].includes(t.kind)&&["gardener","porter","scholar","traveler","artisan"].includes(o))for(let F of[-1,1]){let I=(lt,vt)=>et(F*(.334+.345*vt+.178*lt),4.499+.405*vt,.029),ut=o==="artisan"?.252:.516,nt=lt=>[I(lt,1),[F*(.403+.081*lt),4.957,.171-.041*lt],[F*(.405+.081*lt),4.992,.084-.026*lt],[F*(.409+.081*lt),5.006,-.031],[F*(.411+.081*lt),4.973,-.133],[F*(.416+.077*lt),4.904,-.232],[F*(.388+.071*lt),4.709,-.365],[F*(.363+.071*lt),4.482,-(ut-.085)],[F*(.349+.071*lt),4.138,-ut]],Y=nt(0),tt=nt(1);if(!p){let lt=(vt,P)=>et(F*(.399+.28*vt+.178*P),4.534+.37*vt,.044);B(lt,8,Gn),V(lt(.02,.5),.049,.048,.028,he,6,4)}for(let lt=1;lt<Y.length;lt++)i.quad(Y[lt-1],Y[lt],tt[lt],tt[lt-1],p?qt(w,.8):Gn)}if(s&&!t.marine){C("leather");let F=(Y,tt,lt=0)=>et(En(-1.204,.916,Y)+.18*tt,4.79-1.181*Y+.068*tt,.114+lt);for(let[Y,tt,lt]of[[-1,-.812,Js],[-.812,.81,Gn],[.81,1,Js]])B((vt,P)=>F(vt,En(Y,tt,P)),22,lt);C("metal");for(let Y of[-1,1])B((tt,lt)=>F(.397+.149*tt,Y*(.93+.272*lt),.022),4,he),B((tt,lt)=>F(.471+.073*Y+.024*lt,-1.15+2.3*tt,.024),6,Zs);for(let Y of[.285,.612,.683,.754])V(F(Y,0,.015),.029,.028,.027,he,6,3);C("silk");let I=(Y,tt,lt=0)=>[(Y-.5)*(1.28+.18*tt)+.081*tt,4.878-tt*(1.442-.35*Fe(Ae*Y))-.116*Fe(Ae*Y),-.313-.319*tt-.082*ue(tt*en)-.081*Fe(Y*en*6)*tt+.098*(Y-.5)**2-lt];for(let Y=0;Y<18;Y++){let tt=[0,.21,.5,.773,.821,.91,.931,.976,1];for(let lt=1;lt<tt.length;lt++){let vt=Y===0||Y===17?he:[Ri,e,e,n,Ri,he,n,Ri][lt-1],P=(E,H)=>I((Y+E)/18,tt[lt-1+H]);i.quad(P(0,0),P(1,0),P(1,1),P(0,1),vt)}}C("metal");let ut=(Y,tt,lt=.039)=>I(.5+Y/1.37,.454-tt/1.61,lt);B((Y,tt)=>ut((.36+.019*tt)*ue(Y*Ae),(.36+.019*tt)*Fe(Y*Ae)),32,he),J(ut,.463),V(ut(0,0,.059),.079,.076,.051,Nu),C("silk","chest");let nt=N([[4.659,.372,.372,.039,"#721837",0,.019,-.093],[4.719,.633,.466,.035,$s,0,.019,-.081],[4.793,.689,.522,.03,"#a40f33",0,.012,-.102],[4.857,.637,.457,.015,$s,0,.024,-.075],[4.944,.582,.411,.009,"#ff4851",0,.017,-.059],[4.995,.492,.357,-.024,"#bd1633",0,.021,-.025],[5.066,.388,.327,-.031,$s,0,.026,-.034],[5.142,.258,.231,-.008,"#9d183c",0,.012,-.01],[5.137,.156,.156,-.013]],D,6);for(let Y of[4.819,4.978])B((tt,lt)=>nt(Ae*tt,Y+.029*lt+.052*ue(Ae*tt),.017),D,"#fa5251");V([-.424,4.937,-.343],.213,.183,.235,"#bd1833",12,6),C("metal"),V([.314,4.837,.451],.163,.16,.08,he,12,5),V([.314,4.837,.5],.129,.127,.063,Ri,12,5),J((Y,tt)=>[.314+Y,4.837+tt,.569],.104),C("silk","scarf");for(let Y=0;Y<2;Y++){let tt=(lt,vt)=>[-.366-lt*(Y?.773:1.364)+.127*ue(lt*8)+vt*ue(3*lt)*.063,4.929-lt*(Y?1.15:.63)+ue(lt*8+Y*.51)*.169+vt*(.114+.068*lt)-.087*lt**8*(1-Ho(vt)),-.339-lt*(Y?1.543:1.92)+.041*vt*vt];for(let lt=-3;lt<3;lt++)B((vt,P)=>tt(vt,(lt+P)/3),26,vt=>vt>.88&&vt<.921?he:lt===2?"#ff5961":Y?"#9d1733":$s)}}else{C("silk");let F=u?L:g?S:R;N([[4.787,.311,.272,.018,F,0,.003,-.059],[4.84,.376,.459,.029,F,0,.009,-.039],[4.918,.425,.402,0,L,0,.007,-.022],[4.972,.39,.343,0,F,0,.005,-.029],[5.065,.284,.267,0,S],[5.084,.146,.138,0]],x,5)}for(let F of[-1,1]){let I=F>0?"+":"-",ut="leg"+I,nt="arm"+I,Y="hand"+I;C("cloth",ut);let tt=g&&!s||_||o==="porter",lt=s?"#282549":g?S:qt(S,1.34),vt=v?.318:tt?.261:.211,P=v?.34:tt?.289:.236,E=N([[.908,.153,.144,.004,Sl,.36*F],[1.117,.162,.181,.009,lt,.36*F,.014],[1.301,.171,.185,.03,qt(lt,.61),.351*F,.006],[1.363,.198,.242,.051,lt,.354*F,.021,.021],[1.436,.181,.202,.065,qt(lt,.76),.351*F,.013,-.013],[1.53,vt*.95,P,.057,lt,.35*F,.019],[1.637,vt,P,.07,qt(lt,1.2),.35*F,.018,.022],[1.812,vt,P,.055,lt,.35*F,.009],[2.096,vt+.027,P+.051,.027,qt(lt,1.17),.354*F,.013],[2.356,vt+.046,P+.068,-.009,lt,.35*F,.017],[2.71,tt?.316:.282,tt?.339:.295,-.012,qt(lt,.78),.334*F,.021],[2.917,.264,.307,-.012,qt(lt,.62),.299*F,.013],[3.055,.23,.283,-.011,lt,.293*F,.007],[3.184,.234,.296,-.009,lt,.265*F],[3.259,.13,.179,0,null,.225*F]],x,7,tt);if(v&&A)for(let k=0;k<4;k++){let ot=F*(.43+k*.591);B((Z,mt)=>E(ot+F*(.047*mt+.052*Z),1.56+Z*1.18,.011),7,qt(R,.64))}C(s?"suede":"cloth",ut);let H=s?.093:-.899,st=s?2.47:y?1.946:v?2.26:p?2.43:c?2.22:2.74,gt=(k,ot,Z=0)=>{let mt=En(H+(s?.39:.11)*ot**2,3.988-.147*ot,k),At=En(3.291,st+.109*Fe(3.63*k+.64*F)-(s?.438:.098)*k,ot),Ct=E(F*mt,At,.067+Z+.036*is(1,Tr(0,(At-2.45)/.25))),Xt=is(1,Tr(0,(At-3.136)/.155)),re=F*(.005+(.624-.094*Xt)*ue(k*en)),Ee=(.421-.089*Xt)*Fe(k*en),te=Tr(0,is(1,(At-2.825)*2.22)),fn=is(1,Ho(.5-k)*2)**3,yn=te+(1-te)*fn*Tr(0,is(1,(At-2.641)*3.01));return[En(Ct[0],re,yn),At,En(Ct[2],Ee+Math.sign(Ee)*Z,yn)]},_t=s?19:f?9:14,It=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let k=0;k<_t;k++)for(let ot=1;ot<It.length;ot++){let Z=(At,Ct)=>gt((k+At)/_t,It[ot-1+Ct]),mt=s?k===0||ot===7?he:ot===8?n:Ri:p&&k<_t*.36?ot===7?O:w:ot===7?R:ot===8?S:O;i.quad(Z(0,0),Z(0,1),Z(1,1),Z(1,0),[qt(mt,.78),mt,mt,qt(mt,.809)])}if(v&&A)for(let k=0;k<4;k++){let ot=.086+.097*k,Z=.59-.207*ue(k*1.955);it((mt,At)=>gt(ot+mt*.062,Z-At*.113,.027),k===0?1.06:.72,w)}if(s)for(let k=0;k<6;k++){let ot=(2+k*2)/_t;i.tri(gt(ot-.04,.854,.028),gt(ot,.681,.028),gt(ot+.04,.854,.028),k%2?n:he)}C("leather",ut);let bt=s?"#6a3026":d?"#402635":g?"#3c2530":"#63372c",Et=s?Js:g?qt(w,.69):R,Nt=F*.36,St=N([[.005,.162,.318,.134,Sl,Nt+F*.011],[.051,.177,.343,.143,Sl,Nt+F*.012],[.088,.179,.349,.15,qt(bt,1.35),Nt+F*.011],[.117,.175,.345,.146,bt,Nt+F*.011],[.173,.17,.332,.138,bt,Nt+F*.017],[.225,.161,.28,.097,bt,Nt+F*.013],[.252,.16,.241,.062,qt(bt,.81),Nt+F*.006],[.339,.151,.181,.002,bt,Nt,.007,.015],[.411,.176,.194,.006,qt(bt,.68),Nt,.016,.018],[.487,.154,.166,-.013,bt,Nt,.008,.008],[.622,.16,.162,-.026,bt,Nt],[.907,.199,.207,-.021,bt,Nt],[1.08,.212,.219,-.009,qt(bt,.82),Nt],[1.182,.218,.228,.007,bt,Nt],[1.239,.148,.157,.019,null,Nt]],x,5);if(s||c||v){let k=N([[1.041,.213,.225,-.008,Gn,Nt,.003,.044],[1.076,.243,.259,-.014,he,Nt,.002,.043],[1.107,.247,.26,-.013,bt,Nt,.004,.046],[1.25,.232,.249,.009,Js,Nt,.004,.042],[1.282,.223,.232,.022,Gn,Nt,.004,.038],[1.28,.148,.147,.018,null,Nt]],x,5);B((ot,Z)=>k(Ae*ot,1.184+.026*Z,.009),x,Js)}if(p||s||d||_)for(let k of[-1,1])B((ot,Z)=>St(Ae*ot*2,.53+ot*.49+.052*Z+k*.072*ue(4*en*ot),k<0?.012:.024),x*2,Et);s&&(C("metal",ut),V(St(F*1.29,.413,.016),.026,.067,.065,he),V(St(F*1.29,.413,.041),.018,.035,.036,Ri),J((k,ot)=>St(F*(1.52+k/.185),.885+ot,.038),.093)),C("cloth",nt);let Pt=s?w:g?O:S,at=v?.296:p?.188:.213,rt=N(p?[[3.798,.176,.176,-.052,m,F*.966],[3.94,.175,.18,-.053,m,F*.942],[4.029,.18,.188,-.042,qt(m,.75),F*.93],[4.067,.191,.196,-.041,S,F*.918,.003],[4.085,.23,.213,-.039,qt(w,.86),F*.918,.007,.012],[4.14,.235,.222,-.039,w,F*.912,.012,.022],[4.204,.218,.214,-.039,qt(R,.81),F*.902,.009,.013],[4.239,.222,.219,-.037,R,F*.891,.011,-.006],[4.275,.216,.214,-.03,qt(O,.71),F*.884,.008],[4.372,.225,.229,-.024,O,F*.857,.012],[4.571,.222,.221,-.021,O,F*.817,.009],[4.709,.237,.253,-.017,O,F*.766,.008],[4.804,.202,.21,-.017,O,F*.71,.007],[4.864,.112,.149,-.019,O,F*.652],[4.895,0,0,-.014,null,F*.611]]:[[3.798,.176,.176,-.052,S,F*.966],[3.83,.192,.194,-.061,S,F*.956],[3.886,at,.211,-.071,g?R:S,F*.95,.012,.035],[3.955,at+.015,.231,-.068,qt(Pt,.66),F*.943,.021,.049],[4.036,at+.062,.261,-.057,Pt,F*.934,.026,.058],[4.122,at+.028,.243,-.05,qt(Pt,.87),F*.909,.022,.061],[4.269,at+.049,.247,-.041,Pt,F*.881,.02,.027],[4.499,.261,.253,-.028,Pt,F*.832,.018,.013],[4.683,.271,.274,-.019,qt(Pt,.86),F*.782,.011],[4.812,.222,.202,-.019,Pt,F*.755,.006],[4.89,.135,.12,-.019,Pt,F*.649],[4.91,0,0,-.019,null,F*.583]],x,6);if(!p)for(let k of[4.535,4.606])B((ot,Z)=>rt(Ae*ot,k+.047*Z+.053*ue(Ae*ot*F),.009),x,s?he:R);if(s||d){C("leather",nt);let k=s?Ri:"#344362",ot=N([[4.521,.265,.256,-.016,k,F*.835,.001,.023],[4.618,.326,.316,-.018,he,F*.805,.002,.031],[4.652,.342,.329,-.019,k,F*.803,.003,.042],[4.744,.332,.298,-.023,n,F*.783,.003,.052],[4.834,.307,.262,-.031,k,F*.726,.002,.043],[4.936,.217,.151,-.023,k,F*.623,.001,.035],[4.963,.023,.043,-.004,null,F*.547]],x,3);C("metal",nt),B((Z,mt)=>ot(Z*Ae,4.775+.029*mt,.011),x,he);for(let Z=0;Z<9;Z++){let mt=F*(.152+.355*Z);B((Ct,Xt)=>{let re=mt+F*(.3*Xt+.028*ue(Ct*8)),Ee=.324+(Z%2?.026:.044)*ue(en*Ct*.8);return[F*(.8+.032*Ct)+ue(re)*Ee,4.652-Ct*(.082+.155*ue(Z*.366))-.046*ue(en*Xt)*Ct,-.019+Ee*Fe(re)]},3,Z%2?he:Zs)}}if(v&&A){C("silk",nt);for(let k=0;k<4;k++)it((ot,Z)=>rt(F*(.146+.395*k+ot*.295),4.251+.096*Fe(k*1.83)+Z*.079,.028),k===1?1.23:.79,w)}let Mt=p||_?m:s?n:S;C(p||_?"skin":s?"leather":"cloth",nt);let Lt=N([[2.991,.111,.136,.124,S,F*1.039],[3.051,.129,.149,.119,s?he:R,F*1.035],[3.112,.129,.147,.106,Mt,F*1.034],[3.346,.141,.16,.069,Mt,F*1.018],[3.56,.173,.184,.003,qt(Mt,.88),F*.997],[3.642,.181,.191,-.027,qt(Mt,.93),F*.982],[3.71,.171,.183,-.04,qt(Mt,.97),F*.972],[3.798,.176,.176,-.052,null,F*.966]],x);if((s||c)&&(C("metal",nt),B((k,ot)=>Lt(Ae*k,3.597+.067*ot,.01),x,he),B((k,ot)=>Lt(Ae*k,3.523+.023*ot,.01),x,he),B((k,ot)=>Lt(F*(.96+.135*ot),3.117+.481*k,.012),6,he),s))for(let k=0;k<3;k++)V(Lt(F*1.55,3.223+k*.113,.006),.022,.039,.039,Zs,6,3);let Dt=s||d,Ot=Dt?Gn:m;C(Dt?"leather":"skin",Y),N([[2.704,.071,.127,.16,Ot,F*1.035],[2.779,.096,.17,.158,Ot,F*1.055],[2.904,.099,.167,.147,Ot,F*1.055],[2.999,.1,.133,.13,Ot,F*1.041],[3.073,.099,.123,.121,null,F*1.035]],s?10:7),s&&V([F*1.138,2.869,.134],.022,.066,.073,he,8,3),d||C("skin",Y);for(let k=0;k<4;k++){let ot=.274-.079*k,Z=2.473+.029*Ho(k-1)+.023*(k===3),mt=d?Gn:m;N([[Z,.007,.008,ot+.014,mt,F*.928],[Z+.031,.029,.03,ot+.014,mt,F*.946],[Z+.101,.032,.034,ot+.014,qt(mt,.87),F*1.009],[2.717,.04,.04,ot,Dt?Gn:mt,F*1.048],[2.812,.037,.038,ot-.005,null,F*1.049]],s?7:5)}N([[2.636,.01,.012,.309,Ot,F*.922],[2.729,.045,.043,.322,Ot,F*.935],[2.824,.057,.051,.302,Ot,F*.973],[2.936,.051,.065,.231,null,F*1.033]],s?8:6)}}var{sin:Cr,cos:Ks,PI:Go,exp:Lg,abs:wl,min:z_,max:Dg,sqrt:k_}=Math;function Ii(i,t,e){return new Rt(i).lerp(new Rt(t),e)}function Ug(i){let{hero:t,skin:e,hair:n,female:s,elder:r,youth:o,iris:a,seed:l}=i,h=s&&!t&&(i.job==="trader"||l%3===0),m=document.createElement("canvas"),f=t?768:i.plain?160:320;m.width=f,m.height=f*2;let c=m.getContext("2d"),p=(w,O,S)=>"#"+Ii(w,O,S).getHexString(),_=p(e,"#280f20",.72),g=p(e,"#b32239",s?.64:.38),d=p(n,"#210f1e",r?.58:.68),u=(w,O)=>"#"+new Rt(w).multiplyScalar(O).getHexString(),v=(w,O)=>{c.fillStyle=w,c.fill(new Path2D(O))};function y(w,O,S,b,L,D=1){c.save(),c.translate(O,S),c.scale(b,L);let x=c.createRadialGradient(0,0,0,0,0,1);x.addColorStop(0,w),x.addColorStop(1,w+"00"),c.globalAlpha=D,c.fillStyle=x,c.fillRect(-1,-1,2,2),c.restore()}let M=(w,O,...S)=>{let b=c.createLinearGradient(0,w,0,O);return S.forEach((L,D)=>b.addColorStop(D/(S.length-1),L)),b};function T(w,O,S,b,L){c.beginPath(),c.ellipse(O,S,b,L,0,0,Go*2),c.fillStyle=w,c.fill()}for(let w=0;w<2;w++){c.setTransform(f/1e3,0,0,f/1080,f/2,w*f),c.fillStyle=M(220,1055,u(e,.58),e,e,u(e,.79)),c.fillRect(-500,0,1e3,1080),y(u(e,1.35),0,665,370,440,.69),y(u(e,.66),0,883,186,85,.39);for(let S of[-1,1]){if(c.save(),c.scale(S,1),y("#d0353b",220,682,160,98,h?.39:s?.3:.2),h&&S>0&&T("#623038",249,655,5,5),y("#ffd59a",185,627,112,37,.16),y("#ffbe95",226,640,71,12,.27),t||!h&&l%4===0)for(let L=0;L<19;L++){let D=92+194*wl(Cr(712*L+S*18)),x=655+38*Ks(69*L+S*19)+11*Cr(L*4);T(_+"8a",D,x,1.8+L%3,2.5+L%2)}y("#672036",155,514,182,132,.34),y(_,160,527,113,74,.49),y("#fdb078",175,593,115,25,.44),c.translate((h?175:163)+(l%4-2)*3,558+(r?5:h?19:0)),c.scale(o?1.07:h?1.03:s?1:.91,r?.69:h?.745:o?1.16:s?1.04:.83),c.rotate((t?-.023:h?-.115:(l%7-3)*.033)+(r?.09:0));let b="#291525";if(w)v(b,"M-92 17 Q-15 44 97 2 L116 -5 Q54 55 -92 17"),v(_,"M-76 -5 Q-30 13 56 -7 Q0 18 -76 -5");else{let L="M-93 13 C-57 -64 42 -66 99 -23 C79 36 -8 64 -93 13";c.save(),c.clip(new Path2D(L)),c.fillStyle=M(-44,29,"#9c6c75","#f6e1d3","#fff7da"),c.fillRect(-130,-80,260,160),c.translate(-4,t?-1:h?2:6),T("#211325",0,0,49,53);let D=t?"#177780":a;T(M(-43,46,"#171023","#201629",D,p(D,"#ffdd69",.6)),0,0,43,48);for(let x=0;x<15;x++){let A=.32+x*.17;T("#ffe8a049",35*Ks(A),39*Cr(A),1.6,3)}T("#180f22",0,-4,26,32),y("#fcffe7",-13*S,-15,21,19,.55),T("#fff8e5",-15*S,-15,h?6:9,h?6:9),T("#fff3d4",23*S,17,4,4),c.restore(),v(b,s?"M-96 17 C-57 -74 30 -63 89 -37 Q102 -32 117 -44 L106 -24 L119 -30 L84 -1 L96 -21 C42 -55 -51 -57 -96 17":"M-96 17 C-56 -72 26 -68 110 -35 L87 -7 L95 -22 Q-19 -78 -96 17"),v("#532034","M-52 32 Q38 61 93 -13 Q48 60 -52 32"),v(_+"b5","M-81 -24 Q-31 -86 55 -66 Q-27 -81 -81 -24")}c.restore(),c.save(),c.scale(S,1),c.translate(171,444+(S>0&&t?-14:0)+7*Cr(l+3*S)),c.rotate(h?.18:t?.036:r?.12:.055*Ks(l)),c.scale(h?.842:.99,h?.74:s?.89:1.53),v(d,"M-110 -2 Q-102 -12 -94 -13 C-23 -34 35 -46 113 9 C29 -25 2 -8 -87 6 L-99 3 L-106 5Z"),r&&(v(_+"aa","M84 141 Q119 132 129 112 Q119 139 84 141"),v(_+"99","M-89 168 Q-29 191 6 172 Q-24 196 -89 168")),c.restore()}if(y("#c3342d",0,709,86,49,.35),y("#ffebbe",-8,696,28,15,.63),v(_+"cf","M-49 723 Q-37 715 -15 733 Q-43 728 -49 723 M14 733 Q46 713 49 725 L35 723 Z"),y("#712234",0,749,43,21,.22),c.save(),c.translate(1,838+l%3*5),c.scale(s?.96:1.13,1),c.rotate(t?-.061:l%2?.038:-.022),h&&(c.rotate(-.064),c.scale(.91,1.21)),t||!h&&l%3===1?(v(g,"M-129 -26 Q-79 -15 -8 -13 Q33 -22 121 -28 Q-8 79 -129 -26"),v("#60172a","M-132 -31 Q-63 -3 127 -31 Q4 46 -132 -31"),v("#fff4dc","M-94 -16 Q-39 -4 91 -20 Q4 24 -94 -16")):(v(g,"M-105 -12 Q-31 -19 -2 -13 Q27 -22 110 -18 Q17 6 -105 -12"),v(g,"M-84 0 Q0 48 79 -6 Q6 15 -84 0"),v("#622131","M-112 -18 Q-53 8 0 -1 Q21 4 117 -23 Q26 24 -112 -18")),y("#ffdeab",6,21,43,7,.53),y(_,-114,-20,14,15,.46),y(_,112,-24,14,15,.45),c.restore(),!s&&!o&&(r||i.job==="gardener"||l%3===2)){let S=p(n,"#2a1320",.46);if(v(S+"bb","M-420 534 Q-333 609 -302 709 Q-250 824 -164 843 Q-116 865 -75 916 L-29 927 L-24 909 L25 910 L36 925 Q151 882 166 840 Q301 760 314 669 L434 491 L480 1080 L-500 1080Z"),r||l%2||i.job==="gardener")for(let b of[-1,1])c.save(),c.scale(b,1),v(S,"M2 791 Q79 759 169 862 Q100 817 39 815 Q23 811 2 791"),c.restore()}}let R=new zs(m);return R.colorSpace=ke,R.anisotropy=4,R}function Ou(i,t){let{female:e,hero:n,skin:s,elder:r,seed:o}=t,a=!n&&e&&(t.job==="trader"||o%3===0),l=(a?1.025:e?.976:1.052)*(1+.013*(o%5-2)),h=a?.043:e?0:r?.053:.044,m=[[4,.016,.046,-.09],[35,.19,.164,-.219],[103,.302,.27,-.365],[193,.378,.365,-.454],[329,.414,.41,-.483],[453,.407,.42,-.483],[511,.403,.414,-.474],[554,.397,.408,-.46],[601,.39,.408,-.444],[648,.383,.415,-.417],[680,.376,.415,-.382],[705,.37,.413,-.359],[720,.365,.412,-.342],[742,.355,.409,-.303],[768,.349,.406,-.263],[804,.335,.404,-.218],[842,.31+h*.3,.399,-.183],[891,.276+h*.5,.387,-.111],[938,.226+h*.81,.369,-.042],[984,.164+h,.352,.062],[1023,.082+h,.32,.16],[1041,.002,.253,.25]];i.part("face","head");let f=n?72:t.plain?26:40,c=([p,_,g,d],u)=>{let v=2*Go*(u/f-.5),y=Math.sign(v)*Go*(wl(v)/Go)**1.34,M=l*_*Cr(y),T=6.28-.001*p+(a?265e-6*Dg(0,p-854):0),R=(O,S,b,L)=>Lg(-(((wl(M)-O)/b)**2+((p-S)/L)**2)),w=(g+d)*.5+(g-d)*.5*Ks(y);return Ks(y)>0&&(w+=(a?.04:.02)*R(.205,647,.121,87)-.014*R(.161,551,.09,63)+.012*R(.127,468,.116,50)+.018*R(0,832,.117,55),w+=(a?.049:e?.064:.078)*R(0,696,.061,54)+.047*R(0,604,.043,126)+.018*R(.047,713,.021,25),w-=.008*R(0,903,.088,23)),[M,T,w,.5+(Ks(y)>0?M:M<0?-.472:.472),1-p/1080]};for(let p=1;p<m.length;p++)for(let _=0;_<f;_++){let g=(d,u)=>c(m[d],u);i.quad(g(p-1,_),g(p,_),g(p,_+1),g(p-1,_+1),"#ffffff")}return Ug(t)}var{PI:He,sin:Ht,cos:jt,abs:Wo,sqrt:W_,max:Bu,min:X_,pow:Xo}=Math,pe=2*He,ri="#d88937",Pi="#ffe09a";var ss="#ae1636",Al="#152547",El="#0c8289";function Dn(i,t){return new Rt(i).multiplyScalar(t)}function zu(i,t,e,n,s){let r=1-s;return i.map((o,a)=>r**3*o+3*r*r*s*t[a]+3*r*s*s*e[a]+s**3*n[a])}function ku(i,t){let{hero:e,skin:n,hair:s,female:r,elder:o,seed:a,rugged:l,job:h,east:m}=t,f=["plume","grove","gem","moss","reef"].includes(t.kind),c=!e&&r&&(h==="trader"||a%3===0),p=(c?1.025:r?.976:1.052)*(1+.013*(a%5-2)),_=Ii(s,"#190f22",.31),g=Ii(s,o?"#fff4e0":"#f09a63",e?.16:.083),d=!f&&(h==="gardener"||h==="sailor"&&m),u=!d&&!f&&r&&!e&&(m||a%2===1),v=e||a%2?1:-1,y=x=>i.part(x,"head");function M(x,A,C,N){let V;for(let B=0;B<=A;B++){let J=B/A,it=[];for(let W=0;W<=x;W++){let dt=W/x;if(it.push([C(dt,J),N(dt,J)]),V&&W){let yt=[V[W-1],V[W],it[W],it[W-1]];i.quad(...yt.map(X=>X[0]),yt.map(X=>X[1]))}}V=it}}let T=(x,A,C,N,V,B,J,it=12,W=7)=>M(it,W,(dt,yt)=>[x+N*Ht(He*yt)*Ht(pe*dt),A-V*jt(He*yt),C+B*Ht(He*yt)*jt(pe*dt)],(dt,yt)=>Dn(J,.55+.65*yt));function R(x,A,C,N=10,V=5){let B,J;for(let it=0;it<=N;it++){let W=it/N,dt=new q(...x(W)),yt=typeof A=="function"?A(W):A,X=new q(...x(W+1e-4)).sub(new q(...x(W-1e-4))).normalize();J||(J=Wo(X.y)<.93?new q(0,1,0):new q(1,0,0));let ct=X.clone().cross(J).normalize();J=ct.clone().cross(X).normalize();let z=Array.from({length:V},(G,Q)=>dt.clone().addScaledVector(ct,yt*jt(Q*pe/V)).addScaledVector(J,yt*Ht(Q*pe/V)).toArray());if(B)for(let G=0;G<V;G++){let Q=(G+1)%V;i.quad(B[G],z[G],z[Q],B[Q],C)}B=z}}function w(x,A,C,N,V,B,J=_,it=.54,W=0){let dt=z=>zu(x,A,C,N,z),yt=e?10:6,X=e?12:t.plain?5:7,ct=[];for(let z=0;z<=X;z++){let G=z/X,Q=new q(...dt(G+1e-4)).sub(new q(...dt(G-1e-4))).normalize(),et=new q(...B).cross(Q).normalize().applyAxisAngle(Q,W*(G-.3)),pt=Q.clone().cross(et).normalize(),xt=V*(.71+.33*Ht(He*G))*Xo(1-G**2,.87);ct.push([new q(...dt(G)),et,pt,xt])}M(yt,X,(z,G)=>{let[Q,et,pt,xt]=ct[Math.round(G*X)];return Q.clone().addScaledVector(et,xt*Ht(pe*z)).addScaledVector(pt,xt*it*jt(pe*z)).toArray()},(z,G)=>{let Q=Bu(0,jt(pe*(z-.033))),et=Xo(Bu(0,jt((G-.414-.095*Ht(pe*z))*7)),12);return Dn(Ii(J,g,Q*(.088+.44*et+.17*Xo(Ht(3*He*z),6))),(.72+.46*Q)*(.66+.4*Ht(G*He)))})}for(let x of[-1,1]){y("skin");let A=x*.392*p;if(T(A,5.61,.012,.077,.126,.091,n,9,6),T(A+x*.036,5.614,.058,.037,.087,.053,Ii(n,"#9c3938",.41),8,5),e||r||h==="sailor"){y("metal");let C=A+x*.048;T(C,5.518,.076,.037,.039,.043,Pi,8,4),R(N=>[C+.053*jt(N*pe),5.445+.082*Ht(N*pe),.085+.025*jt(N*pe)],.01,ri,12,4),T(C,5.345,.082,.032,.058,.032,e?El:ss,7,4)}}y("hair"),M(e?40:24,10,(x,A)=>{let C=x*pe,N=jt(C),V=1.77-.79*N+.14*Ht(3*C),B=.015+A*V;return[.477*p*Ht(C)*Ht(B),5.756+.581*jt(B),-.044+.55*jt(C)*Ht(B)]},(x,A)=>Dn(_,.7+.46*Ht(A*He)+.15*Ht(28*pe*x+4*A)));let S=e||r&&!u&&!d&&!f,b=e?17:t.plain?7:11;for(let x=0;x<b;x++){let A=1.266+(pe-2.532)*x/(b-1),C=Ht(A),N=jt(A),V=Ht(4.24*x+a),B=S?.46+.113*V+.055*jt(A*3):u?.033:r?.094:-.176+.076*V,J=[.269*C,6.127,.263*N-.056],it=(r?.533:.48)*p;w(J,[it*C,5.765,.61*N-.036],[it*C+.042*V,5.47-B*.63,.556*N-.113],[(.371+B*.24*V)*C+.19*V*B,5.442-B,.53*N-.14-.216*B+.053*V],(e?.135:.154)*p,[C,0,N],x%4===1?s:_,.61,.41*V)}for(let x of[-1,1]){let A=S?.173+x*.093:r?.12:0;w([x*.293,6.117,.209],[x*.47,5.91,.225],[x*.344,5.63,.238],[x*(.342+.034*v),5.567-A,.298],r?.096:.074,[x*.75,0,.68],s,.59,x*.59),r&&w([x*.398,5.937,.209],[x*.451,5.767,.143],[x*.394,5.59,.168],[x*.493,5.51-A,.265],.037,[x*.8,0,.6],_,.58,x*.7)}if(e){for(let x of[-1,1])for(let A=0;A<5;A++){let C=x*(.365+.014*A),N=.056-.083*A;w([C,5.983,N],[C+x*.101,5.718,N-.031],[C+x*.025,5.263,N-.032],[C+x*(.13+.051*A),5.195+.053*Ht(A*2.51),N-.171],.067,[x,.06,.46],A===2?g:s,.67,x*.964)}for(let x=0;x<8;x++){y(x===6?"metal":"hair");let A=5.741-x*.082,C=-.41-.028*Ht(x*.8);T(C,A,.247,.043,.065,.043,x===6?Pi:x%2?_:s,8,5)}y("metal"),T(-.394,5.084,.254,.035,.083,.031,El,9,5),y("hair")}let L=x=>[x[0]*v,x[1],x[2]];function D(x,A,C,N,V,B=_){w(...[x,A,C,N].map(L),V,[0,.18,1],B,.52,-.33*v)}if(c)for(let x=-5;x<=5;x++){let A=x*.207,C=Ht(A),N=jt(A),V=Ht(x*1.63);x===-3||x===2||w([.126*C,6.232,.127*N],[.43*C-.065,6.183,.522*N],[.482*C+.023,5.992,.48*N],[.449*C-.041,5.927-.09*C*C+.045*V,.435*N],x===3||x===-2?.135:.098,[C,.119,N],x%3?_:s,.618,.267*V)}else{let x=e?.005:d?.03:0;D([.136,6.18,.219],[.086,6.035,.482],[-.228,6.09,.55],[-.377,5.72+x,.259],.136,s),D([.11,6.153,.26],[.164,5.945,.484],[-.063,5.952,.524],[-.292,5.85+x,.336],.098),D([.172,6.137,.247],[.123,5.966,.427],[.31,5.992,.403],[.407,5.783+x,.18],.121,s),d||(D([.098,6.205,.126],[-.031,6.186,.423],[-.356,6.135,.421],[-.464,5.76,.085],.13),D([.084,6.146,.28],[.19,6.032,.477],[.155,5.975,.473],[.053,5.855,.434],.046,s))}if(u){T(-.044,6.348,-.309,.301,.286,.292,_,18,10);for(let x=0;x<7;x++){let A=x*pe/7,C=Ht(A),N=jt(A);w([0,6.19,-.32],[.45*C,6.26,.45*N-.32],[.383*C,6.688,.383*N-.32],[0,6.592,-.29],.159,[C,0,N],x%2?s:_,.53,1.35)}y("silk"),T(-.006,6.204,-.314,.351,.086,.355,ss,18,6),y("metal"),R(x=>[-.61+x*1.16,6.37-x*.244,-.29],.018,ri,2);for(let x=0;x<3;x++){let A=-.445+x*.06,C=6.143;R(N=>[A,C-N*(.284+.1*Ht(x*4)),.101],.006,Pi,2,4),T(A,C-.29-.1*Ht(x*4),.101,.023,.048,.023,ri,6,4)}for(let x=0;x<3;x++){let A=-.355-.126*x,C=6.084+.142*x,N=.156-.123*x;y("silk");for(let V=0;V<5;V++){let B=V*pe/5+x;T(A+.074*jt(B),C+.084*Ht(B),N,.069,.071,.042,x===1?"#ffcfb8":"#e13745",7,4)}y("metal"),T(A,C,N+.039,.046,.044,.045,Pi,8,4)}}if(!r&&!t.youth&&(o||h==="gardener"||a%3===2)){y("hair");let x=Ii(s,"#361926",.62);for(let A=-4;A<=4;A++){let C=A*.21,N=Ht(C),V=jt(C);w([.295*N,5.39,.355*V],[.31*N,5.34,.383*V],[.195*N,5.24,.347*V],[.21*N,5.181+.111*N*N+.012*jt(A*2),.218*V],.061,[N,0,V],x,.59,.21*A)}for(let A of[-1,1])w([A*.012,5.491,.407],[A*.051,5.505,.449],[A*.131,5.468,.413],[A*.165,5.427,.379],.034,[0,0,1],x,.56,.119*A)}if(d){y("suede");let x=(A,C)=>{let N=pe*A,V=.012+.96*C;return[V*Ht(N),6.646-.68*C+.081*jt(N)*C+.012*jt(N*11)*C,V*jt(N)]};M(44,9,x,(A,C)=>Dn(C<.16?ri:"#e6b358",.891+.135*Ht(18*He*A)+.21*jt(9*He*C)));for(let[A,C,N]of[[1,"#74351f",.023],[.953,"#ffe096",.012],[.57,"#843028",.036],[.52,ss,.024]])R(V=>x(V,A),N,C,38,5)}if(!e&&!f&&!d&&!u&&(t.draped||l||h==="watch"||h==="sailor")){y("silk");let x=h==="watch"?Al:l?"#803941":h==="sailor"?ss:"#c3965c";M(24,9,(A,C)=>{let N=pe*A,V=.513+.049*Ht(C*He)+.018*jt(22*C+N*2)-.479*C**5;return[Ht(N)*V,5.946+.524*C+.046*Ht(N*2)*(1-C),jt(N)*V*1.094-.036]},(A,C)=>Dn(x,.765+.375*Ht(22*pe*A/12+22*C)+.26*C)),y("metal"),T(0,6.031,.516,.094,.102,.036,ri,9,5),T(0,6.034,.543,.056,.076,.021,h==="watch"?ss:El,8,4)}e&&!t.marine&&Ng(i,y,M,R,T)}function Ng(i,t,e,n,s){let r=(m,f,c)=>[m,f-.104*m+.036*c,c],o=(m,f)=>{let c=pe*m,p=.546+.029*Ht(f*He)-.074*f-.442*f**11;return r(p*Ht(c),6.008+.535*f,p*1.082*jt(c)-.046)};t("suede"),e(54,11,o,(m,f)=>Dn(Al,.57+.63*f+.135*Ht(6*pe*m))),t("silk"),e(54,5,(m,f)=>{let c=m*pe,p=.558+.027*Ht(f*He);return r(p*Ht(c),5.983+.216*f+.02*Ht(c*3+2*f),1.109*p*jt(c)-.038)},(m,f)=>Dn(ss,.55+.39*f+.24*Ht(10*f+Ht(m*pe*3))));let a=(m,f,c=0)=>{let p=m*pe,_=.5+.5*jt(3*p),g=jt(p),d=(1-_)**1.22,u=.23+.54*d,v=.135+.375*d,y=.507+u*Ht(f*1.72)+.091*Ht(He*f),M=.541+v*Ht(f*1.76)+.088*Ht(He*f),T=.48+.201*g+.07*Ht(3*p);return r((y+c)*Ht(p),6.036-.164*Ht(f*He)+f*f*(_*T-.044)+c*.4,(M+c)*g-.048)};t("leather"),e(84,10,a,(m,f)=>Dn(f<.24?"#481e2d":Al,.58+.54*f+.24*jt(3*pe*m))),t("metal");for(let[m,f,c]of[[1,.029,Pi],[.945,.012,ri],[.91,.008,ri]])n(p=>a(p,m,.009),f,c,100,6);for(let m=0;m<68;m++){let f=m/68;if(jt(pe*3*f)<-.45||Wo(Ht(pe*f))<.19)continue;let c=a(f,.864,.012);s(...c,.012,.016,.012,Pi,5,3)}function l(m,f,c,p){t("metal"),s(m,f,c,.203*p,.212*p,.058*p,ri,22,8),s(m,f,c+.016*p,.187*p,.193*p,.056*p,"#0b4656",22,8);for(let _=0;_<8;_++){let g=_*He/4-.086,d=_%2?.131:.239,u=[m+p*d*Ht(g),f+p*d*jt(g),c+.083*p],v=[m,f,c+.124*p];for(let y of[-1,1]){let M=g+y*.671;i.tri(u,v,[m+p*.063*Ht(M),f+p*.063*jt(M),c+.078*p],y>0?Pi:ri)}}s(m,f,c+.132*p,.049*p,.049*p,.031*p,ss,10,7)}l(0,6.343,.67,.936);function h(m,f,c,p,_,g,d,u){let v=M=>zu(m,f,c,p,M),y=(M,T)=>{let[R,w,O]=v(M),S=_*(.025+Wo(Ht(He*M))**.62)*T;return[R+S*jt(u),w+S*Ht(u)+.04*T*T,O-.062*T*T+.027*Ht(8*M)]};t("silk");for(let M of[-1,1])for(let T=0;T<31;T++){let R=T/31,w=(T+1)/31,O=.998-.54*Xo(Wo(jt(T*2.1+M)),9),S=(L,D)=>y(L*(1-.106*D),M*D),b=Ii(g,d,R**1.3);i.quad(S(R,0),S(w,0),S(w,1),S(R,O),[Dn(b,1.25),b,Dn(b,.74),Dn(b,T%3?.89:.58)])}t("metal"),n(M=>{let T=y(M,0);return T[2]+=.01,T},M=>.018*(1-M)+.002,Pi,24,5)}h([-.66,6.233,.245],[-.825,6.846,.28],[-1.125,6.98,.36],[-1.631,6.802,.064],.116,"#7b1343","#f64b3e",-.65),h([-.663,6.187,.238],[-.578,7.09,.081],[-1.02,7.43,.164],[-1.566,7.08,-.09],.188,"#074564","#3cdccc",-.86),l(-.66,6.248,.348,.63)}var{PI:Fg,sin:nn,cos:oi,abs:Zo,max:Tl,min:Xu,acos:Vu,atan2:Jo,hypot:Rr,floor:Og}=Math,Bg=Fg*2,Li=i=>Tl(0,Xu(1,i));function sn(i,t,e){let n=Li((e-i)/(t-i));return n*n*(3-2*n)}var qu=.754,Hu=qu*(3.08-.296),Yu=1.341,Zu=(i,t,e,n)=>t==="stride"?i+(n?Hu*Li((i-.296)/2.784):Hu):t==="reach"&&e?i-Yu*Li((4.52-i)/1.47):i;function zg(i,t){if(t!=="reach"&&t!=="stride")return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let o=e.getY(r),a=s[r],l=a.startsWith("arm")||a.startsWith("hand"),h=a.startsWith("leg");e.setY(r,Zu(o,t,l,h));let m=t==="stride"&&h&&o>.296&&o<3.08?1+qu:t==="reach"&&l&&o>3.05&&o<4.52?1+Yu/1.47:1;if(m!==1){let f=n.getX(r),c=n.getY(r)/m,p=n.getZ(r),_=1/(Rr(f,c,p)||1);n.setXYZ(r,f*_,c*_,p*_)}}}function kg(i,t){let e={},n=[];function s(h,m,f,c,p){let _=e[h]=new Qi;_.name=h;let g=h.startsWith("forearm")||h.startsWith("hand"),d=h.startsWith("shin")||h.startsWith("foot");return _.userData.anchor=new q(f,Zu(c,t,g,d),p),_.position.copy(_.userData.anchor),m&&_.position.sub(m.userData.anchor),(m||i).add(_),_.userData.index=n.length,n.push(_),_}let r=s("hips",null,0,3.08,0),o=s("chest",r,0,3.48,0);s("head",o,0,5.21,0);let a=s("scarf",o,-.36,4.99,-.28);s("tip",a,-.95,4.62,-1.27);for(let h of[-1,1]){let m=h<0?"-":"+",f=s("thigh"+m,r,h*.335,3.08,0),c=s("shin"+m,f,h*.35,1.668,.07);s("foot"+m,c,h*.36,.296,0);let p=s("upper"+m,o,h*.755,4.765,0),_=s("forearm"+m,p,h*.951,3.853,-.06);s("hand"+m,_,h*1.035,3.05,.122)}i.updateMatrixWorld(!0);let l=new Bs(n);return i.bind(l),i.geometry.addEventListener("dispose",()=>l.dispose()),e}function Vg(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,o=new Uint16Array(4*r),a=new Float32Array(4*r),l=0;function h(m,f,c){o[l]=t[m].userData.index,a[l++]=1-c,c>0&&(o[l]=t[f].userData.index,a[l++]=c)}for(let m=0;m<r;m++){l=m*4;let f=s.getX(m),c=s.getY(m),p=s.getZ(m),_=f<0?"-":"+",g=n[m]||(c>5.19?"head":Zo(f)>.761&&c>2.43?"arm"+_:c<2.96?"leg"+_:"torso");switch(g){case"head":case"eyes":h("head",null,0);break;case"neck":h("chest","head",sn(4.96,5.39,c));break;case"torso":h("hips","chest",sn(3.19,4.01,c));break;case"scarf":p>-.93?h("chest","scarf",sn(-.29,-.93,p)):h("scarf","tip",sn(-.95,-1.97,p));break;case"arm-":case"arm+":{let d=g[3];if(c>4.35){let u=sn(.492,.81,Zo(f))*sn(5.1,4.58,c);h("chest","upper"+d,Tl(u,sn(4.78,4.4,c)))}else c>3.45?h("upper"+d,"forearm"+d,sn(4.12,3.59,c)):h("forearm"+d,"hand"+d,sn(3.19,2.945,c));break}case"leg-":case"leg+":{let d=g[3];c>2.19?h("hips","thigh"+d,sn(3.25,2.72,c)):c>.82?h("thigh"+d,"shin"+d,sn(1.95,1.386,c)):h("shin"+d,"foot"+d,sn(.52,.214,c));break}case"skirt":case"skirt-":case"skirt+":{h("hips","thigh"+(g[5]||_),sn(3.17,2.55,c));break}default:h(g,null,0)}}i.setAttribute("skinIndex",new Ti(o,4)),i.setAttribute("skinWeight",new le(a,4)),zg(i,e),delete i.userData.bones}var Gu=[[0,1.265,0,-.212,-4.96],[.119,.675,0,0,-4.96],[.424,-.838,0,0,-4.96],[.553,-1.478,0,.586,-4.96],[.626,-1.587,.138,.735,1.28],[.748,-.634,.251,.506,12],[.86,.673,.155,-.029,8.9],[.968,1.323,.078,-.248,0],[1,1.265,0,-.212,-4.96]],Hg=[[0,1.126,0,-.126,-19.3],[.054,.084,0,0,-19.3],[.104,-.881,0,.158,-19.3],[.14,-1.576,0,.57,-19.3],[.206,-2.315,.657,.937,0],[.31,-2.254,.976,1.26,5.85],[.46,-.912,.82,.88,9.62],[.62,.675,.579,.326,6.18],[.764,1.371,.462,-.181,2.8],[.927,1.616,.181,-.254,0],[.972,1.501,.098,-.235,-7.83],[1,1.126,0,-.126,-19.3]];function Wu(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],o=r[0]-s[0],a=(i-s[0])/o,l=a*a*(3-2*a);e.z=s[1]+(r[1]-s[1])*l+a*(1-a)*o*((1-a)*s[4]-a*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var Gg=new q(1,0,0),Wg=new q(0,0,1),qo=new q,Xg=new Xe,Yo=new Xe;function qg(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:Rr(t.y,t.z),lowLen:Rr(e.y,e.z),highAngle:Jo(t.z,-t.y),lowAngle:Jo(-e.z,-e.y)}}function Yg(i,t,e,n,s,r,o){let{upLen:a,lowLen:l,highAngle:h,lowAngle:m}=o,f=i["thigh"+t],c=i["shin"+t],p=i["foot"+t],_=n.pitch*s,g=.292*oi(_)+(_>0?.452:-.184)*nn(_)+n.lift*s;qo.copy(f.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let d=e*(.36-r*s)-qo.x-.025*e,u=_>0?.452:-.184,v=qo.y-g,y=n.z*s-qo.z+.292*nn(_)+u*(1-oi(_)),M=Xu(a+l-2e-4,Rr(d,v,y)),T=Jo(d,v),R=Jo(-y,Rr(d,v)),w=R-Vu((a*a+M*M-l*l)/(2*a*M))+h,O=R+Vu((l*l+M*M-a*a)/(2*l*M))-m;Yo.setFromAxisAngle(Wg,T).multiply(Xg.setFromAxisAngle(Gg,w)),f.quaternion.copy(i.hips.quaternion).invert().multiply(Yo),c.rotation.x=O-w,Yo.multiply(c.quaternion),p.rotation.set(_,e*(.119-.065*s),0,"YXZ"),p.quaternion.premultiply(Yo.invert())}function Ju(i,t,e){let{hero:n,seed:s=0,elder:r}=e,o=n?.087:e.job==="trader"?.012:.067,a=new Le,l=new Os(i,t);a.add(l);let h=kg(l,e.kind),m=qg(h),f=e.kind==="reach",c=e.kind==="stride";Vg(i,h,e.kind),i.computeBoundingSphere(),l.boundingSphere=i.boundingSphere.clone(),l.boundingSphere.radius+=1.42;let{hips:p,chest:_,head:g,scarf:d,tip:u}=h,v={},y={},M=1,T=a.userData;T.bones=h,T.stepScale=c?1.42:1,T.ground=0,T.trade=e.job,T.stride={value:0},T.gesture={value:0};let R=0;T.blink={get value(){return R},set value(b){R=Li(b),t.userData.lids&&(t.userData.lids.value=R),l.morphTargetInfluences&&(l.morphTargetInfluences[0]=R)}};let w=s%2?1:-1,O=n?0:s*1.413;function S(b,L,D){let x=L/Bg,A=x-Og(x),C=1-D,N=nn(b*2.43+O),V=nn(b*.97+O),B=oi(L+(n?1.354:-.068)),J=nn(L),it=D*nn(L+(n?1.14:.055)),W=n?.275+.125*oi(L*2-.926):.171+.091*oi(L*2-.511);p.position.set(.054*it+.037*C*w,p.userData.anchor.y-.024*C-W*D*(c?1.24:1),0),p.rotation.set(0,(n?.15:.115)*D*B,.038*it+.019*C*w,"YXZ"),_.rotation.set((n?.035+.123*M:.032)*D+(r?.07:0)+.012*N,-(n?.393:.318)*D*B+C*(.092*w+.031*V),-.072*it-.024*C*w,"YXZ"),g.rotation.set(-(n?.126:.03)*D-.014*N+.023*oi(b*1.27+O),(n?.174:.156)*D*B+C*(.121*V-.052*w),.032*it+.025*C*nn(b*1.6+O),"YXZ");let dt=(n?L:b*6)+O;d.rotation.set(.047*nn(b*2.2+O)+D*(.224+.068*nn(dt)),.066*oi(b*2.81)+D*.14*J,-.072*nn(b*2.52)),u.rotation.set(.119*nn(b*2.6-.82)+D*.226*nn(dt-.93),.077*nn(b*2.33-.83)+D*.15*oi(dt),.061*V);for(let yt of[-1,1]){let X=yt<0?"-":"+";Wu(yt<0?A:(A+.5)%1,n?Hg:Gu,v),n&&M<1&&(Wu(yt<0?A:(A+.5)%1,Gu,y),v.z=y.z+(v.z-y.z)*M,v.lift=y.lift+(v.lift-y.lift)*M,v.pitch=y.pitch+(v.pitch-y.pitch)*M),c&&(v.z*=T.stepScale,v.lift*=1.32),Yg(h,X,yt,v,D,o,m);let ct=-yt*D*oi(L+(n?1.476:-.153))*(f?.672:1),z=yt<0?Li(T.gesture.value/2.5):0,G=z*(2-z)*(f?.836:1),Q=n?.31+.645*M:.278,et=(n?.46+.357*M:.518)*ct+(n?.346:.119)*D+.049*C,pt=n?.156*sn(.19,.84,ct):0,xt=f?Tl(e.job==="trader"?.061:.014,.021+.015*N+.03*D):.042+.031*N+.061*D;h["upper"+X].rotation.set(et*(1-G)-1.13*G,-yt*(.06+.134*D),yt*(xt+.146*G+pt),"ZXY"),h["forearm"+X].rotation.set(-.047*C-Q*D+.182*ct-1.018*G,yt*.04*C,yt*(.016+.04*G),"XYZ"),h["hand"+X].rotation.set(.084+.052*ct+.121*z,-yt*.138,yt*(.046*C+.139*z*nn(5.34*b+O)))}}return T.move=(b,L,D)=>{l.position.y=0,S(b,L,Li(D/.48))},T.tick=(b,L,D=0,x=43)=>{l.position.y=L?-.19*Zo(nn(D)):0,T.blink.value=sn(.101,.009,Zo((b+O)%4.117-3.672)),M=Li((x-7)/25),S(b,D,L?Li(x/6):0)},S(0,0,0),{group:a,legs:[new Le,new Le],arms:[new Le,new Le]}}var ju=Math.PI,$u=2*ju,rs="#183a52",os="#edf0e6",Zg="#9faeb1",js="#dca95d",Ku="#1b2634",Cl=(i,t)=>new Rt(i).multiplyScalar(t),Jg=i=>Math.max(0,Math.min(5,Math.floor(Number(i)||0)));function $g(i,t,e=32){for(let n=0;n+1<t.length;n++)for(let s=0;s<e;s++){let r=(o,a)=>{let[l,h,m,f=0]=t[o],c=(s+a)*$u/e;return[Math.sin(c)*h,l,Math.cos(c)*m+f]};i.quad(r(n,0),r(n,1),r(n+1,1),r(n+1,0),Cl(t[n][4]||os,.93+.13*Math.sin((s+.5)*$u/e)))}}function Qs(i,t,e,n,s,r,o){i.quad([t-s/2,e-r/2,n],[t+s/2,e-r/2,n],[t+s/2,e+r/2,n],[t-s/2,e+r/2,n],o)}function Qu(i,t,e,n,s=1){Qs(i,t,e,n,.19*s,.22*s,js),Qs(i,t,e,n+.008,.11*s,.133*s,rs),Qs(i,t,e+.026*s,n+.014,.055*s,.105*s,os);for(let r of[-1,1])i.tri([t,e-.09*s,n+.02],[t+r*.19*s,e-.04*s,n+.02],[t+r*.12*s,e-.14*s,n+.02],js)}function $o(i,t){i.part("cloth","head"),$g(i,[[6.008,.51,.53,-.045,rs],[6.115,.535,.552,-.045,rs],[6.165,.57,.58,-.045,os],[6.33,.655,.66,-.035,os],[6.48,.64,.65,-.035,Zg],[6.53,.51,.54,-.032,os],[6.554,.001,.001,-.03]]),i.part("leather","head");let e=(n,s)=>{let r=.51+.27*s;return[Math.sin(n)*r,6.055-.066*s+.019*Math.cos(n),Math.cos(n)*(.53+.43*s)-.038]};for(let n=0;n<18;n++){let s=(n/18-.5)*2.1,r=((n+1)/18-.5)*2.1;i.quad(e(s,0),e(r,0),e(r,1),e(s,1),Cl(Ku,.95+.2*Math.cos(s))),i.quad(e(r,0),e(s,0),e(s,1),e(r,1),Ku)}i.part("metal","head"),Qu(i,0,6.25,.58,.84)}function Ko(i,t){let e=Jg(t.marineRank),n=t.female?.63:.78;i.part("cloth","chest");for(let s of[-1,1])i.quad([s*.25,4.94,.334],[s*(n+.02),4.82,.295],[s*.53,4.4,.42],[s*.19,4.26,.49],rs),i.tri([s*.26,4.91,.347],[s*.49,4.65,.443],[s*.19,4.26,.495],os),i.quad([s*.15,4.83,.332],[s*.24,4.91,.35],[s*.18,4.52,.5],[s*.11,4.43,.51],js);i.part("cloth","torso");for(let s of[-1,1]){let r=(o,a)=>[s*(.11+a*(.68+.13*o)),3.48-1.05*o+.07*a,-.36-.12*o+.25*(a-.1*Math.sin(Math.PI*o))];for(let o=0;o<10;o++)for(let a=0;a<6;a++){let l=(h,m)=>r((o+h)/10,(a+m)/6);i.quad(l(0,0),l(0,1),l(1,1),l(1,0),o===9||a===5?rs:Cl(os,.85+.15*Math.sin(a/6*ju)))}}i.part("metal","chest");for(let s of[-1,1]){for(let o=0;o<4;o++){let a=s*(.28-.018*o),l=4.34-.22*o,h=.48-.023*o;Qs(i,a,l,h,.083,.083,js)}let r=s*(n-.06);i.quad([r-.2,4.95,-.16],[r+.2,4.95,-.16],[r+.2,4.95,.24],[r-.2,4.95,.24],rs);for(let o=0;o<e+1;o++){let a=-.13+o*.055;i.quad([r-.175,4.961,a],[r+.175,4.961,a],[r+.175,4.961,a+.03],[r-.175,4.961,a+.03],js)}}Qs(i,.38,4.26,.66,.27,.22,rs);for(let s=0;s<e+1;s++)Qs(i,.38,4.175+s*.034,.669,.224,.021,js);Qu(i,-.43,4.48,.58,.72)}function Rl(){return zo(i=>Kg({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#f1a574",hair:"#492035",iris:"#1b9182",female:!0,rich:!0,look:3,quality:"ultra",...i}))}function Kg(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:o,job:a,female:l}=i,h=Du();Fu(h,i),Lu(h,i);let m=Ou(h,i);ku(h,i),i.marine&&(Ko(h,i),$o(h,i)),Pu(h,i);let f=h.finish(),c=Ju(f,Uu(m),i),p=c.group;if(p.userData.trade=a,!t){let _=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),g=o==="broad"?1.47:o==="slender"?.83:o==="dwarf"?1.29:l?.928:a==="gardener"?1.14:a==="watch"?1.17:1+.036*(r%5),d=o==="giant"?2.11:o==="dwarf"?.72:1;p.scale.set(g,1,Math.sqrt(g)).multiplyScalar(_*d),p.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:1)}return c}var{PI:Ke,cos:Oe,sin:me,abs:Il,max:cx}=Math,Ge=2*Ke,tf="#e69842",jo="#ffdc89",Qo="#ffefd8",ef="#5de8db",jg="#a4bcff",nf="#fd6040",as=(i,t,e)=>i.map((n,s)=>n+(t[s]-n)*e),Ir=(i,t)=>new Rt(i).multiplyScalar(t);function sf(i,t){let{kind:e,plain:n,seed:s}=t;if(!["plume","grove","gem","moss","reef"].includes(e))return;let r=(f="silk",c="head")=>i.part(f,c);function o(f,c,p,_){let g;for(let d=0;d<=c;d++){let u=d/c,v=[];for(let y=0;y<=f;y++){let M=y/f;if(v.push([p(M,u),_(M,u)]),y&&d){let T=g[y-1],R=g[y],w=v[y],O=v[y-1];i.quad(T[0],R[0],w[0],O[0],[T[1],R[1],w[1],O[1]])}}g=v}}function a([f,c,p],_,g,d=_,u=_,v=7){o(v,4,(y,M)=>[f+_*me(M*Ke)*me(y*Ge),c-d*Oe(M*Ke),p+u*me(M*Ke)*Oe(y*Ge)],(y,M)=>Ir(g,.45+.77*M))}function l(f,c,p,_,g){let d=new q(...c).sub(new q(...f)).normalize(),u=new q(0,0,1).cross(d).normalize(),v=d.clone().cross(u);o(6,1,(y,M)=>{let T=new q(...as(f,c,M)),R=p+(_-p)*M;return T.addScaledVector(u,R*Oe(y*Ge)).addScaledVector(v,R*me(y*Ge)).toArray()},(y,M)=>Ir(g,.74+.35*M))}function h(f,c,p,_,g,d=0){let u=Math.atan2(c[1]-f[1],c[0]-f[0]);o(n?2:4,n?5:8,(v,y)=>{let[M,T,R]=as(f,c,y),w=v*2-1,O=p*w*(.045+me(y*Ke)**.76)+d*me(y*Ke);return[M-O*me(u),T+O*Oe(u),R+.049*me(y*Ke)-.043*Il(w)]},(v,y)=>new Rt(_).lerp(new Rt(g),y*y).multiplyScalar(.72+.37*v+.15*(v===.5)))}let m=(t.female?.976:1.052)*(1+.013*(s%5-2));if((e==="gem"||e==="plume")&&(r("metal"),o(26,2,(c,p)=>{let _=Ge*c,g=.491+.02*p;return[m*g*me(_),5.956+.1*Oe(_)+.074*p+.021*me(_)**2,(g+.018+.023*Oe(_))*Oe(_)-.019]},(c,p)=>p===.5?jo:tf),a([0,6.039,.531],.079,tf,.103,.033),a([0,6.042,.554],.053,e==="gem"?ef:"#368aba",.081,.031)),e==="plume")for(let f of[-1,1]){r();for(let c=0;c<3;c++)h([f*.344,5.983,.239],[f*(.809-.095*c),6.287+.171*c,-.029],.071,jg,Qo,f*.033);r("silk","chest");for(let c=0;c<2;c++){let p=c?7:9;for(let _=0;_<p;_++){let g=_/(p-1),d=[f*(.308+.28*g),4.28+.37*g,-.303-.363*g-.067*c],u=[f*((c?1.489:1.941)-.826*g+.293*me(Ke*g)),(c?3.551:2.96)+2.227*g,-1.66-.228*g-.158*c];h(d,u,c?.163:.217,c?"#447bb4":"#6296d8",c?"#fffce7":"#ceffff",f*.169)}}r("metal","chest"),a([f*.403,4.542,-.379],.144,jo,.187,.104)}if(e==="grove"){let f=t.b?.cold?"#d6f5ee":s%2?"#89d55d":"#5cb96a";for(let c of[-1,1]){let p=[c*.263,6.137,-.042],_=[c*.523,6.496,-.128],g=[c*.396,6.875,-.168],d=[c*.889,6.593,-.116];r("suede"),l(p,_,.117,.071,"#734236"),l(_,g,.076,.019,"#984c34"),l(_,d,.058,.016,"#995439"),l(_,[c*.711,6.828,-.167],.041,.011,"#ab6340");for(let[u,v]of[g,d,_].entries()){r();for(let y=-1;y<2;y++){let M=.918+y*1.013+.17*me(2.6*u+s);h(v,[v[0]+c*.261*Oe(M),v[1]+.239*me(M),v[2]+y*.099],.093,"#19604c",f,.039*c)}(u===1||u===2)&&(r("metal"),l(v,[v[0],v[1]-.14,v[2]],.009,.008,jo),a([v[0],v[1]-.168,v[2]],.052,"#ffab34",.079))}}}if(e==="gem"){r();for(let f=-2;f<=2;f++){let c=Il(f),p=.138-.014*c,_=[f*.129,5.994,.107-.063*c],g=[f*.308,6.971-.173*c,.163-.134*c],d=u=>{let v=as(_,g,.675);return[v[0]+p*Oe(Ge*u/6),v[1]-f*.021*Oe(Ge*u/6),v[2]+p*me(Ge*u/6)]};for(let u=0;u<6;u++){let v=c===1?["#2574a0",ef,"#bdffff"]:["#5c428c","#af73fa","#f5cffd"],y=d(u),M=d(u+1),T=R=>as(R,_,.968);i.quad(T(y),T(M),M,y,[v[0],v[0],v[u%2+1],v[1]]),i.tri(y,M,g,[v[1],v[(u+1)%3],v[2]])}}}if(e==="moss"){r("suede");let f=t.b?.id%2?"#df4958":"#6851bf",c=(g,d,u)=>[d*me(g),u+.039*me(4*g)*d+.097*d*me(g),.929*d*Oe(g)-.054],p=(g,d)=>{let u=Ke*d*.5;return c(Ge*g,.904*me(u),6.058+.531*Oe(u)+.088*me(Ke*d))},_=n?24:38;o(_,8,p,(g,d)=>Ir(f,.789+.32*Oe(d*Ke)+.069*Oe(9*Ge*g))),o(_*2,3,(g,d)=>c(Ge*g,.902-.569*d,6.058+.022*me(d*Ke)+.061*d),(g,d)=>Ir(Qo,.61+.173*Oe(_*Ge*g)-.22*d)),o(_,2,(g,d)=>c(Ge*g,.901+.013*me(d*Ke),6.056+.052*d),()=>Qo);for(let g=0;g<12;g++){let d=g*.382%1,u=.394+.462*((.62*g+.21)%1),v=.066+.021*Oe(g*5);o(8,1,(y,M)=>{let[T,R,w]=p(d+M*.19*v*me(y*Ge),u+M*.888*v*Oe(y*Ge));return[T*1.008,R+.021-.009*M,w*1.008]},()=>Qo)}}if(e==="reef"){let f=(c,p,_,g)=>as(as(c,p,g),as(p,_,g),g);for(let c of[-1,1]){let p=(_,g)=>f([c*.361,5.498+.251*_,.024],[c*(.669+.174*_),5.337+.517*_,.057],[c*(.773+.148*_),5.416+.837*_,-.38],g);r(),o(16,5,(_,g)=>p(_,g*(1-.141*Il(me(4*Ke*_)))),(_,g)=>new Rt(t.skin).lerp(new Rt(nf),g).multiplyScalar(.88+.18*Oe(8*Ke*_))),r("metal");for(let _=0;_<=4;_++)for(let g=0;g<3;g++)l(p(_/4,g/3),p(_/4,(g+1)/3),.017-.004*g,.013-.004*g,jo)}r();for(let c=0;c<5;c++)h([0,6.03,.34-c*.161],[0,6.563+.18*me(c*.879),.137-c*.193],.103,"#a82c39","#ffa347",.051);r("skin","hips"),o(12,9,(c,p)=>{let _=.207-.147*p;return[_*Oe(Ge*c),3.144+.19*p+.161*me(p*Ke)+_*me(Ge*c),-.166-1.164*p]},(c,p)=>Ir(t.skin,.8+.21*me(Ge*c))),r("silk","hips");for(let c of[-1,1])h([0,3.35,-1.266],[c*.592,3.64,-1.714],.176,t.skin,nf,-.156*c)}}var{sin:ai,cos:Pr,PI:ea}=Math,ta=2*ea;function rf(i,t){let{job:e,kind:n,seed:s}=t;if(n==="plume"||n==="reef"||t.hero)return;let r=e==="gardener",o=e==="porter",a=e==="scholar"||e==="traveler";if(!r&&!o&&!a)return;let l="#432621",h="#7d4931",m="#b28b56",f="#8c5b36",c="#244649";i.part("leather","chest");let p=(g,d,u,v,y,M,T)=>[g+v*ai(T),d+y,u+M*Pr(T)],_=(g,d,u,v)=>{let y=d(0),M=u(0);for(let T=1;T<=g;T++){let R=d(T/g*ta),w=u(T/g*ta);i.quad(y,M,w,R,typeof v=="function"?v(T):v),y=R,M=w}};if(r){let g=(u,v=0)=>y=>p(0,3.34,-.526-.056*u,.316+.115*u+v,u*.873,.212+.046*u+v,y);i.part("suede","chest");let d=t.plain?7:17;for(let u=0;u<d;u++){let v=(y,M)=>T=>g(y,.005*ai(T*9+ea*u)+M)(T);_(26,v(u/d,0),v((u+.76)/d,.006),u%2?"#916137":"#8a5e3e"),_(26,v((u+.76)/d,.006),v((u+1)/d,-.001),"#7b563d")}for(let u=0;u<11;u++){let v=u*ta/11,y=(M,T)=>g(M,.018)(v+T);i.quad(y(.02,-.035),y(.02,.035),y(.992,.026),y(.992,-.026),"#805032")}for(let u of[0,.07,.88,.955])_(24,g(u,.017),g(u+.052,.021),u===.88?l:m);_(24,g(.995,.023),g(1,-.029),f),_(24,g(.984),()=>[0,4.17,-.59],"#553021"),_(24,g(.006),()=>[0,3.34,-.525],h);for(let u=0;u<16;u++){let v=u*2.4,y=-.647+.176*ai(v),M=.322*Pr(v),T=(w,O)=>[M*(.74+w*w*.92)+O*.078*ai(w*ea),4.18+(.355+.151*ai(7*u))*w,y-.223*w*w+.074*Math.abs(O)*ai(w*ea)],R=["#3e6437","#6a7936","#80914c"][u%3];for(let w=0;w<4;w++)for(let O of[-1,1])i.quad(T(w/4,O),T(w/4,0),T((w+1)/4,0),T((w+1)/4,O),O>0?R:new Rt(R).multiplyScalar(.66));if(!t.plain&&u%3===1){let[w,O,S]=T(1,0);for(let b=0;b<5;b++){let L=b*ta/5,D=(x,A)=>[w+x*.087*ai(L+A),O+x*.087*Pr(L+A),S-x*.041];i.quad(D(0,0),D(.73,-.71),D(1,0),D(.73,.71),u%2?"#d59743":"#e6d4af")}}}}else{let g=(d,u,v,y,M,T)=>{let R=(w,O,S)=>[w*u,y+O*d,M+S*v];for(let w of[-1,1])i.quad(R(w,-1,-1),R(w,-1,1),R(w,1,1),R(w,1,-1),T),i.quad(R(-1,w,-1),R(-1,w,1),R(1,w,1),R(1,w,-1),T),i.quad(R(-1,-1,w),R(-1,1,w),R(1,1,w),R(1,-1,w),T)};g(.452,.45,.225,3.833,-.592,a?c:h),g(.209,.463,.256,4.085,-.592,a?"#214455":l);for(let d of[3.5,3.86,4.18])g(.028,.461,.262,d,-.59,m);for(let d=0;d<(a?3:1);d++){let u=a?.091:.184,v=y=>M=>[y,4.27+u+(d-1)*u*.65+u*Pr(M),-.547-d*u*1.51+u*ai(M)];_(12,v(-.531),v(.531),a?"#ffdba0":c);for(let y of[-1,1])_(12,v(y*.531),M=>v(y*.534)(0),m),_(12,v(y*.296),M=>{let[T,R,w]=v(.36*y)(M);return[T,R+.014*Pr(M),w+.014*ai(M)]},l)}}}var Qg=["cloth","skin","metal","leather","hair","eye","ink","silk","suede","face"];function of(){let i=[],t=[],e=[],n=[],s=[],r=[],o=[],a=[],l=new Map,h=new Map,m=0,f="",c=(u,v="")=>{m=Math.max(0,Qg.indexOf(u)),f=v};function p(u,v){let y=v;y.isColor||(l.has(y)||l.set(y,new Rt(y)),y=l.get(y));let M=u[0],T=u[1],R=u[2],w=u[3]??0,O=u[4]??0,S=Math.imul(Math.round(M*1e5),73856093)^Math.imul(Math.round(T*1e5),19349663)^Math.imul(Math.round(R*1e5),83492791),b=h.get(S)??-1;for(let D=b;D>=0;D=a[D]){let x=D*3;if(r[D]===m&&o[D]===f&&t[x]===y.r&&t[x+1]===y.g&&t[x+2]===y.b&&s[D*2]===w&&s[D*2+1]===O&&Math.abs(M-i[x])+Math.abs(T-i[x+1])+Math.abs(R-i[x+2])<1e-5)return D}let L=i.length/3;return h.set(S,L),a.push(b),i.push(M,T,R),t.push(y.r,y.g,y.b),s.push(w,O),r.push(m),o.push(f),L}let _=(u,v,y,M)=>{let[T,R,w]=Array.isArray(M)?M:[M,M,M];n.push(p(u,T),p(v,R),p(y,w))},g=(u,v,y,M,T)=>{Array.isArray(T)?(_(u,v,y,T),_(u,y,M,[T[0],T[2],T[3]])):(_(u,v,y,T),_(u,y,M,T))};function d(){let u=new xn;u.setAttribute("position",new le(i,3)),u.setAttribute("color",new le(t,3)),u.setAttribute("uv",new le(s,2)),u.setAttribute("finishId",new le(r,1)),u.setIndex(n),u.computeVertexNormals();let v=u.attributes.normal.array;for(let y of h.values())for(let M=y;M>=0;M=a[M]){let T=3*M,R=0,w=0,O=0;for(let b=y;b>=0;b=a[b]){let L=3*b;o[M]!==o[b]||Math.abs(i[T]-i[L])+Math.abs(i[T+1]-i[L+1])+Math.abs(i[T+2]-i[L+2])>2e-5||v[T]*v[L]+v[T+1]*v[L+1]+v[T+2]*v[L+2]<.48||(R+=v[L],w+=v[L+1],O+=v[L+2])}let S=1/(Math.hypot(R,w,O)||1);e[T]=R*S,e[T+1]=w*S,e[T+2]=O*S}return v.set(e),u.userData.bones=o,u}return{part:c,tri:_,quad:g,finish:d}}function af(i){let t=new ks({side:gn,vertexColors:!0});return t.userData.lids={value:0},t.userData.portrait={value:i},t.addEventListener("dispose",()=>i.dispose()),t.customProgramCacheKey=()=>"oils-2",t.onBeforeCompile=e=>{e.uniforms.portrait=t.userData.portrait,e.uniforms.lids=t.userData.lids;let n=`#define PHOTO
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
    #include <opaque_fragment>`)},t}var{PI:Re,cos:Kt,sin:Wt,min:Di,max:hn,abs:we}=Math,Te=2*Re,Pl=new Map;function wt(i,t=1){return typeof i=="string"&&(Pl.has(i)||Pl.set(i,new Rt(i)),i=Pl.get(i)),t===1?i:i.clone().multiplyScalar(t)}var li=(i,t,e)=>i+(t-i)*e,Ll=(i,t,e)=>i.map((n,s)=>li(n,t[s],e)),na="#211b1b",_e="#b48b54",ia="#e0bd83",t_="#dbc99f",Ce="#472920",Pe="#694130",ci="#191a27",e_="#34384f",tr="#596078",n_="#1d5156",Un="#915b34",er="#291c20",i_=[["#61343a","#633d2e","#dcb782"],["#27585c","#272e3e","#b09e79"],["#49354b","#214044","#b88049"],["#243658","#302638","#997854"],["#7e4636","#443431","#c9a572"],["#434f36","#523326","#c9a777"]];function cf(i,t){let e=(z,G,Q)=>"#"+new Rt(z).lerp(new Rt(G),Q).getHexString(),n=t.marine?"#e2e9e5":t.uniform?e(t.uniform[0],"#23242e",.34):e_,s=t.marine?"#28475e":t.uniform?e(t.uniform[1],"#2a2620",.42):n_,{hero:r,job:o,female:a,skin:l,seed:h=0,plain:m,kind:f,b:c}=t,p=r||o==="watch",_=o==="trader",g=_&&c.culture==="roma",d=o==="gardener",u=d||o==="artisan"||o==="porter",v=(u||o==="sailor")&&!t.rugged,y=f==="plume"||f==="reef",M=o==="envoy"||o==="scholar",[T,R,w]=r?[n,s,_e]:p?["#414757","#592a29",_e]:d?["#777640","#50432c","#b3a060"]:g?["#33505b","#412735","#c6a96b"]:_?["#264347","#523650","#c3a679"]:i_[(h+t.i+c.id)%6],O=t.guest?.coat?new Rt(t.guest.coat).lerp(new Rt(T),.51):T,S=r?36:m?14:26,b=r?20:m?8:14,L=(z="cloth",G="torso")=>i.part(z,G);function D(z,G,Q=0,et=!1,pt=null,xt=0){let $=(I,ut,nt=0)=>{let[Y,tt,lt,vt,,P=0,E=0,H=0]=I,st=nt+E*(.74*Kt(Q*ut+1.7*Y)+.32*Kt(3*ut-4*Y)+.18*Wt(5*ut+.9*Y)),gt=et&&Y<2.87&&P*Wt(ut)<0?.88:1;return[P+(tt+st)*Wt(ut)*gt,Y+H*Kt(ut)+(pt?pt(ut,Y):0),vt+(lt+st)*Kt(ut)]},F;for(let I=0;I<z.length;I++){let ut=z[I],nt=z[I-1],Y=Array.from({length:G},(tt,lt)=>{let vt=Te*lt/G,P=Kt(Q*vt+1.7*ut[0]);return{p:$(ut,vt),v:1+.067*Kt(vt-.45)+Di(.24,we(ut[6]||0)*7)*P}});if(F&&nt[4])for(let tt=0;tt<G;tt++){let lt=(tt+1)%G,vt=F[tt],P=F[lt],E=Y[lt],H=Y[tt],st=nt[4],gt=xt&&ut[4]?wt(st).clone().lerp(wt(ut[4]),xt):st;i.quad(vt.p,P.p,E.p,H.p,[wt(st,.953*vt.v),wt(st,.953*P.v),wt(gt,E.v),wt(gt,H.v)])}F=Y}return(I,ut,nt=0)=>{let Y=1;for(;Y<z.length-1&&z[Y][0]<ut;)Y++;let tt=z[Y-1],lt=z[Y],vt=hn(0,Di(1,(ut-tt[0])/(lt[0]-tt[0]||1)));return Ll($(tt,I,nt),$(lt,I,nt),vt)}}function x([z,G,Q],et,pt,xt,$,F=8,I=4){let ut=(nt,Y)=>[z+et*Kt(Y)*Wt(nt),G+pt*Wt(Y),Q+xt*Kt(Y)*Kt(nt)];for(let nt=0;nt<I;nt++){let Y=Re*(nt/I-.5),tt=Y+Re/I,lt=wt($,.67+.54*nt/I);for(let vt=0;vt<F;vt++){let P=Te*vt/F,E=P+Te/F;nt&&i.tri(ut(P,Y),ut(E,Y),ut(E,tt),lt),nt<I-1&&i.tri(ut(E,tt),ut(P,tt),ut(P,Y),lt)}}}function A(z,G,Q){let et=z(0,0),pt=z(0,1);for(let xt=1;xt<=G;xt++){let $=z(xt/G,0),F=z(xt/G,1);i.quad(et,$,F,pt,typeof Q=="function"?Q((xt-.5)/G):Q),et=$,pt=F}}function C(z,G,Q=8){let et=(pt,xt)=>z(G*xt*Wt(pt),G*xt*Kt(pt));for(let pt=0;pt<Q;pt++){let xt=Te*pt/Q,$=et(xt,pt%2?.67:1);i.tri(et(xt-Re/Q,.298),et(xt,0),$,ia),i.tri($,et(xt,0),et(xt+Re/Q,.298),_e)}}let N=a?.609:.753,V=a?.451:.477,B=a?.173:.22;L("skin","neck");let J=D([[4.74,N*.589,.231,.013,wt(l,.68),0,.012,-.075],[4.93,N*.602,.284,.014,wt(l,.83),0,.011,-.066],[4.987,N*.638,.304,.004,wt(l,.97),0,.005,-.048],[5.042,N*.519,.284,-.003,wt(l,1.02),0,.007,-.033],[5.119,B*1.378,B*1.144,-.028,l,0,.006,-.021],[5.199,B*1.121,B*1.067,-.031,wt(l,.84),0,.007],[5.324,B*1.065,B*1.046,-.027,wt(l,.77),0,.008],[5.397,B*1.043,B,-.018,wt(l,.67)],[5.58,B*.656,B*.81,0]],S,4,!1,(z,G)=>-.036*Kt(z*4)*hn(0,1-we(G-4.97)*5));if(v)for(let z of[-1,1]){let G=Q=>wt(l,Q*.46+.54);for(let[Q,et,pt]of[[0,.62,.843],[.62,1,1.09]])A((xt,$)=>J(z*(.054+.898*xt),4.962+.061*li(Q,et,$)-.028*xt*xt,.012*Wt(Re*xt)),9,G(pt)),A((xt,$)=>J(z*(.146+.947*xt+.208*li(Q,et,$)),4.991+xt*.341,.01*Wt(Re*xt)),9,G(pt+.025))}L(p?"suede":"cloth");let it=p?ci:wt(O,.63),W=D([[2.805,.33,.239,-.03,it],[3.09,.5,.301,-.01,it],[3.46,V,.31,-.01,O],[3.651,V+.007,.333,-.02,wt(O,.55),0,.018],[3.743,V+.061,.387,-.017,wt(O,.77),0,.021,.027],[3.815,V+.072,.379,-.004,wt(O,1.15),0,.027,-.013],[3.87,V+.047,.345,.006,wt(O,.73),0,.026,-.019],[3.937,V+.069,.366,.007,O,0,.028,-.017],[4.029,V+.054,.336,.001,wt(O,.85),0,.018,-.026],[4.108,N-.112,.344,.012,O,0,.022,-.041],[4.288,N-.059,.366,.024,wt(O,.877),0,.021,-.002],[4.38,N-.014,.382,.028,O,0,.012,.018],[4.562,N,.406,.031,wt(O,1.134),0,.009],[4.711,N+.015,.386,.011,O,0,.017,.018],[4.86,N-.01,.328,.01,wt(O,.88),0,.007],[4.939,N-.109,.274,-.01,O,0,0,v?-.052:0],[4.972,.477,.279,-.018,O,0,0,v?-.114:0],[4.98,.407,.238,-.018,null,0,0,v?-.114:0]],S,6,!1,(z,G)=>Wt(z*2+G*4.43)*.116*hn(0,1-we(G-3.872)*2.3),.849);function dt(z,G,Q,et,pt=.015,xt=S){A(($,F)=>z(Te*$,typeof G=="number"?G+F*Q:G(Te*$)+F*Q,pt),xt,et)}function yt(z,G,Q){let[et,pt,xt]=z;x([et,pt,xt-.063],G*.944,G*.947,.095,Ce,12,5),x(z,G,G,.045,_e,12,5),x([et,pt,xt+.024],G*.834,G*.83,.037,ci,12,5),C(($,F)=>[et+$,pt+F,xt+.064],G*.815),x([et,pt,xt+.066],G*.233,G*.239,.022,Q)}if(p||_||M)for(let z of[-1,1]){let G=(Q,et,pt=.038)=>{let xt=3.667+Q*1.069,$=.091*hn(0,(Q-.729)/.271)+.107*hn(0,1-9*Q);return W(z*(et*(.443+.384*Q)+.042+.052*Q),xt,pt+.026*Wt(Re*et)-$)};L(p?"leather":"silk");for(let Q=0;Q<6;Q++)A((et,pt)=>G(et,(Q+pt)/6),17,p?wt(z<0?n:T,.81+Wt(Q*.61)*.32):wt(O,.782+Wt(Q*.61)*.28));for(let Q of[.022,.926])A((et,pt)=>G(et,Q+pt*.052,.057),17,p?tr:w);if(!m&&(A((Q,et)=>G(.052+Q*.857,.087+et*.029,.059),15,Q=>wt(p?z>0?_e:tr:t_,.74+.26*Wt(Q*Re))),p&&z===1)){let Q=(et,pt)=>G(.591+.11*et,.268+.552*pt,.078);for(let et=0;et<2;et++)A((pt,xt)=>Q(.076*xt+.74*pt+.182*et,.031+.321*pt),4,wt(tr,.94))}if(p)for(let Q=0;Q<3;Q++){let et=.151+Q*.161;A((pt,xt)=>G(et-.066*Kt(.5*Re*pt)+xt*.029,pt,.061),9,wt(ci,1.14)),A((pt,xt)=>G(et-.066*Kt(.5*Re*pt)+.029+xt*.011,pt,.062),9,wt(tr,.759)),m||x(G(et+.006,.885,.068),.013,.015,.011,w,5,3)}}if(v){let z=D([[4.903,.506,.351,.009,wt(R,.71),0,0,-.123],[4.954,.503,.358,.013,R,0,0,-.117],[4.973,.484,.347,.014,w,0,0,-.107],[4.994,.472,.332,.009,wt(R,1.12),0,0,-.101],[5.006,.453,.326,.003,wt(R,.57),0,0,-.096],[4.948,.369,.257,-.015,null,0,0,-.092]],S,5,!1,($,F)=>-.027*Kt($*4)+.013*Kt($*2)-.089*hn(0,-Kt($)));dt(z,4.936,.012,Pe,.007);let G=($,F,I=0)=>W(-1.243+2.136*$+.219*F,3.557+1.244*$+.093*(1-F),.049+.017*Wt(Re*F)+I);L("leather");for(let[$,F,I]of[[0,.076,Un],[.076,.41,Pe],[.41,.924,Pe],[.924,1,Un]])A((ut,nt)=>G(ut,li($,F,nt)),25,I);if(!m)for(let $ of[.121,.834])for(let F=0;F<17;F++)A((I,ut)=>G(.091+.884/17*(F+I*.593),$+.031*ut,.012),1,wt(w,.91));let Q=$=>G(1,$),et=$=>[Q($),[.535+.166*$,4.946-.05*$,.183],[.491+.158*$,4.976-.034*$,.117],[.476+.152*$,4.989-.028*$,.01],[.449+.154*$,4.964-.026*$,-.131],[.387+.162*$,4.86,-.291],[.308+.142*$,4.52,-.351],[.265+.13*$,4.151,-.51]],pt=et(0),xt=et(1);for(let $=1;$<pt.length;$++)for(let[F,I,ut]of[[0,.076,Un],[.076,.41,Pe],[.41,.924,Pe],[.924,1,Un]]){let nt=(Y,tt)=>Y===0?Q(tt):Ll(pt[Y],xt[Y],tt);i.quad(nt($-1,F),nt($,F),nt($,I),nt($-1,I),ut)}L("metal");for(let $ of[.25,.32,.745,.792])A((F,I)=>G($+.016*I,-.092+1.184*F,.011),4,_e);if(yt(W(-.077,4.556,.019),.089,"#478982"),d){let[$,F,I]=G(.827,.5),ut=(nt,Y,tt,lt,vt,P)=>{let E=(H,st)=>[$+Y*Kt(nt)*H-tt*Wt(nt)*st,F+Y*Wt(nt)*H+tt*Kt(nt)*st,I+vt-Y*.38*Kt(nt)*H+lt*H+.012*(1-we(st))];for(let H of[-1,1]){let st=wt(P,H>0?1:.74);i.quad(E(0,0),E(.51,H),E(.85,.6*H),E(.75,0),st),i.tri(E(.75,0),E(.85,.6*H),E(1,0),st)}};L("cloth");for(let nt of[.298,1.44,3.76,4.73])ut(nt,.213,.056,.024,.043,"#80a054");for(let nt=0;nt<6;nt++)ut(Te*nt/6+.25,.135,.053,.046,.058,"#fff1c3");L("metal"),x([$,F,I+.092],.049,.049,.052,"#e5a52e")}L("leather");for(let $ of[-1,1]){let F=(I,ut)=>W(-.077+$*(.023+.44*I+.022*ut),4.556+.288*I+.037*I*I,.021);A(F,12,er),m||A((I,ut)=>W(-.077+$*(.025+.44*I+.007*ut),4.556+.288*I+.037*I*I,.028),12,_e),A((I,ut)=>Ll(F(1,ut),z($*(.697+.033*ut),4.953,.009),I),4,er)}}if(p||_||M||t.rugged){L("silk","chest");let z=p&&!r?"#612f36":R,G=D([[4.49,.448,.396,.043,wt(z,.39),0,.016,-.031],[4.567,.543,.554,.032,wt(z,.651),0,.012,-.066],[4.643,.593,.584,.033,wt(z,1.144),0,.018,-.066],[4.696,.616,.541,.032,wt(z,.719),0,.017,-.059],[4.725,.628,.513,.031,wt(z,.53),0,.016,-.057],[4.794,.684,.564,.024,wt(z,.963),0,.014,-.057],[4.856,.731,.557,.024,wt(z,1.14),0,.025,-.052],[4.895,.699,.507,.019,wt(z,.812),0,.015,-.048],[4.934,.664,.459,.012,wt(z,.492),0,.016,-.044],[5.01,.674,.477,.018,wt(z,1.067),0,.013,-.038],[5.078,.578,.451,0,wt(z,1.28),0,.017,-.034],[5.15,.474,.378,0,wt(z,1.061),0,.014,-.023],[5.192,.326,.318,-.009,wt(z,.638),0,.01,-.017],[5.209,.158,.152,-.027,wt(z,.488)]],S,6,!1,(et,pt)=>{let xt=Math.max(0,1-(pt-4.49)*1.31);return Wt(et+.156)*.144*xt+.106*Wt(et)**4*xt+.043*Wt(et*2-pt*4.068)+.026*Kt(et*3-.387)*xt},.89);if(dt(G,et=>4.609+.009*Wt(4*et),.019,r?"#437e7e":wt(z,1.49),.011),_){L("leather","chest");for(let et of[4.62,4.827]){let pt=(xt,$,F=0)=>G(xt-.5,et+.079*$+.022*Wt(4*xt),.023+F);A(pt,14,wt(Pe,.86));for(let xt of[.045,.843])A(($,F)=>pt($,xt+.102*F,.006),14,Un);L("metal","chest");for(let xt of[-1,1])x(pt(.5+xt*.399,.46,.024),.03,.036,.026,_e);if(!m){for(let xt of[1,-1])A(($,F)=>pt(.5+xt*(.074+.024*F),-.16+$*1.31,.022),5,_e);for(let xt of[-.191,1.08])A(($,F)=>pt(.409+.182*$,xt+F*.116,.022),4,_e)}L("leather","chest")}}else L("metal","chest"),yt(G(-.44,4.669,.031),r?.168:.139,"#6ab5af")}if((r||_)&&!y&&!t.marine){L("cloth","cape");let z=($,F,I=0)=>[($-.5)*((r?1.286:1.227)+.186*F)-.044*F,4.956-.126*(2*$-1)**2-F*((r?2.093:.992)-.31*we($-.5)+.103*Wt($*9))+.396*hn(0,1-we($-.5)*9)*F**7,-.325-(r?.923:.456)*F-(_?.05*we($-.5):0)-.023*F*Wt($*33+1.74*F)-.063*Wt(F*Re)-(.024+.085*F)*Kt($*Re*6+F)-I],G="#ffdc91",Q="#fff1ba",et="#c38b44",pt=t.uniform?e(t.uniform[0],"#ffffff",.05):"#126d71",xt=[0,.16,.32,.49,.62,.78,.82,.86,.916,.954,.98,1];for(let $=0;$<22;$++)for(let F=1;F<xt.length;F++){let I=(Y,tt)=>z(($+Y)/22,xt[F-1+tt]),ut=r?F===9?G:F>9||$===0||$===21?ci:F===8?s:wt(pt,.594+.665*(F/10)+.243*Kt(.822*$+xt[F])):$===0||$===21?O:F===9?w:F>9?ci:wt(R,.54+.43*(F/10)+.12*Kt(.822*$)),nt=(Y,tt)=>wt(ut,.953-.127*(F===1)+.185*Kt(.863*(Y+$)+.6*xt[F-1+tt]));i.quad(I(0,0),I(0,1),I(1,1),I(1,0),[nt(0,0),nt(0,1),nt(1,1),nt(1,0)])}if(r){L("silk","cape");let $=(F,I,ut=.018)=>z(.5+F*.722,.439-I*.521,ut);for(let[F,I,ut]of[[.356,.029,G],[.316,.013,et]])A((nt,Y)=>$(Wt(Te*nt)*(F+Y*I),Kt(Te*nt)*(F+Y*I)),56,ut);for(let F=0;F<8;F++){let I=F*Re/4,ut=F%2?.313:.508,nt=(Y,tt)=>$(ut*Y*Wt(I)+Kt(I)*tt*.094,ut*Y*Kt(I)-Wt(I)*tt*.094,.028);for(let Y of[-1,1])A((tt,lt)=>nt(tt,Y*lt*(1-tt)),11,Y===1?Q:et)}for(let F=0;F<10;F++){let I=F*Te/10,ut=I+Te/10,nt=Y=>$(.082*Wt(Y),.082*Kt(Y),.047);i.tri($(0,0,.064),nt(I),nt(ut),F<4?"#7dc2ac":"#214051")}for(let F of[-1,1]){let I=(ut,nt,Y=.016)=>z(.5+F*(.451-ut),nt,Y);A((ut,nt)=>I(nt*.011,.091+.84*ut),19,et);for(let[ut,nt]of[[.083,.797],[.189,.854]]){let Y=(tt,lt)=>I(ut+tt,nt+lt,.024);i.tri(Y(0,-.094),Y(-.051,0),Y(0,.063),G),i.tri(Y(0,-.094),Y(.051,0),Y(0,.063),et)}}}}L("leather");let X=D([[3.077,.638,.452,-.017,er,0,0,-.026],[3.15,.653,.457,-.011,wt(Pe,.81),0,.007,-.018],[3.237,.638,.461,-.009,Pe,0,.012,.037],[3.342,.607,.418,-.01,Ce,0,.007,.017],[3.471,V+.078,.398,-.004,er,0,.008,.006],[3.564,V+.086,.391,-.009,Pe],[3.663,V+.074,.394,-.018,Ce,0,.011,.007],[3.703,V+.062,.381,-.012,Ce],[3.761,V-.024,.33,-.021]],S,5,!1,null,.744);dt(X,z=>3.224-.05*Wt(z),.014,wt(Un,.923),.017),dt(X,z=>3.337+.085*Wt(z),.176,Pe,.028);for(let z of[3.352,3.479])dt(X,G=>z+.085*Wt(G),.012,Un,.038);L("metal");let ct=(z,G)=>X(z,3.431+G+.081*z,.061);for(let z of[-1,1]){L("leather");for(let G of[.354,1.322])A((Q,et)=>X(z*(G+et*.093),3.266+.297*Q+.063*z,.049),6,G>1?Pe:Ce);L("metal"),A((G,Q)=>ct(z*(.237+.056*Q),-.134+G*.268),6,_e),A((G,Q)=>ct((G-.5)*.585,z*(.096+.035*Q)),7,wt(_e,z===1?1.19:.87));for(let G=0;G<3;G++)x(ct(z*(.453+.211*G),0),.024,.026,.02,G===1?er:_e,6,4)}if(A((z,G)=>ct(-.24+.282*z,G*.037),4,ia),r||_||u){L("leather");let z=_?1:-1,G=(Q,et,pt=0)=>{let xt=2.944+et*.575+.044*Q**4*(1-et),$=z*(.789+.297*Q+.039*(1-et)),F=pt+.126+.038*Wt(et*Re)-.044*Q**4-.039*(.5-et)**2;return[(.663+F)*Wt($),xt+.041*Q,(.473+F)*Kt($)+.037]};for(let Q of[-1,1])A((et,pt)=>G(Q,et,-pt*.169),7,Q<0?Ce:Pe),A((et,pt)=>G(2*et-1,(1+Q)*.5,-pt*.169),7,Pe);for(let Q=-4;Q<4;Q++){let et=(xt,$)=>G((Q+$)/4,xt),pt=(xt,$,F=0)=>{let I=(Q+$)/4;return G(I,.517+.124*I*I+.489*xt*(1-.251*I*I),.037-.031*xt+F)};A(et,7,wt(Pe,1-.047*we(Q+.5))),A(pt,5,wt(Un,1-.071*we(Q+.5))),A((xt,$)=>pt(.069*xt,$,.006),2,Ce)}A((Q,et)=>G(1.007,.118+.69*et,.011-Q*.14),6,wt(Ce,.91));for(let Q of[-.78,.78])A((et,pt)=>G(Q+pt*.034,.055+et*.564,.012),7,Ce);if(!m)for(let Q=0;Q<16;Q++)A((et,pt)=>{let xt=(Q+et*.616)/8-1;return G(xt,.593+.107*xt*xt+.014*pt,.043)},1,wt(w,.893));A((Q,et)=>G((et-.5)*.473,.263+Q*.577,.043),6,Ce),A((Q,et)=>G((et-.5)*.421,.257+Q*.133,.053),3,Un),L("metal"),x(G(0,.43,.056),.044,.049,.033,_e)}for(let z of[-1,1]){let G=z>0?"+":"-",Q="leg"+G,et="arm"+G,pt="hand"+G;L("suede",Q);let xt=v||t.rugged,$=v?"#613a2d":t.draped?"#544352":"#292637",F=xt?.246:.206,I=xt?.277:.226,ut=D([[.908,.153,.144,.004,na,.36*z],[1.117,.162,.181,.009,$,.36*z,.014],[1.301,.171,.185,.03,wt($,.61),.351*z,.006],[1.363,.198,.242,.051,$,.354*z,.021,.021],[1.435,.198,.227,.055,wt($,.76),.351*z,.016,-.021],[1.492,F*.944,I,.056,$,.35*z,.022,.013],[1.54,F*.937,I*.818,.087,wt($,.81),.353*z,.016,.029],[1.637,F,I,.07,wt($,1.2),.35*z,.018,.022],[1.812,F,I,.055,wt($,.87),.35*z,.017,-.042],[1.868,F-.009,I,.045,wt($,.842),.346*z,.016,-.044],[1.935,F+.023,I+.019,.041,$,.347*z,.021,-.054],[1.979,F+.011,I+.025,.041,wt($,.89),.352*z,.013,-.063],[2.096,F+.027,I+.051,.027,wt($,1.17),.354*z,.013],[2.356,F+.046,I+.068,-.009,$,.35*z,.017],[2.71,xt?.316:.282,xt?.339:.295,-.012,wt($,.78),.334*z,.021],[2.917,.264,.307,-.012,wt($,.62),.299*z,.013],[3.055,.23,.283,-.011,$,.293*z,.007],[3.184,.234,.296,-.009,$,.265*z],[3.259,.13,.179,0,null,.225*z]],b,5,xt,(at,rt)=>(p?.049:.114)*Wt(at*z+rt*5)*hn(0,1-we(rt-1.884)*2.46),.855);L(r?"suede":"cloth",Q);let nt=p?-.693:v?-.884:-.727,Y=_?1.577:p?2.278:v?2.529:M?2.108:2.47,tt=(at,rt,Mt=0)=>{let Lt=li(nt+.037*rt**2,4.211-.081*rt,at),Dt=(r?.466:_?.203:.109)*at+.055*Wt(7*at+.795*z),Ot=(p||_?.062:.048)*z*Kt(at*Re*1.68),k=li(3.291,Y-Dt+Ot+.069*Wt(11*at+.143*z)-.081*we(Wt(8*at-.913)),rt),ot=ut(z*Lt,k,Mt+.076+(v?.082:_?.123:.147)*rt*rt+.022*Wt(at*32));ot[0]+=z*(.021*rt*rt+.026*Wt(at*19)*rt),ot[2]+=.031*rt*Wt(at*28+.3*rt);let Z=Di(1,hn(0,(k-3.077)/.194)),mt=z*(.033+(.619-.107*Z)*Wt(at*Re)),At=(.443-.098*Z)*Kt(at*Re),Ct=hn(0,Di(1,(k-2.664)*2.4)),Xt=Di(1,we(.5-at)*2)**3,re=Ct+(1-Ct)*Xt*hn(0,Di(1,(k-2.476)*3.01));return[li(ot[0],mt,re),k,li(ot[2],At+Math.sign(At)*Mt,re)]},lt=r?22:m?9:16,vt=[0,.122,.25,.393,.52,.67,.82,.861,.98,1];for(let at=0;at<lt;at++)for(let rt=1;rt<vt.length;rt++){let Mt=(Ot,k)=>tt((at+Ot)/lt,vt[rt-1+k]),Lt=rt===7?p||_?w:wt(O,.71):rt===8?R:at<lt*.26&&p?s:at<lt*.18&&_?R:O,Dt=(Ot,k)=>{let ot=vt[rt-1+k],Z=(at+Ot)/lt*31+1.4*ot;return wt(Lt,.591+.413*Wt(1.73*ot)+.162*Kt(Z)+.123*Wt(2.13*Z))};i.quad(Mt(0,0),Mt(0,1),Mt(1,1),Mt(1,0),[Dt(0,0),Dt(0,1),Dt(1,1),Dt(1,0)])}if(p||_){for(let at of[.018,.043,.969])A((rt,Mt)=>tt(at+.01*Mt,rt,.022),14,w);if(!m)for(let at of[.065,.895]){let rt=(Mt,Lt,Dt=.024)=>tt(at+Mt,.748+Lt,Dt);i.tri(rt(0,-.112),rt(.037,0),rt(0,.078),ia),i.tri(rt(0,-.112),rt(-.037,0),rt(0,.078),w)}for(let at=1;at<lt;at++){let rt=at/lt;i.tri(tt(rt-.026,.856,.022),tt(rt,.808,.023),tt(rt+.026,.856,.022),w)}}let P=p?"#3e2827":v?"#66432e":"#473134",E=v?"#835737":"#704335";L("leather",Q);let H=z*.36,st=D([[.007,0,0,.129,na,H],[.005,.162,.318,.134,na,H+z*.011],[.051,.177,.343,.143,na,H+z*.012],[.088,.179,.349,.15,wt(P,1.35),H+z*.011],[.117,.175,.345,.146,P,H+z*.011],[.173,.17,.332,.138,P,H+z*.017],[.225,.161,.28,.097,P,H+z*.013],[.252,.16,.241,.062,wt(P,.81),H+z*.006],[.339,.151,.181,.002,P,H,.007,.015],[.411,.176,.194,.006,wt(P,.68),H,.016,.018],[.487,.154,.166,-.013,P,H,.008,.008],[.622,.16,.162,-.026,P,H],[.907,.199,.207,-.021,P,H],[1.08,.212,.219,-.009,wt(P,.82),H],[1.182,.218,.228,.007,P,H],[1.239,.148,.157,.019,null,H]],b,5),gt=v?Un:Pe,_t=D([[.862,.194,.196,-.018,Ce,H],[.893,.234,.231,-.015,wt(gt,.72),H,.009,-.044],[1.003,.266,.257,-.011,gt,H,.013,-.029],[1.114,.239,.251,.012,wt(gt,.86),H,.006,.039],[1.233,.269,.282,.023,gt,H,.018,.036],[1.326,.251,.27,.036,Ce,H,.003,.062],[1.343,.146,.139,.019,null,H]],b,5,!1,(at,rt)=>.102*Wt(at*z-.48)*(.721+.167*Kt(rt*6.51)));if(dt(_t,1.274,.018,v?Pe:_e,.017,b),!v){A((at,rt)=>st(-.288+rt*.576,.298+.565*at,.012),8,Ce),A((at,rt)=>st((at-.5)*2.953,.168+.072*Kt((at-.5)*3.1)+.014*rt,.012),14,wt(Un,.972));for(let at=0;at<4;at++)for(let rt of[-1,1])A((Mt,Lt)=>st(rt*(Mt-.5)*1.19,.448+.112*at+.093*Mt+.029*Lt,.036),7,E),x(st(rt*.584,.477+.109*at,.033),.015,.021,.018,_e,5,3)}if(dt(_t,at=>1.068+.054*Wt(at),.067,Ce,.022,b),v)for(let at=0;at<4;at++)dt(st,rt=>.498+at*.091+.059*Wt(rt+Re*at),.051,E,.019+.009*(at%2),b);if(dt(st,at=>.272+.041*Kt(at-z*.741),.046,Ce,.019,b),x(st(z*1.027,.339,.033),.032,.033,.039,_e),L("metal",Q),x(_t(z*1.19,1.173,.031),.021,.051,.047,_e),p){let at=(rt,Mt,Lt=0)=>{let Dt=ut(1.213*rt,1.324+.524*Mt-.128*(1-we(rt))*(1-Mt)-.073*we(rt)*Mt,Lt+.038+.046*(1-we(rt))-.017*Mt);return Dt[2]=.057+(.32+.031*Wt(Mt*Re)+Lt)*(1-.619*we(rt)),Dt};for(let rt=-4;rt<4;rt++){A((Mt,Lt)=>at((rt+Lt)/4,Mt),9,we(rt+.5)>3?tr:n);for(let Mt of[.042,.905])A((Lt,Dt)=>at((rt+Dt)/4,Mt+.052*Lt,.013),2,_e)}for(let rt of[-1,1])i.tri(at(rt*.263,.631,.022),at(0,.881,.022),at(0,.431,.022),rt<0?w:ia),x(at(rt*.777,.511,.02),.018,.021,.016,_e,6,4)}let It=v?l:_?O:p?wt(n,.76):R,bt=u&&v?null:It;L(v?"skin":"cloth",et);let Et=D([[3.612,.143,.153,.012,It,z*1.003],[3.756,.174,.173,-.024,It,z*.973],[3.842,.166,.189,-.068,It,z*.955],[3.946,.169,.159,-.041,It,z*.947,.009],[4.059,v?.209:.184,v?.223:.21,-.019,It,z*.917,.009],[4.247,v?.229:.22,v?.254:.242,-.015,It,z*.889,.009],[4.389,.207,.218,-.033,It,z*.849,.008],[4.542,.249,.262,-.029,bt,z*.821],[4.702,.277,.292,-.013,bt,z*.787],[4.816,.244,.257,-.01,bt,z*.753],[4.896,.156,.171,-.03,bt,z*.707],[4.91,.04,.034,-.02,null,z*.674]],b,5);if(u||!v){L("cloth",et);let at=v?4.344:3.892,rt=_?R:O,Mt=[[0,.008,R],[.031,.054,w],[.074,.067,rt],[.153,.079,rt],[.173,.026,wt(rt,.61)],[.224,.054,rt],[.316,.036,rt],[.407,.047,rt],[.485,.051,rt],[.536,.045,rt],[.571,.028,rt]];for(let Lt=1;Lt<Mt.length;Lt++)A((Dt,Ot)=>{let[k,ot]=Mt[Lt-1+Ot],Z=hn(0,-Wt(Dt*Te)*z),mt=ot*(.95-.61*Z)+.01*Wt(18*Dt);return Et(Dt*Te,Di(4.902,at+k*(v?1.018:1)+.036*Kt(Te*Dt)+.042*Wt(Dt*Te*z+7*k)),mt)},b,Mt[Lt-1][2]);if(v){let Lt=Dt=>Et(Dt*Te,Di(4.902,at+.581278+.036*Kt(Te*Dt)+.042*Wt(Dt*Te*z+3.997)),.028*(.95-.61*hn(0,-Wt(Te*Dt)*z))+.01*Wt(18*Dt));A((Dt,Ot)=>Ot?[z*.641,4.954,-.019]:Lt(Dt),b,O)}}if(p||_){let at=_?.342:z===1?.354:.319,rt=_?4.247:z===1?4.351:4.503,Mt=_?5.019:z===1?5.054:5.012;L(_?"silk":"suede",_?et:"pauldron"+G);let Lt=_?R:ci,Dt=D([[rt-.03,.224,.257,-.022,ci,z*.856,.008,.047],[rt,at+.051,at+.054,-.023,Lt,z*.857,.009,.042],[rt+.066,at+.038,at+.045,-.02,w,z*.858,.009,.041],[rt+.104,at+.029,at+.037,-.02,Lt,z*.833,.009,.032],[Mt-.249,at+.056,at+.051,-.017,wt(Lt,1.19),z*.782,.006,.036],[Mt-.129,at,at+.018,-.022,_?R:n,z*.726,.014,.026],[Mt-.056,at*.887,at*.731,-.014,Lt,z*.653,.016,.013],[Mt,.238,.226,-.01,Lt,z*.588],[Mt-.032,.008,.006,-.013,null,z*.558]],b,6,!1,(Ot,k)=>((_?.143:.102)*Kt(Ot+z*1.02)+.04*Kt(Ot*2-z*.35))*hn(0,1-(k-rt)*1.811));if(_){dt(Dt,rt+.152,.03,w,.02,b);for(let Ot=0;Ot<b;Ot++){let k=Te*Ot/b,ot=(Z,mt)=>Dt(k+Te*Z/b,rt+mt,.03);i.tri(ot(-.357,.167),ot(0,.229),ot(.357,.167),w)}}else{L("suede","pauldron"+G);let Ot=(k,ot,Z=0)=>{let mt=2*k-1;return Dt(z*(1.143+1.596*mt),li(rt+.159+.112*we(mt),Mt-.074-.086*mt*mt,ot),.048+Z+.048*(1-we(mt)))};for(let k of[0,1])A((ot,Z)=>Ot(ot,k,-.113*Z),18,k?ci:Ce),A((ot,Z)=>Ot(k,ot,-.061*Z),4,ci);for(let k=0;k<5;k++)A((ot,Z)=>Ot(ot,(k+Z)/5),18,wt(n,.743+k*.109));if(A((k,ot)=>Ot(k,.822+.146*ot,.006),18,wt(tr,1.25)),L("metal","pauldron"+G),A((k,ot)=>Ot(k,.09*ot,.013),18,wt(w,.752)),m||A((k,ot)=>Ot(k,.753+.026*ot,.012),18,wt(_e,.795)),r&&z===1)for(let k=0;k<3;k++){let ot=.246+.064*k,Z=(mt,At)=>Ot(ot+.029*mt,.37+At*.137,.014);i.tri(Z(-1,0),Z(0,1),Z(0,-1),w),i.tri(Z(1,0),Z(0,1),Z(0,-1),_e)}for(let k=0;k<3;k++)x(Dt((.181+.766*k)*z,rt+.109,.011),.028,.031,.026,_e,6,3)}}let Nt=p?Ce:l;L("leather",et);let St=D([[2.996,.117,.148,.126,er,z*1.035],[3.052,.136,.159,.107,Pe,z*1.036],[3.191,.156,.163,.089,P,z*1.033,.012,.011],[3.257,.159,.164,.061,Pe,z*1.031,.01,-.013],[3.432,.19,.198,.033,P,z*1.012,.006,.023],[3.569,.21,.209,.013,Pe,z*.995,.012,.052],[3.662,.209,.213,-.007,Ce,z*.992,.003,.041],[3.713,.148,.136,-.01,null,z*.99]],b,5);if(r||_){L("suede",et);let at=(rt,Mt,Lt=0)=>St(rt+z*.56,3.157+.437*Mt+.064*we(rt),.028+.036*(1-we(rt))+Lt);for(let rt=-3;rt<3;rt++)A((Mt,Lt)=>at((rt+Lt)*.269,Mt),5,wt(r?n:R,1-.15*we(rt+.5)));for(let rt of[.051,.873])A((Mt,Lt)=>at((Mt-.5)*1.611,rt+.032*Lt,.019),6,w);for(let rt of[-1,1])i.tri(at(rt*.376,.463,.019),at(0,.678,.02),at(0,.183,.014),rt===1?w:_e);L("leather",et)}for(let at of[3.098,3.503])dt(St,rt=>at+.062*Kt(rt),.074,v?Pe:Ce,.023,b);for(let at=0;at<3;at++)x(St(1.247*z,3.178+at*.171,.014),.024,.028,.028,_e,6,3);let Pt=p;L(Pt?"leather":"skin",pt),D([[2.704,.071,.127,.16,Nt,z*1.035],[2.779,.096,.17,.158,Nt,z*1.055],[2.904,.099,.167,.147,Nt,z*1.055],[2.999,.1,.133,.13,Nt,z*1.041],[3.073,.099,.123,.121,null,z*1.035]],r?10:7),r&&x([z*1.138,2.869,.134],.022,.066,.073,_e,8,3),L(!Pt||r?"skin":"leather","fingers"+G);for(let at=0;at<4;at++){let rt=.274-.079*at,Mt=2.473+.029*we(at-1)+.023*(at===3),Lt=r?l:Pt?Ce:l;D([[Mt,.007,.008,rt+.014,Lt,z*.928],[Mt+.031,.029,.03,rt+.014,Lt,z*.946],[Mt+.101,.032,.034,rt+.014,wt(Lt,.87),z*1.009],[2.717,.04,.04,rt,Pt?Ce:Lt,z*1.048],[2.775,.029,.031,rt-.005,null,z*1.049]],r?7:5)}L(Pt?"leather":"skin",pt),D([[2.636,.01,.012,.309,Nt,z*.922],[2.729,.045,.043,.322,Nt,z*.935],[2.824,.057,.051,.302,Nt,z*.973],[2.936,.051,.065,.231,null,z*1.033]],r?8:6)}}var{sin:nr,cos:sa,PI:ra,pow:s_,abs:Lr,exp:lf,sqrt:_x,min:r_,max:hf}=Math,Nn=(i,t,e)=>new Rt(i).lerp(new Rt(t),e);function Dl(i){let{hero:t,female:e,job:n,seed:s,youth:r,elder:o}=i,a=!e&&!r,l=(e?.961:t?1.005:1.003+.014*(s%6))*(r?1.018:1),h=a&&(t||o||n!=="gardener"&&s%4===2),m=!t&&["human","dwarf","giant","broad","slender","reach","stride"].includes(i.kind)&&(n==="trader"&&e||n==="scholar"||i.rugged&&s%2===0),f=t||s%2===1?1:-1,c=e?157:t?155:152+(s%4-2)*3;return{square:a,width:l,beard:h,hood:m,side:f,eye:c}}function o_(i,t){let{skin:e,hair:n,iris:s,female:r,youth:o,elder:a,hero:l,seed:h}=i,{beard:m,hood:f,eye:c}=t,p=document.createElement("canvas"),_=l?768:i.plain?192:448;p.width=_,p.height=_*2;let g=p.getContext("2d"),d=(C,N,V)=>"#"+Nn(C,N,V).getHexString(),u=(C,N)=>"#"+new Rt(C).multiplyScalar(N).getHexString(),v=d(e,"#fff0c9",.26),y=d(e,"#ffe8bd",.17),M=d(e,"#a73d31",.54),T=u(d(e,"#662e39",.51),.59),R=d(e,"#b14b3e",.37),w=u(d(T,"#281824",.57),.59),O=d("#190f19",n,.043),S=u(d("#26161a",n,a?.45:.36),.59),b=(C,N,V=1)=>{g.globalAlpha=V,g.fillStyle=C,g.fill(new Path2D(N)),g.globalAlpha=1},L=(C,N,V,B,J,it=1)=>{g.fillStyle=C,g.globalAlpha=it,g.beginPath(),g.ellipse(N,V,B,J,0,0,2*ra),g.fill(),g.globalAlpha=1};function D(C,N,V,B,J,it=1,W=0){g.save(),g.translate(N,V),g.rotate(W),g.scale(B,J);let dt=g.createRadialGradient(0,0,0,0,0,1);dt.addColorStop(0,C),dt.addColorStop(1,C+"00"),g.fillStyle=dt,g.globalAlpha=it,g.fillRect(-1,-1,2,2),g.restore()}function x(C,N,...V){let B=g.createLinearGradient(0,C,0,N);return V.forEach((J,it)=>B.addColorStop(it/(V.length-1),J)),B}for(let C of[0,1]){g.setTransform(_/1e3,0,0,_/1e3,_*.5,C*_),g.fillStyle=x(93,995,T,e,e,R,e,u(e,.66)),g.fillRect(-500,0,1e3,1e3),D(y,-10,380,306,218,.61),D(T,0,269,399,138,f?.76:.25);for(let V of[-1,1]){let J=function(){return x(-24,30,d(S,n,.21),S,O)};if(g.save(),g.scale(V,1),b(T,"M249 355 L420 398 L425 900 L266 980 L206 883 L258 808 L226 719 L303 655 L318 567 L261 481Z",.36),b(v,"M57 584 L212 560 L292 559 L307 624 L216 662 L142 677 Z",.18),b(M,"M166 722 L294 630 L335 612 L312 662 L239 707 L215 833 Z",.142),D(M,226,645,163,106,.32,-.28),D(y,242,605,83,49,.461,-.25),D(T,180,521,147,95,.72,-.19),D(w,119,505,91,72,.57,-.37),b(T,"M42 424 L81 457 L283 408 L319 463 L249 515 L150 529 L74 515 L53 598 L21 610 Z",.24),b(y,"M91 412 L257 385 L268 407 L151 437 L73 449Z",.33),b(T,"M48 540 L73 611 L80 688 L49 714 L20 689Z",.24),b(M,"M77 690 Q131 725 157 798 L131 762Z",r?.083:.22),D(w,124,800,16,9,.31),g.save(),g.translate(c,520+(a?7:0)),g.scale(r?1.02:1,o?1.24:r?1.16:a?.81:1),g.rotate(r?-.112:l?-.084:.037*nr(h*12)),b(w,"M-93 2 Q-100 -34 -76 -43 Q-30 -58 70 -48 L94 -19 Q39 -48 -34 -36 Z",.51),C)b(O,"M-81 6 Q11 23 87 -10 Q36 43 -81 6"),b(d(R,y,.47),"M-66 -18 Q-31 -38 63 -21 Q21 0 -55 0Z",.68);else{let it="M-81 13 Q-63 -28 -1 -29 Q32 -32 79 -12 Q48 32 -3 31 Q-54 27 -81 13Z";g.save(),g.clip(new Path2D(it)),g.fillStyle=x(-33,31,"#694438","#cead91","#fff1d6","#e0b89c"),g.fillRect(-102,-50,204,100),g.translate(-4,l?-2:3),L("#201724",0,0,35,39),L(x(-32,33,"#120f1e","#15121a",s,d(s,"#f2ca78",.56)),0,0,29,33),L("#120e17",0,-2,16,20);for(let W=0;W<8;W++)L("#ffe8ad",21*sa(.5+W*.31),26*nr(.5+W*.31),1.1,2.1,.31);L("#fff5d7",-11*V,-7,5.7,5.7),L("#ffe8b3",13*V,9,2,2,.73),g.restore(),b(O,r?"M-88 16 Q-50 -55 57 -29 L97 -30 L73 -10 Q25 -30 -24 -22 Q-65 -17 -88 16":"M-85 15 Q-55 -41 14 -34 L95 -20 L67 -5 Q27 -30 -24 -23 Q-57 -20 -85 15"),b(w,"M-78 13 Q-4 53 79 -12 Q61 18 34 27 Q-39 46 -78 13",.83)}b(T,"M-80 23 Q-33 57 40 38 L9 51 Q-47 55 -80 23",.72),b(v,"M-45 36 L15 39 L50 29 Q22 56 -45 36",.49),(a||!r&&h%3===0)&&b(T,"M51 31 L119 5 L85 24 L121 27 L73 32 L103 44Z",.71),g.restore();let B=r?.045:l?-.112:i.job==="gardener"?.076:.052;g.translate(149,l?r?439:453:r?437:438+(V===1?9:-3)),g.rotate(B+(l?.032*V:.073*V)),g.scale(r?.907:.98,r?.64:l?1:.96),b(J(),"M-113 -6 Q-60 -13 16 -26 L78 -26 L137 17 L64 1 L-76 28 L-102 27 L-98 17Z"),b(S,"M-108 2 L-60 13 L64 -18 L115 12 L63 3 L-92 33Z"),g.restore()}D(y,-7,598,29,101,.67),b(R,"M-52 665 L-14 647 L51 653 L80 690 L41 719 L10 732 L-26 722 L-75 696Z",.69),b(T,"M-81 692 L-32 676 L17 684 L63 677 L77 692 L14 719 L-13 719Z",.82),b(w,"M-69 696 Q-55 678 -22 703 L-51 697 Z M23 704 Q58 681 72 696 L55 695Z"),D("#ffe4b1",-15,659,38,12,.67),b(T,"M-24 714 L15 719 L15 742 L-3 754 L-16 741Z",.41),g.save(),g.translate(0,793),g.scale(r?.8:m?1:.92,1),g.rotate(l?-.039:r?-.016:.018);let N=d(M,"#762838",r?.55:.32);if(b(N,"M-139 1 L-55 -19 L-18 -23 L0 -17 L24 -23 L73 -16 L133 -4 L34 11 L-50 9 Z",.84),b(d(N,e,.4),"M-111 6 L-47 9 L33 8 L106 1 L53 33 L-43 34Z"),r||i.job==="gardener"?(b("#4b1e25","M-143 -7 Q-64 4 -10 -3 Q74 1 148 -17 Q122 3 7 10 Q-97 11 -143 -7"),D(w,132,-12,21,9,.37,-.35),D(w,-128,-5,18,9,.37,.62)):b("#4a2021","M-145 -5 L-108 0 L-43 -3 L-3 1 L33 -4 L103 -3 L148 -13 L115 1 L42 8 L-6 13 L-47 7 L-125 8Z"),D("#ffce9e",-8,21,59,7,.59),g.restore(),D(w,0,850,98,21,.57),D(y,-9,908,126,66,.57),m||!r&&!o){b(S,"M-460 493 L-305 577 L-275 690 L-153 789 L-146 850 L-42 879 L-24 853 L18 853 L44 874 L135 851 L165 784 L274 700 L307 593 L426 535 L485 1010 L-464 1010Z",m?.83:l?.23:.097);for(let B=0;B<475;B++){let J=333*nr(491.14*B),it=696+292*Lr(sa(38.63*B+h));it>878-.42*Lr(J)&&Lr(J)<288&&L(w,J,it,1.2,3.7,.26)}}if(r){for(let V=0;V<19;V++){let B=(141+92*sa(V*114))*(V%2?1:-1),J=638+nr(V*24.4)*23;L(T,B,J,3.1,2.8,.33)}l&&L(w,-173,730,6.2,6.1,.73)}l&&(b(T,"M-203 367 L-164 486 L-173 487Z",.84),b(y,"M-212 352 L-193 399 L-172 486 L-187 453Z",.74))}let A=new zs(p);return A.colorSpace=ke,A.anisotropy=4,A}function uf(i,t){let e=Dl(t),{width:n,square:s,eye:r}=e,o=[[0,1,11,-7,0],[26,141,105,-218,0],[109,273,239,-367,0],[218,338,344,-448,0],[303,364,388,-462,0],[379,362,393,-465,0],[421,366,397,-462,0],[453,364,409,-456,0],[481,362,395,-449,11],[503,356,382,-433,18],[523,354,378,-417,29],[546,353,381,-405,43],[571,357,390,-397,52],[607,362,397,-378,76],[633,359,397,-357,94],[655,354,392,-338,109],[673,349,388,-314,111],[689,348,382,-299,89],[708,345,379,-283,44],[723,339,381,-265,19],[744,333,389,-235,6],[774,325,392,-203,0],[789,322,396,-191,0],[799,320,390,-181,0],[817,317,394,-159,0],[845,304,375,-124,0],[875,288,379,-76,0],[918,242,389,-7,0],[966,168,373,108,0],[990,107,346,182,0],[1e3,1,264,257,0]],a={571:[357,388,-397],607:[361,391,-378],633:[360,390,-357],655:[356,388,-336],673:[352,386,-318],689:[348,384,-301],708:[343,382,-281],723:[339,381,-265],744:[333,380,-241],774:[323,379,-206],789:[317,378,-187],799:[312,377,-174],817:[302,375,-149],845:[281,372,-106],875:[252,369,-54],918:[197,362,23],966:[131,344,116],990:[81,316,193]},l=([f,c,p,_,g],d)=>{let u=ra*(2*d-1),v=Math.sign(u)*ra*s_(Lr(u)/ra,1.38),y=r_(1,hf(0,(f-620)/350));!e.beard&&f>570&&f<1e3&&a[f]&&([c,p,_]=a[f]);let M=c*(1+y*(s?e.beard?.021:.029:t.hero?-.222:-.265))*nr(v)*n,T=Lr(M),R=6.225-915e-6*f+(s?0:.062*y**1.19),w=sa(v),S=(p+_)*.5+(p-_)*w*.5;if(w>0){let b=(D,x,A,C)=>lf(-(((T-D)/A)**2+((f-x)/C)**2)),L=1-lf(-((w/.47)**2));S+=L*(s?42:26)*nr(v)**2,S+=g*(s?t.job==="gardener"?.76:1:.684)*hf(0,1-(T/(f<648?58:t.job==="gardener"?91:72))**1.42),S+=(s?34:23)*b(61,685,20,24)-14*b(45,697,16,10),S+=(s?23:11)*b(r,450,104,34)-29*b(r,515,101,53),S+=19*b(r,522,69,26)+14*b(226,586,112,81)-8*b(219,733,69,130),S+=(s?13:9)*b(26,771,92,37)+11*b(28,811,86,18),S-=6*b(36,795,93,9),S+=12*b(0,914,101,53)-8*b(0,851,81,24)}return[M*915e-6,R,S*915e-6,.5+(w>0?M:M<0?-449:449)*.001,1-f*.001]},h=t.hero?80:t.plain?28:52;i.part("face","head");let m;for(let f of o){let c=Array.from({length:h+1},(p,_)=>l(f,_/h));if(m)for(let p=0;p<h;p++)i.quad(m[p],c[p],c[p+1],m[p+1],"#ffffff");m=c}return o_(t,e)}var{PI:We,sin:Gt,cos:ie,abs:Fn,sqrt:a_,max:hi,min:Ul}=Math,xe=2*We,ir="#c08a4a",ff="#f3d594";function un(i,t){return new Rt(i).multiplyScalar(t)}function Nl(i,t,e,n,s){let r=1-s;return i.map((o,a)=>r**3*o+3*r*r*s*t[a]+3*r*s*s*e[a]+s**3*n[a])}function df(i,t){let{hero:e,skin:n,hair:s,female:r,elder:o,seed:a,job:l,east:h}=t,{width:m,side:f,beard:c,hood:p}=Dl(t),_=p&&r,g=_?"#c3b7a7":o?"#958c83":e?t.uniform?Nn(s,"#46201b",.14):r?"#54242c":"#753824":Nn(s,"#46201b",.26),d=Nn(g,"#140f1c",_?.34:.45),u=Nn(g,_?"#fff5ea":e?t.uniform?Nn(s,"#ffd9a8",.55):r?"#b36140":"#e89250":"#bb794f",_?.82:e?.389:.224),v=D=>i.part(D,"head");function y(D,x,A,C){let N;for(let V=0;V<=x;V++){let B=V/x,J=[];for(let it=0;it<=D;it++){let W=it/D;if(J.push([A(W,B),C(W,B)]),N&&it){let dt=[N[it-1],N[it],J[it],J[it-1]];i.quad(...dt.map(yt=>yt[0]),dt.map(yt=>yt[1]))}}N=J}}let M=(D,x,A,C,N,V,B,J=12,it=7)=>y(J,it,(W,dt)=>[D+C*Gt(We*dt)*Gt(xe*W),x-N*ie(We*dt),A+V*Gt(We*dt)*ie(xe*W)],(W,dt)=>un(B,.55+.65*dt));function T(D,x,A,C=10,N=5){let V,B;for(let J=0;J<=C;J++){let it=J/C,W=new q(...D(it)),dt=typeof x=="function"?x(it):x,yt=new q(...D(it+1e-4)).sub(new q(...D(it-1e-4))).normalize();B||(B=Fn(yt.y)<.93?new q(0,1,0):new q(1,0,0));let X=yt.clone().cross(B).normalize();B=X.clone().cross(yt).normalize();let ct=Array.from({length:N},(z,G)=>W.clone().addScaledVector(X,dt*ie(G*xe/N)).addScaledVector(B,dt*Gt(G*xe/N)).toArray());if(V)for(let z=0;z<N;z++){let G=(z+1)%N;i.quad(V[z],ct[z],ct[G],V[G],A)}V=ct}}let R=[[-1,-.06,.48],[-.76,.47,.66],[-.46,.76,.96],[-.35,.83,.82],[-.17,.914,1],[.04,1.02,1.04],[.38,.688,.81],[.84,.27,.61],[1,-.12,.52],[.16,-.73,.37]],w=[[-1,-.06,.53],[-.67,.62,.78],[-.28,.91,1.03],[.038,1,.89],[.52,.6,.7],[1,-.13,.54],[.05,-.77,.41]],O=[[-1,-.05,.55],[-.23,.97,1.02],[.59,.51,.78],[1,-.08,.53],[0,-.75,.44]];function S(D,x,A,C,N,V,B=d,J=.54,it=0,W=0){let dt=et=>Nl(D,x,A,C,et),yt=t.plain||N<.036?O:W&&e?R:w,X=yt.length,ct=t.plain?4:W?e?11:8:N<.04?5:e?8:6,z=[],G=new q(...V).normalize(),Q=null;for(let et=0;et<=ct;et++){let pt=et/ct,xt=new q(...dt(pt+1e-4)).sub(new q(...dt(pt-1e-4))).normalize(),$=G.clone().cross(xt).normalize();Q&&(Q.dot($)<0&&$.negate(),$.lerp(Q,.58).addScaledVector(xt,-.58*Q.dot(xt)).normalize()),Q=$;let F=$.clone().applyAxisAngle(xt,it*(pt-.31)),I=xt.clone().cross(F).normalize(),ut=N*(.36+.867*Gt(We*(.174+.826*pt)))*(1-pt**2.04)*Ul(1,.17+5*pt);z.push([new q(...dt(pt)),F,I,ut])}y(X,ct,(et,pt)=>{let[xt,$,F,I]=z[Math.round(pt*ct)],[ut,nt]=yt[Math.round(et*X)%X];return xt.clone().addScaledVector($,I*ut).addScaledVector(F,I*J*nt).toArray()},(et,pt)=>{let[xt,$,F]=yt[Math.round(et*X)%X],I=hi(0,$),ut=hi(0,1-Fn((pt-.36-.12*xt+.046*Gt(D[1]*57))*4.1)),nt=Fn(xt+.28)<.2?.21:.035,Y=I*(nt+ut*ut*.28)*(W?1:.49);return un(Nn(B,u,Y),F*(.58+.644*Gt(We*(.086+.91*pt))))})}for(let D of[-1,1]){v("skin");let x=D*.327*m;if(M(x,5.697,-.012,.062,.114,.068,Nn(n,"#993d2c",.19),9,5),M(x+D*.023,5.708,.03,.032,.071,.025,Nn(n,"#6f2827",.53),7,5),T(A=>[x+D*(.015+.026*Gt(A*We)),5.782-.117*A,.042+.013*ie(A*We)],A=>.015*(1-.6*A),n,6,4),e&&D===-1||r&&!p||l==="sailor"){v("metal");let A=x+D*.017;M(A,5.613,.028,.02,.021,.026,ff,7,4),T(C=>[A+.033*ie(C*xe),5.565+.052*Gt(C*xe),.028+.023*ie(C*xe)],.008,ir,12,4),e&&M(A,5.478,.028,.021,.048,.019,"#4dc3b5",7,4)}}v("hair");let b=(D,x)=>{let A=D*xe,C=ie(A),N=1.671-.71*C+.103*hi(0,1-Fn(C)*2)+.031*Gt(5*A),V=x*N,B=.48+.55*hi(0,-C),J=.5+.5*ie(A*17+2.3*x+Gt(7*A+x*5)),it=.5+.5*Gt(We*Ul(1,x*1.32)),W=p?0:(.031*J+.022)*it*B*hi(0,1-Fn(x-.54)*3.12);return[(.364*m+W)*Gt(A)*Gt(V),5.771+(.517+W)*ie(V),-.037+(.471+W)*ie(A)*Gt(V)]};y(e?48:t.plain||p?22:36,10,b,(D,x)=>un(d,(1.31-.41*x+.143*Gt(xe*17*D+x*3.1))*(.95+.19*ie(xe*D))));let L=l==="gardener"||!e&&(h||a%5===0);if(!p&&!(e&&r)){for(let x of[-1,1]){S([x*.265,6.039,.198],[x*.353,5.957,.146],[x*.347,5.765,.148],[x*.289,5.664,.178],.078,[x,0,.47],d,.45,-x*.49),S([x*.257,5.982,.211],[x*.346,5.892,.203],[x*.316,5.831,.178],[x*.303,5.732,.217],.036,[x,0,.47],g,.58,-x*.38);for(let A=0;A<3;A++){let C=5.94+A*.077;S([x*(.267-A*.038),C+.01,.212],[x*.458,C+.079,.047],[x*.399,C+.021,-.218],[x*(.215-A*.065),C-.182,-.379],.088,[x,.23,0],A===2?g:d,.49,.39*x,A===2)}for(let A=0;A<4;A++){let C=.134+A*.286,N=Gt(C),V=ie(C),B=x*N,J=.037*Gt(13*C+x),it=.043*ie(17*C-x);e?(S([B*.327,5.757,-.396*V],[B*.434,5.604,-.519*V],[B*.264+it,5.481,-.376*V],[B*.266-.039,5.366+.035*A+J,-.286*V],.083,[B,0,-V],d,.328,.525*x),S([B*.244,6.172,-.231*V],[B*.457+it,6.015,-.548*V],[B*.446,5.793+J,-.578*V],[B*.291+.067,5.654+.025*A+J,-.41*V],.117,[B,.248,-V],d,.52,.671*x)):S([B*.259,6.093,-.228*V],[B*.478+it,5.918,-.638*V],[B*.406,5.606,-.518*V],[B*.261+.054,5.391+.039*A+J,-.313*V],.119,[B,.113,-V],d,.478,.596*x,A%2===1)}S([x*.237,6.017,.233],[x*.323,6.027,.251],[x*.406,5.873,.111],[x*.37,5.864,-.12],.069,[x,.153,.619],d,.539,x*.634),e&&S([x*.176,6.067,.216],[x*.221,6.129,.374],[x*.336,5.962,.168],[x*.393,5.936,.05],.089,[x,.153,.613],d,.524,x*.646)}let D=(x,A,C,N,V,B=.55,J=g,it=.21,W=[0,.65,1])=>S(...[x,A,C,N].map(([dt,yt,X])=>[f*dt,yt,X]),V,[f*W[0],W[1],W[2]],J,B,f*it,1);if(L){for(let x=-2;x<=2;x++){let A=x*.124,C=.04*x*x-.022*x;S([A,6.018-C*.32,.219-.027*x*x],[A*1.081-.084,6.395-C,.256],[A+.062,6.346-C*.74,-.322],[A*.22,6.072,-.458],.124,[A,1,.16],x===1?d:g,.62,-A*.76,1)}D([-.268,5.896,.147],[-.303,6.162,.329],[-.084,6.144,.415],[.071,6.195,.224],.119,.697,d,-.38),D([-.124,5.987,.279],[-.049,6.206,.356],[.223,6.104,.387],[.357,5.97,.077],.115,.637,g,-.36),D([-.267,5.965,.09],[-.334,6.228,.241],[-.031,6.132,.443],[.183,6.171,.176],.101,.677,g,-.42),D([-.277,5.897,.186],[-.223,6.165,.379],[.013,5.992,.424],[.115,6.025,.335],.079,.581,d,-.57),D([-.162,5.977,.224],[-.153,6.049,.451],[.113,5.977,.394],[.079,5.844,.39],.039,.55,g,.32),t.plain||D([-.183,5.981,.23],[-.045,6.092,.447],[.082,6.053,.399],[.143,6.019,.352],.027,.68,g,-.45)}else{M(0,6.099,-.026,.359,.219,.377,d,14,7);for(let x of[-1,1]){let A=x*f;for(let C=0;C<3;C++){let N=C/2;S([A*(.288-.156*N),5.983+.143*N,.141],[A*(.437-.172*N),6.175+.153*N,-.039],[A*(.363-.14*N),6.012+.23*N,-.359],[A*(.167-.163*N),5.817+.092*N,-.491],.131,[A*(1-N),.41+N,-.48],C===1?g:d,.619,-A*.55,C===1)}S([A*.253,6.125,-.194],[A*.201,6.082,-.482],[A*.006,5.912,-.549],[-A*.149,5.738,-.492],.126,[A*.59,.21,-1],d,.49,-A*.55,1)}D([.104,6.175,.114],[.078,6.397,.127],[-.206,6.316,-.051],[-.245,6.101,-.377],.142,.65,g,.79,[0,1,-.16]),D([-.164,6.116,.246],[-.395,6.23,.247],[-.367,6.128,-.054],[-.411,6.168,-.221],.099,.53,d,.56,[-1,.682,.216]),D([.2,6.019,.186],[.312,6.358,-.015],[-.084,6.358,-.247],[-.317,6.163,-.33],.167,.59,d,.68,[0,1,.2]),D([.213,6.027,.172],[.21,6.415,.13],[-.177,6.329,-.034],[-.349,6.29,-.067],.144,.688,g,-.32,[0,1,.39]),D([.205,6.049,.221],[.072,6.443,.245],[-.27,6.18,.319],[-.458,6.258,.088],.156,.73,g,-.31),D([.167,6.053,.281],[.019,6.301,.372],[-.311,6.126,.302],[-.432,6.176,.168],.097,.63,d,-.24),D([.19,6.078,.281],[.098,6.236,.462],[-.214,6.012,.43],[-.414,6.116,.191],.099,.656,g,-.37),D([.208,6.064,.286],[.111,6.144,.46],[-.157,5.982,.466],[-.312,6.024,.361],.053,.636,d,-.37),D([.149,6.13,.249],[.195,6.007,.448],[-.079,6.066,.493],[-.123,5.926,.427],.046,.6,g,-.51),D([.171,6.081,.232],[.325,6.256,.272],[.359,6.062,.047],[.372,6.035,-.187],.138,.66,d,-.25,[.823,.84,.44]),D([.189,6.038,.198],[.268,6.15,.359],[.399,5.956,.135],[.374,5.941,-.133],.109,.67,g,-.25,[.54,.421,1]),D([.2,6.014,.237],[.264,6.031,.326],[.333,5.908,.166],[.382,5.919,.114],.057,.68,d,.5),t.plain||(D([.056,6.182,.269],[-.171,6.365,.256],[-.377,6.172,.078],[-.412,6.293,-.081],.039,.51,g,.31),D([-.166,6.073,.291],[-.357,6.202,.203],[-.408,6.071,.031],[-.431,6.135,-.138],.06,.53,g,-.42,[-1,.7,.4]),D([.14,6.128,.311],[.003,6.304,.464],[-.117,6.065,.462],[-.33,6.125,.323],.028,.56,g,.12),D([.239,6.11,.186],[.361,6.109,.125],[.386,5.912,-.079],[.332,5.911,-.31],.044,.54,g,-.23,[1,.52,.4]))}if(L||r){M(0,6.056,-.469,.166,.173,.148,d);for(let x=0;x<4;x++){let A=x*We*.5+.219,C=(N,V,B)=>[N*ie(A)-V*Gt(A),6.049+N*Gt(A)+V*ie(A),-.46+B];S(C(-.131,-.086,.073),C(-.22,.196,.024),C(.108,.239,-.186),C(.135,-.065,-.097),.11,[-Gt(A),ie(A),-1],g,.66,.424,1)}v("metal"),T(x=>[.177*ie(x*xe),6.029+.149*Gt(x*xe),-.389+.063*Gt(x*xe)],.021,ir,16,5),v("hair")}}if(e&&!r&&!t.marine){v("silk");let D=(x,A)=>{let C=xe*x,N=ie(C),V=Gt(C),B=.382+.015*Gt(We*A)+.005*Gt(2*xe*A+.9*V);return[B*V,5.796+.134*N+.093*A+.036*V-.018*Gt(A*We+C*2),-.045+(B+.088)*N]};y(50,7,D,(x,A)=>un("#992834",.73+.29*Gt(A*xe*1.8+3*Gt(8*x))+.19*A)),T(x=>D(x,.13),.004,"#c46d48",56,4),M(.232,5.734,-.426,.11,.081,.068,"#a02934",10,6);for(let x=0;x<2;x++){let A=C=>Nl([.216,5.732,-.425],[.38,5.657,-.474],[.328+.301*x,5.41+.416*x,-.61],[.468+.18*x,5.212+.309*x,-.48-.19*x],C);y(5,10,(C,N)=>{let[V,B,J]=A(N),it=C-.5;return[V+.105*it,B+it*.123*(x?-1:.33)+.086*it*it*N,J+it*.096+.019*Gt(xe*C+N)]},(C,N)=>un(x?"#862331":"#a62b32",.81+.29*ie(C*xe+N*5)))}v("metal"),T(x=>[.268+.059*Gt(x*xe),5.692+.047*ie(x*xe),-.466+.036*Gt(x*xe)],.013,ir,17,5),v("hair")}if(e&&r&&!t.marine){let D="#222435",x="#4b3025",A="#802336";for(let W of[-1,1])S([.197*W,5.978,.226],[.359*W,5.819,.221],[W*.222,5.639,.254],[W*.331,5.367,.319],.07,[W,.21,.65],g,.621,.588*W,1),S([.231*W,5.951,.224],[.37*W,5.819,.196],[W*.251,5.558,.234],[W*.222,5.484,.352],.03,[W,.21,.65],d,.539,.318*W),S([.259*W,5.972,-.117],[.416*W,5.745,-.219],[.304*W,5.446,-.107],[.407*W,5.196,-.201],.141,[W,0,0],g,.55,.73*W,1),S([.221*W,5.95,-.184],[.482*W,5.688,-.312],[.29*W,5.388,-.361],[.474*W,5.256,-.408],.135,[W,0,-.6],d,.54,.554*W,1),S([.243*W,5.928,-.125],[.433*W,5.692,-.124],[.289*W,5.442,-.01],[.366*W,5.241,-.098],.078,[W,.093,.368],g,.58,.627*W,1),S([.294*W,5.815,-.134],[.439*W,5.652,-.241],[.359*W,5.376,-.129],[.471*W,5.277,-.207],.069,[W,0,.077],g,.54,.679*W,1);for(let W=-3;W<=3;W++){let dt=.356*W,yt=Gt(dt),X=ie(dt),ct=.12*Gt(17*dt);S([.337*yt,5.993,-.351*X],[.389*yt+ct,5.73,-.617*X],[.419*yt+.12-ct,5.448,-.536*X],[.356*yt+.084-ct,5.204+.068*Gt(19*dt),-.381*X],.131,[yt,0,-X],W%2?d:g,.571,.593,1),W%2&&S([yt*.325,5.761,-.297*X],[yt*.445+.13,5.628,-.627*X],[yt*.462+.103,5.431,-.533*X],[yt*.412-.065,5.247,-.53*X],.058,[yt,0,-X],g,.607,.8,1)}S([-.191,5.997,.236],[-.169,5.872,.461],[.102,6.024,.432],[.183,5.819,.312],.059,[0,0,1],g,.53,-.47,1),S([-.182,5.972,.261],[-.097,5.846,.442],[.073,5.95,.373],[.114,5.818,.379],.024,[0,0,1],d,.66,-.27),v("silk");let C=(W,dt,yt)=>{let X=xe*W,ct=Gt(X),z=ie(X);return[ct*dt,5.965+.052*ct+.025*z+yt,-.044+z*(dt+.061)]};y(48,7,(W,dt)=>C(W,.371+.018*Gt(We*dt),-.049+.19*dt+.014*Gt(dt*We+xe*W)),(W,dt)=>un(A,.98+.26*Gt(W*9.4+dt*12))),y(48,10,(W,dt)=>{let yt=a_(1-dt*dt),X=W*xe;return[.393*yt*Gt(X),6.017+.369*dt+yt*(.052*Gt(X)+.025*ie(X)),-.044+.454*yt*ie(X)]},(W,dt)=>un(D,.61+.77*dt));let N=(W,dt)=>{let yt=W*xe,X=.5+.5*ie(yt*3-.19),ct=.354+.355*dt+.112*dt*(1-X)-.23*dt*dt*X;return C(W,ct,.072-.181*dt+.151*dt*dt+.343*dt**2.54*X)};v("leather"),y(72,12,N,(W,dt)=>un(D,.64+.52*dt+.22*ie(W*19))),T(W=>N(W,1),.025,x,84,7),v("silk"),T(W=>N(W,.998),.019,"#b98652",84,6),T(W=>N(W,.91),.006,ir,84,5),v("metal");let[V,B,J]=N(.012,.814);M(V,B,J+.012,.089,.098,.026,ir,10,5),M(V,B,J+.035,.067,.071,.018,"#163b48",10,5);for(let W=0;W<8;W++){let dt=(X,ct,z)=>[V+ct*Gt(X),B+ct*ie(X),J+z],yt=W*We/4;i.tri(dt(yt-.74,.021,.058),dt(yt+.74,.021,.058),dt(yt,W%2?.049:.09,.062),W%2?ir:ff)}M(V,B,J+.063,.02,.021,.017,"#34bcba",8,4),v("silk");let it=W=>Nl([-.478,6.02,.047],[-.642,6.57,.09],[-.38,6.607,-.327],[-.612,6.651,-.46],W);y(8,23,(W,dt)=>{let[yt,X,ct]=it(dt),z=2*W-1,G=z*.117*(1-.17*ie(53*dt))*Gt(We*dt)**.76;return[yt+G,X-.085*Fn(G)*4+.039*Gt(23*dt)*G,ct+.62*G]},(W,dt)=>un(Nn("#137e84","#7fc6b1",dt*dt),W<.5?.62:1.03)),T(it,W=>.01*(1-.92*W),"#deba73",21,5)}if(c){let D=(x,A)=>{let C=Fn(x),N=1-A,V=(.335*N+.216*A+.028*Gt(We*A))*Gt(x*1.54),J=(5.424+.317*C**1.418+.025*hi(0,1-Fn(x)*13))*N+(5.221+.218*C**2)*A,it=.036+.326*ie(1.515*x)+.042*Gt(A*We)-.054*A**3-.087*C*A;return[m*V,J,it]};y(e?36:20,7,(x,A)=>D(2*x-1,A),(x,A)=>un(d,.79-.39*A+.1*Gt(68*x))),M(0,5.371,.212,.22,.135,.136,d,14,6);for(let x=-4;x<=4;x++){let A=x*.215,C=D(A,0),N=D(A,.37),V=D(A*.948,.767),B=D(A*.812,1);B[1]+=.017*Gt(x*7)+.025*Fn(A)-.009,V[0]+=.021*Gt(x*7),B[0]*=.743,B[2]-=.017,C[2]-=.021,C[1]+=.008,N[2]+=.013*Gt(x*3.23),S(C,N,V,B,.064+.014*(1-Fn(A)),[A*1.45,-.1,1-Fn(A)],d,.487,.31,x%2===0&&e)}for(let x of[-1,1])S([.257*x,5.673,.005],[.341*x,5.548,-.064],[.278*x,5.422,.017],[x*.123,5.301,.223],.122,[x,-.436,0],d,.497,.23),S([.326*x,5.749,.106],[.354*x,5.589,.077],[.313*x,5.441,.209],[x*.112,5.321,.298],.077,[x,0,.431],d,.53,.49*x,1),S([.244*x,5.598,.153],[.312*x,5.535,.244],[.228*x,5.407,.329],[.071*x,5.282,.362],.071,[x,0,.58],d,.473,.453*x),S([.276*x,5.666,.125],[.376*x,5.578,.109],[.311*x,5.418,.256],[x*.134,5.274,.339],.073,[x,0,.433],d,.484,.69*x),S([.299*x,5.61,.186],[.291*x,5.53,.219],[.263*x,5.405,.34],[x*.107,5.286,.352],.059,[x,0,.717],d,.56,.63*x,1),S([.298*x,5.619,.155],[.299*x,5.568,.21],[.267*x,5.456,.292],[x*.231,5.439,.333],.041,[x,0,.7],d,.42,.221*x),S([.001*x,5.555,.355],[.053*x,5.558,.422],[.12*x,5.511,.388],[.204*x,5.474,.316],.047,[0,0,1],d,.661,.39*x,1),S([.009*x,5.548,.353],[.036*x,5.553,.407],[.125*x,5.507,.411],[.172*x,5.452,.329],.023,[0,0,1],d,.533,.56*x)}if(p){for(let C of[-1,1])S([C*.008,6.222,.14],[C*.091,6.045,.434],[C*.265,5.964,.34],[C*.275,5.672,.225],.093,[C*.41,.224,1],g,.607,.29*C,1),S([C*.048,6.154,.115],[C*.047,6.023,.432],[C*.236,5.928,.398],[C*.259,5.729,.259],.064,[C*.31,.29,1],d,.55,.59*C,1),S([C*.216,5.988,.196],[C*.299,5.757,.241],[C*.243,5.448,.271],[C*.346,5.214,.358],.088,[.47*C,0,1],d,.61,-.48*C,1),S([C*.251,5.946,.154],[C*.317,5.632,.297],[C*.236,5.451,.296],[C*.274,5.131+.066*C,.359],.062,[.41*C,0,1],g,.654,.48*C,1),S([C*.172,6.021,.178],[C*.264,5.848,.342],[C*.317,5.718,.345],[C*.234,5.443,.32],.038,[C*.327,0,1],g,.611,.481*C,1),S([C*.038,6.119,.21],[C*.079,6.049,.44],[C*.256,5.909,.397],[C*.247,5.823,.326],.024,[C*.4,.23,1],g,.646,.135);i.part("cloth","neck");let D=t.b?.culture==="roma"?"#412735":"#523650",x=[[4.934,.593,.495,.944],[5.118,.55,.495,1.02],[5.28,.545,.506,1.1],[5.37,.528,.567,1.081],[5.581,.474,.53,.986],[5.818,.457,.547,.923],[5.973,.428,.568,.777],[6.112,.388,.531,.58],[6.212,.33,.449,.353],[6.267,.268,.391,.12],[6.29,.226,.335,0],[6.343,.146,.196,0],[6.371,0,0,0]],A=(C,N,V=0)=>{let B=N*(x.length-1),J=hi(0,Ul(x.length-2,Math.floor(B))),it=B-J,[W,dt,yt,X]=x[J].map((Q,et)=>Q*(1-it)+x[J+1][et]*it),ct=X+(xe-2*X)*C,z=ie(ct),G=(.038*ie(ct*7+N*4)+.021*Gt(ct*4-N*5))*(1-N);return N>.9999?[0,6.371+V,-.07]:[(dt+G+V)*Gt(ct),W+.024*z-.054*hi(0,(N-.707)*3.4)*z,-.07+(yt+G+V)*z+.121*hi(0,z)**3]};y(34,12,A,(C,N)=>un(D,.58+.51*N+.129*Gt(C*41+4*N)+.09*ie(C*17-N*6))),y(34,12,(C,N)=>A(C,N,-.039),()=>un(D,.245));for(let C of[0,1]){let N=(V,B)=>A(C,V*.83333333,B);y(3,18,(V,B)=>N(B,-.04+.041*V),(V,B)=>un(D,.22+.42*V)),T(V=>N(V,-.013),.027,un(D,1.41),20,6),i.part("silk","neck"),T(V=>N(V,.022),.008,"#bb8856",20,4),i.part("cloth","neck")}}}var{PI:ca,sin:se,cos:vn,abs:sr,max:Bl,min:zl,acos:pf,atan2:Ur,hypot:la,floor:c_}=Math,l_=ca*2,Wn=i=>Bl(0,zl(1,i));function be(i,t,e){let n=Wn((e-i)/(t-i));return n*n*(3-2*n)}function h_({hero:i,female:t,job:e,kind:n,youth:s,elder:r}){return n==="stride"?{rise:.754*2.784,reach:0}:n==="reach"?{rise:0,reach:1.341}:n!=="human"||s||r?{rise:0,reach:0}:{rise:i?t?.238:.21:t?.185:e==="gardener"?.144:.177,reach:i?.102:t?.071:.095}}function _f(i,t,e,n){let{rise:s,reach:r}=t,o=n?s*Wn((i-.296)/2.784):s;return i+o-(e?r*Wn((4.52-i)/1.47):0)}function u_(i,t){if(!t.rise&&!t.reach)return;let{position:e,normal:n}=i.attributes,s=i.userData.bones;for(let r=0;r<e.count;r++){let o=e.getY(r),a=s[r],l=a.startsWith("arm")||a.startsWith("hand")||a.startsWith("fingers"),h=a.startsWith("leg");e.setY(r,_f(o,t,l,h));let m=h&&o>.296&&o<3.08?1+t.rise/2.784:l&&o>3.05&&o<4.52?1+t.reach/1.47:1;if(m!==1){let f=n.getX(r),c=n.getY(r)/m,p=n.getZ(r),_=1/(la(f,c,p)||1);n.setXYZ(r,f*_,c*_,p*_)}}}function f_(i,t){let e={},n=[];function s(f,c,p,_,g){let d=e[f]=new Qi;d.name=f;let u=f.startsWith("forearm")||f.startsWith("hand")||f.startsWith("fingers"),v=f.startsWith("shin")||f.startsWith("foot");return d.userData.anchor=new q(p,_f(_,t,u,v),g),d.position.copy(d.userData.anchor),c&&d.position.sub(c.userData.anchor),(c||i).add(d),d.userData.index=n.length,n.push(d),d}let r=s("hips",null,0,3.08,0),o=s("chest",r,0,3.48,0);s("head",o,0,5.21,0);let a=s("cape",o,0,4.87,-.325),l=s("hem",a,0,4.06,-.68);s("cape-",l,-.323,3.74,-.71),s("cape+",l,.323,3.74,-.71);let h=s("scarf",o,-.36,4.99,-.28);s("tip",h,-.95,4.62,-1.27);for(let f of[-1,1]){let c=f<0?"-":"+",p=s("thigh"+c,r,f*.335,3.08,0),_=s("shin"+c,p,f*.35,1.668,.07);s("foot"+c,_,f*.36,.296,0);let g=s("upper"+c,o,f*.755,4.765,0);s("plate"+c,o,f*.66,4.785,-.014);let d=s("forearm"+c,g,f*.951,3.853,-.06),u=s("hand"+c,d,f*1.035,3.05,.122);s("fingers"+c,u,f*1.048,2.717,.154)}i.updateMatrixWorld(!0);let m=new Bs(n);return i.bind(m),i.geometry.addEventListener("dispose",()=>m.dispose()),e}function d_(i,t,e){let n=i.userData.bones,s=i.attributes.position,r=s.count,o=new Uint16Array(4*r),a=new Float32Array(4*r),l=0;function h(m,f,c){o[l]=t[m].userData.index,a[l++]=1-c,c>0&&(o[l]=t[f].userData.index,a[l++]=c)}for(let m=0;m<r;m++){l=m*4;let f=s.getX(m),c=s.getY(m),p=s.getZ(m),_=f<0?"-":"+",g=n[m]||(c>5.19?"head":sr(f)>.761&&c>2.43?"arm"+_:c<2.96?"leg"+_:"torso");switch(g){case"head":case"eyes":h("head",null,0);break;case"neck":h("chest","head",be(4.96,5.39,c));break;case"torso":h("hips","chest",be(3.19,4.01,c));break;case"pauldron-":case"pauldron+":h("plate"+g.slice(-1),null,0);break;case"fingers-":case"fingers+":h("hand"+g.slice(-1),g,be(2.798,2.705,c));break;case"cape":c>4.56?h("chest","cape",be(4.88,4.56,c)):c>3.88?h("cape","hem",be(4.38,3.88,c)):h("hem","cape"+_,be(3.88,3.09,c)*be(.04,.53,sr(f)));break;case"scarf":p>-.93?h("chest","scarf",be(-.29,-.93,p)):h("scarf","tip",be(-.95,-1.97,p));break;case"arm-":case"arm+":{let d=g[3];if(c>4.35){let u=be(.492,.81,sr(f))*be(5.1,4.58,c);h("chest","upper"+d,Bl(u,be(4.78,4.4,c)))}else c>3.45?h("upper"+d,"forearm"+d,be(4.12,3.59,c)):h("forearm"+d,"hand"+d,be(3.19,2.945,c));break}case"leg-":case"leg+":{let d=g[3];c>2.19?h("hips","thigh"+d,be(3.154,2.72,c)):c>.82?h("thigh"+d,"shin"+d,be(1.95,1.386,c)):h("shin"+d,"foot"+d,be(.52,.214,c));break}case"skirt":case"skirt-":case"skirt+":{h("hips","thigh"+(g[5]||_),be(3.17,2.55,c));break}default:h(g,null,0)}}i.setAttribute("skinIndex",new Ti(o,4)),i.setAttribute("skinWeight",new le(a,4)),u_(i,e),delete i.userData.bones}var mf=[[0,1.268,0,-.259,-4.96],[.102,.762,0,-.018,-4.96],[.143,.559,0,0,-4.96],[.404,-.736,0,0,-4.96],[.483,-1.128,0,.246,-4.96],[.555,-1.485,0,.655,-4.96],[.618,-1.638,.131,.827,.14],[.729,-.943,.257,.639,12.51],[.855,.53,.17,.014,9.65],[.944,1.265,.102,-.266,3.62],[.977,1.337,.044,-.286,-.56],[1,1.268,0,-.259,-4.96]],p_=[[0,1.209,0,-.116,-19.3],[.048,.282,0,0,-19.3],[.104,-.798,0,.128,-19.3],[.157,-1.821,0,.823,-19.3],[.211,-2.418,.602,1.05,-.96],[.291,-2.309,1.118,1.343,4.15],[.397,-1.655,1.266,1.418,8.32],[.512,-.478,1.124,1.042,10.13],[.63,.514,.897,.461,6.44],[.747,1.339,.681,-.048,5.49],[.852,1.75,.369,-.251,.73],[.919,1.77,.237,-.29,-.57],[.968,1.634,.127,-.195,-7.34],[1,1.209,0,-.116,-19.3]];function gf(i,t,e){let n=1;for(;t[n][0]<i;)n++;let s=t[n-1],r=t[n],o=r[0]-s[0],a=(i-s[0])/o,l=a*a*(3-2*a);e.z=s[1]+(r[1]-s[1])*l+a*(1-a)*o*((1-a)*s[4]-a*r[4]),e.lift=s[2]+(r[2]-s[2])*l,e.pitch=s[3]+(r[3]-s[3])*l}var Fl=new q(1,0,0),Ol=new q(0,0,1),oa=new q,Dr=new Xe,aa=new Xe;function m_(i){let t=i["shin-"].position,e=i["foot-"].position;return{upLen:la(t.y,t.z),lowLen:la(e.y,e.z),highAngle:Ur(t.z,-t.y),lowAngle:Ur(-e.z,-e.y)}}function g_(i,t,e,n,s,r){let{upLen:o,lowLen:a,highAngle:l,lowAngle:h}=r,m=i["thigh"+t],f=i["shin"+t],c=i["foot"+t],p=n.pitch*s,_=.291*vn(p)+(p>0?.452:-.184)*se(p)+n.lift*s;oa.copy(m.position).applyQuaternion(i.hips.quaternion).add(i.hips.position);let g=e*n.lane-oa.x,d=p>0?.452:-.184,u=oa.y-_,v=n.z-oa.z+.291*se(p)+d*(1-vn(p)),y=Math.sqrt(g*g+u*u-.025*.025),M=zl(o+a-2e-4,la(y,v)),T=Ur(g,u)-Ur(e*.025,y),R=Ur(-v,y),w=R-pf((o*o+M*M-a*a)/(2*o*M))+l,O=R+pf((a*a+M*M-o*o)/(2*a*M))-h;aa.setFromAxisAngle(Ol,T).multiply(Dr.setFromAxisAngle(Fl,w)),m.quaternion.copy(i.hips.quaternion).invert().multiply(aa),f.rotation.x=O-w,aa.multiply(f.quaternion),c.rotation.set(p,e*n.yaw,0,"YXZ"),c.quaternion.premultiply(aa.invert())}function __(i,t,e){let n=new Xe,s=new Xe,r=new Xe,o=new q,a=new q,l=new q(0,1,0);return t?(o.set(-.29,-.701,.586),s.setFromAxisAngle(Fl,-ca/2).multiply(Dr.setFromAxisAngle(Ol,ca/2))):(e?o.set(-.401,-.804,.314):o.set(-.776,-.271,.479),s.setFromAxisAngle(Fl,e?-1.583:-2.684).multiply(Dr.setFromAxisAngle(l,e?-1.46:1.27))),n.setFromUnitVectors(a.copy(i["forearm-"].position).normalize(),o.normalize()),t?o.set(.699,.381,.367):e?o.set(.079,.061,.86):o.set(-.041,.824,.184),a.copy(i["hand-"].position).applyQuaternion(s).normalize(),s.premultiply(Dr.setFromUnitVectors(a,o.normalize())),s.premultiply(Dr.copy(n).invert()),r.setFromAxisAngle(Ol,t?.206:e?-.105:.087),{upper:n,elbow:s,palm:r}}function xf(i,t,e){let{hero:n,seed:s=0,elder:r}=e,o=e.job==="trader",a=e.job==="gardener",l=n?.531:a?.448:o?.332:e.job==="neighbor"?.482:.402,h=n?.343:a?.348:o?.355:.394,m=new Le,f=new Os(i,t);m.add(f);let c=h_(e),p=f_(f,c),_=m_(p),g=e.kind==="reach",d=e.kind==="stride";d_(i,p,c),i.computeBoundingSphere(),f.boundingSphere=i.boundingSphere.clone(),f.boundingSphere.radius+=1.42;let{hips:u,chest:v,head:y,scarf:M,tip:T,cape:R,hem:w}=p,O={},S={},b=1,L=__(p,n,o),D=m.userData;D.bones=p,D.stepScale=d?1.42:1,D.ground=0,D.trade=e.job,D.stride={value:0},D.gesture={value:0};let x=0;D.blink={get value(){return x},set value(V){x=Wn(V),t.userData.lids&&(t.userData.lids.value=x),f.morphTargetInfluences&&(f.morphTargetInfluences[0]=x)}};let A=s%2?1:-1,C=n?0:s*1.413;function N(V,B,J,it=0){let W=B/l_,dt=W-c_(W),yt=1-J,X=V+C,ct=se(X*(n?1.78:o?1.926:1.521)),z=se(.813*X),G=be(.392,.93,z)-be(-.25,-.87,z),Q=A*(.61+.21*vn(X*1.183))+.55*se(.734*X-.43),et=se(B),pt=vn(B+(n?1.306:-.18)),xt=n?-vn(B-.528):-se(B-.127),$=vn(B*2-(n?.967:.51)),F=n?.228+.146*$:.17+(o?.067:.095)*$,I=xt*J,ut=yt*Q,nt=.052+.008*ct+(o?.007:.013)*(1-zl(1,sr(Q)));u.position.set((n?.054:o?.079:.105)*I+.113*ut,u.userData.anchor.y-nt*yt-F*J*(d?1.24:1),yt*(.015*ct-.034)+.028*J*$),u.rotation.set(.011*J*$,(n?.204:o?.157:.133)*J*pt+.127*yt*A,-(o?.073:.044)*I-.031*ut,"YXZ");let Y=n?.045+.146*b:a?.086:o?.011:.043,tt=(n?.482:o?.297:.367)*J*vn(B+(n?1.504:-.142)),lt=(n?.206:.166)*yt*A;v.rotation.set(Y*J+(r?.086:0)+.022*ct+.019*J*se(2*B-.21)+.067*it,-tt-lt+yt*(.057*se(X*.83)+(n?.146:o?.092:-.125)*it),(o?.112:.091)*I-.006*ut,"YXZ"),y.rotation.set(-Y*J*.843-.018*ct+.027*vn(X*1.26)+(n?.162:o?.103:.031)*it,tt*.594+yt*(.192*G+.046*A-(n?.206:o?.142:-.113)*it),-.039*I+.043*yt*se(X*1.183-.139),"YXZ");let vt=(n?B:V*6)+C;M.rotation.set(.042*se(V*2.2+C)+J*(.26+.094*se(vt)),.066*vn(V*2.81)+J*.14*et,-.072*se(V*2.52)),T.rotation.set(.119*se(V*2.6-.82)+J*.226*se(vt-.93),.077*se(V*2.33-.83)+J*.15*vn(vt),.061*z),R.rotation.set(.041+.058*se(X*1.9)+J*(.302+.087*se(2*B-.61)),.046*se(X*1.691)+.102*J*pt,.042*I),w.rotation.set(.086+.087*se(X*1.9-.86)+J*(.167+.142*se(2*B-1.44)),.078*se(X*1.67-.58)+.109*J*et,.054*I);for(let P of[-1,1]){let E=P<0?"-":"+";p["cape"+E].rotation.set(.117*se(X*1.92-1.31+P*.83)+J*.174*se(2*B-1.923+P),.108*se(X*2.04+P*1.73)+.095*I,P*.061*vn(X*1.615));let H=P<0?dt:(dt+.5)%1;gf(H,n?p_:mf,O),n&&b<1&&(gf(H,mf,S),O.z=S.z+(O.z-S.z)*b,O.lift=S.lift+(O.lift-S.lift)*b,O.pitch=S.pitch+(O.pitch-S.pitch)*b);let st=se(ca*Wn((H-(n?.157:.555))/(n?.843:.445)));O.lane=l*yt+J*(h+st*(n?.065:o?.044:.079)),O.yaw=(n?.178:.127)*yt+J*((n?.025:.08)+st*.122),O.z=O.z*J*D.stepScale+yt*A*P*(n?.242:o?.212:.097),d&&(O.lift*=1.32),g_(p,E,P,O,J,_);let gt=p["upper"+E],_t=p["forearm"+E],It=p["hand"+E],bt=-P*J*vn(B+(n?1.468:-.215))*(g?.661:1),Et=P<0?Wn(D.gesture.value/2.5):0,Nt=Et*(2-Et)*(g?.836:1),St=yt*(.168+.081*P*A+.032*se(X*1.42+P*.51)),Pt=(n?.47+.409*b:o?.383:a?.566:.494)*bt,at=(n?.054:o?.144:a?.13:.091)*J,rt=(n?.34+.77*b:o?.318:a?.364:.286)*J,Mt=(n?.233:.045)*be(.14,.83,bt),Lt=g?Bl(o?.097:.042,.067+.016*ct+.092*J):(n?.089:o?.051:.071)+.024*ct+(a?.101:.043)*J;gt.rotation.set((St+Pt+at)*(1-Nt)-1.08*Nt,-P*(.038+.141*J+.021*z),P*(Lt+.148*Nt+Mt),"ZXY"),_t.rotation.set(-yt*(.238+.075*A*P)-rt+.214*bt-1.061*Nt,P*(.048*yt+.081*J),P*(.024+.042*Nt),"XYZ"),It.rotation.set(.069+yt*.049+.071*bt+.121*Et+.071*yt*se(X*1.71+P),-P*(.108+.143*J+.097*yt*vn(X*1.63+P)),P*(.021+.163*Et*se(5.34*V+C))),p["fingers"+E].rotation.z=-P*(.138+yt*(o?.064:n?.172:.12)+.054*ct+(n?.91:.211)*J-.108*Nt),P<0&&it>0&&(gt.quaternion.slerp(L.upper,be(0,.87,it)),_t.quaternion.slerp(L.elbow,be(.22,1,it)),It.quaternion.slerp(L.palm,be(.31,1,it)),It.rotation.x+=(a?.241*se(7.22*V):o?.139*se(3.223*V):.023)*it,p["fingers-"].rotation.z+=it*(n?1.12:-.223)),p["plate"+E].rotation.set(gt.rotation.x*.381,gt.rotation.y*.15,gt.rotation.z*.55)}}return D.move=(V,B,J)=>{f.position.y=0,N(V,B,Wn(J/.48))},D.action=(V,B)=>{f.position.y=0,N(V,0,0,Wn(B))},D.tick=(V,B,J=0,it=43)=>{f.position.y=B?-.19*sr(se(J)):0,D.blink.value=be(.101,.009,sr((V+C)%4.117-3.672)),b=Wn((it-7)/25),N(V,J,B?Wn(it/6):0)},N(0,0,0),{group:m,legs:[new Le,new Le],arms:[new Le,new Le]}}var x_={skin:["#cc8862","#e6b594","#a9683f","#7d4a2e","#4f2f22"],hair:["#4a2733","#1d1a22","#8a3d20","#c99a52","#b9bcc0"]};function kl(){return zo(i=>v_({hero:!0,seed:16,kind:"human",i:0,b:{},job:"captain",skin:"#cc8862",hair:"#663522",iris:"#417b77",female:!1,rich:!0,look:3,quality:"ultra",...i}),x_)}function v_(i){let{hero:t,elder:e,youth:n,i:s,seed:r,kind:o,job:a,female:l}=i,h=of();cf(h,i),rf(h,i);let m=uf(h,i);df(h,i),i.marine&&(Ko(h,i),$o(h,i)),sf(h,i);let f=h.finish();if(!t&&a==="gardener"){let _=f.userData.bones,g=f.attributes.position;for(let d=0;d<_.length;d++)_[d]==="head"&&g.setY(d,g.getY(d)-.104)}let c=xf(f,af(m),i),p=c.group;if(p.userData.trade=a,t){p.scale.set(l?.875:.956,1,l?.961:.99);let _=p.userData.bones.head;_.scale.set((l?.942:.96)/p.scale.x,l?.975:.969,.993),_.position.y-=l?.052:.028}if(!t){let _=i.guest?.91+.03*(s%4):n?.735:e?.925:l?.949+.019*(r%3):1.012+.021*(r%4),g=o==="broad"?1.47:o==="slender"?.83:o==="dwarf"?1.29:l?.91:a==="gardener"?1.008:a==="watch"?1.17:1+.036*(r%5),d=o==="giant"?2.11:o==="dwarf"?.72:1;p.scale.set(g,1,Math.sqrt(g)).multiplyScalar(_*d),p.userData.bones.head.scale.set(1/g**.84,1,1/g**.45).multiplyScalar(n?1.19:e||o!=="human"?1:l?.982:.961)}return c}var Fx=2*Math.PI,Ox=new q(0,1,0);var Bx=Object.freeze({stride:12,stance:.64});var Xn=new q;function Vl(i){i.updateMatrixWorld(!0);let t=1/0,e=-1/0,n=1/0,s=-1/0,r=1/0,o=-1/0,a=0,l=0;return i.traverse(h=>{if(!h.isMesh||!h.visible)return;h.isSkinnedMesh&&h.skeleton.update();let m=h.geometry.attributes.position.count;for(let f=0;f<m;f++){if(h.getVertexPosition(f,Xn).applyMatrix4(h.matrixWorld),![Xn.x,Xn.y,Xn.z].every(Number.isFinite))throw new Error("Nonfinite Crownback vertex");n=Math.min(n,Xn.x),s=Math.max(s,Xn.x),r=Math.min(r,Xn.z),o=Math.max(o,Xn.z),t=Math.min(t,Xn.y),e=Math.max(e,Xn.y)}a+=m,l+=(h.geometry.index?.count??m)/3}),{minY:t,maxY:e,minX:n,maxX:s,minZ:r,maxZ:o,vertices:a,triangles:l}}var Nr=Object.freeze({human:Object.freeze({scale:1,radius:1.4,height:6.2,pace:1,balancePerSecond:0}),shoulder:Object.freeze({scale:1,radius:2.15,height:6.2,pace:.78,balancePerSecond:0}),giant:Object.freeze({scale:3.05,radius:4.8,height:19.2,pace:.68,balancePerSecond:7})});function y_(i,t,e,n,s,r){let o=Nr[i];if(!o||![t,e].every(Number.isFinite))return!1;let a=n(t,e);if(!Number.isFinite(a))return!1;for(let l=0;l<=3;l++)for(let h=0;h<(l?16:1);h++){let m=h*Math.PI/8,f=t+o.radius*l/3*Math.cos(m),c=e+o.radius*l/3*Math.sin(m),p=n(f,c),_=s(f,c);if(!Number.isFinite(p)||Math.abs(p-a)>(i==="giant"?1.35:.8)||!(_>=p+o.height+.35)||r(f,c,o.height))return!1}return!0}function vf(i,t,e,n,s,r){if(!Nr[i])return{ok:!1,reason:"Unknown form"};if(i==="human")return{ok:!0,cost:0};if(n||s)return{ok:!1,reason:"Only on clear land"};if(i==="giant"&&r)return{ok:!1,reason:"Stow the weapon first"};let o=i==="giant"?22:9;return!Number.isFinite(e)||e<o?{ok:!1,reason:"Not enough Balance"}:y_(i,t.x,t.z,t.ground,t.ceiling,t.solid)?{ok:!0,cost:o}:{ok:!1,reason:"Not enough clear space"}}var qn=i=>document.getElementById(i),ui=new Fs,Fr=new Qe(38,1,.1,220),cs=new ji({antialias:!0,preserveDrawingBuffer:!0});cs.setPixelRatio(1);cs.outputColorSpace=ke;cs.shadowMap.enabled=!0;cs.shadowMap.type=al;qn("view").append(cs.domElement);var lr=new URLSearchParams(location.search).get("look")==="real";ui.background=new Rt(lr?"#9fbabd":"#a0d1d9");ui.fog=new Io(ui.background,83,156);ui.add(new Hs("#fff5db","#768690",2));var Br=new Gs("#fff4d7",2.6);Br.position.set(-18,36,17);Br.castShadow=!0;Br.shadow.mapSize.set(1024,1024);Object.assign(Br.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:1,far:100});ui.add(Br);var Or=new Hn({color:lr?"#a29c86":"#b7a98b",roughness:1}),Mf=new Hn({color:lr?"#7f837d":"#95a19b",roughness:.97}),M_=new Hn({color:"#6e5340",roughness:.9}),b_=new Hn({color:lr?"#a8a087":"#d7bc8b",roughness:1}),S_=new Hn({color:"#c7a058",metalness:.65,roughness:.38,emissive:"#472609",emissiveIntensity:.5}),w_=new Hn({color:"#e5ae61",emissive:"#b66a17",emissiveIntensity:.75,roughness:.56});function Gl(i,t,e,n,s,r=ui){let o=new tn(i,t);return o.position.set(e,n,s),o.castShadow=!0,o.receiveShadow=!0,r.add(o),o}var Ui=(i,t,e,n,s,r,o,a)=>Gl(new $i(i,t,e),n,s,r,o,a);Ui(78,.6,62,b_,0,-.3,0);for(let i=-4;i<=4;i++)for(let t=-3;t<=3;t++)Ui(3.9,.1,3.9,Or,i*4,-.03,t*4);for(let i of[-12,12]){for(let t=0;t<4;t++)Ui(3.1,2,4.7,t%2?Or:Mf,i,t*2+1,-7);Ui(4.1,.8,5.1,Or,i,8.4,-7)}Ui(24,1.4,4.1,Mf,0,9.1,-7);Ui(24.5,.65,5,Or,0,10.1,-7);for(let i=0;i<7;i++)Ui(2.2,1.4,3.6,Or,-10+i*3.3,10.8,-7);for(let i=0;i<4;i++)Ui(2.6,1.15,2.2,M_,10-i*.9,.6+i*.8,4-i*.5);var cr=(lr?kl:Rl)().group;cr.position.set(-6.7,0,3.2);cr.rotation.y=-.1;ui.add(cr);cr.userData.tick(2,!1,0,0);var Be=(lr?kl:Rl)().group;ui.add(Be);var yf=Be.scale.clone(),qe=Be.userData.bones,rr={};for(let i in qe)rr[i]=qe[i].scale.clone();var Hl=[];for(let i of["upper-","upper+","forearm-","forearm+","shin-","shin+"]){let t=qe[i];for(let[e,n]of[-.17,-.32].entries()){let s=Gl(new Lo(i.startsWith("upper")?.39:i.startsWith("forearm")?.285:.28,.028,8,28),e?S_:w_,0,n,0,t);s.rotation.x=Math.PI/2,Hl.push({ring:s,key:i})}}var or=Gl(new Po(1,48),new Us({color:"#70502e",transparent:!0,opacity:.16,depthWrite:!1}),0,.045,0);or.rotation.x=-Math.PI/2;or.castShadow=!1;var An="giant",ha="open",ar="stand";function zr(){for(let l in qe)qe[l].scale.copy(rr[l]);Be.scale.copy(yf),Be.position.set(0,0,4),Be.rotation.y=-.14,Be.userData.tick(ar==="stride"?3.2:2,ar==="stride",ar==="stride"?.75:0,ar==="stride"?1:0);let i=Nr[An];An==="giant"&&(Be.scale.multiplyScalar(i.scale),Be.scale.x*=1.1,qe.head.scale.multiplyScalar(.91),qe.chest.scale.x*=1.09,qe["upper-"].rotation.z-=.13,qe["upper+"].rotation.z+=.13),An==="shoulder"&&(qe.chest.scale.x*=1.09,qe["upper+"].scale.set(rr["upper+"].x*1.48,rr["upper+"].y*1.1,rr["upper+"].z*1.42),qe["forearm+"].scale.x*=1.12,qe.chest.rotation.y=-.36,qe["upper+"].rotation.x=-.56,qe["forearm+"].rotation.x=-.68);for(let{ring:l,key:h}of Hl)l.visible=An==="giant"||An==="shoulder"&&(h==="upper+"||h==="forearm+");ha==="gate"&&(Be.position.z=-7),or.position.x=Be.position.x,or.position.z=Be.position.z,or.scale.setScalar(i.radius);let t={x:0,z:Be.position.z,ground:()=>0,ceiling:(l,h)=>Math.abs(h+7)<2.2&&Math.abs(l)<10.8?8.35:1/0,solid:(l,h)=>Math.abs(h+7)<2.4&&Math.abs(Math.abs(l)-12)<1.6},e=vf(An,t,80,!1,!1,!1);qn("status").textContent=e.ok?An==="human"?"Ordinary form":"Clear space \xB7 "+e.cost+" Balance":"Blocked \xB7 "+e.reason,qn("status").className=e.ok?"clear":"blocked",qn("caption").textContent=An==="giant"?"Giant form \xB7 tremendous reach, committed steps":An==="shoulder"?"Shoulder swell \xB7 one short, heavy shove":"Human form \xB7 unrestricted movement";let n=e.ok?An:"human";if(!e.ok){Be.scale.copy(yf);for(let l in qe)qe[l].scale.copy(rr[l]);Be.userData.tick(2,!1,0,0);for(let{ring:l}of Hl)l.visible=!1;or.scale.setScalar(Nr.human.radius)}let s=n==="giant"?24:12,r=qn("view").clientWidth/qn("view").clientHeight,o=Math.max(s*1.15,r<.85?s*1.7:s*1.1);Fr.position.set(o*.7,s*.68,Be.position.z+o),Fr.lookAt(-1.5,s*.4,Be.position.z-1.1),Be.visible=!0,cr.position.z=3.2;let a=Vl(Be);window.highreachSnapshot={form:An,applied:n,stage:ha,allowed:e,bounds:a,reference:Vl(cr),scale:i.scale},E_()}function E_(){let i=qn("view").clientWidth,t=qn("view").clientHeight;cs.setSize(i,t,!1),Fr.aspect=i/t,Fr.updateProjectionMatrix(),cs.render(ui,Fr)}for(let i of document.querySelectorAll("[data-form]"))i.onclick=()=>{An=i.dataset.form,zr()};qn("gate").onclick=()=>{ha=ha==="gate"?"open":"gate",zr()};qn("pose").onclick=()=>{ar=ar==="stand"?"stride":"stand",zr()};window.addEventListener("resize",zr);zr();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
